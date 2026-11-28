import {
  C as e,
  Ct as t,
  Et as n,
  F as r,
  L as i,
  Q as a,
  R as o,
  S as s,
  T as c,
  U as l,
  V as u,
  _ as d,
  b as f,
  c as p,
  ct as m,
  d as h,
  m as g,
  n as _,
  nt as v,
  p as y,
  pt as b,
  r as x,
  tt as S,
  u as C,
  v as w,
  x as T,
  xt as E,
  y as D
} from './md-vendor_vue-CF0U36Rj.js';
import { t as O } from './md-copy-Ds2f9QNG.js';
import { t as k } from './md-download-lmxa2J5n.js';
import { t as A } from './md-image-6m3caD1u.js';
import { t as j } from './md-loader-circle-BrwIPq2e.js';
import { n as ee, t as M } from './md-refresh-ccw-3K2l3Kol.js';
import { t as te } from './md-settings-COFWefL1.js';
import { t as ne } from './md-trash-DX1bgyRM.js';
import { o as re } from './md-utils-Buq_bOOn.js';
import { n as N } from './md-button-DxHP6y8J.js';
import {
  a as ie,
  i as ae,
  n as P,
  r as oe,
  t as se
} from './md-DialogTitle-MBMDDdKC.js';
import { t as ce } from './md-DialogDescription-BUNqkEmt.js';
import { t as le } from './md-Textarea-BUrTlWdA.js';
import {
  a as ue,
  i as de,
  n as F,
  o as I,
  r as fe,
  s as L,
  t as R
} from './md-useLocalizedAIServices-BM5yIPsU.js';
import { t as pe } from './md-clipboard-BL7NGecx.js';
import { f as z } from './md-storage-B8fWCEP-.js';
import './md-configs-Dp-qSeXn.js';
import { i as B, t as V } from './md-ai-service-options-D1zfViM3.js';
import { n as H } from './md-editor-9Xem2EzE.js';
import { t as me } from './md-ui-DJckfwlJ.js';
import { t as U } from './md-info-C4YegKPT.js';
import { t as W } from './md-Label-_OWLj_Mi.js';
import {
  a as G,
  i as K,
  n as q,
  r as J,
  t as Y
} from './md-SelectContent-Cs0q41fK.js';
import { n as he } from './md-vue-i18n--AMuV9Ei.js';
import { n as X } from './md-lib-D7BV6VKb.js';
import { t as ge } from './md-_plugin-vue_export-helper-BDNMzG2s.js';
var _e = _(`AIImageConfig`, () => {
    let e = z.reactive(`openai_image_type`, B),
      t = z.reactive(`openai_image_size`, `1024x1024`),
      n = z.reactive(`openai_image_quality`, `standard`),
      r = z.reactive(`openai_image_style`, `natural`),
      i = b(``);
    Promise.resolve().then(async () => {
      let t = e.value;
      if (t === `custom`) {
        let n = await z.get(`openai_image_endpoint_${t}`);
        e.value === t && (i.value = n || ``);
      } else {
        let n = V.find((e) => e.value === t) ?? V[0];
        e.value === t && (i.value = n.endpoint);
      }
    });
    let o = b(``),
      s = b(``);
    return (
      Promise.resolve().then(async () => {
        let t = e.value,
          n = await z.get(`openai_image_key_${t}`);
        e.value === t && (s.value = n || ``);
      }),
      a(
        e,
        async (e) => {
          let t = V.find((t) => t.value === e) ?? V[0];
          if (e === `custom`) {
            let t = await z.get(`openai_image_endpoint_${e}`);
            i.value = t || ``;
          } else i.value = t.endpoint;
          let n = (await z.get(`openai_image_model_${e}`)) || ``;
          (o.value = n || t.models[0] || ``),
            await z.set(`openai_image_model_${e}`, o.value);
          let r = await z.get(`openai_image_key_${e}`);
          s.value = r || ``;
        },
        { immediate: !0 }
      ),
      a(o, async (t) => {
        await z.set(`openai_image_model_${e.value}`, t);
      }),
      a(s, async (t) => {
        e.value !== 'default' &&
          (await z.set(`openai_image_key_${e.value}`, t));
      }),
      a(i, async (t) => {
        e.value === `custom` &&
          (await z.set(`openai_image_endpoint_${e.value}`, t));
      }),
      {
        type: e,
        endpoint: i,
        model: o,
        size: t,
        quality: n,
        style: r,
        apiKey: s,
        reset: async () => {
          (e.value = B),
            (t.value = `1024x1024`),
            (n.value = `standard`),
            (r.value = `natural`),
            await Promise.all(
              V.map(async ({ value: e }) => {
                await z.remove(`openai_image_key_${e}`),
                  await z.remove(`openai_image_model_${e}`),
                  await z.remove(`openai_image_endpoint_${e}`);
              })
            );
        }
      }
    );
  }),
  ve = { class: `space-y-4 max-w-full` },
  ye = { class: `font-medium` },
  be = [`placeholder`, `readonly`],
  xe = { key: 0 },
  Se = { key: 1 },
  Ce = { key: 2 },
  Z = {
    key: 3,
    class: `flex items-start gap-2 p-3 bg-blue-50 dark:bg-blue-950/30 rounded-md text-sm`
  },
  we = { class: `text-blue-700 dark:text-blue-300` },
  Te = { class: `font-medium` },
  Ee = {
    key: 4,
    class: `flex items-start gap-2 p-3 bg-orange-50 dark:bg-orange-950/30 rounded-md text-sm`
  },
  De = { class: `text-orange-700 dark:text-orange-300` },
  Oe = { class: `font-medium` },
  ke = { class: `mt-1 text-xs` },
  Ae = { class: `flex flex-wrap gap-2` },
  je = { key: 5, class: `mt-1 text-xs text-gray-500` },
  Me = c({
    __name: `AIImageConfig`,
    emits: [`saved`],
    setup(t, { emit: r }) {
      let i = r,
        o = _e(),
        {
          type: c,
          endpoint: h,
          model: g,
          apiKey: _,
          size: C,
          quality: O,
          style: k
        } = x(o),
        { t: A } = he(),
        { loading: j, fetchJSON: ee } = ue(),
        M = b(``),
        {
          discoveredModels: te,
          discovering: ne,
          canDiscover: re,
          discover: ie,
          resetDiscovered: ae
        } = F({ endpoint: h, apiKey: _, serviceType: c, kind: `image` }),
        P = R(),
        oe = d(
          () =>
            P.value.imageServiceOptions.find((e) => e.value === c.value) ||
            P.value.imageServiceOptions[0]
        );
      a(c, () => {
        M.value = ``;
      }),
        a(g, () => {
          M.value = ``;
        }),
        a(h, () => {
          M.value = ``;
        });
      function se() {
        if (!h.value.trim() || !g.value.trim())
          M.value = A(`ai.imageConfig.incompleteConfig`);
        else if (c.value !== 'default' && !_.value.trim())
          M.value = A(`ai.imageConfig.apiKeyRequired`);
        else {
          try {
            new URL(h.value);
          } catch {
            M.value = A(`ai.imageConfig.invalidEndpoint`);
            return;
          }
          (M.value = A(`ai.imageConfig.saved`)), i(`saved`);
        }
      }
      function ce() {
        ae(), o.reset(), (M.value = A(`ai.imageConfig.cleared`));
      }
      async function le() {
        (M.value = ``), (j.value = !0);
        let e = fe(_.value, c.value);
        try {
          let t = de(h.value, `image`),
            n = {
              model: g.value,
              prompt: `test connection`,
              size: C.value,
              quality: O.value,
              style: k.value,
              n: 1
            },
            r = await ee(t, e, n);
          r.ok
            ? (M.value = A(`ai.imageConfig.connectionSuccess`))
            : (M.value = A(`ai.imageConfig.connectionFailed`, {
                message: `${r.status} ${r.errorText}`
              }));
        } catch (e) {
          M.value = A(`ai.imageConfig.connectionFailed`, {
            message: e.message
          });
        } finally {
          j.value = !1;
        }
      }
      async function pe() {
        M.value = ``;
        let e = await ie();
        e && (M.value = e);
      }
      let z = d(() => [
          { label: A(`ai.imageConfig.sizeSquare`), value: `1024x1024` },
          { label: A(`ai.imageConfig.sizeLandscape`), value: `1792x1024` },
          { label: A(`ai.imageConfig.sizePortrait`), value: `1024x1792` }
        ]),
        V = d(() => [
          { label: A(`ai.imageConfig.qualityStandard`), value: `standard` },
          { label: A(`ai.imageConfig.qualityHd`), value: `hd` }
        ]),
        H = d(() => [
          { label: A(`ai.imageConfig.styleNatural`), value: `natural` },
          { label: A(`ai.imageConfig.styleVivid`), value: `vivid` }
        ]);
      return (t, r) => (
        u(),
        T(`div`, ve, [
          w(`div`, ye, n(E(A)(`ai.imageConfig.title`)), 1),
          w(`div`, null, [
            e(
              E(W),
              { class: `mb-1 block text-sm font-medium` },
              {
                default: S(() => [s(n(E(A)(`ai.imageConfig.provider`)), 1)]),
                _: 1
              }
            ),
            e(
              E(G),
              {
                modelValue: E(c),
                'onUpdate:modelValue': (r[0] ||= (e) =>
                  m(c) ? (c.value = e) : null)
              },
              {
                default: S(() => [
                  e(
                    E(J),
                    { class: `w-full` },
                    {
                      default: S(() => [
                        e(E(q), null, {
                          default: S(() => [s(n(E(oe).label), 1)]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }
                  ),
                  e(E(Y), null, {
                    default: S(() => [
                      (u(!0),
                      T(
                        y,
                        null,
                        l(
                          E(P).imageServiceOptions,
                          (e) => (
                            u(),
                            D(
                              E(K),
                              { key: e.value, value: e.value },
                              { default: S(() => [s(n(e.label), 1)]), _: 2 },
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
          w(`div`, null, [
            e(
              E(W),
              { class: `mb-1 block text-sm font-medium` },
              {
                default: S(() => [s(n(E(A)(`ai.imageConfig.apiEndpoint`)), 1)]),
                _: 1
              }
            ),
            v(
              w(
                `input`,
                {
                  'onUpdate:modelValue': (r[1] ||= (e) =>
                    m(h) ? (h.value = e) : null),
                  type: `url`,
                  class: `w-full mt-1 rounded-md border bg-background p-2 transition-colors focus:border-primary focus:ring-2 focus:ring-primary`,
                  placeholder: E(A)(`ai.imageConfig.apiEndpointPlaceholder`),
                  readonly: E(c) !== `custom`
                },
                null,
                8,
                be
              ),
              [[p, E(h)]]
            )
          ]),
          E(c) === 'default'
            ? f(``, !0)
            : (u(),
              T(`div`, xe, [
                e(
                  E(W),
                  { class: `mb-1 block text-sm font-medium` },
                  {
                    default: S(() => [s(n(E(A)(`ai.imageConfig.apiKey`)), 1)]),
                    _: 1
                  }
                ),
                e(
                  E(I),
                  {
                    modelValue: E(_),
                    'onUpdate:modelValue': (r[2] ||= (e) =>
                      m(_) ? (_.value = e) : null),
                    class: `w-full mt-1 focus:ring-2 focus:ring-primary focus:border-primary transition-colors`,
                    placeholder: E(A)(`ai.imageConfig.apiKeyPlaceholder`)
                  },
                  null,
                  8,
                  [`modelValue`, `placeholder`]
                )
              ])),
          w(`div`, null, [
            e(
              E(W),
              { class: `mb-1 block text-sm font-medium` },
              {
                default: S(() => [s(n(E(A)(`ai.imageConfig.model`)), 1)]),
                _: 1
              }
            ),
            e(
              L,
              {
                modelValue: E(g),
                'onUpdate:modelValue': (r[3] ||= (e) =>
                  m(g) ? (g.value = e) : null),
                'preset-models': E(oe).models,
                'discovered-models': E(te),
                placeholder: E(A)(`ai.imageConfig.modelPlaceholder`),
                'select-placeholder': E(A)(`ai.imageConfig.selectModel`),
                'discover-label': E(A)(`ai.imageConfig.discoverModels`),
                'discovering-label': E(A)(`ai.imageConfig.discoveringModels`),
                'need-config-label': E(A)(
                  `ai.imageConfig.discoverModelsNeedConfig`
                ),
                discovering: E(ne),
                'can-discover': E(re),
                'show-discover': E(c) !== E(B),
                onDiscover: pe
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
          w(`div`, null, [
            e(
              E(W),
              { class: `mb-1 block text-sm font-medium` },
              {
                default: S(() => [s(n(E(A)(`ai.imageConfig.imageSize`)), 1)]),
                _: 1
              }
            ),
            e(
              E(G),
              {
                modelValue: E(C),
                'onUpdate:modelValue': (r[4] ||= (e) =>
                  m(C) ? (C.value = e) : null)
              },
              {
                default: S(() => [
                  e(
                    E(J),
                    { class: `w-full` },
                    {
                      default: S(() => [
                        e(E(q), null, {
                          default: S(() => [
                            s(
                              n(
                                E(z).find((e) => e.value === E(C))?.label ||
                                  E(C)
                              ),
                              1
                            )
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }
                  ),
                  e(E(Y), null, {
                    default: S(() => [
                      (u(!0),
                      T(
                        y,
                        null,
                        l(
                          E(z),
                          (e) => (
                            u(),
                            D(
                              E(K),
                              { key: e.value, value: e.value },
                              { default: S(() => [s(n(e.label), 1)]), _: 2 },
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
          E(g).includes(`dall-e`)
            ? (u(),
              T(`div`, Se, [
                e(
                  E(W),
                  { class: `mb-1 block text-sm font-medium` },
                  {
                    default: S(() => [
                      s(n(E(A)(`ai.imageConfig.imageQuality`)), 1)
                    ]),
                    _: 1
                  }
                ),
                e(
                  E(G),
                  {
                    modelValue: E(O),
                    'onUpdate:modelValue': (r[5] ||= (e) =>
                      m(O) ? (O.value = e) : null)
                  },
                  {
                    default: S(() => [
                      e(
                        E(J),
                        { class: `w-full` },
                        {
                          default: S(() => [
                            e(E(q), null, {
                              default: S(() => [
                                s(
                                  n(
                                    E(V).find((e) => e.value === E(O))?.label ||
                                      E(O)
                                  ),
                                  1
                                )
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }
                      ),
                      e(E(Y), null, {
                        default: S(() => [
                          (u(!0),
                          T(
                            y,
                            null,
                            l(
                              E(V),
                              (e) => (
                                u(),
                                D(
                                  E(K),
                                  { key: e.value, value: e.value },
                                  {
                                    default: S(() => [s(n(e.label), 1)]),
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
              ]))
            : f(``, !0),
          E(g).includes(`dall-e`)
            ? (u(),
              T(`div`, Ce, [
                e(
                  E(W),
                  { class: `mb-1 block text-sm font-medium` },
                  {
                    default: S(() => [
                      s(n(E(A)(`ai.imageConfig.imageStyle`)), 1)
                    ]),
                    _: 1
                  }
                ),
                e(
                  E(G),
                  {
                    modelValue: E(k),
                    'onUpdate:modelValue': (r[6] ||= (e) =>
                      m(k) ? (k.value = e) : null)
                  },
                  {
                    default: S(() => [
                      e(
                        E(J),
                        { class: `w-full` },
                        {
                          default: S(() => [
                            e(E(q), null, {
                              default: S(() => [
                                s(
                                  n(
                                    E(H).find((e) => e.value === E(k))?.label ||
                                      E(k)
                                  ),
                                  1
                                )
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }
                      ),
                      e(E(Y), null, {
                        default: S(() => [
                          (u(!0),
                          T(
                            y,
                            null,
                            l(
                              E(H),
                              (e) => (
                                u(),
                                D(
                                  E(K),
                                  { key: e.value, value: e.value },
                                  {
                                    default: S(() => [s(n(e.label), 1)]),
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
              ]))
            : f(``, !0),
          E(c) === 'default'
            ? (u(),
              T(`div`, Z, [
                e(E(U), {
                  class: `h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0`
                }),
                w(`div`, we, [
                  w(`p`, Te, n(E(A)(`ai.imageConfig.defaultServiceTitle`)), 1),
                  w(`p`, null, n(E(A)(`ai.imageConfig.defaultServiceDesc`)), 1)
                ])
              ]))
            : E(c) === `custom`
              ? (u(),
                T(`div`, Ee, [
                  e(E(U), {
                    class: `h-4 w-4 text-orange-500 mt-0.5 flex-shrink-0`
                  }),
                  w(`div`, De, [
                    w(`p`, Oe, n(E(A)(`ai.imageConfig.customServiceTitle`)), 1),
                    w(
                      `p`,
                      null,
                      n(E(A)(`ai.imageConfig.customServiceDesc`)),
                      1
                    ),
                    w(`p`, ke, n(E(A)(`ai.imageConfig.endpointExample`)), 1)
                  ])
                ]))
              : f(``, !0),
          w(`div`, Ae, [
            e(
              E(N),
              { type: `button`, class: `flex-1 min-w-[100px]`, onClick: se },
              {
                default: S(() => [s(n(E(A)(`ai.imageConfig.saveConfig`)), 1)]),
                _: 1
              }
            ),
            e(
              E(N),
              {
                variant: `outline`,
                type: `button`,
                class: `flex-1 min-w-[80px]`,
                onClick: ce
              },
              { default: S(() => [s(n(E(A)(`common.clear`)), 1)]), _: 1 }
            ),
            e(
              E(N),
              {
                size: `sm`,
                variant: `outline`,
                class: `flex-1 min-w-[100px]`,
                disabled: E(j),
                onClick: le
              },
              {
                default: S(() => [
                  s(
                    n(
                      E(j)
                        ? E(A)(`common.testing`)
                        : E(A)(`common.testConnection`)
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
          E(M) ? (u(), T(`div`, je, n(E(M)), 1)) : f(``, !0)
        ])
      );
    }
  }),
  Ne = { class: `space-x-1 flex items-center` },
  Pe = {
    key: 0,
    class: `mb-4 w-full border rounded-md p-4 max-h-[60vh] overflow-y-auto flex-shrink-0`
  },
  Fe = { key: 1, class: `flex flex-col space-y-4 flex-shrink-0` },
  Ie = {
    class: `flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded-lg min-h-[250px] sm:min-h-[300px]`
  },
  Le = { key: 0, class: `flex flex-col items-center gap-4` },
  Re = { class: `text-sm text-muted-foreground` },
  ze = { key: 1, class: `w-full flex flex-col space-y-3` },
  Be = {
    key: 0,
    class: `flex items-center justify-between p-2 bg-muted/20 rounded`
  },
  Ve = { class: `text-sm text-muted-foreground` },
  He = { class: `flex items-center justify-center p-2 sm:p-4` },
  Ue = [`aria-label`],
  We = [`src`],
  Ge = {
    class: `absolute inset-0 bg-black/0 group-hover:bg-black/10 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`
  },
  Ke = { class: `bg-black/70 text-white px-3 py-1 rounded-md text-sm` },
  qe = { class: `px-2 sm:px-4 py-2 bg-muted/10 rounded space-y-1` },
  Je = { class: `text-xs text-muted-foreground text-center` },
  Ye = { class: `text-xs text-muted-foreground break-words text-center` },
  Xe = { class: `font-medium` },
  Ze = { class: `ml-1` },
  Qe = { class: `text-xs text-muted-foreground text-center` },
  $e = { class: `font-medium` },
  et = { class: `font-medium` },
  tt = {
    class: `flex flex-wrap justify-center gap-2 p-2 sm:p-4 bg-muted/20 border-t border-border rounded-b-lg`
  },
  nt = { key: 2, class: `relative flex-shrink-0 mt-auto` },
  rt = {
    class: `bg-background border-border flex flex-col items-baseline gap-2 border rounded-xl px-3 py-2 pr-12 shadow-inner`
  },
  it = [`aria-label`, `onKeydown`],
  at = [`src`, `alt`],
  ot = 36e5,
  st = ge(
    c({
      __name: `AIImageGeneratorPanel`,
      props: { open: { type: Boolean } },
      emits: [`update:open`],
      setup(c, { emit: l }) {
        let d = c,
          p = l,
          { t: m } = he(),
          _ = H(),
          { editor: v } = x(_),
          { toggleAIDialog: ue } = me(),
          F = b(d.open);
        a(
          () => d.open,
          (e) => {
            (F.value = e), e && Z();
          }
        ),
          a(F, (e) => p(`update:open`, e));
        let I = b(!1),
          L = b(!1),
          R = b(``),
          B = b([]),
          V = b([]),
          U = b([]),
          W = b(null),
          G = b(0),
          K = b(Date.now()),
          q = null,
          J = _e(),
          {
            apiKey: Y,
            endpoint: ge,
            model: ve,
            type: ye,
            size: be,
            quality: xe,
            style: Se
          } = x(J);
        function Ce(e) {
          return Date.now() - e > ot;
        }
        async function Z() {
          let e = await z.getJSON(`ai_generated_images`, []),
            t = await z.getJSON(`ai_image_timestamps`, []);
          if (e.length === 0) return;
          let n = await z.getJSON(`ai_image_prompts`, []);
          if (t.length === 0) {
            (B.value = []),
              (V.value = []),
              (U.value = []),
              await z.remove(`ai_generated_images`),
              await z.remove(`ai_image_prompts`),
              await z.remove(`ai_image_timestamps`);
            return;
          }
          let r = [];
          t.forEach((e, t) => {
            Ce(e) || r.push(t);
          });
          let i = r.map((t) => e[t]).filter(Boolean),
            a = r.map((e) => n[e] || ``).filter((e, t) => i[t]),
            o = r.map((e) => t[e]).filter(Boolean);
          (B.value = i),
            (V.value = a),
            (U.value = o),
            i.length < e.length &&
              (i.length > 0
                ? (await z.setJSON(`ai_generated_images`, i),
                  await z.setJSON(`ai_image_prompts`, a),
                  await z.setJSON(`ai_image_timestamps`, o))
                : (await z.remove(`ai_generated_images`),
                  await z.remove(`ai_image_prompts`),
                  await z.remove(`ai_image_timestamps`)));
        }
        o(async () => {
          await Z();
          let e = B.value.length,
            t = V.value.length,
            n = U.value.length;
          e < Math.max(e, t, n)
            ? ((B.value = []),
              (V.value = []),
              (U.value = []),
              await z.remove(`ai_generated_images`),
              await z.remove(`ai_image_prompts`),
              await z.remove(`ai_image_timestamps`))
            : (t < e &&
                (V.value = [
                  ...V.value,
                  ...Array.from({ length: e - t }).fill(``)
                ]),
              n < e &&
                (U.value = [
                  ...U.value,
                  ...Array.from({ length: e - n }, () => Date.now())
                ]));
          let r = 0;
          q = setInterval(() => {
            (K.value = Date.now()),
              r++,
              r % 30 == 0 && B.value.length > 0 && Z();
          }, 1e3);
        }),
          i(() => {
            q !== null && (clearInterval(q), (q = null));
          });
        function we() {
          I.value = !1;
        }
        function Te() {
          p(`update:open`, !1),
            setTimeout(() => {
              ue(!0);
            }, 100);
        }
        function Ee(e) {
          e.isComposing ||
            e.keyCode === 229 ||
            (e.key === `Enter` && !e.shiftKey && (e.preventDefault(), Oe()));
        }
        async function De(e, t = !1) {
          if (!e.trim() || L.value) return;
          (L.value = !0), (W.value = new AbortController());
          let n = fe(Y.value, ye.value);
          try {
            let r = de(ge.value, `image`),
              i = { model: ve.value, prompt: e.trim(), size: be.value, n: 1 };
            ve.value.includes(`dall-e`) &&
              ((i.quality = xe.value), (i.style = Se.value));
            let a = await window.fetch(r, {
              method: `POST`,
              headers: n,
              body: JSON.stringify(i),
              signal: W.value.signal
            });
            if (!a.ok) {
              let e = await a.text();
              throw Error(`${a.status}: ${e}`);
            }
            let o = await a.json();
            if (o.data && o.data.length > 0) {
              let n = o.data[0].url || o.data[0].b64_json;
              if (n) {
                let r =
                    n.startsWith(`data:`) || n.startsWith(`http`)
                      ? n
                      : `data:image/png;base64,${n}`,
                  i = Date.now();
                B.value.unshift(r),
                  V.value.unshift(e.trim()),
                  U.value.unshift(i),
                  (G.value = 0),
                  B.value.length > 20 &&
                    ((B.value = B.value.slice(0, 20)),
                    (V.value = V.value.slice(0, 20)),
                    (U.value = U.value.slice(0, 20))),
                  await z.setJSON(`ai_generated_images`, B.value),
                  await z.setJSON(`ai_image_prompts`, V.value),
                  await z.setJSON(`ai_image_timestamps`, U.value),
                  t && (R.value = ``);
              }
            } else throw Error(m(`ai.image.noValidData`));
          } catch (e) {
            e.name !== `AbortError` &&
              X.error(m(`ai.image.generateFailed`, { message: e.message }));
          } finally {
            (L.value = !1), (W.value = null);
          }
        }
        async function Oe() {
          R.value.trim() && !L.value && (await De(R.value, !0));
        }
        function ke() {
          (W.value &&= (W.value.abort(), null)), (L.value = !1);
        }
        async function Ae() {
          (B.value = []),
            (V.value = []),
            (U.value = []),
            (G.value = 0),
            await z.remove(`ai_generated_images`),
            await z.remove(`ai_image_prompts`),
            await z.remove(`ai_image_timestamps`);
        }
        async function je(e, t) {
          try {
            let n = await fetch(e);
            if (!n.ok) throw Error(`Failed to download image: ${n.status}`);
            let r = await n.blob(),
              i = window.URL.createObjectURL(r),
              a = document.createElement(`a`);
            a.href = i;
            let o = V.value[t] || ``,
              s = o
                ? o
                    .substring(0, 20)
                    .replace(/[^\w\s-]/g, ``)
                    .replace(/\s+/g, `-`)
                : `no-prompt`;
            (a.download = `ai-image-${t + 1}-${s}.png`),
              document.body.appendChild(a),
              a.click(),
              document.body.removeChild(a),
              window.URL.revokeObjectURL(i),
              X.success(m(`ai.image.downloadStarted`));
          } catch {
            X.error(m(`ai.image.downloadFailed`));
          }
        }
        async function st(e) {
          try {
            await pe(e), X.success(m(`common.copiedToClipboard`));
          } catch {
            X.error(m(`ai.image.copyFailed`));
          }
        }
        function ct() {
          let e = V.value[G.value];
          e && lt(e);
        }
        async function lt(e) {
          await De(e);
        }
        function ut() {
          G.value > 0 && G.value--;
        }
        function dt() {
          G.value < B.value.length - 1 && G.value++;
        }
        function ft(e) {
          if (v.value)
            try {
              let t = V.value[G.value] || ``,
                n = `![${
                  t.trim()
                    ? t.trim().substring(0, 30).replace(/\n/g, ` `)
                    : m(`ai.image.aiGeneratedAlt`)
                }](${e})`,
                r = v.value.state.selection.main.head;
              v.value.dispatch({
                changes: { from: r, insert: n },
                selection: { anchor: r + n.length }
              }),
                v.value.focus(),
                X.success(m(`ai.image.insertedToEditor`)),
                (F.value = !1);
            } catch {
              X.error(m(`ai.image.insertFailed`));
            }
        }
        let Q = b(``),
          pt = b(null);
        a(Q, async (e) => {
          e && (ie(), await r(), pt.value?.focus());
        });
        function mt(e) {
          e && (Q.value = e);
        }
        function $() {
          Q.value = ``;
        }
        function ht(e) {
          if (!U.value[e]) return m(`common.unknown`);
          let t = U.value[e],
            n = ot - (K.value - t);
          if (n <= 0) return m(`ai.image.expired`);
          let r = Math.floor(n / 6e4),
            i = Math.floor((n % 6e4) / 1e3);
          return r > 0
            ? m(`ai.image.timeRemaining`, { minutes: r, seconds: i })
            : m(`ai.image.secondsRemaining`, { seconds: i });
        }
        function gt(e) {
          if (!U.value[e]) return `text-muted-foreground`;
          let t = U.value[e],
            n = ot - (K.value - t);
          return n <= 0
            ? `text-red-500 font-medium`
            : n < 6e5
              ? `text-orange-500 font-medium`
              : n < 18e5
                ? `text-yellow-600`
                : `text-green-600`;
        }
        return (r, i) => (
          u(),
          T(
            y,
            null,
            [
              e(
                E(ae),
                {
                  open: F.value,
                  'onUpdate:open': (i[10] ||= (e) => (F.value = e))
                },
                {
                  default: S(() => [
                    e(
                      E(oe),
                      {
                        class: `bg-card text-card-foreground flex flex-col w-[95vw] max-h-[90vh] sm:max-h-[85vh] sm:max-w-4xl overflow-y-auto`
                      },
                      {
                        default: S(() => [
                          e(
                            E(P),
                            { class: `space-y-1 flex flex-col items-start` },
                            {
                              default: S(() => [
                                w(`div`, Ne, [
                                  e(E(se), null, {
                                    default: S(() => [
                                      s(n(E(m)(`ai.image.title`)), 1)
                                    ]),
                                    _: 1
                                  }),
                                  e(
                                    E(N),
                                    {
                                      title: I.value
                                        ? E(m)(`ai.image.title`)
                                        : E(m)(`ai.image.configParams`),
                                      'aria-label': I.value
                                        ? E(m)(`ai.image.title`)
                                        : E(m)(`ai.image.configParams`),
                                      variant: `ghost`,
                                      size: `icon`,
                                      onClick: (i[0] ||= (e) =>
                                        (I.value = !I.value))
                                    },
                                    {
                                      default: S(() => [
                                        I.value
                                          ? (u(),
                                            D(E(A), {
                                              key: 0,
                                              class: `h-4 w-4`
                                            }))
                                          : (u(),
                                            D(E(te), {
                                              key: 1,
                                              class: `h-4 w-4`
                                            }))
                                      ]),
                                      _: 1
                                    },
                                    8,
                                    [`title`, `aria-label`]
                                  ),
                                  e(
                                    E(N),
                                    {
                                      title: E(m)(`ai.image.chat`),
                                      'aria-label': E(m)(`ai.image.chat`),
                                      variant: `ghost`,
                                      size: `icon`,
                                      onClick: (i[1] ||= (e) => Te())
                                    },
                                    {
                                      default: S(() => [
                                        e(E(ee), { class: `h-4 w-4` })
                                      ]),
                                      _: 1
                                    },
                                    8,
                                    [`title`, `aria-label`]
                                  ),
                                  e(
                                    E(N),
                                    {
                                      title: E(m)(`ai.image.clearImages`),
                                      'aria-label':
                                        E(m)(`ai.image.clearImages`),
                                      variant: `ghost`,
                                      size: `icon`,
                                      onClick: Ae
                                    },
                                    {
                                      default: S(() => [
                                        e(E(ne), { class: `h-4 w-4` })
                                      ]),
                                      _: 1
                                    },
                                    8,
                                    [`title`, `aria-label`]
                                  )
                                ]),
                                e(
                                  E(ce),
                                  { class: `text-muted-foreground text-sm` },
                                  {
                                    default: S(() => [
                                      s(n(E(m)(`ai.image.description`)), 1)
                                    ]),
                                    _: 1
                                  }
                                )
                              ]),
                              _: 1
                            }
                          ),
                          I.value
                            ? (u(), T(`div`, Pe, [e(Me, { onSaved: we })]))
                            : f(``, !0),
                          !I.value && (L.value || B.value.length > 0)
                            ? (u(),
                              T(`div`, Fe, [
                                w(`div`, Ie, [
                                  L.value
                                    ? (u(),
                                      T(`div`, Le, [
                                        e(E(j), {
                                          class: `h-8 w-8 animate-spin text-primary`
                                        }),
                                        w(
                                          `p`,
                                          Re,
                                          n(E(m)(`ai.image.generating`)),
                                          1
                                        ),
                                        e(
                                          E(N),
                                          {
                                            variant: `outline`,
                                            size: `sm`,
                                            onClick: ke
                                          },
                                          {
                                            default: S(() => [
                                              s(
                                                n(
                                                  E(m)(
                                                    `ai.image.cancelGeneration`
                                                  )
                                                ),
                                                1
                                              )
                                            ]),
                                            _: 1
                                          }
                                        )
                                      ]))
                                    : B.value.length > 0
                                      ? (u(),
                                        T(`div`, ze, [
                                          B.value.length > 1
                                            ? (u(),
                                              T(`div`, Be, [
                                                e(
                                                  E(N),
                                                  {
                                                    variant: `outline`,
                                                    size: `sm`,
                                                    disabled: G.value <= 0,
                                                    onClick: ut
                                                  },
                                                  {
                                                    default: S(() => [
                                                      s(
                                                        n(
                                                          E(m)(
                                                            `ai.image.previous`
                                                          )
                                                        ),
                                                        1
                                                      )
                                                    ]),
                                                    _: 1
                                                  },
                                                  8,
                                                  [`disabled`]
                                                ),
                                                w(
                                                  `span`,
                                                  Ve,
                                                  n(G.value + 1) +
                                                    ` / ` +
                                                    n(B.value.length),
                                                  1
                                                ),
                                                e(
                                                  E(N),
                                                  {
                                                    variant: `outline`,
                                                    size: `sm`,
                                                    disabled:
                                                      G.value >=
                                                      B.value.length - 1,
                                                    onClick: dt
                                                  },
                                                  {
                                                    default: S(() => [
                                                      s(
                                                        n(
                                                          E(m)(`ai.image.next`)
                                                        ),
                                                        1
                                                      )
                                                    ]),
                                                    _: 1
                                                  },
                                                  8,
                                                  [`disabled`]
                                                )
                                              ]))
                                            : f(``, !0),
                                          w(`div`, He, [
                                            w(
                                              `div`,
                                              {
                                                role: `button`,
                                                tabindex: `0`,
                                                class: `relative group cursor-pointer max-w-lg inline-flex justify-center`,
                                                'aria-label': E(m)(
                                                  `ai.image.clickToViewLarge`
                                                ),
                                                onClick: (i[2] ||= (e) =>
                                                  mt(B.value[G.value])),
                                                onKeydown: [
                                                  (i[3] ||= C(
                                                    h(
                                                      (e) =>
                                                        mt(B.value[G.value]),
                                                      [`prevent`]
                                                    ),
                                                    [`enter`]
                                                  )),
                                                  (i[4] ||= C(
                                                    h(
                                                      (e) =>
                                                        mt(B.value[G.value]),
                                                      [`prevent`]
                                                    ),
                                                    [`space`]
                                                  ))
                                                ]
                                              },
                                              [
                                                w(
                                                  `img`,
                                                  {
                                                    src: B.value[G.value],
                                                    alt: ``,
                                                    'aria-hidden': `true`,
                                                    class: `max-w-full h-[300px] object-contain rounded-lg shadow-lg border border-border transition-transform hover:scale-105`
                                                  },
                                                  null,
                                                  8,
                                                  We
                                                ),
                                                w(`div`, Ge, [
                                                  w(
                                                    `div`,
                                                    Ke,
                                                    n(
                                                      E(m)(
                                                        `ai.image.clickToViewLarge`
                                                      )
                                                    ),
                                                    1
                                                  )
                                                ])
                                              ],
                                              40,
                                              Ue
                                            )
                                          ]),
                                          w(`div`, qe, [
                                            w(
                                              `p`,
                                              Je,
                                              n(E(m)(`ai.image.size`)) +
                                                `: ` +
                                                n(E(be)),
                                              1
                                            ),
                                            w(`div`, Ye, [
                                              w(
                                                `span`,
                                                Xe,
                                                n(E(m)(`ai.image.prompt`)) +
                                                  `:`,
                                                1
                                              ),
                                              w(
                                                `span`,
                                                Ze,
                                                n(
                                                  V.value[G.value] ||
                                                    E(m)(`ai.image.noPrompt`)
                                                ),
                                                1
                                              )
                                            ]),
                                            w(`div`, Qe, [
                                              w(
                                                `span`,
                                                $e,
                                                n(
                                                  E(m)(
                                                    `ai.image.remainingValidity`
                                                  )
                                                ) + `:`,
                                                1
                                              ),
                                              w(
                                                `span`,
                                                {
                                                  class: t([
                                                    `ml-1`,
                                                    gt(G.value)
                                                  ])
                                                },
                                                n(ht(G.value)),
                                                3
                                              ),
                                              w(
                                                `span`,
                                                et,
                                                n(
                                                  E(m)(
                                                    `ai.image.downloadReminder`
                                                  )
                                                ),
                                                1
                                              )
                                            ])
                                          ]),
                                          w(`div`, tt, [
                                            e(
                                              E(N),
                                              {
                                                variant: `outline`,
                                                size: `sm`,
                                                class: `flex-shrink-0 bg-background text-xs sm:text-sm`,
                                                onClick: (i[5] ||= (e) =>
                                                  ft(B.value[G.value]))
                                              },
                                              {
                                                default: S(() => [
                                                  e(E(A), {
                                                    class: `h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2`
                                                  }),
                                                  s(
                                                    ` ` +
                                                      n(E(m)(`common.insert`)),
                                                    1
                                                  )
                                                ]),
                                                _: 1
                                              }
                                            ),
                                            e(
                                              E(N),
                                              {
                                                variant: `outline`,
                                                size: `sm`,
                                                class: `flex-shrink-0 bg-background text-xs sm:text-sm`,
                                                onClick: (i[6] ||= (e) =>
                                                  je(B.value[G.value], G.value))
                                              },
                                              {
                                                default: S(() => [
                                                  e(E(k), {
                                                    class: `h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2`
                                                  }),
                                                  s(
                                                    ` ` +
                                                      n(
                                                        E(m)(`common.download`)
                                                      ),
                                                    1
                                                  )
                                                ]),
                                                _: 1
                                              }
                                            ),
                                            e(
                                              E(N),
                                              {
                                                variant: `outline`,
                                                size: `sm`,
                                                class: `flex-shrink-0 bg-background text-xs sm:text-sm`,
                                                onClick: (i[7] ||= (e) =>
                                                  st(B.value[G.value]))
                                              },
                                              {
                                                default: S(() => [
                                                  e(E(O), {
                                                    class: `h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2`
                                                  }),
                                                  s(
                                                    ` ` +
                                                      n(E(m)(`common.copy`)),
                                                    1
                                                  )
                                                ]),
                                                _: 1
                                              }
                                            ),
                                            e(
                                              E(N),
                                              {
                                                variant: `outline`,
                                                size: `sm`,
                                                class: `flex-shrink-0 bg-background text-xs sm:text-sm`,
                                                onClick: ct
                                              },
                                              {
                                                default: S(() => [
                                                  e(E(M), {
                                                    class: `h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2`
                                                  }),
                                                  s(
                                                    ` ` +
                                                      n(
                                                        E(m)(
                                                          `ai.image.regenerate`
                                                        )
                                                      ),
                                                    1
                                                  )
                                                ]),
                                                _: 1
                                              }
                                            )
                                          ])
                                        ]))
                                      : f(``, !0)
                                ])
                              ]))
                            : f(``, !0),
                          I.value
                            ? f(``, !0)
                            : (u(),
                              T(`div`, nt, [
                                w(`div`, rt, [
                                  e(
                                    E(le),
                                    {
                                      modelValue: R.value,
                                      'onUpdate:modelValue': (i[8] ||= (e) =>
                                        (R.value = e)),
                                      placeholder: E(m)(
                                        `ai.image.inputPlaceholder`
                                      ),
                                      rows: `2`,
                                      class: `custom-scroll min-h-16 w-full resize-none border-none bg-transparent p-0 focus-visible:outline-hidden focus:outline-hidden focus-visible:ring-0 focus:ring-0 focus-visible:ring-offset-0 focus:ring-offset-0 focus-visible:ring-transparent focus:ring-transparent`,
                                      onKeydown: Ee
                                    },
                                    null,
                                    8,
                                    [`modelValue`, `placeholder`]
                                  ),
                                  e(
                                    E(N),
                                    {
                                      disabled: !R.value.trim() && !L.value,
                                      size: `icon`,
                                      class: `absolute bottom-3 right-3 rounded-full disabled:opacity-40 bg-primary hover:bg-primary/90 text-primary-foreground`,
                                      'aria-label': L.value
                                        ? E(m)(`common.cancel`)
                                        : E(m)(`ai.image.generate`),
                                      onClick: (i[9] ||= (e) =>
                                        L.value ? ke() : Oe())
                                    },
                                    {
                                      default: S(() => [
                                        L.value
                                          ? (u(),
                                            D(E(j), {
                                              key: 0,
                                              class: `h-4 w-4 animate-spin`
                                            }))
                                          : (u(),
                                            D(E(A), {
                                              key: 1,
                                              class: `h-4 w-4`
                                            }))
                                      ]),
                                      _: 1
                                    },
                                    8,
                                    [`disabled`, `aria-label`]
                                  )
                                ])
                              ]))
                        ]),
                        _: 1
                      }
                    )
                  ]),
                  _: 1
                },
                8,
                [`open`]
              ),
              (u(),
              D(g, { to: `body` }, [
                Q.value
                  ? (u(),
                    T(
                      `div`,
                      {
                        key: 0,
                        ref_key: `previewOverlayRef`,
                        ref: pt,
                        tabindex: `-1`,
                        role: `dialog`,
                        'aria-modal': `true`,
                        'aria-label': E(m)(`ai.image.preview`),
                        class: `fixed inset-0 z-[1000] bg-black/90 flex items-center justify-center`,
                        onClick: [
                          h($, [`self`]),
                          (i[11] ||= h(() => {}, [`stop`]))
                        ],
                        onPointerdown: (i[12] ||= h(() => {}, [`stop`])),
                        onKeydown: C(h($, [`stop`]), [`escape`])
                      },
                      [
                        e(
                          E(N),
                          {
                            variant: `ghost`,
                            size: `icon`,
                            'aria-label': E(m)(`ai.image.closePreview`),
                            title: E(m)(`ai.image.closePreview`),
                            class: `absolute top-4 right-4 text-white hover:bg-white/20 z-10`,
                            onClick: h($, [`stop`])
                          },
                          {
                            default: S(() => [e(E(re), { class: `h-6 w-6` })]),
                            _: 1
                          },
                          8,
                          [`aria-label`, `title`]
                        ),
                        w(
                          `img`,
                          {
                            src: Q.value,
                            alt: E(m)(`ai.image.previewLarge`),
                            class: `max-w-[95vw] max-h-[95vh] object-contain`,
                            onClick: h($, [`stop`])
                          },
                          null,
                          8,
                          at
                        )
                      ],
                      40,
                      it
                    ))
                  : f(``, !0)
              ]))
            ],
            64
          )
        );
      }
    }),
    [[`__scopeId`, `data-v-b5515a36`]]
  );
export { st as default };
