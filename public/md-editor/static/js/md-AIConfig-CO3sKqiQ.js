import { i as e } from './md-ai-service-options-D1zfViM3.js';
import {
  C as t,
  Et as n,
  Q as r,
  S as i,
  T as a,
  U as o,
  V as s,
  _ as c,
  b as l,
  ct as u,
  p as d,
  pt as f,
  r as p,
  tt as m,
  v as h,
  x as g,
  xt as _,
  y as v
} from './md-vendor_vue-CF0U36Rj.js';
import { n as y } from './md-vue-i18n--AMuV9Ei.js';
import { t as b } from './md-createLucideIcon-jRURjY92.js';
import {
  a as x,
  i as S,
  n as C,
  o as w,
  r as T,
  s as E,
  t as D
} from './md-useLocalizedAIServices-BM5yIPsU.js';
import { t as O } from './md-info-C4YegKPT.js';
import { n as k } from './md-button-DxHP6y8J.js';
import {
  i as ee,
  n as te,
  r as ne,
  t as re
} from './md-TooltipTrigger-ChHq0FCU.js';
import { t as ie } from './md-Label-_OWLj_Mi.js';
import {
  a as ae,
  i as oe,
  n as se,
  r as ce,
  t as A
} from './md-SelectContent-Cs0q41fK.js';
import { t as j } from './md-aiConfig-DsQsDFrQ.js';
import { t as M } from './md-_plugin-vue_export-helper-BDNMzG2s.js';
import { t as N } from './md-Input-DNsKHqCG.js';
var P = b({
    name: `pause`,
    size: 24,
    node: [
      [
        `rect`,
        { x: `14`, y: `3`, width: `5`, height: `18`, rx: `1`, key: `kaeet6` }
      ],
      [
        `rect`,
        { x: `5`, y: `3`, width: `5`, height: `18`, rx: `1`, key: `1wsw3u` }
      ]
    ]
  }),
  F = {
    class: `custom-scroll space-y-4 max-h-[calc(100dvh-10rem)] overflow-y-auto text-xs sm:max-h-none sm:text-sm`
  },
  I = { class: `font-medium` },
  L = { key: 0 },
  R = { key: 1 },
  z = { class: `mt-2 flex flex-col gap-2 sm:flex-row` },
  B = { key: 2, class: `mt-1 text-xs text-gray-500` },
  V = M(
    a({
      __name: `AIConfig`,
      emits: [`saved`],
      setup(a, { emit: b }) {
        let M = b,
          P = j(),
          {
            type: V,
            endpoint: H,
            model: U,
            apiKey: W,
            temperature: G,
            maxToken: K
          } = p(P),
          { t: q } = y(),
          { loading: J, fetchJSON: le } = x(),
          Y = f(``),
          {
            discoveredModels: ue,
            discovering: de,
            canDiscover: fe,
            discover: X,
            resetDiscovered: pe
          } = C({ endpoint: H, apiKey: W, serviceType: V, kind: `chat` }),
          Z = D(),
          Q = c(
            () =>
              Z.value.serviceOptions.find((e) => e.value === V.value) ||
              Z.value.serviceOptions[0]
          );
        r(V, () => {
          Y.value = ``;
        }),
          r(U, () => {
            Y.value = ``;
          });
        function $(e = !0) {
          e && ((Y.value = q(`ai.config.saved`)), M(`saved`));
        }
        function me() {
          pe(), P.reset(), (Y.value = q(`ai.config.cleared`));
        }
        async function he() {
          (Y.value = ``), (J.value = !0);
          let e = T(W.value, V.value);
          try {
            let t = S(H.value, `chat`),
              n = {
                model: U.value,
                messages: [{ role: `user`, content: `ping` }],
                temperature: 0,
                max_tokens: 1,
                stream: !1
              },
              r = await le(t, e, n);
            if (r.ok) (Y.value = q(`ai.config.testSuccess`)), $(!1);
            else {
              try {
                let { error: e } = JSON.parse(r.errorText);
                if (
                  r.status === 404 &&
                  (e?.code === `ModelNotOpen` ||
                    /not activated|未开通/i.test(e?.message))
                ) {
                  (Y.value = q(`ai.config.modelNotActivated`, {
                    model: U.value
                  })),
                    $(!1);
                  return;
                }
              } catch {}
              Y.value = q(`ai.config.testFailed`, {
                status: r.status,
                statusText: r.statusText,
                errorText: r.errorText
              });
            }
          } catch (e) {
            Y.value = q(`ai.config.testFailedMessage`, { message: e.message });
          } finally {
            J.value = !1;
          }
        }
        async function ge() {
          Y.value = ``;
          let e = await X();
          e && (Y.value = e);
        }
        return (r, a) => {
          let c = ie,
            f = se,
            p = ce,
            y = oe,
            b = A,
            x = ae,
            S = N,
            C = re,
            T = ne,
            D = ee,
            j = te,
            M = k;
          return (
            s(),
            g(`div`, F, [
              h(`div`, I, n(_(q)(`ai.config.title`)), 1),
              h(`div`, null, [
                t(
                  c,
                  { class: `mb-1 block text-sm font-medium` },
                  {
                    default: m(() => [i(n(_(q)(`ai.config.serviceType`)), 1)]),
                    _: 1
                  }
                ),
                t(
                  x,
                  {
                    modelValue: _(V),
                    'onUpdate:modelValue': (a[0] ||= (e) =>
                      u(V) ? (V.value = e) : null)
                  },
                  {
                    default: m(() => [
                      t(
                        p,
                        { class: `w-full` },
                        {
                          default: m(() => [
                            t(f, null, {
                              default: m(() => [i(n(_(Q).label), 1)]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }
                      ),
                      t(b, null, {
                        default: m(() => [
                          (s(!0),
                          g(
                            d,
                            null,
                            o(
                              _(Z).serviceOptions,
                              (e) => (
                                s(),
                                v(
                                  y,
                                  { key: e.value, value: e.value },
                                  {
                                    default: m(() => [i(n(e.label), 1)]),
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
                      })
                    ]),
                    _: 1
                  },
                  8,
                  [`modelValue`]
                )
              ]),
              _(V) === _(`default`)
                ? l(``, !0)
                : (s(),
                  g(`div`, L, [
                    t(
                      c,
                      { class: `mb-1 block text-sm font-medium` },
                      {
                        default: m(() => [
                          i(n(_(q)(`ai.config.apiEndpoint`)), 1)
                        ]),
                        _: 1
                      }
                    ),
                    t(
                      S,
                      {
                        modelValue: _(H),
                        'onUpdate:modelValue': (a[1] ||= (e) =>
                          u(H) ? (H.value = e) : null),
                        placeholder: _(q)(`ai.config.apiEndpointPlaceholder`),
                        class: `focus:border-gray-400 focus:ring-1 focus:ring-gray-300`
                      },
                      null,
                      8,
                      [`modelValue`, `placeholder`]
                    )
                  ])),
              _(V) === _(`default`)
                ? l(``, !0)
                : (s(),
                  g(`div`, R, [
                    t(
                      c,
                      { class: `mb-1 block text-sm font-medium` },
                      {
                        default: m(() => [i(n(_(q)(`ai.config.apiKey`)), 1)]),
                        _: 1
                      }
                    ),
                    t(
                      _(w),
                      {
                        modelValue: _(W),
                        'onUpdate:modelValue': (a[2] ||= (e) =>
                          u(W) ? (W.value = e) : null),
                        placeholder: _(q)(`ai.config.apiKeyPlaceholder`),
                        class: `focus:border-gray-400 focus:ring-1 focus:ring-gray-300`
                      },
                      null,
                      8,
                      [`modelValue`, `placeholder`]
                    )
                  ])),
              h(`div`, null, [
                t(
                  c,
                  { class: `mb-1 block text-sm font-medium` },
                  {
                    default: m(() => [i(n(_(q)(`ai.config.modelName`)), 1)]),
                    _: 1
                  }
                ),
                t(
                  E,
                  {
                    modelValue: _(U),
                    'onUpdate:modelValue': (a[3] ||= (e) =>
                      u(U) ? (U.value = e) : null),
                    'preset-models': _(Q).models,
                    'discovered-models': _(ue),
                    placeholder: _(q)(`ai.config.modelPlaceholder`),
                    'select-placeholder': _(q)(`ai.config.selectModel`),
                    'discover-label': _(q)(`ai.config.discoverModels`),
                    'discovering-label': _(q)(`ai.config.discoveringModels`),
                    'need-config-label': _(q)(
                      `ai.config.discoverModelsNeedConfig`
                    ),
                    discovering: _(de),
                    'can-discover': _(fe),
                    'show-discover': _(V) !== _(e),
                    onDiscover: ge
                  },
                  null,
                  8,
                  [
                    `modelValue`,
                    `preset-models`,
                    `discovered-models`,
                    `placeholder`,
                    `select-placeholder`,
                    `discover-label`,
                    `discovering-label`,
                    `need-config-label`,
                    `discovering`,
                    `can-discover`,
                    `show-discover`
                  ]
                )
              ]),
              h(`div`, null, [
                t(
                  c,
                  { class: `mb-1 flex items-center gap-1 text-sm font-medium` },
                  {
                    default: m(() => [
                      i(n(_(q)(`ai.config.temperature`)) + ` `, 1),
                      t(j, null, {
                        default: m(() => [
                          t(D, null, {
                            default: m(() => [
                              t(
                                C,
                                { 'as-child': `` },
                                {
                                  default: m(() => [
                                    t(_(O), {
                                      class: `text-gray-500`,
                                      size: 16
                                    })
                                  ]),
                                  _: 1
                                }
                              ),
                              t(
                                T,
                                { side: `top`, class: `z-[250]` },
                                {
                                  default: m(() => [
                                    h(
                                      `div`,
                                      null,
                                      n(_(q)(`ai.config.temperatureHint`)),
                                      1
                                    )
                                  ]),
                                  _: 1
                                }
                              )
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }
                ),
                t(
                  S,
                  {
                    modelValue: _(G),
                    'onUpdate:modelValue': (a[4] ||= (e) =>
                      u(G) ? (G.value = e) : null),
                    modelModifiers: { number: !0 },
                    type: `number`,
                    step: `0.1`,
                    min: `0`,
                    max: `2`,
                    placeholder: _(q)(`ai.config.temperaturePlaceholder`),
                    class: `focus:border-gray-400 focus:ring-1 focus:ring-gray-300`
                  },
                  null,
                  8,
                  [`modelValue`, `placeholder`]
                )
              ]),
              h(`div`, null, [
                t(
                  c,
                  { class: `mb-1 block text-sm font-medium` },
                  {
                    default: m(() => [i(n(_(q)(`ai.config.maxTokens`)), 1)]),
                    _: 1
                  }
                ),
                t(
                  S,
                  {
                    modelValue: _(K),
                    'onUpdate:modelValue': (a[5] ||= (e) =>
                      u(K) ? (K.value = e) : null),
                    modelModifiers: { number: !0 },
                    type: `number`,
                    min: `1`,
                    max: `32768`,
                    placeholder: _(q)(`ai.config.maxTokensPlaceholder`),
                    class: `focus:border-gray-400 focus:ring-1 focus:ring-gray-300`
                  },
                  null,
                  8,
                  [`modelValue`, `placeholder`]
                )
              ]),
              h(`div`, z, [
                t(
                  M,
                  { size: `sm`, onClick: $ },
                  { default: m(() => [i(n(_(q)(`common.save`)), 1)]), _: 1 }
                ),
                t(
                  M,
                  { size: `sm`, variant: `ghost`, onClick: me },
                  { default: m(() => [i(n(_(q)(`common.clear`)), 1)]), _: 1 }
                ),
                t(
                  M,
                  {
                    size: `sm`,
                    variant: `outline`,
                    disabled: _(J),
                    onClick: he
                  },
                  {
                    default: m(() => [
                      i(
                        n(
                          _(J)
                            ? _(q)(`common.testing`)
                            : _(q)(`common.testConnection`)
                        ),
                        1
                      )
                    ]),
                    _: 1
                  },
                  8,
                  [`disabled`]
                )
              ]),
              _(Y) ? (s(), g(`div`, B, n(_(Y)), 1)) : l(``, !0)
            ])
          );
        };
      }
    }),
    [[`__scopeId`, `data-v-9fe7dbbf`]]
  );
export { P as n, V as t };
