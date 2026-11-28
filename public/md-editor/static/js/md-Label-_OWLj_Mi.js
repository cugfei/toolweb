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
import { S as c } from './md-Teleport-pGZMMRTw.js';
import { n as l, t as u } from './md-utils-Buq_bOOn.js';
var d = t({
    __name: `Label`,
    props: {
      for: { type: String, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1, default: `label` }
    },
    setup(t) {
      let i = t;
      return (
        c(),
        (t, c) => (
          n(),
          s(
            o(l),
            e(i, {
              onMousedown: (c[0] ||= (e) => {
                !e.defaultPrevented && e.detail > 1 && e.preventDefault();
              })
            }),
            { default: a(() => [r(t.$slots, `default`)]), _: 3 },
            16
          )
        )
      );
    }
  }),
  f = t({
    __name: `Label`,
    props: {
      for: {},
      asChild: { type: Boolean },
      as: { type: [String, Object, Function] },
      class: { type: [Boolean, null, String, Object, Array] }
    },
    setup(t) {
      let c = t,
        l = i(() => {
          let { class: e, ...t } = c;
          return t;
        });
      return (t, i) => (
        n(),
        s(
          o(d),
          e(o(l), {
            class: o(u)(
              `text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70`,
              c.class
            )
          }),
          { default: a(() => [r(t.$slots, `default`)]), _: 3 },
          16,
          [`class`]
        )
      );
    }
  });
export { f as t };
