import {
  C as e,
  D as t,
  L as n,
  P as r,
  R as i,
  T as a,
  Tt as o,
  V as s,
  W as c,
  _ as l,
  b as u,
  d,
  ht as f,
  pt as p,
  tt as m,
  u as h,
  v as g,
  vt as _,
  wt as v,
  xt as y,
  y as b
} from './md-vendor_vue-CF0U36Rj.js';
import { n as x, t as S } from './md-utils-Buq_bOOn.js';
import {
  S as C,
  _ as w,
  b as T,
  k as E,
  v as D,
  x as O
} from './md-Teleport-pGZMMRTw.js';
import { y as k } from './md-vendor_vueuse-CwiAAC_a.js';
import { n as A } from './md-Collection-EKLtM0z5.js';
import { t as j } from './md-RovingFocusGroup-Dqw1od93.js';
import { t as M } from './md-RovingFocusItem-XBxXr3qU.js';
var [N, P] = E(`TabsRoot`),
  F = a({
    __name: `TabsRoot`,
    props: {
      defaultValue: { type: null, required: !1 },
      orientation: { type: String, required: !1, default: `horizontal` },
      dir: { type: String, required: !1 },
      activationMode: { type: String, required: !1, default: `automatic` },
      modelValue: { type: null, required: !1 },
      unmountOnHide: { type: Boolean, required: !1, default: !0 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 }
    },
    emits: [`update:modelValue`],
    setup(e, { emit: t }) {
      let n = e,
        r = t,
        { orientation: i, unmountOnHide: a, dir: o } = _(n),
        l = A(o);
      C();
      let u = k(n, `modelValue`, r, {
          defaultValue: n.defaultValue,
          passive: n.modelValue === void 0
        }),
        d = p(),
        h = f(new Set());
      return (
        P({
          modelValue: u,
          changeModelValue: (e) => {
            u.value = e;
          },
          orientation: i,
          dir: l,
          unmountOnHide: a,
          activationMode: n.activationMode,
          baseId: D(void 0, `reka-tabs`),
          tabsList: d,
          contentIds: h,
          registerContent: (e) => {
            h.value = new Set([...h.value, e]);
          },
          unregisterContent: (e) => {
            let t = new Set(h.value);
            t.delete(e), (h.value = t);
          }
        }),
        (t, n) => (
          s(),
          b(
            y(x),
            {
              dir: y(l),
              'data-orientation': y(i),
              'as-child': e.asChild,
              as: e.as
            },
            {
              default: m(() => [c(t.$slots, `default`, { modelValue: y(u) })]),
              _: 3
            },
            8,
            [`dir`, `data-orientation`, `as-child`, `as`]
          )
        )
      );
    }
  });
function I(e, t) {
  return `${e}-trigger-${t}`;
}
function L(e, t) {
  return `${e}-content-${t}`;
}
var R = a({
    __name: `TabsContent`,
    props: {
      value: { type: [String, Number], required: !0 },
      forceMount: { type: Boolean, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 }
    },
    setup(t) {
      let r = t,
        { forwardRef: a } = C(),
        d = N(),
        f = l(() => I(d.baseId, r.value)),
        h = l(() => L(d.baseId, r.value)),
        g = l(() => r.value === d.modelValue.value),
        _ = p(g.value);
      return (
        i(() => {
          d.registerContent(r.value),
            requestAnimationFrame(() => {
              _.value = !1;
            });
        }),
        n(() => {
          d.unregisterContent(r.value);
        }),
        (n, r) => (
          s(),
          b(
            y(w),
            { present: t.forceMount || g.value, 'force-mount': `` },
            {
              default: m(({ present: r }) => [
                e(
                  y(x),
                  {
                    id: h.value,
                    ref: y(a),
                    'as-child': t.asChild,
                    as: t.as,
                    role: `tabpanel`,
                    'data-state': g.value ? `active` : `inactive`,
                    'data-orientation': y(d).orientation.value,
                    'aria-labelledby': f.value,
                    hidden: !r,
                    tabindex: `0`,
                    style: o({ animationDuration: _.value ? `0s` : void 0 })
                  },
                  {
                    default: m(() => [
                      !y(d).unmountOnHide.value || r
                        ? c(n.$slots, `default`, {}, void 0, void 0, 0)
                        : u(`v-if`, !0)
                    ]),
                    _: 2
                  },
                  1032,
                  [
                    `id`,
                    `as-child`,
                    `as`,
                    `data-state`,
                    `data-orientation`,
                    `aria-labelledby`,
                    `hidden`,
                    `style`
                  ]
                )
              ]),
              _: 3
            },
            8,
            [`present`]
          )
        )
      );
    }
  }),
  z = a({
    __name: `TabsList`,
    props: {
      loop: { type: Boolean, required: !1, default: !0 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 }
    },
    setup(t) {
      let { loop: n } = _(t),
        { forwardRef: r, currentElement: i } = C(),
        a = N();
      return (
        (a.tabsList = i),
        (i, o) => (
          s(),
          b(
            y(j),
            {
              'as-child': ``,
              orientation: y(a).orientation.value,
              dir: y(a).dir.value,
              loop: y(n)
            },
            {
              default: m(() => [
                e(
                  y(x),
                  {
                    ref: y(r),
                    role: `tablist`,
                    'as-child': t.asChild,
                    as: t.as,
                    'aria-orientation': y(a).orientation.value
                  },
                  { default: m(() => [c(i.$slots, `default`)]), _: 3 },
                  8,
                  [`as-child`, `as`, `aria-orientation`]
                )
              ]),
              _: 3
            },
            8,
            [`orientation`, `dir`, `loop`]
          )
        )
      );
    }
  }),
  B = a({
    __name: `TabsTrigger`,
    props: {
      value: { type: [String, Number], required: !0 },
      disabled: { type: Boolean, required: !1, default: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1, default: `button` }
    },
    setup(t) {
      let n = t,
        { forwardRef: r } = C(),
        i = N(),
        a = l(() => I(i.baseId, n.value)),
        o = l(() =>
          i.contentIds.value.has(n.value) ? L(i.baseId, n.value) : void 0
        ),
        u = l(() => n.value === i.modelValue.value);
      return (n, l) => (
        s(),
        b(
          y(M),
          { 'as-child': ``, focusable: !t.disabled, active: u.value },
          {
            default: m(() => [
              e(
                y(x),
                {
                  id: a.value,
                  ref: y(r),
                  role: `tab`,
                  type: t.as === `button` ? `button` : void 0,
                  as: t.as,
                  'as-child': t.asChild,
                  'aria-selected': u.value ? `true` : `false`,
                  'aria-controls': o.value,
                  'data-state': u.value ? `active` : `inactive`,
                  disabled: t.disabled,
                  'data-disabled': t.disabled ? `` : void 0,
                  'data-orientation': y(i).orientation.value,
                  onMousedown: (l[0] ||= d(
                    (e) => {
                      e.defaultPrevented ||
                        (!t.disabled && e.ctrlKey === !1
                          ? y(i).changeModelValue(t.value)
                          : e.preventDefault());
                    },
                    [`left`]
                  )),
                  onKeydown: (l[1] ||= h(
                    (e) => {
                      e.defaultPrevented || y(i).changeModelValue(t.value);
                    },
                    [`enter`, `space`]
                  )),
                  onFocus: (l[2] ||= () => {
                    let e = y(i).activationMode !== `manual`;
                    !u.value &&
                      !t.disabled &&
                      e &&
                      y(i).changeModelValue(t.value);
                  })
                },
                { default: m(() => [c(n.$slots, `default`)]), _: 3 },
                8,
                [
                  `id`,
                  `type`,
                  `as`,
                  `as-child`,
                  `aria-selected`,
                  `aria-controls`,
                  `data-state`,
                  `disabled`,
                  `data-disabled`,
                  `data-orientation`
                ]
              )
            ]),
            _: 3
          },
          8,
          [`focusable`, `active`]
        )
      );
    }
  }),
  V = a({
    __name: `Tabs`,
    props: {
      defaultValue: {},
      orientation: {},
      dir: {},
      activationMode: {},
      modelValue: {},
      unmountOnHide: { type: Boolean },
      asChild: { type: Boolean },
      as: { type: [String, Object, Function] }
    },
    emits: [`update:modelValue`],
    setup(e, { emit: n }) {
      let r = T(e, n);
      return (e, n) => (
        s(),
        b(
          y(F),
          v(t(y(r))),
          { default: m(() => [c(e.$slots, `default`)]), _: 3 },
          16
        )
      );
    }
  }),
  H = a({
    __name: `TabsContent`,
    props: {
      value: {},
      forceMount: { type: Boolean },
      asChild: { type: Boolean },
      as: { type: [String, Object, Function] },
      class: { type: [Boolean, null, String, Object, Array] }
    },
    setup(e) {
      let t = e,
        n = l(() => {
          let { class: e, ...n } = t;
          return n;
        });
      return (e, i) => (
        s(),
        b(
          y(R),
          r(
            {
              class: y(S)(
                `mt-2 ring-offset-background focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`,
                t.class
              )
            },
            y(n)
          ),
          { default: m(() => [c(e.$slots, `default`)]), _: 3 },
          16,
          [`class`]
        )
      );
    }
  }),
  U = a({
    __name: `TabsList`,
    props: {
      loop: { type: Boolean },
      asChild: { type: Boolean },
      as: { type: [String, Object, Function] },
      class: { type: [Boolean, null, String, Object, Array] }
    },
    setup(e) {
      let t = e,
        n = l(() => {
          let { class: e, ...n } = t;
          return n;
        });
      return (e, i) => (
        s(),
        b(
          y(z),
          r(y(n), {
            class: y(S)(
              `inline-flex items-center justify-center rounded-md bg-muted p-1 text-muted-foreground`,
              t.class
            )
          }),
          { default: m(() => [c(e.$slots, `default`)]), _: 3 },
          16,
          [`class`]
        )
      );
    }
  }),
  W = { class: `truncate` },
  G = a({
    __name: `TabsTrigger`,
    props: {
      value: {},
      disabled: { type: Boolean },
      asChild: { type: Boolean },
      as: { type: [String, Object, Function] },
      class: { type: [Boolean, null, String, Object, Array] }
    },
    setup(e) {
      let t = e,
        n = l(() => {
          let { class: e, ...n } = t;
          return n;
        }),
        i = O(n);
      return (e, n) => (
        s(),
        b(
          y(B),
          r(y(i), {
            class: y(S)(
              `inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-xs`,
              t.class
            )
          }),
          { default: m(() => [g(`span`, W, [c(e.$slots, `default`)])]), _: 3 },
          16,
          [`class`]
        )
      );
    }
  });
export { V as i, U as n, H as r, G as t };
