import {
  _ as e,
  d as t,
  k as n,
  l as r,
  v as i,
  x as a
} from './md-Teleport-pGZMMRTw.js';
import { r as o } from './md-MenuPortal-Bo6SAYFK.js';
import { n as s } from './md-utils-Buq_bOOn.js';
import {
  C as c,
  D as l,
  P as u,
  T as d,
  V as f,
  W as p,
  _ as m,
  pt as h,
  tt as g,
  vt as _,
  wt as v,
  xt as y,
  y as b
} from './md-vendor_vue-CF0U36Rj.js';
import { E as x, y as S } from './md-vendor_vueuse-CwiAAC_a.js';
var [C, w] = n(
    [`MenuCheckboxItem`, `MenuRadioItem`],
    `MenuItemIndicatorContext`
  ),
  T = d({
    __name: `MenuItemIndicator`,
    props: {
      forceMount: { type: Boolean, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1, default: `span` }
    },
    setup(n) {
      let i = C({ modelValue: h(!1) });
      return (a, o) => (
        f(),
        b(
          y(e),
          {
            present:
              n.forceMount ||
              y(t)(y(i).modelValue.value) ||
              y(i).modelValue.value === !0
          },
          {
            default: g(() => [
              c(
                y(s),
                {
                  as: n.as,
                  'as-child': n.asChild,
                  'data-state': y(r)(y(i).modelValue.value)
                },
                { default: g(() => [p(a.$slots, `default`)]), _: 3 },
                8,
                [`as`, `as-child`, `data-state`]
              )
            ]),
            _: 3
          },
          8,
          [`present`]
        )
      );
    }
  }),
  [E, D] = n(`MenuGroup`),
  O = d({
    __name: `MenuGroup`,
    props: {
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 }
    },
    setup(e) {
      let t = e,
        n = i(void 0, `reka-menu-group`);
      return (
        D({ id: n }),
        (e, r) => (
          f(),
          b(
            y(s),
            u({ role: `group` }, t, { 'aria-labelledby': y(n) }),
            { default: g(() => [p(e.$slots, `default`)]), _: 3 },
            16,
            [`aria-labelledby`]
          )
        )
      );
    }
  }),
  [k, A] = n(`MenuRadioGroup`),
  j = d({
    __name: `MenuRadioGroup`,
    props: {
      modelValue: { type: null, required: !1, default: `` },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 }
    },
    emits: [`update:modelValue`],
    setup(e, { emit: t }) {
      let n = e,
        r = t,
        i = x(n, [`modelValue`]),
        o = a(i),
        s = S(n, `modelValue`, r);
      return (
        A({
          modelValue: s,
          onValueChange: (e) => {
            s.value = e;
          }
        }),
        (e, t) => (
          f(),
          b(
            O,
            v(l(y(o))),
            {
              default: g(() => [p(e.$slots, `default`, { modelValue: y(s) })]),
              _: 3
            },
            16
          )
        )
      );
    }
  }),
  M = d({
    __name: `MenuRadioItem`,
    props: {
      value: { type: null, required: !0 },
      disabled: { type: Boolean, required: !1 },
      textValue: { type: String, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 }
    },
    emits: [`select`],
    setup(e, { emit: t }) {
      let n = e,
        i = t,
        s = x(n, [`value`]),
        c = a(s),
        { value: l } = _(n),
        d = k(),
        h = m(() => d.modelValue.value === l?.value);
      return (
        w({ modelValue: h }),
        (e, t) => (
          f(),
          b(
            o,
            u({ role: `menuitemradio` }, y(c), {
              'aria-checked': h.value,
              'data-state': y(r)(h.value),
              onSelect: (t[0] ||= async (e) => {
                i(`select`, e), y(d).onValueChange(y(l));
              })
            }),
            {
              default: g(() => [p(e.$slots, `default`, { checked: h.value })]),
              _: 3
            },
            16,
            [`aria-checked`, `data-state`]
          )
        )
      );
    }
  });
export { w as a, T as i, j as n, E as r, M as t };
