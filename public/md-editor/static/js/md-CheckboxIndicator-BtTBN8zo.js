import { S as e, _ as t, k as n } from './md-Teleport-pGZMMRTw.js';
import { n as r } from './md-utils-Buq_bOOn.js';
import { t as i } from './md-nullish-DHihWhf5.js';
import { n as a, t as o } from './md-FieldRoot-V3RJe1fB.js';
import { n as s } from './md-VisuallyHidden-B-X5KPzk.js';
import { t as c } from './md-useForwardScopeId-DMpl4rft.js';
import { t as l } from './md-VisuallyHiddenInput-D-B6UypG.js';
import { t as u } from './md-RovingFocusItem-XBxXr3qU.js';
import {
  C as d,
  J as f,
  K as p,
  L as m,
  P as h,
  Q as g,
  R as _,
  T as v,
  V as y,
  W as b,
  _ as x,
  b as S,
  d as C,
  p as w,
  tt as T,
  u as E,
  x as D,
  xt as O,
  y as k
} from './md-vendor_vue-CF0U36Rj.js';
import { y as A } from './md-vendor_vueuse-CwiAAC_a.js';
function j(e, t) {
  return i(e) ? !1 : Array.isArray(e) ? e.some((e) => a(e, t)) : a(e, t);
}
var [M, ee] = n(`CheckboxGroupRoot`);
function N(e) {
  return e === `indeterminate`;
}
function P(e) {
  return N(e) ? `indeterminate` : e ? `checked` : `unchecked`;
}
var [F, I] = n(`CheckboxRoot`),
  L = v({
    inheritAttrs: !1,
    __name: `CheckboxRoot`,
    props: {
      defaultValue: { type: null, required: !1 },
      modelValue: { type: null, required: !1, default: void 0 },
      disabled: { type: Boolean, required: !1 },
      value: { type: null, required: !1, default: `on` },
      id: { type: String, required: !1 },
      trueValue: { type: null, required: !1, default: () => !0 },
      falseValue: { type: null, required: !1, default: () => !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1, default: `button` },
      name: { type: String, required: !1 },
      required: { type: Boolean, required: !1 }
    },
    emits: [`update:modelValue`],
    setup(t, { emit: n }) {
      let d = t,
        v = n,
        { forwardRef: ee, currentElement: F } = e(),
        L = M(null),
        R = o(null),
        z = A(d, `modelValue`, v, {
          defaultValue: d.defaultValue ?? d.falseValue,
          passive: d.modelValue === void 0
        }),
        B = x(() => {
          let e = L?.max.value;
          if (i(e)) return !1;
          let t = L.modelValue.value ?? [];
          return !j(t, d.value) && t.length >= e;
        }),
        V = x(() => !!(L?.disabled.value || d.disabled || R?.disabled.value)),
        H = x(() => V.value || B.value),
        U = x(() => !!R && !L),
        W = x(() => d.id ?? (U.value ? R?.fieldId.value : void 0)),
        G = x(() => d.name ?? R?.name.value),
        K = x(() => (R ? d.required || R.required.value : d.required)),
        q = x(() => a(z.value, d.trueValue)),
        J = x(() =>
          i(L?.modelValue.value)
            ? z.value === `indeterminate`
              ? `indeterminate`
              : q.value
            : j(L.modelValue.value, d.value)
        );
      function Y() {
        if (H.value) return;
        let e = J.value !== !0;
        if (i(L?.modelValue.value))
          z.value === `indeterminate`
            ? (z.value = d.trueValue)
            : (z.value = q.value ? d.falseValue : d.trueValue);
        else {
          let e = [...(L.modelValue.value || [])];
          if (j(e, d.value)) {
            let t = e.findIndex((e) => a(e, d.value));
            e.splice(t, 1);
          } else e.push(d.value);
          L.modelValue.value = e;
        }
        U.value && R?.handleControlInput({ value: e });
      }
      g(J, (e) => {
        U.value && R?.reportControlState({ filled: e === !0 });
      });
      let X = s(F),
        Z = c(),
        Q = f(),
        te = x(() => {
          if (!Q[`aria-label`])
            return W.value && F.value
              ? document.querySelector(`[for="${W.value}"]`)?.innerText
              : void 0;
        });
      function ne() {
        let e = (e, t) => [e, t].filter(Boolean).join(` `) || void 0;
        return {
          'aria-labelledby': e(
            Q[`aria-labelledby`],
            U.value ? R?.labelId.value : void 0
          ),
          'aria-describedby': e(Q[`aria-describedby`], R?.describedBy.value),
          'aria-invalid': Q[`aria-invalid`] ?? (R?.invalid.value || void 0)
        };
      }
      function re() {
        R?.handleControlFocus();
      }
      function ie() {
        U.value
          ? R?.handleControlBlur()
          : R?.reportControlState({ focused: !1, touched: !0 });
      }
      let $;
      return (
        _(() => {
          U.value &&
            ($ = R?.registerControl({
              id: () => W.value,
              element: () => F.value,
              getValue: () => J.value,
              required: () => d.required,
              isFilled: (e) => e === !0
            }));
        }),
        m(() => $?.()),
        I({ disabled: V, state: J }),
        (e, n) => (
          y(),
          D(
            w,
            null,
            [
              (y(),
              k(
                p(O(L)?.rovingFocus.value ? O(u) : O(r)),
                h(
                  {
                    ...O(R)?.dataAttributes.value,
                    ...e.$attrs,
                    ...O(Z),
                    ...ne()
                  },
                  {
                    id: W.value,
                    ref: O(ee),
                    role: `checkbox`,
                    'as-child': t.asChild,
                    as: t.as,
                    type: t.as === `button` ? `button` : void 0,
                    'aria-checked': O(N)(J.value) ? `mixed` : J.value,
                    'aria-required': K.value,
                    'aria-label': e.$attrs[`aria-label`] || te.value,
                    'data-state': O(P)(J.value),
                    'aria-disabled': H.value ? `true` : void 0,
                    'data-disabled': V.value ? `` : void 0,
                    disabled: V.value,
                    focusable: O(L)?.rovingFocus.value ? !V.value : void 0,
                    onKeydown: E(
                      C(() => {}, [`prevent`]),
                      [`enter`]
                    ),
                    onClick: Y,
                    onFocus: re,
                    onBlur: ie
                  }
                ),
                {
                  default: T(() => [
                    b(e.$slots, `default`, { modelValue: O(z), state: J.value })
                  ]),
                  _: 3
                },
                16,
                [
                  `id`,
                  `as-child`,
                  `as`,
                  `type`,
                  `aria-checked`,
                  `aria-required`,
                  `aria-label`,
                  `data-state`,
                  `aria-disabled`,
                  `data-disabled`,
                  `disabled`,
                  `focusable`,
                  `onKeydown`
                ]
              )),
              O(X) && G.value && !O(L)
                ? (y(),
                  k(
                    O(l),
                    h(
                      {
                        key: 0,
                        type: `checkbox`,
                        checked: !!J.value,
                        name: G.value,
                        value: t.value,
                        disabled: V.value,
                        required: K.value
                      },
                      O(Z)
                    ),
                    null,
                    16,
                    [`checked`, `name`, `value`, `disabled`, `required`]
                  ))
                : S(`v-if`, !0)
            ],
            64
          )
        )
      );
    }
  }),
  R = v({
    __name: `CheckboxIndicator`,
    props: {
      forceMount: { type: Boolean, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1, default: `span` }
    },
    setup(n) {
      let { forwardRef: i } = e(),
        a = F();
      return (e, o) => (
        y(),
        k(
          O(t),
          {
            present:
              n.forceMount || O(N)(O(a).state.value) || O(a).state.value === !0
          },
          {
            default: T(() => [
              d(
                O(r),
                h(
                  {
                    ref: O(i),
                    'data-state': O(P)(O(a).state.value),
                    'data-disabled': O(a).disabled.value ? `` : void 0,
                    style: { pointerEvents: `none` },
                    'as-child': n.asChild,
                    as: n.as
                  },
                  e.$attrs
                ),
                { default: T(() => [b(e.$slots, `default`)]), _: 3 },
                16,
                [`data-state`, `data-disabled`, `as-child`, `as`]
              )
            ]),
            _: 3
          },
          8,
          [`present`]
        )
      );
    }
  });
export { L as n, R as t };
