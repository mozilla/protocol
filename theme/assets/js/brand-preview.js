/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Runs in the <head> of each component preview so the saved brand (from
// brand.js) applies before first paint.
try {
    const brand = window.localStorage.getItem('protocol-brand');
    if (['mozilla', 'firefox'].includes(brand)) {
        document.documentElement.setAttribute('data-brand', brand);
    }
} catch {
    // Storage is blocked, so the switch is hidden and previews stay Mozilla.
}
