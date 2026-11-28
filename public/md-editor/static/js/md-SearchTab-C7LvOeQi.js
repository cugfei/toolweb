import { t as e } from './md-Input-DNsKHqCG.js';
import { n as t } from './md-button-DxHP6y8J.js';
import {
  C as n,
  Ct as r,
  Et as i,
  F as a,
  K as o,
  Q as s,
  R as c,
  T as l,
  V as u,
  _ as d,
  b as f,
  c as p,
  ct as m,
  i as ee,
  nt as te,
  p as h,
  pt as g,
  tt as _,
  v,
  x as y,
  xt as b,
  y as x,
  z as ne
} from './md-vendor_vue-CF0U36Rj.js';
import {
  _t as S,
  nt as C,
  rt as w,
  vt as T
} from './md-codemirror-B8fi9Swn.js';
import { t as E } from './md-createLucideIcon-jRURjY92.js';
import { t as D } from './md-chevron-down-CAAAvK2w.js';
import { t as re } from './md-chevron-right-D2EVNT7f.js';
import { t as ie } from './md-chevron-up-CHz6ElzU.js';
import { n as ae, t as oe } from './md-replace-all-Gpf8kj3n.js';
import { t as se } from './md-replace-M6bawGcN.js';
import { o as ce } from './md-utils-Buq_bOOn.js';
import { n as le } from './md-vue-i18n--AMuV9Ei.js';
import { u as ue } from './md-vendor_vueuse-CwiAAC_a.js';
import { t as O } from './md-_plugin-vue_export-helper-BDNMzG2s.js';
var de = E({
    name: `case-sensitive`,
    size: 24,
    node: [
      [
        `path`,
        { d: `m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16`, key: `d5nyq2` }
      ],
      [`path`, { d: `M22 9v7`, key: `pvm9v3` }],
      [`path`, { d: `M3.304 13h6.392`, key: `1q3zxz` }],
      [`circle`, { cx: `18.5`, cy: `12.5`, r: `3.5`, key: `z97x68` }]
    ]
  }),
  fe = E({
    name: `whole-word`,
    size: 24,
    node: [
      [`circle`, { cx: `7`, cy: `12`, r: `3`, key: `12clwm` }],
      [`path`, { d: `M10 9v6`, key: `17i7lo` }],
      [`circle`, { cx: `17`, cy: `12`, r: `3`, key: `gl7c2s` }],
      [`path`, { d: `M14 7v8`, key: `dl84cr` }],
      [
        `path`,
        { d: `M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1`, key: `lt2kga` }
      ]
    ]
  });
function k(e) {
  let t = [];
  for (let n = 0; n < e.length; n++) {
    let r = e[n].toLowerCase().length;
    for (let e = 0; e < r; e++) t.push(n);
  }
  return t;
}
function pe(e, t, n, r, i) {
  let a = [];
  if (!t) return a;
  let o = e.doc.lineAt(n),
    s = i ? t : t.toLowerCase();
  return (
    e
      .sliceDoc(n, r)
      .split(
        `
`
      )
      .forEach((e, t) => {
        let r = i ? e : e.toLowerCase(),
          c = r.length === e.length ? void 0 : k(e),
          l = o.number - 1 + t,
          u = t === 0 ? n - o.from : 0,
          d = r.indexOf(s);
        for (; d !== -1; ) {
          let e = d + s.length - 1,
            t = c?.[e] ?? e;
          a.push([
            { line: l, ch: u + (c?.[d] ?? d) },
            { line: l, ch: u + t + 1 }
          ]);
          let n = e + 1;
          for (; c?.[n] === t; ) n++;
          d = r.indexOf(s, n);
        }
      }),
    a
  );
}
var me = {
    class: `grid min-w-0 flex-1 grid-cols-[1fr_auto] items-center gap-0.5`
  },
  he = { class: `relative min-w-0` },
  ge = {
    class: `absolute right-1 top-1/2 flex -translate-y-1/2 items-center gap-0.5`
  },
  _e = { class: `flex items-center gap-1` },
  ve = { class: `w-10 select-none text-center text-xs` },
  ye = [`placeholder`],
  A = { class: `flex items-start gap-1 mt-0.5 self-start` },
  j = O(
    l({
      __name: `SearchTab`,
      props: { editorView: {} },
      setup(l, { expose: E }) {
        let O = l,
          { t: k } = le(),
          j = g(!1),
          M = g(null),
          N = g(``),
          P = g(!1),
          F = g(!1),
          I = g(!1),
          L = g(0),
          R = g(!1),
          z = g(``),
          B = g(null),
          V = g([]),
          H = d(() => V.value.length),
          U = d(() => ($() ? V.value[L.value] : null)),
          W = S.define(),
          G = T.define({
            create() {
              return C.none;
            },
            update(e, t) {
              for (let e of t.effects) if (e.is(W)) return e.value;
              return e;
            },
            provide: (e) => w.decorations.from(e)
          });
        c(() => {
          O.editorView.state.field(G, !1) ||
            O.editorView.dispatch({ effects: S.appendConfig.of(G) });
        }),
          s([N, P, F, I], () => {
            ue(() => {
              (V.value = []), N.value === `` ? K() : ((L.value = 0), J());
            }, 300)();
          }),
          s([L, V], () => {
            q();
          }),
          s(j, async () => {
            j.value
              ? (q(),
                await a(),
                setTimeout(() => {
                  M.value?.focus(), M.value?.select();
                }, 0))
              : (K(), (R.value = !1), (I.value = !1), (B.value = null));
          });
        function K() {
          O.editorView.dispatch({ effects: W.of(C.none) });
        }
        function q() {
          let e = [];
          V.value.forEach((t, n) => {
            let r = t[0],
              i = t[1],
              a = O.editorView.state.doc.line(r.line + 1),
              o = O.editorView.state.doc.line(i.line + 1),
              s = a.from + r.ch,
              c = o.from + i.ch,
              l = n === L.value,
              u = C.mark({
                class: l ? `cm-searchMatch-selected` : `cm-searchMatch`
              });
            e.push(u.range(s, c));
          });
          let t = C.set(e, !0);
          if (
            (O.editorView.dispatch({ effects: W.of(t) }), V.value[L.value]?.[0])
          ) {
            let e = V.value[L.value][0],
              t = O.editorView.state.doc.line(e.line + 1).from + e.ch;
            O.editorView.dispatch({
              selection: { anchor: t, head: t },
              scrollIntoView: !0
            });
          }
        }
        function J() {
          if (!N.value || !j.value) return;
          let e = 0,
            t = O.editorView.state.doc.length;
          I.value && B.value && ((e = B.value.from), (t = B.value.to));
          let n = N.value,
            r = [];
          if (n) {
            if (P.value)
              try {
                let i = O.editorView.state.sliceDoc(e, t),
                  a = `gm${F.value ? `` : `i`}`,
                  o = new RegExp(n, a),
                  s;
                for (; (s = o.exec(i)), s !== null; ) {
                  if (s[0].length === 0) {
                    o.lastIndex++;
                    continue;
                  }
                  let t = s.index + e,
                    n = s.index + s[0].length + e,
                    i = O.editorView.state.doc.lineAt(t),
                    a = O.editorView.state.doc.lineAt(n);
                  r.push([
                    { line: i.number - 1, ch: t - i.from },
                    { line: a.number - 1, ch: n - a.from }
                  ]);
                }
              } catch (e) {
                console.warn(`Invalid Regex`, e);
              }
            else r = pe(O.editorView.state, n, e, t, F.value);
          }
          (V.value = r),
            V.value.length > 0 &&
              L.value >= V.value.length &&
              (L.value = V.value.length - 1);
        }
        function Y() {
          $() && (L.value = (L.value + 1) % H.value);
        }
        function be() {
          $() && (L.value = (L.value - 1 + H.value) % H.value);
        }
        function xe() {
          R.value = !R.value;
        }
        function Se() {
          P.value = !P.value;
        }
        function Ce() {
          F.value = !F.value;
        }
        function X() {
          if (I.value) B.value = null;
          else {
            let e = O.editorView.state.selection.main;
            e.empty
              ? (B.value = { from: 0, to: O.editorView.state.doc.length })
              : (B.value = { from: e.from, to: e.to });
          }
          I.value = !I.value;
        }
        function we() {
          j.value = !1;
        }
        function Te(e) {
          e.key === `Enter` && (Y(), e.preventDefault());
        }
        function Ee(e) {
          e.key === `Enter` &&
            !e.shiftKey &&
            !e.isComposing &&
            (e.preventDefault(), Z());
        }
        function De(e) {
          let t = e.target;
          t.value.includes(`
`)
            ? ((t.style.height = `auto`),
              (t.style.height = `${Math.min(150, t.scrollHeight)}px`))
            : (t.style.height = `28px`);
        }
        function Z() {
          if (!$() || !U.value) return;
          let e = U.value[0],
            t = U.value[1],
            n = O.editorView.state.doc.line(e.line + 1),
            r = O.editorView.state.doc.line(t.line + 1),
            i = n.from + e.ch,
            a = r.from + t.ch,
            o = z.value;
          if (P.value)
            try {
              o = O.editorView.state
                .sliceDoc(i, a)
                .replace(new RegExp(N.value, `gm`), z.value);
            } catch (e) {
              console.warn(`Invalid Regex Replacement`, e);
            }
          O.editorView.dispatch({
            changes: { from: i, to: a, insert: o },
            selection: { anchor: i + o.length }
          }),
            J();
        }
        function Oe() {
          if (!$() || !U.value) return;
          let e = [...V.value]
            .sort((e, t) =>
              e[0].line === t[0].line
                ? t[0].ch - e[0].ch
                : t[0].line - e[0].line
            )
            .map((e) => {
              let t = e[0],
                n = e[1],
                r = O.editorView.state.doc.line(t.line + 1),
                i = O.editorView.state.doc.line(n.line + 1),
                a = r.from + t.ch,
                o = i.from + n.ch,
                s = z.value;
              if (P.value)
                try {
                  s = O.editorView.state
                    .sliceDoc(a, o)
                    .replace(new RegExp(N.value, `gm`), z.value);
                } catch (e) {
                  console.warn(`Invalid Regex Replacement`, e);
                }
              return { from: a, to: o, insert: s };
            });
          O.editorView.dispatch({ changes: e }), J();
        }
        function Q(e) {
          if (((I.value = e), !e)) {
            B.value = null;
            return;
          }
          let t = O.editorView.state.selection.main;
          B.value = { from: t.from, to: t.to };
        }
        function ke(e, t = !1) {
          (N.value = e),
            Q(t),
            j.value
              ? setTimeout(() => {
                  M.value?.focus(), M.value?.select();
                }, 0)
              : (j.value = !0);
        }
        function Ae(e, t = !1) {
          (N.value = e),
            Q(t),
            (R.value = !0),
            j.value
              ? setTimeout(() => {
                  M.value?.focus(), M.value?.select();
                }, 0)
              : (j.value = !0);
        }
        ne(() => {
          K();
        });
        function $() {
          return H.value > 0;
        }
        return (
          E({
            showSearchTab: j,
            searchWord: N,
            setSearchWord: ke,
            setSearchWithReplace: Ae,
            showReplace: R
          }),
          (a, s) => {
            let c = t,
              l = e;
            return (
              u(),
              x(
                ee,
                { name: `slide-down` },
                {
                  default: _(() => [
                    b(j)
                      ? (u(),
                        y(
                          `div`,
                          {
                            key: 0,
                            class: r([
                              `bg-background absolute right-0 top-0 z-50 flex max-w-[calc(100%-1rem)] gap-1 rounded-lg border px-2 py-1 shadow-md transition-all`,
                              b(R) ? `items-start` : `items-center`
                            ])
                          },
                          [
                            n(
                              c,
                              {
                                variant: `ghost`,
                                title: b(k)(`search.toggleReplace`),
                                'aria-label': b(k)(`search.toggleReplace`),
                                class: `h-7 w-5 flex items-center justify-center p-0`,
                                onClick: xe
                              },
                              {
                                default: _(() => [
                                  (u(),
                                  x(o(b(R) ? b(D) : b(re)), {
                                    class: `h-3.5 w-3.5`
                                  }))
                                ]),
                                _: 1
                              },
                              8,
                              [`title`, `aria-label`]
                            ),
                            v(`div`, me, [
                              v(`div`, he, [
                                n(
                                  l,
                                  {
                                    ref_key: `searchInputRef`,
                                    ref: M,
                                    modelValue: b(N),
                                    'onUpdate:modelValue': (s[0] ||= (e) =>
                                      m(N) ? (N.value = e) : null),
                                    placeholder: b(k)(`search.find`),
                                    class: `h-7 w-full min-w-0 pr-16 text-sm`,
                                    onKeydown: Te
                                  },
                                  null,
                                  8,
                                  [`modelValue`, `placeholder`]
                                ),
                                v(`div`, ge, [
                                  n(
                                    c,
                                    {
                                      variant: `ghost`,
                                      size: `xs`,
                                      title: b(k)(`search.caseSensitive`),
                                      'aria-label':
                                        b(k)(`search.caseSensitive`),
                                      class: r([
                                        `h-5 w-5 p-0`,
                                        { 'bg-accent': b(F) }
                                      ]),
                                      onClick: Ce
                                    },
                                    {
                                      default: _(() => [
                                        n(b(de), { class: `h-3 w-3` })
                                      ]),
                                      _: 1
                                    },
                                    8,
                                    [`title`, `aria-label`, `class`]
                                  ),
                                  n(
                                    c,
                                    {
                                      variant: `ghost`,
                                      size: `xs`,
                                      title: b(k)(`search.regex`),
                                      'aria-label': b(k)(`search.regex`),
                                      class: r([
                                        `h-5 w-5 p-0`,
                                        { 'bg-accent': b(P) }
                                      ]),
                                      onClick: Se
                                    },
                                    {
                                      default: _(() => [
                                        n(b(ae), { class: `h-3 w-3` })
                                      ]),
                                      _: 1
                                    },
                                    8,
                                    [`title`, `aria-label`, `class`]
                                  ),
                                  n(
                                    c,
                                    {
                                      variant: `ghost`,
                                      size: `xs`,
                                      title: b(k)(`search.findInSelection`),
                                      'aria-label': b(k)(
                                        `search.findInSelection`
                                      ),
                                      class: r([
                                        `h-5 w-5 p-0`,
                                        { 'bg-accent': b(I) }
                                      ]),
                                      onClick: X
                                    },
                                    {
                                      default: _(() => [
                                        n(b(fe), { class: `h-3 w-3` })
                                      ]),
                                      _: 1
                                    },
                                    8,
                                    [`title`, `aria-label`, `class`]
                                  )
                                ])
                              ]),
                              v(`div`, _e, [
                                v(
                                  `span`,
                                  ve,
                                  i(b(H) ? b(L) + 1 : 0) + `/` + i(b(H)),
                                  1
                                ),
                                n(
                                  c,
                                  {
                                    variant: `ghost`,
                                    size: `xs`,
                                    title: b(k)(`search.previous`),
                                    'aria-label': b(k)(`search.previous`),
                                    class: `h-6 w-6 p-0`,
                                    onClick: be
                                  },
                                  {
                                    default: _(() => [
                                      n(b(ie), { class: `h-3 w-3` })
                                    ]),
                                    _: 1
                                  },
                                  8,
                                  [`title`, `aria-label`]
                                ),
                                n(
                                  c,
                                  {
                                    variant: `ghost`,
                                    size: `xs`,
                                    title: b(k)(`search.next`),
                                    'aria-label': b(k)(`search.next`),
                                    class: `h-6 w-6 p-0`,
                                    onClick: Y
                                  },
                                  {
                                    default: _(() => [
                                      n(b(D), { class: `h-3 w-3` })
                                    ]),
                                    _: 1
                                  },
                                  8,
                                  [`title`, `aria-label`]
                                ),
                                n(
                                  c,
                                  {
                                    variant: `ghost`,
                                    size: `xs`,
                                    title: b(k)(`search.close`),
                                    'aria-label': b(k)(`search.close`),
                                    class: `h-6 w-6 p-0`,
                                    onClick: we
                                  },
                                  {
                                    default: _(() => [
                                      n(b(ce), { class: `h-3 w-3` })
                                    ]),
                                    _: 1
                                  },
                                  8,
                                  [`title`, `aria-label`]
                                )
                              ]),
                              b(R)
                                ? (u(),
                                  y(
                                    h,
                                    { key: 0 },
                                    [
                                      te(
                                        v(
                                          `textarea`,
                                          {
                                            'onUpdate:modelValue': (s[1] ||= (
                                              e
                                            ) => (m(z) ? (z.value = e) : null)),
                                            placeholder: b(k)(
                                              `search.replacePlaceholder`
                                            ),
                                            class: `mt-0.5 min-w-0 rounded-md border border-input bg-background px-3 py-[7px] text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring resize-none leading-none overflow-hidden max-h-[150px]`,
                                            style: {
                                              height: `28px`,
                                              'min-height': `28px`
                                            },
                                            onKeydown: Ee,
                                            onInput: (s[2] ||= (e) => De(e))
                                          },
                                          null,
                                          40,
                                          ye
                                        ),
                                        [[p, b(z)]]
                                      ),
                                      v(`div`, A, [
                                        n(
                                          c,
                                          {
                                            variant: `ghost`,
                                            size: `xs`,
                                            title: b(k)(`search.replace`),
                                            'aria-label':
                                              b(k)(`search.replace`),
                                            class: `h-6 w-6 p-0`,
                                            onClick: Z
                                          },
                                          {
                                            default: _(() => [
                                              n(b(se), { class: `h-3 w-3` })
                                            ]),
                                            _: 1
                                          },
                                          8,
                                          [`title`, `aria-label`]
                                        ),
                                        n(
                                          c,
                                          {
                                            variant: `ghost`,
                                            size: `xs`,
                                            title: b(k)(`search.replaceAll`),
                                            'aria-label':
                                              b(k)(`search.replaceAll`),
                                            class: `h-6 w-6 p-0`,
                                            onClick: Oe
                                          },
                                          {
                                            default: _(() => [
                                              n(b(oe), { class: `h-3 w-3` })
                                            ]),
                                            _: 1
                                          },
                                          8,
                                          [`title`, `aria-label`]
                                        )
                                      ])
                                    ],
                                    64
                                  ))
                                : f(``, !0)
                            ])
                          ],
                          2
                        ))
                      : f(``, !0)
                  ]),
                  _: 1
                }
              )
            );
          }
        );
      }
    }),
    [[`__scopeId`, `data-v-520fdd25`]]
  );
export { j as default };
