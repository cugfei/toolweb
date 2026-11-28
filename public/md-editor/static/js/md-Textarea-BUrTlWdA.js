import {
  Ct as e,
  T as t,
  V as n,
  c as r,
  ct as i,
  nt as a,
  x as o,
  xt as s
} from './md-vendor_vue-CF0U36Rj.js';
import { s as c } from './md-vendor_vueuse-CwiAAC_a.js';
import { t as l } from './md-utils-Buq_bOOn.js';
var u = t({
  __name: `Textarea`,
  props: {
    class: { type: [Boolean, null, String, Object, Array] },
    defaultValue: {},
    modelValue: {}
  },
  setup(t, { emit: u }) {
    let d = t,
      f = c(d, `modelValue`, u, { passive: !0, defaultValue: d.defaultValue });
    return (t, c) =>
      a(
        (n(),
        o(
          `textarea`,
          {
            'onUpdate:modelValue': (c[0] ||= (e) =>
              i(f) ? (f.value = e) : null),
            class: e(
              s(l)(
                `flex min-h-20 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50`,
                d.class
              )
            )
          },
          null,
          2
        )),
        [[r, s(f)]]
      );
  }
});
export { u as t };
