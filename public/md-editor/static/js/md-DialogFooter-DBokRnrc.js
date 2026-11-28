import {
  Ct as e,
  T as t,
  V as n,
  W as r,
  x as i,
  xt as a
} from './md-vendor_vue-CF0U36Rj.js';
import { t as o } from './md-utils-Buq_bOOn.js';
var s = t({
  __name: `DialogFooter`,
  props: { class: { type: [Boolean, null, String, Object, Array] } },
  setup(t) {
    let s = t;
    return (t, c) => (
      n(),
      i(
        `div`,
        {
          class: e(
            a(o)(
              `flex flex-col-reverse gap-2 sm:flex-row sm:justify-end`,
              s.class
            )
          )
        },
        [r(t.$slots, `default`)],
        2
      )
    );
  }
});
export { s as t };
