import {
  D as e,
  P as t,
  T as n,
  V as r,
  W as i,
  _ as a,
  tt as o,
  wt as s,
  xt as c,
  y as l
} from './md-vendor_vue-CF0U36Rj.js';
import { C as u, S as d, x as f } from './md-Teleport-pGZMMRTw.js';
import { r as p } from './md-MenuPortal-Bo6SAYFK.js';
import { t as m } from './md-utils-Buq_bOOn.js';
var h = n({
    __name: `DropdownMenuItem`,
    props: {
      disabled: { type: Boolean, required: !1 },
      textValue: { type: String, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 }
    },
    emits: [`select`],
    setup(t, { emit: n }) {
      let a = t,
        f = u(n);
      return (
        d(),
        (t, n) => (
          r(),
          l(
            c(p),
            s(e({ ...a, ...c(f) })),
            { default: o(() => [i(t.$slots, `default`)]), _: 3 },
            16
          )
        )
      );
    }
  }),
  g = n({
    __name: `DropdownMenuItem`,
    props: {
      disabled: { type: Boolean },
      textValue: {},
      asChild: { type: Boolean },
      as: { type: [String, Object, Function] },
      class: { type: [Boolean, null, String, Object, Array] },
      inset: { type: Boolean }
    },
    setup(e) {
      let n = e,
        s = a(() => {
          let { class: e, ...t } = n;
          return t;
        }),
        u = f(s);
      return (a, s) => (
        r(),
        l(
          c(h),
          t(c(u), {
            class: c(m)(
              `relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-hidden transition-colors focus:bg-accent focus:text-accent-foreground data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50`,
              e.inset && `pl-8`,
              n.class
            )
          }),
          { default: o(() => [i(a.$slots, `default`)]), _: 3 },
          16,
          [`class`]
        )
      );
    }
  });
export { g as t };
