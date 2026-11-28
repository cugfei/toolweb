import { i as e, n as t, r as n, t as r } from './md-DialogTitle-MBMDDdKC.js';
import { i, n as a, r as ee, t as te } from './md-TabsTrigger-Crheo28K.js';
import { n as o } from './md-button-DxHP6y8J.js';
import { t as s } from './md-Input-DNsKHqCG.js';
import { t as c } from './md-DialogDescription-BUNqkEmt.js';
import {
  C as l,
  Ct as u,
  Et as d,
  F as ne,
  Q as f,
  S as p,
  T as m,
  V as h,
  b as g,
  ct as _,
  d as v,
  pt as y,
  r as b,
  tt as x,
  u as S,
  v as C,
  x as w,
  xt as T,
  y as E
} from './md-vendor_vue-CF0U36Rj.js';
import { t as re } from './md-file-text-D9GJKf36.js';
import { t as ie } from './md-globe-CXID2Zts.js';
import { t as ae } from './md-loader-circle-BrwIPq2e.js';
import { t as oe } from './md-upload-eVNp-vKw.js';
import { n as D } from './md-post-ws792sXI.js';
import { t as O } from './md-ui-DJckfwlJ.js';
import { n as k } from './md-vue-i18n--AMuV9Ei.js';
import { a as A } from './md-vendor_vueuse-CwiAAC_a.js';
import { n as j } from './md-lib-D7BV6VKb.js';
var M = { class: `inline-flex items-center` },
  N = { class: `inline-flex items-center` },
  se = { class: `text-sm text-muted-foreground` },
  ce = { class: `mt-1 text-xs text-muted-foreground/70` },
  le = { class: `space-y-4` },
  ue = { class: `space-y-2` },
  P = { key: 0, class: `text-xs text-destructive` },
  F = { key: 1, class: `text-xs text-muted-foreground` },
  I = { class: `text-center text-xs text-muted-foreground/60` },
  L = `https://anything-md.doocs.org/`,
  R = m({
    __name: `ImportMarkdownDialog`,
    setup(m) {
      let { t: R } = k(),
        z = D(),
        B = O(),
        { isShowImportMdDialog: V } = b(B),
        H = y(`file`);
      function de(e) {
        let t = /!\[[^\]]*\]\((?!https?:\/\/|data:)([^)]+)\)/g,
          n = new Set(),
          r = t.exec(e);
        for (; r != null; ) {
          let i = r[1].trim();
          i && n.add(i), (r = t.exec(e));
        }
        return Array.from(n);
      }
      async function U(e, t) {
        let n = de(t);
        n.length === 0
          ? (z.addPost(e), z.updatePostContent(z.currentPostId, t), $())
          : ((B.localImageUploadData = {
              markdownContent: t,
              detectedPaths: n
            }),
            (B.isShowLocalImageUpload = !0),
            await new Promise((n) => {
              let r = f(
                () => B.localImageUploadData,
                (i) => {
                  i &&
                    i.processed &&
                    (r(),
                    i.skipUpload
                      ? (z.addPost(e), z.updatePostContent(z.currentPostId, t))
                      : (z.addPost(e),
                        z.updatePostContent(
                          z.currentPostId,
                          i.markdownContent
                        )),
                    $(),
                    n());
                }
              );
            }),
            (B.localImageUploadData = null));
      }
      let W = y(``),
        G = y(!1),
        K = y(``),
        q = null;
      function fe(e) {
        try {
          let { pathname: t } = new URL(e);
          return /\.(?:md|markdown|txt)$/i.test(t);
        } catch {
          return !1;
        }
      }
      async function pe(e, t) {
        let n = await fetch(e, { signal: t });
        if (!n.ok)
          throw Error(
            R(`importMd.requestFailed`, {
              status: n.status,
              statusText: n.statusText
            })
          );
        let r = await n.text();
        if (!r.trim()) throw Error(R(`importMd.contentEmpty`));
        return r;
      }
      async function me(e, t) {
        let n = await fetch(L, {
          method: `POST`,
          headers: { 'Content-Type': `application/json` },
          body: JSON.stringify({ url: e }),
          signal: t
        });
        if (!n.ok)
          throw Error(
            R(`importMd.requestFailed`, {
              status: n.status,
              statusText: n.statusText
            })
          );
        let r = await n.json();
        if (t.aborted) throw new DOMException(``, `AbortError`);
        if (!r.success) throw Error(r.error || R(`importMd.convertFailed`));
        let i = r.markdown?.trim();
        if (!i) throw Error(R(`importMd.convertResultEmpty`));
        return i;
      }
      async function J() {
        let e = W.value.trim();
        if (!e) {
          K.value = R(`importMd.urlRequired`);
          return;
        }
        if (!URL.canParse(e) || !/^https?:\/\//i.test(e)) {
          K.value = R(`importMd.urlInvalid`);
          return;
        }
        (K.value = ``), (G.value = !0), q?.abort(), (q = new AbortController());
        let { signal: t } = q;
        try {
          let n = fe(e) ? await pe(e, t) : await me(e, t);
          await U(
            (() => {
              try {
                let { pathname: t } = new URL(e);
                return (
                  t.split(`/`).filter(Boolean).pop() || `untitled`
                ).replace(/\.(md|markdown|txt)$/i, ``);
              } catch {
                return `untitled`;
              }
            })(),
            n
          );
        } catch (e) {
          if (e.name === `AbortError`) return;
          K.value = e.message || R(`importMd.importFailed`);
        } finally {
          G.value = !1;
        }
      }
      let Y = y(!1),
        {
          open: X,
          reset: he,
          onChange: ge
        } = A({ accept: `.md,.markdown,.txt`, multiple: !0 });
      ge((e) => {
        e != null && e.length !== 0 && Q(Array.from(e));
      });
      function Z(e) {
        e.preventDefault(), (Y.value = !1);
        let t = e.dataTransfer?.files;
        if (!t || t.length === 0) return;
        let n = Array.from(t).filter((e) =>
          e.name.match(/\.(md|markdown|txt)$/i)
        );
        n.length === 0 ? j.error(R(`importMd.dropInvalid`)) : Q(n);
      }
      function _e(e) {
        return new Promise((t) => {
          let n = new FileReader();
          n.readAsText(e, `UTF-8`),
            (n.onload = (e) => {
              t(e.target?.result || ``);
            }),
            (n.onerror = () => t(``));
        });
      }
      async function Q(e) {
        let t = (
          await Promise.all(
            e.map(async (e) => ({ file: e, content: await _e(e) }))
          )
        ).filter((e) => e.content.trim());
        if (t.length !== 0) {
          for (let { file: e, content: n } of t)
            await U(e.name.replace(/\.(md|markdown|txt)$/i, ``), n);
          t.length > 0 &&
            j.success(
              t.length === 1
                ? R(`importMd.importedOne`)
                : R(`importMd.importedBatch`, { count: t.length })
            );
        }
      }
      function $() {
        q?.abort(),
          (q = null),
          (V.value = !1),
          (W.value = ``),
          (K.value = ``),
          (G.value = !1),
          (Y.value = !1),
          he();
      }
      function ve(e) {
        e || $();
      }
      return (
        f(V, (e) => {
          if (!e || !B.importMdOpenUrl) return;
          let t = B.importMdOpenUrl;
          (B.importMdOpenUrl = null),
            (W.value = t),
            (H.value = `url`),
            (K.value = ``),
            ne(() => J());
        }),
        (ne, f) => {
          let m = r,
            y = c,
            b = t,
            D = te,
            O = a,
            k = ee,
            A = s,
            j = o,
            L = i,
            z = n,
            B = e;
          return (
            h(),
            E(
              B,
              { open: T(V), 'onUpdate:open': ve },
              {
                default: x(() => [
                  l(
                    z,
                    { class: `sm:max-w-xl` },
                    {
                      default: x(() => [
                        l(b, null, {
                          default: x(() => [
                            l(m, null, {
                              default: x(() => [
                                p(d(T(R)(`importMd.title`)), 1)
                              ]),
                              _: 1
                            }),
                            l(y, null, {
                              default: x(() => [
                                p(d(T(R)(`importMd.description`)), 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        l(
                          L,
                          {
                            modelValue: T(H),
                            'onUpdate:modelValue': (f[7] ||= (e) =>
                              _(H) ? (H.value = e) : null),
                            class: `w-full`
                          },
                          {
                            default: x(() => [
                              l(
                                O,
                                { class: `grid w-full grid-cols-2` },
                                {
                                  default: x(() => [
                                    l(
                                      D,
                                      { value: `file` },
                                      {
                                        default: x(() => [
                                          C(`span`, M, [
                                            l(T(oe), {
                                              class: `mr-2 size-4 shrink-0`
                                            }),
                                            p(
                                              ` ` +
                                                d(T(R)(`importMd.localFile`)),
                                              1
                                            )
                                          ])
                                        ]),
                                        _: 1
                                      }
                                    ),
                                    l(
                                      D,
                                      { value: `url` },
                                      {
                                        default: x(() => [
                                          C(`span`, N, [
                                            l(T(ie), {
                                              class: `mr-2 size-4 shrink-0`
                                            }),
                                            p(
                                              ` ` +
                                                d(T(R)(`importMd.networkUrl`)),
                                              1
                                            )
                                          ])
                                        ]),
                                        _: 1
                                      }
                                    )
                                  ]),
                                  _: 1
                                }
                              ),
                              l(
                                k,
                                { value: `file`, class: `mt-4` },
                                {
                                  default: x(() => [
                                    C(
                                      `div`,
                                      {
                                        role: `button`,
                                        tabindex: `0`,
                                        class: u([
                                          `relative flex h-40 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed transition-colors`,
                                          {
                                            'border-primary bg-primary/5': T(Y),
                                            'border-muted-foreground/25 hover:border-muted-foreground/50':
                                              !T(Y)
                                          }
                                        ]),
                                        onClick: (f[0] ||= (e) => T(X)()),
                                        onKeydown: [
                                          (f[1] ||= S(
                                            v((e) => T(X)(), [`prevent`]),
                                            [`enter`]
                                          )),
                                          (f[2] ||= S(
                                            v((e) => T(X)(), [`prevent`]),
                                            [`space`]
                                          ))
                                        ],
                                        onDragover: (f[3] ||= v(
                                          (e) => (Y.value = !0),
                                          [`prevent`]
                                        )),
                                        onDragleave: (f[4] ||= v(
                                          (e) => (Y.value = !1),
                                          [`prevent`]
                                        )),
                                        onDrop: Z
                                      },
                                      [
                                        l(T(re), {
                                          class: `mb-3 size-10 text-muted-foreground`
                                        }),
                                        C(
                                          `p`,
                                          se,
                                          d(T(R)(`importMd.dropHint`)),
                                          1
                                        ),
                                        C(
                                          `p`,
                                          ce,
                                          d(T(R)(`importMd.formatHint`)),
                                          1
                                        )
                                      ],
                                      34
                                    )
                                  ]),
                                  _: 1
                                }
                              ),
                              l(
                                k,
                                { value: `url`, class: `mt-4` },
                                {
                                  default: x(() => [
                                    C(`div`, le, [
                                      C(`div`, ue, [
                                        l(
                                          A,
                                          {
                                            modelValue: T(W),
                                            'onUpdate:modelValue': (f[5] ||= (
                                              e
                                            ) => (_(W) ? (W.value = e) : null)),
                                            placeholder: T(R)(
                                              `importMd.urlPlaceholder`
                                            ),
                                            class: u({
                                              'border-destructive': T(K)
                                            }),
                                            onKeydown: S(J, [`enter`]),
                                            onInput: (f[6] ||= (e) =>
                                              (K.value = ``))
                                          },
                                          null,
                                          8,
                                          [`modelValue`, `placeholder`, `class`]
                                        ),
                                        T(K)
                                          ? (h(), w(`p`, P, d(T(K)), 1))
                                          : (h(),
                                            w(
                                              `p`,
                                              F,
                                              d(T(R)(`importMd.urlHint`)),
                                              1
                                            ))
                                      ]),
                                      l(
                                        j,
                                        {
                                          class: `w-full`,
                                          disabled: T(G) || !T(W).trim(),
                                          onClick: J
                                        },
                                        {
                                          default: x(() => [
                                            T(G)
                                              ? (h(),
                                                E(T(ae), {
                                                  key: 0,
                                                  class: `mr-2 size-4 animate-spin`
                                                }))
                                              : g(``, !0),
                                            p(
                                              ` ` +
                                                d(
                                                  T(G)
                                                    ? T(R)(`importMd.importing`)
                                                    : T(R)(`common.import`)
                                                ),
                                              1
                                            )
                                          ]),
                                          _: 1
                                        },
                                        8,
                                        [`disabled`]
                                      ),
                                      C(`p`, I, [
                                        p(
                                          d(T(R)(`importMd.poweredBy`)) + ` `,
                                          1
                                        ),
                                        (f[8] ||= C(
                                          `a`,
                                          {
                                            href: `https://github.com/doocs/anything-md`,
                                            target: `_blank`,
                                            rel: `noopener noreferrer`,
                                            class: `underline hover:text-muted-foreground`
                                          },
                                          `Anything-MD`,
                                          -1
                                        )),
                                        p(
                                          ` ` +
                                            d(
                                              T(R)(`importMd.conversionService`)
                                            ),
                                          1
                                        )
                                      ])
                                    ])
                                  ]),
                                  _: 1
                                }
                              )
                            ]),
                            _: 1
                          },
                          8,
                          [`modelValue`]
                        )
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
      );
    }
  });
export { R as default };
