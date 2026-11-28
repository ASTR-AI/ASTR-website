import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

function createDomEnvironment() {
  const docListeners = new Map();
  const winListeners = new Map();

  function parseAttributes(attrString) {
    const attrs = {};
    const regex =
      /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
    let match;
    while ((match = regex.exec(attrString)) !== null) {
      const name = match[1];
      const value = match[2] ?? match[3] ?? match[4] ?? '';
      attrs[name] = value;
    }
    return attrs;
  }

  class MiniElement {
    constructor(tagName, ownerDocument) {
      this.tagName = tagName.toUpperCase();
      this.ownerDocument = ownerDocument;
      this.attributes = {};
      this.children = [];
      this.parentNode = null;
      this.style = {};
      this.listeners = new Map();
      this._classSet = new Set();
      this._textContent = '';
      this.inert = false;
      this.offsetLeft = 0;
      this.offsetWidth = 80;
      this.classList = {
        add: (...tokens) => tokens.forEach((t) => t && this._classSet.add(t)),
        remove: (...tokens) => tokens.forEach((t) => this._classSet.delete(t)),
        contains: (token) => this._classSet.has(token),
        toggle: (token, force) => {
          if (force === undefined) {
            if (this._classSet.has(token)) {
              this._classSet.delete(token);
              return false;
            }
            this._classSet.add(token);
            return true;
          }
          if (force) this._classSet.add(token);
          else this._classSet.delete(token);
          return Boolean(force);
        },
      };
    }

    setAttribute(name, value) {
      const str = String(value);
      this.attributes[name] = str;
      if (name === 'class') {
        this._classSet = new Set(str.split(/\s+/).filter(Boolean));
      }
    }

    getAttribute(name) {
      if (name === 'class') return Array.from(this._classSet).join(' ');
      return Object.prototype.hasOwnProperty.call(this.attributes, name)
        ? this.attributes[name]
        : null;
    }

    hasAttribute(name) {
      return Object.prototype.hasOwnProperty.call(this.attributes, name);
    }

    get id() {
      return this.attributes.id || '';
    }

    get textContent() {
      if (this.children.length === 0) return this._textContent;
      return (
        this._textContent +
        this.children.map((child) => child.textContent).join('')
      );
    }

    set textContent(val) {
      this._textContent = String(val);
      this.children = [];
    }

    set innerHTML(html) {
      this.children = [];
      this._textContent = '';
      const voidTags = new Set([
        'img',
        'input',
        'br',
        'hr',
        'meta',
        'link',
        'path',
      ]);
      const stack = [this];
      const tokenRegex =
        /<!--[\s\S]*?-->|<\/?([a-zA-Z0-9-]+)((?:"[^"]*"|'[^']*'|[^>"'])*)>|([^<]+)/g;
      let match;

      while ((match = tokenRegex.exec(html)) !== null) {
        if (match[0].startsWith('<!--')) continue;
        if (match[3] !== undefined) {
          stack[stack.length - 1]._textContent += match[3];
          continue;
        }
        const full = match[0];
        const tag = match[1].toLowerCase();
        const attrPart = match[2] || '';
        const isClosing = full.startsWith('</');
        const isSelfClosing = full.endsWith('/>') || voidTags.has(tag);

        if (isClosing) {
          for (let i = stack.length - 1; i > 0; i--) {
            if (stack[i].tagName === tag.toUpperCase()) {
              stack.length = i;
              break;
            }
          }
        } else {
          const el = new MiniElement(tag, this.ownerDocument);
          const attrs = parseAttributes(attrPart.replace(/\/$/, ''));
          for (const [k, v] of Object.entries(attrs)) {
            el.setAttribute(k, v);
          }
          const parent = stack[stack.length - 1];
          el.parentNode = parent;
          parent.children.push(el);
          if (!isSelfClosing) {
            stack.push(el);
          }
        }
      }
    }

    addEventListener(type, fn) {
      if (!this.listeners.has(type)) this.listeners.set(type, []);
      this.listeners.get(type).push(fn);
    }

    dispatchEvent(event) {
      const evt = {
        target: this,
        currentTarget: this,
        preventDefault() {},
        stopPropagation() {},
        ...event,
      };
      let node = this;
      while (node) {
        const list = node.listeners?.get(evt.type) || [];
        for (const fn of list) {
          fn.call(node, evt);
        }
        node = node.parentNode;
      }
      return true;
    }

    contains(other) {
      let cur = other;
      while (cur) {
        if (cur === this) return true;
        cur = cur.parentNode;
      }
      return false;
    }

    focus() {
      this.ownerDocument.activeElement = this;
    }

    matchesSimple(part) {
      const attrMatches = [...part.matchAll(/\[([^\]=]+)(?:="([^"]*)")?\]/g)];
      for (const [, attrName, attrVal] of attrMatches) {
        if (!this.hasAttribute(attrName)) return false;
        if (attrVal !== undefined && this.getAttribute(attrName) !== attrVal) {
          return false;
        }
      }
      const withoutAttrs = part.replace(/\[[^\]]+\]/g, '');
      const idMatches = [...withoutAttrs.matchAll(/#([a-zA-Z0-9_-]+)/g)].map(
        (m) => m[1]
      );
      for (const id of idMatches) {
        if (this.id !== id) return false;
      }
      const classMatches = [
        ...withoutAttrs.matchAll(/\.([a-zA-Z0-9_-]+)/g),
      ].map((m) => m[1]);
      for (const cls of classMatches) {
        if (!this._classSet.has(cls)) return false;
      }
      const tagPart = withoutAttrs
        .replace(/#[a-zA-Z0-9_-]+/g, '')
        .replace(/\.[a-zA-Z0-9_-]+/g, '')
        .trim();
      if (tagPart && this.tagName !== tagPart.toUpperCase()) {
        return false;
      }
      return true;
    }

    querySelectorAll(selector) {
      const selectors = selector.split(',').map((s) => s.trim());
      const results = [];
      const visit = (node) => {
        for (const child of node.children) {
          for (const sel of selectors) {
            const parts = sel.split(/\s+/).filter(Boolean);
            const last = parts[parts.length - 1];
            if (child.matchesSimple(last)) {
              if (parts.length === 1) {
                results.push(child);
                break;
              }
              let ancestor = child.parentNode;
              let idx = parts.length - 2;
              while (ancestor && idx >= 0) {
                if (ancestor.matchesSimple(parts[idx])) idx--;
                ancestor = ancestor.parentNode;
              }
              if (idx < 0) {
                results.push(child);
                break;
              }
            }
          }
          visit(child);
        }
      };
      visit(this);
      return results;
    }

    querySelector(selector) {
      return this.querySelectorAll(selector)[0] || null;
    }
  }

  const document = {
    activeElement: null,
    body: null,
    addEventListener(type, fn) {
      if (!docListeners.has(type)) docListeners.set(type, []);
      docListeners.get(type).push(fn);
    },
    dispatchEvent(event) {
      const list = docListeners.get(event.type) || [];
      list.forEach((fn) => fn(event));
    },
    querySelector(selector) {
      return this.body.querySelector(selector);
    },
    querySelectorAll(selector) {
      return this.body.querySelectorAll(selector);
    },
  };
  document.body = new MiniElement('body', document);

  const registry = new Map();
  const windowObj = {
    document,
    scrollY: 0,
    innerWidth: 1280,
    location: { pathname: '/index.html' },
    matchMedia: () => ({
      matches: false,
      addEventListener() {},
    }),
    addEventListener(type, fn) {
      if (!winListeners.has(type)) winListeners.set(type, []);
      winListeners.get(type).push(fn);
    },
    setTimeout,
    clearTimeout,
    setInterval: () => 0,
    clearInterval: () => {},
  };

  class CustomHTMLElement extends MiniElement {
    constructor() {
      super('astr-element', document);
    }
  }

  const customElements = {
    define(tagName, ctor) {
      registry.set(tagName.toLowerCase(), ctor);
    },
    get(tagName) {
      return registry.get(tagName.toLowerCase());
    },
  };

  const context = vm.createContext({
    window: windowObj,
    document,
    HTMLElement: CustomHTMLElement,
    customElements,
    console: { log() {}, warn() {}, error() {} },
    setTimeout,
    clearTimeout,
    setInterval: () => 0,
    clearInterval: () => {},
  });
  windowObj.HTMLElement = CustomHTMLElement;
  windowObj.customElements = customElements;

  const code = fs.readFileSync(path.resolve('components.js'), 'utf8');
  vm.runInContext(code, context);

  const NavbarCtor = customElements.get('astr-navbar');
  const navbar = new NavbarCtor();
  navbar.tagName = 'ASTR-NAVBAR';
  navbar.parentNode = document.body;
  document.body.children.push(navbar);
  navbar.connectedCallback();

  return { window: windowObj, document, navbar };
}

test('AstrNavbar renders Glisse Liquid Glass mega-menu with 3 domains and correct anchors', () => {
  const { navbar } = createDomEnvironment();
  assert.ok(navbar, 'astr-navbar should be present');

  const megaMenu = navbar.querySelector('#solutionsMegaMenu');
  assert.ok(megaMenu, 'solutionsMegaMenu should exist inside navbar');

  // Verify 3 columns exist
  const hardwareCol = megaMenu.querySelector('[data-menu-col="hardware"]');
  const softwareCol = megaMenu.querySelector('[data-menu-col="software"]');
  const dronesCol = megaMenu.querySelector('[data-menu-col="drones"]');
  assert.ok(hardwareCol, 'Hardware column should exist');
  assert.ok(softwareCol, 'Software column should exist');
  assert.ok(dronesCol, 'Drones column should exist');

  // Verify critical links and anchors
  const expectedLinks = [
    'hardware.html#compute',
    'hardware.html#networking-surveillance',
    'hardware.html#turnkey-labs',
    'velocity.html',
    'software.html#orbit-ems',
    'software.html#custom-software',
    'drones.html#autonomous-systems',
    'drones.html#surveillance-drones',
    'drones.html#drone-labs',
    'connect.html',
  ];

  for (const href of expectedLinks) {
    const link = megaMenu.querySelector(`a[href="${href}"]`);
    assert.ok(link, `Link to ${href} should be present in mega-menu`);
  }
});

test('Mobile navigation includes expandable solutions accordion', () => {
  const { navbar } = createDomEnvironment();
  const mobileSolutionsToggle = navbar.querySelector('#mobileSolutionsToggle');
  assert.ok(
    mobileSolutionsToggle,
    'Mobile solutions toggle button should exist'
  );
  assert.equal(mobileSolutionsToggle.getAttribute('aria-expanded'), 'false');

  const mobileSolutionsMenu = navbar.querySelector('#mobileSolutionsMenu');
  assert.ok(
    mobileSolutionsMenu,
    'Mobile solutions collapsible menu should exist'
  );

  for (const href of [
    'solutions.html',
    'hardware.html',
    'software.html',
    'drones.html',
  ]) {
    const link = mobileSolutionsMenu.querySelector(`a[href="${href}"]`);
    assert.ok(link, `Mobile accordion should link to ${href}`);
  }

  // Toggle open and closed
  mobileSolutionsToggle.dispatchEvent({ type: 'click' });
  assert.equal(mobileSolutionsToggle.getAttribute('aria-expanded'), 'true');
  assert.equal(mobileSolutionsMenu.classList.contains('hidden'), false);

  mobileSolutionsToggle.dispatchEvent({ type: 'click' });
  assert.equal(mobileSolutionsToggle.getAttribute('aria-expanded'), 'false');
  assert.equal(mobileSolutionsMenu.classList.contains('hidden'), true);
});

test('Desktop mega-menu handles hover timers, Escape key, and aria-expanded state', async () => {
  const { document, navbar } = createDomEnvironment();
  const trigger = navbar.querySelector('#solutionsTrigger');
  const megaMenu = navbar.querySelector('#solutionsMegaMenu');

  assert.ok(trigger, '#solutionsTrigger should exist');
  assert.equal(trigger.getAttribute('href'), 'solutions.html');
  assert.equal(trigger.getAttribute('aria-haspopup'), 'true');
  assert.equal(trigger.getAttribute('aria-expanded'), 'false');
  assert.equal(megaMenu.classList.contains('open'), false);

  // Hover opens after 150ms delay
  trigger.dispatchEvent({ type: 'mouseenter' });
  assert.equal(megaMenu.classList.contains('open'), false);
  await new Promise((resolve) => setTimeout(resolve, 175));
  assert.equal(megaMenu.classList.contains('open'), true);
  assert.equal(trigger.getAttribute('aria-expanded'), 'true');

  // Leaving trigger starts 200ms exit lag; entering megaMenu cancels close
  trigger.dispatchEvent({ type: 'mouseleave' });
  await new Promise((resolve) => setTimeout(resolve, 100));
  assert.equal(megaMenu.classList.contains('open'), true);
  megaMenu.dispatchEvent({ type: 'mouseenter' });
  await new Promise((resolve) => setTimeout(resolve, 150));
  assert.equal(megaMenu.classList.contains('open'), true);

  // Escape closes mega-menu and returns focus to trigger
  navbar.dispatchEvent({ type: 'keydown', key: 'Escape' });
  assert.equal(megaMenu.classList.contains('open'), false);
  assert.equal(trigger.getAttribute('aria-expanded'), 'false');
  assert.equal(document.activeElement, trigger);

  // Re-open and test 200ms mouseleave exit lag
  trigger.dispatchEvent({ type: 'mouseenter' });
  await new Promise((resolve) => setTimeout(resolve, 175));
  assert.equal(megaMenu.classList.contains('open'), true);
  megaMenu.dispatchEvent({ type: 'mouseleave' });
  await new Promise((resolve) => setTimeout(resolve, 230));
  assert.equal(megaMenu.classList.contains('open'), false);
  assert.equal(trigger.getAttribute('aria-expanded'), 'false');
});
