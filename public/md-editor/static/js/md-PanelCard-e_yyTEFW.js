import {
  Ct as e,
  Et as t,
  K as n,
  S as r,
  T as i,
  V as a,
  W as o,
  b as s,
  tt as c,
  v as l,
  x as u,
  xt as d,
  y as f
} from './md-vendor_vue-CF0U36Rj.js';
import { t as p } from './md-utils-Buq_bOOn.js';
import { n as m } from './md-button-DxHP6y8J.js';
var h = {
    class: `flex size-14 items-center justify-center rounded-2xl bg-muted/60 ring-1 ring-border/60`
  },
  g = { class: `max-w-xs space-y-1.5` },
  _ = { class: `text-sm font-medium text-foreground` },
  v = {
    key: 0,
    class: `text-xs leading-relaxed text-muted-foreground sm:text-sm`
  },
  y = i({
    __name: `CloudFeatureState`,
    props: {
      icon: { type: [Object, Function] },
      title: {},
      description: {},
      actionLabel: {},
      actionIcon: { type: [Object, Function] },
      actionDisabled: { type: Boolean },
      compact: { type: Boolean }
    },
    emits: [`action`],
    setup(i, { emit: y }) {
      let b = y;
      return (y, x) => (
        a(),
        u(
          `div`,
          {
            class: e(
              d(p)(
                `flex flex-col items-center text-center`,
                i.compact
                  ? `gap-3 px-4 py-6 sm:px-6`
                  : `gap-4 px-4 py-8 sm:px-6 sm:py-10`
              )
            )
          },
          [
            l(`div`, h, [
              (a(), f(n(i.icon), { class: `size-7 text-muted-foreground` }))
            ]),
            l(`div`, g, [
              l(`p`, _, t(i.title), 1),
              i.description ? (a(), u(`p`, v, t(i.description), 1)) : s(``, !0)
            ]),
            o(y.$slots, `default`),
            i.actionLabel
              ? (a(),
                f(
                  d(m),
                  {
                    key: 0,
                    class: `h-10 w-full max-w-xs gap-2 sm:w-auto sm:min-w-[200px]`,
                    disabled: i.actionDisabled,
                    onClick: (x[0] ||= (e) => b(`action`))
                  },
                  {
                    default: c(() => [
                      i.actionIcon
                        ? (a(), f(n(i.actionIcon), { key: 0, class: `size-4` }))
                        : s(``, !0),
                      r(` ` + t(i.actionLabel), 1)
                    ]),
                    _: 1
                  },
                  8,
                  [`disabled`]
                ))
              : s(``, !0)
          ],
          2
        )
      );
    }
  }),
  b = { class: `min-w-0 flex-1` },
  x = i({
    __name: `PanelCard`,
    props: { align: {}, variant: {}, class: {} },
    setup(t) {
      let n = t;
      return (r, i) => (
        a(),
        u(
          `div`,
          {
            class: e(
              d(p)(
                `rounded-xl border p-3.5 sm:p-4`,
                t.align === `center`
                  ? `flex items-center gap-3`
                  : `flex items-start gap-3`,
                t.variant === `dashed` && `border-dashed bg-transparent`,
                t.variant === `success` &&
                  `border-green-200 bg-green-50 dark:border-green-900/40 dark:bg-green-950/30`,
                (!t.variant || t.variant === 'default') && `bg-muted/20`,
                n.class
              )
            )
          },
          [
            o(r.$slots, `leading`),
            l(`div`, b, [o(r.$slots, `default`)]),
            o(r.$slots, `trailing`)
          ],
          2
        )
      );
    }
  });
export { y as n, x as t };
