import {
  C as e,
  F as t,
  P as n,
  Q as r,
  T as i,
  Tt as a,
  V as o,
  W as s,
  _ as c,
  tt as l,
  v as u,
  x as d,
  xt as f,
  y as p
} from './md-vendor_vue-CF0U36Rj.js';
import { S as m, k as h } from './md-Teleport-pGZMMRTw.js';
import { n as g } from './md-utils-Buq_bOOn.js';
import { t as _ } from './md-nullish-DHihWhf5.js';
import { y as v } from './md-vendor_vueuse-CwiAAC_a.js';
import { t as y } from './md-_plugin-vue_export-helper-BDNMzG2s.js';
var b = 100,
  [x, S] = h(`ProgressRoot`),
  C = (e) => typeof e == `number`;
function w(e, t) {
  return _(e) || (C(e) && !Number.isNaN(e) && e <= t && e >= 0)
    ? e
    : (console.error(`Invalid prop \`value\` of value \`${e}\` supplied to \`ProgressRoot\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${b} if no \`max\` prop is set)
  - \`null\`  or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`),
      null);
}
function T(e) {
  return C(e) && !Number.isNaN(e) && e > 0
    ? e
    : (console.error(
        `Invalid prop \`max\` of value \`${e}\` supplied to \`ProgressRoot\`. Only numbers greater than 0 are valid max values. Defaulting to \`${b}\`.`
      ),
      b);
}
var E = i({
    __name: `ProgressRoot`,
    props: {
      modelValue: { type: [Number, null], required: !1 },
      max: { type: Number, required: !1, default: b },
      getValueLabel: {
        type: Function,
        required: !1,
        default: (e, t) => (C(e) ? `${Math.round((e / t) * b)}%` : void 0)
      },
      getValueText: { type: Function, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 }
    },
    emits: [`update:modelValue`, `update:max`],
    setup(e, { emit: n }) {
      let i = e,
        a = n;
      m();
      let u = v(i, `modelValue`, a, { passive: i.modelValue === void 0 }),
        d = v(i, `max`, a, { passive: i.max === void 0 });
      r(
        () => u.value,
        async (e) => {
          let n = w(e, i.max);
          n !== e && (await t(), (u.value = n));
        },
        { immediate: !0 }
      ),
        r(
          () => i.max,
          (e) => {
            let t = T(i.max);
            t !== e && (d.value = t);
          },
          { immediate: !0 }
        );
      let h = c(() =>
        _(u.value)
          ? `indeterminate`
          : u.value === d.value
            ? `complete`
            : `loading`
      );
      return (
        S({ modelValue: u, max: d, progressState: h }),
        (t, n) => (
          o(),
          p(
            f(g),
            {
              'as-child': e.asChild,
              as: e.as,
              'aria-valuemax': f(d),
              'aria-valuemin': 0,
              'aria-valuenow': C(f(u)) ? f(u) : void 0,
              'aria-valuetext': e.getValueText?.(f(u), f(d)),
              'aria-label': e.getValueLabel(f(u), f(d)),
              role: `progressbar`,
              'data-state': h.value,
              'data-value': f(u) ?? void 0,
              'data-max': f(d)
            },
            {
              default: l(() => [s(t.$slots, `default`, { modelValue: f(u) })]),
              _: 3
            },
            8,
            [
              `as-child`,
              `as`,
              `aria-valuemax`,
              `aria-valuenow`,
              `aria-valuetext`,
              `aria-label`,
              `data-state`,
              `data-value`,
              `data-max`
            ]
          )
        )
      );
    }
  }),
  D = i({
    __name: `ProgressIndicator`,
    props: {
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 }
    },
    setup(e) {
      let t = e,
        r = x();
      return (
        m(),
        (e, i) => (
          o(),
          p(
            f(g),
            n(t, {
              'data-state': f(r).progressState.value,
              'data-value': f(r).modelValue?.value ?? void 0,
              'data-max': f(r).max.value
            }),
            { default: l(() => [s(e.$slots, `default`)]), _: 3 },
            16,
            [`data-state`, `data-value`, `data-max`]
          )
        )
      );
    }
  }),
  O = {
    key: 0,
    class: `relative overflow-hidden bg-blackA9 rounded-full w-full h-4 sm:h-5`,
    role: `progressbar`,
    'aria-valuemin': `0`,
    'aria-valuemax': `100`,
    'aria-busy': `true`
  },
  k = y(
    i({
      __name: `Progress`,
      props: {
        modelValue: {},
        max: {},
        getValueLabel: { type: Function },
        getValueText: { type: Function },
        asChild: { type: Boolean },
        as: { type: [String, Object, Function] },
        indeterminate: { type: Boolean }
      },
      setup(t) {
        let r = t,
          i = c(() => r.modelValue ?? 0),
          s = c(() => {
            let { indeterminate: e, ...t } = r;
            return t;
          });
        return (r, c) =>
          t.indeterminate
            ? (o(),
              d(`div`, O, [
                ...(c[0] ||= [
                  u(
                    `div`,
                    {
                      class: `progress-indeterminate-bar bg-primary h-full rounded-full`
                    },
                    null,
                    -1
                  )
                ])
              ]))
            : (o(),
              p(
                f(E),
                n({ key: 1 }, f(s), {
                  'model-value': f(i),
                  class: `relative overflow-hidden bg-blackA9 rounded-full w-full h-4 sm:h-5`,
                  style: { transform: `translateZ(0)` }
                }),
                {
                  default: l(() => [
                    e(
                      f(D),
                      {
                        class: `bg-primary rounded-full w-full h-full transition-transform duration-[660ms] ease-[cubic-bezier(0.65, 0, 0.35, 1)]`,
                        style: a({
                          transform: `translateX(-${
                            100 - (Number(f(i)) || 0)
                          }%)`
                        })
                      },
                      null,
                      8,
                      [`style`]
                    )
                  ]),
                  _: 1
                },
                16,
                [`model-value`]
              ));
      }
    }),
    [[`__scopeId`, `data-v-69bc7a9e`]]
  );
export { k as t };
