import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM, VirtualConsole } from 'jsdom';
import { mountPortalScene, mountScrollSculpture } from '../src/home-scenes.js';

const root = new URL('../', import.meta.url);
const teamNumbers = ['972532121036', '972584003302', '972584429998'];
const inquiryNumbers = [teamNumbers[2], teamNumbers[0], teamNumbers[1]];

// Execute the actual page scripts in an offline DOM. This does not test CSS layout
// or replace the browser checks required before publishing. No resources are loaded
// and window.open is intercepted: these checks never contact the THARA team.
function page(t, { file = 'index.html', observers = true, systemReduced = false, savedReduced = false, nativeGallery = false } = {}) {
  const errors = [], frames = new Map(), intersections = [], scrolls = [], opened = [];
  let sequence = 0;
  const console = new VirtualConsole();
  console.on('jsdomError', error => errors.push(error));
  const dom = new JSDOM(readFileSync(new URL(file, root), 'utf8'), {
    url: `https://thara.test/${file}`, runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: console
  });
  const w = dom.window, d = w.document;
  t.after(() => { w.close(); assert.deepEqual(errors, [], 'the real page scripts must not throw'); });
  const media = new w.EventTarget();
  media.matches = systemReduced;
  w.matchMedia = () => media;
  if (savedReduced) w.localStorage.setItem('thara-motion', 'reduced');
  w.requestAnimationFrame = callback => { frames.set(++sequence, callback); return sequence; };
  w.cancelAnimationFrame = id => frames.delete(id);
  w.Element.prototype.scrollIntoView = function (options) { scrolls.push({ element: this, options }); };
  if (nativeGallery) {
    w.HTMLDialogElement.prototype.showModal = function () {
      this.open = true;
      this.querySelector('[autofocus]').focus();
    };
    w.HTMLDialogElement.prototype.close = function () {
      this.open = false;
      this.dispatchEvent(new w.Event('close'));
    };
    w.Image.prototype.decode = () => Promise.resolve();
  }
  w.open = (...args) => { opened.push(args); return null; };
  w.addEventListener('error', event => errors.push(event.error));
  if (observers) {
    w.IntersectionObserver = class {
      constructor(callback) { this.callback = callback; this.targets = new Set(); intersections.push(this); }
      observe(target) { this.targets.add(target); }
      unobserve(target) { this.targets.delete(target); }
      disconnect() { this.targets.clear(); }
      show(target) { this.callback([{ target, isIntersecting: true }], this); }
    };
    w.ResizeObserver = class { observe() {} disconnect() {} };
  }
  const scripts = file === 'contact.html' ? ['script.js', 'public-site.js', 'owners.js', 'support.js'] : ['script.js', 'premium.js', 'public-site.js', 'inquiry.js'];
  for (const script of scripts) w.eval(readFileSync(new URL(script, root), 'utf8'));
  return {
    w, d, media, frames, intersections, scrolls, opened,
    input(id, value) {
      const input = d.getElementById(id); input.value = value;
      input.dispatchEvent(new w.Event('input', { bubbles: true }));
    },
    submit(id) { d.getElementById(id).dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true })); },
    key(key) { d.dispatchEvent(new w.KeyboardEvent('keydown', { key, bubbles: true })); },
    flushFrames() { const pending = [...frames.values()]; frames.clear(); pending.forEach(callback => callback(w.performance.now() + 16)); }
  };
}

const inquiryDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Jerusalem' }).format(new Date(Date.now() + 86400000));

function fillHome(p) {
  p.input('homeInquiryName', 'أبو يوسف & العائلة');
  p.input('homeInquiryDate', inquiryDate);
  p.input('homeInquiryGuests', '8');
  p.input('homeInquiryRooms', '4 غرف');
  p.input('homeInquiryNotes', 'هل المسبح مُدفأ؟ + موعد الوصول 15:00');
}

function assertContacts(container, attribute, expectedParts, numbers = teamNumbers) {
  const links = [...container.querySelectorAll('a')];
  assert.equal(links.length, 3);
  links.forEach((link, index) => {
    const url = new URL(link.href);
    assert.equal(url.origin, 'https://wa.me');
    assert.equal(url.pathname, `/${numbers[index]}`);
    assert.equal(link.getAttribute(attribute), numbers[index]);
    const message = url.searchParams.get('text');
    for (const part of expectedParts) assert.ok(message.includes(part), `message must preserve ${part}`);
    assert.equal(link.rel, 'noopener noreferrer');
  });
}

test('home inquiry validates, previews three encoded contact choices and invalidates edited requests', t => {
  const p = page(t), contacts = p.d.getElementById('homeInquiryContacts');
  p.submit('homeInquiryForm'); assert.equal(contacts.hidden, true);
  fillHome(p); p.input('homeInquiryGuests', '0');
  p.submit('homeInquiryForm'); assert.equal(contacts.hidden, true);
  p.input('homeInquiryGuests', '8'); p.submit('homeInquiryForm');
  assert.equal(contacts.hidden, false);
  assertContacts(contacts, 'data-whatsapp-number', ['أبو يوسف & العائلة', inquiryDate, '8', '4 غرف', 'مُدفأ؟ + موعد الوصول 15:00'], inquiryNumbers);
  assert.equal(p.d.activeElement, contacts.querySelector('[data-inquiry-focus]'));
  assert.equal(contacts.querySelector('[data-inquiry-message]').value, new URL(contacts.querySelector('a').href).searchParams.get('text'));
  assert.equal(p.scrolls.at(-1).options.behavior, 'smooth');
  assert.equal(p.opened.length, 0);
  p.input('homeInquiryNotes', 'طلب معدل'); assert.equal(contacts.hidden, true);
  assert.equal(contacts.querySelector('a').hasAttribute('href'), false);
});

test('missing intersection/resize APIs do not disable the home form or hide content', t => {
  const p = page(t, { observers: false });
  fillHome(p); p.submit('homeInquiryForm');
  assert.equal(p.d.getElementById('homeInquiryContacts').hidden, false);
  assert.equal(p.d.querySelector('.home-hero-copy').hidden, false);
  assert.equal(p.d.querySelectorAll('.public-villa-card:not([hidden])').length, 3);
});

for (const preference of ['system', 'saved', 'toggle']) {
  test(`home inquiry respects ${preference} reduced motion`, t => {
    const p = page(t, { systemReduced: preference === 'system', savedReduced: preference === 'saved' });
    if (preference === 'toggle') p.d.querySelector('[data-motion-toggle]').click();
    fillHome(p); p.submit('homeInquiryForm');
    assert.equal(p.scrolls.at(-1).options.behavior, 'auto');
    assert.equal(p.d.documentElement.classList.contains('motion-ready'), false);
    assert.equal(p.d.querySelector('[data-motion-toggle]').getAttribute('aria-pressed'), 'true');
    assert.equal(p.opened.length, 0);
  });
}

test('a system preference change disables homepage transitions without hiding content', t => {
  const p = page(t);
  assert.ok(p.d.documentElement.classList.contains('motion-ready'));
  p.media.matches = true; p.media.dispatchEvent(new p.w.Event('change'));
  assert.ok(!p.d.documentElement.classList.contains('motion-ready'));
  assert.equal(p.d.querySelector('.home-actions a').hash, '#homeVillas');
  p.media.matches = false; p.media.dispatchEvent(new p.w.Event('change'));
  assert.ok(p.d.documentElement.classList.contains('motion-ready'));
});

test('mobile navigation closes with Escape, outside clicks and desktop resize', t => {
  const p = page(t), button = p.d.getElementById('menuButton'), nav = p.d.getElementById('mainNav');
  p.w.innerWidth = 390;
  button.click(); assert.equal(button.getAttribute('aria-expanded'), 'true');
  assert.ok(p.d.body.classList.contains('menu-open'));
  p.key('Escape'); assert.equal(button.getAttribute('aria-expanded'), 'false');
  assert.equal(p.d.activeElement, button);
  button.click(); p.d.querySelector('main').click(); assert.ok(!nav.classList.contains('active'));
  button.click(); p.w.innerWidth = 1180; p.w.dispatchEvent(new p.w.Event('resize'));
  assert.ok(!nav.classList.contains('active')); assert.ok(!p.d.body.classList.contains('menu-open'));
});

test('the WhatsApp team picker dismisses and preserves the correct person/message', t => {
  const p = page(t), picker = p.d.querySelector('.whatsapp-picker');
  picker.querySelector('button').click();
  assert.ok(picker.classList.contains('active'));
  p.key('Escape');
  assert.ok(!picker.classList.contains('active'));
  picker.querySelector('button').click();
  p.d.querySelector('main').click();
  assert.ok(!picker.classList.contains('active'));
  for (const link of p.d.querySelectorAll('.whatsapp-link')) {
    link.click();
    const [href, target, features] = p.opened.at(-1), url = new URL(href);
    assert.equal(url.pathname, `/${link.dataset.whatsappNumber}`);
    assert.equal(url.searchParams.get('text'), link.dataset.message);
    assert.equal(target, '_blank'); assert.ok(features.split(',').includes('noopener'));
  }
});

test('shared gallery advances, wraps and restores the opening thumbnail', async t => {
  const p = page(t, { nativeGallery: true });
  const triggers = [...p.d.querySelectorAll('[data-gallery-photo]')];
  const box = p.d.querySelector('[data-public-gallery]');
  const image = box.querySelector('[data-gallery-image]');
  const shown = () => new Promise(resolve => setImmediate(resolve));
  triggers[0].click(); await shown();
  assert.equal(box.open, true);
  assert.equal(p.d.activeElement, box.querySelector('[data-gallery-close]'));
  assert.equal(image.src, triggers[0].href);
  box.querySelector('[data-gallery-next]').click(); await shown();
  assert.equal(image.src, triggers[1].href);
  for (let index = 0; index < 2; index++) {
    box.dispatchEvent(new p.w.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await shown();
  }
  assert.equal(image.src, triggers.at(-1).href);
  assert.match(box.querySelector('[data-gallery-caption]').textContent, new RegExp(image.alt));
  box.querySelector('[data-gallery-close]').click();
  assert.equal(box.open, false);
  assert.equal(p.d.activeElement, triggers[0]);
});

for (const reduced of [false, true]) {
  test(`owner inquiry preserves required validation and selected services (${reduced ? 'reduced' : 'full'} motion)`, t => {
    const p = page(t, { file: 'contact.html', savedReduced: reduced }), contacts = p.d.getElementById('ownersContactPicker');
    p.submit('ownersForm'); assert.equal(contacts.hidden, true);
    p.input('ownersName', 'أبو يوسف'); p.input('ownersPhone', '+972 53 000 0000');
    p.input('ownersLocation', 'أريحا'); p.input('ownersDetails', 'فيلا & مسبح + حديقة');
    p.d.querySelector('input[value="تصوير"]').checked = true;
    p.d.querySelector('input[value="إدارة حجوزات"]').checked = true;
    p.submit('ownersForm'); assert.equal(contacts.hidden, false);
    assertContacts(contacts, 'data-owner-number', ['أبو يوسف', '+972 53 000 0000', 'أريحا', 'تصوير، إدارة حجوزات', 'فيلا & مسبح + حديقة']);
    assert.equal(p.scrolls.at(-1).options.behavior, reduced ? 'auto' : 'smooth');
    assert.equal(p.d.activeElement, contacts.querySelector('[data-owner-preview-title]')); assert.equal(p.opened.length, 0);
    const draft = contacts.querySelector('textarea');
    assert.equal(draft.value, new URL(contacts.querySelector('a').href).searchParams.get('text'));
    p.input('ownersDetails', 'معلومات أحدث'); assert.equal(contacts.hidden, true);
    assert.equal(contacts.querySelector('a').hasAttribute('href'), false);
  });
}

test('owner inquiry keeps a selectable draft when Clipboard is unavailable', async t => {
  const p = page(t, { file: 'contact.html' });
  p.input('ownersName', 'مالك تجريبي');
  p.input('ownersLocation', 'أريحا');
  p.d.querySelector('input[value="تسويق"]').checked = true;
  p.submit('ownersForm');
  const message = p.d.querySelector('[data-owner-message]');
  p.d.querySelector('[data-owner-copy]').click();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(p.d.activeElement, message);
  assert.equal(message.selectionEnd, message.value.length);
  assert.match(p.d.querySelector('[data-owner-copy-status]').textContent, /انسخها/);
  p.d.querySelector('[data-owner-edit]').click();
  assert.equal(p.d.activeElement.id, 'ownersName');
  assert.equal(p.d.getElementById('ownersLocation').value, 'أريحا');
  assert.equal(p.opened.length, 0);
});

function withSceneGlobals(p, work) {
  const names = ['window', 'document', 'matchMedia', 'getComputedStyle', 'addEventListener',
    'requestAnimationFrame', 'cancelAnimationFrame', 'IntersectionObserver', 'ResizeObserver', 'AbortController'];
  const originals = names.map(name => Object.getOwnPropertyDescriptor(globalThis, name));
  try {
    for (const name of names) {
      const value = name === 'window' ? p.w : p.w[name];
      Object.defineProperty(globalThis, name, { configurable: true, writable: true,
        value: ['matchMedia', 'getComputedStyle', 'addEventListener', 'requestAnimationFrame', 'cancelAnimationFrame'].includes(name)
          ? value.bind(p.w) : value });
    }
    work();
  } finally {
    p.w.dispatchEvent(new p.w.Event('pagehide'));
    names.forEach((name, index) => {
      if (originals[index]) Object.defineProperty(globalThis, name, originals[index]);
      else delete globalThis[name];
    });
  }
}

test('actual portal controls keep a paused viewpoint, change manual angles and honor reduced motion', t => {
  const p = page(t);
  // The legacy scene is tested independently of the homepage that replaced it.
  p.d.body.insertAdjacentHTML('beforeend', `
    <div data-portal-scene>
      <div data-portal-camera><div data-portal-world><div data-portal-orbit></div></div></div>
      <button data-scene-theme="day"></button><button data-scene-theme="night"></button>
      <button data-scene-pause></button><button data-scene-turn></button>
    </div>`);
  withSceneGlobals(p, () => {
    const host = p.d.querySelector('[data-portal-scene]'), camera = host.querySelector('[data-portal-camera]');
    const orbit = host.querySelector('[data-portal-orbit]'), pause = host.querySelector('[data-scene-pause]');
    // Synthetic geometry is only for event/pose testing; it makes no layout claim.
    host.getBoundingClientRect = camera.getBoundingClientRect = () => ({ width: 400, height: 340, left: 0, top: 0 });
    mountPortalScene(host);
    const observerCount = p.intersections.length;
    mountPortalScene(host); assert.equal(p.intersections.length, observerCount);
    assert.equal(host.dataset.sceneState, 'ready');
    p.intersections.filter(observer => observer.targets.has(host)).at(-1).show(host); p.flushFrames();
    const move = new p.w.MouseEvent('pointermove', { clientX: 400, clientY: 340 });
    Object.defineProperty(move, 'pointerType', { value: 'mouse' }); host.dispatchEvent(move); p.flushFrames();
    pause.click(); p.flushFrames();
    const frozen = orbit.style.getPropertyValue('--portal-y');
    host.dispatchEvent(new p.w.Event('pointerleave')); p.flushFrames();
    assert.equal(orbit.style.getPropertyValue('--portal-y'), frozen);
    assert.equal(host.dataset.scenePaused, 'true'); assert.equal(pause.getAttribute('aria-pressed'), 'true');
    host.querySelector('[data-scene-turn]').click(); p.flushFrames();
    assert.notEqual(orbit.style.getPropertyValue('--portal-y'), frozen);
    host.querySelector('[data-scene-theme="night"]').click();
    assert.equal(host.dataset.sceneTheme, 'night');
    assert.equal(host.querySelector('[data-scene-theme="night"]').getAttribute('aria-pressed'), 'true');
    assert.equal(host.querySelector('[data-scene-theme="day"]').getAttribute('aria-pressed'), 'false');
    p.d.querySelector('[data-motion-toggle]').click(); p.flushFrames();
    assert.equal(pause.disabled, true); assert.equal(host.dataset.motionActive, 'false');
    assert.equal(orbit.style.getPropertyValue('--portal-y'), '8.00deg');
    host.dispatchEvent(move); p.flushFrames(); assert.equal(orbit.style.getPropertyValue('--portal-y'), '8.00deg');
  });
});

test('THARA layers mount once, follow scroll and settle when motion is reduced', t => {
  const p = page(t);
  p.d.body.insertAdjacentHTML('beforeend', `
    <div data-brand-story><div class="brand-story-stage">
      <div data-scroll-sculpture><div data-brand-orbit>
        <div data-brand-letters><span class="brand-metal-face">THARA</span></div>
      </div></div>
    </div></div>`);
  withSceneGlobals(p, () => {
    const host = p.d.querySelector('[data-scroll-sculpture]'), story = host.closest('[data-brand-story]');
    const stage = story.querySelector('.brand-story-stage'), orbit = host.querySelector('[data-brand-orbit]');
    let top = 500;
    story.getBoundingClientRect = () => ({ top, height: 1800 });
    stage.getBoundingClientRect = () => ({ height: 700 }); stage.style.top = '96px';
    mountScrollSculpture(host); mountScrollSculpture(host);
    assert.equal(host.querySelectorAll('.brand-metal-edge').length, 22);
    assert.equal(host.querySelector('.brand-metal-face').textContent, 'THARA');
    p.intersections.filter(observer => observer.targets.has(host)).at(-1).show(host); p.flushFrames();
    const entry = orbit.style.transform;
    top = -400; p.w.dispatchEvent(new p.w.Event('scroll')); p.flushFrames();
    assert.notEqual(orbit.style.transform, entry); assert.equal(story.dataset.storyStep, 'stay');
    p.d.querySelector('[data-motion-toggle]').click(); p.flushFrames();
    const reducedPose = orbit.style.transform;
    top = -1000; p.w.dispatchEvent(new p.w.Event('scroll')); p.flushFrames();
    assert.equal(orbit.style.transform, reducedPose); assert.equal(host.dataset.motionActive, 'false');
  });
});
