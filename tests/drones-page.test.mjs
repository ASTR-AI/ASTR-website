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

test('drones.html contains autonomous systems, surveillance drones, drone labs, and metadata', () => {
  const filePath = path.resolve('drones.html');
  assert.ok(fs.existsSync(filePath), 'drones.html should exist');

  const html = fs.readFileSync(filePath, 'utf8');

  // Title and SEO meta
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const titleText = titleMatch
    ? decodeEntities(titleMatch[1]).replace(/\s+/g, ' ').trim()
    : '';
  assert.ok(
    titleText.includes('Drones') || titleText.includes('Robotics'),
    'Title should reflect Drones & Robotics domain'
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
    canonical && (getAttr(canonical, 'href') || '').includes('drones.html'),
    'Canonical link for drones.html should exist'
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
  for (const anchorId of [
    'autonomous-systems',
    'surveillance-drones',
    'drone-labs',
  ]) {
    const sectionRegex = new RegExp(
      `<section\\b[^>]*\\bid=["']${anchorId}["'][^>]*>`,
      'i'
    );
    const sectionMatch = html.match(sectionRegex);
    assert.ok(sectionMatch, `#${anchorId} section must exist`);
    assert.ok(
      /\bscroll-mt-(32|36)\b/.test(sectionMatch[0]),
      `#${anchorId} section must include scroll-mt-32 or scroll-mt-36 for the fixed navbar`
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

  // Verify visible body copy covers all technical offerings
  const bodyMatch = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  assert.ok(bodyMatch, '<body> element must exist');
  const text = stripTags(bodyMatch[1]);

  assert.ok(
    text.includes('Robotics & Drones') &&
      text.includes('Autonomous Aerial Systems & Operational Testbeds'),
    'Hero eyebrow/heading must reflect Robotics & Drones domain'
  );

  // Section 1: Autonomous Systems & Custom Payloads
  assert.ok(
    text.includes('NVIDIA Jetson') && text.includes('Raspberry Pi CM4'),
    'Companion processors (NVIDIA Jetson and Raspberry Pi CM4) must be mentioned'
  );
  assert.ok(
    text.includes('LiDAR') &&
      text.includes('multispectral') &&
      text.includes('thermal'),
    'Custom sensor pods (LiDAR, multispectral, thermal) must be mentioned'
  );
  assert.ok(
    text.includes('GPS-denied'),
    'GPS-denied navigation must be mentioned'
  );

  // Section 2: Survey & Surveillance Drones
  assert.ok(
    text.includes('Industrial Inspection') ||
      text.includes('industrial inspection'),
    'Long-range industrial inspection must be mentioned'
  );
  assert.ok(
    text.includes('Perimeter') || text.includes('perimeter'),
    'Automated perimeter security patrol must be mentioned'
  );
  assert.ok(
    text.includes('Photogrammetry') || text.includes('photogrammetry'),
    'Aerial photogrammetry & topographic surveying must be mentioned'
  );

  // Section 3: Turnkey Drone Labs & Flight Testbeds
  assert.ok(
    text.includes('Flight Cage') ||
      text.includes('flight cage') ||
      text.includes('flight cages'),
    'Turnkey indoor flight cages with safety netting must be mentioned'
  );
  assert.ok(
    text.includes('Telemetry') || text.includes('telemetry'),
    'Telemetry command desks/stations must be mentioned'
  );
  assert.ok(
    text.includes('Calibration') || text.includes('calibration'),
    'Sensor calibration fixtures must be mentioned'
  );
  assert.ok(
    text.includes('DGCA'),
    'DGCA compliant training frameworks must be mentioned'
  );

  // Verify Flight Systems CTA linking to connect.html
  const anchorTags = getTagAttributes(html, 'a');
  const connectLink = anchorTags.find((attrs) =>
    (getAttr(attrs, 'href') || '').startsWith('connect.html')
  );
  assert.ok(connectLink, 'Flight Systems CTA must link to connect.html');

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
    '<script type="module" src="main.js"> must be included'
  );
});
