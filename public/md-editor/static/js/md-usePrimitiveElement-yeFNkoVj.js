import { _ as e, pt as t } from './md-vendor_vue-CF0U36Rj.js';
import { h as n } from './md-vendor_vueuse-CwiAAC_a.js';
function r() {
  let r = t();
  return {
    primitiveElement: r,
    currentElement: e(() =>
      [`#text`, `#comment`].includes(r.value?.$el.nodeName)
        ? r.value?.$el.nextElementSibling
        : n(r)
    )
  };
}
export { r as t };
