import assert from 'node:assert/strict';
import { test } from 'node:test';
import { JSDOM } from 'jsdom';
import React, { act } from 'react';

const dom = new JSDOM('<main></main>', { url: 'https://example.test/?email=private%40example.test' });
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
window.matchMedia = () => ({ matches: true });
const { createRoot } = await import('react-dom/client');
process.env.VITE_FORMSUBMIT_USA_TARGET = 'mock@example.test';
const { UsaConsultationSection } = await import('../src/components/usa/UsaConsultationSection.tsx');
const { USA_AGENCY_DATA } = await import('../src/i18n/usaAgencyData.ts');

for (const [lang, pagePath] of Object.entries({ pt: '/agencia-seo-eua', en: '/en/seo-agency-usa', es: '/es/agencia-seo-estados-unidos' })) {
  test('Consultation form handles failure, retry and confirmed lead: ' + lang, async t => {
    const events = [];
    window.gtag = (...args) => events.push(args);
    const root = createRoot(document.querySelector('main'));
    t.after(async () => { await act(() => root.unmount()); });
    let now = Date.now();
    t.mock.method(Date, 'now', () => now);
    const content = USA_AGENCY_DATA[lang].consultation;
    await act(() => root.render(React.createElement(UsaConsultationSection, {
      lang, htmlLang: lang, pagePath, content, selectedServiceOption: '',
    })));
    now += 2500;
    const form = document.querySelector('form');
    const submit = () => form.dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }));
    const calls = [];
    let respond;
    t.mock.method(globalThis, 'fetch', async (url, options) => {
      calls.push(options);
      return respond(options);
    });
    await act(() => { submit(); });
    assert.equal(calls.length, 0);
    assert.ok(form.querySelector('[role=alert]'));
    const fields = [...form.querySelectorAll('input, textarea, select')].filter(el => !el.name.includes('honey') && el.type !== 'hidden');
    const values = { 'usa-form-name': 'Test Person', 'usa-form-company': 'Test Company', 'usa-form-website': 'example.test', 'usa-form-message': 'Synthetic isolated test message.' };
    await act(() => {
      for (const field of fields) {
        const value = values[field.id] || (field.type === 'email' ? 'private@example.test' : field.tagName === 'SELECT' ? field.options[1].value : '');
        if (!value) continue;
        const set = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(field), 'value').set;
        set.call(field, value);
        field.dispatchEvent(new window.Event(field.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
      }
      fields[0].dispatchEvent(new window.FocusEvent('focusin', { bubbles: true }));
    });
    const fail = [
      () => new Response('{"success":true}', { status: 503 }),
      () => Response.json({ success: false }),
      () => new Response('malformed'),
      () => { throw new TypeError('Network failure'); },
      options => new Promise((_, reject) => options.signal.addEventListener('abort', () => reject(options.signal.reason))),
    ];
    for (const response of fail) {
      respond = response;
      const controller = new AbortController();
      const timer = t.mock.method(AbortSignal, 'timeout', ms => { assert.equal(ms, 20000); return controller.signal; });
      await act(async () => { submit(); controller.abort(); });
      timer.mock.restore();
      assert.ok(form.textContent.includes(content.deliveryErrorTitle));
      assert.equal(events.filter(args => args[1] === 'generate_lead').length, 0);
    }
    let finish;
    respond = () => new Promise(resolve => { finish = resolve; });
    await act(() => { form.querySelector('[role=alert] button').click(); submit(); });
    assert.equal(calls.length, fail.length + 1);
    assert.ok(form.querySelector('button[type=submit]').disabled);
    await act(() => { finish(Response.json({ success: 'true' })); });
    assert.ok(document.body.textContent.includes(content.successTitle));
    assert.equal(events.filter(args => args[1] === 'generate_lead').length, 1);
    assert.equal(events.filter(args => args[1] === 'contact_form_start').length, 1);
    assert.doesNotMatch(JSON.stringify(events), /private@|Test Person|Test Company|Synthetic isolated/);
    assert.equal(JSON.parse(calls[0].body)['Source URL'], 'https://auditoriaseo.com.br' + pagePath);
  });
}

test('WhatsApp CTA records a click without message, recipient or lead event', async () => {
  const { trackWhatsAppLink } = await import('../src/lib/analytics.ts');
  globalThis.Element = window.Element;
  globalThis.HTMLAnchorElement = window.HTMLAnchorElement;
  const events = [];
  window.gtag = (...args) => events.push(args);
  const anchor = document.createElement('a');
  anchor.innerHTML = '<span>Contact</span>';
  anchor.href = 'https://example.test/';
  trackWhatsAppLink(anchor.firstChild);
  anchor.href = 'https://wa.me/12345678?text=private-message';
  trackWhatsAppLink(anchor.firstChild);
  assert.equal(events.length, 1);
  assert.equal(events[0][1], 'whatsapp_click');
  assert.doesNotMatch(JSON.stringify(events), /12345678|private-message/);
});
