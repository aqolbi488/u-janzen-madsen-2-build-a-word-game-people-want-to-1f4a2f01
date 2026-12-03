// Entrypoint for the word-game bounty entry.
//
// The job here is small and fixed: stage the playable files and the cover
// images into the output folder, then let the vendored library summarise
// them into dossier.json. The game itself lives under game/ as plain static
// files a desktop browser can open offline; nothing in this file reaches
// the network, and the library under vendor/ is used exactly as shipped.
//
// Local runs point MAKEFUN_OUTPUT_DIR at a scratch folder:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
// Inside the grader's container the variable stays unset and /output wins.

import { closeSync, cpSync, existsSync, lstatSync, mkdirSync, openSync, readdirSync, readSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDossier,
  DOSSIER_MAX_BYTES,
  DOSSIER_MAX_IMAGES,
  DossierError,
  GAME_PATH_MAX_BYTES,
  INDEX_HTML_MAX_BYTES,
  type DossierCaps,
} from './vendor/makefun-game.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const destDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's limits (reference/gate.json). Only the text cap shapes the
// dossier bytes; the remaining caps exist so this program refuses in the
// same places the scorer refuses: too many screenshots, an oversized
// screenshot, too many game entries, too many game bytes, or a game path
// that runs long.
const limits: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function stageFiles(): void {
  mkdirSync(destDir, { recursive: true });
  cpSync(join(repoDir, 'game'), join(destDir, 'game'), { recursive: true });
  const shotsDest = join(destDir, 'screenshots');
  mkdirSync(shotsDest, { recursive: true });
  const shotsSrc = join(repoDir, 'screenshots');
  if (existsSync(shotsSrc)) {
    cpSync(shotsSrc, shotsDest, { recursive: true });
  }
}

stageFiles();

try {
  const payload = buildDossier(destDir, limits);
  writeFileSync(join(destDir, 'dossier.json'), payload);
} catch (problem) {
  if (!(problem instanceof DossierError)) throw problem;
  console.error(explainRefusal(destDir, limits, problem));
  process.exitCode = 1;
}

// ---- refusal diagnostics ----
// buildDossier gives up at the first problem it meets. The helpers below
// walk the staged tree once more and gather every problem, so one local
// run shows the whole fix list instead of a single item at a time. The
// grader never shows a run's output back, which is why this report exists
// for the local run before submitting.

function explainRefusal(root: string, caps: DossierCaps, cause: Error): string {
  let issues: string[] = [];
  try {
    issues = collectIssues(root, caps);
  } catch {
    issues = [];
  }
  if (issues.length === 0) {
    return `main.ts: dossier.json not written: ${cause.message}`;
  }
  const noun = issues.length === 1 ? '1 problem' : `${issues.length} problems`;
  const detail = issues.map((line) => `  ${line}`);
  return [
    `main.ts: dossier.json not written (${noun}):`,
    ...detail,
    `(buildDossier reported first: ${cause.message})`,
  ].join('\n');
}

function collectIssues(root: string, caps: DossierCaps): string[] {
  const issues: string[] = [];
  const fmt = (value: number): string => value.toLocaleString('en-US');

  const isDir = (path: string): boolean => {
    try {
      return lstatSync(path).isDirectory();
    } catch {
      return false;
    }
  };
  const entriesOf = (path: string, label: string) => {
    try {
      return readdirSync(path, { withFileTypes: true });
    } catch {
      issues.push(`dossier: ${label} cannot be read`);
      return [];
    }
  };

  // Walk game/ the way the library walks it: every file, folder and link
  // counts as one entry, and file sizes add up toward the byte budget.
  const gameDir = join(root, 'game');
  const entryCap = caps.game_max_files ?? Number.POSITIVE_INFINITY;
  const byteCap = caps.game_max_bytes ?? Number.POSITIVE_INFINITY;
  const pathCap = caps.game_path_max_bytes ?? GAME_PATH_MAX_BYTES;

  if (!isDir(gameDir)) {
    issues.push('dossier: game/ is missing or not a directory (it holds the static game files, index.html at its root)');
  } else {
    const fileList: { rel: string; size: number }[] = [];
    const folderList: string[] = [];
    const tooLong: string[] = [];
    const perTopFolder = new Map<string, number>();
    let entryTotal = 0;
    const pending: string[] = [''];
    while (pending.length > 0) {
      const rel = pending.pop()!;
      const absDir = rel === '' ? gameDir : join(gameDir, rel);
      const label = rel === '' ? 'game/' : `game/${rel}/`;
      for (const entry of entriesOf(absDir, label)) {
        const relPath = rel === '' ? entry.name : `${rel}/${entry.name}`;
        const relBytes = Buffer.byteLength(relPath);
        if (relBytes > pathCap) {
          tooLong.push(`dossier cap: game/${relPath} has a path of ${fmt(relBytes)} bytes (max ${fmt(pathCap)})`);
        }
        entryTotal += 1;
        const topSegment = relPath.split('/')[0]!;
        const stat = lstatSync(join(gameDir, relPath));
        if (stat.isDirectory()) {
          folderList.push(relPath);
          pending.push(relPath);
        } else if (stat.isFile()) {
          fileList.push({ rel: relPath, size: stat.size });
        } else {
          issues.push(`dossier: game/${relPath} is a link or special file (game/ holds plain files and folders only)`);
        }
        if (rel !== '') {
          perTopFolder.set(topSegment, (perTopFolder.get(topSegment) ?? 0) + 1);
        }
      }
    }
    issues.push(...tooLong.slice(0, 5));
    if (tooLong.length > 5) {
      issues.push(`dossier cap: ... plus ${fmt(tooLong.length - 5)} more paths under game/ over ${fmt(pathCap)} bytes`);
    }
    if (entryTotal > entryCap) {
      const busiest = [...perTopFolder]
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([top, count]) => `game/${top}/ (${fmt(count)})`);
      const suffix = busiest.length > 0 ? `; the most in ${busiest.join(', ')}` : '';
      issues.push(`dossier cap: game/ has ${fmt(entryTotal)} files and directories (max ${fmt(entryCap)})${suffix}`);
    }
    const sizeTotal = fileList.reduce((sum, file) => sum + file.size, 0);
    if (sizeTotal > byteCap) {
      const biggest = [...fileList]
        .sort((a, b) => b.size - a.size)
        .slice(0, 3)
        .map((file) => `game/${file.rel} (${fmt(file.size)} bytes)`);
      issues.push(`dossier cap: game/ files total ${fmt(sizeTotal)} bytes (max ${fmt(byteCap)}); the largest: ${biggest.join(', ')}`);
    }
    const indexEntry = fileList.find((file) => file.rel === 'index.html');
    if (folderList.includes('index.html')) {
      issues.push('dossier: game/index.html is a directory, not the page');
    } else if (indexEntry === undefined) {
      issues.push('dossier: game/index.html is missing (the page a browser opens, at the root of game/)');
    } else if (indexEntry.size > INDEX_HTML_MAX_BYTES) {
      issues.push(`dossier cap: game/index.html is ${fmt(indexEntry.size)} bytes (max ${fmt(INDEX_HTML_MAX_BYTES)})`);
    }
  }

  // Screenshots: plain files whose names do not start with '.', read in
  // name order, matching how the library reads them. Only the first eight
  // bytes of each image are inspected, enough to tell PNG from JPEG.
  const shotsDir = join(root, 'screenshots');
  const shotCountCap = Math.min(caps.screenshots?.max ?? DOSSIER_MAX_IMAGES, DOSSIER_MAX_IMAGES);
  const shotSizeCap = Math.min(caps.screenshots?.max_bytes ?? DOSSIER_MAX_BYTES, DOSSIER_MAX_BYTES);
  if (!isDir(shotsDir)) {
    issues.push('dossier: screenshots/ is missing or not a directory (it holds the PNG or JPEG screenshots, the first by name is the cover)');
  } else {
    const shotNames = entriesOf(shotsDir, 'screenshots/')
      .filter((entry) => entry.isFile() && !entry.name.startsWith('.'))
      .map((entry) => entry.name)
      .sort();
    if (shotNames.length === 0) {
      issues.push('dossier: screenshots/ holds no image (the first by name is the cover)');
    }
    if (shotNames.length > shotCountCap) {
      issues.push(`dossier cap: screenshots/ has ${fmt(shotNames.length)} files (max ${fmt(shotCountCap)}): ${shotNames.join(', ')}`);
    }
    const pngHeader = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    for (const name of shotNames) {
      const absPath = join(shotsDir, name);
      if (!/^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(name)) {
        issues.push(`dossier: screenshots/${name}: names use letters, digits and . _ -, 1 to 128 characters, never starting with . or -`);
      }
      const size = lstatSync(absPath).size;
      if (size > shotSizeCap) {
        issues.push(`dossier cap: screenshots/${name} is ${fmt(size)} bytes (max ${fmt(shotSizeCap)})`);
      }
      const header = Buffer.alloc(8);
      const handle = openSync(absPath, 'r');
      try {
        readSync(handle, header, 0, 8, 0);
      } finally {
        closeSync(handle);
      }
      const looksPng = header.equals(pngHeader);
      const looksJpeg = header[0] === 0xff && header[1] === 0xd8 && header[2] === 0xff;
      if (!looksPng && !looksJpeg) {
        issues.push(`dossier: screenshots/${name} is neither PNG nor JPEG (screenshots/ holds only the images)`);
      }
    }
  }
  return issues;
}
