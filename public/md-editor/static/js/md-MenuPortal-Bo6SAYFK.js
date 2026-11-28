import {
  C as e,
  D as t,
  F as n,
  M as r,
  P as i,
  Q as a,
  R as o,
  T as s,
  V as c,
  W as l,
  _ as u,
  d,
  pt as f,
  tt as p,
  vt as m,
  wt as h,
  xt as g,
  y as _,
  z as v
} from './md-vendor_vue-CF0U36Rj.js';
import { n as y } from './md-utils-Buq_bOOn.js';
import {
  O as b,
  S as x,
  _ as S,
  a as C,
  b as w,
  c as T,
  f as E,
  g as ee,
  h as te,
  i as D,
  k as O,
  n as ne,
  p as re,
  r as k,
  t as A,
  u as ie,
  w as ae,
  y as j
} from './md-Teleport-pGZMMRTw.js';
import { S as M, g as N, y as P } from './md-vendor_vueuse-CwiAAC_a.js';
import { n as F, t as I } from './md-Collection-EKLtM0z5.js';
import {
  a as L,
  i as R,
  n as z,
  r as B,
  s as oe,
  t as V
} from './md-PopperContent-BELJQKdC.js';
import { t as se } from './md-RovingFocusGroup-Dqw1od93.js';
var H = [`INPUT`, `TEXTAREA`];
function U(e, t, n, r = {}) {
  if (!t || (r.enableIgnoredElement && H.includes(t.nodeName))) return null;
  let {
      arrowKeyOptions: i = `both`,
      attributeName: a = `[data-reka-collection-item]`,
      itemsArray: o = [],
      loop: s = !0,
      dir: c = `ltr`,
      preventScroll: l = !0,
      focus: u = !1
    } = r,
    [d, f, p, m, h, g] = [
      e.key === `ArrowRight`,
      e.key === `ArrowLeft`,
      e.key === `ArrowUp`,
      e.key === `ArrowDown`,
      e.key === `Home`,
      e.key === `End`
    ],
    _ = p || m,
    v = d || f;
  if (
    !h &&
    !g &&
    ((!_ && !v) || (i === `vertical` && v) || (i === `horizontal` && _))
  )
    return null;
  let y = n ? Array.from(n.querySelectorAll(a)) : o;
  if (!y.length) return null;
  l && e.preventDefault();
  let b = null;
  return (
    v || _
      ? (b = W(y, t, { goForward: _ ? m : c === `ltr` ? d : f, loop: s }))
      : h
        ? (b = y.at(0) || null)
        : g && (b = y.at(-1) || null),
    u && b?.focus(),
    b
  );
}
function W(e, t, n, r = e.includes(t) ? e.length : e.length + 1) {
  if (--r === 0) return null;
  let i = e.indexOf(t),
    a;
  if (
    ((a =
      i === -1
        ? n.goForward
          ? 0
          : e.length - 1
        : n.goForward
          ? i + 1
          : i - 1),
    !n.loop && (a < 0 || a >= e.length))
  )
    return null;
  let o = e[(a + e.length) % e.length];
  return o
    ? o.hasAttribute(`disabled`) && o.getAttribute(`disabled`) !== `false`
      ? W(e, o, n, r)
      : o
    : null;
}
var G = s({
  __name: `MenuAnchor`,
  props: {
    reference: { type: null, required: !1 },
    asChild: { type: Boolean, required: !1 },
    as: { type: null, required: !1 }
  },
  setup(e) {
    let n = e;
    return (e, r) => (
      c(),
      _(g(B), h(t(n)), { default: p(() => [l(e.$slots, `default`)]), _: 3 }, 16)
    );
  }
});
function K() {
  let e = f(!1);
  return (
    o(() => {
      N(
        `keydown`,
        () => {
          e.value = !0;
        },
        { capture: !0, passive: !0 }
      ),
        N(
          [`pointerdown`, `pointermove`],
          () => {
            e.value = !1;
          },
          { capture: !0, passive: !0 }
        );
    }),
    e
  );
}
var q = M(K),
  [J, Y] = O([`MenuRoot`, `MenuSub`], `MenuContext`),
  [X, ce] = O(`MenuRoot`),
  le = s({
    __name: `MenuRoot`,
    props: {
      open: { type: Boolean, required: !1, default: !1 },
      dir: { type: String, required: !1 },
      modal: { type: Boolean, required: !1, default: !0 }
    },
    emits: [`update:open`],
    setup(e, { emit: t }) {
      let n = e,
        r = t,
        { modal: i, dir: a } = m(n),
        o = F(a),
        s = P(n, `open`, r),
        u = f(),
        d = q();
      return (
        Y({
          open: s,
          onOpenChange: (e) => {
            s.value = e;
          },
          content: u,
          onContentChange: (e) => {
            u.value = e;
          }
        }),
        ce({
          onClose: () => {
            s.value = !1;
          },
          isUsingKeyboardRef: d,
          dir: o,
          modal: i
        }),
        (e, t) => (
          c(),
          _(g(R), null, { default: p(() => [l(e.$slots, `default`)]), _: 3 })
        )
      );
    }
  }),
  [Z, ue] = O(`MenuContent`),
  Q = s({
    __name: `MenuContentImpl`,
    props: r(
      {
        loop: { type: Boolean, required: !1 },
        disableOutsidePointerEvents: { type: Boolean, required: !1 },
        disableOutsideScroll: { type: Boolean, required: !1 },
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
        asChild: { type: Boolean, required: !1 },
        as: { type: null, required: !1 }
      },
      { ...V }
    ),
    emits: [
      `escapeKeyDown`,
      `pointerDownOutside`,
      `focusOutside`,
      `interactOutside`,
      `entryFocus`,
      `openAutoFocus`,
      `closeAutoFocus`,
      `dismiss`
    ],
    setup(t, { emit: n }) {
      let r = t,
        i = n,
        o = J(),
        s = X(),
        { trapFocus: u, disableOutsidePointerEvents: d, loop: h } = m(r);
      oe(), ae(d.value);
      let y = f(``),
        S = f(0),
        C = f(0),
        w = f(null),
        O = f(`right`),
        k = f(0),
        A = f(null),
        j = f(),
        { forwardRef: M, currentElement: N } = x(),
        { handleTypeaheadSearch: P } = L(),
        F = f();
      function I(e) {
        let t = U(e, F.value || b(), N.value, {
          loop: h.value,
          arrowKeyOptions: `vertical`,
          dir: s?.dir.value,
          focus: !1,
          attributeName: `[data-reka-collection-item]:not([data-disabled])`
        });
        t && ((F.value = t), t.scrollIntoView({ block: `nearest` }));
      }
      function R() {
        F.value && F.value.click();
      }
      let B = f(),
        V = f();
      a(F, (e) => {
        if (V.value && (e === void 0 || e !== V.value.trigger.value)) {
          if (e === void 0) return;
          V.value.onOpenChange(!1), (V.value = void 0);
        }
      }),
        a(N, (e) => {
          o.onContentChange(e);
        }),
        v(() => {
          window.clearTimeout(S.value);
        });
      function H(e) {
        return O.value === w.value?.side && re(e, w.value?.area);
      }
      async function W(e) {
        i(`openAutoFocus`, e),
          e.defaultPrevented ||
            (e.preventDefault(), N.value?.focus({ preventScroll: !0 }));
      }
      function G(e) {
        if (e.defaultPrevented) return;
        let t = e.target,
          n = t.closest(`[data-reka-menu-content]`) === e.currentTarget,
          r = [`input`, `textarea`].includes(t.tagName.toLowerCase()),
          i = e.ctrlKey || e.altKey || e.metaKey,
          a = e.key.length === 1,
          o = U(e, b(), N.value, {
            loop: h.value,
            arrowKeyOptions: `vertical`,
            dir: s?.dir.value,
            focus: !0,
            attributeName: `[data-reka-collection-item]:not([data-disabled])`
          });
        if (o) return o?.focus();
        if (e.code === `Space`) return;
        let c = j.value?.getItems() ?? [];
        if (
          (n &&
            (e.key === `Tab` && s.modal.value && e.preventDefault(),
            !i && a && !r && P(e.key, c)),
          e.target !== N.value || !ne.includes(e.key))
        )
          return;
        e.preventDefault();
        let l = [...c.map((e) => e.ref)];
        D.includes(e.key) && l.reverse(), T(l);
      }
      function K(e) {
        e?.currentTarget?.contains?.(e.target) ||
          (window.clearTimeout(S.value), (y.value = ``));
      }
      function q(e) {
        if (!E(e)) return;
        let t = e.target,
          n = k.value !== e.clientX;
        if (e?.currentTarget?.contains(t) && n) {
          let t = e.clientX > k.value ? `right` : `left`;
          (O.value = t), (k.value = e.clientX);
        }
      }
      function Y(e) {
        E(e) && B.value && B.value.focus();
      }
      return (
        ue({
          onItemEnter: (e) => !!H(e),
          onItemLeave: (e) =>
            H(e)
              ? !0
              : ([`INPUT`, `TEXTAREA`].includes(b()?.tagName || ``) ||
                  N.value?.focus(),
                (A.value = null),
                !1),
          onTriggerLeave: (e) => !!H(e),
          searchRef: y,
          highlightedElement: F,
          onKeydownNavigation: I,
          onKeydownEnter: R,
          filterElement: B,
          onFilterElementChange: (e) => {
            B.value = e;
          },
          activeSubmenuContext: V,
          pointerGraceTimerRef: C,
          onPointerGraceIntentChange: (e) => {
            w.value = e;
          }
        }),
        (n, r) => (
          c(),
          _(
            g(te),
            {
              'as-child': ``,
              trapped: g(u),
              onMountAutoFocus: W,
              onUnmountAutoFocus: (r[7] ||= (e) => i(`closeAutoFocus`, e))
            },
            {
              default: p(() => [
                e(
                  g(ee),
                  {
                    'as-child': ``,
                    'disable-outside-pointer-events': g(d),
                    onEscapeKeyDown: (r[2] ||= (e) => i(`escapeKeyDown`, e)),
                    onPointerDownOutside: (r[3] ||= (e) =>
                      i(`pointerDownOutside`, e)),
                    onFocusOutside: (r[4] ||= (e) => i(`focusOutside`, e)),
                    onInteractOutside: (r[5] ||= (e) =>
                      i(`interactOutside`, e)),
                    onDismiss: (r[6] ||= (e) => i(`dismiss`))
                  },
                  {
                    default: p(() => [
                      e(
                        g(se),
                        {
                          ref_key: `rovingFocusGroupRef`,
                          ref: j,
                          'current-tab-stop-id': A.value,
                          'onUpdate:currentTabStopId': (r[0] ||= (e) =>
                            (A.value = e)),
                          'as-child': ``,
                          orientation: `vertical`,
                          dir: g(s).dir.value,
                          loop: g(h),
                          onEntryFocus: (r[1] ||= (e) => {
                            i(`entryFocus`, e),
                              g(s).isUsingKeyboardRef.value ||
                                e.preventDefault();
                          })
                        },
                        {
                          default: p(() => [
                            e(
                              g(z),
                              {
                                ref: g(M),
                                role: `menu`,
                                as: t.as,
                                'as-child': t.asChild,
                                'aria-orientation': `vertical`,
                                'data-reka-menu-content': ``,
                                'data-state': g(ie)(g(o).open.value),
                                dir: g(s).dir.value,
                                side: t.side,
                                'side-offset': t.sideOffset,
                                align: t.align,
                                'align-offset': t.alignOffset,
                                'avoid-collisions': t.avoidCollisions,
                                'collision-boundary': t.collisionBoundary,
                                'collision-padding': t.collisionPadding,
                                'arrow-padding': t.arrowPadding,
                                'prioritize-position': t.prioritizePosition,
                                'position-strategy': t.positionStrategy,
                                'update-position-strategy':
                                  t.updatePositionStrategy,
                                sticky: t.sticky,
                                'hide-when-detached': t.hideWhenDetached,
                                reference: t.reference,
                                onKeydown: G,
                                onBlur: K,
                                onPointermove: q,
                                onPointerenter: Y
                              },
                              {
                                default: p(() => [l(n.$slots, `default`)]),
                                _: 3
                              },
                              8,
                              [
                                `as`,
                                `as-child`,
                                `data-state`,
                                `dir`,
                                `side`,
                                `side-offset`,
                                `align`,
                                `align-offset`,
                                `avoid-collisions`,
                                `collision-boundary`,
                                `collision-padding`,
                                `arrow-padding`,
                                `prioritize-position`,
                                `position-strategy`,
                                `update-position-strategy`,
                                `sticky`,
                                `hide-when-detached`,
                                `reference`
                              ]
                            )
                          ]),
                          _: 3
                        },
                        8,
                        [`current-tab-stop-id`, `dir`, `loop`]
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
  $ = s({
    inheritAttrs: !1,
    __name: `MenuItemImpl`,
    props: {
      disabled: { type: Boolean, required: !1 },
      textValue: { type: String, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 }
    },
    setup(t) {
      let r = t,
        a = Z(),
        { forwardRef: o, currentElement: s } = x(),
        { CollectionItem: d } = I(),
        m = f(!1),
        h = u(
          () =>
            m.value ||
            (s.value != null && a.highlightedElement.value === s.value)
        );
      async function v(e) {
        if (!e.defaultPrevented && E(e)) {
          if (r.disabled) a.onItemLeave(e);
          else if (!a.onItemEnter(e)) {
            let t = e.currentTarget;
            (a.highlightedElement.value = t),
              [`INPUT`, `TEXTAREA`].includes(b()?.tagName || ``) ||
                t.focus({ preventScroll: !0 });
          }
        }
      }
      async function S(e) {
        await n(),
          e.defaultPrevented ||
            (E(e) &&
              a.highlightedElement.value === s.value &&
              !a.onItemLeave(e) &&
              a.highlightedElement.value === s.value &&
              (a.highlightedElement.value = void 0));
      }
      return (r, s) => (
        c(),
        _(
          g(d),
          { value: { textValue: t.textValue } },
          {
            default: p(() => [
              e(
                g(y),
                i({ ref: g(o), role: `menuitem`, tabindex: `-1` }, r.$attrs, {
                  as: t.as,
                  'as-child': t.asChild,
                  'aria-disabled': t.disabled || void 0,
                  'data-disabled': t.disabled ? `` : void 0,
                  'data-highlighted': h.value ? `` : void 0,
                  onPointermove: v,
                  onPointerleave: S,
                  onFocus: (s[0] ||= async (e) => {
                    let r = e.currentTarget;
                    await n(),
                      e.defaultPrevented ||
                        t.disabled ||
                        ((m.value = !0), (g(a).highlightedElement.value = r));
                  }),
                  onBlur: (s[1] ||= async (e) => {
                    await n(), e.defaultPrevented || (m.value = !1);
                  })
                }),
                { default: p(() => [l(r.$slots, `default`)]), _: 3 },
                16,
                [
                  `as`,
                  `as-child`,
                  `aria-disabled`,
                  `data-disabled`,
                  `data-highlighted`
                ]
              )
            ]),
            _: 3
          },
          8,
          [`value`]
        )
      );
    }
  }),
  de = s({
    __name: `MenuItem`,
    props: {
      disabled: { type: Boolean, required: !1 },
      textValue: { type: String, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 }
    },
    emits: [`select`],
    setup(e, { emit: t }) {
      let r = e,
        a = t,
        { forwardRef: o, currentElement: s } = x(),
        u = X(),
        d = Z(),
        m = f(!1);
      async function h() {
        let e = s.value;
        if (!r.disabled && e) {
          let e = new CustomEvent(k, { bubbles: !0, cancelable: !0 });
          a(`select`, e),
            await n(),
            e.defaultPrevented ? (m.value = !1) : u.onClose();
        }
      }
      return (t, a) => (
        c(),
        _(
          $,
          i(r, {
            ref: g(o),
            onClick: h,
            onPointerdown: (a[0] ||= () => {
              m.value = !0;
            }),
            onPointerup: (a[1] ||= async (e) => {
              await n(),
                e.defaultPrevented || m.value || e.currentTarget?.click();
            }),
            onKeydown: (a[2] ||= async (t) => {
              let n = g(d).searchRef.value !== ``;
              e.disabled ||
                (n && t.key === ` `) ||
                (g(C).includes(t.key) &&
                  (t.currentTarget?.click(), t.preventDefault()));
            })
          }),
          { default: p(() => [l(t.$slots, `default`)]), _: 3 },
          16
        )
      );
    }
  }),
  fe = s({
    __name: `MenuRootContentModal`,
    props: {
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
      `entryFocus`,
      `openAutoFocus`,
      `closeAutoFocus`
    ],
    setup(e, { emit: t }) {
      let n = e,
        r = t,
        a = w(n, r),
        o = J(),
        { forwardRef: s, currentElement: u } = x();
      return (
        j(u),
        (e, t) => (
          c(),
          _(
            Q,
            i(g(a), {
              ref: g(s),
              'trap-focus': g(o).open.value,
              'disable-outside-pointer-events': g(o).open.value,
              'disable-outside-scroll': !0,
              onDismiss: (t[0] ||= (e) => g(o).onOpenChange(!1)),
              onFocusOutside: (t[1] ||= d(
                (e) => r(`focusOutside`, e),
                [`prevent`]
              ))
            }),
            { default: p(() => [l(e.$slots, `default`)]), _: 3 },
            16,
            [`trap-focus`, `disable-outside-pointer-events`]
          )
        )
      );
    }
  }),
  pe = s({
    __name: `MenuRootContentNonModal`,
    props: {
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
      `entryFocus`,
      `openAutoFocus`,
      `closeAutoFocus`
    ],
    setup(e, { emit: t }) {
      let n = w(e, t),
        r = J();
      return (e, t) => (
        c(),
        _(
          Q,
          i(g(n), {
            'trap-focus': !1,
            'disable-outside-pointer-events': !1,
            'disable-outside-scroll': !1,
            onDismiss: (t[0] ||= (e) => g(r).onOpenChange(!1))
          }),
          { default: p(() => [l(e.$slots, `default`)]), _: 3 },
          16
        )
      );
    }
  }),
  me = s({
    __name: `MenuContent`,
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
      `entryFocus`,
      `openAutoFocus`,
      `closeAutoFocus`
    ],
    setup(e, { emit: t }) {
      let n = w(e, t),
        r = J(),
        a = X();
      return (t, o) => (
        c(),
        _(
          g(S),
          { present: e.forceMount || g(r).open.value },
          {
            default: p(() => [
              g(a).modal.value
                ? (c(),
                  _(
                    fe,
                    h(i({ key: 0 }, { ...t.$attrs, ...g(n) })),
                    { default: p(() => [l(t.$slots, `default`)]), _: 3 },
                    16
                  ))
                : (c(),
                  _(
                    pe,
                    h(i({ key: 1 }, { ...t.$attrs, ...g(n) })),
                    { default: p(() => [l(t.$slots, `default`)]), _: 3 },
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
  he = s({
    __name: `MenuPortal`,
    props: {
      to: { type: null, required: !1 },
      disabled: { type: Boolean, required: !1 },
      defer: { type: Boolean, required: !1 },
      forceMount: { type: Boolean, required: !1 }
    },
    setup(e) {
      let n = e;
      return (e, r) => (
        c(),
        _(
          g(A),
          h(t(n)),
          { default: p(() => [l(e.$slots, `default`)]), _: 3 },
          16
        )
      );
    }
  });
export {
  Q as a,
  J as c,
  G as d,
  $ as i,
  X as l,
  me as n,
  Z as o,
  de as r,
  le as s,
  he as t,
  Y as u
};
