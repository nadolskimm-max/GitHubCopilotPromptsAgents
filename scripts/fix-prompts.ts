import { readFileSync, writeFileSync } from 'node:fs';
import { findPromptFiles } from '../src/cli/utils/fs.js';

function unindent(text: string) {
  const lines = text.split(/\r?\n/);
  const nonEmpty = lines.filter((l) => l.trim().length > 0);
  const leading = nonEmpty
    .map((l) => l.match(/^\s*/)?.[0]?.length ?? 0)
    .reduce((a, b) => Math.min(a, b), Infinity);
  if (!isFinite(leading) || leading === 0) return text;
  return lines.map((l) => l.slice(leading)).join('\n');
}

function ensureFrontmatter(content: string) {
  // Normalize indented or missing frontmatter delimiters and inner indentation.
  // IMPORTANT: Only treat '---' as YAML frontmatter delimiter when it appears at the top of the file
  // (after optional blank lines). This avoids confusing Markdown horizontal rules with frontmatter.
  const lines = content.split(/\r?\n/);

  const firstNonEmptyIdx = lines.findIndex((l) => l.trim().length > 0);
  const hasTopFrontmatter = firstNonEmptyIdx !== -1 && /^\s*---\s*$/.test(lines[firstNonEmptyIdx]);

  if (!hasTopFrontmatter) {
    // No frontmatter: insert one using first heading/line as description
    const m = content.match(/^[#]*\s*(.+)/m);
    const desc = m ? m[1].trim() : 'Prompt';
    const fm = `---\ndescription: "${desc.replace(/"/g, '\\"')}"\nmode: "agent"\ntools: []\n---\n\n`;
    return fm + content;
  }

  const openIdx = firstNonEmptyIdx;

  // Find closing delimiter after opening
  let closeIdx = -1;
  for (let i = openIdx + 1; i < lines.length; i++) {
    if (/^\s*---\s*$/.test(lines[i])) {
      closeIdx = i;
      break;
    }
  }

  if (closeIdx === -1) {
    // Missing closing delimiter: insert one immediately after the opening line
    lines.splice(openIdx + 1, 0, '---');
    closeIdx = openIdx + 1;
  }

  // Extract inner frontmatter lines and normalize indentation
  const inner = lines.slice(openIdx + 1, closeIdx);
  const trimmedInner = inner
    .map((l) => l.replace(/^\s+/, ''))
    .join('\n')
    .trim();

  // Ensure description exists
  let fmObj = trimmedInner;
  if (!/description\s*:\s*/.test(fmObj)) {
    // find first heading after frontmatter region for description
    const rest = lines.slice((closeIdx === -1 ? openIdx + 1 : closeIdx + 1));
    const m = rest.join('\n').match(/^[#]*\s*(.+)/m);
    const desc = m ? m[1].trim() : 'Prompt';
    fmObj = `description: "${desc.replace(/"/g, '\\"')}"\n${fmObj}`.trim();
  }

  // Ensure mode exists and default to agent, ensure tools exists
  if (!/\bmode\s*:\s*/.test(fmObj)) {
    fmObj = `mode: "agent"\n${fmObj}`;
  }
  if (!/\btools\s*:\s*/.test(fmObj)) {
    fmObj = `tools: []\n${fmObj}`;
  }

  const newFm = `---\n${fmObj.trim()}\n---\n`;
  const restContent = lines.slice(closeIdx + 1).join('\n');
  // Remove any stray leading or trailing '---' markers in the rest content
  const restLines = restContent.split(/\r?\n/);
  while (restLines.length && /^\s*---\s*$/.test(restLines[0])) restLines.shift();
  while (restLines.length && /^\s*---\s*$/.test(restLines[restLines.length - 1])) restLines.pop();
  const rest = restLines.join('\n');
  return newFm + '\n' + rest.replace(/^\n+/, '');
}

const files = findPromptFiles();
console.log(`Normalizing ${files.length} prompt files`);
for (const file of files) {
  let raw = readFileSync(file, 'utf8');
  let changed = false;

  // Remove wrapping fences like ```prompt ... ```
  if (raw.startsWith('```')) {
    const parts = raw.split(/```\s*\w*\s*\n?/);
    // parts[0] is before first fence; typically empty
    if (parts.length >= 3) {
      raw = parts.slice(1, parts.length - 1).join('\n');
      changed = true;
    } else {
      // fallback: remove first line and last line if they are fences
      const lines = raw.split(/\r?\n/);
      if (lines[0].startsWith('```') && lines[lines.length - 1].startsWith('```')) {
        raw = lines.slice(1, -1).join('\n');
        changed = true;
      }
    }
  }

  // If file is indented (common when embedded in markdown), unindent
  const before = raw;
  raw = unindent(raw);
  if (raw !== before) changed = true;

  // Ensure frontmatter exists and is normalized (use robust line-based routine)
  try {
    const normalized = ensureFrontmatter(raw);
    if (normalized !== raw) {
      raw = normalized;
      changed = true;
    }
  } catch (err) {
    console.error('Error processing', file, err);
  }

  if (changed) {
    writeFileSync(file, raw, 'utf8');
    console.log('Updated', file);
  }
}

console.log('Done');
