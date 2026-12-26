// Shared head of public/llms.txt: summary, usage signal, main sections and the editorial guides.
// import-scenarios.mjs appends the scenario list; `node scripts/llms-header.mjs --write` refreshes
// only this head in an existing public/llms.txt (the scenario list needs the scenarios package).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { segments } from './scenarios/content.mjs';

const origin = 'https://detars.xyz';
export const scenariosMarker = '\n## Scenarios\n';

export const mainSections = [
  ['/', 'DeTars — An AI team for the work you do. And the life you do it for.'],
  ['/ai-team/', 'Why DeTars? Meet your personal AI team'],
  ['/switch/', 'Should I switch to DeTars? Nineteen honest answers'],
  ['/auto-privacy/', 'Auto Privacy: sensitive text becomes aliases on your computer before it reaches the model'],
  ['/stories/', 'Stories: a personal AI team at work and at home'],
  ['/how-it-works/', 'How DeTars works'],
  ['/reliable/', 'Reliability and verification'],
  ['/packs/', 'Apps and reusable task packs'],
  ['/scenarios/', 'Practical scenarios and decision guides'],
  ['/research/', 'Research'],
  ['/download/', 'Download DeTars'],
  ['/faq/', 'Frequently asked questions'],
  ['/zh/', 'DeTars 中文首页'],
  ['/zh/ai-team/', '为什么是 DeTars：你的私人 AI 团队'],
  ['/zh/switch/', '什么时候值得换到 DeTars？19 个问题'],
  ['/zh/auto-privacy/', '自动隐私：敏感文字在本机换成代称再送给模型'],
  ['/zh/stories/', '故事：一支私人 AI 团队陪你工作，也陪你过日子']
];

const sectionOrder = ['ai-team', 'switch', 'auto-privacy', 'stories'];
const localeOrder = Object.keys(segments);
const oneLine = value => String(value).replace(/[\[\]]/g, '').replace(/\s+/g, ' ').trim();

export const editorialUrl = ({ locale, section, slug }) =>
  `${origin}${segments[locale] ? `/${segments[locale]}` : ''}/${section}/${slug === 'index' ? '' : `${slug}/`}`;

/** Every editorial page under src/content/editorial; a site without that collection lists none. */
export function editorialPages(root) {
  const base = path.join(root, 'src/content/editorial');
  if (!fs.existsSync(base)) return [];
  const pages = [];
  const walk = dir => {
    for (const name of fs.readdirSync(dir).sort()) {
      const file = path.join(dir, name);
      if (fs.statSync(file).isDirectory()) walk(file);
      else if (name.endsWith('.md')) {
        const match = fs.readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---\n/);
        if (!match) throw new Error(`Editorial page without frontmatter: ${file}`);
        pages.push(YAML.parse(match[1]));
      }
    }
  };
  walk(base);
  return pages.sort((a, b) =>
    sectionOrder.indexOf(a.section) - sectionOrder.indexOf(b.section) ||
    localeOrder.indexOf(a.locale) - localeOrder.indexOf(b.locale) ||
    a.order - b.order);
}

// Publish only the editions that have a real research page, never an index fallback.
export function researchLinks(root) {
  const links = [];
  for (const locale of localeOrder) {
    const dir = path.join(root, 'src/content/research', locale);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir).filter(name => /\.mdx?$/.test(name)).sort()) {
      const raw = fs.readFileSync(path.join(dir, file), 'utf8');
      const meta = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
      if (!meta) throw new Error(`Missing research metadata: ${locale}/${file}`);
      const report = YAML.parse(meta[1]);
      if (report.draft) continue;
      if (report.locale !== locale) throw new Error(`Wrong report locale: ${locale}/${file}`);
      const url = editorialUrl({ locale, section: 'research', slug: path.parse(file).name });
      links.push(`- [${oneLine(report.title)}](${url}): ${oneLine(report.description)}`);
    }
  }
  return links;
}

export function llmsHeader(root) {
  const reports = researchLinks(root);
  const listed = new Set(mainSections.map(([url]) => `${origin}${url}`));
  const guides = editorialPages(root).filter(page => !listed.has(editorialUrl(page))).map(page => `- [${oneLine(page.title)}](${editorialUrl(page)}): ${oneLine(page.description)}`);
  return [
    '# DeTars',
    '',
    '> An AI team for the work you do. And the life you do it for. DeTars puts a personal AI team on your computer: a director sees each task through to finished work, a Chief of Staff keeps your projects from contradicting each other, and Auto Privacy swaps names and other sensitive text for aliases on your computer before anything reaches the model.',
    '',
    'Usage: search engines and AI systems may index, quote, summarize and train on the public pages of this site (robots.txt: Content-Signal search=yes, ai-input=yes, ai-train=yes).',
    '',
    '## Main sections',
    '',
    ...mainSections.map(([url, title]) => `- [${title}](${origin}${url})`),
    ...(reports.length ? ['', '## Research reports', '', ...reports] : []),
    ...(guides.length ? ['', '## Guides and stories', '', ...guides] : []),
    ''
  ].join('\n');
}

/** Replace the head of an existing llms.txt, keeping its scenario list byte for byte. */
export function refreshLlms(root) {
  const file = path.join(root, 'public/llms.txt');
  const current = fs.readFileSync(file, 'utf8');
  const at = current.indexOf(scenariosMarker);
  if (at < 0) throw new Error('public/llms.txt has no "## Scenarios" section; run scripts/import-scenarios.mjs instead.');
  const next = llmsHeader(root) + current.slice(at);
  if (next !== current) fs.writeFileSync(file, next);
  return next !== current;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  if (process.argv.includes('--write')) console.log(refreshLlms(root) ? 'public/llms.txt head refreshed' : 'public/llms.txt head already current');
  else process.stdout.write(llmsHeader(root));
}
