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

test('solutions.html links to all three domain hubs with Glisse Liquid Glass pillar cards and clear teasers', () => {
  const html = fs.readFileSync(path.resolve('solutions.html'), 'utf8');

  // Extract main body content (outside <astr-navbar> fallback nav)
  const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  assert.ok(mainMatch, 'solutions.html must contain a <main> element');
  const mainHtml = mainMatch[1];

  const anchors = getTagAttributes(mainHtml, 'a');
  const hrefs = anchors.map((attrs) => getAttr(attrs, 'href')).filter(Boolean);

  assert.ok(
    hrefs.some((href) => href === 'hardware.html'),
    'Main content must link directly to hardware.html'
  );
  assert.ok(
    hrefs.some((href) => href === 'software.html'),
    'Main content must link directly to software.html'
  );
  assert.ok(
    hrefs.some((href) => href === 'drones.html'),
    'Main content must link directly to drones.html'
  );

  // Verify Glisse Liquid Glass bento cards are present in the pillar showcase
  assert.ok(
    mainHtml.includes('glisse-glass') &&
      mainHtml.includes('glisse-glass-sheen'),
    'solutions.html pillar cards must use Glisse Liquid Glass classes (glisse-glass and glisse-glass-sheen)'
  );

  // Verify pillar titles & clear teasers exist in main text
  const mainText = stripTags(mainHtml);
  assert.match(
    mainText,
    /Hardware\s*&\s*Infrastructure/i,
    'solutions.html must present the Hardware & Infrastructure pillar'
  );
  assert.match(
    mainText,
    /Software\s*&\s*Platforms/i,
    'solutions.html must present the Software & Platforms pillar'
  );
  assert.match(
    mainText,
    /Drones\s*&\s*Autonomous\s*Systems/i,
    'solutions.html must present the Drones & Autonomous Systems pillar'
  );

  // Ensure existing interactive sections remain intact for solutions.js
  for (const requiredId of [
    'solutions-grid',
    'ecosystem-graph',
    'velocity',
    'orbit',
  ]) {
    assert.ok(
      mainHtml.includes(`id="${requiredId}"`),
      `solutions.html must preserve #${requiredId}`
    );
  }
});

test('vite.config.js rollup inputs include hardware, software, and drones', () => {
  const config = fs.readFileSync(path.resolve('vite.config.js'), 'utf8');
  assert.ok(
    config.includes('hardware.html'),
    'vite.config.js must include hardware.html'
  );
  assert.ok(
    config.includes('software.html'),
    'vite.config.js must include software.html'
  );
  assert.ok(
    config.includes('drones.html'),
    'vite.config.js must include drones.html'
  );
  assert.ok(
    config.includes('solutions.html'),
    'vite.config.js must include solutions.html'
  );
});
