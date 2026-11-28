import {
  C as e,
  Ct as t,
  D as n,
  Et as r,
  P as i,
  Q as a,
  R as o,
  T as s,
  V as c,
  W as l,
  _ as u,
  b as d,
  d as f,
  l as p,
  nt as m,
  pt as h,
  tt as g,
  v as _,
  vt as v,
  wt as y,
  x as ee,
  xt as b,
  y as x,
  yt as S
} from './md-vendor_vue-CF0U36Rj.js';
import { n as C } from './md-vue-i18n--AMuV9Ei.js';
import { n as w, o as T, t as E } from './md-utils-Buq_bOOn.js';
import {
  C as D,
  O,
  S as k,
  _ as A,
  b as j,
  g as M,
  h as N,
  k as te,
  t as ne,
  u as re,
  v as P,
  w as ie,
  x as ae,
  y as oe
} from './md-Teleport-pGZMMRTw.js';
import { y as F } from './md-vendor_vueuse-CwiAAC_a.js';
var [I, L] = te(`DialogRoot`),
  R = s({
    inheritAttrs: !1,
    __name: `DialogRoot`,
    props: {
      open: { type: Boolean, required: !1, default: void 0 },
      defaultOpen: { type: Boolean, required: !1, default: !1 },
      modal: { type: Boolean, required: !1, default: !0 },
      unmountOnHide: { type: Boolean, required: !1, default: !0 }
    },
    emits: [`update:open`],
    setup(e, { emit: t }) {
      let n = e,
        r = F(n, `open`, t, {
          defaultValue: n.defaultOpen,
          passive: n.open === void 0
        }),
        i = h(),
        a = h(),
        { modal: o, unmountOnHide: s } = v(n);
      return (
        L({
          open: r,
          modal: o,
          unmountOnHide: s,
          openModal: () => {
            r.value = !0;
          },
          onOpenChange: (e) => {
            r.value = e;
          },
          onOpenToggle: () => {
            r.value = !r.value;
          },
          contentId: ``,
          titleId: ``,
          descriptionId: ``,
          triggerElement: i,
          contentElement: a
        }),
        (e, t) =>
          l(e.$slots, `default`, { open: b(r), close: () => (r.value = !1) })
      );
    }
  }),
  z = s({
    __name: `DialogClose`,
    props: {
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1, default: `button` }
    },
    setup(e) {
      let t = e;
      k();
      let n = I();
      return (r, a) => (
        c(),
        x(
          b(w),
          i(t, {
            type: e.as === `button` ? `button` : void 0,
            onClick: (a[0] ||= (e) => b(n).onOpenChange(!1))
          }),
          { default: g(() => [l(r.$slots, `default`)]), _: 3 },
          16,
          [`type`]
        )
      );
    }
  }),
  B = s({
    __name: `DialogContentImpl`,
    props: {
      forceMount: { type: Boolean, required: !1 },
      trapFocus: { type: Boolean, required: !1 },
      disableOutsidePointerEvents: { type: Boolean, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 },
      present: { type: Boolean, required: !1 }
    },
    emits: [
      `escapeKeyDown`,
      `pointerDownOutside`,
      `focusOutside`,
      `interactOutside`,
      `openAutoFocus`,
      `closeAutoFocus`
    ],
    setup(t, { emit: n }) {
      let r = t,
        a = n,
        s = I(),
        { forwardRef: u, currentElement: d } = k();
      return (
        (s.titleId ||= P(void 0, `reka-dialog-title`)),
        (s.descriptionId ||= P(void 0, `reka-dialog-description`)),
        o(() => {
          (s.contentElement = d),
            O() !== document.body && (s.triggerElement.value = O());
        }),
        (n, o) => (
          c(),
          x(
            b(N),
            {
              'as-child': ``,
              loop: ``,
              trapped: r.trapFocus,
              present: r.present,
              onMountAutoFocus: (o[5] ||= (e) => a(`openAutoFocus`, e)),
              onUnmountAutoFocus: (o[6] ||= (e) => a(`closeAutoFocus`, e))
            },
            {
              default: g(() => [
                e(
                  b(M),
                  i(
                    {
                      id: b(s).contentId,
                      ref: b(u),
                      as: t.as,
                      'as-child': t.asChild,
                      present: r.present,
                      'disable-outside-pointer-events':
                        t.disableOutsidePointerEvents,
                      role: `dialog`,
                      'aria-describedby': b(s).descriptionId,
                      'aria-labelledby': b(s).titleId,
                      'data-state': b(re)(b(s).open.value)
                    },
                    n.$attrs,
                    {
                      onDismiss: (o[0] ||= (e) => b(s).onOpenChange(!1)),
                      onEscapeKeyDown: (o[1] ||= (e) => a(`escapeKeyDown`, e)),
                      onFocusOutside: (o[2] ||= (e) => a(`focusOutside`, e)),
                      onInteractOutside: (o[3] ||= (e) =>
                        a(`interactOutside`, e)),
                      onPointerDownOutside: (o[4] ||= (e) =>
                        a(`pointerDownOutside`, e))
                    }
                  ),
                  { default: g(() => [l(n.$slots, `default`)]), _: 3 },
                  16,
                  [
                    `id`,
                    `as`,
                    `as-child`,
                    `present`,
                    `disable-outside-pointer-events`,
                    `aria-describedby`,
                    `aria-labelledby`,
                    `data-state`
                  ]
                )
              ]),
              _: 3
            },
            8,
            [`trapped`, `present`]
          )
        )
      );
    }
  }),
  V = s({
    __name: `DialogContentModal`,
    props: {
      forceMount: { type: Boolean, required: !1 },
      trapFocus: { type: Boolean, required: !1 },
      disableOutsidePointerEvents: { type: Boolean, required: !1, default: !0 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 },
      present: { type: Boolean, required: !0 }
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
        r = t,
        o = I(),
        s = D(r),
        { forwardRef: d, currentElement: f } = k(),
        p = u(() => (n.present ? f.value : void 0));
      oe(p);
      let m = u(() => {
        let { present: e, ...t } = n;
        return t;
      });
      return (
        a(
          () => n.present,
          (e, t) => {
            !e && t && o.triggerElement.value?.focus();
          }
        ),
        (t, r) => (
          c(),
          x(
            B,
            i(
              { ...m.value, ...b(s) },
              {
                ref: b(d),
                present: e.present,
                'trap-focus': b(o).open.value,
                'disable-outside-pointer-events': n.disableOutsidePointerEvents,
                onCloseAutoFocus: (r[0] ||= (e) => {
                  e.defaultPrevented ||
                    (e.preventDefault(), b(o).triggerElement.value?.focus());
                }),
                onPointerDownOutside: (r[1] ||= (e) => {
                  let t = e.detail.originalEvent,
                    n = t.button === 0 && t.ctrlKey === !0;
                  (t.button === 2 || n) && e.preventDefault();
                }),
                onFocusOutside: (r[2] ||= (e) => {
                  e.preventDefault();
                })
              }
            ),
            { default: g(() => [l(t.$slots, `default`)]), _: 3 },
            16,
            [`present`, `trap-focus`, `disable-outside-pointer-events`]
          )
        )
      );
    }
  }),
  H = s({
    __name: `DialogContentNonModal`,
    props: {
      forceMount: { type: Boolean, required: !1 },
      trapFocus: { type: Boolean, required: !1 },
      disableOutsidePointerEvents: { type: Boolean, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 },
      present: { type: Boolean, required: !0 }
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
        r = D(t);
      k();
      let o = I(),
        s = h(!1),
        d = h(!1),
        f = u(() => {
          let { present: e, ...t } = n;
          return t;
        });
      return (
        a(
          () => n.present,
          (e, t) => {
            !e &&
              t &&
              (s.value || o.triggerElement.value?.focus(),
              (s.value = !1),
              (d.value = !1));
          }
        ),
        (t, n) => (
          c(),
          x(
            B,
            i(
              { ...f.value, ...b(r) },
              {
                present: e.present,
                'trap-focus': !1,
                'disable-outside-pointer-events': !1,
                onCloseAutoFocus: (n[0] ||= (e) => {
                  e.defaultPrevented ||
                    (s.value || b(o).triggerElement.value?.focus(),
                    e.preventDefault()),
                    (s.value = !1),
                    (d.value = !1);
                }),
                onInteractOutside: (n[1] ||= (e) => {
                  e.defaultPrevented ||
                    ((s.value = !0),
                    e.detail.originalEvent.type === `pointerdown` &&
                      (d.value = !0));
                  let t = e.target;
                  b(o).triggerElement.value?.contains(t) && e.preventDefault(),
                    e.detail.originalEvent.type === `focusin` &&
                      d.value &&
                      e.preventDefault();
                })
              }
            ),
            { default: g(() => [l(t.$slots, `default`)]), _: 3 },
            16,
            [`present`]
          )
        )
      );
    }
  }),
  U = s({
    __name: `DialogContent`,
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
        r = t,
        a = I(),
        o = D(r),
        { forwardRef: s } = k(),
        d = u(() => n.forceMount || !a.unmountOnHide.value);
      return (t, r) => (
        c(),
        x(
          b(A),
          { present: b(a).open.value, 'force-mount': d.value },
          {
            default: g(({ present: r }) => [
              b(a).modal.value
                ? m(
                    (c(),
                    x(
                      V,
                      i(
                        { key: 0, ref: b(s), present: !d.value || r },
                        { ...n, ...b(o), ...t.$attrs }
                      ),
                      { default: g(() => [l(t.$slots, `default`)]), _: 3 },
                      16,
                      [`present`]
                    )),
                    [[p, e.forceMount || b(a).unmountOnHide.value || r]]
                  )
                : m(
                    (c(),
                    x(
                      H,
                      i(
                        { key: 1, ref: b(s), present: !d.value || r },
                        { ...n, ...b(o), ...t.$attrs }
                      ),
                      { default: g(() => [l(t.$slots, `default`)]), _: 3 },
                      16,
                      [`present`]
                    )),
                    [[p, e.forceMount || b(a).unmountOnHide.value || r]]
                  )
            ]),
            _: 3
          },
          8,
          [`present`, `force-mount`]
        )
      );
    }
  }),
  W = s({
    __name: `DialogOverlayImpl`,
    props: {
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 },
      present: { type: Boolean, required: !1, default: !0 }
    },
    setup(e) {
      let t = e,
        n = I(),
        r = ie(t.present);
      return (
        a(
          () => t.present,
          (e) => (r.value = e)
        ),
        k(),
        (t, r) => (
          c(),
          x(
            b(w),
            {
              as: e.as,
              'as-child': e.asChild,
              'data-state': b(n).open.value ? `open` : `closed`,
              style: { 'pointer-events': `auto` },
              onPointerdown: (r[0] ||= f(() => {}, [`left`, `self`, `prevent`]))
            },
            { default: g(() => [l(t.$slots, `default`)]), _: 3 },
            8,
            [`as`, `as-child`, `data-state`]
          )
        )
      );
    }
  }),
  G = s({
    __name: `DialogOverlay`,
    props: {
      forceMount: { type: Boolean, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 }
    },
    setup(t) {
      let n = t,
        r = I(),
        { forwardRef: a } = k(),
        o = u(() => n.forceMount || !r.unmountOnHide.value);
      return (n, s) =>
        b(r)?.modal.value
          ? (c(),
            x(
              b(A),
              { key: 0, present: b(r).open.value, 'force-mount': o.value },
              {
                default: g(({ present: s }) => [
                  m(
                    e(
                      W,
                      i(n.$attrs, {
                        ref: b(a),
                        as: t.as,
                        'as-child': t.asChild,
                        present: !o.value || s
                      }),
                      { default: g(() => [l(n.$slots, `default`)]), _: 3 },
                      16,
                      [`as`, `as-child`, `present`]
                    ),
                    [[p, t.forceMount || b(r).unmountOnHide.value || s]]
                  )
                ]),
                _: 3
              },
              8,
              [`present`, `force-mount`]
            ))
          : d(`v-if`, !0);
    }
  }),
  K = s({
    __name: `DialogPortal`,
    props: {
      to: { type: null, required: !1 },
      disabled: { type: Boolean, required: !1 },
      defer: { type: Boolean, required: !1 },
      forceMount: { type: Boolean, required: !1 }
    },
    setup(e) {
      let t = e;
      return (e, r) => (
        c(),
        x(
          b(ne),
          y(n(t)),
          { default: g(() => [l(e.$slots, `default`)]), _: 3 },
          16
        )
      );
    }
  }),
  q = s({
    __name: `DialogTitle`,
    props: {
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1, default: `h2` }
    },
    setup(e) {
      let t = e,
        n = I();
      return (
        k(),
        (e, r) => (
          c(),
          x(
            b(w),
            i(t, { id: b(n).titleId }),
            { default: g(() => [l(e.$slots, `default`)]), _: 3 },
            16,
            [`id`]
          )
        )
      );
    }
  });
function J(e) {
  return e instanceof HTMLElement && e !== document.body;
}
function se(e) {
  return !e.closest(`[role="dialog"]`);
}
function ce() {
  let e = document.activeElement;
  J(e) && se(e) && e.blur();
}
function Y(e) {
  e(), queueMicrotask(e), requestAnimationFrame(e);
}
function X(e = !0) {
  let t = () => ce();
  e ? Y(t) : t();
}
function le(e) {
  Y(() => {
    let t = document.activeElement;
    J(t) && !e.contains(t) && t.blur();
    for (let t of document.querySelectorAll(`.cm-content`))
      !e.contains(t) && t === document.activeElement && t.blur();
  });
}
function ue(e) {
  let t = e.currentTarget;
  t instanceof HTMLElement && le(t);
}
function de(e) {
  let t = document.activeElement;
  if (!J(t)) return;
  let n = e.currentTarget;
  n instanceof HTMLElement && n.contains(t) && t.blur();
}
function fe() {
  X();
}
var pe = { onOpenAutoFocus: ue, onCloseAutoFocus: de };
function Z(e) {
  return u(() => i(pe, S(e)));
}
function Q(e) {
  a(
    () => S(e),
    (e) => {
      e && X();
    },
    { immediate: !0, flush: `post` }
  );
}
var $ = s({
    __name: `Dialog`,
    props: {
      open: { type: Boolean },
      defaultOpen: { type: Boolean },
      modal: { type: Boolean },
      unmountOnHide: { type: Boolean }
    },
    emits: [`update:open`],
    setup(e, { emit: t }) {
      let r = e,
        i = j(r, t);
      return (
        Q(() => r.open),
        (e, t) => (
          c(),
          x(
            b(R),
            y(n(b(i))),
            { default: g(() => [l(e.$slots, `default`)]), _: 3 },
            16
          )
        )
      );
    }
  }),
  me = { class: `sr-only` },
  he = s({
    __name: `DialogContent`,
    props: {
      forceMount: { type: Boolean },
      disableOutsidePointerEvents: { type: Boolean },
      asChild: { type: Boolean },
      as: { type: [String, Object, Function] },
      class: { type: [Boolean, null, String, Object, Array] }
    },
    emits: [
      `escapeKeyDown`,
      `pointerDownOutside`,
      `focusOutside`,
      `interactOutside`,
      `openAutoFocus`,
      `closeAutoFocus`
    ],
    setup(t, { emit: n }) {
      let a = t,
        o = n,
        { t: s } = C(),
        d = u(() => {
          let { class: e, ...t } = a;
          return t;
        }),
        f = Z(j(d, o));
      return (t, n) => (
        c(),
        x(b(K), null, {
          default: g(() => [
            e(b(G), {
              class: `data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-200 bg-black/80`
            }),
            e(
              b(U),
              i(b(f), {
                class: b(E)(
                  `fixed left-1/2 top-1/2 z-200 grid w-[90vw] max-w-md sm:max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 sm:rounded-lg`,
                  a.class
                )
              }),
              {
                default: g(() => [
                  l(t.$slots, `default`),
                  e(
                    b(z),
                    {
                      class: `data-[state=open]:bg-accent ring-offset-background data-[state=open]:text-muted-foreground focus:ring-ring absolute right-4 top-4 rounded-sm opacity-70 transition-opacity disabled:pointer-events-none hover:opacity-100 focus:outline-hidden focus:ring-2 focus:ring-offset-2`
                    },
                    {
                      default: g(() => [
                        e(b(T), { class: `h-4 w-4` }),
                        _(`span`, me, r(b(s)(`common.close`)), 1)
                      ]),
                      _: 1
                    }
                  )
                ]),
                _: 3
              },
              16,
              [`class`]
            )
          ]),
          _: 3
        })
      );
    }
  }),
  ge = s({
    __name: `DialogHeader`,
    props: { class: { type: [Boolean, null, String, Object, Array] } },
    setup(e) {
      let n = e;
      return (e, r) => (
        c(),
        ee(
          `div`,
          {
            class: t(
              b(E)(`flex flex-col gap-y-1.5 text-center sm:text-left`, n.class)
            )
          },
          [l(e.$slots, `default`)],
          2
        )
      );
    }
  }),
  _e = s({
    __name: `DialogTitle`,
    props: {
      asChild: { type: Boolean },
      as: { type: [String, Object, Function] },
      class: { type: [Boolean, null, String, Object, Array] }
    },
    setup(e) {
      let t = e,
        n = u(() => {
          let { class: e, ...n } = t;
          return n;
        }),
        r = ae(n);
      return (e, n) => (
        c(),
        x(
          b(q),
          i(b(r), {
            class: b(E)(
              `text-lg font-semibold leading-none tracking-tight`,
              t.class
            )
          }),
          { default: g(() => [l(e.$slots, `default`)]), _: 3 },
          16,
          [`class`]
        )
      );
    }
  });
export {
  fe as a,
  q as c,
  z as d,
  R as f,
  $ as i,
  G as l,
  ge as n,
  Z as o,
  I as p,
  he as r,
  Q as s,
  _e as t,
  U as u
};
