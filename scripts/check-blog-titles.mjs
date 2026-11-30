// Fails the build when a blog post title (or a body H1) uses the formulaic
// AI title template. Runs on every post. Colons and length are allowed:
// integration titles ("Klaviyo + ShopGuide Integration: ...") and a human
// title outside the 45-65 character preference must not fail CI.
import fs from 'fs'
import path from 'path'

const blogDir = path.join(process.cwd(), 'data/blog')

const STOCK =
  /\b(bottlenecks?|cris(?:is|es)|dilemmas?|traps?|frictions?|cures?|goldmines?|pitfalls?|nightmares?|unlock(?:ed|ing|s)?|revolutioniz\w*|supercharg\w*|game[- ]chang\w*|seamless(?:ly)?|eliminat\w*|debts?|beyond)\b/i

// 5,000+ / 10,000 / 50,000 / 10k used as a catalog-size boast. A real case-study
// size under 5,000 ("2,000-SKU") and platform limits ("1,000 products",
// "2,000-variant", "25-filter") are not this pattern.
const ROUND_SKU = [
  /\b(?:[5-9]|\d{2,3}),\d{3}\+?(?:\s*-\s*|\s+)?skus?\b/i,
  /\b\d{4,}\+?(?:\s*-\s*|\s+)?skus?\b/i,
  /\b(?:10|15|20|50)\s*k\+?\b/i,
  /\b\d+\s*k\+?\s*-?\s*skus?\b/i,
]

/** @param {string} title */
function problems(title) {
  /** @type {string[]} */
  const hits = []
  if (/[\u2012\u2013\u2014\u2015]/.test(title)) hits.push('em dash or en dash')
  if (ROUND_SKU.some((re) => re.test(title)))
    hits.push('round-number SKU count (5,000+ / 10,000 / 10k)')
  if (STOCK.test(title))
    hits.push('stock hype word (bottleneck, crisis, dilemma, trap, beyond, ...)')
  if (/\b(?:are|is)\s+(?:switching|upgrading|moving|turning|ditching)\s+to\b/i.test(title)) {
    hits.push('"Are Switching/Upgrading/Moving to" formula')
  }
  if (/^[^:]{1,70}\band\b[^:]{1,50}:\s*(?:The|Why)\b/.test(title)) {
    hits.push('spec-pair opener ("Thread and Port: The/Why ...")')
  }
  if (/(?:^|\s)['‘“][^'’”]{2,}['’”]/.test(title)) hits.push('quoted buzz-phrase')
  const lower = title.toLowerCase()
  if (
    /\bskus?\b/.test(lower) &&
    /shopify plus/.test(lower) &&
    /(agentic|guided shopping|shopping guide|shop guide)/.test(lower)
  ) {
    hits.push('stacked keywords (SKU + Shopify Plus + agentic/guided)')
  }
  if ((title.match(/&/g) || []).length > 1) hits.push('more than one "&"')
  if (title.includes(':') && /\bhow\b.+\buses?\b.+\bto\b/i.test(title)) {
    hits.push('"How ... use ... to" formula')
  }
  return hits
}

/** @param {string} raw */
function splitFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  if (!m) return { title: '', body: raw }
  return { title: readTitle(m[1]), body: raw.slice(m[0].length) }
}

/** @param {string} fm */
function readTitle(fm) {
  const lines = fm.split(/\r?\n/)
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^title:\s*(.*)$/)
    if (!m) continue
    let v = m[1].trim()
    if (v === '>-' || v === '>' || v === '|' || v === '|-') {
      const block = []
      for (let j = i + 1; j < lines.length; j++) {
        if (!/^\s+\S/.test(lines[j])) break
        block.push(lines[j].trim())
      }
      return block.join(' ').trim()
    }
    if (
      (v.startsWith("'") && v.endsWith("'") && v.length >= 2) ||
      (v.startsWith('"') && v.endsWith('"') && v.length >= 2)
    ) {
      const q = v[0]
      v = v.slice(1, -1)
      if (q === "'") v = v.replace(/''/g, "'")
      else v = v.replace(/\\"/g, '"')
    }
    return v
  }
  return ''
}

/** @param {string} body */
function h1s(body) {
  return [...body.matchAll(/^# (.+)$/gm)].map((m) => m[1].trim())
}

const files = fs
  .readdirSync(blogDir)
  .filter((f) => /\.mdx?$/.test(f))
  .sort()

let errors = 0
/** @type {string[]} */
const out = []

for (const file of files) {
  const raw = fs.readFileSync(path.join(blogDir, file), 'utf8')
  const { title, body } = splitFrontmatter(raw)
  /** @type {{ where: string, text: string }[]} */
  const targets = [{ where: 'title', text: title }]
  for (const h of h1s(body)) targets.push({ where: 'h1', text: h })

  for (const target of targets) {
    if (!target.text) {
      if (target.where === 'title') {
        errors++
        out.push(`FAIL ${file} missing frontmatter title`)
      }
      continue
    }
    const hits = problems(target.text)
    if (!hits.length) continue
    errors++
    out.push(
      `FAIL ${file} ${target.where} (${target.text.length}) "${target.text}"\n   - ${hits.join('\n   - ')}`
    )
  }
}

if (out.length) console.error(out.join('\n'))
if (errors) {
  console.error(
    `\nTitle check: ${errors} failure(s). Rewrite the title in a direct, human voice.\n` +
      'Do not use the "The \'X\' Bottleneck/Crisis/Dilemma" formula, a spec-pair\n' +
      'opener ("Gauge and Wire: The/Why ..."), round-number SKU counts, or\n' +
      '"Are Switching/Upgrading to". Colons on real feature titles are fine.\n' +
      'See AGENTS.md and .Jules/blog-titles.md.'
  )
  process.exit(1)
}

console.log(`Blog titles: ${files.length} post(s) passed.`)
