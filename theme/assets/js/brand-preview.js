/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Runs in the <head> of each component preview so the saved brand (from
// brand.js) applies before first paint.
const storageKey = 'protocol-brand';

function applySavedBrand() {
    const saved = window.localStorage.getItem(storageKey);
    document.documentElement.setAttribute('data-brand', ['mozilla', 'firefox'].includes(saved) ? saved : 'mozilla');
}

try {
    applySavedBrand();

    // A "full view" preview doesn't load brand.js, so follow changes made in
    // other tabs here, falling back to Mozilla if the choice is cleared.
    window.addEventListener('storage', (e) => {
        if (e.key === storageKey || e.key === null) {
            applySavedBrand();
        }
    });
} catch {
    // Storage is blocked, so the switch is hidden and previews stay Mozilla.
}
