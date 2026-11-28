import {
  C as e,
  Ct as t,
  Et as n,
  K as r,
  T as i,
  U as a,
  V as o,
  _ as s,
  b as c,
  d as l,
  p as u,
  pt as d,
  tt as f,
  u as p,
  v as m,
  x as h,
  xt as g,
  y as _
} from './md-vendor_vue-CF0U36Rj.js';
import { n as v, t as y } from './md-square-function-CzUG4UIc.js';
import { t as b } from './md-createLucideIcon-jRURjY92.js';
import { t as x } from './md-file-text-D9GJKf36.js';
import { t as S } from './md-PanelDialog-DdabyhP1.js';
import { i as C, n as w, r as T, t as E } from './md-TabsTrigger-Crheo28K.js';
import { n as D } from './md-vue-i18n--AMuV9Ei.js';
import { n as O } from './md-lib-D7BV6VKb.js';
var k = b({
    name: `chart-pie`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z`,
          key: `pzmjnu`
        }
      ],
      [`path`, { d: `M21.21 15.89A10 10 0 1 1 8 2.83`, key: `k2fpak` }]
    ],
    aliases: [`pie-chart`]
  }),
  A = b({
    name: `code-xml`,
    size: 24,
    node: [
      [`path`, { d: `m18 16 4-4-4-4`, key: `1inbqp` }],
      [`path`, { d: `m6 8-4 4 4 4`, key: `15zrgr` }],
      [`path`, { d: `m14.5 4-5 16`, key: `e7oirm` }]
    ],
    aliases: [`code-2`]
  }),
  j = { class: `px-4 py-4 sm:px-6` },
  M = { class: `text-xs whitespace-normal` },
  N = [`onClick`, `onKeydown`],
  P = { class: `mb-2 flex items-center justify-between` },
  F = { class: `text-sm font-medium` },
  I = { class: `text-xs text-muted-foreground` },
  L = { class: `overflow-x-auto rounded bg-muted/50 p-2 font-mono text-xs` },
  R = { key: 0, class: `mt-2 text-xs text-muted-foreground` },
  z = i({
    __name: `MarkdownHelpDialog`,
    props: { open: { type: Boolean } },
    emits: [`update:open`],
    setup(i, { emit: b }) {
      let z = i,
        B = b,
        { t: V, tm: H } = D(),
        U = s({ get: () => z.open, set: (e) => B(`update:open`, e) }),
        W = d(`basic`),
        G = d(null),
        K = [`basic`, `code`, `math`, `diagram`, `other`],
        q = { basic: x, code: A, math: y, diagram: k, other: v },
        J = s(() =>
          K.map((e) => ({
            id: e,
            label: V(`markdownHelp.tabs.${e}`),
            icon: q[e],
            items: H(`markdownHelp.syntax.${e}`)
          }))
        );
      async function Y(e) {
        try {
          await navigator.clipboard.writeText(e),
            (G.value = e),
            window.setTimeout(() => {
              G.value === e && (G.value = null);
            }, 1500),
            O.success(V(`common.copiedToClipboard`));
        } catch {
          O.error(V(`common.copyFailed`));
        }
      }
      return (i, s) => (
        o(),
        _(
          S,
          {
            open: U.value,
            'onUpdate:open': (s[1] ||= (e) => (U.value = e)),
            title: g(V)(`markdownHelp.title`),
            description: g(V)(`markdownHelp.description`),
            icon: g(v),
            size: `2xl`
          },
          {
            default: f(() => [
              m(`div`, j, [
                e(
                  g(C),
                  {
                    modelValue: W.value,
                    'onUpdate:modelValue': (s[0] ||= (e) => (W.value = e)),
                    class: `w-full`
                  },
                  {
                    default: f(() => [
                      e(
                        g(w),
                        { class: `grid h-auto w-full grid-cols-5` },
                        {
                          default: f(() => [
                            (o(!0),
                            h(
                              u,
                              null,
                              a(
                                J.value,
                                (e) => (
                                  o(),
                                  _(
                                    g(E),
                                    {
                                      key: e.id,
                                      value: e.id,
                                      class: `!flex-col !items-center !justify-center gap-1 px-2 py-2 [&>span]:flex [&>span]:flex-col [&>span]:items-center [&>span]:justify-center`
                                    },
                                    {
                                      default: f(() => [
                                        (o(),
                                        _(r(e.icon), { class: `size-4` })),
                                        m(`span`, M, n(e.label), 1)
                                      ]),
                                      _: 2
                                    },
                                    1032,
                                    [`value`]
                                  )
                                )
                              ),
                              128
                            ))
                          ]),
                          _: 1
                        }
                      ),
                      (o(!0),
                      h(
                        u,
                        null,
                        a(
                          J.value,
                          (e) => (
                            o(),
                            _(
                              g(T),
                              {
                                key: e.id,
                                value: e.id,
                                class: `mt-4 h-[min(55vh,28rem)] space-y-3 overflow-y-auto`
                              },
                              {
                                default: f(() => [
                                  (o(!0),
                                  h(
                                    u,
                                    null,
                                    a(
                                      e.items,
                                      (e) => (
                                        o(),
                                        h(
                                          `div`,
                                          {
                                            key: e.name,
                                            role: `button`,
                                            tabindex: `0`,
                                            class: t([
                                              `cursor-pointer rounded-lg border p-3 transition-colors hover:bg-accent/50`,
                                              G.value === e.syntax
                                                ? `border-primary bg-primary/5 ring-1 ring-primary/20`
                                                : ``
                                            ]),
                                            onClick: (t) => Y(e.syntax),
                                            onKeydown: [
                                              p(
                                                l(
                                                  (t) => Y(e.syntax),
                                                  [`prevent`]
                                                ),
                                                [`enter`]
                                              ),
                                              p(
                                                l(
                                                  (t) => Y(e.syntax),
                                                  [`prevent`]
                                                ),
                                                [`space`]
                                              )
                                            ]
                                          },
                                          [
                                            m(`div`, P, [
                                              m(`span`, F, n(e.name), 1),
                                              m(
                                                `span`,
                                                I,
                                                n(
                                                  G.value === e.syntax
                                                    ? g(V)(`common.copied`)
                                                    : g(V)(
                                                        `markdownHelp.clickToCopy`
                                                      )
                                                ),
                                                1
                                              )
                                            ]),
                                            m(`pre`, L, n(e.syntax), 1),
                                            e.tip
                                              ? (o(), h(`div`, R, n(e.tip), 1))
                                              : c(``, !0)
                                          ],
                                          42,
                                          N
                                        )
                                      )
                                    ),
                                    128
                                  ))
                                ]),
                                _: 2
                              },
                              1032,
                              [`value`]
                            )
                          )
                        ),
                        128
                      ))
                    ]),
                    _: 1
                  },
                  8,
                  [`modelValue`]
                )
              ])
            ]),
            _: 1
          },
          8,
          [`open`, `title`, `description`, `icon`]
        )
      );
    }
  });
export { z as default };
