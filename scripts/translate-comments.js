#!/usr/bin/env node
/*
  scripts/translate-comments.js
  Translate comments, docstrings and non-code markdown to English.
  - Makes a `.bak` copy before writing changes.
  - Designed to be run on a specific folder to avoid large-batch issues.

  Usage:
    npm install translate-google glob
    node scripts/translate-comments.js prompts/

  Notes:
  - This keeps code and identifiers unchanged; only comment-like text is translated.
  - For production use replace `translate-google` with an official API.
*/
const fs = require('fs/promises');
const path = require('path');
const glob = require('glob');
const translate = require('translate-google');

const EN = 'en';
const EXCLUDE = ['**/node_modules/**','**/.git/**','**/dist/**','**/build/**'];

function globFiles(pattern) {
  return new Promise((res, rej) => {
    glob(pattern, {ignore: EXCLUDE, nodir: true}, (err, files) => err ? rej(err) : res(files));
  });
}

async function translateText(text) {
  if (!text || !text.trim()) return text;
  try {
    return await translate(text, {to: EN});
  } catch (e) {
    console.error('Translate error:', e && e.message ? e.message : e);
    return text;
  }
}

function replaceAllAsync(str, regex, replacer) {
  const parts = [];
  let lastIndex = 0;
  str.replace(regex, (m, ...args) => {
    const offset = args[args.length - 2];
    parts.push(str.slice(lastIndex, offset));
    parts.push({match: m, groups: args.slice(0, -2)});
    lastIndex = offset + m.length;
    return m;
  });
  parts.push(str.slice(lastIndex));
  return (async () => {
    const out = [];
    for (const p of parts) {
      if (typeof p === 'string') out.push(p);
      else {
        const translated = await replacer(p.match, ...p.groups);
        out.push(translated);
      }
    }
    return out.join('');
  })();
}

async function processMarkdown(content) {
  const parts = content.split(/(```[\s\S]*?```)/g);
  for (let i = 0; i < parts.length; i++) {
    if (i % 2 === 0) {
      parts[i] = await translateText(parts[i]);
    }
  }
  return parts.join('');
}

async function processSource(content) {
  let out = content;

  out = await replaceAllAsync(out, /\/\*\*?([\s\S]*?)\*\//g, async (match, inner) => {
    const t = await translateText(inner);
    return match.startsWith('/**') ? `/**${t}*/` : `/*${t}*/`;
  });

  out = await replaceAllAsync(out, /(?:"""|''')([\s\S]*?)(?:"""|''')/g, async (match, inner) => {
    const t = await translateText(inner);
    // keep the original triple-quote style from match
    const quote = match.slice(0,3);
    return `${quote}${t}${quote}`;
  });

  out = await replaceAllAsync(out, /\/\/(.*)$/gm, async (match, inner) => {
    const t = await translateText(inner);
    return '//' + t;
  });

  out = await replaceAllAsync(out, /#(.*)$/gm, async (match, inner) => {
    if (/^#!/.test(match)) return match;
    const t = await translateText(inner);
    return '#' + t;
  });

  return out;
}

async function processFile(file) {
  const ext = path.extname(file).toLowerCase();
  const text = await fs.readFile(file, 'utf8');
  let transformed = text;
  try {
    if (ext === '.md' || ext === '.mdx' || ext === '.markdown') {
      transformed = await processMarkdown(text);
    } else if (['.js','.ts','.java','.go','.py','.rb','.sh','.bash','.zsh','.cs','.cpp','.c','.h','.json','.yaml','.yml','.rs'].includes(ext)) {
      transformed = await processSource(text);
    } else {
      if (/^[\u0000-\u001F]/.test(text)) {
        transformed = text;
      } else {
        transformed = await processSource(text);
      }
    }
  } catch (e) {
    console.error('Processing error', file, e);
    return;
  }
  if (transformed !== text) {
    await fs.copyFile(file, file + '.bak');
    await fs.writeFile(file, transformed, 'utf8');
    console.log('Translated:', file);
  } else {
    console.log('No change:', file);
  }
}

async function main() {
  const arg = process.argv[2] || '.';
  const root = path.resolve(arg);
  const patterns = [
    path.join(root, '**/*.md'),
    path.join(root, '**/*.js'), path.join(root, '**/*.ts'), path.join(root, '**/*.java'),
    path.join(root, '**/*.go'), path.join(root, '**/*.py'), path.join(root, '**/*.rb'),
    path.join(root, '**/*.sh'), path.join(root, '**/*.bash'), path.join(root, '**/*.zsh'),
    path.join(root, '**/*.cs'), path.join(root, '**/*.cpp'), path.join(root, '**/*.c'),
    path.join(root, '**/*.h'), path.join(root, '**/*.json'), path.join(root, '**/*.yaml'),
    path.join(root, '**/*.yml'), path.join(root, '**/*.mdx'), path.join(root, '**/*.rs')
  ];

  const files = new Set();
  for (const p of patterns) {
    const found = await globFiles(p);
    for (const f of found) files.add(f);
  }

  const list = Array.from(files).filter(f => !EXCLUDE.some(ex => f.includes(ex.replace('**/',''))));
  for (const f of list) {
    await processFile(f);
  }
  console.log('Done. Review .bak files before committing.');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
