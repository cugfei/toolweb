import {
  $ as e,
  C as t,
  Ct as n,
  D as r,
  Et as i,
  F as a,
  J as o,
  K as s,
  L as c,
  P as l,
  Q as u,
  R as d,
  S as f,
  T as p,
  Tt as m,
  U as h,
  V as g,
  W as _,
  _ as v,
  b as y,
  d as b,
  m as x,
  p as S,
  pt as C,
  tt as w,
  v as T,
  vt as E,
  wt as D,
  x as O,
  xt as k,
  y as A,
  z as j
} from './md-vendor_vue-CF0U36Rj.js';
import { t as M } from './md-check--todnei8.js';
import { t as N } from './md-chevron-down-CAAAvK2w.js';
import { t as P } from './md-chevron-up-CHz6ElzU.js';
import { n as F, t as I } from './md-utils-Buq_bOOn.js';
import { n as L, t as R } from './md-FieldRoot-V3RJe1fB.js';
import { t as z } from './md-clamp-CgcnoKpi.js';
import {
  D as ee,
  O as B,
  S as V,
  _ as H,
  b as U,
  c as W,
  g as te,
  h as ne,
  k as G,
  t as re,
  v as K,
  w as ie,
  x as q,
  y as ae
} from './md-Teleport-pGZMMRTw.js';
import { t as oe } from './md-nullish-DHihWhf5.js';
import {
  E as se,
  h as ce,
  v as le,
  y as ue
} from './md-vendor_vueuse-CwiAAC_a.js';
import { n as de, t as J } from './md-Collection-EKLtM0z5.js';
import {
  a as fe,
  i as pe,
  n as me,
  o as he,
  r as ge,
  s as _e
} from './md-PopperContent-BELJQKdC.js';
import { n as ve, t as ye } from './md-VisuallyHidden-B-X5KPzk.js';
import { t as be } from './md-useNonce-CHd97JJO.js';
var xe = [` `, `Enter`, `ArrowUp`, `ArrowDown`],
  Se = [` `, `Enter`];
function Y(e, t, n) {
  return e === void 0
    ? !1
    : Array.isArray(e)
      ? e.some((e) => X(e, t, n))
      : X(e, t, n);
}
function X(e, t, n) {
  return e === void 0 || t === void 0
    ? !1
    : typeof e == `string`
      ? e === t
      : typeof n == `function`
        ? n(e, t)
        : typeof n == `string`
          ? e?.[n] === t?.[n]
          : L(e, t);
}
function Ce(e) {
  return e == null || e === `` || (Array.isArray(e) && e.length === 0);
}
var we = [`value`],
  [Z, Te] = G(`SelectRoot`),
  Ee = p({
    inheritAttrs: !1,
    __name: `SelectRoot`,
    props: {
      open: { type: Boolean, required: !1, default: void 0 },
      defaultOpen: { type: Boolean, required: !1 },
      defaultValue: { type: null, required: !1 },
      modelValue: { type: null, required: !1, default: void 0 },
      nullableValue: { type: String, required: !1, default: `` },
      by: { type: [String, Function], required: !1 },
      dir: { type: String, required: !1 },
      multiple: { type: Boolean, required: !1 },
      autocomplete: { type: String, required: !1 },
      disabled: { type: Boolean, required: !1 },
      name: { type: String, required: !1 },
      required: { type: Boolean, required: !1 }
    },
    emits: [`update:modelValue`, `update:open`],
    setup(e, { emit: t }) {
      let n = e,
        r = t,
        { multiple: i, dir: a } = E(n),
        o = R(null),
        s = v(() => n.name ?? o?.name.value),
        c = v(() => (o ? n.required || o.required.value : n.required)),
        d = v(() => !!(n.disabled || o?.disabled.value)),
        f = ue(n, `modelValue`, r, {
          defaultValue: n.defaultValue ?? (i.value ? [] : void 0),
          passive: n.modelValue === void 0,
          deep: !0
        }),
        p = ue(n, `open`, r, {
          defaultValue: n.defaultOpen,
          passive: n.open === void 0
        }),
        m = C(),
        b = C(),
        x = C({ x: 0, y: 0 }),
        T = v(() =>
          i.value && Array.isArray(f.value)
            ? f.value?.length === 0
            : oe(f.value)
        );
      u(f, () => {
        o?.reportControlState({ filled: !T.value });
      }),
        J({ isProvider: !0 });
      let D = de(a),
        j = ve(m),
        M = C(new Set()),
        N = v(() =>
          Array.from(M.value)
            .map((e) => e.value)
            .join(`;`)
        );
      function P(e) {
        let t;
        if (i.value) {
          let r = Array.isArray(f.value) ? [...f.value] : [],
            i = r.findIndex((t) => X(t, e, n.by));
          i === -1 ? r.push(e) : r.splice(i, 1), (t = [...r]);
        } else t = e;
        (f.value = t), o?.handleControlInput({ value: t });
      }
      function F(e) {
        return Array.from(M.value).find((t) => Y(e, t.value, n.by));
      }
      return (
        Te({
          triggerElement: m,
          onTriggerChange: (e) => {
            m.value = e;
          },
          valueElement: b,
          onValueElementChange: (e) => {
            b.value = e;
          },
          contentId: ``,
          modelValue: f,
          onValueChange: P,
          by: n.by,
          open: p,
          multiple: i,
          required: c,
          onOpenChange: (e) => {
            p.value = e;
          },
          dir: D,
          triggerPointerDownPosRef: x,
          disabled: d,
          isEmptyModelValue: T,
          optionsSet: M,
          onOptionAdd: (e) => {
            let t = F(e.value);
            t && M.value.delete(t), M.value.add(e);
          },
          onOptionRemove: (e) => {
            let t = F(e.value);
            t && M.value.delete(t);
          }
        }),
        (t, n) => (
          g(),
          A(k(pe), null, {
            default: w(() => [
              _(t.$slots, `default`, { modelValue: k(f), open: k(p) }),
              k(j) && s.value
                ? (g(),
                  A(
                    De,
                    {
                      key: N.value,
                      'aria-hidden': `true`,
                      tabindex: `-1`,
                      multiple: k(i),
                      required: c.value,
                      name: s.value,
                      autocomplete: e.autocomplete,
                      disabled: d.value,
                      value: k(f)
                    },
                    {
                      default: w(() => [
                        k(oe)(k(f))
                          ? (g(),
                            O(
                              `option`,
                              { key: 0, value: e.nullableValue },
                              null,
                              8,
                              we
                            ))
                          : y(`v-if`, !0),
                        (g(!0),
                        O(
                          S,
                          null,
                          h(
                            Array.from(M.value),
                            (e) => (
                              g(),
                              O(
                                `option`,
                                l({ key: e.value ?? `` }, { ref_for: !0 }, e),
                                null,
                                16
                              )
                            )
                          ),
                          128
                        ))
                      ]),
                      _: 1
                    },
                    8,
                    [
                      `multiple`,
                      `required`,
                      `name`,
                      `autocomplete`,
                      `disabled`,
                      `value`
                    ]
                  ))
                : y(`v-if`, !0)
            ]),
            _: 3
          })
        )
      );
    }
  }),
  De = p({
    __name: `BubbleSelect`,
    props: {
      autocomplete: { type: String, required: !1 },
      autofocus: { type: Boolean, required: !1 },
      disabled: { type: Boolean, required: !1 },
      form: { type: String, required: !1 },
      multiple: { type: Boolean, required: !1 },
      name: { type: String, required: !1 },
      required: { type: Boolean, required: !1 },
      size: { type: Number, required: !1 },
      value: { type: null, required: !1 }
    },
    setup(e) {
      let t = e,
        n = C(),
        r = Z();
      u(
        () => t.value,
        (e, t) => {
          let r = window.HTMLSelectElement.prototype,
            i = Object.getOwnPropertyDescriptor(r, `value`).set;
          if (e !== t && i && n.value) {
            let t = new Event(`change`, { bubbles: !0 });
            i.call(n.value, e), n.value.dispatchEvent(t);
          }
        }
      );
      function i(e) {
        r.onValueChange(e.target.value);
      }
      return (e, r) => (
        g(),
        A(
          k(ye),
          { 'as-child': `` },
          {
            default: w(() => [
              T(
                `select`,
                l({ ref_key: `selectElement`, ref: n }, t, { onInput: i }),
                [_(e.$slots, `default`)],
                16
              )
            ]),
            _: 3
          }
        )
      );
    }
  }),
  Oe = p({
    __name: `SelectPopperPosition`,
    props: {
      memoDependencies: { type: Array, required: !1 },
      side: { type: null, required: !1 },
      sideOffset: { type: Number, required: !1 },
      sideFlip: { type: Boolean, required: !1 },
      align: { type: null, required: !1, default: `start` },
      alignOffset: { type: Number, required: !1 },
      alignFlip: { type: Boolean, required: !1 },
      avoidCollisions: { type: Boolean, required: !1 },
      collisionBoundary: { type: null, required: !1 },
      collisionPadding: { type: [Number, Object], required: !1, default: 10 },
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
      as: { type: null, required: !1 }
    },
    setup(e) {
      let t = q(e);
      return (e, n) => (
        g(),
        A(
          k(me),
          l(k(t), {
            style: {
              boxSizing: `border-box`,
              '--reka-select-content-transform-origin': `var(--reka-popper-transform-origin)`,
              '--reka-select-content-available-width': `var(--reka-popper-available-width)`,
              '--reka-select-content-available-height': `var(--reka-popper-available-height)`,
              '--reka-select-trigger-width': `var(--reka-popper-anchor-width)`,
              '--reka-select-trigger-height': `var(--reka-popper-anchor-height)`
            }
          }),
          { default: w(() => [_(e.$slots, `default`)]), _: 3 },
          16
        )
      );
    }
  }),
  ke = {
    onViewportChange: () => {},
    itemTextRefCallback: () => {},
    itemRefCallback: () => {}
  },
  [Q, Ae] = G(`SelectContent`),
  je = p({
    __name: `SelectContentImpl`,
    props: {
      position: { type: String, required: !1, default: `item-aligned` },
      bodyLock: { type: Boolean, required: !1, default: !0 },
      loop: { type: Boolean, required: !1 },
      memoDependencies: { type: Array, required: !1 },
      side: { type: null, required: !1 },
      sideOffset: { type: Number, required: !1 },
      sideFlip: { type: Boolean, required: !1 },
      align: { type: null, required: !1, default: `start` },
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
      disableOutsidePointerEvents: { type: Boolean, required: !1, default: !0 }
    },
    emits: [`closeAutoFocus`, `escapeKeyDown`, `pointerDownOutside`],
    setup(n, { emit: r }) {
      let i = n,
        a = r,
        o = Z();
      _e(), ie(i.bodyLock);
      let { CollectionSlot: c, getItems: d } = J(),
        f = C();
      ae(f);
      let { search: p, handleTypeaheadSearch: m } = fe(),
        h = C(),
        y = C(),
        x = C(),
        S = C(!1),
        T = C(!1),
        E = C(!1);
      function D() {
        y.value && f.value && W([y.value, f.value]);
      }
      u(S, () => {
        D();
      });
      let { onOpenChange: O, triggerPointerDownPosRef: j } = o;
      e((e) => {
        if (!f.value) return;
        let t = { x: 0, y: 0 },
          n = (e) => {
            t = {
              x: Math.abs(Math.round(e.pageX) - (j.value?.x ?? 0)),
              y: Math.abs(Math.round(e.pageY) - (j.value?.y ?? 0))
            };
          },
          r = (e) => {
            e.pointerType !== `touch` &&
              (t.x <= 10 && t.y <= 10
                ? e.preventDefault()
                : f.value?.contains(e.target) || O(!1),
              document.removeEventListener(`pointermove`, n),
              (j.value = null));
          };
        j.value !== null &&
          (document.addEventListener(`pointermove`, n),
          document.addEventListener(`pointerup`, r, { capture: !0, once: !0 })),
          e(() => {
            document.removeEventListener(`pointermove`, n),
              document.removeEventListener(`pointerup`, r, { capture: !0 });
          });
      });
      function M(e) {
        let t = e.ctrlKey || e.altKey || e.metaKey;
        if ((e.key === `Tab` && e.preventDefault(), e.code === `Space`)) {
          if (p.value === ``) return;
          e.preventDefault();
        }
        if (
          (!t && e.key.length === 1 && m(e.key, d()),
          [`ArrowUp`, `ArrowDown`, `Home`, `End`].includes(e.key))
        ) {
          let t = [...d().map((e) => e.ref)];
          if (
            ([`ArrowUp`, `End`].includes(e.key) && (t = t.slice().reverse()),
            [`ArrowUp`, `ArrowDown`].includes(e.key))
          ) {
            let n = e.target,
              r = t.indexOf(n);
            t = i.loop ? he(t, r + 1) : t.slice(r + 1);
          }
          setTimeout(() => W(t)), e.preventDefault();
        }
      }
      let N = se(i, `loop`),
        P = v(() => (i.position === `popper` ? N : {})),
        F = q(P.value);
      return (
        Ae({
          content: f,
          viewport: h,
          onViewportChange: (e) => {
            h.value = e;
          },
          itemRefCallback: (e, t, n) => {
            let r = !T.value && !n,
              i = Y(o.modelValue.value, t, o.by);
            if (o.multiple.value) {
              if (E.value) return;
              (i || r) && ((y.value = e), i && (E.value = !0));
            } else (i || r) && (y.value = e);
            r && (T.value = !0);
          },
          selectedItem: y,
          selectedItemText: x,
          onItemLeave: () => {
            f.value?.focus();
          },
          itemTextRefCallback: (e, t, n) => {
            let r = !T.value && !n;
            (Y(o.modelValue.value, t, o.by) || r) && (x.value = e);
          },
          focusSelectedItem: D,
          position: i.position,
          isPositioned: S,
          searchRef: p
        }),
        (e, r) => (
          g(),
          A(k(c), null, {
            default: w(() => [
              t(
                k(ne),
                {
                  'as-child': ``,
                  onMountAutoFocus: (r[6] ||= b(() => {}, [`prevent`])),
                  onUnmountAutoFocus: (r[7] ||= (e) => {
                    a(`closeAutoFocus`, e),
                      e.defaultPrevented ||
                        (k(o).triggerElement.value?.focus({
                          preventScroll: !0
                        }),
                        e.preventDefault());
                  })
                },
                {
                  default: w(() => [
                    t(
                      k(te),
                      {
                        'as-child': ``,
                        'disable-outside-pointer-events':
                          n.disableOutsidePointerEvents,
                        onFocusOutside: (r[2] ||= b(() => {}, [`prevent`])),
                        onDismiss: (r[3] ||= (e) => k(o).onOpenChange(!1)),
                        onEscapeKeyDown: (r[4] ||= (e) =>
                          a(`escapeKeyDown`, e)),
                        onPointerDownOutside: (r[5] ||= (e) =>
                          a(`pointerDownOutside`, e))
                      },
                      {
                        default: w(() => [
                          (g(),
                          A(
                            s(n.position === `popper` ? Oe : Ne),
                            l(
                              { ...e.$attrs, ...k(F) },
                              {
                                id: k(o).contentId,
                                ref: (e) => {
                                  if (!e) return;
                                  let t = k(ce)(e);
                                  t?.hasAttribute(
                                    `data-reka-popper-content-wrapper`
                                  )
                                    ? (f.value = t.firstElementChild)
                                    : (f.value = t);
                                },
                                role: `listbox`,
                                'data-state': k(o).open.value
                                  ? `open`
                                  : `closed`,
                                dir: k(o).dir.value,
                                style: {
                                  display: `flex`,
                                  flexDirection: `column`,
                                  outline: `none`
                                },
                                onContextmenu: (r[0] ||= b(() => {}, [
                                  `prevent`
                                ])),
                                onPlaced: (r[1] ||= (e) => (S.value = !0)),
                                onKeydown: M
                              }
                            ),
                            {
                              default: w(() => [_(e.$slots, `default`)]),
                              _: 3
                            },
                            16,
                            [`id`, `data-state`, `dir`, `onKeydown`]
                          ))
                        ]),
                        _: 3
                      },
                      8,
                      [`disable-outside-pointer-events`]
                    )
                  ]),
                  _: 3
                }
              )
            ]),
            _: 3
          })
        )
      );
    }
  }),
  [$, Me] = G(`SelectItemAlignedPosition`),
  Ne = p({
    inheritAttrs: !1,
    __name: `SelectItemAlignedPosition`,
    props: {
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 }
    },
    emits: [`placed`],
    setup(e, { emit: n }) {
      let r = e,
        i = n,
        { getItems: o } = J(),
        s = Z(),
        c = Q(),
        u = C(!1),
        f = C(!0),
        p = C(),
        { forwardRef: h, currentElement: v } = V(),
        {
          viewport: y,
          selectedItem: b,
          selectedItemText: x,
          focusSelectedItem: S
        } = c;
      function T() {
        if (
          s.triggerElement.value &&
          s.valueElement.value &&
          p.value &&
          v.value &&
          y?.value &&
          b?.value &&
          x?.value
        ) {
          let e = s.triggerElement.value.getBoundingClientRect(),
            t = v.value.getBoundingClientRect(),
            n = s.valueElement.value.getBoundingClientRect(),
            r = x.value.getBoundingClientRect();
          if (s.dir.value !== `rtl`) {
            let i = r.left - t.left,
              a = n.left - i,
              o = e.left - a,
              s = e.width + o,
              c = Math.max(s, t.width),
              l = window.innerWidth - 10,
              u = z(a, 10, Math.max(10, l - c));
            (p.value.style.minWidth = `${s}px`),
              (p.value.style.left = `${u}px`);
          } else {
            let i = t.right - r.right,
              a = window.innerWidth - n.right - i,
              o = window.innerWidth - e.right - a,
              s = e.width + o,
              c = Math.max(s, t.width),
              l = window.innerWidth - 10,
              u = z(a, 10, Math.max(10, l - c));
            (p.value.style.minWidth = `${s}px`),
              (p.value.style.right = `${u}px`);
          }
          let a = o().map((e) => e.ref),
            c = window.innerHeight - 20,
            l = y.value.scrollHeight,
            d = window.getComputedStyle(v.value),
            f = Number.parseInt(d.borderTopWidth, 10),
            m = Number.parseInt(d.paddingTop, 10),
            h = Number.parseInt(d.borderBottomWidth, 10),
            g = Number.parseInt(d.paddingBottom, 10),
            _ = f + m + l + g + h,
            S = Math.min(b.value.offsetHeight * 5, _),
            C = window.getComputedStyle(y.value),
            w = Number.parseInt(C.paddingTop, 10),
            T = Number.parseInt(C.paddingBottom, 10),
            E = e.top + e.height / 2 - 10,
            D = c - E,
            O = b.value.offsetHeight / 2,
            k = b.value.offsetTop + O,
            A = f + m + k,
            j = _ - A;
          if (A <= E) {
            let e = b.value === a.at(-1);
            p.value.style.bottom = `0px`;
            let t =
                v.value.clientHeight - y.value.offsetTop - y.value.offsetHeight,
              n = A + Math.max(D, O + (e ? T : 0) + t + h);
            p.value.style.height = `${n}px`;
          } else {
            let e = b.value === a[0];
            p.value.style.top = `0px`;
            let t = Math.max(E, f + y.value.offsetTop + (e ? w : 0) + O) + j;
            (p.value.style.height = `${t}px`),
              (y.value.scrollTop = A - E + y.value.offsetTop);
          }
          (p.value.style.margin = `10px 0`),
            (p.value.style.minHeight = `${S}px`),
            (p.value.style.maxHeight = `${c}px`),
            i(`placed`),
            requestAnimationFrame(() => (u.value = !0));
        }
      }
      let E = C(``);
      d(async () => {
        await a(),
          T(),
          v.value && (E.value = window.getComputedStyle(v.value).zIndex);
      });
      function D(e) {
        e && f.value === !0 && (T(), S?.(), (f.value = !1));
      }
      return (
        le(s.triggerElement, () => {
          T();
        }),
        Me({
          contentWrapper: p,
          shouldExpandOnScrollRef: u,
          onScrollButtonChange: D
        }),
        (e, n) => (
          g(),
          O(
            `div`,
            {
              ref_key: `contentWrapperElement`,
              ref: p,
              style: m({
                display: `flex`,
                flexDirection: `column`,
                position: `fixed`,
                zIndex: E.value
              })
            },
            [
              t(
                k(F),
                l(
                  {
                    ref: k(h),
                    style: { boxSizing: `border-box`, maxHeight: `100%` }
                  },
                  { ...e.$attrs, ...r }
                ),
                { default: w(() => [_(e.$slots, `default`)]), _: 3 },
                16
              )
            ],
            4
          )
        )
      );
    }
  }),
  Pe = p({
    inheritAttrs: !1,
    __name: `SelectProvider`,
    props: { context: { type: Object, required: !0 } },
    setup(e) {
      return Te(e.context), Ae(ke), (e, t) => _(e.$slots, `default`);
    }
  }),
  Fe = { key: 1 },
  Ie = p({
    inheritAttrs: !1,
    __name: `SelectContent`,
    props: {
      forceMount: { type: Boolean, required: !1 },
      position: { type: String, required: !1 },
      bodyLock: { type: Boolean, required: !1 },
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
      dir: { type: String, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 },
      disableOutsidePointerEvents: { type: Boolean, required: !1 }
    },
    emits: [`closeAutoFocus`, `escapeKeyDown`, `pointerDownOutside`],
    setup(e, { emit: n }) {
      let i = e,
        a = U(i, n),
        o = Z(),
        s = C();
      d(() => {
        s.value = new DocumentFragment();
      });
      let c = C(),
        l = v(() => i.forceMount || o.open.value),
        f = C(l.value),
        p;
      function m() {
        p &&= (clearTimeout(p), void 0);
      }
      return (
        u(l, (e, t, n) => {
          m(),
            (p = setTimeout(() => {
              (f.value = l.value), (p = void 0);
            })),
            n(m);
        }),
        j(m),
        (e, n) =>
          l.value || f.value || c.value?.present
            ? (g(),
              A(
                k(H),
                { key: 0, ref_key: `presenceRef`, ref: c, present: l.value },
                {
                  default: w(() => [
                    t(
                      je,
                      D(r({ ...k(a), ...e.$attrs })),
                      { default: w(() => [_(e.$slots, `default`)]), _: 3 },
                      16
                    )
                  ]),
                  _: 3
                },
                8,
                [`present`]
              ))
            : s.value
              ? (g(),
                O(`div`, Fe, [
                  (g(),
                  A(
                    x,
                    { to: s.value },
                    [
                      t(
                        Pe,
                        { context: k(o) },
                        { default: w(() => [_(e.$slots, `default`)]), _: 3 },
                        8,
                        [`context`]
                      )
                    ],
                    8,
                    [`to`]
                  ))
                ]))
              : y(`v-if`, !0)
      );
    }
  }),
  Le = p({
    __name: `SelectIcon`,
    props: {
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1, default: `span` }
    },
    setup(e) {
      return (t, n) => (
        g(),
        A(
          k(F),
          { 'aria-hidden': `true`, as: e.as, 'as-child': e.asChild },
          {
            default: w(() => [
              _(t.$slots, `default`, {}, () => [(n[0] ||= f(`▼`, -1))])
            ]),
            _: 3
          },
          8,
          [`as`, `as-child`]
        )
      );
    }
  }),
  [Re, ze] = G(`SelectItem`),
  Be = p({
    __name: `SelectItem`,
    props: {
      value: { type: null, required: !0 },
      disabled: { type: Boolean, required: !1 },
      textValue: { type: String, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 }
    },
    emits: [`select`],
    setup(e, { emit: n }) {
      let r = e,
        i = n,
        { disabled: o } = E(r),
        s = Z(),
        c = Q(),
        { forwardRef: l, currentElement: u } = V(),
        { CollectionItem: f } = J(),
        p = v(() => Y(s.modelValue?.value, r.value, s.by)),
        m = C(!1),
        h = C(r.textValue ?? ``),
        y = K(void 0, `reka-select-item-text`);
      async function x(e) {
        if (e.defaultPrevented) return;
        let t = { originalEvent: e, value: r.value };
        ee(`select.select`, S, t);
      }
      async function S(e) {
        await a(),
          i(`select`, e),
          e.defaultPrevented ||
            o.value ||
            (s.onValueChange(r.value), s.multiple.value || s.onOpenChange(!1));
      }
      async function T(e) {
        await a(),
          e.defaultPrevented ||
            (o.value
              ? c.onItemLeave?.()
              : e.currentTarget?.focus({ preventScroll: !0 }));
      }
      async function D(e) {
        await a(),
          e.defaultPrevented || (e.currentTarget === B() && c.onItemLeave?.());
      }
      async function O(e) {
        await a(),
          e.defaultPrevented ||
            ((c.searchRef?.value === `` || e.key !== ` `) &&
              (Se.includes(e.key) && x(e),
              e.key === ` ` && e.preventDefault()));
      }
      if (r.value === ``)
        throw Error(
          `A <SelectItem /> must have a value prop that is not an empty string. This is because the Select value can be set to an empty string to clear the selection and show the placeholder.`
        );
      return (
        d(() => {
          u.value && c.itemRefCallback(u.value, r.value, r.disabled);
        }),
        ze({
          value: r.value,
          disabled: o,
          textId: y,
          isSelected: p,
          onItemTextChange: (e) => {
            h.value = ((h.value || e?.textContent) ?? ``).trim();
          }
        }),
        (n, r) => (
          g(),
          A(
            k(f),
            { value: { textValue: h.value } },
            {
              default: w(() => [
                t(
                  k(F),
                  {
                    ref: k(l),
                    role: `option`,
                    'aria-labelledby': k(y),
                    'data-highlighted': m.value ? `` : void 0,
                    'aria-selected': p.value,
                    'data-state': p.value ? `checked` : `unchecked`,
                    'aria-disabled': k(o) || void 0,
                    'data-disabled': k(o) ? `` : void 0,
                    tabindex: k(o) ? void 0 : -1,
                    as: e.as,
                    'as-child': e.asChild,
                    onFocus: (r[0] ||= (e) => (m.value = !0)),
                    onBlur: (r[1] ||= (e) => (m.value = !1)),
                    onPointerup: x,
                    onPointerdown: (r[2] ||= (e) => {
                      e.currentTarget.focus({ preventScroll: !0 });
                    }),
                    onTouchend: (r[3] ||= b(() => {}, [`prevent`, `stop`])),
                    onPointermove: T,
                    onPointerleave: D,
                    onKeydown: O
                  },
                  {
                    default: w(() => [
                      _(n.$slots, `default`, { selected: p.value })
                    ]),
                    _: 3
                  },
                  8,
                  [
                    `aria-labelledby`,
                    `data-highlighted`,
                    `aria-selected`,
                    `data-state`,
                    `aria-disabled`,
                    `data-disabled`,
                    `tabindex`,
                    `as`,
                    `as-child`
                  ]
                )
              ]),
              _: 3
            },
            8,
            [`value`]
          )
        )
      );
    }
  }),
  Ve = p({
    __name: `SelectItemIndicator`,
    props: {
      forceMount: { type: Boolean, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1, default: `span` }
    },
    setup(e) {
      let { forwardRef: n } = V(),
        r = Re();
      return (i, a) => (
        g(),
        A(
          k(H),
          { present: e.forceMount || k(r).isSelected.value },
          {
            default: w(() => [
              t(
                k(F),
                {
                  ref: k(n),
                  'aria-hidden': `true`,
                  'data-state': k(r).isSelected.value ? `checked` : `unchecked`,
                  as: e.as,
                  'as-child': e.asChild
                },
                { default: w(() => [_(i.$slots, `default`)]), _: 3 },
                8,
                [`data-state`, `as`, `as-child`]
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
  He = p({
    inheritAttrs: !1,
    __name: `SelectItemText`,
    props: {
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1, default: `span` }
    },
    setup(e) {
      let t = e,
        n = Z(),
        r = Q(),
        i = Re(),
        { forwardRef: a, currentElement: o } = V(),
        s = v(() => ({
          value: i.value,
          disabled: i.disabled.value,
          textContent: o.value?.textContent ?? i.value?.toString() ?? ``
        }));
      return (
        d(() => {
          o.value &&
            (i.onItemTextChange(o.value),
            r.itemTextRefCallback(o.value, i.value, i.disabled.value),
            n.onOptionAdd(s.value));
        }),
        j(() => {
          n.onOptionRemove(s.value);
        }),
        (e, n) => (
          g(),
          A(
            k(F),
            l({ id: k(i).textId, ref: k(a) }, { ...t, ...e.$attrs }),
            { default: w(() => [_(e.$slots, `default`)]), _: 3 },
            16,
            [`id`]
          )
        )
      );
    }
  }),
  Ue = p({
    __name: `SelectPortal`,
    props: {
      to: { type: null, required: !1 },
      disabled: { type: Boolean, required: !1 },
      defer: { type: Boolean, required: !1 },
      forceMount: { type: Boolean, required: !1 }
    },
    setup(e) {
      let t = e;
      return (e, n) => (
        g(),
        A(
          k(re),
          D(r(t)),
          { default: w(() => [_(e.$slots, `default`)]), _: 3 },
          16
        )
      );
    }
  }),
  We = p({
    __name: `SelectScrollButtonImpl`,
    emits: [`autoScroll`],
    setup(t, { emit: n }) {
      let r = n,
        { getItems: i } = J(),
        a = Q(),
        o = C(null);
      function s() {
        o.value !== null && (window.clearInterval(o.value), (o.value = null));
      }
      e(() => {
        i()
          .map((e) => e.ref)
          .find((e) => e === B())
          ?.scrollIntoView({ block: `nearest` });
      });
      function u() {
        o.value === null &&
          (o.value = window.setInterval(() => {
            r(`autoScroll`);
          }, 50));
      }
      function d() {
        a.onItemLeave?.(),
          o.value === null &&
            (o.value = window.setInterval(() => {
              r(`autoScroll`);
            }, 50));
      }
      return (
        c(() => s()),
        (e, t) => (
          g(),
          A(
            k(F),
            l(
              { 'aria-hidden': `true`, style: { flexShrink: 0 } },
              e.$parent?.$props,
              {
                onPointerdown: u,
                onPointermove: d,
                onPointerleave: (t[0] ||= () => {
                  s();
                })
              }
            ),
            { default: w(() => [_(e.$slots, `default`)]), _: 3 },
            16
          )
        )
      );
    }
  }),
  Ge = p({
    __name: `SelectScrollDownButton`,
    props: {
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 }
    },
    setup(t) {
      let n = Q(),
        r = n.position === `item-aligned` ? $() : void 0,
        { forwardRef: i, currentElement: a } = V(),
        o = C(!1);
      return (
        e((e) => {
          if (n.viewport?.value && n.isPositioned?.value) {
            let t = n.viewport.value;
            function r() {
              let e = t.scrollHeight - t.clientHeight;
              o.value = Math.ceil(t.scrollTop) < e;
            }
            r(),
              t.addEventListener(`scroll`, r),
              e(() => t.removeEventListener(`scroll`, r));
          }
        }),
        u(a, () => {
          a.value && r?.onScrollButtonChange(a.value);
        }),
        (e, t) =>
          o.value
            ? (g(),
              A(
                We,
                {
                  key: 0,
                  ref: k(i),
                  onAutoScroll: (t[0] ||= () => {
                    let { viewport: e, selectedItem: t } = k(n);
                    e?.value &&
                      t?.value &&
                      (e.value.scrollTop =
                        e.value.scrollTop + t.value.offsetHeight);
                  })
                },
                { default: w(() => [_(e.$slots, `default`)]), _: 3 },
                512
              ))
            : y(`v-if`, !0)
      );
    }
  }),
  Ke = p({
    __name: `SelectScrollUpButton`,
    props: {
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 }
    },
    setup(t) {
      let n = Q(),
        r = n.position === `item-aligned` ? $() : void 0,
        { forwardRef: i, currentElement: a } = V(),
        o = C(!1);
      return (
        e((e) => {
          if (n.viewport?.value && n.isPositioned?.value) {
            let t = n.viewport.value;
            function r() {
              o.value = t.scrollTop > 0;
            }
            r(),
              t.addEventListener(`scroll`, r),
              e(() => t.removeEventListener(`scroll`, r));
          }
        }),
        u(a, () => {
          a.value && r?.onScrollButtonChange(a.value);
        }),
        (e, t) =>
          o.value
            ? (g(),
              A(
                We,
                {
                  key: 0,
                  ref: k(i),
                  onAutoScroll: (t[0] ||= () => {
                    let { viewport: e, selectedItem: t } = k(n);
                    e?.value &&
                      t?.value &&
                      (e.value.scrollTop =
                        e.value.scrollTop - t.value.offsetHeight);
                  })
                },
                { default: w(() => [_(e.$slots, `default`)]), _: 3 },
                512
              ))
            : y(`v-if`, !0)
      );
    }
  }),
  qe = p({
    __name: `SelectTrigger`,
    props: {
      disabled: { type: Boolean, required: !1 },
      reference: { type: null, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1, default: `button` }
    },
    setup(e) {
      let n = e,
        r = Z(),
        { forwardRef: i, currentElement: a } = V(),
        s = v(() => r.disabled?.value || n.disabled);
      (r.contentId ||= K(void 0, `reka-select-content`)),
        d(() => {
          r.onTriggerChange(a.value);
        });
      let u = R(null),
        f = o();
      function p() {
        return f.id ?? u?.fieldId.value;
      }
      function m() {
        let e = (e, t) => [e, t].filter(Boolean).join(` `) || void 0;
        return {
          ...u?.dataAttributes.value,
          id: p(),
          'aria-labelledby': e(f[`aria-labelledby`], u?.labelId.value),
          'aria-describedby': e(f[`aria-describedby`], u?.describedBy.value),
          'aria-invalid': f[`aria-invalid`] ?? (u?.invalid.value || void 0)
        };
      }
      function h() {
        u?.handleControlFocus();
      }
      function y() {
        u?.handleControlBlur();
      }
      let b;
      d(() => {
        b = u?.registerControl({
          id: p,
          element: () => a.value,
          getValue: () => r.modelValue.value,
          required: () => !!r.required?.value
        });
      }),
        c(() => b?.());
      let { getItems: x } = J(),
        { search: S, handleTypeaheadSearch: C, resetTypeahead: T } = fe();
      function E() {
        s.value || (r.onOpenChange(!0), T());
      }
      function D(e) {
        E(),
          (r.triggerPointerDownPosRef.value = {
            x: Math.round(e.pageX),
            y: Math.round(e.pageY)
          });
      }
      function O(e) {
        return e.button === 0 && e.ctrlKey === !1;
      }
      let j = !1;
      function M(e) {
        if (e.defaultPrevented) return;
        if (e.pointerType === `touch`) return e.preventDefault();
        let t = e.target;
        t.hasPointerCapture(e.pointerId) &&
          t.releasePointerCapture(e.pointerId),
          O(e) && (D(e), (j = !0));
      }
      function N(e) {
        e.defaultPrevented || (O(e) && e.preventDefault());
      }
      function P(e) {
        e.defaultPrevented || j || e.currentTarget?.focus(), (j = !1);
      }
      function I(e) {
        e.defaultPrevented ||
          (e.preventDefault(), e.pointerType === `touch` && D(e));
      }
      function L(e) {
        if (e.defaultPrevented) return;
        let t = S.value !== ``;
        !(e.ctrlKey || e.altKey || e.metaKey) &&
          e.key.length === 1 &&
          C(e.key, x()),
          (t && e.key === ` `) ||
            (xe.includes(e.key) && (E(), e.preventDefault()));
      }
      return (n, a) => (
        g(),
        A(
          k(ge),
          { 'as-child': ``, reference: e.reference },
          {
            default: w(() => [
              t(
                k(F),
                l(m(), {
                  ref: k(i),
                  role: `combobox`,
                  type: e.as === `button` ? `button` : void 0,
                  'aria-controls': k(r).open.value ? k(r).contentId : void 0,
                  'aria-expanded': k(r).open.value || !1,
                  'aria-required': k(r).required?.value,
                  'aria-autocomplete': `none`,
                  disabled: s.value,
                  dir: k(r)?.dir.value,
                  'data-state': k(r)?.open.value ? `open` : `closed`,
                  'data-disabled': s.value ? `` : void 0,
                  'data-placeholder': k(Ce)(k(r).modelValue?.value)
                    ? ``
                    : void 0,
                  'as-child': e.asChild,
                  as: e.as,
                  onClick: P,
                  onPointerdown: M,
                  onMousedown: N,
                  onFocus: h,
                  onBlur: y,
                  onPointerup: I,
                  onKeydown: L
                }),
                { default: w(() => [_(n.$slots, `default`)]), _: 3 },
                16,
                [
                  `type`,
                  `aria-controls`,
                  `aria-expanded`,
                  `aria-required`,
                  `disabled`,
                  `dir`,
                  `data-state`,
                  `data-disabled`,
                  `data-placeholder`,
                  `as-child`,
                  `as`
                ]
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
  Je = p({
    __name: `SelectValue`,
    props: {
      placeholder: { type: String, required: !1, default: `` },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1, default: `span` }
    },
    setup(e) {
      let t = e,
        { forwardRef: n, currentElement: r } = V(),
        a = Z();
      d(() => {
        a.valueElement = r;
      });
      let o = v(() => {
          let e = [],
            t = Array.from(a.optionsSet.value),
            n = (e) => t.find((t) => Y(e, t.value, a.by));
          return (
            (e = Array.isArray(a.modelValue.value)
              ? a.modelValue.value.map((e) => n(e)?.textContent ?? ``)
              : [n(a.modelValue.value)?.textContent ?? ``]),
            e.filter(Boolean)
          );
        }),
        s = v(() => (o.value.length ? o.value.join(`, `) : t.placeholder));
      return (r, c) => (
        g(),
        A(
          k(F),
          {
            ref: k(n),
            as: e.as,
            'as-child': e.asChild,
            style: { pointerEvents: `none` },
            'data-placeholder': o.value.length ? void 0 : t.placeholder
          },
          {
            default: w(() => [
              _(
                r.$slots,
                `default`,
                { selectedLabel: o.value, modelValue: k(a).modelValue.value },
                () => [f(i(s.value), 1)]
              )
            ]),
            _: 3
          },
          8,
          [`as`, `as-child`, `data-placeholder`]
        )
      );
    }
  }),
  Ye = p({
    __name: `SelectViewport`,
    props: {
      nonce: { type: String, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 }
    },
    setup(e) {
      let n = e,
        { nonce: r } = E(n),
        i = be(r),
        a = Q(),
        o = a.position === `item-aligned` ? $() : void 0,
        { forwardRef: s, currentElement: c } = V();
      d(() => {
        a?.onViewportChange(c.value);
      });
      let u = C(0);
      function p(e) {
        let t = e.currentTarget,
          { shouldExpandOnScrollRef: n, contentWrapper: r } = o ?? {};
        if (n?.value && r?.value) {
          let e = Math.abs(u.value - t.scrollTop);
          if (e > 0) {
            let n = window.innerHeight - 20,
              i = Number.parseFloat(r.value.style.minHeight),
              a = Number.parseFloat(r.value.style.height),
              o = Math.max(i, a);
            if (o < n) {
              let i = o + e,
                a = Math.min(n, i),
                s = i - a;
              (r.value.style.height = `${a}px`),
                r.value.style.bottom === `0px` &&
                  ((t.scrollTop = s > 0 ? s : 0),
                  (r.value.style.justifyContent = `flex-end`));
            }
          }
        }
        u.value = t.scrollTop;
      }
      return (e, r) => (
        g(),
        O(
          S,
          null,
          [
            t(
              k(F),
              l(
                {
                  ref: k(s),
                  'data-reka-select-viewport': ``,
                  role: `presentation`
                },
                { ...e.$attrs, ...n },
                {
                  style: {
                    position: `relative`,
                    flex: 1,
                    overflow: `hidden auto`
                  },
                  onScroll: p
                }
              ),
              { default: w(() => [_(e.$slots, `default`)]), _: 3 },
              16
            ),
            t(
              k(F),
              { as: `style`, nonce: k(i) },
              {
                default: w(() => [
                  ...(r[0] ||= [
                    f(
                      ` /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-select-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-select-viewport]::-webkit-scrollbar { display: none; } `,
                      -1
                    )
                  ])
                ]),
                _: 1
              },
              8,
              [`nonce`]
            )
          ],
          64
        )
      );
    }
  }),
  Xe = p({
    __name: `Select`,
    props: {
      open: { type: Boolean },
      defaultOpen: { type: Boolean },
      defaultValue: {},
      modelValue: {},
      nullableValue: {},
      by: { type: [String, Function] },
      dir: {},
      multiple: { type: Boolean },
      autocomplete: {},
      disabled: { type: Boolean },
      name: {},
      required: { type: Boolean }
    },
    emits: [`update:modelValue`, `update:open`],
    setup(e, { emit: t }) {
      let n = U(e, t);
      return (e, t) => (
        g(),
        A(
          k(Ee),
          D(r(k(n))),
          { default: w(() => [_(e.$slots, `default`)]), _: 3 },
          16
        )
      );
    }
  }),
  Ze = {
    class: `absolute left-2 h-3.5 w-3.5 flex items-center justify-center`
  },
  Qe = p({
    __name: `SelectItem`,
    props: {
      value: {},
      disabled: { type: Boolean },
      textValue: {},
      asChild: { type: Boolean },
      as: { type: [String, Object, Function] },
      class: { type: [Boolean, null, String, Object, Array] }
    },
    setup(e) {
      let n = e,
        r = v(() => {
          let { class: e, ...t } = n;
          return t;
        }),
        i = q(r);
      return (e, r) => (
        g(),
        A(
          k(Be),
          l(k(i), {
            class: k(I)(
              `relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-hidden focus:bg-accent focus:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50`,
              n.class
            )
          }),
          {
            default: w(() => [
              T(`span`, Ze, [
                t(k(Ve), null, {
                  default: w(() => [t(k(M), { class: `h-4 w-4` })]),
                  _: 1
                })
              ]),
              t(k(He), null, {
                default: w(() => [_(e.$slots, `default`)]),
                _: 3
              })
            ]),
            _: 3
          },
          16,
          [`class`]
        )
      );
    }
  }),
  $e = p({
    __name: `SelectScrollDownButton`,
    props: {
      asChild: { type: Boolean },
      as: { type: [String, Object, Function] },
      class: { type: [Boolean, null, String, Object, Array] }
    },
    setup(e) {
      let n = e,
        r = v(() => {
          let { class: e, ...t } = n;
          return t;
        }),
        i = q(r);
      return (e, r) => (
        g(),
        A(
          k(Ge),
          l(k(i), {
            class: k(I)(
              `flex cursor-default items-center justify-center py-1`,
              n.class
            )
          }),
          {
            default: w(() => [
              _(e.$slots, `default`, {}, () => [t(k(N), { class: `h-4 w-4` })])
            ]),
            _: 3
          },
          16,
          [`class`]
        )
      );
    }
  }),
  et = p({
    __name: `SelectScrollUpButton`,
    props: {
      asChild: { type: Boolean },
      as: { type: [String, Object, Function] },
      class: { type: [Boolean, null, String, Object, Array] }
    },
    setup(e) {
      let n = e,
        r = v(() => {
          let { class: e, ...t } = n;
          return t;
        }),
        i = q(r);
      return (e, r) => (
        g(),
        A(
          k(Ke),
          l(k(i), {
            class: k(I)(
              `flex cursor-default items-center justify-center py-1`,
              n.class
            )
          }),
          {
            default: w(() => [
              _(e.$slots, `default`, {}, () => [t(k(P), { class: `h-4 w-4` })])
            ]),
            _: 3
          },
          16,
          [`class`]
        )
      );
    }
  }),
  tt = p({
    __name: `SelectTrigger`,
    props: {
      disabled: { type: Boolean },
      reference: {},
      asChild: { type: Boolean },
      as: { type: [String, Object, Function] },
      class: { type: [Boolean, null, String, Object, Array] }
    },
    setup(e) {
      let n = e,
        r = v(() => {
          let { class: e, ...t } = n;
          return t;
        }),
        i = q(r);
      return (e, r) => (
        g(),
        A(
          k(qe),
          l(k(i), {
            class: k(I)(
              `flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 [&>span]:truncate text-start`,
              n.class
            )
          }),
          {
            default: w(() => [
              _(e.$slots, `default`),
              t(
                k(Le),
                { 'as-child': `` },
                {
                  default: w(() => [
                    t(k(N), { class: `h-4 w-4 shrink-0 opacity-50` })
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
      );
    }
  }),
  nt = p({
    __name: `SelectValue`,
    props: {
      placeholder: {},
      asChild: { type: Boolean },
      as: { type: [String, Object, Function] }
    },
    setup(e) {
      let t = e;
      return (e, n) => (
        g(),
        A(
          k(Je),
          D(r(t)),
          { default: w(() => [_(e.$slots, `default`)]), _: 3 },
          16
        )
      );
    }
  }),
  rt = p({
    inheritAttrs: !1,
    __name: `SelectContent`,
    props: {
      forceMount: { type: Boolean },
      position: { default: `popper` },
      bodyLock: { type: Boolean },
      loop: { type: Boolean },
      memoDependencies: {},
      side: {},
      sideOffset: {},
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
      dir: {},
      asChild: { type: Boolean },
      as: {},
      disableOutsidePointerEvents: { type: Boolean },
      class: { type: [Boolean, null, String, Object, Array] }
    },
    emits: [`closeAutoFocus`, `escapeKeyDown`, `pointerDownOutside`],
    setup(e, { emit: r }) {
      let i = e,
        a = r,
        o = v(() => {
          let { class: e, ...t } = i;
          return t;
        }),
        s = U(o, a);
      return (r, a) => (
        g(),
        A(k(Ue), null, {
          default: w(() => [
            t(
              k(Ie),
              l(
                { ...k(s), ...r.$attrs },
                {
                  class: k(I)(
                    `relative z-200 max-h-96 min-w-32 overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2`,
                    e.position === `popper` &&
                      `data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1`,
                    i.class
                  )
                }
              ),
              {
                default: w(() => [
                  t(k(et)),
                  t(
                    k(Ye),
                    {
                      class: n(
                        k(I)(
                          `p-1`,
                          e.position === `popper` &&
                            `h-(--radix-select-trigger-height) w-full min-w-(--radix-select-trigger-width)`
                        )
                      )
                    },
                    { default: w(() => [_(r.$slots, `default`)]), _: 3 },
                    8,
                    [`class`]
                  ),
                  t(k($e))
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
  });
export { Xe as a, Qe as i, nt as n, tt as r, rt as t };
