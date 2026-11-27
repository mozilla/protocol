/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Site-wide Mozilla/Firefox brand switch for component previews. The choice
// is saved in localStorage, which previews read before first paint (see
// brand-preview.js). The switch is only shown when storage works (see the
// has-brand-switch check in partials/head.nunj).
const storageKey = 'protocol-brand';
const brands = ['mozilla', 'firefox'];
const controls = document.querySelector('.Header-brand-controls');

if (controls && document.documentElement.classList.contains('has-brand-switch')) {
    const saved = window.localStorage.getItem(storageKey);
    const current = brands.includes(saved) ? saved : 'mozilla';
    controls.querySelector(`input[value="${current}"]`).checked = true;

    controls.addEventListener('change', (e) => {
        const brand = e.target.value;
        window.localStorage.setItem(storageKey, brand);
        document.querySelectorAll('.Preview-iframe').forEach((iframe) => {
            // An iframe that hasn't started loading has no documentElement yet;
            // it reads the saved choice when it does load.
            const root = iframe.contentDocument && iframe.contentDocument.documentElement;
            if (root) {
                root.setAttribute('data-brand', brand);
            }
        });
    });
}
