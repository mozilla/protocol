The Details component converts a section of content into a collapsible accordion, turning
each heading into a control to expand or collapse all the content that comes after it.
This simulates the functionality of the [native `<details>` element](details), but can
apply to any element. Use it instead of the native element when the collapsible
content has headings, so the headings stay available to heading navigation.

### Usage

Import using Webpack as an ES module:

```javascript
import MzpDetails from '@mozilla-protocol/core/protocol/js/details';
```

Import using Webpack as CommonJS:

```javascript
const MzpDetails = require('@mozilla-protocol/core/protocol/js/details');
```

Import as a global variable via a `<script>` tag:

```javascript
const MzpDetails = window.MzpDetails;
```

Then initialize the component:

```javascript
// init generic class indicating headings should be made into open/close component
window.MzpDetails.init('.mzp-c-details > h2');
window.MzpDetails.init('.mzp-c-details > h3');
window.MzpDetails.init('.mzp-c-details > h4');
window.MzpDetails.init('.mzp-c-details > h5');
window.MzpDetails.init('.mzp-c-details > h6');
```

### Linking to a section

Give a heading or an element in its content a unique `id`, for example
`id="shipping"`. A link to `#shipping` opens the containing section and scrolls
to the target, both when the component loads and when the URL fragment changes.
Use an explicit ID for links, since generated panel IDs can change with page order.

### Dependencies

The Details component depends on both the `MzpSupports` and `MzpUtils` libraries for feature detection
and DOM traversal. It is recommended that both are included in your page and accessible via a global
object before loading your Details component script.

```javascript
import MzpSupports from '@mozilla-protocol/core/protocol/js/supports';
import MzpUtils from '@mozilla-protocol/core/protocol/js/utils';

window.MzpSupports = MzpSupports;
window.MzpUtils = MzpUtils;
```

### Tips

- Make sure to initialize the component *after* the DOM has loaded.
- Only collapses headings highest in the hierarchy. E.g., if the highest ranked heading is
  `<h3>`, all `<h3>`s will be converted and the content between them will be collapsed.
- Assumes all content following a heading is intended to be hidden.
