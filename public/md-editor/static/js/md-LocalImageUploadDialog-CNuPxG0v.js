import {
  C as e,
  Ct as t,
  Et as n,
  Q as r,
  S as i,
  T as a,
  U as o,
  V as s,
  _ as c,
  b as l,
  p as u,
  pt as d,
  tt as f,
  v as p,
  x as m,
  xt as h,
  y as g
} from './md-vendor_vue-CF0U36Rj.js';
import { t as ee } from './md-check--todnei8.js';
import { n as te, t as ne } from './md-useImageUploader-0yzkRrqA.js';
import { t as re } from './md-folder-open-BW05zLQu.js';
import { t as _ } from './md-loader-circle-BrwIPq2e.js';
import { o as v } from './md-utils-Buq_bOOn.js';
import { n as y } from './md-button-DxHP6y8J.js';
import { i as ie, n as b, r as x, t as ae } from './md-DialogTitle-MBMDDdKC.js';
import { t as oe } from './md-DialogDescription-BUNqkEmt.js';
import { t as se } from './md-Progress-Dtxs8n_w.js';
import { t as ce } from './md-ui-DJckfwlJ.js';
import { n as le } from './md-vue-i18n--AMuV9Ei.js';
import { n as S } from './md-lib-D7BV6VKb.js';
var C = { key: 0, class: `space-y-4` },
  w = { class: `rounded-md border` },
  T = { class: `flex items-center justify-between border-b px-4 py-2` },
  E = { class: `text-sm font-medium` },
  D = { key: 0, class: `text-xs text-muted-foreground` },
  O = { class: `max-h-48 overflow-auto p-2` },
  k = [`checked`, `aria-label`, `onChange`],
  A = [`title`],
  j = { key: 0, class: `ml-auto shrink-0 text-green-600` },
  M = [`title`],
  N = { key: 1, class: `block` },
  P = { key: 2, class: `flex justify-end pt-2` },
  F = { key: 3, class: `flex items-center justify-between gap-2 pt-2` },
  I = { class: `flex gap-2` },
  L = { key: 4, class: `flex items-center justify-between gap-2 pt-2` },
  ue = { class: `flex gap-2` },
  R = a({
    __name: `LocalImageUploadDialog`,
    setup(a) {
      let { t: R } = le(),
        z = ce(),
        { upload: B } = ne(),
        V = d(!1),
        H = c({
          get: () => z.isShowLocalImageUpload,
          set: (e) => {
            z.isShowLocalImageUpload = e;
          }
        }),
        U = d(new Set()),
        W = d(0),
        G = d({}),
        K = d({}),
        q = d([]),
        J = c(() => {
          let e = 0;
          for (let t of U.value) X(t) && e++;
          return e;
        }),
        de = c(
          () =>
            Object.keys(G.value).length > 0 || Object.keys(K.value).length > 0
        ),
        Y = c(() => {
          let e = Array.from(U.value);
          return e.length > 0 && e.every((e) => G.value[e] && !K.value[e]);
        });
      r(
        () => z.localImageUploadData,
        (e) => {
          e &&
            ((U.value = new Set(e.detectedPaths)),
            (W.value = 0),
            (G.value = {}),
            (K.value = {}),
            (q.value = []));
        },
        { immediate: !0 }
      );
      function fe(e) {
        let t = e.target.files;
        if (t && t.length !== 0) {
          q.value = Array.from(t);
          for (let e of U.value) X(e) || U.value.delete(e);
          for (let e of z.localImageUploadData?.detectedPaths || [])
            X(e) && U.value.add(e);
          e.target.value = ``;
        }
      }
      function X(e) {
        let t = e.split(/[/\\]/).pop().toLowerCase(),
          n = q.value;
        for (let e of n) if (e.name.toLowerCase() === t) return e;
        let r = t.replace(/\.[^.]+$/, ``);
        for (let e of n)
          if (e.name.toLowerCase().replace(/\.[^.]+$/, ``) === r) return e;
      }
      async function Z() {
        if (!z.localImageUploadData) return;
        let e = Array.from(U.value),
          t = e.length;
        if (t === 0) {
          S.warning(R(`localImage.selectAtLeastOne`));
          return;
        }
        let n = e.filter((e) => !X(e));
        if (n.length > 0) {
          S.error(R(`localImage.notFoundInFolder`, { paths: n.join(`, `) }));
          return;
        }
        (W.value = 0), (G.value = {}), (K.value = {}), (V.value = !0);
        let r = new WeakMap();
        for (let n = 0; n < e.length; n++) {
          let i = e[n];
          try {
            let e = X(i),
              t = r.get(e);
            t || ((t = await B(e)), r.set(e, t)), (G.value[i] = t);
          } catch (e) {
            K.value[i] = e.message || R(`localImage.uploadFailed`);
          }
          W.value = Math.round(((n + 1) / t) * 100);
        }
        V.value = !1;
      }
      function Q() {
        if (!z.localImageUploadData) return;
        let e = z.localImageUploadData.markdownContent;
        for (let [t, n] of Object.entries(G.value)) {
          let r = t.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`);
          e = e
            .replace(RegExp(`(!\\[[^\\]]*\\]\\()${r}\\)`, `g`), `$1${n})`)
            .replace(
              RegExp(`(!\\[[^\\]]*\\]\\(\\.\\/)${r}\\)`, `g`),
              `$1${n})`
            );
        }
        (z.localImageUploadData = {
          markdownContent: e,
          detectedPaths: [],
          processed: !0
        }),
          (H.value = !1);
      }
      function $() {
        (z.localImageUploadData &&= {
          ...z.localImageUploadData,
          processed: !0,
          skipUpload: !0
        }),
          (H.value = !1);
      }
      function pe(e) {
        e || ((H.value = !1), (z.localImageUploadData = null));
      }
      return (r, a) => (
        s(),
        g(
          h(ie),
          { open: h(H), 'onUpdate:open': pe },
          {
            default: f(() => [
              e(
                h(x),
                { class: `sm:max-w-lg` },
                {
                  default: f(() => [
                    e(h(b), null, {
                      default: f(() => [
                        e(h(ae), null, {
                          default: f(() => [i(n(h(R)(`localImage.title`)), 1)]),
                          _: 1
                        }),
                        e(h(oe), null, {
                          default: f(() => [
                            i(n(h(R)(`localImage.description`)), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    h(z).localImageUploadData
                      ? (s(),
                        m(`div`, C, [
                          p(`div`, w, [
                            p(`div`, T, [
                              p(
                                `span`,
                                E,
                                n(
                                  h(R)(`localImage.detectedCount`, {
                                    count:
                                      h(z).localImageUploadData.detectedPaths
                                        .length
                                  })
                                ),
                                1
                              ),
                              h(q).length > 0
                                ? (s(),
                                  m(
                                    `span`,
                                    D,
                                    n(
                                      h(R)(`localImage.matchedCount`, {
                                        matched: h(J),
                                        total: h(U).size
                                      })
                                    ),
                                    1
                                  ))
                                : l(``, !0)
                            ]),
                            p(`div`, O, [
                              (s(!0),
                              m(
                                u,
                                null,
                                o(
                                  h(z).localImageUploadData.detectedPaths,
                                  (r) => (
                                    s(),
                                    m(
                                      `div`,
                                      {
                                        key: r,
                                        class: t([
                                          `flex items-center gap-2 rounded px-2 py-1.5 text-xs`,
                                          {
                                            'bg-primary/5': h(U).has(r),
                                            'text-muted-foreground':
                                              !h(U).has(r)
                                          }
                                        ])
                                      },
                                      [
                                        p(
                                          `input`,
                                          {
                                            type: `checkbox`,
                                            checked: h(U).has(r),
                                            'aria-label': r,
                                            class: `h-3.5 w-3.5 shrink-0 accent-primary`,
                                            onChange: (e) =>
                                              h(U).has(r)
                                                ? h(U).delete(r)
                                                : h(U).add(r)
                                          },
                                          null,
                                          40,
                                          k
                                        ),
                                        e(h(te), {
                                          class: `h-3.5 w-3.5 shrink-0`
                                        }),
                                        p(
                                          `span`,
                                          { class: `truncate`, title: r },
                                          n(r),
                                          9,
                                          A
                                        ),
                                        h(G)[r]
                                          ? (s(),
                                            m(`span`, j, [
                                              e(h(ee), { class: `h-3.5 w-3.5` })
                                            ]))
                                          : h(K)[r]
                                            ? (s(),
                                              m(
                                                `span`,
                                                {
                                                  key: 1,
                                                  class: `ml-auto shrink-0 text-destructive`,
                                                  title: h(K)[r]
                                                },
                                                [
                                                  e(h(v), {
                                                    class: `h-3.5 w-3.5`
                                                  })
                                                ],
                                                8,
                                                M
                                              ))
                                            : l(``, !0)
                                      ],
                                      2
                                    )
                                  )
                                ),
                                128
                              ))
                            ])
                          ]),
                          h(V) || h(W) > 0
                            ? (s(),
                              g(
                                h(se),
                                { key: 0, 'model-value': h(W), class: `h-1.5` },
                                null,
                                8,
                                [`model-value`]
                              ))
                            : l(``, !0),
                          h(Y)
                            ? l(``, !0)
                            : (s(),
                              m(`label`, N, [
                                p(
                                  `input`,
                                  {
                                    type: `file`,
                                    webkitdirectory: ``,
                                    multiple: ``,
                                    accept: `image/*`,
                                    class: `hidden`,
                                    onChange: fe
                                  },
                                  null,
                                  32
                                ),
                                e(
                                  h(y),
                                  {
                                    variant: `outline`,
                                    class: `w-full`,
                                    as: `span`
                                  },
                                  {
                                    default: f(() => [
                                      e(h(re), { class: `mr-2 h-4 w-4` }),
                                      i(
                                        ` ` +
                                          n(
                                            h(q).length > 0
                                              ? h(R)(
                                                  `localImage.folderSelected`,
                                                  { count: h(q).length }
                                                )
                                              : h(R)(`localImage.selectFolder`)
                                          ),
                                        1
                                      )
                                    ]),
                                    _: 1
                                  }
                                )
                              ])),
                          h(Y)
                            ? (s(),
                              m(`div`, P, [
                                e(
                                  h(y),
                                  { onClick: Q },
                                  {
                                    default: f(() => [
                                      i(n(h(R)(`common.done`)), 1)
                                    ]),
                                    _: 1
                                  }
                                )
                              ]))
                            : h(de)
                              ? (s(),
                                m(`div`, F, [
                                  e(
                                    h(y),
                                    {
                                      variant: `link`,
                                      class: `px-2 text-muted-foreground`,
                                      onClick: $
                                    },
                                    {
                                      default: f(() => [
                                        i(n(h(R)(`common.skip`)), 1)
                                      ]),
                                      _: 1
                                    }
                                  ),
                                  p(`div`, I, [
                                    Object.keys(h(G)).length > 0
                                      ? (s(),
                                        g(
                                          h(y),
                                          { key: 0, onClick: Q },
                                          {
                                            default: f(() => [
                                              i(n(h(R)(`common.done`)), 1)
                                            ]),
                                            _: 1
                                          }
                                        ))
                                      : l(``, !0),
                                    e(
                                      h(y),
                                      { variant: `outline`, onClick: Z },
                                      {
                                        default: f(() => [
                                          i(n(h(R)(`localImage.reupload`)), 1)
                                        ]),
                                        _: 1
                                      }
                                    )
                                  ])
                                ]))
                              : (s(),
                                m(`div`, L, [
                                  e(
                                    h(y),
                                    {
                                      variant: `link`,
                                      class: `px-2 text-muted-foreground`,
                                      onClick: $
                                    },
                                    {
                                      default: f(() => [
                                        i(n(h(R)(`common.skip`)), 1)
                                      ]),
                                      _: 1
                                    }
                                  ),
                                  p(`div`, ue, [
                                    e(
                                      h(y),
                                      {
                                        disabled:
                                          h(V) || h(U).size === 0 || h(J) === 0,
                                        onClick: Z
                                      },
                                      {
                                        default: f(() => [
                                          h(V)
                                            ? (s(),
                                              g(h(_), {
                                                key: 0,
                                                class: `mr-2 h-4 w-4 animate-spin`
                                              }))
                                            : l(``, !0),
                                          i(
                                            ` ` +
                                              n(
                                                h(V)
                                                  ? h(R)(`common.uploading`)
                                                  : h(R)(
                                                      `localImage.uploadImages`
                                                    )
                                              ),
                                            1
                                          )
                                        ]),
                                        _: 1
                                      },
                                      8,
                                      [`disabled`]
                                    )
                                  ])
                                ]))
                        ]))
                      : l(``, !0)
                  ]),
                  _: 1
                }
              )
            ]),
            _: 1
          },
          8,
          [`open`]
        )
      );
    }
  });
export { R as default };
