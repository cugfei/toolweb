import {
  P as e,
  T as t,
  V as n,
  W as r,
  _ as i,
  tt as a,
  xt as o,
  y as s
} from './md-vendor_vue-CF0U36Rj.js';
import { S as c, x as l } from './md-Teleport-pGZMMRTw.js';
import { n as u, t as d } from './md-utils-Buq_bOOn.js';
import { p as f } from './md-DialogTitle-MBMDDdKC.js';
var p = t({
    __name: `DialogDescription`,
    props: {
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1, default: `p` }
    },
    setup(t) {
      let i = t;
      c();
      let l = f();
      return (t, c) => (
        n(),
        s(
          o(u),
          e(i, { id: o(l).descriptionId }),
          { default: a(() => [r(t.$slots, `default`)]), _: 3 },
          16,
          [`id`]
        )
      );
    }
  }),
  m = t({
    __name: `DialogDescription`,
    props: {
      asChild: { type: Boolean },
      as: { type: [String, Object, Function] },
      class: { type: [Boolean, null, String, Object, Array] }
    },
    setup(t) {
      let c = t,
        u = i(() => {
          let { class: e, ...t } = c;
          return t;
        }),
        f = l(u);
      return (t, i) => (
        n(),
        s(
          o(p),
          e(o(f), { class: o(d)(`text-sm text-muted-foreground`, c.class) }),
          { default: a(() => [r(t.$slots, `default`)]), _: 3 },
          16,
          [`class`]
        )
      );
    }
  });
export { p as n, m as t };
