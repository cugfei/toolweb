import { i as e, n as t, r as n, t as r } from './md-DialogTitle-MBMDDdKC.js';
import { n as ee } from './md-button-DxHP6y8J.js';
import { t as te } from './md-Textarea-BUrTlWdA.js';
import { t as ne } from './md-Input-DNsKHqCG.js';
import { t as re } from './md-Label-_OWLj_Mi.js';
import { t as i } from './md-DialogDescription-BUNqkEmt.js';
import {
  C as a,
  Ct as o,
  Et as s,
  S as c,
  T as ie,
  U as ae,
  V as l,
  _ as u,
  b as d,
  ct as f,
  dt as p,
  p as m,
  pt as h,
  tt as g,
  v as _,
  x as v,
  xt as y,
  y as oe
} from './md-vendor_vue-CF0U36Rj.js';
import { t as b } from './md-createLucideIcon-jRURjY92.js';
import { t as se } from './md-clock-3P18iBzP.js';
import { n as ce, t as x } from './md-package-qm8AJ-5X.js';
import { t as le } from './md-file-input-ObsQH48m.js';
import { t as ue } from './md-file-text-D9GJKf36.js';
import { t as de } from './md-pencil-H60JkCBk.js';
import { t as fe } from './md-plus-DstaRJn1.js';
import { t as pe } from './md-search-BGvxHZBH.js';
import { t as me } from './md-trash-DX1bgyRM.js';
import { t as S } from './md-confirm-DS4SSi5_.js';
import { n as C } from './md-editor-9Xem2EzE.js';
import { n as w } from './md-post-ws792sXI.js';
import { t as T } from './md-template-Dbat9hNU.js';
import { t as E } from './md-ui-DJckfwlJ.js';
import { n as D } from './md-vue-i18n--AMuV9Ei.js';
import { n as O } from './md-lib-D7BV6VKb.js';
var k = b({
    name: `calendar`,
    size: 24,
    node: [
      [`path`, { d: `M8 2v3`, key: `1ioesn` }],
      [`path`, { d: `M16 2v3`, key: `otl347` }],
      [
        `rect`,
        { x: `3`, y: `3`, width: `18`, height: `18`, rx: `2`, key: `h1oib` }
      ],
      [`path`, { d: `M3 9h18`, key: `1pudct` }]
    ]
  }),
  A = { class: `flex-1 overflow-auto px-6 py-4` },
  j = { key: 0, class: `space-y-4 mb-6 p-4 border rounded-lg bg-muted/30` },
  M = { class: `flex items-center justify-between` },
  N = { class: `text-lg font-semibold` },
  P = { class: `space-y-4` },
  F = { class: `space-y-2` },
  I = { key: 0, class: `text-sm text-red-500` },
  L = { class: `space-y-2` },
  R = { class: `space-y-2` },
  z = { class: `flex gap-2 justify-end` },
  he = { key: 1, class: `flex gap-2 mb-4` },
  ge = { class: `relative flex-1` },
  _e = { key: 2, class: `space-y-3` },
  ve = { key: 0, class: `text-center py-12` },
  ye = { class: `text-muted-foreground mb-2` },
  be = { key: 0, class: `text-sm text-muted-foreground mb-4` },
  xe = { class: `flex items-start justify-between gap-4` },
  Se = { class: `flex-1 min-w-0` },
  Ce = { class: `flex items-center gap-2 mb-2` },
  we = { class: `font-medium truncate` },
  Te = { key: 0, class: `text-sm text-muted-foreground mb-2 line-clamp-2` },
  Ee = {
    class: `flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground`
  },
  De = { class: `flex items-center gap-1` },
  Oe = { class: `flex items-center gap-1` },
  ke = { class: `flex gap-1 flex-shrink-0` },
  B = ie({
    __name: `TemplateDialog`,
    setup(ie) {
      let { t: b, locale: B } = D(),
        Ae = S(),
        V = C(),
        H = w(),
        U = T(),
        W = E(),
        { toggleShowTemplateDialog: G } = W,
        K = h(``),
        q = u(() => U.searchTemplates(K.value)),
        J = h(!1),
        Y = h(`create`),
        X = h(``),
        Z = p({ name: ``, description: ``, content: `` }),
        Q = p({ name: `` });
      function je() {
        (Y.value = `create`),
          (Z.name = ``),
          (Z.description = ``),
          (Z.content = V.getContent()),
          (Q.name = ``),
          (J.value = !0);
      }
      function Me(e) {
        (Y.value = `edit`),
          (X.value = e.id),
          (Z.name = e.name),
          (Z.description = e.description || ``),
          (Z.content = e.content),
          (Q.name = ``),
          (J.value = !0);
      }
      function Ne() {
        return (
          (Q.name = ``),
          Z.name.trim()
            ? Z.name.trim().length > 50
              ? ((Q.name = b(`template.nameTooLong`)), !1)
              : !0
            : ((Q.name = b(`template.nameRequired`)), !1)
        );
      }
      function Pe() {
        Ne() &&
          (Y.value === `create`
            ? U.createTemplate({
                name: Z.name.trim(),
                description: Z.description.trim() || void 0,
                content: Z.content
              })
            : U.updateTemplate(X.value, {
                name: Z.name.trim(),
                description: Z.description.trim() || void 0,
                content: Z.content
              }),
          (J.value = !1));
      }
      function Fe() {
        J.value = !1;
      }
      function Ie(e) {
        let t = H.currentPost;
        t
          ? (H.updatePostContent(t.id, e.content),
            V.importContent(e.content),
            O.success(b(`template.appliedToPost`, { name: e.name })))
          : (V.importContent(e.content),
            O.success(b(`template.applied`, { name: e.name }))),
          G(!1);
      }
      function Le(e) {
        V.insertAtCursor(e.content);
        let t = H.currentPost;
        t && H.updatePostContent(t.id, V.getContent()),
          O.success(b(`template.inserted`, { name: e.name })),
          G(!1);
      }
      function Re(e) {
        Ae.confirm({
          title: b(`template.confirmDelete`),
          description: b(`confirm.deleteTemplate`, { name: e.name }),
          onConfirm: () => {
            U.deleteTemplate(e.id);
          }
        });
      }
      function $(e) {
        return new Date(e).toLocaleString(B.value, {
          year: `numeric`,
          month: `2-digit`,
          day: `2-digit`,
          hour: `2-digit`,
          minute: `2-digit`
        });
      }
      function ze(e) {
        e || (G(!1), (J.value = !1));
      }
      return (ie, u) => {
        let p = r,
          h = i,
          S = t,
          C = re,
          w = ne,
          T = te,
          E = ee,
          D = n,
          O = e;
        return (
          l(),
          oe(
            O,
            { open: y(W).isShowTemplateDialog, 'onUpdate:open': ze },
            {
              default: g(() => [
                a(
                  D,
                  { class: `max-w-4xl max-h-[85vh] flex flex-col p-0` },
                  {
                    default: g(() => [
                      a(
                        S,
                        { class: `px-6 pt-6 pb-4 border-b` },
                        {
                          default: g(() => [
                            a(
                              p,
                              { class: `flex items-center gap-2` },
                              {
                                default: g(() => [
                                  a(y(x), { class: `size-5` }),
                                  c(` ` + s(y(b)(`template.title`)), 1)
                                ]),
                                _: 1
                              }
                            ),
                            a(h, null, {
                              default: g(() => [
                                c(s(y(b)(`template.description`)), 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }
                      ),
                      _(`div`, A, [
                        y(J)
                          ? (l(),
                            v(`div`, j, [
                              _(`div`, M, [
                                _(
                                  `h3`,
                                  N,
                                  s(
                                    y(Y) === `create`
                                      ? y(b)(`template.create`)
                                      : y(b)(`template.edit`)
                                  ),
                                  1
                                )
                              ]),
                              _(`div`, P, [
                                _(`div`, F, [
                                  a(
                                    C,
                                    { for: `template-name` },
                                    {
                                      default: g(() => [
                                        c(s(y(b)(`template.nameLabel`)), 1)
                                      ]),
                                      _: 1
                                    }
                                  ),
                                  a(
                                    w,
                                    {
                                      id: `template-name`,
                                      modelValue: y(Z).name,
                                      'onUpdate:modelValue': (u[0] ||= (e) =>
                                        (y(Z).name = e)),
                                      placeholder: y(b)(
                                        `template.namePlaceholder`
                                      ),
                                      class: o({ 'border-red-500': y(Q).name })
                                    },
                                    null,
                                    8,
                                    [`modelValue`, `placeholder`, `class`]
                                  ),
                                  y(Q).name
                                    ? (l(), v(`p`, I, s(y(Q).name), 1))
                                    : d(``, !0)
                                ]),
                                _(`div`, L, [
                                  a(
                                    C,
                                    { for: `template-description` },
                                    {
                                      default: g(() => [
                                        c(s(y(b)(`template.descLabel`)), 1)
                                      ]),
                                      _: 1
                                    }
                                  ),
                                  a(
                                    T,
                                    {
                                      id: `template-description`,
                                      modelValue: y(Z).description,
                                      'onUpdate:modelValue': (u[1] ||= (e) =>
                                        (y(Z).description = e)),
                                      placeholder: y(b)(
                                        `template.descPlaceholder`
                                      ),
                                      class: `resize-none h-20`
                                    },
                                    null,
                                    8,
                                    [`modelValue`, `placeholder`]
                                  )
                                ]),
                                _(`div`, R, [
                                  a(
                                    C,
                                    { for: `template-content` },
                                    {
                                      default: g(() => [
                                        c(s(y(b)(`template.contentLabel`)), 1)
                                      ]),
                                      _: 1
                                    }
                                  ),
                                  a(
                                    T,
                                    {
                                      id: `template-content`,
                                      modelValue: y(Z).content,
                                      'onUpdate:modelValue': (u[2] ||= (e) =>
                                        (y(Z).content = e)),
                                      placeholder: y(b)(
                                        `template.contentPlaceholder`
                                      ),
                                      class: `resize-none h-40 font-mono text-sm`
                                    },
                                    null,
                                    8,
                                    [`modelValue`, `placeholder`]
                                  )
                                ])
                              ]),
                              _(`div`, z, [
                                a(
                                  E,
                                  { variant: `outline`, onClick: Fe },
                                  {
                                    default: g(() => [
                                      c(s(y(b)(`common.cancel`)), 1)
                                    ]),
                                    _: 1
                                  }
                                ),
                                a(
                                  E,
                                  { onClick: Pe },
                                  {
                                    default: g(() => [
                                      c(
                                        s(
                                          y(Y) === `create`
                                            ? y(b)(`common.create`)
                                            : y(b)(`common.save`)
                                        ),
                                        1
                                      )
                                    ]),
                                    _: 1
                                  }
                                )
                              ])
                            ]))
                          : d(``, !0),
                        y(J)
                          ? d(``, !0)
                          : (l(),
                            v(`div`, he, [
                              _(`div`, ge, [
                                a(y(pe), {
                                  class: `absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground`
                                }),
                                a(
                                  w,
                                  {
                                    modelValue: y(K),
                                    'onUpdate:modelValue': (u[3] ||= (e) =>
                                      f(K) ? (K.value = e) : null),
                                    placeholder: y(b)(
                                      `template.searchPlaceholder`
                                    ),
                                    class: `pl-9`
                                  },
                                  null,
                                  8,
                                  [`modelValue`, `placeholder`]
                                )
                              ]),
                              a(
                                E,
                                { onClick: je },
                                {
                                  default: g(() => [
                                    a(y(fe), { class: `mr-2 size-4` }),
                                    c(` ` + s(y(b)(`template.newTemplate`)), 1)
                                  ]),
                                  _: 1
                                }
                              )
                            ])),
                        y(J)
                          ? d(``, !0)
                          : (l(),
                            v(`div`, _e, [
                              y(q).length === 0
                                ? (l(),
                                  v(`div`, ve, [
                                    a(y(x), {
                                      class: `mx-auto size-12 text-muted-foreground mb-4`
                                    }),
                                    _(
                                      `p`,
                                      ye,
                                      s(
                                        y(K)
                                          ? y(b)(`template.noMatch`)
                                          : y(b)(`template.empty`)
                                      ),
                                      1
                                    ),
                                    y(K)
                                      ? d(``, !0)
                                      : (l(),
                                        v(
                                          `p`,
                                          be,
                                          s(y(b)(`template.emptyHint`)),
                                          1
                                        ))
                                  ]))
                                : d(``, !0),
                              (l(!0),
                              v(
                                m,
                                null,
                                ae(
                                  y(q),
                                  (e) => (
                                    l(),
                                    v(
                                      `div`,
                                      {
                                        key: e.id,
                                        class: `border rounded-lg p-4 hover:bg-muted/50 transition-colors`
                                      },
                                      [
                                        _(`div`, xe, [
                                          _(`div`, Se, [
                                            _(`div`, Ce, [
                                              a(y(ue), {
                                                class: `size-4 text-muted-foreground flex-shrink-0`
                                              }),
                                              _(`h4`, we, s(e.name), 1)
                                            ]),
                                            e.description
                                              ? (l(),
                                                v(`p`, Te, s(e.description), 1))
                                              : d(``, !0),
                                            _(`div`, Ee, [
                                              _(`span`, De, [
                                                a(y(k), { class: `size-3` }),
                                                c(
                                                  ` ` +
                                                    s(
                                                      y(b)(`template.createdAt`)
                                                    ) +
                                                    s($(e.createdAt)),
                                                  1
                                                )
                                              ]),
                                              _(`span`, Oe, [
                                                a(y(se), { class: `size-3` }),
                                                c(
                                                  ` ` +
                                                    s(
                                                      y(b)(`template.updatedAt`)
                                                    ) +
                                                    s($(e.updatedAt)),
                                                  1
                                                )
                                              ])
                                            ])
                                          ]),
                                          _(`div`, ke, [
                                            a(
                                              E,
                                              {
                                                variant: `outline`,
                                                size: `icon`,
                                                class: `size-8`,
                                                title:
                                                  y(b)(`template.applyTitle`),
                                                'aria-label':
                                                  y(b)(`template.applyTitle`),
                                                onClick: (t) => Ie(e)
                                              },
                                              {
                                                default: g(() => [
                                                  a(y(le), { class: `size-4` })
                                                ]),
                                                _: 1
                                              },
                                              8,
                                              [`title`, `aria-label`, `onClick`]
                                            ),
                                            a(
                                              E,
                                              {
                                                variant: `outline`,
                                                size: `icon`,
                                                class: `size-8`,
                                                title:
                                                  y(b)(`template.insertTitle`),
                                                'aria-label':
                                                  y(b)(`template.insertTitle`),
                                                onClick: (t) => Le(e)
                                              },
                                              {
                                                default: g(() => [
                                                  a(y(ce), { class: `size-4` })
                                                ]),
                                                _: 1
                                              },
                                              8,
                                              [`title`, `aria-label`, `onClick`]
                                            ),
                                            a(
                                              E,
                                              {
                                                variant: `outline`,
                                                size: `icon`,
                                                class: `size-8`,
                                                title:
                                                  y(b)(`template.editTitle`),
                                                'aria-label':
                                                  y(b)(`template.editTitle`),
                                                onClick: (t) => Me(e)
                                              },
                                              {
                                                default: g(() => [
                                                  a(y(de), { class: `size-4` })
                                                ]),
                                                _: 1
                                              },
                                              8,
                                              [`title`, `aria-label`, `onClick`]
                                            ),
                                            a(
                                              E,
                                              {
                                                variant: `outline`,
                                                size: `icon`,
                                                class: `size-8 text-destructive hover:text-destructive`,
                                                title:
                                                  y(b)(`template.deleteTitle`),
                                                'aria-label':
                                                  y(b)(`template.deleteTitle`),
                                                onClick: (t) => Re(e)
                                              },
                                              {
                                                default: g(() => [
                                                  a(y(me), { class: `size-4` })
                                                ]),
                                                _: 1
                                              },
                                              8,
                                              [`title`, `aria-label`, `onClick`]
                                            )
                                          ])
                                        ])
                                      ]
                                    )
                                  )
                                ),
                                128
                              ))
                            ]))
                      ])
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
      };
    }
  });
export { B as default };
