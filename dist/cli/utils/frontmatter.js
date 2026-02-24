// Parse and serialize YAML frontmatter for prompt files.
//
// `parseFrontmatter(raw, filePath?)` accepts the raw Markdown text and returns
// `{ frontmatter, content }` where `frontmatter` contains `description`,
// `mode`, and `tools` parsed from the YAML section, and `content` is the
// remainder of the document after the frontmatter.
//
// Internally uses `gray-matter`. On YAML parse errors it throws
// `FrontmatterParseError` with a descriptive message and optional `filePath`.
//
// `serializeFrontmatter(frontmatter, content)` performs the inverse operation
// and returns the full file text with a YAML header delimited by `---`.
// Parses YAML frontmatter and returns `{ frontmatter, content }`.
// Uses `gray-matter` internally and throws `FrontmatterParseError` on parse errors.
import matter from 'gray-matter';
export class FrontmatterParseError extends Error {
    filePath;
    constructor(message, filePath) {
        super(message);
        this.filePath = filePath;
        this.name = 'FrontmatterParseError';
    }
}
export function parseFrontmatter(raw, filePath) {
    try {
        const { data, content } = matter(raw);
        if (!data.description || typeof data.description !== 'string') {
            throw new FrontmatterParseError("Missing or invalid 'description' in frontmatter", filePath);
        }
        if (!data.mode || typeof data.mode !== 'string') {
            throw new FrontmatterParseError("Missing or invalid 'mode' in frontmatter", filePath);
        }
        return {
            frontmatter: {
                description: data.description,
                mode: data.mode,
                tools: Array.isArray(data.tools) ? data.tools : [],
            },
            content: content.trim(),
        };
    }
    catch (error) {
        if (error instanceof FrontmatterParseError)
            throw error;
        throw new FrontmatterParseError(`Failed to parse frontmatter: ${error.message}`, filePath);
    }
}
export function serializeFrontmatter(frontmatter, content) {
    const toolsLine = frontmatter.tools && frontmatter.tools.length > 0
        ? `tools: [${frontmatter.tools.map((t) => `"${t}"`).join(', ')}]`
        : 'tools: []';
    return [
        '---',
        `description: "${frontmatter.description}"`,
        `mode: "${frontmatter.mode}"`,
        toolsLine,
        '---',
        '',
        content,
        '',
    ].join('\n');
}
//# sourceMappingURL=frontmatter.js.map