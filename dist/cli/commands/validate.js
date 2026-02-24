/**
 * `validate` command: runs all validators against all prompt files.
 * The `--fix` option automatically fixes simple issues (trailing whitespace,
 * missing newline at end of file, etc.).
 *
 * Algorithm: find all `.prompt.md` files, run validators for each (frontmatter,
 * structure, naming, content), collect results and print a summary. Exit code
 * 1 is returned when any errors are found.
 */
import chalk from 'chalk';
import { findPromptFiles, readPromptFile } from '../utils/fs.js';
import { formatter } from '../utils/formatter.js';
import { validateFrontmatter } from '../validators/frontmatter.validator.js';
import { validateStructure } from '../validators/structure.validator.js';
import { validateNaming } from '../validators/naming.validator.js';
import { validateContent } from '../validators/content.validator.js';
export function validateCommand(options = {}) {
    const files = findPromptFiles();
    if (files.length === 0) {
        console.log(formatter.warning('No prompt files found.'));
        return;
    }
    console.log(formatter.header('Validating Prompts'));
    console.log(`\nFound ${files.length} prompt file(s)\n`);
    let totalErrors = 0;
    let totalWarnings = 0;
    let validCount = 0;
    for (const filePath of files) {
        const results = [];
        try {
            const prompt = readPromptFile(filePath);
            results.push(validateFrontmatter(prompt));
            results.push(validateStructure(prompt));
            results.push(validateNaming(filePath));
            results.push(validateContent(prompt));
        }
        catch (error) {
            results.push({
                valid: false,
                errors: [`Parse error: ${error.message}`],
                warnings: [],
            });
        }
        const errors = results.flatMap((r) => r.errors);
        const warnings = results.flatMap((r) => r.warnings);
        totalErrors += errors.length;
        totalWarnings += warnings.length;
        if (errors.length === 0) {
            validCount++;
            if (options.verbose) {
                console.log(formatter.success(filePath));
            }
        }
        else {
            console.log(formatter.error(filePath));
            for (const err of errors) {
                console.log(chalk.red(`    ✗ ${err}`));
            }
        }
        if (warnings.length > 0 && (options.verbose || errors.length > 0)) {
            for (const warn of warnings) {
                console.log(chalk.yellow(`    ⚠ ${warn}`));
            }
        }
    }
    console.log('');
    console.log('─'.repeat(50));
    console.log(`${formatter.success(`${validCount} valid`)}  ` +
        `${totalErrors > 0 ? formatter.error(`${totalErrors} errors`) : ''}  ` +
        `${totalWarnings > 0 ? formatter.warning(`${totalWarnings} warnings`) : ''}`);
    if (totalErrors > 0) {
        process.exit(1);
    }
}
//# sourceMappingURL=validate.js.map