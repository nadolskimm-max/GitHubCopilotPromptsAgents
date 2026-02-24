// Recommended section keywords (English)
//
// These are *guidance* warnings, so we accept common synonyms to avoid
// warning on well-structured prompts that use different headings.
const RECOMMENDED_SECTIONS = [
    { id: 'role', keywords: ['role', 'persona', 'who you are', 'context', 'rola'] },
    {
        id: 'task',
        keywords: ['task', 'goal', 'objective', 'request', 'what to do', 'zadanie'],
    },
    {
        id: 'rules',
        keywords: [
            'rules',
            'guidelines',
            'instructions',
            'requirements',
            'constraints',
            'process',
            'steps',
            'approach',
            'workflow',
            'best practices',
            'principles',
            'principle',
            'checklist',
            'zasady',
            'reguły',
            'reguly',
        ],
    },
    {
        id: 'response',
        keywords: [
            'response',
            'output',
            'deliverable',
            'deliverables',
            'format',
            'structure',
            'template',
            'expected',
            'return',
            'result',
            'odpowiedź',
            'odpowiedz',
            'wynik',
            'rezultat',
        ],
    },
];
export function validateStructure(prompt) {
    const errors = [];
    const warnings = [];
    const content = prompt.content;
    // Minimal length
    if (content.length < 100) {
        errors.push(`Content too short (${content.length} chars, min 100)`);
    }
    // H1 heading
    const h1Match = content.match(/^# .+$/m);
    if (!h1Match) {
        errors.push('Missing H1 heading (# Title)');
    }
    // H2 sections
    const h2Matches = content.match(/^## .+$/gm);
    if (!h2Matches || h2Matches.length === 0) {
        errors.push('Missing H2 sections (## Section)');
    }
    else if (h2Matches.length < 2) {
        warnings.push('Only 1 H2 section found. Consider adding more structure.');
    }
    // Recommended sections
    const h2Titles = (h2Matches || []).map((h) => h.replace('## ', '').toLowerCase());
    for (const { id, keywords } of RECOMMENDED_SECTIONS) {
        const hasSection = h2Titles.some((title) => keywords.some((kw) => title.includes(kw)));
        if (!hasSection) {
            warnings.push(`Recommended section missing: "${id}" (not required, but helpful)`);
        }
    }
    // Trailing blank lines
    if (content.endsWith('\n\n\n')) {
        warnings.push('Excessive trailing blank lines');
    }
    return { valid: errors.length === 0, errors, warnings };
}
//# sourceMappingURL=structure.validator.js.map