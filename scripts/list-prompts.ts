import { findPromptFiles } from '../src/cli/utils/fs.js';
import { PROMPTS_DIR, PROMPT_EXTENSION } from '../src/cli/utils/config.js';
import { globSync } from 'glob';
import { resolve } from 'node:path';

const files = findPromptFiles();
console.log(`PROMPTS_DIR=${PROMPTS_DIR}`);
console.log(`findPromptFiles => ${files.length}`);

const patternA = resolve(PROMPTS_DIR, `**/*${PROMPT_EXTENSION}`);
const patternB = `${PROMPTS_DIR.replace(/\\/g, '/')}**/*${PROMPT_EXTENSION}`;
console.log('patternA:', patternA);
console.log('patternB:', patternB);
console.log('globSync(patternA):', globSync(patternA).length);
console.log('globSync(patternB):', globSync(patternB).length);
console.log("globSync('prompts/**/*.prompt.md'):", globSync('prompts/**/*.prompt.md').length);
console.log("globSync('**/*.prompt.md'):", globSync('**/*.prompt.md').length);
for (const f of files.slice(0, 50)) {
  console.log(f);
}
