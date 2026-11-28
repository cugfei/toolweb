import {
  C as e,
  D as t,
  K as n,
  P as r,
  R as i,
  T as a,
  V as o,
  W as s,
  _ as c,
  d as l,
  pt as u,
  tt as d,
  vt as f,
  wt as p,
  xt as m,
  y as h
} from './md-vendor_vue-CF0U36Rj.js';
import { n as g, t as _ } from './md-utils-Buq_bOOn.js';
import {
  S as v,
  _ as y,
  b,
  g as x,
  h as S,
  k as C,
  t as w,
  v as T,
  w as E,
  x as D,
  y as O
} from './md-Teleport-pGZMMRTw.js';
import { E as k, y as A } from './md-vendor_vueuse-CwiAAC_a.js';
import { i as j, n as M, r as N, s as P } from './md-PopperContent-BELJQKdC.js';
var [F, I] = C(`PopoverRoot`),
  L = a({
    __name: `PopoverRoot`,
    props: {
      defaultOpen: { type: Boolean, required: !1, default: !1 },
      open: { type: Boolean, required: !1, default: void 0 },
      modal: { type: Boolean, required: !1, default: !1 }
    },
    emits: [`update:open`],
    setup(e, { emit: t }) {
      let n = e,
        r = t,
        { modal: i } = f(n),
        a = A(n, `open`, r, {
          defaultValue: n.defaultOpen,
          passive: n.open === void 0
        });
      return (
        I({
          contentId: ``,
          triggerId: ``,
          modal: i,
          open: a,
          onOpenChange: (e) => {
            a.value = e;
          },
          onOpenToggle: () => {
            a.value = !a.value;
          },
          triggerElement: u(),
          hasCustomAnchor: u(!1)
        }),
        (e, t) => (
          o(),
          h(m(j), null, {
            default: d(() => [
              s(e.$slots, `default`, {
                open: m(a),
                close: () => (a.value = !1)
              })
            ]),
            _: 3
          })
        )
      );
    }
  }),
  R = a({
    __name: `PopoverContentImpl`,
    props: {
      trapFocus: { type: Boolean, required: !1 },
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
      dir: { type: String, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 },
      disableOutsidePointerEvents: { type: Boolean, required: !1 }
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
        c = D(k(i, `trapFocus`, `disableOutsidePointerEvents`)),
        { forwardRef: l } = v(),
        u = F();
      return (
        P(),
        (n, i) => (
          o(),
          h(
            m(S),
            {
              'as-child': ``,
              loop: ``,
              trapped: t.trapFocus,
              onMountAutoFocus: (i[5] ||= (e) => a(`openAutoFocus`, e)),
              onUnmountAutoFocus: (i[6] ||= (e) => a(`closeAutoFocus`, e))
            },
            {
              default: d(() => [
                e(
                  m(x),
                  {
                    'as-child': ``,
                    'disable-outside-pointer-events':
                      t.disableOutsidePointerEvents,
                    onPointerDownOutside: (i[0] ||= (e) =>
                      a(`pointerDownOutside`, e)),
                    onInteractOutside: (i[1] ||= (e) =>
                      a(`interactOutside`, e)),
                    onEscapeKeyDown: (i[2] ||= (e) => a(`escapeKeyDown`, e)),
                    onFocusOutside: (i[3] ||= (e) => a(`focusOutside`, e)),
                    onDismiss: (i[4] ||= (e) => m(u).onOpenChange(!1))
                  },
                  {
                    default: d(() => [
                      e(
                        m(M),
                        r(m(c), {
                          id: m(u).contentId,
                          ref: m(l),
                          'data-state': m(u).open.value ? `open` : `closed`,
                          'aria-labelledby': m(u).triggerId,
                          style: {
                            '--reka-popover-content-transform-origin': `var(--reka-popper-transform-origin)`,
                            '--reka-popover-content-available-width': `var(--reka-popper-available-width)`,
                            '--reka-popover-content-available-height': `var(--reka-popper-available-height)`,
                            '--reka-popover-trigger-width': `var(--reka-popper-anchor-width)`,
                            '--reka-popover-trigger-height': `var(--reka-popper-anchor-height)`
                          },
                          role: `dialog`
                        }),
                        { default: d(() => [s(n.$slots, `default`)]), _: 3 },
                        16,
                        [`id`, `data-state`, `aria-labelledby`]
                      )
                    ]),
                    _: 3
                  },
                  8,
                  [`disable-outside-pointer-events`]
                )
              ]),
              _: 3
            },
            8,
            [`trapped`]
          )
        )
      );
    }
  }),
  z = a({
    __name: `PopoverContentModal`,
    props: {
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
      dir: { type: String, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 },
      disableOutsidePointerEvents: { type: Boolean, required: !1 }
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
        i = t,
        a = F(),
        c = u(!1);
      E(!0);
      let f = b(n, i),
        { forwardRef: p, currentElement: g } = v();
      return (
        O(g),
        (e, t) => (
          o(),
          h(
            R,
            r(m(f), {
              ref: m(p),
              'trap-focus': m(a).open.value,
              'disable-outside-pointer-events': ``,
              onCloseAutoFocus: (t[0] ||= l(
                (e) => {
                  i(`closeAutoFocus`, e),
                    c.value || m(a).triggerElement.value?.focus();
                },
                [`prevent`]
              )),
              onPointerDownOutside: (t[1] ||= (e) => {
                i(`pointerDownOutside`, e);
                let t = e.detail.originalEvent,
                  n = t.button === 0 && t.ctrlKey === !0,
                  r = t.button === 2 || n;
                c.value = r;
              }),
              onFocusOutside: (t[2] ||= l(() => {}, [`prevent`]))
            }),
            { default: d(() => [s(e.$slots, `default`)]), _: 3 },
            16,
            [`trap-focus`]
          )
        )
      );
    }
  }),
  B = a({
    __name: `PopoverContentNonModal`,
    props: {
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
      dir: { type: String, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 },
      disableOutsidePointerEvents: { type: Boolean, required: !1 }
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
        i = t,
        a = F(),
        c = u(!1),
        l = u(!1),
        f = b(n, i);
      return (e, t) => (
        o(),
        h(
          R,
          r(m(f), {
            'trap-focus': !1,
            'disable-outside-pointer-events': !1,
            onCloseAutoFocus: (t[0] ||= (e) => {
              i(`closeAutoFocus`, e),
                e.defaultPrevented ||
                  (c.value || m(a).triggerElement.value?.focus(),
                  e.preventDefault()),
                (c.value = !1),
                (l.value = !1);
            }),
            onInteractOutside: (t[1] ||= async (e) => {
              i(`interactOutside`, e),
                e.defaultPrevented ||
                  ((c.value = !0),
                  e.detail.originalEvent.type === `pointerdown` &&
                    (l.value = !0));
              let t = e.target;
              m(a).triggerElement.value?.contains(t) && e.preventDefault(),
                e.detail.originalEvent.type === `focusin` &&
                  l.value &&
                  e.preventDefault();
            })
          }),
          { default: d(() => [s(e.$slots, `default`)]), _: 3 },
          16
        )
      );
    }
  }),
  V = a({
    __name: `PopoverContent`,
    props: {
      forceMount: { type: Boolean, required: !1 },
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
      dir: { type: String, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 },
      disableOutsidePointerEvents: { type: Boolean, required: !1 }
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
        i = t,
        a = F(),
        c = b(n, i),
        { forwardRef: l } = v();
      return (
        (a.contentId ||= T(void 0, `reka-popover-content`)),
        (t, n) => (
          o(),
          h(
            m(y),
            { present: e.forceMount || m(a).open.value },
            {
              default: d(() => [
                m(a).modal.value
                  ? (o(),
                    h(
                      z,
                      r({ key: 0 }, m(c), { ref: m(l) }),
                      { default: d(() => [s(t.$slots, `default`)]), _: 3 },
                      16
                    ))
                  : (o(),
                    h(
                      B,
                      r({ key: 1 }, m(c), { ref: m(l) }),
                      { default: d(() => [s(t.$slots, `default`)]), _: 3 },
                      16
                    ))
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
  H = a({
    __name: `PopoverPortal`,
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
        h(
          m(w),
          p(t(n)),
          { default: d(() => [s(e.$slots, `default`)]), _: 3 },
          16
        )
      );
    }
  }),
  U = a({
    __name: `PopoverTrigger`,
    props: {
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1, default: `button` }
    },
    setup(t) {
      let r = t,
        a = F(),
        { forwardRef: c, currentElement: l } = v();
      return (
        (a.triggerId ||= T(void 0, `reka-popover-trigger`)),
        (a.contentId ||= T(void 0, `reka-popover-content`)),
        i(() => {
          a.triggerElement.value = l.value;
        }),
        (i, l) => (
          o(),
          h(
            n(m(a).hasCustomAnchor.value ? m(g) : m(N)),
            { 'as-child': `` },
            {
              default: d(() => [
                e(
                  m(g),
                  {
                    id: m(a).triggerId,
                    ref: m(c),
                    type: t.as === `button` ? `button` : void 0,
                    'aria-haspopup': `dialog`,
                    'aria-expanded': m(a).open.value,
                    'aria-controls': m(a).open.value ? m(a).contentId : void 0,
                    'data-state': m(a).open.value ? `open` : `closed`,
                    as: t.as,
                    'as-child': r.asChild,
                    onClick: m(a).onOpenToggle
                  },
                  { default: d(() => [s(i.$slots, `default`)]), _: 3 },
                  8,
                  [
                    `id`,
                    `type`,
                    `aria-expanded`,
                    `aria-controls`,
                    `data-state`,
                    `as`,
                    `as-child`,
                    `onClick`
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
  W = a({
    __name: `Popover`,
    props: {
      defaultOpen: { type: Boolean },
      open: { type: Boolean },
      modal: { type: Boolean }
    },
    emits: [`update:open`],
    setup(e, { emit: n }) {
      let r = b(e, n);
      return (e, n) => (
        o(),
        h(
          m(L),
          p(t(m(r))),
          { default: d(() => [s(e.$slots, `default`)]), _: 3 },
          16
        )
      );
    }
  }),
  G = a({
    inheritAttrs: !1,
    __name: `PopoverContent`,
    props: {
      forceMount: { type: Boolean },
      memoDependencies: {},
      side: {},
      sideOffset: { default: 4 },
      sideFlip: { type: Boolean },
      align: { default: `center` },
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
      dir: {},
      asChild: { type: Boolean },
      as: {},
      disableOutsidePointerEvents: { type: Boolean },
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
        h(m(H), null, {
          default: d(() => [
            e(
              m(V),
              r(
                { ...m(u), ...t.$attrs },
                {
                  class: m(_)(
                    `z-200 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-hidden data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2`,
                    i.class
                  )
                }
              ),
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
  K = a({
    __name: `PopoverTrigger`,
    props: {
      asChild: { type: Boolean },
      as: { type: [String, Object, Function] }
    },
    setup(e) {
      let n = e;
      return (e, r) => (
        o(),
        h(
          m(U),
          p(t(n)),
          { default: d(() => [s(e.$slots, `default`)]), _: 3 },
          16
        )
      );
    }
  });
export { G as n, W as r, K as t };
