import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

function decodeEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&middot;/g, '·')
    .replace(/&times;/g, '×')
    .replace(/&ndash;/g, '–')
    .replace(/&mdash;/g, '—')
    .replace(/&rarr;/g, '→')
    .replace(/&larr;/g, '←');
}

function stripTags(html) {
  return decodeEntities(
    html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/\s+/g, ' ')
    .trim();
}

function getTagAttributes(html, tagName) {
  const regex = new RegExp(`<${tagName}\\b([^>]*)>`, 'gi');
  const results = [];
  let match;
  while ((match = regex.exec(html)) !== null) {
    results.push(match[1]);
  }
  return results;
}

function getAttr(attrString, name) {
  const regex = new RegExp(
    `\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'>]+))`,
    'i'
  );
  const match = attrString.match(regex);
  return match ? (match[1] ?? match[2] ?? match[3] ?? '') : null;
}

test('software.html contains platforms, custom development section, anchors, and metadata', () => {
  const filePath = path.resolve('software.html');
  assert.ok(fs.existsSync(filePath), 'software.html should exist');

  const html = fs.readFileSync(filePath, 'utf8');

  // Title and SEO meta
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const titleText = titleMatch
    ? decodeEntities(titleMatch[1]).replace(/\s+/g, ' ').trim()
    : '';
  assert.ok(
    titleText.includes('Software'),
    'Title should reflect Software domain'
  );

  const metaTags = getTagAttributes(html, 'meta');
  const descMeta = metaTags.find(
    (attrs) => getAttr(attrs, 'name') === 'description'
  );
  assert.ok(descMeta, 'Meta description tag should exist');
  const descContent = getAttr(descMeta, 'content') || '';
  assert.ok(
    descContent.length > 20,
    'Meta description should be defined and descriptive'
  );

  const linkTags = getTagAttributes(html, 'link');
  const canonical = linkTags.find(
    (attrs) => getAttr(attrs, 'rel') === 'canonical'
  );
  assert.ok(
    canonical && (getAttr(canonical, 'href') || '').includes('software.html'),
    'Canonical link for software.html should exist'
  );
  const stylesheet = linkTags.find(
    (attrs) =>
      getAttr(attrs, 'rel') === 'stylesheet' &&
      getAttr(attrs, 'href') === 'index.css'
  );
  assert.ok(stylesheet, 'index.css stylesheet must be linked');

  // Structured data JSON-LD must be present and valid JSON
  const jsonLdMatch = html.match(
    /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i
  );
  assert.ok(jsonLdMatch, 'JSON-LD structured data script must exist');
  assert.doesNotThrow(
    () => JSON.parse(jsonLdMatch[1]),
    'JSON-LD structured data must be valid JSON'
  );

  // Verify required anchor sections and navbar scroll offset
  for (const anchorId of ['orbit-ems', 'custom-software']) {
    const sectionRegex = new RegExp(
      `<(?:section|article|div)\\b[^>]*\\bid=["']${anchorId}["'][^>]*>`,
      'i'
    );
    const sectionMatch = html.match(sectionRegex);
    assert.ok(sectionMatch, `#${anchorId} section must exist`);
    assert.ok(
      /\bscroll-mt-(28|32|36)\b/.test(sectionMatch[0]),
      `#${anchorId} section must include a scroll-mt-* offset for the fixed navbar`
    );
  }

  // Verify Glisse Liquid Glass styling and warm gold accents
  assert.ok(
    html.includes('glisse-glass') || html.includes('glisse-glass-card'),
    'Glisse Liquid Glass classes must be used'
  );
  assert.ok(
    html.includes('text-gold') || html.includes('#e6cd99'),
    'Muted warm gold accent must be applied'
  );

  // Verify link to velocity.html exists
  const anchorTags = getTagAttributes(html, 'a');
  const velocityLink = anchorTags.find(
    (attrs) => getAttr(attrs, 'href') === 'velocity.html'
  );
  assert.ok(velocityLink, 'Link to velocity.html must exist');

  // Verify Discovery / Consultation CTA linking to connect.html
  const connectLink = anchorTags.find((attrs) =>
    (getAttr(attrs, 'href') || '').startsWith('connect.html')
  );
  assert.ok(
    connectLink,
    'Discovery / Consultation CTA must link to connect.html'
  );

  // Verify offerings and platforms are mentioned in visible body text
  const bodyMatch = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  assert.ok(bodyMatch, '<body> element must exist');
  const text = stripTags(bodyMatch[1]);

  assert.ok(
    text.includes('Software & Platforms') &&
      text.includes(
        'Scalable Operating Systems & Bespoke Software Engineering'
      ),
    'Hero eyebrow/heading must reflect Software & Platforms domain'
  );
  assert.ok(text.includes('Velocity'), 'Velocity must be mentioned');
  assert.ok(
    text.includes('Inventory') || text.includes('inventory'),
    'Velocity inventory capabilities must be mentioned'
  );
  assert.ok(
    text.includes('Batch') ||
      text.includes('batch') ||
      text.includes('Expiry') ||
      text.includes('expiry'),
    'Velocity batch expiry capabilities must be mentioned'
  );
  assert.ok(
    text.includes('ORBIT') || text.includes('Orbit'),
    'Orbit EMS must be mentioned'
  );
  assert.ok(
    text.includes('Biometric') || text.includes('biometric'),
    'ORBIT EMS biometric scheduling must be mentioned'
  );
  assert.ok(
    text.includes('Payroll') || text.includes('payroll'),
    'ORBIT EMS automated payroll must be mentioned'
  );
  assert.ok(text.includes('Custom'), 'Custom software must be mentioned');
  assert.ok(
    text.includes('RAG') && text.includes('LLM'),
    'Private AI integrations (RAG, LLMs) must be mentioned'
  );
  assert.ok(
    text.includes('Computer Vision') || text.includes('computer vision'),
    'Computer vision integration must be mentioned'
  );
  assert.ok(text.includes('ERP'), 'ERP connectors must be mentioned');

  // Verify shared components and main.js entry
  assert.ok(
    /<astr-navbar\b[\s\S]*?<\/astr-navbar>/i.test(html),
    '<astr-navbar> must be present'
  );
  assert.ok(
    /<astr-footer\b[\s\S]*?<\/astr-footer>/i.test(html),
    '<astr-footer> must be present'
  );
  assert.ok(
    /<script\b[^>]*type=["']module["'][^>]*src=["']main\.js["'][^>]*>/i.test(
      html
    ),
    'main.js module script must be loaded'
  );
});
