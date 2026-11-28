import {
  C as e,
  Ct as t,
  D as n,
  F as r,
  P as i,
  R as a,
  T as o,
  V as s,
  W as c,
  _ as l,
  d as u,
  pt as d,
  tt as f,
  wt as p,
  x as m,
  xt as h,
  y as g
} from './md-vendor_vue-CF0U36Rj.js';
import { t as _ } from './md-createLucideIcon-jRURjY92.js';
import { t as v } from './md-utils-Buq_bOOn.js';
import { t as y } from './md-button-DxHP6y8J.js';
import {
  C as b,
  S as x,
  b as S,
  k as C,
  t as w
} from './md-Teleport-pGZMMRTw.js';
import {
  c as T,
  d as E,
  f as D,
  l as O,
  o as k,
  s as A,
  u as j
} from './md-DialogTitle-MBMDDdKC.js';
import { n as M } from './md-DialogDescription-BUNqkEmt.js';
var N = _({
    name: `chevrons-up-down`,
    size: 24,
    node: [
      [`path`, { d: `m7 15 5 5 5-5`, key: `1hf1tw` }],
      [`path`, { d: `m7 9 5-5 5 5`, key: `sgt6xg` }]
    ]
  }),
  P = o({
    __name: `AlertDialogAction`,
    props: {
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1, default: `button` }
    },
    setup(e) {
      let t = e;
      return (
        x(),
        (e, r) => (
          s(),
          g(
            h(E),
            p(n(t)),
            { default: f(() => [c(e.$slots, `default`)]), _: 3 },
            16
          )
        )
      );
    }
  }),
  [F, I] = C(`AlertDialogContent`),
  L = o({
    __name: `AlertDialogContent`,
    props: {
      forceMount: { type: Boolean, required: !1 },
      disableOutsidePointerEvents: {
        type: Boolean,
        required: !1,
        default: void 0
      },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 }
    },
    emits: [
      `escapeKeyDown`,
      `pointerDownOutside`,
      `focusOutside`,
      `interactOutside`,
      `openAutoFocus`,
      `closeAutoFocus`
    ],
    setup(e, { emit: t }) {
      let n = e,
        a = b(t);
      x();
      let o = d();
      return (
        I({
          onCancelElementChange: (e) => {
            o.value = e;
          }
        }),
        (e, t) => (
          s(),
          g(
            h(j),
            i(
              { ...n, ...h(a) },
              {
                role: `alertdialog`,
                onPointerDownOutside: (t[0] ||= u(() => {}, [`prevent`])),
                onInteractOutside: (t[1] ||= u(() => {}, [`prevent`])),
                onOpenAutoFocus: (t[2] ||= () => {
                  r(() => {
                    o.value?.focus({ preventScroll: !0 });
                  });
                })
              }
            ),
            { default: f(() => [c(e.$slots, `default`)]), _: 3 },
            16
          )
        )
      );
    }
  }),
  R = o({
    __name: `AlertDialogCancel`,
    props: {
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1, default: `button` }
    },
    setup(e) {
      let t = e,
        n = F(),
        { forwardRef: r, currentElement: o } = x();
      return (
        a(() => {
          n.onCancelElementChange(o.value);
        }),
        (e, n) => (
          s(),
          g(
            h(E),
            i(t, { ref: h(r) }),
            { default: f(() => [c(e.$slots, `default`)]), _: 3 },
            16
          )
        )
      );
    }
  }),
  z = o({
    __name: `AlertDialogDescription`,
    props: {
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1, default: `p` }
    },
    setup(e) {
      let t = e;
      return (
        x(),
        (e, r) => (
          s(),
          g(
            h(M),
            p(n(t)),
            { default: f(() => [c(e.$slots, `default`)]), _: 3 },
            16
          )
        )
      );
    }
  }),
  B = o({
    __name: `AlertDialogOverlay`,
    props: {
      forceMount: { type: Boolean, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 }
    },
    setup(e) {
      let t = e;
      return (
        x(),
        (e, r) => (
          s(),
          g(
            h(O),
            p(n(t)),
            { default: f(() => [c(e.$slots, `default`)]), _: 3 },
            16
          )
        )
      );
    }
  }),
  V = o({
    __name: `AlertDialogPortal`,
    props: {
      to: { type: null, required: !1 },
      disabled: { type: Boolean, required: !1 },
      defer: { type: Boolean, required: !1 },
      forceMount: { type: Boolean, required: !1 }
    },
    setup(e) {
      let t = e;
      return (e, r) => (
        s(),
        g(
          h(w),
          p(n(t)),
          { default: f(() => [c(e.$slots, `default`)]), _: 3 },
          16
        )
      );
    }
  }),
  H = o({
    __name: `AlertDialogRoot`,
    props: {
      open: { type: Boolean, required: !1 },
      defaultOpen: { type: Boolean, required: !1 },
      unmountOnHide: { type: Boolean, required: !1 }
    },
    emits: [`update:open`],
    setup(e, { emit: t }) {
      let r = S(e, t);
      return (
        x(),
        (e, t) => (
          s(),
          g(
            h(D),
            i(h(r), { modal: !0 }),
            { default: f((t) => [c(e.$slots, `default`, p(n(t)))]), _: 3 },
            16
          )
        )
      );
    }
  }),
  U = o({
    __name: `AlertDialogTitle`,
    props: {
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1, default: `h2` }
    },
    setup(e) {
      let t = e;
      return (
        x(),
        (e, r) => (
          s(),
          g(
            h(T),
            p(n(t)),
            { default: f(() => [c(e.$slots, `default`)]), _: 3 },
            16
          )
        )
      );
    }
  }),
  W = o({
    __name: `AlertDialog`,
    props: {
      open: { type: Boolean },
      defaultOpen: { type: Boolean },
      unmountOnHide: { type: Boolean }
    },
    emits: [`update:open`],
    setup(e, { emit: t }) {
      let r = e,
        i = S(r, t);
      return (
        A(() => r.open),
        (e, t) => (
          s(),
          g(
            h(H),
            p(n(h(i))),
            { default: f(() => [c(e.$slots, `default`)]), _: 3 },
            16
          )
        )
      );
    }
  }),
  G = o({
    __name: `AlertDialogAction`,
    props: {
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
      return (e, r) => (
        s(),
        g(
          h(P),
          i(h(n), { class: h(v)(h(y)(), t.class) }),
          { default: f(() => [c(e.$slots, `default`)]), _: 3 },
          16,
          [`class`]
        )
      );
    }
  }),
  K = o({
    __name: `AlertDialogCancel`,
    props: {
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
      return (e, r) => (
        s(),
        g(
          h(R),
          i(h(n), { class: h(v)(h(y)({ variant: `outline` }), t.class) }),
          { default: f(() => [c(e.$slots, `default`)]), _: 3 },
          16,
          [`class`]
        )
      );
    }
  }),
  q = o({
    __name: `AlertDialogContent`,
    props: {
      forceMount: { type: Boolean },
      disableOutsidePointerEvents: { type: Boolean },
      asChild: { type: Boolean },
      as: { type: [String, Object, Function] },
      class: { type: [Boolean, null, String, Object, Array] },
      overlayClass: { type: [Boolean, null, String, Object, Array] }
    },
    emits: [
      `escapeKeyDown`,
      `pointerDownOutside`,
      `focusOutside`,
      `interactOutside`,
      `openAutoFocus`,
      `closeAutoFocus`
    ],
    setup(n, { emit: r }) {
      let a = n,
        o = r,
        u = l(() => {
          let { class: e, overlayClass: t, ...n } = a;
          return n;
        }),
        d = S(u, o),
        p = k(d);
      return (n, r) => (
        s(),
        g(h(V), null, {
          default: f(() => [
            e(
              h(B),
              {
                class: t(
                  h(v)(
                    `data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/80`,
                    a.overlayClass
                  )
                )
              },
              null,
              8,
              [`class`]
            ),
            e(
              h(L),
              i(h(p), {
                class: h(v)(
                  `fixed left-1/2 top-1/2 z-200 grid w-full max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 sm:rounded-lg`,
                  a.class
                )
              }),
              { default: f(() => [c(n.$slots, `default`)]), _: 3 },
              16,
              [`class`]
            )
          ]),
          _: 3
        })
      );
    }
  }),
  J = o({
    __name: `AlertDialogDescription`,
    props: {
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
      return (e, r) => (
        s(),
        g(
          h(z),
          i(h(n), { class: h(v)(`text-sm text-muted-foreground`, t.class) }),
          { default: f(() => [c(e.$slots, `default`)]), _: 3 },
          16,
          [`class`]
        )
      );
    }
  }),
  Y = o({
    __name: `AlertDialogFooter`,
    props: { class: { type: [Boolean, null, String, Object, Array] } },
    setup(e) {
      let n = e;
      return (e, r) => (
        s(),
        m(
          `div`,
          {
            class: t(
              h(v)(
                `flex flex-col-reverse gap-2 sm:flex-row sm:justify-end`,
                n.class
              )
            )
          },
          [c(e.$slots, `default`)],
          2
        )
      );
    }
  }),
  X = o({
    __name: `AlertDialogHeader`,
    props: { class: { type: [Boolean, null, String, Object, Array] } },
    setup(e) {
      let n = e;
      return (e, r) => (
        s(),
        m(
          `div`,
          {
            class: t(
              h(v)(`flex flex-col gap-y-2 text-center sm:text-left`, n.class)
            )
          },
          [c(e.$slots, `default`)],
          2
        )
      );
    }
  }),
  Z = o({
    __name: `AlertDialogTitle`,
    props: {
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
      return (e, r) => (
        s(),
        g(
          h(U),
          i(h(n), { class: h(v)(`text-lg font-semibold`, t.class) }),
          { default: f(() => [c(e.$slots, `default`)]), _: 3 },
          16,
          [`class`]
        )
      );
    }
  });
export {
  q as a,
  W as c,
  J as i,
  N as l,
  X as n,
  K as o,
  Y as r,
  G as s,
  Z as t
};
