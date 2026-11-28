import {
  C as e,
  Ct as t,
  Et as n,
  F as r,
  K as i,
  Q as a,
  T as o,
  Tt as s,
  U as c,
  V as l,
  Z as u,
  _ as d,
  _t as f,
  b as p,
  d as m,
  i as ee,
  p as h,
  pt as g,
  tt as te,
  v as _,
  x as v,
  xt as y,
  y as b,
  z as x
} from './md-vendor_vue-CF0U36Rj.js';
import { t as ne } from './md-blocks-DF2DBE6T.js';
import {
  S as re,
  _ as ie,
  b as ae,
  c as oe,
  d as se,
  f as ce,
  g as le,
  h as ue,
  i as de,
  l as fe,
  m as pe,
  n as me,
  p as he,
  r as ge,
  t as _e,
  u as ve,
  v as ye,
  x as be,
  y as xe
} from './md-slashCommands-C14oqAoL.js';
import { t as S } from './md-createLucideIcon-jRURjY92.js';
import { t as Se } from './md-chevron-down-CAAAvK2w.js';
import { t as Ce } from './md-image-6m3caD1u.js';
import { t as we } from './md-minus-CM-BG2xw.js';
import { t as C } from './md-palette-BJqFfhEw.js';
import { t as Te } from './md-refresh-cw-CEUxbPjq.js';
import { t as Ee } from './md-search-BGvxHZBH.js';
import { t as De } from './md-face-slightly-smiling-BcG4bgF6.js';
import { t as Oe } from './md-trash-DX1bgyRM.js';
import { t as w } from './md-wand-sparkles-Cf1qC9Tc.js';
import { n as T } from './md-vue-i18n--AMuV9Ei.js';
import { t as E } from './md-_plugin-vue_export-helper-BDNMzG2s.js';
var ke = S({
    name: `braces`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1`,
          key: `ezmyqa`
        }
      ],
      [
        `path`,
        {
          d: `M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1`,
          key: `e1hn23`
        }
      ]
    ],
    aliases: [`curly-braces`]
  }),
  Ae = S({
    name: `sigma`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2`,
          key: `wuwx1p`
        }
      ]
    ]
  }),
  D = 260,
  O = 6,
  k = 8,
  A = 380,
  j = 320;
function M(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function je(e) {
  let t = g({ x: 0, y: 0 }),
    n = null;
  function i() {
    let n = e.containerEl.value;
    if (!n) {
      t.value = { x: e.position.value.x, y: e.position.value.y };
      return;
    }
    let r = n.getBoundingClientRect(),
      i = e.menuRef.value?.offsetWidth ?? D,
      a = e.menuRef.value?.offsetHeight ?? (e.isFiltering.value ? j : A),
      o = e.position.value.x - r.left,
      s = e.position.value.y - r.top,
      c = e.position.value.top - r.top;
    o = M(o, k, r.width - i - k);
    let l = r.height - s - k,
      u = c - k,
      d;
    (d = l >= a ? s + O : u >= a ? c - a - O : M(s + O, k, r.height - a - k)),
      (t.value = { x: o, y: d });
  }
  function o() {
    s(),
      e.containerEl.value &&
        ((n = new ResizeObserver(() => i())), n.observe(e.containerEl.value));
  }
  function s() {
    n?.disconnect(), (n = null);
  }
  return (
    a(
      () => [
        e.visible.value,
        e.position.value.x,
        e.position.value.y,
        e.position.value.top,
        e.filter.value,
        e.containerEl.value
      ],
      () => {
        e.visible.value && r(i);
      }
    ),
    x(s),
    {
      adjustedPosition: t,
      updateAdjustedPosition: i,
      bindContainerObserver: o,
      unbindContainerObserver: s
    }
  );
}
var N = 8;
function Me(e) {
  let t = g(!1),
    n = null;
  function i() {
    let n = e.scrollRef.value;
    n
      ? (t.value = n.scrollHeight - n.scrollTop - n.clientHeight > N)
      : (t.value = !1);
  }
  function o() {
    s(),
      r(() => {
        let t = e.scrollRef.value;
        t && ((n = new ResizeObserver(() => i())), n.observe(t), i());
      });
  }
  function s() {
    n?.disconnect(), (n = null);
  }
  function c() {
    r(() => {
      e.menuRef.value
        ?.querySelector(`[data-active="true"]`)
        ?.scrollIntoView({ block: `nearest` }),
        i();
    });
  }
  return (
    a(
      () => [
        e.filter.value,
        e.filteredCommandsLength.value,
        e.activeIndex.value
      ],
      () => {
        e.visible.value && r(i);
      }
    ),
    x(s),
    {
      canScrollDown: t,
      updateScrollHint: i,
      scrollActiveIntoView: c,
      bindScrollContentObserver: o,
      unbindScrollContentObserver: s
    }
  );
}
var Ne = { class: `slash-scroll-wrap` },
  Pe = { class: `slash-filter-hint` },
  Fe = { class: `slash-list` },
  Ie = [`data-active`, `title`, `onMousedown`],
  Le = { class: `slash-list-icon` },
  Re = {
    key: 1,
    viewBox: `0 0 24 24`,
    class: `size-3.5`,
    fill: `currentColor`,
    'aria-hidden': `true`
  },
  ze = { key: 3, class: `slash-list-fallback` },
  Be = { class: `slash-list-text` },
  Ve = { class: `slash-list-label` },
  He = { class: `slash-list-group` },
  Ue = { key: 0, class: `slash-section` },
  We = { class: `slash-section-title` },
  Ge = { key: 0, class: `slash-heading-row` },
  Ke = [`data-active`, `title`, `onMousedown`],
  qe = { class: `slash-icon-row` },
  Je = [`data-active`, `title`, `onMousedown`],
  Ye = [`data-active`, `title`, `onMousedown`],
  P = { key: 1, class: `slash-section` },
  Xe = { class: `slash-section-title` },
  Ze = { class: `slash-grid-2` },
  Qe = [`data-active`, `onMousedown`],
  $e = { class: `slash-grid-icon` },
  et = {
    key: 0,
    viewBox: `0 0 24 24`,
    class: `size-3.5`,
    fill: `currentColor`,
    'aria-hidden': `true`
  },
  tt = { key: 2, class: `slash-section` },
  nt = { class: `slash-section-title` },
  rt = { class: `slash-chip-row slash-chip-row--compact` },
  it = [`data-active`, `onMousedown`],
  at = { key: 3, class: `slash-section slash-section--last` },
  ot = { class: `slash-section-title` },
  st = { key: 0, class: `slash-subsection` },
  ct = { class: `slash-subsection-title` },
  lt = { class: `slash-theme-row` },
  ut = [`data-active`, `title`, `onMousedown`],
  dt = { key: 1, class: `slash-subsection` },
  ft = { class: `slash-subsection-title` },
  pt = { class: `slash-color-grid` },
  mt = [`data-active`, `title`, `onMousedown`],
  ht = { key: 2, class: `slash-scroll-hint`, 'aria-hidden': `true` },
  F = E(
    o({
      __name: `SlashCommandMenu`,
      props: {
        visible: { type: Boolean },
        position: {},
        activeIndex: {},
        filter: {},
        containerEl: {},
        basicCommands: {},
        commonCommands: {},
        editCommands: {},
        styleCommands: {},
        filteredCommands: {}
      },
      emits: [`execute`, `close`],
      setup(o, { emit: g }) {
        let S = o,
          E = g,
          D = {
            H1: be,
            H2: ae,
            H3: xe,
            H4: ie,
            H5: ye,
            H6: le,
            'ordered-list': ce,
            'unordered-list': se,
            blockquote: ve,
            divider: we,
            code: ke,
            formula: Ae,
            image: Ce,
            table: oe,
            blocks: ne,
            bold: pe,
            italic: ue,
            strikethrough: fe,
            'code-inline': re,
            'link-wrap': he,
            format: w,
            reset: Te,
            clear: Oe,
            find: Ee,
            theme: C,
            color: C,
            emoji: De
          },
          O = u(`menuRef`),
          k = u(`scrollRef`),
          A = f(S, `visible`),
          j = f(S, `position`),
          M = f(S, `filter`),
          N = f(S, `activeIndex`),
          F = f(S, `containerEl`),
          gt = d(() => S.filteredCommands.length),
          I = d(() => S.filter.trim().length > 0),
          L = d(() => S.basicCommands.filter((e) => de.includes(e.id))),
          R = d(() => S.basicCommands.filter((e) => _e.includes(e.id))),
          z = d(() => S.basicCommands.filter((e) => me.includes(e.id))),
          B = d(() => S.editCommands.filter((e) => ge.includes(e.id))),
          V = d(() => S.styleCommands.filter((e) => e.id.startsWith(`theme-`))),
          H = d(() => S.styleCommands.filter((e) => e.id.startsWith(`color-`))),
          {
            adjustedPosition: U,
            updateAdjustedPosition: W,
            bindContainerObserver: _t,
            unbindContainerObserver: G
          } = je({
            visible: A,
            position: j,
            filter: M,
            containerEl: F,
            menuRef: O,
            isFiltering: I
          }),
          {
            canScrollDown: K,
            updateScrollHint: q,
            scrollActiveIntoView: J,
            bindScrollContentObserver: vt,
            unbindScrollContentObserver: Y
          } = Me({
            visible: A,
            scrollRef: k,
            menuRef: O,
            filter: M,
            filteredCommandsLength: gt,
            activeIndex: N
          });
        function X(e) {
          O.value && !O.value.contains(e.target) && E(`close`);
        }
        function yt(e) {
          return S.filteredCommands.indexOf(e);
        }
        function Z(e) {
          return yt(e) === S.activeIndex;
        }
        let { t: Q } = T();
        function $(e) {
          let t = e.split(/\s*[·•]\s*/);
          return t.length > 1 ? t[t.length - 1] : e;
        }
        function bt(e) {
          return $(e);
        }
        function xt(e) {
          return $(e);
        }
        return (
          a(
            () => S.visible,
            (e) => {
              e
                ? (_t(),
                  vt(),
                  r(() => {
                    W(), q(), document.addEventListener(`mousedown`, X), J();
                  }))
                : (G(),
                  Y(),
                  (K.value = !1),
                  document.removeEventListener(`mousedown`, X));
            }
          ),
          a(
            () => [
              S.visible,
              S.position.x,
              S.position.y,
              S.position.top,
              S.filter,
              S.containerEl
            ],
            () => {
              S.visible &&
                r(() => {
                  W(), q();
                });
            }
          ),
          a(
            () => S.activeIndex,
            () => {
              J();
            }
          ),
          x(() => {
            G(), Y(), document.removeEventListener(`mousedown`, X);
          }),
          (r, a) => (
            l(),
            b(
              ee,
              { name: `slash-menu` },
              {
                default: te(() => [
                  o.visible
                    ? (l(),
                      v(
                        `div`,
                        {
                          key: 0,
                          ref_key: `menuRef`,
                          ref: O,
                          class: `slash-command-menu rounded-md shadow-md`,
                          style: s({ left: `${y(U).x}px`, top: `${y(U).y}px` }),
                          onContextmenuCapture: (a[2] ||= m(() => {}, [
                            `prevent`,
                            `stop`
                          ]))
                        },
                        [
                          _(`div`, Ne, [
                            y(I)
                              ? (l(),
                                v(
                                  `div`,
                                  {
                                    key: 0,
                                    ref_key: `scrollRef`,
                                    ref: k,
                                    class: t([
                                      `slash-scroll slash-scroll--filter`,
                                      { 'slash-scroll--has-hint': y(K) }
                                    ]),
                                    onScroll: (a[0] ||= (...e) =>
                                      y(q) && y(q)(...e))
                                  },
                                  [
                                    _(
                                      `div`,
                                      Pe,
                                      n(
                                        y(Q)(`slash.filterMatch`, {
                                          filter: o.filter
                                        })
                                      ),
                                      1
                                    ),
                                    _(`div`, Fe, [
                                      (l(!0),
                                      v(
                                        h,
                                        null,
                                        c(
                                          o.filteredCommands,
                                          (e) => (
                                            l(),
                                            v(
                                              `button`,
                                              {
                                                key: e.id,
                                                class: t([
                                                  `slash-list-item`,
                                                  { active: Z(e) }
                                                ]),
                                                'data-active': Z(e),
                                                title: e.label,
                                                onMousedown: m(
                                                  (t) => E(`execute`, e),
                                                  [`prevent`]
                                                )
                                              },
                                              [
                                                _(`span`, Le, [
                                                  e.swatch
                                                    ? (l(),
                                                      v(
                                                        `span`,
                                                        {
                                                          key: 0,
                                                          class: `slash-swatch`,
                                                          style: s({
                                                            backgroundColor:
                                                              e.swatch
                                                          })
                                                        },
                                                        null,
                                                        4
                                                      ))
                                                    : e.id === `markdown`
                                                      ? (l(),
                                                        v(`svg`, Re, [
                                                          ...(a[3] ||= [
                                                            _(
                                                              `path`,
                                                              {
                                                                d: `M20.56 18H3.44C2.65 18 2 17.37 2 16.59V7.41C2 6.63 2.65 6 3.44 6h17.12C21.35 6 22 6.63 22 7.41v9.18c0 .78-.65 1.41-1.44 1.41zM7 15V9l2 2 2-2v6h2V9l2 2 2-2v6h1V9h-1l-2 2-2-2H9L7 9v6H6V9H5v6h2z`
                                                              },
                                                              null,
                                                              -1
                                                            )
                                                          ])
                                                        ]))
                                                      : D[e.icon]
                                                        ? (l(),
                                                          b(i(D[e.icon]), {
                                                            key: 2,
                                                            class: `size-3.5`
                                                          }))
                                                        : (l(),
                                                          v(
                                                            `span`,
                                                            ze,
                                                            n(
                                                              e.label.slice(
                                                                0,
                                                                1
                                                              )
                                                            ),
                                                            1
                                                          ))
                                                ]),
                                                _(`span`, Be, [
                                                  _(`span`, Ve, n(e.label), 1),
                                                  _(
                                                    `span`,
                                                    He,
                                                    n(e.groupLabel),
                                                    1
                                                  )
                                                ])
                                              ],
                                              42,
                                              Ie
                                            )
                                          )
                                        ),
                                        128
                                      ))
                                    ])
                                  ],
                                  34
                                ))
                              : (l(),
                                v(
                                  `div`,
                                  {
                                    key: 1,
                                    ref_key: `scrollRef`,
                                    ref: k,
                                    class: t([
                                      `slash-scroll`,
                                      { 'slash-scroll--has-hint': y(K) }
                                    ]),
                                    onScroll: (a[1] ||= (...e) =>
                                      y(q) && y(q)(...e))
                                  },
                                  [
                                    y(L).length > 0 ||
                                    y(R).length > 0 ||
                                    y(z).length > 0
                                      ? (l(),
                                        v(`section`, Ue, [
                                          _(
                                            `div`,
                                            We,
                                            n(y(Q)(`slash.group.basic`)),
                                            1
                                          ),
                                          y(L).length > 0
                                            ? (l(),
                                              v(`div`, Ge, [
                                                (l(!0),
                                                v(
                                                  h,
                                                  null,
                                                  c(
                                                    y(L),
                                                    (e) => (
                                                      l(),
                                                      v(
                                                        `button`,
                                                        {
                                                          key: e.id,
                                                          class: t([
                                                            `slash-heading-chip`,
                                                            { active: Z(e) }
                                                          ]),
                                                          'data-active': Z(e),
                                                          title: e.label,
                                                          onMousedown: m(
                                                            (t) =>
                                                              E(`execute`, e),
                                                            [`prevent`]
                                                          )
                                                        },
                                                        n(e.label),
                                                        43,
                                                        Ke
                                                      )
                                                    )
                                                  ),
                                                  128
                                                ))
                                              ]))
                                            : p(``, !0),
                                          _(`div`, qe, [
                                            (l(!0),
                                            v(
                                              h,
                                              null,
                                              c(
                                                y(R),
                                                (e) => (
                                                  l(),
                                                  v(
                                                    `button`,
                                                    {
                                                      key: e.id,
                                                      class: t([
                                                        `slash-icon-btn`,
                                                        { active: Z(e) }
                                                      ]),
                                                      'data-active': Z(e),
                                                      title: e.label,
                                                      onMousedown: m(
                                                        (t) => E(`execute`, e),
                                                        [`prevent`]
                                                      )
                                                    },
                                                    [
                                                      D[e.icon]
                                                        ? (l(),
                                                          b(i(D[e.icon]), {
                                                            key: 0,
                                                            class: `size-3.5`
                                                          }))
                                                        : p(``, !0)
                                                    ],
                                                    42,
                                                    Je
                                                  )
                                                )
                                              ),
                                              128
                                            )),
                                            (l(!0),
                                            v(
                                              h,
                                              null,
                                              c(
                                                y(z),
                                                (e) => (
                                                  l(),
                                                  v(
                                                    `button`,
                                                    {
                                                      key: e.id,
                                                      class: t([
                                                        `slash-icon-btn`,
                                                        { active: Z(e) }
                                                      ]),
                                                      'data-active': Z(e),
                                                      title: e.label,
                                                      onMousedown: m(
                                                        (t) => E(`execute`, e),
                                                        [`prevent`]
                                                      )
                                                    },
                                                    [
                                                      D[e.icon]
                                                        ? (l(),
                                                          b(i(D[e.icon]), {
                                                            key: 0,
                                                            class: `size-3.5`
                                                          }))
                                                        : p(``, !0)
                                                    ],
                                                    42,
                                                    Ye
                                                  )
                                                )
                                              ),
                                              128
                                            ))
                                          ])
                                        ]))
                                      : p(``, !0),
                                    o.commonCommands.length > 0
                                      ? (l(),
                                        v(`section`, P, [
                                          _(
                                            `div`,
                                            Xe,
                                            n(y(Q)(`slash.group.common`)),
                                            1
                                          ),
                                          _(`div`, Ze, [
                                            (l(!0),
                                            v(
                                              h,
                                              null,
                                              c(
                                                o.commonCommands,
                                                (e) => (
                                                  l(),
                                                  v(
                                                    `button`,
                                                    {
                                                      key: e.id,
                                                      class: t([
                                                        `slash-grid-item`,
                                                        { active: Z(e) }
                                                      ]),
                                                      'data-active': Z(e),
                                                      onMousedown: m(
                                                        (t) => E(`execute`, e),
                                                        [`prevent`]
                                                      )
                                                    },
                                                    [
                                                      _(`span`, $e, [
                                                        e.id === `markdown`
                                                          ? (l(),
                                                            v(`svg`, et, [
                                                              ...(a[4] ||= [
                                                                _(
                                                                  `path`,
                                                                  {
                                                                    d: `M20.56 18H3.44C2.65 18 2 17.37 2 16.59V7.41C2 6.63 2.65 6 3.44 6h17.12C21.35 6 22 6.63 22 7.41v9.18c0 .78-.65 1.41-1.44 1.41zM7 15V9l2 2 2-2v6h2V9l2 2 2-2v6h1V9h-1l-2 2-2-2H9L7 9v6H6V9H5v6h2z`
                                                                  },
                                                                  null,
                                                                  -1
                                                                )
                                                              ])
                                                            ]))
                                                          : D[e.icon]
                                                            ? (l(),
                                                              b(i(D[e.icon]), {
                                                                key: 1,
                                                                class: `size-3.5`
                                                              }))
                                                            : p(``, !0)
                                                      ]),
                                                      _(
                                                        `span`,
                                                        null,
                                                        n(e.label),
                                                        1
                                                      )
                                                    ],
                                                    42,
                                                    Qe
                                                  )
                                                )
                                              ),
                                              128
                                            ))
                                          ])
                                        ]))
                                      : p(``, !0),
                                    y(B).length > 0
                                      ? (l(),
                                        v(`section`, tt, [
                                          _(
                                            `div`,
                                            nt,
                                            n(y(Q)(`slash.group.edit`)),
                                            1
                                          ),
                                          _(`div`, rt, [
                                            (l(!0),
                                            v(
                                              h,
                                              null,
                                              c(
                                                y(B),
                                                (e) => (
                                                  l(),
                                                  v(
                                                    `button`,
                                                    {
                                                      key: e.id,
                                                      class: t([
                                                        `slash-chip slash-chip--half`,
                                                        { active: Z(e) }
                                                      ]),
                                                      'data-active': Z(e),
                                                      onMousedown: m(
                                                        (t) => E(`execute`, e),
                                                        [`prevent`]
                                                      )
                                                    },
                                                    [
                                                      D[e.icon]
                                                        ? (l(),
                                                          b(i(D[e.icon]), {
                                                            key: 0,
                                                            class: `size-3.5 shrink-0`
                                                          }))
                                                        : p(``, !0),
                                                      _(
                                                        `span`,
                                                        null,
                                                        n(e.label),
                                                        1
                                                      )
                                                    ],
                                                    42,
                                                    it
                                                  )
                                                )
                                              ),
                                              128
                                            ))
                                          ])
                                        ]))
                                      : p(``, !0),
                                    o.styleCommands.length > 0
                                      ? (l(),
                                        v(`section`, at, [
                                          _(
                                            `div`,
                                            ot,
                                            n(y(Q)(`slash.group.style`)),
                                            1
                                          ),
                                          y(V).length > 0
                                            ? (l(),
                                              v(`div`, st, [
                                                _(
                                                  `div`,
                                                  ct,
                                                  n(y(Q)(`slash.theme`)),
                                                  1
                                                ),
                                                _(`div`, lt, [
                                                  (l(!0),
                                                  v(
                                                    h,
                                                    null,
                                                    c(
                                                      y(V),
                                                      (e) => (
                                                        l(),
                                                        v(
                                                          `button`,
                                                          {
                                                            key: e.id,
                                                            class: t([
                                                              `slash-theme-pill`,
                                                              { active: Z(e) }
                                                            ]),
                                                            'data-active': Z(e),
                                                            title: e.label,
                                                            onMousedown: m(
                                                              (t) =>
                                                                E(`execute`, e),
                                                              [`prevent`]
                                                            )
                                                          },
                                                          n(bt(e.label)),
                                                          43,
                                                          ut
                                                        )
                                                      )
                                                    ),
                                                    128
                                                  ))
                                                ])
                                              ]))
                                            : p(``, !0),
                                          y(H).length > 0
                                            ? (l(),
                                              v(`div`, dt, [
                                                _(
                                                  `div`,
                                                  ft,
                                                  n(y(Q)(`slash.primaryColor`)),
                                                  1
                                                ),
                                                _(`div`, pt, [
                                                  (l(!0),
                                                  v(
                                                    h,
                                                    null,
                                                    c(
                                                      y(H),
                                                      (e) => (
                                                        l(),
                                                        v(
                                                          `button`,
                                                          {
                                                            key: e.id,
                                                            class: t([
                                                              `slash-color-btn`,
                                                              { active: Z(e) }
                                                            ]),
                                                            'data-active': Z(e),
                                                            title: xt(e.label),
                                                            onMousedown: m(
                                                              (t) =>
                                                                E(`execute`, e),
                                                              [`prevent`]
                                                            )
                                                          },
                                                          [
                                                            _(
                                                              `span`,
                                                              {
                                                                class: `slash-swatch slash-swatch--lg`,
                                                                style: s({
                                                                  backgroundColor:
                                                                    e.swatch
                                                                })
                                                              },
                                                              null,
                                                              4
                                                            )
                                                          ],
                                                          42,
                                                          mt
                                                        )
                                                      )
                                                    ),
                                                    128
                                                  ))
                                                ])
                                              ]))
                                            : p(``, !0)
                                        ]))
                                      : p(``, !0)
                                  ],
                                  34
                                )),
                            y(K)
                              ? (l(),
                                v(`div`, ht, [e(y(Se), { class: `size-4` })]))
                              : p(``, !0)
                          ])
                        ],
                        36
                      ))
                    : p(``, !0)
                ]),
                _: 1
              }
            )
          )
        );
      }
    }),
    [[`__scopeId`, `data-v-e3822c9d`]]
  );
export { F as default };
