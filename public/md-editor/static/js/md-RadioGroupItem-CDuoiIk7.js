import {
  C as e,
  P as t,
  T as n,
  V as r,
  W as i,
  _ as a,
  b as o,
  d as s,
  p as c,
  pt as l,
  tt as u,
  u as d,
  vt as f,
  x as p,
  xt as m,
  y as h
} from './md-vendor_vue-CF0U36Rj.js';
import { t as g } from './md-circle-CHdcixu8.js';
import { n as _, t as v } from './md-utils-Buq_bOOn.js';
import { n as y } from './md-FieldRoot-V3RJe1fB.js';
import {
  D as b,
  S as x,
  _ as S,
  b as C,
  k as w,
  x as T
} from './md-Teleport-pGZMMRTw.js';
import { c as E, g as D, y as O } from './md-vendor_vueuse-CwiAAC_a.js';
import { n as k } from './md-Collection-EKLtM0z5.js';
import { n as A } from './md-VisuallyHidden-B-X5KPzk.js';
import { t as j } from './md-useForwardScopeId-DMpl4rft.js';
import { t as M } from './md-VisuallyHiddenInput-D-B6UypG.js';
import { t as N } from './md-RovingFocusGroup-Dqw1od93.js';
import { t as P } from './md-RovingFocusItem-XBxXr3qU.js';
var F = `radio.select`;
function I(e, t, n) {
  b(F, n, { originalEvent: e, value: t });
}
var L = n({
    inheritAttrs: !1,
    __name: `Radio`,
    props: {
      id: { type: String, required: !1 },
      value: { type: null, required: !1 },
      disabled: { type: Boolean, required: !1, default: !1 },
      checked: { type: Boolean, required: !1, default: void 0 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1, default: `button` },
      name: { type: String, required: !1 },
      required: { type: Boolean, required: !1 }
    },
    emits: [`update:checked`, `select`],
    setup(n, { emit: l }) {
      let d = n,
        g = l,
        v = O(d, `checked`, g, { passive: d.checked === void 0 }),
        { value: y } = f(d),
        { forwardRef: b, currentElement: S } = x(),
        C = A(S),
        w = j(),
        T = a(() =>
          d.id && S.value
            ? document.querySelector(`[for="${d.id}"]`)?.innerText
            : void 0
        );
      function E(e) {
        d.disabled ||
          I(e, d.value, (e) => {
            g(`select`, e),
              e?.defaultPrevented ||
                ((v.value = !0), C.value && e.stopPropagation());
          });
      }
      return (a, l) => (
        r(),
        p(
          c,
          null,
          [
            e(
              m(_),
              t(
                {
                  id: n.id,
                  ref: m(b),
                  role: `radio`,
                  type: n.as === `button` ? `button` : void 0,
                  as: n.as,
                  'aria-checked': m(v) ?? !1,
                  'aria-label': T.value,
                  'as-child': n.asChild,
                  disabled: n.disabled ? `` : void 0,
                  'data-state': m(v) ? `checked` : `unchecked`,
                  'data-disabled': n.disabled ? `` : void 0,
                  value: m(y),
                  required: n.required,
                  name: n.name
                },
                { ...m(w), ...a.$attrs },
                { onClick: s(E, [`stop`]) }
              ),
              {
                default: u(() => [i(a.$slots, `default`, { checked: m(v) })]),
                _: 3
              },
              16,
              [
                `id`,
                `type`,
                `as`,
                `aria-checked`,
                `aria-label`,
                `as-child`,
                `disabled`,
                `data-state`,
                `data-disabled`,
                `value`,
                `required`,
                `name`
              ]
            ),
            m(C) && n.name
              ? (r(),
                h(
                  m(M),
                  t(
                    {
                      key: 0,
                      type: `radio`,
                      tabindex: `-1`,
                      value: m(y),
                      checked: !!m(v),
                      name: n.name,
                      disabled: n.disabled,
                      required: n.required
                    },
                    m(w)
                  ),
                  null,
                  16,
                  [`value`, `checked`, `name`, `disabled`, `required`]
                ))
              : o(`v-if`, !0)
          ],
          64
        )
      );
    }
  }),
  [R, z] = w(`RadioGroupRoot`),
  B = n({
    __name: `RadioGroupRoot`,
    props: {
      modelValue: { type: null, required: !1 },
      defaultValue: { type: null, required: !1 },
      disabled: { type: Boolean, required: !1, default: !1 },
      orientation: { type: String, required: !1, default: void 0 },
      dir: { type: String, required: !1 },
      loop: { type: Boolean, required: !1, default: !0 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 },
      name: { type: String, required: !1 },
      required: { type: Boolean, required: !1, default: !1 }
    },
    emits: [`update:modelValue`],
    setup(t, { emit: n }) {
      let a = t,
        s = n,
        { forwardRef: c, currentElement: l } = x(),
        d = O(a, `modelValue`, s, {
          defaultValue: a.defaultValue,
          passive: a.modelValue === void 0
        }),
        {
          disabled: p,
          loop: g,
          orientation: v,
          name: y,
          required: b,
          dir: S
        } = f(a),
        C = k(S),
        w = A(l);
      return (
        z({
          modelValue: d,
          changeModelValue: (e) => {
            d.value = e;
          },
          disabled: p,
          loop: g,
          orientation: v,
          name: y?.value,
          required: b
        }),
        (n, a) => (
          r(),
          h(
            m(N),
            { 'as-child': ``, orientation: m(v), dir: m(C), loop: m(g) },
            {
              default: u(() => [
                e(
                  m(_),
                  {
                    ref: m(c),
                    role: `radiogroup`,
                    'data-disabled': m(p) ? `` : void 0,
                    'as-child': t.asChild,
                    as: t.as,
                    'aria-orientation': m(v),
                    'aria-required': m(b),
                    dir: m(C)
                  },
                  {
                    default: u(() => [
                      i(n.$slots, `default`, { modelValue: m(d) }),
                      m(w) && m(y)
                        ? (r(),
                          h(
                            m(M),
                            {
                              key: 0,
                              required: m(b),
                              disabled: m(p),
                              value: m(d),
                              name: m(y)
                            },
                            null,
                            8,
                            [`required`, `disabled`, `value`, `name`]
                          ))
                        : o(`v-if`, !0)
                    ]),
                    _: 3
                  },
                  8,
                  [
                    `data-disabled`,
                    `as-child`,
                    `as`,
                    `aria-orientation`,
                    `aria-required`,
                    `dir`
                  ]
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
  [V, H] = w(`RadioGroupItem`),
  U = n({
    inheritAttrs: !1,
    __name: `RadioGroupItem`,
    props: {
      id: { type: String, required: !1 },
      value: { type: null, required: !1 },
      disabled: { type: Boolean, required: !1, default: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1, default: `button` },
      name: { type: String, required: !1 },
      required: { type: Boolean, required: !1 }
    },
    emits: [`select`],
    setup(n, { emit: o }) {
      let c = n,
        f = o,
        { forwardRef: p, currentElement: g } = x(),
        _ = R(),
        v = a(() => _.disabled.value || c.disabled),
        b = a(() => _.required.value || c.required),
        S = a(() => y(_.modelValue?.value, c.value));
      H({ disabled: v, checked: S });
      let C = l(!1),
        w = [`ArrowUp`, `ArrowDown`, `ArrowLeft`, `ArrowRight`];
      D(`keydown`, (e) => {
        w.includes(e.key) && (C.value = !0);
      }),
        D(`keyup`, () => {
          C.value = !1;
        });
      function T() {
        setTimeout(() => {
          C.value && g.value?.click();
        }, 0);
      }
      let E = j();
      return (a, o) => (
        r(),
        h(
          m(P),
          {
            checked: S.value,
            disabled: v.value,
            'as-child': ``,
            focusable: !v.value,
            active: S.value
          },
          {
            default: u(() => [
              e(
                L,
                t(
                  { ...m(E), ...a.$attrs, ...c },
                  {
                    ref: m(p),
                    checked: S.value,
                    required: b.value,
                    disabled: v.value,
                    'onUpdate:checked': (o[0] ||= (e) =>
                      m(_).changeModelValue(n.value)),
                    onSelect: (o[1] ||= (e) => f(`select`, e)),
                    onKeydown: (o[2] ||= d(
                      s(() => {}, [`prevent`]),
                      [`enter`]
                    )),
                    onFocus: T
                  }
                ),
                {
                  default: u(() => [
                    i(a.$slots, `default`, {
                      checked: S.value,
                      required: b.value,
                      disabled: v.value
                    })
                  ]),
                  _: 3
                },
                16,
                [`checked`, `required`, `disabled`]
              )
            ]),
            _: 3
          },
          8,
          [`checked`, `disabled`, `focusable`, `active`]
        )
      );
    }
  }),
  W = n({
    __name: `RadioGroupIndicator`,
    props: {
      forceMount: { type: Boolean, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1, default: `span` }
    },
    setup(n) {
      let { forwardRef: a } = x(),
        o = V();
      return (s, c) => (
        r(),
        h(
          m(S),
          { present: n.forceMount || m(o).checked.value },
          {
            default: u(() => [
              e(
                m(_),
                t(
                  {
                    ref: m(a),
                    'data-state': m(o).checked.value ? `checked` : `unchecked`,
                    'data-disabled': m(o).disabled.value ? `` : void 0,
                    'as-child': n.asChild,
                    as: n.as
                  },
                  s.$attrs
                ),
                { default: u(() => [i(s.$slots, `default`)]), _: 3 },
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
  }),
  G = n({
    __name: `RadioGroup`,
    props: {
      modelValue: {},
      defaultValue: {},
      disabled: { type: Boolean },
      orientation: {},
      dir: {},
      loop: { type: Boolean },
      asChild: { type: Boolean },
      as: { type: [String, Object, Function] },
      name: {},
      required: { type: Boolean },
      class: { type: [Boolean, null, String, Object, Array] }
    },
    emits: [`update:modelValue`],
    setup(e, { emit: n }) {
      let a = e,
        o = n,
        s = E(a, `class`),
        c = C(s, o);
      return (e, n) => (
        r(),
        h(
          m(B),
          t(
            { 'data-slot': `radio-group`, class: m(v)(`grid gap-3`, a.class) },
            m(c)
          ),
          { default: u(() => [i(e.$slots, `default`)]), _: 3 },
          16,
          [`class`]
        )
      );
    }
  }),
  K = n({
    __name: `RadioGroupItem`,
    props: {
      id: {},
      value: {},
      disabled: { type: Boolean },
      asChild: { type: Boolean },
      as: { type: [String, Object, Function] },
      name: {},
      required: { type: Boolean },
      class: { type: [Boolean, null, String, Object, Array] }
    },
    setup(n) {
      let i = n,
        a = E(i, `class`),
        o = T(a);
      return (n, a) => (
        r(),
        h(
          m(U),
          t({ 'data-slot': `radio-group-item` }, m(o), {
            class: m(v)(
              `border-input text-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 aspect-square size-4 shrink-0 rounded-full border shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50`,
              i.class
            )
          }),
          {
            default: u(() => [
              e(
                m(W),
                {
                  'data-slot': `radio-group-indicator`,
                  class: `relative flex items-center justify-center`
                },
                {
                  default: u(() => [
                    e(m(g), {
                      class: `fill-primary absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2`
                    })
                  ]),
                  _: 1
                }
              )
            ]),
            _: 1
          },
          16,
          [`class`]
        )
      );
    }
  });
export { G as n, K as t };
