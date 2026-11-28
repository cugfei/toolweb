import {
  C as e,
  Ct as t,
  P as n,
  T as r,
  V as i,
  W as a,
  _ as o,
  b as s,
  d as c,
  p as l,
  tt as u,
  u as d,
  vt as f,
  x as p,
  xt as m,
  y as h
} from './md-vendor_vue-CF0U36Rj.js';
import { S as g, b as _, k as v } from './md-Teleport-pGZMMRTw.js';
import { n as y } from './md-VisuallyHidden-B-X5KPzk.js';
import { t as b } from './md-useForwardScopeId-DMpl4rft.js';
import { n as x, t as S } from './md-utils-Buq_bOOn.js';
import { t as C } from './md-VisuallyHiddenInput-D-B6UypG.js';
import { y as w } from './md-vendor_vueuse-CwiAAC_a.js';
var [T, E] = v(`SwitchRoot`),
  D = r({
    inheritAttrs: !1,
    __name: `SwitchRoot`,
    props: {
      defaultValue: { type: null, required: !1 },
      modelValue: { type: null, required: !1, default: void 0 },
      disabled: { type: Boolean, required: !1 },
      id: { type: String, required: !1 },
      value: { type: String, required: !1, default: `on` },
      trueValue: { type: null, required: !1, default: () => !0 },
      falseValue: { type: null, required: !1, default: () => !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1, default: `button` },
      name: { type: String, required: !1 },
      required: { type: Boolean, required: !1 }
    },
    emits: [`update:modelValue`],
    setup(t, { emit: r }) {
      let _ = t,
        v = r,
        { disabled: S } = f(_),
        T = w(_, `modelValue`, v, {
          defaultValue: _.defaultValue ?? _.falseValue,
          passive: _.modelValue === void 0
        }),
        D = o(() => T.value === _.trueValue);
      function O() {
        S.value || (T.value = D.value ? _.falseValue : _.trueValue);
      }
      let { forwardRef: k, currentElement: A } = g(),
        j = y(A),
        M = b(),
        N = o(() =>
          _.id && A.value
            ? document.querySelector(`[for="${_.id}"]`)?.innerText
            : void 0
        );
      return (
        E({ checked: D, toggleCheck: O, disabled: S }),
        (r, o) => (
          i(),
          p(
            l,
            null,
            [
              e(
                m(x),
                n(
                  {
                    id: t.id,
                    ref: m(k),
                    role: `switch`,
                    type: t.as === `button` ? `button` : void 0,
                    value: t.value,
                    'aria-label': r.$attrs[`aria-label`] || N.value,
                    'aria-checked': D.value,
                    'aria-required': t.required,
                    'data-state': D.value ? `checked` : `unchecked`,
                    'data-disabled': m(S) ? `` : void 0,
                    'as-child': t.asChild,
                    as: t.as,
                    disabled: m(S)
                  },
                  { ...m(M), ...r.$attrs },
                  { onClick: O, onKeydown: d(c(O, [`prevent`]), [`enter`]) }
                ),
                {
                  default: u(() => [
                    a(r.$slots, `default`, {
                      modelValue: m(T),
                      checked: D.value
                    })
                  ]),
                  _: 3
                },
                16,
                [
                  `id`,
                  `type`,
                  `value`,
                  `aria-label`,
                  `aria-checked`,
                  `aria-required`,
                  `data-state`,
                  `data-disabled`,
                  `as-child`,
                  `as`,
                  `disabled`,
                  `onKeydown`
                ]
              ),
              m(j) && t.name
                ? (i(),
                  h(
                    m(C),
                    n(
                      {
                        key: 0,
                        type: `checkbox`,
                        name: t.name,
                        disabled: m(S),
                        required: t.required,
                        value: t.value,
                        checked: D.value
                      },
                      m(M)
                    ),
                    null,
                    16,
                    [`name`, `disabled`, `required`, `value`, `checked`]
                  ))
                : s(`v-if`, !0)
            ],
            64
          )
        )
      );
    }
  }),
  O = r({
    __name: `SwitchThumb`,
    props: {
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1, default: `span` }
    },
    setup(e) {
      let t = T();
      return (
        g(),
        (n, r) => (
          i(),
          h(
            m(x),
            {
              'data-state': m(t).checked.value ? `checked` : `unchecked`,
              'data-disabled': m(t).disabled.value ? `` : void 0,
              'as-child': e.asChild,
              as: e.as
            },
            { default: u(() => [a(n.$slots, `default`)]), _: 3 },
            8,
            [`data-state`, `data-disabled`, `as-child`, `as`]
          )
        )
      );
    }
  }),
  k = r({
    __name: `Switch`,
    props: {
      defaultValue: { type: Boolean },
      modelValue: { type: [Boolean, null] },
      disabled: { type: Boolean },
      id: {},
      value: {},
      trueValue: { type: Boolean },
      falseValue: { type: Boolean },
      asChild: { type: Boolean },
      as: { type: [String, Object, Function] },
      name: {},
      required: { type: Boolean },
      class: { type: [Boolean, null, String, Object, Array] }
    },
    emits: [`update:modelValue`],
    setup(r, { emit: s }) {
      let c = r,
        l = s,
        d = o(() => {
          let { class: e, ...t } = c;
          return t;
        }),
        f = _(d, l);
      return (r, o) => (
        i(),
        h(
          m(D),
          n(m(f), {
            class: m(S)(
              `peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input`,
              c.class
            )
          }),
          {
            default: u(() => [
              e(
                m(O),
                {
                  class: t(
                    m(S)(
                      `pointer-events-none block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5`
                    )
                  )
                },
                { default: u(() => [a(r.$slots, `thumb`)]), _: 3 },
                8,
                [`class`]
              )
            ]),
            _: 3
          },
          16,
          [`class`]
        )
      );
    }
  });
export { k as t };
