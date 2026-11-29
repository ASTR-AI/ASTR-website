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

test('hardware.html contains all required sections, anchors, meta tags, and offerings', () => {
  const filePath = path.resolve('hardware.html');
  assert.ok(fs.existsSync(filePath), 'hardware.html should exist');

  const html = fs.readFileSync(filePath, 'utf8');

  // Title and SEO meta
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const titleText = titleMatch
    ? decodeEntities(titleMatch[1]).replace(/\s+/g, ' ').trim()
    : '';
  assert.ok(
    titleText.includes('Hardware & Infrastructure'),
    'Title should reflect Hardware & Infrastructure domain'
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
    canonical && (getAttr(canonical, 'href') || '').includes('hardware.html'),
    'Canonical link for hardware.html should exist'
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
    'networking-surveillance',
    'compute',
    'turnkey-labs',
  ]) {
    const sectionRegex = new RegExp(
      `<section\\b[^>]*\\bid=["']${anchorId}["'][^>]*>`,
      'i'
    );
    const sectionMatch = html.match(sectionRegex);
    assert.ok(sectionMatch, `#${anchorId} section must exist`);
    assert.ok(
      /\bscroll-mt-(24|28|32|36)\b/.test(sectionMatch[0]),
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

  // Verify offerings are mentioned in visible body text
  const bodyMatch = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  assert.ok(bodyMatch, '<body> element must exist');
  const text = stripTags(bodyMatch[1]);

  assert.ok(
    text.includes('Hardware & Infrastructure') &&
      text.includes(
        'High-Performance Compute, Intelligent Networking & Turnkey Labs'
      ),
    'Hero heading/sub-eyebrow must reflect Hardware & Infrastructure domain'
  );
  assert.ok(
    text.includes('CCTV') && text.includes('Surveillance'),
    'CCTV and Surveillance must be included'
  );
  assert.ok(
    text.includes('Structured') &&
      (text.includes('Fiber') || text.includes('Cat6')),
    'Structured fiber/copper cabling must be included'
  );
  assert.ok(
    text.includes('Routing') && text.includes('Switching'),
    'Routing and Switching must be included'
  );
  assert.ok(
    text.includes('GPU') &&
      text.includes('H100') &&
      text.includes('A100') &&
      text.includes('L40S'),
    'GPU Clusters (H100/A100/L40S) must be included'
  );
  assert.ok(
    text.includes('Workstation') && text.includes('Desktop'),
    'Engineering Workstations and Enterprise Desktops must be included'
  );
  assert.ok(
    text.includes('Interactive') &&
      text.includes('Video Wall') &&
      text.includes('Kiosk'),
    'Interactive Flat Panels, Video Walls, and Digital Kiosks must be included'
  );
  assert.ok(
    text.includes('Smart Class') && text.includes('Auditorium'),
    'Smart Classrooms and Auditoriums must be included'
  );
  assert.ok(
    text.includes('AI') && text.includes('Drone') && text.includes('Lab'),
    'AI & Drone Research Labs must be included'
  );

  // Verify Consultation CTA linking to connect.html
  assert.ok(
    /<a\b[^>]*\bhref=["']connect\.html[^"']*["'][^>]*>/i.test(html),
    'Consultation CTA must link to connect.html'
  );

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

  // GSAP and ScrollTrigger scripts must be included to avoid console errors
  assert.ok(
    html.includes('cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js'),
    'GSAP script must be included in <head>'
  );
  assert.ok(
    html.includes(
      'cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js'
    ),
    'ScrollTrigger script must be included in <head>'
  );

  // Whiteboard color buttons must all have aria-label for accessibility
  const wbButtons =
    html.match(
      /<button\b[^>]*class=["'][^"']*wb-color-btn[^"']*["'][^>]*>/gi
    ) || [];
  assert.ok(
    wbButtons.length >= 4,
    'At least 4 whiteboard color buttons should exist'
  );
  for (const btn of wbButtons) {
    assert.ok(
      /\baria-label=["'][^"']+["']/.test(btn),
      'Each wb-color-btn must have an aria-label'
    );
  }

  // Kiosk pass must be an in-screen view rather than browser native alert()
  assert.ok(
    html.includes('id="kioskViewPass"'),
    'Kiosk pass view panel #kioskViewPass must exist in DOM'
  );
  const jsContent = fs.readFileSync(path.resolve('hardware.js'), 'utf8');
  assert.ok(
    !jsContent.includes('alert('),
    'hardware.js must not call blocking window.alert()'
  );

  // Touch action touch-none on interactive canvas elements
  assert.ok(
    html.includes('id="whiteboardCanvas"') &&
      /id=["']whiteboardCanvas["'][^>]*\btouch-none\b/.test(html),
    'whiteboardCanvas must have touch-none class to prevent page scroll while drawing'
  );
  assert.ok(
    html.includes('id="hardwareIsometricCanvas"') &&
      /id=["']hardwareIsometricCanvas["'][^>]*\btouch-none\b/.test(html),
    'hardwareIsometricCanvas must have touch-none class to prevent scroll fighting on 3D orbit'
  );
});
