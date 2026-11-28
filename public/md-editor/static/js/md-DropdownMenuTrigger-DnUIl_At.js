import {
  C as e,
  D as t,
  F as n,
  P as r,
  R as i,
  T as a,
  V as o,
  W as s,
  _ as c,
  ct as l,
  pt as u,
  tt as d,
  u as f,
  vt as p,
  wt as m,
  xt as h,
  y as g
} from './md-vendor_vue-CF0U36Rj.js';
import { n as _, t as v } from './md-utils-Buq_bOOn.js';
import {
  S as y,
  b,
  k as x,
  m as S,
  v as C,
  x as w
} from './md-Teleport-pGZMMRTw.js';
import { y as T } from './md-vendor_vueuse-CwiAAC_a.js';
import { d as E, n as D, s as O, t as k } from './md-MenuPortal-Bo6SAYFK.js';
import { n as A } from './md-Collection-EKLtM0z5.js';
var [j, M] = x(`DropdownMenuRoot`),
  N = a({
    __name: `DropdownMenuRoot`,
    props: {
      defaultOpen: { type: Boolean, required: !1 },
      open: { type: Boolean, required: !1, default: void 0 },
      dir: { type: String, required: !1 },
      modal: { type: Boolean, required: !1, default: !0 }
    },
    emits: [`update:open`],
    setup(e, { emit: t }) {
      let n = e,
        r = t;
      y();
      let i = T(n, `open`, r, {
          defaultValue: n.defaultOpen,
          passive: n.open === void 0
        }),
        a = u(),
        { modal: c, dir: f } = p(n),
        m = A(f);
      return (
        M({
          open: i,
          onOpenChange: (e) => {
            i.value = e;
          },
          onOpenToggle: () => {
            i.value = !i.value;
          },
          triggerId: ``,
          triggerElement: a,
          contentId: ``,
          modal: c,
          dir: m
        }),
        (e, t) => (
          o(),
          g(
            h(O),
            {
              open: h(i),
              'onUpdate:open': (t[0] ||= (e) => (l(i) ? (i.value = e) : null)),
              dir: h(m),
              modal: h(c)
            },
            {
              default: d(() => [s(e.$slots, `default`, { open: h(i) })]),
              _: 3
            },
            8,
            [`open`, `dir`, `modal`]
          )
        )
      );
    }
  }),
  P = a({
    inheritAttrs: !1,
    __name: `DropdownMenuContent`,
    props: {
      forceMount: { type: Boolean, required: !1 },
      loop: { type: Boolean, required: !1 },
      memoDependencies: { type: Array, required: !1 },
      side: { type: null, required: !1 },
      sideOffset: { type: Number, required: !1 },
      sideFlip: { type: Boolean, required: !1 },
      align: { type: null, required: !1 },
      alignOffset: { type: Number, required: !1 },
      alignFlip: { type: Boolean, required: !1 },
      avoidCollisions: { type: Boolean, required: !1 },
      collisionBoundary: { type: null, required: !1 },
      collisionPadding: { type: [Number, Object], required: !1 },
      arrowPadding: { type: Number, required: !1 },
      hideShiftedArrow: { type: Boolean, required: !1 },
      sticky: { type: String, required: !1 },
      hideWhenDetached: { type: Boolean, required: !1 },
      positionStrategy: { type: String, required: !1 },
      updatePositionStrategy: { type: String, required: !1 },
      disableUpdateOnLayoutShift: { type: Boolean, required: !1 },
      prioritizePosition: { type: Boolean, required: !1 },
      reference: { type: null, required: !1 },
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
      let n = b(e, t);
      y();
      let i = j(),
        a = u(!1);
      function c(e) {
        e.defaultPrevented ||
          (a.value ||
            setTimeout(() => {
              i.triggerElement.value?.focus();
            }, 0),
          (a.value = !1),
          e.preventDefault());
      }
      return (
        (i.contentId ||= C(void 0, `reka-dropdown-menu-content`)),
        (e, t) => (
          o(),
          g(
            h(D),
            r(
              {
                id: h(i).contentId,
                'aria-labelledby': h(i)?.triggerId,
                style: {
                  '--reka-dropdown-menu-content-transform-origin': `var(--reka-popper-transform-origin)`,
                  '--reka-dropdown-menu-content-available-width': `var(--reka-popper-available-width)`,
                  '--reka-dropdown-menu-content-available-height': `var(--reka-popper-available-height)`,
                  '--reka-dropdown-menu-trigger-width': `var(--reka-popper-anchor-width)`,
                  '--reka-dropdown-menu-trigger-height': `var(--reka-popper-anchor-height)`
                }
              },
              { ...h(n), ...h(S)(e.$attrs) },
              {
                onCloseAutoFocus: c,
                onInteractOutside: (t[0] ||= (e) => {
                  if (e.defaultPrevented) return;
                  let t = e.detail.originalEvent,
                    n = t.button === 0 && t.ctrlKey === !0,
                    r = t.button === 2 || n;
                  (!h(i).modal.value || r) && (a.value = !0),
                    h(i).triggerElement.value?.contains(e.target) &&
                      e.preventDefault();
                })
              }
            ),
            { default: d(() => [s(e.$slots, `default`)]), _: 3 },
            16,
            [`id`, `aria-labelledby`]
          )
        )
      );
    }
  }),
  F = a({
    __name: `DropdownMenuPortal`,
    props: {
      to: { type: null, required: !1 },
      disabled: { type: Boolean, required: !1 },
      defer: { type: Boolean, required: !1 },
      forceMount: { type: Boolean, required: !1 }
    },
    setup(e) {
      let n = e;
      return (e, r) => (
        o(),
        g(
          h(k),
          m(t(n)),
          { default: d(() => [s(e.$slots, `default`)]), _: 3 },
          16
        )
      );
    }
  }),
  I = a({
    __name: `DropdownMenuTrigger`,
    props: {
      disabled: { type: Boolean, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1, default: `button` }
    },
    setup(t) {
      let r = t,
        a = j(),
        { forwardRef: c, currentElement: l } = y();
      return (
        i(() => {
          a.triggerElement = l;
        }),
        (a.triggerId ||= C(void 0, `reka-dropdown-menu-trigger`)),
        (i, l) => (
          o(),
          g(
            h(E),
            { 'as-child': `` },
            {
              default: d(() => [
                e(
                  h(_),
                  {
                    id: h(a).triggerId,
                    ref: h(c),
                    type: t.as === `button` ? `button` : void 0,
                    'as-child': r.asChild,
                    as: t.as,
                    'aria-haspopup': `menu`,
                    'aria-expanded': h(a).open.value,
                    'aria-controls': h(a).open.value ? h(a).contentId : void 0,
                    'data-disabled': t.disabled ? `` : void 0,
                    disabled: t.disabled,
                    'data-state': h(a).open.value ? `open` : `closed`,
                    onClick: (l[0] ||= async (e) => {
                      e.defaultPrevented ||
                        (!t.disabled &&
                          e.button === 0 &&
                          e.ctrlKey === !1 &&
                          (h(a)?.onOpenToggle(),
                          await n(),
                          h(a).open.value && e.preventDefault()));
                    }),
                    onKeydown: (l[1] ||= f(
                      (e) => {
                        t.disabled ||
                          e.defaultPrevented ||
                          ([`Enter`, ` `].includes(e.key) &&
                            h(a).onOpenToggle(),
                          e.key === `ArrowDown` && h(a).onOpenChange(!0),
                          [`Enter`, ` `, `ArrowDown`].includes(e.key) &&
                            e.preventDefault());
                      },
                      [`enter`, `space`, `arrow-down`]
                    ))
                  },
                  { default: d(() => [s(i.$slots, `default`)]), _: 3 },
                  8,
                  [
                    `id`,
                    `type`,
                    `as-child`,
                    `as`,
                    `aria-expanded`,
                    `aria-controls`,
                    `data-disabled`,
                    `disabled`,
                    `data-state`
                  ]
                )
              ]),
              _: 3
            }
          )
        )
      );
    }
  }),
  L = a({
    __name: `DropdownMenu`,
    props: {
      defaultOpen: { type: Boolean },
      open: { type: Boolean },
      dir: {},
      modal: { type: Boolean }
    },
    emits: [`update:open`],
    setup(e, { emit: n }) {
      let r = b(e, n);
      return (e, n) => (
        o(),
        g(
          h(N),
          m(t(h(r))),
          { default: d(() => [s(e.$slots, `default`)]), _: 3 },
          16
        )
      );
    }
  }),
  R = a({
    __name: `DropdownMenuContent`,
    props: {
      forceMount: { type: Boolean },
      loop: { type: Boolean },
      memoDependencies: {},
      side: {},
      sideOffset: { default: 4 },
      sideFlip: { type: Boolean },
      align: {},
      alignOffset: {},
      alignFlip: { type: Boolean },
      avoidCollisions: { type: Boolean },
      collisionBoundary: {},
      collisionPadding: {},
      arrowPadding: {},
      hideShiftedArrow: { type: Boolean },
      sticky: {},
      hideWhenDetached: { type: Boolean },
      positionStrategy: {},
      updatePositionStrategy: {},
      disableUpdateOnLayoutShift: { type: Boolean },
      prioritizePosition: { type: Boolean },
      reference: {},
      asChild: { type: Boolean },
      as: {},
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
      let i = t,
        a = n,
        l = c(() => {
          let { class: e, ...t } = i;
          return t;
        }),
        u = b(l, a);
      return (t, n) => (
        o(),
        g(h(F), null, {
          default: d(() => [
            e(
              h(P),
              r(h(u), {
                class: h(v)(
                  `z-50 min-w-32 overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2`,
                  i.class
                )
              }),
              { default: d(() => [s(t.$slots, `default`)]), _: 3 },
              16,
              [`class`]
            )
          ]),
          _: 3
        })
      );
    }
  }),
  z = a({
    __name: `DropdownMenuTrigger`,
    props: {
      disabled: { type: Boolean },
      asChild: { type: Boolean },
      as: { type: [String, Object, Function] }
    },
    setup(e) {
      let t = w(e);
      return (e, n) => (
        o(),
        g(
          h(I),
          r({ class: `outline-hidden` }, h(t)),
          { default: d(() => [s(e.$slots, `default`)]), _: 3 },
          16
        )
      );
    }
  });
export { R as n, L as r, z as t };
