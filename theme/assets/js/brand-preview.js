/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Runs in the <head> of each component preview so the brand applies before
// first paint. Order: a ?brand= query param, then the docs page's ?brand= and
// current switch (data-preview-brand, set by brand.js), then the saved choice.
// The docs page's URL is checked too because this can run before brand.js.
const storageKey = 'protocol-brand';
const brands = ['mozilla', 'firefox'];
const isEmbedded = window.parent !== window;

function fromParent() {
    if (!isEmbedded) {
        return [];
    }
    try {
        const parent = window.parent;
        return [
            new URLSearchParams(parent.location.search).get('brand'),
            parent.document.documentElement.getAttribute('data-preview-brand'),
        ];
    } catch {
        // Cross-origin embed; fall through to the saved choice.
        return [];
    }
}

function fromStorage() {
    try {
        return window.localStorage.getItem(storageKey);
    } catch {
        return null;
    }
}

const param = new URLSearchParams(window.location.search).get('brand');
const brand = [param, ...fromParent(), fromStorage()].find((value) => brands.includes(value));

if (brand) {
    document.documentElement.setAttribute('data-brand', brand);
}

// A standalone preview (e.g. "full view") opened with ?brand= keeps that choice
// for later pages, like docs pages do. Embedded previews leave that to brand.js.
if (!isEmbedded && brands.includes(param)) {
    try {
        window.localStorage.setItem(storageKey, param);
    } catch {
        // Storage can be unavailable (e.g. blocked).
    }
}
