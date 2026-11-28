import {
  $ as e,
  C as t,
  D as n,
  Et as r,
  K as i,
  P as a,
  Q as o,
  R as s,
  S as c,
  T as l,
  V as u,
  W as d,
  _ as f,
  d as p,
  pt as m,
  q as h,
  tt as g,
  vt as _,
  wt as v,
  xt as y,
  y as b
} from './md-vendor_vue-CF0U36Rj.js';
import { n as x, t as S } from './md-utils-Buq_bOOn.js';
import {
  S as C,
  T as w,
  _ as T,
  b as E,
  g as D,
  k as O,
  t as ee,
  v as te,
  x as k
} from './md-Teleport-pGZMMRTw.js';
import {
  A,
  D as j,
  b as M,
  g as N,
  j as P,
  y as F
} from './md-vendor_vueuse-CwiAAC_a.js';
import { i as I, n as L, r as R } from './md-PopperContent-BELJQKdC.js';
import { t as z } from './md-VisuallyHidden-B-X5KPzk.js';
function B(t, n) {
  let r = j(!1, 300);
  A(() => {
    r.value = !1;
  });
  let i = m(null),
    a = M();
  function o() {
    (i.value = null), (r.value = !1);
  }
  function s(e, t) {
    if (!t) return;
    let n = e.currentTarget,
      a = { x: e.clientX, y: e.clientY },
      o = H(a, V(a, n.getBoundingClientRect()), 1),
      s = U(t.getBoundingClientRect()),
      c = G([...o, ...s]);
    (i.value = c), (r.value = !0);
  }
  return (
    e((e) => {
      if (t.value && n.value) {
        let r = t.value,
          i = n.value,
          a = (e) => s(e, i),
          o = (e) => s(e, r);
        r.addEventListener(`pointerleave`, a),
          i.addEventListener(`pointerleave`, o),
          e(() => {
            r.removeEventListener(`pointerleave`, a),
              i.removeEventListener(`pointerleave`, o);
          });
      }
    }),
    e((e) => {
      if (i.value) {
        let r = (e) => {
            if (!i.value || !(e.target instanceof Element)) return;
            let r = e.target,
              s = { x: e.clientX, y: e.clientY },
              c = t.value?.contains(r) || n.value?.contains(r),
              l = !W(s, i.value),
              u = !!r.closest(`[data-grace-area-trigger]`);
            c ? o() : (l || u) && (o(), a.trigger());
          },
          s = t.value?.ownerDocument;
        s?.addEventListener(`pointermove`, r),
          e(() => s?.removeEventListener(`pointermove`, r));
      }
    }),
    { isPointerInTransit: r, onPointerExit: a.on }
  );
}
function V(e, t) {
  let n = Math.abs(t.top - e.y),
    r = Math.abs(t.bottom - e.y),
    i = Math.abs(t.right - e.x),
    a = Math.abs(t.left - e.x);
  switch (Math.min(n, r, i, a)) {
    case a:
      return `left`;
    case i:
      return `right`;
    case n:
      return `top`;
    case r:
      return `bottom`;
    default:
      throw Error(`unreachable`);
  }
}
function H(e, t, n = 5) {
  let r = [];
  switch (t) {
    case `top`:
      r.push({ x: e.x - n, y: e.y + n }, { x: e.x + n, y: e.y + n });
      break;
    case `bottom`:
      r.push({ x: e.x - n, y: e.y - n }, { x: e.x + n, y: e.y - n });
      break;
    case `left`:
      r.push({ x: e.x + n, y: e.y - n }, { x: e.x + n, y: e.y + n });
      break;
    case `right`:
      r.push({ x: e.x - n, y: e.y - n }, { x: e.x - n, y: e.y + n });
  }
  return r;
}
function U(e) {
  let { top: t, right: n, bottom: r, left: i } = e;
  return [
    { x: i, y: t },
    { x: n, y: t },
    { x: n, y: r },
    { x: i, y: r }
  ];
}
function W(e, t) {
  let { x: n, y: r } = e,
    i = !1;
  for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
    let o = t[e].x,
      s = t[e].y,
      c = t[a].x,
      l = t[a].y;
    s > r != l > r && n < ((c - o) * (r - s)) / (l - s) + o && (i = !i);
  }
  return i;
}
function G(e) {
  let t = e.slice();
  return (
    t.sort((e, t) =>
      e.x < t.x ? -1 : e.x > t.x ? 1 : e.y < t.y ? -1 : +(e.y > t.y)
    ),
    K(t)
  );
}
function K(e) {
  if (e.length <= 1) return e.slice();
  let t = [];
  for (let n = 0; n < e.length; n++) {
    let r = e[n];
    for (; t.length >= 2; ) {
      let e = t.at(-1),
        n = t[t.length - 2];
      if ((e.x - n.x) * (r.y - n.y) >= (e.y - n.y) * (r.x - n.x)) t.pop();
      else break;
    }
    t.push(r);
  }
  t.pop();
  let n = [];
  for (let t = e.length - 1; t >= 0; t--) {
    let r = e[t];
    for (; n.length >= 2; ) {
      let e = n.at(-1),
        t = n[n.length - 2];
      if ((e.x - t.x) * (r.y - t.y) >= (e.y - t.y) * (r.x - t.x)) n.pop();
      else break;
    }
    n.push(r);
  }
  return (
    n.pop(),
    t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y
      ? t
      : t.concat(n)
  );
}
var [q, J] = O(`TooltipProvider`),
  Y = l({
    inheritAttrs: !1,
    __name: `TooltipProvider`,
    props: {
      delayDuration: { type: Number, required: !1, default: 700 },
      skipDelayDuration: { type: Number, required: !1, default: 300 },
      disableHoverableContent: { type: Boolean, required: !1, default: !1 },
      disableClosingTrigger: { type: Boolean, required: !1 },
      disabled: { type: Boolean, required: !1 },
      ignoreNonKeyboardFocus: { type: Boolean, required: !1, default: !1 },
      content: { type: Object, required: !1 }
    },
    setup(e) {
      let {
        delayDuration: t,
        skipDelayDuration: n,
        disableHoverableContent: r,
        disableClosingTrigger: i,
        ignoreNonKeyboardFocus: a,
        disabled: o,
        content: s
      } = _(e);
      C();
      let c = m(!0),
        l = m(!1),
        { start: u, stop: f } = P(
          () => {
            c.value = !0;
          },
          n,
          { immediate: !1 }
        );
      return (
        J({
          isOpenDelayed: c,
          delayDuration: t,
          onOpen() {
            f(), (c.value = !1);
          },
          onClose() {
            u();
          },
          isPointerInTransitRef: l,
          disableHoverableContent: r,
          disableClosingTrigger: i,
          disabled: o,
          ignoreNonKeyboardFocus: a,
          content: s
        }),
        (e, t) => d(e.$slots, `default`)
      );
    }
  }),
  X = `tooltip.open`,
  [Z, ne] = O(`TooltipRoot`),
  re = l({
    __name: `TooltipRoot`,
    props: {
      defaultOpen: { type: Boolean, required: !1, default: !1 },
      open: { type: Boolean, required: !1, default: void 0 },
      delayDuration: { type: Number, required: !1, default: void 0 },
      disableHoverableContent: { type: Boolean, required: !1, default: void 0 },
      disableClosingTrigger: { type: Boolean, required: !1, default: void 0 },
      disabled: { type: Boolean, required: !1, default: void 0 },
      ignoreNonKeyboardFocus: { type: Boolean, required: !1, default: void 0 }
    },
    emits: [`update:open`],
    setup(e, { emit: t }) {
      let n = e,
        r = t;
      C();
      let i = q(),
        a = f(
          () => n.disableHoverableContent ?? i.disableHoverableContent.value
        ),
        s = f(() => n.disableClosingTrigger ?? i.disableClosingTrigger.value),
        c = f(() => n.disabled ?? i.disabled.value),
        l = f(() => n.delayDuration ?? i.delayDuration.value),
        p = f(() => n.ignoreNonKeyboardFocus ?? i.ignoreNonKeyboardFocus.value),
        h = F(n, `open`, r, {
          defaultValue: n.defaultOpen,
          passive: n.open === void 0
        });
      o(h, (e) => {
        i.onClose &&
          (e
            ? (i.onOpen(), document.dispatchEvent(new CustomEvent(X)))
            : i.onClose());
      });
      let _ = m(!1),
        v = m(),
        x = f(() =>
          h.value ? (_.value ? `delayed-open` : `instant-open`) : `closed`
        ),
        { start: S, stop: w } = P(
          () => {
            (_.value = !0), (h.value = !0);
          },
          l,
          { immediate: !1 }
        );
      function T() {
        w(), (_.value = !1), (h.value = !0);
      }
      function E() {
        w(), (h.value = !1);
      }
      function D() {
        S();
      }
      return (
        ne({
          contentId: ``,
          open: h,
          stateAttribute: x,
          trigger: v,
          onTriggerChange(e) {
            v.value = e;
          },
          onTriggerEnter() {
            i.isOpenDelayed.value ? D() : T();
          },
          onTriggerLeave() {
            a.value ? E() : w();
          },
          onOpen: T,
          onClose: E,
          disableHoverableContent: a,
          disableClosingTrigger: s,
          disabled: c,
          ignoreNonKeyboardFocus: p
        }),
        (e, t) => (
          u(),
          b(y(I), null, {
            default: g(() => [d(e.$slots, `default`, { open: y(h) })]),
            _: 3
          })
        )
      );
    }
  }),
  Q = l({
    __name: `TooltipContentImpl`,
    props: {
      ariaLabel: { type: String, required: !1 },
      asChild: { type: Boolean, required: !1, default: void 0 },
      as: { type: null, required: !1 },
      side: { type: null, required: !1 },
      sideOffset: { type: Number, required: !1 },
      align: { type: null, required: !1 },
      alignOffset: { type: Number, required: !1 },
      avoidCollisions: { type: Boolean, required: !1, default: void 0 },
      collisionBoundary: { type: null, required: !1 },
      collisionPadding: { type: [Number, Object], required: !1 },
      arrowPadding: { type: Number, required: !1 },
      sticky: { type: String, required: !1 },
      hideWhenDetached: { type: Boolean, required: !1, default: void 0 },
      positionStrategy: { type: String, required: !1 },
      updatePositionStrategy: { type: String, required: !1 }
    },
    emits: [`escapeKeyDown`, `pointerDownOutside`],
    setup(e, { emit: n }) {
      let i = e,
        o = n,
        l = Z(),
        m = q(),
        { forwardRef: h, currentElement: _ } = C(),
        v = f(() => i.ariaLabel || _.value?.textContent),
        x = f(() => {
          let { ariaLabel: e, ...t } = i;
          return w(t, m.content.value ?? {}, {
            side: `top`,
            sideOffset: 0,
            align: `center`,
            avoidCollisions: !0,
            collisionBoundary: [],
            collisionPadding: 0,
            arrowPadding: 0,
            sticky: `partial`,
            hideWhenDetached: !1
          });
        });
      return (
        s(() => {
          N(
            window,
            `scroll`,
            (e) => {
              e.target?.contains(l.trigger.value) && l.onClose();
            },
            { capture: !0 }
          ),
            N(document, X, l.onClose);
        }),
        (e, n) => (
          u(),
          b(
            y(D),
            {
              'as-child': ``,
              'disable-outside-pointer-events': !1,
              onEscapeKeyDown: (n[0] ||= (e) => o(`escapeKeyDown`, e)),
              onPointerDownOutside: (n[1] ||= (e) => {
                y(l).disableClosingTrigger.value &&
                  y(l).trigger.value?.contains(e.target) &&
                  e.preventDefault(),
                  o(`pointerDownOutside`, e);
              }),
              onFocusOutside: (n[2] ||= p(() => {}, [`prevent`])),
              onDismiss: (n[3] ||= (e) => y(l).onClose())
            },
            {
              default: g(() => [
                t(
                  y(L),
                  a(
                    { ref: y(h), 'data-state': y(l).stateAttribute.value },
                    { ...e.$attrs, ...x.value },
                    {
                      style: {
                        '--reka-tooltip-content-transform-origin': `var(--reka-popper-transform-origin)`,
                        '--reka-tooltip-content-available-width': `var(--reka-popper-available-width)`,
                        '--reka-tooltip-content-available-height': `var(--reka-popper-available-height)`,
                        '--reka-tooltip-trigger-width': `var(--reka-popper-anchor-width)`,
                        '--reka-tooltip-trigger-height': `var(--reka-popper-anchor-height)`
                      }
                    }
                  ),
                  {
                    default: g(() => [
                      d(e.$slots, `default`),
                      t(
                        y(z),
                        { id: y(l).contentId, role: `tooltip` },
                        { default: g(() => [c(r(v.value), 1)]), _: 1 },
                        8,
                        [`id`]
                      )
                    ]),
                    _: 3
                  },
                  16,
                  [`data-state`]
                )
              ]),
              _: 3
            }
          )
        )
      );
    }
  }),
  ie = l({
    __name: `TooltipContentHoverable`,
    props: {
      ariaLabel: { type: String, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 },
      side: { type: null, required: !1 },
      sideOffset: { type: Number, required: !1 },
      align: { type: null, required: !1 },
      alignOffset: { type: Number, required: !1 },
      avoidCollisions: { type: Boolean, required: !1 },
      collisionBoundary: { type: null, required: !1 },
      collisionPadding: { type: [Number, Object], required: !1 },
      arrowPadding: { type: Number, required: !1 },
      sticky: { type: String, required: !1 },
      hideWhenDetached: { type: Boolean, required: !1 },
      positionStrategy: { type: String, required: !1 },
      updatePositionStrategy: { type: String, required: !1 }
    },
    setup(e) {
      let t = k(e),
        { forwardRef: n, currentElement: r } = C(),
        { trigger: i, onClose: o } = Z(),
        s = q(),
        { isPointerInTransit: c, onPointerExit: l } = B(i, r);
      return (
        (s.isPointerInTransitRef = c),
        l(() => {
          o();
        }),
        N(r, `pointermove`, (e) => {
          let t = r.value;
          t &&
            e.pointerType !== `touch` &&
            t.ownerDocument
              .elementsFromPoint?.(e.clientX, e.clientY)
              .some((e) => {
                if (t.contains(e)) return !1;
                let n = e.closest(`[data-grace-area-trigger]`);
                return !!n && n !== i.value;
              }) &&
            o();
        }),
        (e, r) => (
          u(),
          b(
            Q,
            a({ ref: y(n) }, y(t)),
            { default: g(() => [d(e.$slots, `default`)]), _: 3 },
            16
          )
        )
      );
    }
  }),
  ae = l({
    __name: `TooltipContent`,
    props: {
      forceMount: { type: Boolean, required: !1 },
      ariaLabel: { type: String, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 },
      side: { type: null, required: !1 },
      sideOffset: { type: Number, required: !1 },
      align: { type: null, required: !1 },
      alignOffset: { type: Number, required: !1 },
      avoidCollisions: { type: Boolean, required: !1 },
      collisionBoundary: { type: null, required: !1 },
      collisionPadding: { type: [Number, Object], required: !1 },
      arrowPadding: { type: Number, required: !1 },
      sticky: { type: String, required: !1 },
      hideWhenDetached: { type: Boolean, required: !1 },
      positionStrategy: { type: String, required: !1 },
      updatePositionStrategy: { type: String, required: !1 }
    },
    emits: [`escapeKeyDown`, `pointerDownOutside`],
    setup(e, { emit: t }) {
      let n = e,
        r = t,
        o = Z(),
        s = E(n, r),
        { forwardRef: c } = C();
      return (t, n) => (
        u(),
        b(
          y(T),
          { present: e.forceMount || y(o).open.value },
          {
            default: g(() => [
              (u(),
              b(
                i(y(o).disableHoverableContent.value ? Q : ie),
                a({ ref: y(c) }, y(s)),
                { default: g(() => [d(t.$slots, `default`)]), _: 3 },
                16
              ))
            ]),
            _: 3
          },
          8,
          [`present`]
        )
      );
    }
  }),
  oe = l({
    __name: `TooltipPortal`,
    props: {
      to: { type: null, required: !1 },
      disabled: { type: Boolean, required: !1 },
      defer: { type: Boolean, required: !1 },
      forceMount: { type: Boolean, required: !1 }
    },
    setup(e) {
      let t = e;
      return (e, r) => (
        u(),
        b(
          y(ee),
          v(n(t)),
          { default: g(() => [d(e.$slots, `default`)]), _: 3 },
          16
        )
      );
    }
  }),
  se = l({
    __name: `TooltipTrigger`,
    props: {
      reference: { type: null, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1, default: `button` }
    },
    setup(e) {
      let n = e,
        r = Z(),
        i = q();
      r.contentId ||= te(void 0, `reka-tooltip-content`);
      let { forwardRef: s, currentElement: c } = C(),
        l = m(!1),
        p = m(!1),
        _ = f(() =>
          r.disabled.value
            ? {}
            : {
                click: O,
                focus: E,
                pointermove: w,
                pointerleave: T,
                pointerdown: S,
                blur: D
              }
        );
      o(
        c,
        (e) => {
          r.onTriggerChange(e);
        },
        { immediate: !0 }
      );
      function v() {
        setTimeout(() => {
          l.value = !1;
        }, 1);
      }
      function S() {
        r.open && !r.disableClosingTrigger.value && r.onClose(),
          (l.value = !0),
          document.addEventListener(`pointerup`, v, { once: !0 });
      }
      function w(e) {
        e.pointerType !== `touch` &&
          !p.value &&
          !i.isPointerInTransitRef.value &&
          (r.onTriggerEnter(), (p.value = !0));
      }
      function T() {
        r.onTriggerLeave(), (p.value = !1);
      }
      function E(e) {
        l.value ||
          ((!r.ignoreNonKeyboardFocus.value ||
            e.target.matches?.(`:focus-visible`)) &&
            r.onOpen());
      }
      function D() {
        r.onClose();
      }
      function O() {
        r.disableClosingTrigger.value || r.onClose();
      }
      return (i, o) => (
        u(),
        b(
          y(R),
          { 'as-child': ``, reference: e.reference ?? y(c) },
          {
            default: g(() => [
              t(
                y(x),
                a(
                  {
                    ref: y(s),
                    'aria-describedby': y(r).open.value
                      ? y(r).contentId
                      : void 0,
                    'data-state': y(r).stateAttribute.value,
                    as: e.as,
                    'as-child': n.asChild,
                    'data-grace-area-trigger': ``
                  },
                  h(_.value)
                ),
                { default: g(() => [d(i.$slots, `default`)]), _: 3 },
                16,
                [`aria-describedby`, `data-state`, `as`, `as-child`]
              )
            ]),
            _: 3
          },
          8,
          [`reference`]
        )
      );
    }
  }),
  ce = l({
    __name: `Tooltip`,
    props: {
      defaultOpen: { type: Boolean },
      open: { type: Boolean },
      delayDuration: {},
      disableHoverableContent: { type: Boolean },
      disableClosingTrigger: { type: Boolean },
      disabled: { type: Boolean },
      ignoreNonKeyboardFocus: { type: Boolean }
    },
    emits: [`update:open`],
    setup(e, { emit: t }) {
      let r = E(e, t);
      return (e, t) => (
        u(),
        b(
          y(re),
          v(n(y(r))),
          { default: g(() => [d(e.$slots, `default`)]), _: 3 },
          16
        )
      );
    }
  }),
  le = l({
    inheritAttrs: !1,
    __name: `TooltipContent`,
    props: {
      forceMount: { type: Boolean },
      ariaLabel: {},
      asChild: { type: Boolean },
      as: {},
      side: {},
      sideOffset: { default: 4 },
      align: {},
      alignOffset: {},
      avoidCollisions: { type: Boolean },
      collisionBoundary: {},
      collisionPadding: {},
      arrowPadding: {},
      sticky: {},
      hideWhenDetached: { type: Boolean },
      positionStrategy: {},
      updatePositionStrategy: {},
      class: { type: [Boolean, null, String, Object, Array] }
    },
    emits: [`escapeKeyDown`, `pointerDownOutside`],
    setup(e, { emit: n }) {
      let r = e,
        i = n,
        o = f(() => {
          let { class: e, ...t } = r;
          return t;
        }),
        s = E(o, i);
      return (e, n) => (
        u(),
        b(y(oe), null, {
          default: g(() => [
            t(
              y(ae),
              a(
                { ...y(s), ...e.$attrs },
                {
                  class: y(S)(
                    `z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2`,
                    r.class
                  )
                }
              ),
              { default: g(() => [d(e.$slots, `default`)]), _: 3 },
              16,
              [`class`]
            )
          ]),
          _: 3
        })
      );
    }
  }),
  $ = l({
    __name: `TooltipProvider`,
    props: {
      delayDuration: {},
      skipDelayDuration: {},
      disableHoverableContent: { type: Boolean },
      disableClosingTrigger: { type: Boolean },
      disabled: { type: Boolean },
      ignoreNonKeyboardFocus: { type: Boolean },
      content: {}
    },
    setup(e) {
      let t = e;
      return (e, r) => (
        u(),
        b(
          y(Y),
          v(n(t)),
          { default: g(() => [d(e.$slots, `default`)]), _: 3 },
          16
        )
      );
    }
  }),
  ue = l({
    __name: `TooltipTrigger`,
    props: {
      reference: {},
      asChild: { type: Boolean },
      as: { type: [String, Object, Function] }
    },
    setup(e) {
      let t = e;
      return (e, r) => (
        u(),
        b(
          y(se),
          v(n(t)),
          { default: g(() => [d(e.$slots, `default`)]), _: 3 },
          16
        )
      );
    }
  });
export { B as a, ce as i, $ as n, le as r, ue as t };
