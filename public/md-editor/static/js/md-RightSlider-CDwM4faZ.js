import {
  a as e,
  i as t,
  n,
  r as ee,
  t as te
} from './md-SelectContent-Cs0q41fK.js';
import { n as ne } from './md-button-DxHP6y8J.js';
import {
  C as r,
  Ct as i,
  Et as a,
  F as re,
  Q as o,
  S as s,
  T as c,
  Tt as l,
  U as u,
  V as d,
  Z as f,
  _ as p,
  b as m,
  ct as h,
  p as g,
  pt as _,
  r as v,
  tt as y,
  v as b,
  x,
  xt as S,
  y as C
} from './md-vendor_vue-CF0U36Rj.js';
import { o as ie } from './md-utils-Buq_bOOn.js';
import { t as ae } from './md-index.esm-DmlGqe1V.js';
import { t as w } from './md-Label-_OWLj_Mi.js';
import { t as T } from './md-Switch-Aej7bbMq.js';
import { t as E } from './md-useEditorRefresh-DPoF3DVq.js';
import { r as oe } from './md-useLocalizedStyleOptions-DehKlYzV.js';
import { t as se } from './md-confirm-DS4SSi5_.js';
import { _ as ce, g as le, t as ue } from './md-ui-DJckfwlJ.js';
import { n as de } from './md-vue-i18n--AMuV9Ei.js';
import { n as fe } from './md-lib-D7BV6VKb.js';
import { r as D } from './md-vendor_vueuse-CwiAAC_a.js';
import { t as O } from './md-_plugin-vue_export-helper-BDNMzG2s.js';
var pe = {
    key: 0,
    class: `sticky top-0 z-10 -mx-4 mb-4 border-b bg-background px-4 pb-3 pt-[max(0.5rem,env(safe-area-inset-top,0px))]`
  },
  me = { class: `flex items-center justify-between` },
  he = { class: `text-lg font-semibold` },
  ge = { class: `space-y-2` },
  _e = { class: `text-sm font-medium` },
  ve = { class: `space-y-2` },
  ye = { class: `text-sm font-medium` },
  be = { class: `grid grid-cols-3 gap-2` },
  xe = { class: `space-y-2` },
  Se = { class: `text-sm font-medium` },
  Ce = { class: `grid grid-cols-5 gap-1.5` },
  we = { class: `space-y-2` },
  Te = { class: `text-sm font-medium` },
  Ee = { class: `grid grid-cols-5 gap-1.5` },
  De = { class: `space-y-2` },
  Oe = { class: `text-sm font-medium` },
  ke = { class: `grid grid-cols-5 gap-1.5` },
  Ae = { class: `space-y-2` },
  je = { class: `text-sm font-medium` },
  Me = { class: `grid grid-cols-3 gap-1.5` },
  Ne = { class: `space-y-2` },
  Pe = { class: `text-sm font-medium` },
  Fe = { class: `grid grid-cols-3 gap-1.5` },
  Ie = { class: `space-y-2` },
  Le = { class: `text-sm font-medium` },
  Re = { key: 0 },
  ze = { class: `space-y-2` },
  Be = { class: `text-sm font-medium` },
  Ve = { class: `space-y-2` },
  He = { class: `text-sm font-medium` },
  Ue = { class: `flex gap-2` },
  We = { class: `space-y-2` },
  Ge = { class: `text-sm font-medium` },
  Ke = { class: `space-y-2` },
  qe = { class: `text-sm font-medium` },
  Je = { class: `grid grid-cols-2 gap-2` },
  Ye = { class: `flex items-center justify-between gap-3` },
  Xe = { class: `flex items-center justify-between gap-3` },
  Ze = { class: `flex items-center justify-between gap-3` },
  Qe = { class: `flex items-center justify-between gap-3` },
  $e = { class: `flex items-center justify-between gap-3` },
  et = { class: `flex items-center justify-between gap-3` },
  tt = { class: `space-y-2` },
  nt = { class: `text-sm font-medium` },
  k = 280,
  A = O(
    c({
      __name: `RightSlider`,
      setup(c) {
        let O = se(),
          A = ce(),
          j = ue(),
          M = le(),
          { t: N } = de(),
          P = oe(),
          {
            theme: rt,
            fontFamily: it,
            fontSize: at,
            lineHeight: ot,
            blockSpacing: st,
            linkColor: ct,
            blockquoteBackground: lt,
            primaryColor: F,
            codeBlockTheme: I,
            legend: ut,
            isMacCodeBlock: dt,
            isShowLineNumber: L,
            isCiteStatus: R,
            isUseIndent: z,
            isUseJustify: B,
            isCountStatus: V
          } = v(M),
          { scheduleEditorRefresh: H, editorRefresh: U } = E(),
          W = _(`h2`),
          G = p({
            get: () => M.getHeadingStyle(W.value),
            set: (e) => {
              M.setHeadingStyle(W.value, e),
                e === `custom` &&
                  ((j.isShowCssEditor = !0),
                  re(() => {
                    setTimeout(() => {
                      A.scrollToHeading(W.value);
                    }, 100);
                  })),
                M.applyCurrentTheme(),
                H();
            }
          }),
          ft = p(
            () =>
              P.value.headingStyleOptions.find((e) => e.value === G.value)
                ?.label
          ),
          { isMobile: K, isOpenRightSlider: q, isDark: pt } = v(j);
        function mt(e) {
          (M.theme = e), M.applyCurrentTheme(), H();
        }
        function ht() {
          j.openMarketplaceDialog({ tab: `theme`, view: `discover` });
        }
        function gt(e) {
          (M.fontFamily = e), M.applyCurrentTheme(), H();
        }
        function _t(e) {
          (M.fontSize = e), M.applyCurrentTheme(), H();
        }
        function vt(e) {
          (M.lineHeight = e), M.applyCurrentTheme(), H();
        }
        function yt(e) {
          (M.blockSpacing = e), M.applyCurrentTheme(), H();
        }
        function bt(e) {
          (M.linkColor = e), M.applyCurrentTheme(), H();
        }
        function xt(e) {
          (M.blockquoteBackground = e), M.applyCurrentTheme(), H();
        }
        function J(e) {
          (M.primaryColor = e), M.applyCurrentTheme(), H();
        }
        function St(e) {
          typeof e == `string` && ((M.codeBlockTheme = e), H());
        }
        function Ct(e) {
          (M.legend = e), H();
        }
        function wt() {
          (M.isMacCodeBlock = !M.isMacCodeBlock), H();
        }
        function Tt() {
          (M.isShowLineNumber = !M.isShowLineNumber), H();
        }
        function Et() {
          (M.isCiteStatus = !M.isCiteStatus), H();
        }
        function Dt() {
          (M.isUseIndent = !M.isUseIndent), M.applyCurrentTheme(), H();
        }
        function Ot() {
          (M.isUseJustify = !M.isUseJustify), M.applyCurrentTheme(), H();
        }
        function kt(e) {
          e !== dt.value && wt();
        }
        function At(e) {
          e !== L.value && Tt();
        }
        function jt(e) {
          e !== R.value && Et();
        }
        function Mt(e) {
          e !== z.value && Dt();
        }
        function Nt(e) {
          e !== B.value && Ot();
        }
        function Pt() {
          (M.isCountStatus = !M.isCountStatus), U();
        }
        function Ft(e) {
          e !== V.value && Pt();
        }
        function It() {
          O.confirm({
            title: N(`confirm.tip`),
            description: N(`confirm.resetStyleDescription`),
            onConfirm: () => {
              M.resetStyle(),
                A.resetCssConfig(),
                M.applyCurrentTheme(),
                U(),
                fe.success(N(`toast.styleReset`));
            }
          });
        }
        let Y = _(!1);
        o(q, () => {
          K.value && (Y.value = !0);
        }),
          o(K, () => {
            Y.value = !1;
          });
        let X = f(`pickColorsContainer`),
          Lt = _(`rgb`),
          Rt = _([`rgb`, `hex`, `hsl`, `hsv`]),
          Z = f(`colorGridRef`),
          { width: zt } = D(Z),
          Q = p(() => zt.value > 0 && zt.value < k),
          Bt = f(`themeGridRef`),
          { width: Vt } = D(Bt),
          $ = p(() => Vt.value > 0 && Vt.value < k);
        return (re, o) => {
          let c = ne,
            f = n,
            p = ee,
            _ = t,
            v = te,
            E = e;
          return (
            d(),
            x(
              g,
              null,
              [
                S(K) && S(q)
                  ? (d(),
                    x(`div`, {
                      key: 0,
                      class: `fixed inset-0 bg-black/50 z-40`,
                      onClick: (o[0] ||= (e) => (q.value = !1))
                    }))
                  : m(``, !0),
                b(
                  `div`,
                  {
                    class: i([
                      `h-full overflow-hidden`,
                      {
                        'fixed top-0 right-0 w-full h-full z-55 bg-background border-l shadow-lg mobile-right-drawer':
                          S(K),
                        animate: S(K) && S(Y)
                      }
                    ]),
                    style: l(
                      S(K)
                        ? {
                            transform: S(q)
                              ? `translateX(0)`
                              : `translateX(100%)`
                          }
                        : void 0
                    )
                  },
                  [
                    b(
                      `div`,
                      {
                        class: i([
                          `h-full space-y-4 overflow-auto p-4`,
                          { 'pt-0': S(K) }
                        ])
                      },
                      [
                        S(K)
                          ? (d(),
                            x(`div`, pe, [
                              (o[6] ||= b(
                                `div`,
                                {
                                  'aria-hidden': `true`,
                                  class: `mx-auto mb-2 h-1 w-10 rounded-full bg-muted-foreground/25`
                                },
                                null,
                                -1
                              )),
                              b(`div`, me, [
                                b(`h2`, he, a(S(N)(`rightSlider.title`)), 1),
                                r(
                                  c,
                                  {
                                    variant: `ghost`,
                                    size: `sm`,
                                    'aria-label': S(N)(`common.close`),
                                    title: S(N)(`common.close`),
                                    onClick: (o[1] ||= (e) => (q.value = !1))
                                  },
                                  {
                                    default: y(() => [
                                      r(S(ie), { class: `h-4 w-4` })
                                    ]),
                                    _: 1
                                  },
                                  8,
                                  [`aria-label`, `title`]
                                )
                              ])
                            ]))
                          : m(``, !0),
                        b(`div`, ge, [
                          b(`h2`, _e, a(S(N)(`menu.theme`)), 1),
                          b(
                            `div`,
                            {
                              ref_key: `themeGridRef`,
                              ref: Bt,
                              class: i([
                                `grid gap-2`,
                                S($)
                                  ? `grid-cols-4 sm:grid-cols-5`
                                  : `grid-cols-3`
                              ])
                            },
                            [
                              (d(!0),
                              x(
                                g,
                                null,
                                u(
                                  S(P).themeOptions,
                                  ({ label: e, value: t }) => (
                                    d(),
                                    C(
                                      c,
                                      {
                                        key: t,
                                        class: i([
                                          `h-auto w-full text-xs whitespace-nowrap`,
                                          [
                                            S($)
                                              ? `justify-center px-1 py-2`
                                              : `px-1.5 py-2`,
                                            {
                                              'bg-accent text-accent-foreground ring-1 ring-primary/20 border-primary':
                                                S(rt) === t
                                            }
                                          ]
                                        ]),
                                        variant: `outline`,
                                        title: e,
                                        'aria-label': e,
                                        onClick: (e) => mt(t)
                                      },
                                      {
                                        default: y(() => [
                                          b(
                                            `span`,
                                            {
                                              class: i({
                                                'min-w-0 truncate': S($)
                                              })
                                            },
                                            a(e),
                                            3
                                          )
                                        ]),
                                        _: 2
                                      },
                                      1032,
                                      [
                                        `class`,
                                        `title`,
                                        `aria-label`,
                                        `onClick`
                                      ]
                                    )
                                  )
                                ),
                                128
                              ))
                            ],
                            2
                          ),
                          r(
                            c,
                            {
                              variant: `ghost`,
                              size: `sm`,
                              class: `h-8 w-full justify-start px-1.5 text-xs text-muted-foreground`,
                              onClick: ht
                            },
                            {
                              default: y(() => [
                                s(a(S(N)(`marketplace.exploreThemes`)), 1)
                              ]),
                              _: 1
                            }
                          )
                        ]),
                        b(`div`, ve, [
                          b(`h2`, ye, a(S(N)(`menu.font`)), 1),
                          b(`div`, be, [
                            (d(!0),
                            x(
                              g,
                              null,
                              u(
                                S(P).fontFamilyOptions,
                                ({ label: e, value: t }) => (
                                  d(),
                                  C(
                                    c,
                                    {
                                      key: t,
                                      variant: `outline`,
                                      class: i([
                                        `h-auto w-full px-1.5 py-2 text-xs whitespace-nowrap`,
                                        {
                                          'bg-accent text-accent-foreground ring-1 ring-primary/20 border-primary':
                                            S(it) === t
                                        }
                                      ]),
                                      onClick: (e) => gt(t)
                                    },
                                    { default: y(() => [s(a(e), 1)]), _: 2 },
                                    1032,
                                    [`class`, `onClick`]
                                  )
                                )
                              ),
                              128
                            ))
                          ])
                        ]),
                        b(`div`, xe, [
                          b(`h2`, Se, a(S(N)(`menu.fontSize`)), 1),
                          b(`div`, Ce, [
                            (d(!0),
                            x(
                              g,
                              null,
                              u(
                                S(P).fontSizeOptions,
                                ({ label: e, value: t, desc: n }) => (
                                  d(),
                                  C(
                                    c,
                                    {
                                      key: t,
                                      variant: `outline`,
                                      class: i([
                                        `h-auto w-full px-1 py-2 text-xs whitespace-nowrap`,
                                        {
                                          'bg-accent text-accent-foreground ring-1 ring-primary/20 border-primary':
                                            S(at) === t
                                        }
                                      ]),
                                      title: n,
                                      onClick: (e) => _t(t)
                                    },
                                    { default: y(() => [s(a(e), 1)]), _: 2 },
                                    1032,
                                    [`title`, `class`, `onClick`]
                                  )
                                )
                              ),
                              128
                            ))
                          ])
                        ]),
                        b(`div`, we, [
                          b(`h2`, Te, a(S(N)(`menu.lineHeight`)), 1),
                          b(`div`, Ee, [
                            (d(!0),
                            x(
                              g,
                              null,
                              u(
                                S(P).lineHeightOptions,
                                ({ label: e, value: t, desc: n }) => (
                                  d(),
                                  C(
                                    c,
                                    {
                                      key: t,
                                      variant: `outline`,
                                      class: i([
                                        `h-auto w-full px-1 py-2 text-xs whitespace-nowrap`,
                                        {
                                          'bg-accent text-accent-foreground ring-1 ring-primary/20 border-primary':
                                            S(ot) === t
                                        }
                                      ]),
                                      title: n,
                                      onClick: (e) => vt(t)
                                    },
                                    { default: y(() => [s(a(e), 1)]), _: 2 },
                                    1032,
                                    [`title`, `class`, `onClick`]
                                  )
                                )
                              ),
                              128
                            ))
                          ])
                        ]),
                        b(`div`, De, [
                          b(`h2`, Oe, a(S(N)(`menu.blockSpacing`)), 1),
                          b(`div`, ke, [
                            (d(!0),
                            x(
                              g,
                              null,
                              u(
                                S(P).blockSpacingOptions,
                                ({ label: e, value: t, desc: n }) => (
                                  d(),
                                  C(
                                    c,
                                    {
                                      key: t,
                                      variant: `outline`,
                                      class: i([
                                        `h-auto w-full px-1 py-2 text-xs whitespace-nowrap`,
                                        {
                                          'bg-accent text-accent-foreground ring-1 ring-primary/20 border-primary':
                                            S(st) === t
                                        }
                                      ]),
                                      title: n,
                                      onClick: (e) => yt(t)
                                    },
                                    { default: y(() => [s(a(e), 1)]), _: 2 },
                                    1032,
                                    [`title`, `class`, `onClick`]
                                  )
                                )
                              ),
                              128
                            ))
                          ])
                        ]),
                        b(`div`, Ae, [
                          b(`h2`, je, a(S(N)(`menu.linkColor`)), 1),
                          b(`div`, Me, [
                            (d(!0),
                            x(
                              g,
                              null,
                              u(
                                S(P).linkColorOptions,
                                ({ label: e, value: t, desc: n }) => (
                                  d(),
                                  C(
                                    c,
                                    {
                                      key: t,
                                      variant: `outline`,
                                      class: i([
                                        `h-auto w-full px-1 py-2 text-xs whitespace-nowrap`,
                                        {
                                          'bg-accent text-accent-foreground ring-1 ring-primary/20 border-primary':
                                            S(ct) === t
                                        }
                                      ]),
                                      title: n,
                                      onClick: (e) => bt(t)
                                    },
                                    { default: y(() => [s(a(e), 1)]), _: 2 },
                                    1032,
                                    [`title`, `class`, `onClick`]
                                  )
                                )
                              ),
                              128
                            ))
                          ])
                        ]),
                        b(`div`, Ne, [
                          b(`h2`, Pe, a(S(N)(`menu.blockquoteBackground`)), 1),
                          b(`div`, Fe, [
                            (d(!0),
                            x(
                              g,
                              null,
                              u(
                                S(P).blockquoteBackgroundOptions,
                                ({ label: e, value: t, desc: n }) => (
                                  d(),
                                  C(
                                    c,
                                    {
                                      key: t,
                                      variant: `outline`,
                                      class: i([
                                        `h-auto w-full px-1 py-2 text-xs whitespace-nowrap`,
                                        {
                                          'bg-accent text-accent-foreground ring-1 ring-primary/20 border-primary':
                                            S(lt) === t
                                        }
                                      ]),
                                      title: n,
                                      onClick: (e) => xt(t)
                                    },
                                    { default: y(() => [s(a(e), 1)]), _: 2 },
                                    1032,
                                    [`title`, `class`, `onClick`]
                                  )
                                )
                              ),
                              128
                            ))
                          ])
                        ]),
                        b(`div`, Ie, [
                          b(`h2`, Le, a(S(N)(`menu.primaryColor`)), 1),
                          b(
                            `div`,
                            {
                              ref_key: `colorGridRef`,
                              ref: Z,
                              class: i([
                                `grid gap-2`,
                                S(Q)
                                  ? `grid-cols-4 sm:grid-cols-5`
                                  : `grid-cols-3`
                              ])
                            },
                            [
                              (d(!0),
                              x(
                                g,
                                null,
                                u(
                                  S(P).colorOptions,
                                  ({ label: e, value: t }) => (
                                    d(),
                                    C(
                                      c,
                                      {
                                        key: t,
                                        class: i([
                                          `h-auto w-full text-xs whitespace-nowrap`,
                                          [
                                            S(Q)
                                              ? `justify-center px-1 py-2`
                                              : `px-1.5 py-2`,
                                            {
                                              'bg-accent text-accent-foreground ring-1 ring-primary/20 border-primary':
                                                S(F) === t
                                            }
                                          ]
                                        ]),
                                        variant: `outline`,
                                        title: e,
                                        'aria-label': e,
                                        onClick: (e) => J(t)
                                      },
                                      {
                                        default: y(() => [
                                          b(
                                            `span`,
                                            {
                                              class: i([
                                                `inline-block shrink-0 rounded-full`,
                                                S(Q)
                                                  ? `size-4`
                                                  : `mr-1.5 size-3`
                                              ]),
                                              style: l({ background: t })
                                            },
                                            null,
                                            6
                                          ),
                                          S(Q)
                                            ? m(``, !0)
                                            : (d(), x(`span`, Re, a(e), 1))
                                        ]),
                                        _: 2
                                      },
                                      1032,
                                      [
                                        `class`,
                                        `title`,
                                        `aria-label`,
                                        `onClick`
                                      ]
                                    )
                                  )
                                ),
                                128
                              ))
                            ],
                            2
                          )
                        ]),
                        b(`div`, ze, [
                          b(`h2`, Be, a(S(N)(`menu.customPrimaryColor`)), 1),
                          b(
                            `div`,
                            { ref_key: `pickColorsContainer`, ref: X },
                            [
                              S(X)
                                ? (d(),
                                  C(
                                    S(ae),
                                    {
                                      key: 0,
                                      value: S(F),
                                      'onUpdate:value': (o[2] ||= (e) =>
                                        h(F) ? (F.value = e) : null),
                                      'show-alpha': ``,
                                      format: S(Lt),
                                      'format-options': S(Rt),
                                      theme: S(pt) ? `dark` : `light`,
                                      'popup-container': S(X),
                                      onChange: J
                                    },
                                    null,
                                    8,
                                    [
                                      `value`,
                                      `format`,
                                      `format-options`,
                                      `theme`,
                                      `popup-container`
                                    ]
                                  ))
                                : m(``, !0)
                            ],
                            512
                          )
                        ]),
                        b(`div`, Ve, [
                          b(`h2`, He, a(S(N)(`rightSlider.headingStyle`)), 1),
                          b(`div`, Ue, [
                            r(
                              E,
                              {
                                modelValue: S(W),
                                'onUpdate:modelValue': (o[3] ||= (e) =>
                                  h(W) ? (W.value = e) : null)
                              },
                              {
                                default: y(() => [
                                  r(
                                    p,
                                    { class: `w-[120px]` },
                                    {
                                      default: y(() => [
                                        r(
                                          f,
                                          {
                                            placeholder: S(N)(
                                              `rightSlider.selectHeading`
                                            )
                                          },
                                          null,
                                          8,
                                          [`placeholder`]
                                        )
                                      ]),
                                      _: 1
                                    }
                                  ),
                                  r(v, null, {
                                    default: y(() => [
                                      (d(!0),
                                      x(
                                        g,
                                        null,
                                        u(
                                          S(P).headingLevelOptions,
                                          ({ label: e, value: t }) => (
                                            d(),
                                            C(
                                              _,
                                              { key: t, value: t },
                                              {
                                                default: y(() => [s(a(e), 1)]),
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
                            ),
                            r(
                              E,
                              {
                                modelValue: S(G),
                                'onUpdate:modelValue': (o[4] ||= (e) =>
                                  h(G) ? (G.value = e) : null)
                              },
                              {
                                default: y(() => [
                                  r(
                                    p,
                                    { class: `flex-1` },
                                    {
                                      default: y(() => [
                                        r(
                                          f,
                                          {
                                            placeholder: S(N)(
                                              `rightSlider.selectStyle`
                                            )
                                          },
                                          {
                                            default: y(() => [s(a(S(ft)), 1)]),
                                            _: 1
                                          },
                                          8,
                                          [`placeholder`]
                                        )
                                      ]),
                                      _: 1
                                    }
                                  ),
                                  r(v, null, {
                                    default: y(() => [
                                      (d(!0),
                                      x(
                                        g,
                                        null,
                                        u(
                                          S(P).headingStyleOptions,
                                          ({ label: e, value: t }) => (
                                            d(),
                                            C(
                                              _,
                                              { key: t, value: t },
                                              {
                                                default: y(() => [s(a(e), 1)]),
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
                          ])
                        ]),
                        b(`div`, We, [
                          b(`h2`, Ge, a(S(N)(`menu.codeBlockTheme`)), 1),
                          r(
                            E,
                            {
                              modelValue: S(I),
                              'onUpdate:modelValue': [
                                (o[5] ||= (e) => (h(I) ? (I.value = e) : null)),
                                St
                              ]
                            },
                            {
                              default: y(() => [
                                r(p, null, {
                                  default: y(() => [
                                    r(
                                      f,
                                      {
                                        placeholder: S(N)(
                                          `rightSlider.selectCodeBlockTheme`
                                        )
                                      },
                                      null,
                                      8,
                                      [`placeholder`]
                                    )
                                  ]),
                                  _: 1
                                }),
                                r(v, null, {
                                  default: y(() => [
                                    (d(!0),
                                    x(
                                      g,
                                      null,
                                      u(
                                        S(P).codeBlockThemeOptions,
                                        ({ label: e, value: t }) => (
                                          d(),
                                          C(
                                            _,
                                            { key: e, value: t },
                                            {
                                              default: y(() => [s(a(e), 1)]),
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
                        b(`div`, Ke, [
                          b(`h2`, qe, a(S(N)(`menu.legendFormat`)), 1),
                          b(`div`, Je, [
                            (d(!0),
                            x(
                              g,
                              null,
                              u(
                                S(P).legendOptions,
                                ({ label: e, value: t }) => (
                                  d(),
                                  C(
                                    c,
                                    {
                                      key: t,
                                      class: i([
                                        `h-auto w-full px-1.5 py-2 text-xs whitespace-nowrap`,
                                        {
                                          'bg-accent text-accent-foreground ring-1 ring-primary/20 border-primary':
                                            S(ut) === t
                                        }
                                      ]),
                                      variant: `outline`,
                                      onClick: (e) => Ct(t)
                                    },
                                    { default: y(() => [s(a(e), 1)]), _: 2 },
                                    1032,
                                    [`class`, `onClick`]
                                  )
                                )
                              ),
                              128
                            ))
                          ])
                        ]),
                        b(`div`, Ye, [
                          r(
                            S(w),
                            {
                              for: `mac-code-block`,
                              class: `min-w-0 shrink text-xs leading-snug sm:text-sm`
                            },
                            {
                              default: y(() => [
                                s(a(S(N)(`menu.macCodeBlock`)), 1)
                              ]),
                              _: 1
                            }
                          ),
                          r(
                            S(T),
                            {
                              id: `mac-code-block`,
                              class: `shrink-0`,
                              'model-value': S(dt),
                              'onUpdate:modelValue': kt
                            },
                            null,
                            8,
                            [`model-value`]
                          )
                        ]),
                        b(`div`, Xe, [
                          r(
                            S(w),
                            {
                              for: `show-line-number`,
                              class: `min-w-0 shrink text-xs leading-snug sm:text-sm`
                            },
                            {
                              default: y(() => [
                                s(a(S(N)(`rightSlider.codeBlockLineNumber`)), 1)
                              ]),
                              _: 1
                            }
                          ),
                          r(
                            S(T),
                            {
                              id: `show-line-number`,
                              class: `shrink-0`,
                              'model-value': S(L),
                              'onUpdate:modelValue': At
                            },
                            null,
                            8,
                            [`model-value`]
                          )
                        ]),
                        b(`div`, Ze, [
                          r(
                            S(w),
                            {
                              for: `cite-status`,
                              class: `min-w-0 shrink text-xs leading-snug sm:text-sm`
                            },
                            {
                              default: y(() => [
                                s(a(S(N)(`rightSlider.citeStatus`)), 1)
                              ]),
                              _: 1
                            }
                          ),
                          r(
                            S(T),
                            {
                              id: `cite-status`,
                              class: `shrink-0`,
                              'model-value': S(R),
                              'onUpdate:modelValue': jt
                            },
                            null,
                            8,
                            [`model-value`]
                          )
                        ]),
                        b(`div`, Qe, [
                          r(
                            S(w),
                            {
                              for: `use-indent`,
                              class: `min-w-0 shrink text-xs leading-snug sm:text-sm`
                            },
                            {
                              default: y(() => [
                                s(a(S(N)(`rightSlider.paragraphIndent`)), 1)
                              ]),
                              _: 1
                            }
                          ),
                          r(
                            S(T),
                            {
                              id: `use-indent`,
                              class: `shrink-0`,
                              'model-value': S(z),
                              'onUpdate:modelValue': Mt
                            },
                            null,
                            8,
                            [`model-value`]
                          )
                        ]),
                        b(`div`, $e, [
                          r(
                            S(w),
                            {
                              for: `use-justify`,
                              class: `min-w-0 shrink text-xs leading-snug sm:text-sm`
                            },
                            {
                              default: y(() => [
                                s(a(S(N)(`rightSlider.paragraphJustify`)), 1)
                              ]),
                              _: 1
                            }
                          ),
                          r(
                            S(T),
                            {
                              id: `use-justify`,
                              class: `shrink-0`,
                              'model-value': S(B),
                              'onUpdate:modelValue': Nt
                            },
                            null,
                            8,
                            [`model-value`]
                          )
                        ]),
                        b(`div`, et, [
                          r(
                            S(w),
                            {
                              for: `count-status`,
                              class: `min-w-0 shrink text-xs leading-snug sm:text-sm`
                            },
                            {
                              default: y(() => [
                                s(a(S(N)(`rightSlider.wordCount`)), 1)
                              ]),
                              _: 1
                            }
                          ),
                          r(
                            S(T),
                            {
                              id: `count-status`,
                              class: `shrink-0`,
                              'model-value': S(V),
                              'onUpdate:modelValue': Ft
                            },
                            null,
                            8,
                            [`model-value`]
                          )
                        ]),
                        b(`div`, tt, [
                          b(`h2`, nt, a(S(N)(`rightSlider.styleConfig`)), 1),
                          r(
                            c,
                            { variant: `destructive`, onClick: It },
                            {
                              default: y(() => [s(a(S(N)(`menu.reset`)), 1)]),
                              _: 1
                            }
                          )
                        ])
                      ],
                      2
                    )
                  ],
                  6
                )
              ],
              64
            )
          );
        };
      }
    }),
    [[`__scopeId`, `data-v-e4c6e72f`]]
  );
export { A as default };
