import {
  J as e,
  P as t,
  T as n,
  V as r,
  ct as i,
  nt as a,
  pt as o,
  s,
  x as c,
  xt as l
} from './md-vendor_vue-CF0U36Rj.js';
import { s as u } from './md-vendor_vueuse-CwiAAC_a.js';
import { t as d } from './md-utils-Buq_bOOn.js';
var f = n({
  __name: `Input`,
  props: {
    defaultValue: {},
    modelValue: {},
    class: { type: [Boolean, null, String, Object, Array] }
  },
  setup(n, { expose: f, emit: p }) {
    let m = n,
      h = u(m, `modelValue`, p, { passive: !0, defaultValue: m.defaultValue }),
      g = e(),
      _ = o();
    return (
      f({
        focus: () => _.value?.focus(),
        blur: () => _.value?.blur(),
        select: () => _.value?.select(),
        setSelectionRange: (e, t) => _.value?.setSelectionRange(e, t),
        inputElement: _
      }),
      (e, n) =>
        a(
          (r(),
          c(
            `input`,
            t(
              {
                ref_key: `inputRef`,
                ref: _,
                'onUpdate:modelValue': (n[0] ||= (e) =>
                  i(h) ? (h.value = e) : null)
              },
              l(g),
              {
                class: l(d)(
                  `flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50`,
                  m.class
                )
              }
            ),
            null,
            16
          )),
          [[s, l(h)]]
        )
    );
  }
});
export { f as t };
