import {
  C as e,
  P as t,
  T as n,
  V as r,
  W as i,
  tt as a,
  xt as o,
  y as s
} from './md-vendor_vue-CF0U36Rj.js';
import { t as c } from './md-check--todnei8.js';
import { c as l } from './md-vendor_vueuse-CwiAAC_a.js';
import { n as u, t as d } from './md-CheckboxIndicator-BtTBN8zo.js';
import { b as f } from './md-Teleport-pGZMMRTw.js';
import { t as p } from './md-utils-Buq_bOOn.js';
var m = n({
  __name: `Checkbox`,
  props: {
    defaultValue: { type: [Boolean, String] },
    modelValue: { type: [Boolean, String, null] },
    disabled: { type: Boolean },
    value: {},
    id: {},
    trueValue: { type: Boolean },
    falseValue: { type: Boolean },
    asChild: { type: Boolean },
    as: { type: [String, Object, Function] },
    name: {},
    required: { type: Boolean },
    class: { type: [Boolean, null, String, Object, Array] }
  },
  emits: [`update:modelValue`],
  setup(n, { emit: m }) {
    let h = n,
      g = m,
      _ = l(h, `class`),
      v = f(_, g);
    return (n, l) => (
      r(),
      s(
        o(u),
        t(o(v), {
          class: o(p)(
            `grid place-content-center peer h-4 w-4 shrink-0 rounded-sm border border-primary shadow focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground`,
            h.class
          )
        }),
        {
          default: a(() => [
            e(
              o(d),
              { class: `grid place-content-center text-current` },
              {
                default: a(() => [
                  i(n.$slots, `default`, {}, () => [
                    e(o(c), { class: `h-4 w-4` })
                  ])
                ]),
                _: 3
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
});
export { m as t };
