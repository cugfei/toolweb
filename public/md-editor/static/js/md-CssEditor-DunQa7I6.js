import { i as e, n as t, r as n, t as ee } from './md-DialogTitle-MBMDDdKC.js';
import { t as te } from './md-DialogFooter-DBokRnrc.js';
import { n as ne } from './md-button-DxHP6y8J.js';
import {
  a as re,
  i as ie,
  n as ae,
  r as oe,
  t as se
} from './md-SelectContent-Cs0q41fK.js';
import { t as ce } from './md-Input-DNsKHqCG.js';
import { t as le } from './md-DialogDescription-BUNqkEmt.js';
import {
  n as ue,
  r as de,
  t as fe
} from './md-DropdownMenuTrigger-DnUIl_At.js';
import { n as pe, t as me } from './md-DropdownMenuSeparator-D_gTBazM.js';
import { t as he } from './md-DropdownMenuItem-COjR7YHQ.js';
import {
  C as r,
  Ct as ge,
  Et as i,
  F as _e,
  Q as a,
  R as ve,
  S as o,
  T as s,
  Tt as ye,
  U as be,
  V as c,
  _ as l,
  b as u,
  c as xe,
  ct as d,
  d as f,
  i as Se,
  l as Ce,
  m as we,
  nt as Te,
  p as Ee,
  pt as p,
  r as m,
  tt as h,
  u as g,
  v as _,
  x as v,
  xt as y,
  y as b,
  z as x
} from './md-vendor_vue-CF0U36Rj.js';
import { t as De } from './md-check--todnei8.js';
import { t as Oe } from './md-circle-question-mark-DvlhmipX.js';
import { t as S } from './md-download-lmxa2J5n.js';
import { n as ke, r as Ae } from './md-MenuSeparator-D-uE0S3J.js';
import { t as je } from './md-eye-BFrslavR.js';
import { t as Me } from './md-plus-DstaRJn1.js';
import { o as C } from './md-utils-Buq_bOOn.js';
import { t as w } from './md-highlight-BMnXdw5F.js';
import {
  $ as T,
  M as E,
  N as Ne,
  Q as D,
  Z as Pe,
  _ as O,
  g as Fe,
  h as Ie,
  q as k,
  t as A
} from './md-ui-DJckfwlJ.js';
import { n as j } from './md-useLocalizedStyleOptions-DehKlYzV.js';
import { n as M } from './md-translate-DSI2C-kH.js';
import { t as N } from './md-clipboard-BL7NGecx.js';
import { t as Le } from './md-confirm-DS4SSi5_.js';
import { n as Re } from './md-editor-9Xem2EzE.js';
import { n as ze } from './md-marketplace-BcOZxBTZ.js';
import { n as Be } from './md-vue-i18n--AMuV9Ei.js';
import { n as P } from './md-lib-D7BV6VKb.js';
import { t as F } from './md-_plugin-vue_export-helper-BDNMzG2s.js';
function Ve(e, t, n, ee) {
  let te = T(n),
    ne = [
      `/**`,
      ` * MD 主题导出`,
      ` * 导出时间: ${new Date().toLocaleString()}`,
      ` * 说明: 该文件包含完整的主题样式，可直接使用`,
      ` */`,
      ``,
      te,
      ``,
      t,
      ``,
      e
    ].filter(Boolean).join(`
`);
  return k(ne, `${ee}.css`, `text/css`), ne;
}
var He = {
    class: `flex items-center h-9 px-2 shrink-0 border-b border-border`
  },
  Ue = {
    class: `flex-1 flex items-center gap-0 overflow-x-auto custom-scrollbar min-w-0 h-full`,
    role: `tablist`
  },
  We = [
    `aria-selected`,
    `tabindex`,
    `onClick`,
    `onKeydown`,
    `onDblclick`,
    `onContextmenu`
  ],
  Ge = { key: 2, class: `truncate max-w-[100px]` },
  Ke = {
    key: 3,
    class: `absolute bottom-0 left-2 right-2 h-[2px] rounded-full bg-primary`
  },
  qe = [`aria-label`, `title`],
  Je = { class: `flex items-center shrink-0` },
  Ye = [`title`, `aria-label`],
  Xe = [`title`, `aria-label`],
  Ze = [`title`, `aria-label`],
  Qe = [`lang`],
  $e = [`placeholder`],
  et = {
    key: 0,
    class: `shrink-0 border-t border-border bg-background px-3 pt-2 pb-3 space-y-2`
  },
  tt = { class: `flex items-center justify-between text-xs` },
  nt = { class: `text-muted-foreground` },
  rt = { class: `text-foreground font-semibold` },
  it = { class: `flex items-center gap-2 text-muted-foreground` },
  at = { class: `flex` },
  ot = [`title`, `aria-label`, `disabled`],
  st = [`title`, `aria-label`, `disabled`],
  ct = { class: `space-y-4` },
  lt = { class: `space-y-2` },
  ut = { class: `text-sm font-medium` },
  dt = { class: `space-y-2` },
  ft = { class: `text-sm font-medium` },
  pt = { class: `text-xs text-muted-foreground` },
  mt = { class: `space-y-3 text-sm text-muted-foreground leading-relaxed` },
  ht = { class: `space-y-4 flex-1 min-h-0 flex flex-col` },
  gt = { class: `space-y-2` },
  _t = { class: `text-sm font-medium` },
  vt = { class: `flex-1 min-h-0 border rounded-lg overflow-auto` },
  yt = { class: `h-full overflow-auto bg-muted text-sm` },
  bt = [`innerHTML`],
  I = F(
    s({
      __name: `CssEditor`,
      setup(s) {
        let { t: T } = Be(),
          k = Le(),
          F = O(),
          I = A(),
          xt = Ie(),
          St = Re(),
          L = Fe(),
          { isMobile: R } = m(I),
          { cssContentConfig: z, isSelectMode: B, selectedIds: V } = m(F),
          Ct = p(!1);
        a(
          () => I.isShowCssEditor,
          () => {
            R.value && (Ct.value = !0);
          }
        ),
          a(
            () => R.value,
            () => {
              Ct.value = !1;
            }
          );
        let H = p(!1),
          U = p(``),
          W = p(null),
          G = p(``),
          wt = null;
        function Tt(e) {
          wt = e;
        }
        function Et(e) {
          (W.value = e.id),
            (G.value = e.title),
            _e(() => {
              wt?.select();
            });
        }
        function Dt() {
          let e = W.value;
          if (!e) return;
          let t = G.value.trim();
          if (!t) {
            P.error(T(`cssEditor.schemeNameRequired`)), (W.value = null);
            return;
          }
          let n = z.value.tabs.find((t) => t.id === e);
          n &&
            t !== n.title &&
            ((n.title = t),
            (n.name = t),
            (n.updateDatetime = new Date()),
            P.success(T(`post.editSuccess`))),
            (W.value = null);
        }
        function Ot() {
          W.value = null;
        }
        async function kt() {
          await _e();
          let e = document.querySelector(`.cssEditor-wrapper .css-tab-active`);
          e &&
            e.scrollIntoView({
              behavior: `smooth`,
              block: `nearest`,
              inline: `center`
            });
        }
        function At(e) {
          (U.value = e), (H.value = !0);
        }
        function jt() {
          U.value.trim()
            ? (F.renameTab(U.value),
              (H.value = !1),
              P.success(T(`post.editSuccess`)))
            : P.error(T(`cssEditor.editNameFailed`));
        }
        let K = p(!1),
          q = p(!1),
          J = p(``),
          Y = p(`blank`);
        async function Mt() {
          if (!J.value.trim()) {
            P.error(T(`cssEditor.createNameFailed`));
            return;
          }
          let e = ``;
          e = Y.value === `blank` ? E(M()) : D[Y.value];
          let t = J.value;
          F.addCssContentTab(t, e),
            (K.value = !1),
            P.success(T(`cssEditor.createSuccess`)),
            (Y.value = `blank`),
            kt();
        }
        function Nt(e) {
          k.confirm({
            title: T(`confirm.tip`),
            description: T(`cssEditor.deleteSchemeConfirm`),
            onConfirm: () => {
              let t = z.value.tabs;
              if (t.length === 1) {
                P.warning(T(`cssEditor.keepOneScheme`));
                return;
              }
              let n = z.value.active;
              n === e &&
                t.forEach((ee, te) => {
                  if (ee.id === e) {
                    let e = t[te + 1] || t[te - 1];
                    e && (n = e.id);
                  }
                }),
                F.tabChanged(n),
                (z.value.tabs = t.filter((t) => t.id !== e)),
                P.success(T(`common.deleteSuccess`));
            }
          });
        }
        function Pt() {
          (J.value = T(`cssEditor.schemeDefaultName`, {
            index: z.value.tabs.length + 1
          })),
            (Y.value = `blank`),
            (K.value = !0);
        }
        let X = p(!1),
          Z = p(`default`),
          Ft = l(() => w.highlight(D[Z.value], { language: `css` }).value),
          Q = p(null),
          It = p(!1),
          Lt = p({ x: 0, y: 0 });
        function Rt(e, t) {
          e.preventDefault(),
            e.stopPropagation(),
            (Q.value = t),
            (Lt.value = { x: e.clientX, y: e.clientY }),
            (It.value = !0);
        }
        function $() {
          (It.value = !1), (Q.value = null);
        }
        function zt() {
          let e = z.value.tabs.find((e) => e.id === Q.value);
          e && At(e.name), $();
        }
        function Bt() {
          Q.value && F.exportSingleTab(Q.value), $();
        }
        function Vt() {
          Q.value && Nt(Q.value), $();
        }
        function Ht() {
          Q.value && (F.toggleSelectMode(), F.toggleSelectTab(Q.value)), $();
        }
        let Ut = l(
          () =>
            z.value.tabs.length > 0 && V.value.length === z.value.tabs.length
        );
        function Wt() {
          let e = V.value.length,
            t =
              e === 1
                ? T(`confirm.deleteItem`, {
                    name:
                      z.value.tabs.find((e) => e.id === V.value[0])?.title ?? ``
                  })
                : T(`confirm.deleteCssScheme`, { count: e });
          k.confirm({
            title: T(`confirm.tip`),
            description: t,
            confirmText: T(`post.confirmDelete`),
            destructive: !0,
            onConfirm: () => {
              F.batchDeleteTabs();
            }
          });
        }
        function Gt(e) {
          B.value ? F.toggleSelectTab(e) : Xt(e);
        }
        function Kt() {
          F.toggleSelectMode();
        }
        function qt() {
          (Z.value = `default`), (X.value = !0);
        }
        async function Jt() {
          let e = D[Z.value];
          await N(e), P.success(T(`common.copiedToClipboard`));
        }
        function Yt() {
          (X.value = !1),
            (Y.value = Z.value),
            (J.value = T(`cssEditor.basedOnTheme`, { theme: j(T, Z.value) })),
            (K.value = !0);
        }
        function Xt(e) {
          F.tabChanged(e), kt();
        }
        ve(() => {
          let e = () => {
            L.applyCurrentTheme(), L.updateCodeTheme();
            let e = St.getContent();
            xt.render(e);
          };
          F.setOnTabChangedCallback(e),
            F.initCssEditor(e),
            kt(),
            document.addEventListener(`click`, $);
        }),
          x(() => {
            document.removeEventListener(`click`, $);
          });
        function Zt() {
          let e = z.value.tabs.find((e) => e.id === z.value.active);
          if (!e) {
            P.error(T(`cssEditor.schemeNotFound`));
            return;
          }
          let t = e.title || e.name,
            n = D.default;
          if (L.theme === 'default') n = D.default;
          else if (Pe(L.theme)) n = `${D.default}\n\n${D[L.theme]}`;
          else if (Ne(L.theme)) {
            let e = ze().getInstalledThemeCss(L.theme);
            e && (n = `${D.default}\n\n${e}`);
          }
          Ve(
            e.content,
            n,
            {
              primaryColor: L.primaryColor,
              fontFamily: L.fontFamily,
              fontSize: L.fontSize,
              lineHeight: L.lineHeight,
              blockSpacing: L.blockSpacing,
              linkColor: L.linkColor,
              blockquoteBackground: L.blockquoteBackground
            },
            t
          );
        }
        return (_e, a) => {
          let ve = fe,
            s = he,
            l = me,
            p = ue,
            m = de,
            x = ee,
            w = le,
            E = t,
            Ne = ce,
            D = ae,
            Pe = oe,
            O = ie,
            Fe = se,
            Ie = re,
            k = ne,
            A = te,
            M = n,
            N = e;
          return (
            c(),
            v(
              Ee,
              null,
              [
                y(R) && y(I).isShowCssEditor
                  ? (c(),
                    v(`div`, {
                      key: 0,
                      class: `fixed inset-0 bg-black/50 z-40`,
                      onClick: (a[0] ||= (e) => (y(I).isShowCssEditor = !1))
                    }))
                  : u(``, !0),
                Te(
                  _(
                    `div`,
                    {
                      class: ge([
                        `cssEditor-wrapper h-full flex flex-col overflow-y-auto`,
                        {
                          'fixed top-0 right-0 w-full h-full z-100 bg-background border-l shadow-lg mobile-css-editor':
                            y(R),
                          animate: y(R) && y(Ct)
                        }
                      ]),
                      style: ye(
                        y(R)
                          ? {
                              transform: y(I).isShowCssEditor
                                ? `translateX(0)`
                                : `translateX(100%)`
                            }
                          : void 0
                      )
                    },
                    [
                      _(`div`, He, [
                        _(`div`, Ue, [
                          (c(!0),
                          v(
                            Ee,
                            null,
                            be(
                              y(z).tabs,
                              (e) => (
                                c(),
                                v(
                                  `div`,
                                  {
                                    key: e.id,
                                    class: `group/tab relative flex items-center shrink-0 h-full`
                                  },
                                  [
                                    _(
                                      `div`,
                                      {
                                        role: `tab`,
                                        'aria-selected':
                                          y(z).active === e.id && !y(B),
                                        tabindex: y(W) === e.id ? -1 : 0,
                                        class: ge([
                                          `relative flex items-center gap-1.5 h-full px-3 text-xs transition-colors duration-150`,
                                          [
                                            y(z).active === e.id && !y(B)
                                              ? `css-tab-active text-foreground font-medium`
                                              : `text-muted-foreground hover:text-foreground`,
                                            y(B) && y(V).includes(e.id)
                                              ? `bg-accent text-accent-foreground`
                                              : ``
                                          ]
                                        ]),
                                        onClick: (t) => Gt(e.id),
                                        onKeydown: [
                                          g(
                                            f((t) => Gt(e.id), [`prevent`]),
                                            [`enter`]
                                          ),
                                          g(
                                            f((t) => Gt(e.id), [`prevent`]),
                                            [`space`]
                                          )
                                        ],
                                        onDblclick: f((t) => Et(e), [`stop`]),
                                        onContextmenu: (t) => Rt(t, e.id)
                                      },
                                      [
                                        y(B)
                                          ? (c(),
                                            v(
                                              `span`,
                                              {
                                                key: 0,
                                                class: ge([
                                                  `inline-flex items-center justify-center size-4 rounded border transition-colors mr-1`,
                                                  y(V).includes(e.id)
                                                    ? `bg-primary border-primary text-primary-foreground`
                                                    : `border-border`
                                                ])
                                              },
                                              [
                                                y(V).includes(e.id)
                                                  ? (c(),
                                                    b(y(De), {
                                                      key: 0,
                                                      class: `size-3`
                                                    }))
                                                  : u(``, !0)
                                              ],
                                              2
                                            ))
                                          : u(``, !0),
                                        y(W) === e.id
                                          ? Te(
                                              (c(),
                                              v(
                                                `input`,
                                                {
                                                  key: 1,
                                                  ref_for: !0,
                                                  ref: Tt,
                                                  'onUpdate:modelValue':
                                                    (a[1] ||= (e) =>
                                                      d(G)
                                                        ? (G.value = e)
                                                        : null),
                                                  class: `w-[80px] bg-transparent outline-none border-b border-primary text-xs`,
                                                  onClick: (a[2] ||=
                                                    f(() => {}, [`stop`])),
                                                  onKeyup: [
                                                    g(Dt, [`enter`]),
                                                    g(Ot, [`escape`])
                                                  ],
                                                  onBlur: Dt
                                                },
                                                null,
                                                544
                                              )),
                                              [[xe, y(G)]]
                                            )
                                          : (c(), v(`span`, Ge, i(e.title), 1)),
                                        y(z).active === e.id && !y(B)
                                          ? (c(), v(`span`, Ke))
                                          : u(``, !0)
                                      ],
                                      42,
                                      We
                                    ),
                                    y(z).active === e.id && !y(B)
                                      ? (c(),
                                        b(
                                          m,
                                          { key: 0 },
                                          {
                                            default: h(() => [
                                              r(
                                                ve,
                                                { 'as-child': `` },
                                                {
                                                  default: h(() => [
                                                    _(
                                                      `button`,
                                                      {
                                                        type: `button`,
                                                        class: `-ml-2 mr-1 inline-flex items-center justify-center size-4 rounded text-muted-foreground/60 hover:text-foreground hover:bg-black/5 dark:hover:bg-white/10 transition-colors duration-100 cursor-pointer`,
                                                        'aria-label':
                                                          y(T)(
                                                            `common.moreActions`
                                                          ),
                                                        title:
                                                          y(T)(
                                                            `common.moreActions`
                                                          ),
                                                        onClick: (a[3] ||=
                                                          f(() => {}, [`stop`]))
                                                      },
                                                      [
                                                        r(y(Ae), {
                                                          class: `size-3`
                                                        })
                                                      ],
                                                      8,
                                                      qe
                                                    )
                                                  ]),
                                                  _: 1
                                                }
                                              ),
                                              r(
                                                p,
                                                {
                                                  align: `start`,
                                                  class: `w-32`
                                                },
                                                {
                                                  default: h(() => [
                                                    r(
                                                      s,
                                                      {
                                                        onClick: f(
                                                          (t) => At(e.name),
                                                          [`stop`]
                                                        )
                                                      },
                                                      {
                                                        default: h(() => [
                                                          r(y(ke), {
                                                            class: `mr-2 size-4`
                                                          }),
                                                          o(
                                                            ` ` +
                                                              i(
                                                                y(T)(
                                                                  `common.rename`
                                                                )
                                                              ),
                                                            1
                                                          )
                                                        ]),
                                                        _: 1
                                                      },
                                                      8,
                                                      [`onClick`]
                                                    ),
                                                    r(
                                                      s,
                                                      {
                                                        onClick: f(
                                                          (t) =>
                                                            y(
                                                              F
                                                            ).exportSingleTab(
                                                              e.id
                                                            ),
                                                          [`stop`]
                                                        )
                                                      },
                                                      {
                                                        default: h(() => [
                                                          r(y(S), {
                                                            class: `mr-2 size-4`
                                                          }),
                                                          o(
                                                            ` ` +
                                                              i(
                                                                y(T)(
                                                                  `common.export`
                                                                )
                                                              ),
                                                            1
                                                          )
                                                        ]),
                                                        _: 1
                                                      },
                                                      8,
                                                      [`onClick`]
                                                    ),
                                                    r(l),
                                                    y(z).tabs.length > 1
                                                      ? (c(),
                                                        b(
                                                          s,
                                                          {
                                                            key: 0,
                                                            class: `text-destructive focus:text-destructive`,
                                                            onClick: f(
                                                              (t) => Nt(e.id),
                                                              [`stop`]
                                                            )
                                                          },
                                                          {
                                                            default: h(() => [
                                                              r(y(C), {
                                                                class: `mr-2 size-4`
                                                              }),
                                                              o(
                                                                ` ` +
                                                                  i(
                                                                    y(T)(
                                                                      `common.delete`
                                                                    )
                                                                  ),
                                                                1
                                                              )
                                                            ]),
                                                            _: 1
                                                          },
                                                          8,
                                                          [`onClick`]
                                                        ))
                                                      : u(``, !0),
                                                    r(
                                                      s,
                                                      {
                                                        onClick: f(
                                                          (t) => {
                                                            y(
                                                              F
                                                            ).toggleSelectMode(),
                                                              y(
                                                                F
                                                              ).toggleSelectTab(
                                                                e.id
                                                              );
                                                          },
                                                          [`stop`]
                                                        )
                                                      },
                                                      {
                                                        default: h(() => [
                                                          r(y(pe), {
                                                            class: `mr-2 size-4`
                                                          }),
                                                          o(
                                                            ` ` +
                                                              i(
                                                                y(T)(
                                                                  `cssEditor.multiSelect`
                                                                )
                                                              ),
                                                            1
                                                          )
                                                        ]),
                                                        _: 1
                                                      },
                                                      8,
                                                      [`onClick`]
                                                    )
                                                  ]),
                                                  _: 2
                                                },
                                                1024
                                              )
                                            ]),
                                            _: 2
                                          },
                                          1024
                                        ))
                                      : u(``, !0)
                                  ]
                                )
                              )
                            ),
                            128
                          ))
                        ]),
                        _(`div`, Je, [
                          _(
                            `button`,
                            {
                              type: `button`,
                              class: `inline-flex items-center justify-center size-7 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors duration-150`,
                              title: y(T)(`cssEditor.newTitle`),
                              'aria-label': y(T)(`cssEditor.newTitle`),
                              onClick: Pt
                            },
                            [r(y(Me), { class: `size-3.5` })],
                            8,
                            Ye
                          ),
                          r(m, null, {
                            default: h(() => [
                              r(
                                ve,
                                { 'as-child': `` },
                                {
                                  default: h(() => [
                                    _(
                                      `button`,
                                      {
                                        type: `button`,
                                        class: `inline-flex items-center justify-center size-7 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors duration-150`,
                                        title: y(T)(`common.more`),
                                        'aria-label': y(T)(`common.more`)
                                      },
                                      [r(y(Ae), { class: `size-3.5` })],
                                      8,
                                      Xe
                                    )
                                  ]),
                                  _: 1
                                }
                              ),
                              r(
                                p,
                                { align: `end`, class: `w-48` },
                                {
                                  default: h(() => [
                                    r(
                                      s,
                                      { onClick: qt },
                                      {
                                        default: h(() => [
                                          r(y(je), { class: `mr-2 size-4` }),
                                          o(
                                            ` ` +
                                              i(
                                                y(T)(
                                                  `cssEditor.viewBuiltinTitle`
                                                )
                                              ),
                                            1
                                          )
                                        ]),
                                        _: 1
                                      }
                                    ),
                                    r(
                                      s,
                                      { onClick: Zt },
                                      {
                                        default: h(() => [
                                          r(y(S), { class: `mr-2 size-4` }),
                                          o(` ` + i(y(T)(`common.export`)), 1)
                                        ]),
                                        _: 1
                                      }
                                    ),
                                    r(l),
                                    r(
                                      s,
                                      {
                                        onClick: (a[4] ||= (e) =>
                                          (q.value = !0))
                                      },
                                      {
                                        default: h(() => [
                                          r(y(Oe), { class: `mr-2 size-4` }),
                                          o(
                                            ` ` +
                                              i(y(T)(`cssEditor.tipsTitle`)),
                                            1
                                          )
                                        ]),
                                        _: 1
                                      }
                                    )
                                  ]),
                                  _: 1
                                }
                              )
                            ]),
                            _: 1
                          }),
                          _(
                            `button`,
                            {
                              type: `button`,
                              class: `inline-flex items-center justify-center size-7 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors duration-150`,
                              title: y(T)(`common.close`),
                              'aria-label': y(T)(`common.close`),
                              onClick: (a[5] ||= (e) =>
                                (y(I).isShowCssEditor = !1))
                            },
                            [r(y(C), { class: `size-3.5` })],
                            8,
                            Ze
                          )
                        ])
                      ]),
                      _(
                        `div`,
                        { class: `flex-1 min-h-0`, lang: y(`und`) },
                        [
                          _(
                            `textarea`,
                            {
                              id: `cssEditor`,
                              type: `textarea`,
                              placeholder: y(T)(`cssEditor.cssPlaceholder`)
                            },
                            null,
                            8,
                            $e
                          )
                        ],
                        8,
                        Qe
                      ),
                      r(
                        Se,
                        { name: `slide-up` },
                        {
                          default: h(() => [
                            y(B)
                              ? (c(),
                                v(`div`, et, [
                                  _(`div`, tt, [
                                    _(`span`, nt, [
                                      o(i(y(T)(`common.selected`)) + ` `, 1),
                                      _(`strong`, rt, i(y(V).length), 1),
                                      o(
                                        ` ` + i(y(T)(`cssEditor.selectedUnit`)),
                                        1
                                      )
                                    ]),
                                    _(`div`, it, [
                                      _(
                                        `button`,
                                        {
                                          class: `hover:text-foreground transition-colors`,
                                          onClick: (a[6] ||= (e) =>
                                            y(Ut)
                                              ? y(F).clearSelection()
                                              : y(F).selectAllTabs())
                                        },
                                        i(
                                          y(Ut)
                                            ? y(T)(`common.deselectAll`)
                                            : y(T)(`common.selectAll`)
                                        ),
                                        1
                                      ),
                                      (a[23] ||= _(
                                        `span`,
                                        { class: `opacity-30` },
                                        `·`,
                                        -1
                                      )),
                                      _(
                                        `button`,
                                        {
                                          class: `hover:text-foreground transition-colors`,
                                          onClick: Kt
                                        },
                                        i(y(T)(`common.done`)),
                                        1
                                      )
                                    ])
                                  ]),
                                  _(`div`, at, [
                                    _(
                                      `button`,
                                      {
                                        type: `button`,
                                        class: `flex flex-1 items-center justify-center rounded-md py-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:pointer-events-none disabled:opacity-35`,
                                        title: y(T)(`common.export`),
                                        'aria-label': y(T)(`common.export`),
                                        disabled: !y(V).length,
                                        onClick: (a[7] ||= (...e) =>
                                          y(F).batchExportTabs &&
                                          y(F).batchExportTabs(...e))
                                      },
                                      [r(y(S), { class: `size-4` })],
                                      8,
                                      ot
                                    ),
                                    (a[24] ||= _(
                                      `div`,
                                      {
                                        class: `mx-1 self-center h-5 w-px bg-border/60 shrink-0`
                                      },
                                      null,
                                      -1
                                    )),
                                    _(
                                      `button`,
                                      {
                                        type: `button`,
                                        class: `flex flex-1 items-center justify-center rounded-md py-2 text-destructive/60 transition-colors hover:bg-destructive/8 hover:text-destructive disabled:pointer-events-none disabled:opacity-35`,
                                        title:
                                          y(V).length >= y(z).tabs.length
                                            ? y(T)(
                                                `cssEditor.deleteSchemeMinOne`
                                              )
                                            : y(T)(`common.delete`),
                                        'aria-label':
                                          y(V).length >= y(z).tabs.length
                                            ? y(T)(
                                                `cssEditor.deleteSchemeMinOne`
                                              )
                                            : y(T)(`common.delete`),
                                        disabled:
                                          !y(V).length ||
                                          y(V).length >= y(z).tabs.length,
                                        onClick: (a[8] ||= (e) => Wt())
                                      },
                                      [r(y(C), { class: `size-4` })],
                                      8,
                                      st
                                    )
                                  ])
                                ]))
                              : u(``, !0)
                          ]),
                          _: 1
                        }
                      ),
                      (c(),
                      b(we, { to: `body` }, [
                        y(It)
                          ? (c(),
                            v(
                              `div`,
                              {
                                key: 0,
                                class: `fixed z-50 min-w-[120px] rounded-md border border-border bg-background p-1 shadow-md animate-in fade-in-0 zoom-in-95`,
                                style: ye({
                                  left: `${y(Lt).x}px`,
                                  top: `${y(Lt).y}px`
                                }),
                                onClick: (a[9] ||= f(() => {}, [`stop`]))
                              },
                              [
                                _(
                                  `button`,
                                  {
                                    class: `flex w-full items-center rounded-sm px-2 py-1.5 text-xs text-foreground hover:bg-accent transition-colors`,
                                    onClick: zt
                                  },
                                  [
                                    r(y(ke), { class: `mr-2 size-3.5` }),
                                    o(` ` + i(y(T)(`common.rename`)), 1)
                                  ]
                                ),
                                _(
                                  `button`,
                                  {
                                    class: `flex w-full items-center rounded-sm px-2 py-1.5 text-xs text-foreground hover:bg-accent transition-colors`,
                                    onClick: Bt
                                  },
                                  [
                                    r(y(S), { class: `mr-2 size-3.5` }),
                                    o(` ` + i(y(T)(`common.export`)), 1)
                                  ]
                                ),
                                (a[25] ||= _(
                                  `div`,
                                  { class: `my-1 h-px bg-border` },
                                  null,
                                  -1
                                )),
                                y(z).tabs.length > 1
                                  ? (c(),
                                    v(
                                      `button`,
                                      {
                                        key: 0,
                                        class: `flex w-full items-center rounded-sm px-2 py-1.5 text-xs text-destructive hover:bg-destructive/8 transition-colors`,
                                        onClick: Vt
                                      },
                                      [
                                        r(y(C), { class: `mr-2 size-3.5` }),
                                        o(` ` + i(y(T)(`common.delete`)), 1)
                                      ]
                                    ))
                                  : u(``, !0),
                                _(
                                  `button`,
                                  {
                                    class: `flex w-full items-center rounded-sm px-2 py-1.5 text-xs text-foreground hover:bg-accent transition-colors`,
                                    onClick: Ht
                                  },
                                  [
                                    r(y(pe), { class: `mr-2 size-3.5` }),
                                    o(` ` + i(y(T)(`cssEditor.multiSelect`)), 1)
                                  ]
                                )
                              ],
                              4
                            ))
                          : u(``, !0)
                      ])),
                      r(
                        N,
                        {
                          open: y(K),
                          'onUpdate:open': (a[14] ||= (e) =>
                            d(K) ? (K.value = e) : null)
                        },
                        {
                          default: h(() => [
                            r(
                              M,
                              { class: `sm:max-w-[425px]` },
                              {
                                default: h(() => [
                                  r(E, null, {
                                    default: h(() => [
                                      r(x, null, {
                                        default: h(() => [
                                          o(i(y(T)(`cssEditor.newTitle`)), 1)
                                        ]),
                                        _: 1
                                      }),
                                      r(w, null, {
                                        default: h(() => [
                                          o(
                                            i(y(T)(`cssEditor.newDescription`)),
                                            1
                                          )
                                        ]),
                                        _: 1
                                      })
                                    ]),
                                    _: 1
                                  }),
                                  _(`div`, ct, [
                                    _(`div`, lt, [
                                      _(
                                        `label`,
                                        ut,
                                        i(y(T)(`cssEditor.schemeName`)),
                                        1
                                      ),
                                      r(
                                        Ne,
                                        {
                                          modelValue: y(J),
                                          'onUpdate:modelValue': (a[10] ||= (
                                            e
                                          ) => (d(J) ? (J.value = e) : null)),
                                          placeholder: y(T)(
                                            `cssEditor.schemeNamePlaceholder`
                                          ),
                                          onKeyup: g(Mt, [`enter`])
                                        },
                                        null,
                                        8,
                                        [`modelValue`, `placeholder`]
                                      )
                                    ]),
                                    _(`div`, dt, [
                                      _(
                                        `label`,
                                        ft,
                                        i(y(T)(`cssEditor.initialTemplate`)),
                                        1
                                      ),
                                      r(
                                        Ie,
                                        {
                                          modelValue: y(Y),
                                          'onUpdate:modelValue': (a[11] ||= (
                                            e
                                          ) => (d(Y) ? (Y.value = e) : null))
                                        },
                                        {
                                          default: h(() => [
                                            r(Pe, null, {
                                              default: h(() => [
                                                r(
                                                  D,
                                                  {
                                                    placeholder: y(T)(
                                                      `cssEditor.selectTemplate`
                                                    )
                                                  },
                                                  null,
                                                  8,
                                                  [`placeholder`]
                                                )
                                              ]),
                                              _: 1
                                            }),
                                            r(Fe, null, {
                                              default: h(() => [
                                                r(
                                                  O,
                                                  { value: `blank` },
                                                  {
                                                    default: h(() => [
                                                      o(
                                                        i(
                                                          y(T)(
                                                            `cssEditor.blankScheme`
                                                          )
                                                        ),
                                                        1
                                                      )
                                                    ]),
                                                    _: 1
                                                  }
                                                ),
                                                r(
                                                  O,
                                                  { value: `default` },
                                                  {
                                                    default: h(() => [
                                                      o(
                                                        i(
                                                          y(T)(
                                                            `cssEditor.basedClassic`
                                                          )
                                                        ),
                                                        1
                                                      )
                                                    ]),
                                                    _: 1
                                                  }
                                                ),
                                                r(
                                                  O,
                                                  { value: `grace` },
                                                  {
                                                    default: h(() => [
                                                      o(
                                                        i(
                                                          y(T)(
                                                            `cssEditor.basedGrace`
                                                          )
                                                        ),
                                                        1
                                                      )
                                                    ]),
                                                    _: 1
                                                  }
                                                ),
                                                r(
                                                  O,
                                                  { value: `simple` },
                                                  {
                                                    default: h(() => [
                                                      o(
                                                        i(
                                                          y(T)(
                                                            `cssEditor.basedSimple`
                                                          )
                                                        ),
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
                                        },
                                        8,
                                        [`modelValue`]
                                      ),
                                      _(
                                        `p`,
                                        pt,
                                        i(y(T)(`cssEditor.templateHint`)),
                                        1
                                      )
                                    ])
                                  ]),
                                  r(A, null, {
                                    default: h(() => [
                                      r(
                                        k,
                                        {
                                          variant: `outline`,
                                          onClick: (a[12] ||= (e) =>
                                            (K.value = !1))
                                        },
                                        {
                                          default: h(() => [
                                            o(i(y(T)(`common.cancel`)), 1)
                                          ]),
                                          _: 1
                                        }
                                      ),
                                      r(
                                        k,
                                        { onClick: (a[13] ||= (e) => Mt()) },
                                        {
                                          default: h(() => [
                                            o(i(y(T)(`common.create`)), 1)
                                          ]),
                                          _: 1
                                        }
                                      )
                                    ]),
                                    _: 1
                                  })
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
                      r(
                        N,
                        {
                          open: y(H),
                          'onUpdate:open': (a[17] ||= (e) =>
                            d(H) ? (H.value = e) : null)
                        },
                        {
                          default: h(() => [
                            r(
                              M,
                              { class: `sm:max-w-[425px]` },
                              {
                                default: h(() => [
                                  r(E, null, {
                                    default: h(() => [
                                      r(x, null, {
                                        default: h(() => [
                                          o(
                                            i(
                                              y(T)(`cssEditor.editSchemeTitle`)
                                            ),
                                            1
                                          )
                                        ]),
                                        _: 1
                                      }),
                                      r(w, null, {
                                        default: h(() => [
                                          o(
                                            i(
                                              y(T)(
                                                `cssEditor.editSchemeDescription`
                                              )
                                            ),
                                            1
                                          )
                                        ]),
                                        _: 1
                                      })
                                    ]),
                                    _: 1
                                  }),
                                  r(
                                    Ne,
                                    {
                                      modelValue: y(U),
                                      'onUpdate:modelValue': (a[15] ||= (e) =>
                                        d(U) ? (U.value = e) : null),
                                      onKeyup: g(jt, [`enter`])
                                    },
                                    null,
                                    8,
                                    [`modelValue`]
                                  ),
                                  r(A, null, {
                                    default: h(() => [
                                      r(
                                        k,
                                        {
                                          variant: `outline`,
                                          onClick: (a[16] ||= (e) =>
                                            (H.value = !1))
                                        },
                                        {
                                          default: h(() => [
                                            o(i(y(T)(`common.cancel`)), 1)
                                          ]),
                                          _: 1
                                        }
                                      ),
                                      r(
                                        k,
                                        { onClick: jt },
                                        {
                                          default: h(() => [
                                            o(i(y(T)(`common.save`)), 1)
                                          ]),
                                          _: 1
                                        }
                                      )
                                    ]),
                                    _: 1
                                  })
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
                      r(
                        N,
                        {
                          open: y(q),
                          'onUpdate:open': (a[19] ||= (e) =>
                            d(q) ? (q.value = e) : null)
                        },
                        {
                          default: h(() => [
                            r(
                              M,
                              { class: `sm:max-w-[425px]` },
                              {
                                default: h(() => [
                                  r(E, null, {
                                    default: h(() => [
                                      r(x, null, {
                                        default: h(() => [
                                          o(i(y(T)(`cssEditor.tipsTitle`)), 1)
                                        ]),
                                        _: 1
                                      })
                                    ]),
                                    _: 1
                                  }),
                                  _(`div`, mt, [
                                    _(
                                      `p`,
                                      null,
                                      i(y(T)(`cssEditor.editorHint`)),
                                      1
                                    )
                                  ]),
                                  r(A, null, {
                                    default: h(() => [
                                      r(
                                        k,
                                        {
                                          variant: `outline`,
                                          onClick: (a[18] ||= (e) =>
                                            (q.value = !1))
                                        },
                                        {
                                          default: h(() => [
                                            o(i(y(T)(`common.close`)), 1)
                                          ]),
                                          _: 1
                                        }
                                      )
                                    ]),
                                    _: 1
                                  })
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
                    ],
                    6
                  ),
                  [[Ce, !y(R) || y(I).isShowCssEditor]]
                ),
                r(
                  N,
                  {
                    open: y(X),
                    'onUpdate:open': (a[22] ||= (e) =>
                      d(X) ? (X.value = e) : null)
                  },
                  {
                    default: h(() => [
                      r(
                        M,
                        { class: `sm:max-w-4xl max-h-[90vh] flex flex-col` },
                        {
                          default: h(() => [
                            r(E, null, {
                              default: h(() => [
                                r(x, null, {
                                  default: h(() => [
                                    o(i(y(T)(`cssEditor.viewBuiltinTitle`)), 1)
                                  ]),
                                  _: 1
                                }),
                                r(w, null, {
                                  default: h(() => [
                                    o(
                                      i(
                                        y(T)(`cssEditor.viewBuiltinDescription`)
                                      ),
                                      1
                                    )
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            _(`div`, ht, [
                              _(`div`, gt, [
                                _(
                                  `label`,
                                  _t,
                                  i(y(T)(`cssEditor.selectTheme`)),
                                  1
                                ),
                                r(
                                  Ie,
                                  {
                                    modelValue: y(Z),
                                    'onUpdate:modelValue': (a[20] ||= (e) =>
                                      d(Z) ? (Z.value = e) : null)
                                  },
                                  {
                                    default: h(() => [
                                      r(
                                        Pe,
                                        {
                                          class: `w-full mt-2 sm:w-[200px] focus-visible:ring-0 focus-visible:ring-offset-0`
                                        },
                                        {
                                          default: h(() => [
                                            r(
                                              D,
                                              {
                                                placeholder: y(T)(
                                                  `cssEditor.selectThemePlaceholder`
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
                                      r(Fe, null, {
                                        default: h(() => [
                                          r(
                                            O,
                                            { value: `default` },
                                            {
                                              default: h(() => [
                                                o(i(y(j)(y(T), `default`)), 1)
                                              ]),
                                              _: 1
                                            }
                                          ),
                                          r(
                                            O,
                                            { value: `grace` },
                                            {
                                              default: h(() => [
                                                o(i(y(j)(y(T), `grace`)), 1)
                                              ]),
                                              _: 1
                                            }
                                          ),
                                          r(
                                            O,
                                            { value: `simple` },
                                            {
                                              default: h(() => [
                                                o(i(y(j)(y(T), `simple`)), 1)
                                              ]),
                                              _: 1
                                            }
                                          )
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
                              _(`div`, vt, [
                                _(`pre`, yt, [
                                  _(
                                    `code`,
                                    { class: `hljs`, innerHTML: y(Ft) },
                                    null,
                                    8,
                                    bt
                                  )
                                ])
                              ])
                            ]),
                            r(A, null, {
                              default: h(() => [
                                r(
                                  k,
                                  {
                                    variant: `outline`,
                                    onClick: (a[21] ||= (e) => (X.value = !1))
                                  },
                                  {
                                    default: h(() => [
                                      o(i(y(T)(`common.close`)), 1)
                                    ]),
                                    _: 1
                                  }
                                ),
                                r(
                                  k,
                                  { variant: `outline`, onClick: Jt },
                                  {
                                    default: h(() => [
                                      o(i(y(T)(`cssEditor.copyAll`)), 1)
                                    ]),
                                    _: 1
                                  }
                                ),
                                r(
                                  k,
                                  { onClick: Yt },
                                  {
                                    default: h(() => [
                                      o(i(y(T)(`cssEditor.createFromTheme`)), 1)
                                    ]),
                                    _: 1
                                  }
                                )
                              ]),
                              _: 1
                            })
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
              ],
              64
            )
          );
        };
      }
    }),
    [[`__scopeId`, `data-v-7d073256`]]
  );
export { I as default };
