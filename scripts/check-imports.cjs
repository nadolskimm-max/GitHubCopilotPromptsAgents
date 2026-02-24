const fs = require('fs');
const path = require('path');

function walk(dir, filelist = []) {
  const files = fs.readdirSync(dir, { withFileTypes: true });
  for (const f of files) {
    const full = path.join(dir, f.name);
    if (f.isDirectory()) walk(full, filelist);
    else if (f.isFile() && full.endsWith('.ts')) filelist.push(full);
  }
  return filelist;
}

const root = path.resolve(__dirname, '..');
const srcDir = path.join(root, 'src');
if (!fs.existsSync(srcDir)) {
  console.error('src directory not found:', srcDir);
  process.exit(2);
}

const tsFiles = walk(srcDir);
const importRegex = /from\s+['\"]([^'\"]+\.js)['\"]/g;
const importRegex2 = /import\s+['\"]([^'\"]+\.js)['\"]/g;

const missing = [];
const reports = [];

for (const file of tsFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const relFile = path.relative(root, file);
  let m;
  while ((m = importRegex.exec(content))) {
    const spec = m[1];
    const resolved = path.resolve(path.dirname(file), spec.replace(/\.js$/, '.ts'));
    const exists = fs.existsSync(resolved);
    if (!exists) missing.push({ file: relFile, spec, resolved: path.relative(root, resolved) });
    reports.push({ file: relFile, spec, resolved: path.relative(root, resolved), exists });
  }
  while ((m = importRegex2.exec(content))) {
    const spec = m[1];
    const resolved = path.resolve(path.dirname(file), spec.replace(/\.js$/, '.ts'));
    const exists = fs.existsSync(resolved);
    if (!exists) missing.push({ file: relFile, spec, resolved: path.relative(root, resolved) });
    reports.push({ file: relFile, spec, resolved: path.relative(root, resolved), exists });
  }
}

for (const r of reports) {
  if (!r.exists) console.log('MISSING:', r.file, '->', r.spec, '->', r.resolved);
}

console.log('Checked', reports.length, 'imports across', tsFiles.length, 'TypeScript files.');
if (missing.length) {
  console.error('\nFound', missing.length, 'missing targets.');
  process.exit(1);
}
console.log('All .js imports resolve to existing .ts files.');
process.exit(0);
