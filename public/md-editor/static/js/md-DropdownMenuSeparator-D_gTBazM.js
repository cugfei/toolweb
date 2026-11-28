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
import { t as u } from './md-createLucideIcon-jRURjY92.js';
import { t as d } from './md-MenuSeparator-D-uE0S3J.js';
import { t as f } from './md-utils-Buq_bOOn.js';
import { S as p } from './md-Teleport-pGZMMRTw.js';
var m = u({
    name: `square-check-big`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344`,
          key: `2acyp4`
        }
      ],
      [`path`, { d: `m9 11 3 3L22 4`, key: `1pflzl` }]
    ],
    aliases: [`check-square`]
  }),
  h = n({
    __name: `DropdownMenuSeparator`,
    props: {
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 }
    },
    setup(t) {
      let n = t;
      return (
        p(),
        (t, a) => (
          r(),
          l(
            c(d),
            s(e(n)),
            { default: o(() => [i(t.$slots, `default`)]), _: 3 },
            16
          )
        )
      );
    }
  }),
  g = n({
    __name: `DropdownMenuSeparator`,
    props: {
      asChild: { type: Boolean },
      as: { type: [String, Object, Function] },
      class: { type: [Boolean, null, String, Object, Array] }
    },
    setup(e) {
      let n = e,
        i = a(() => {
          let { class: e, ...t } = n;
          return t;
        });
      return (e, a) => (
        r(),
        l(
          c(h),
          t(c(i), { class: c(f)(`-mx-1 my-1 h-px bg-muted`, n.class) }),
          null,
          16,
          [`class`]
        )
      );
    }
  });
export { m as n, g as t };
