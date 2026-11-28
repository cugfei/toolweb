import { i as e, n as t, r as n, t as r } from './md-DialogTitle-MBMDDdKC.js';
import { t as i } from './md-DialogFooter-DBokRnrc.js';
import { n as a } from './md-button-DxHP6y8J.js';
import { n as o, t as s } from './md-RadioGroupItem-CDuoiIk7.js';
import { t as c } from './md-Label-_OWLj_Mi.js';
import { t as l } from './md-Textarea-BUrTlWdA.js';
import {
  c as u,
  f as d,
  i as f,
  l as p,
  n as m,
  o as h,
  r as g,
  s as _,
  t as v,
  u as y
} from './md-form-schema-DFAnJEYz.js';
import { t as ee } from './md-Input-DNsKHqCG.js';
import {
  C as b,
  Ct as x,
  Et as S,
  F as C,
  P as w,
  Q as T,
  S as E,
  T as D,
  U as O,
  V as k,
  _ as A,
  b as j,
  ct as te,
  d as M,
  dt as N,
  i as ne,
  n as P,
  nt as F,
  o as re,
  p as I,
  pt as L,
  tt as R,
  v as z,
  x as B,
  xt as V,
  y as H
} from './md-vendor_vue-CF0U36Rj.js';
import { n as U } from './md-vue-i18n--AMuV9Ei.js';
import { f as ie, h as W, m as G } from './md-storage-B8fWCEP-.js';
import { r as K } from './md-translate-DSI2C-kH.js';
import { n as q } from './md-lib-D7BV6VKb.js';
import {
  i as ae,
  n as oe,
  r as se,
  t as ce
} from './md-TabsTrigger-Crheo28K.js';
import {
  i as le,
  n as ue,
  r as de,
  t as fe
} from './md-TooltipTrigger-ChHq0FCU.js';
import { t as pe } from './md-DialogDescription-BUNqkEmt.js';
import { t as J } from './md-blocks-DF2DBE6T.js';
import { t as me } from './md-check--todnei8.js';
import { t as he } from './md-chevron-down-CAAAvK2w.js';
import { t as ge } from './md-copy-Ds2f9QNG.js';
import { t as _e } from './md-download-lmxa2J5n.js';
import { t as Y } from './md-createLucideIcon-jRURjY92.js';
import { t as ve } from './md-pencil-H60JkCBk.js';
import { t as ye } from './md-plus-DstaRJn1.js';
import { t as be } from './md-trash-DX1bgyRM.js';
import { t as xe } from './md-upload-eVNp-vKw.js';
import { F as Se, _ as Ce, k as X, y as we } from './md-extensions-DWyiLhH2.js';
import { n as Te } from './md-useLocalizedBuiltinComponents-CGZowgsL.js';
import {
  F as Ee,
  L as De,
  R as Oe,
  t as ke,
  z as Ae
} from './md-ui-DJckfwlJ.js';
import { t as je } from './md-confirm-DS4SSi5_.js';
import { n as Me } from './md-editor-9Xem2EzE.js';
import {
  a as Z,
  i as Ne,
  n as Pe,
  r as Fe,
  t as Q
} from './md-SelectContent-Cs0q41fK.js';
var Ie = Y({
    name: `lock`,
    size: 24,
    node: [
      [
        `rect`,
        {
          width: `18`,
          height: `11`,
          x: `3`,
          y: `11`,
          rx: `2`,
          ry: `2`,
          key: `1w4ew1`
        }
      ],
      [`path`, { d: `M7 11V7a5 5 0 0 1 10 0v4`, key: `fwvmzm` }]
    ]
  }),
  Le = Y({
    name: `rss`,
    size: 24,
    node: [
      [`path`, { d: `M4 11a9 9 0 0 1 9 9`, key: `pv89mb` }],
      [`path`, { d: `M4 4a16 16 0 0 1 16 16`, key: `k0647b` }],
      [`circle`, { cx: `5`, cy: `19`, r: `1`, key: `bfqh0e` }]
    ]
  }),
  Re = Y({
    name: `zap`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z`,
          key: `1v7up4`
        }
      ]
    ]
  }),
  ze = P(`mpAccounts`, () => {
    let e = ie.reactive(G(`mp-accounts`), []),
      t = ie.reactive(G(`mp-current-account-id`), ``),
      n = A(() => e.value.find((e) => e.id === t.value) ?? e.value[0] ?? null);
    function r(n) {
      let r = {
        id: W(),
        mpId: n?.mpId ?? ``,
        name: n?.name ?? K(`store.mpAccount.newAccount`),
        logo: n?.logo ?? ``,
        desc: n?.desc ?? ``,
        serviceType: n?.serviceType ?? `1`,
        verify: n?.verify ?? `0`
      };
      return e.value.push(r), (t.value = r.id), r;
    }
    function i(t, n) {
      let r = e.value.findIndex((e) => e.id === t);
      r !== -1 && (e.value[r] = { ...e.value[r], ...n });
    }
    function a(n) {
      let r = e.value.findIndex((e) => e.id === n);
      r !== -1 &&
        (e.value.splice(r, 1),
        t.value === n && (t.value = e.value[0]?.id ?? ``));
    }
    function o(e) {
      t.value = e;
    }
    return {
      accounts: e,
      currentAccountId: t,
      currentAccount: n,
      addAccount: r,
      updateAccount: i,
      deleteAccount: a,
      setCurrentAccount: o
    };
  }),
  $ = {
    class: `flex-1 overflow-y-auto p-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden flex flex-col`
  },
  Be = {
    href: `https://github.com/doocs/md/blob/main/docs/mp-card.md`,
    target: `_blank`,
    rel: `noopener noreferrer`,
    class: `text-xs text-muted-foreground hover:text-primary underline-offset-2 hover:underline`
  },
  Ve = { class: `inline-flex items-center space-x-2` },
  He = { class: `inline-flex items-center space-x-2` },
  Ue = { class: `inline-flex items-center space-x-2` },
  We = { class: `inline-flex items-center space-x-2` },
  Ge = { class: `inline-flex items-center space-x-2` },
  Ke = D({
    __name: `MpAccountConfigDialog`,
    props: { open: { type: Boolean }, accountId: {} },
    emits: [`update:open`, `saved`],
    setup(x, { emit: C }) {
      let T = x,
        D = C,
        { t: O } = U(),
        j = ze(),
        te = A(() => T.accountId !== null),
        M = A(() =>
          T.accountId
            ? j.accounts.find((e) => e.id === T.accountId) ?? null
            : null
        ),
        N = A(() => `${T.accountId ?? `new`}-${T.open}`),
        ne = A(() => {
          let e = M.value;
          return e
            ? {
                mpId: e.mpId,
                name: e.name,
                logo: e.logo,
                desc: e.desc,
                serviceType: e.serviceType,
                verify: e.verify
              }
            : {
                mpId: ``,
                name: ``,
                logo: ``,
                desc: ``,
                serviceType: `1`,
                verify: `0`
              };
        }),
        P = A(() =>
          h({
            mpId: m(O(`mpAccount.errors.mpIdRequired`)),
            name: m(O(`mpAccount.errors.nameRequired`)),
            logo: _()
              .refine((e) => {
                let t = e.trim();
                return t === `` || u().safeParse(t).success;
              }, O(`mpAccount.errors.logoInvalid`))
              .optional(),
            desc: v(),
            serviceType: f([`1`, `2`]),
            verify: f([`0`, `1`, `2`])
          })
        ),
        F = A(() => g(P.value));
      function re(e) {
        let t = P.value.safeParse(e);
        if (!t.success) return;
        let {
          mpId: n,
          name: r,
          logo: i,
          desc: a,
          serviceType: o,
          verify: s
        } = t.data;
        T.accountId
          ? (j.updateAccount(T.accountId, {
              mpId: n,
              name: r,
              logo: i,
              desc: a,
              serviceType: o,
              verify: s
            }),
            q.success(O(`mpAccount.updated`, { name: r })))
          : (j.addAccount({
              mpId: n,
              name: r,
              logo: i,
              desc: a,
              serviceType: o,
              verify: s
            }),
            q.success(O(`mpAccount.added`, { name: r }))),
          D(`saved`),
          D(`update:open`, !1);
      }
      return (u, f) => {
        let m = r,
          h = t,
          g = ee,
          _ = d,
          v = l,
          C = s,
          T = c,
          A = o,
          j = a,
          M = i,
          P = n,
          I = e;
        return (
          k(),
          H(
            I,
            {
              open: x.open,
              'onUpdate:open': (f[1] ||= (e) => D(`update:open`, e))
            },
            {
              default: R(() => [
                b(
                  P,
                  {
                    class: `!w-[750px] !max-w-[95vw] max-h-[85vh] flex flex-col overflow-hidden`
                  },
                  {
                    default: R(() => [
                      b(h, null, {
                        default: R(() => [
                          b(m, null, {
                            default: R(() => [
                              E(
                                S(
                                  V(te)
                                    ? V(O)(`mpAccount.editTitle`)
                                    : V(O)(`mpAccount.addTitle`)
                                ),
                                1
                              )
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      (k(),
                      H(
                        V(y),
                        {
                          key: V(N),
                          'validation-schema': V(F),
                          'initial-values': V(ne),
                          class: `flex flex-col flex-1 overflow-hidden`,
                          onSubmit: re
                        },
                        {
                          default: R(() => [
                            z(`div`, $, [
                              b(
                                V(p),
                                { name: `mpId` },
                                {
                                  default: R(
                                    ({ field: e, errorMessage: t }) => [
                                      b(
                                        _,
                                        {
                                          label: V(O)(`mpAccount.idLabel`),
                                          required: ``,
                                          error: t,
                                          width: 110
                                        },
                                        {
                                          hint: R(() => [
                                            z(
                                              `a`,
                                              Be,
                                              S(V(O)(`mpAccount.idHelp`)),
                                              1
                                            )
                                          ]),
                                          default: R(() => [
                                            b(
                                              g,
                                              w(e, {
                                                modelValue: e.value,
                                                'onUpdate:modelValue': (t) =>
                                                  (e.value = t),
                                                modelModifiers: { trim: !0 },
                                                placeholder: V(O)(
                                                  `mpAccount.idPlaceholder`
                                                )
                                              }),
                                              null,
                                              16,
                                              [
                                                `modelValue`,
                                                `onUpdate:modelValue`,
                                                `placeholder`
                                              ]
                                            )
                                          ]),
                                          _: 2
                                        },
                                        1032,
                                        [`label`, `error`]
                                      )
                                    ]
                                  ),
                                  _: 1
                                }
                              ),
                              b(
                                V(p),
                                { name: `name` },
                                {
                                  default: R(
                                    ({ field: e, errorMessage: t }) => [
                                      b(
                                        _,
                                        {
                                          label: V(O)(`mpAccount.nameLabel`),
                                          required: ``,
                                          error: t,
                                          width: 110
                                        },
                                        {
                                          default: R(() => [
                                            b(
                                              g,
                                              w(e, {
                                                modelValue: e.value,
                                                'onUpdate:modelValue': (t) =>
                                                  (e.value = t),
                                                modelModifiers: { trim: !0 },
                                                placeholder: V(O)(
                                                  `mpAccount.namePlaceholder`
                                                )
                                              }),
                                              null,
                                              16,
                                              [
                                                `modelValue`,
                                                `onUpdate:modelValue`,
                                                `placeholder`
                                              ]
                                            )
                                          ]),
                                          _: 2
                                        },
                                        1032,
                                        [`label`, `error`]
                                      )
                                    ]
                                  ),
                                  _: 1
                                }
                              ),
                              b(
                                V(p),
                                { name: `logo` },
                                {
                                  default: R(
                                    ({ field: e, errorMessage: t }) => [
                                      b(
                                        _,
                                        {
                                          label: V(O)(`mpAccount.logoLabel`),
                                          error: t,
                                          width: 110
                                        },
                                        {
                                          default: R(() => [
                                            b(
                                              g,
                                              w(e, {
                                                modelValue: e.value,
                                                'onUpdate:modelValue': (t) =>
                                                  (e.value = t),
                                                modelModifiers: { trim: !0 },
                                                placeholder: V(O)(
                                                  `mpAccount.logoPlaceholder`
                                                )
                                              }),
                                              null,
                                              16,
                                              [
                                                `modelValue`,
                                                `onUpdate:modelValue`,
                                                `placeholder`
                                              ]
                                            )
                                          ]),
                                          _: 2
                                        },
                                        1032,
                                        [`label`, `error`]
                                      )
                                    ]
                                  ),
                                  _: 1
                                }
                              ),
                              b(
                                V(p),
                                { name: `desc` },
                                {
                                  default: R(
                                    ({ field: e, errorMessage: t }) => [
                                      b(
                                        _,
                                        {
                                          label: V(O)(`mpAccount.descLabel`),
                                          error: t,
                                          width: 110
                                        },
                                        {
                                          default: R(() => [
                                            b(
                                              v,
                                              w(e, {
                                                modelValue: e.value,
                                                'onUpdate:modelValue': (t) =>
                                                  (e.value = t),
                                                modelModifiers: { trim: !0 },
                                                rows: `3`,
                                                class: `resize-none`,
                                                placeholder: V(O)(
                                                  `mpAccount.descPlaceholder`
                                                )
                                              }),
                                              null,
                                              16,
                                              [
                                                `modelValue`,
                                                `onUpdate:modelValue`,
                                                `placeholder`
                                              ]
                                            )
                                          ]),
                                          _: 2
                                        },
                                        1032,
                                        [`label`, `error`]
                                      )
                                    ]
                                  ),
                                  _: 1
                                }
                              ),
                              b(
                                V(p),
                                { name: `serviceType` },
                                {
                                  default: R(
                                    ({ field: e, errorMessage: t }) => [
                                      b(
                                        _,
                                        {
                                          label: V(O)(`mpAccount.typeLabel`),
                                          required: ``,
                                          error: t,
                                          width: 110
                                        },
                                        {
                                          default: R(() => [
                                            b(
                                              A,
                                              w({ class: `flex gap-5` }, e, {
                                                'default-value': e.value
                                              }),
                                              {
                                                default: R(() => [
                                                  z(`div`, Ve, [
                                                    b(C, {
                                                      id: `mp-cfg-type-1`,
                                                      value: `1`
                                                    }),
                                                    b(
                                                      T,
                                                      { for: `mp-cfg-type-1` },
                                                      {
                                                        default: R(() => [
                                                          E(
                                                            S(
                                                              V(O)(
                                                                `mpAccount.typeOfficial`
                                                              )
                                                            ),
                                                            1
                                                          )
                                                        ]),
                                                        _: 1
                                                      }
                                                    )
                                                  ]),
                                                  z(`div`, He, [
                                                    b(C, {
                                                      id: `mp-cfg-type-2`,
                                                      value: `2`
                                                    }),
                                                    b(
                                                      T,
                                                      { for: `mp-cfg-type-2` },
                                                      {
                                                        default: R(() => [
                                                          E(
                                                            S(
                                                              V(O)(
                                                                `mpAccount.typeService`
                                                              )
                                                            ),
                                                            1
                                                          )
                                                        ]),
                                                        _: 1
                                                      }
                                                    )
                                                  ])
                                                ]),
                                                _: 1
                                              },
                                              16,
                                              [`default-value`]
                                            )
                                          ]),
                                          _: 2
                                        },
                                        1032,
                                        [`label`, `error`]
                                      )
                                    ]
                                  ),
                                  _: 1
                                }
                              ),
                              b(
                                V(p),
                                { name: `verify` },
                                {
                                  default: R(
                                    ({ field: e, errorMessage: t }) => [
                                      b(
                                        _,
                                        {
                                          label: V(O)(`mpAccount.verifyLabel`),
                                          required: ``,
                                          error: t,
                                          width: 110
                                        },
                                        {
                                          default: R(() => [
                                            b(
                                              A,
                                              w({ class: `flex gap-5` }, e, {
                                                'default-value': e.value
                                              }),
                                              {
                                                default: R(() => [
                                                  z(`div`, Ue, [
                                                    b(C, {
                                                      id: `mp-cfg-verify-0`,
                                                      value: `0`
                                                    }),
                                                    b(
                                                      T,
                                                      {
                                                        for: `mp-cfg-verify-0`
                                                      },
                                                      {
                                                        default: R(() => [
                                                          E(
                                                            S(
                                                              V(O)(
                                                                `mpAccount.verifyNone`
                                                              )
                                                            ),
                                                            1
                                                          )
                                                        ]),
                                                        _: 1
                                                      }
                                                    )
                                                  ]),
                                                  z(`div`, We, [
                                                    b(C, {
                                                      id: `mp-cfg-verify-1`,
                                                      value: `1`
                                                    }),
                                                    b(
                                                      T,
                                                      {
                                                        for: `mp-cfg-verify-1`
                                                      },
                                                      {
                                                        default: R(() => [
                                                          E(
                                                            S(
                                                              V(O)(
                                                                `mpAccount.verifyPersonal`
                                                              )
                                                            ),
                                                            1
                                                          )
                                                        ]),
                                                        _: 1
                                                      }
                                                    )
                                                  ]),
                                                  z(`div`, Ge, [
                                                    b(C, {
                                                      id: `mp-cfg-verify-2`,
                                                      value: `2`
                                                    }),
                                                    b(
                                                      T,
                                                      {
                                                        for: `mp-cfg-verify-2`
                                                      },
                                                      {
                                                        default: R(() => [
                                                          E(
                                                            S(
                                                              V(O)(
                                                                `mpAccount.verifyEnterprise`
                                                              )
                                                            ),
                                                            1
                                                          )
                                                        ]),
                                                        _: 1
                                                      }
                                                    )
                                                  ])
                                                ]),
                                                _: 1
                                              },
                                              16,
                                              [`default-value`]
                                            )
                                          ]),
                                          _: 2
                                        },
                                        1032,
                                        [`label`, `error`]
                                      )
                                    ]
                                  ),
                                  _: 1
                                }
                              )
                            ]),
                            b(
                              M,
                              { class: `p-1` },
                              {
                                default: R(() => [
                                  b(
                                    j,
                                    {
                                      variant: `outline`,
                                      type: `button`,
                                      onClick: (f[0] ||= (e) =>
                                        D(`update:open`, !1))
                                    },
                                    {
                                      default: R(() => [
                                        E(S(V(O)(`common.cancel`)), 1)
                                      ]),
                                      _: 1
                                    }
                                  ),
                                  b(
                                    j,
                                    { type: `submit` },
                                    {
                                      default: R(() => [
                                        E(S(V(O)(`common.save`)), 1)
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
                        },
                        8,
                        [`validation-schema`, `initial-values`]
                      ))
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
  }),
  qe = { class: `space-y-3` },
  Je = { key: 0, class: `space-y-2` },
  Ye = { class: `text-xs font-medium text-muted-foreground` },
  Xe = { class: `space-y-2` },
  Ze = { key: 0, class: `text-red-500 ml-0.5` },
  Qe = { class: `space-y-1 min-w-0` },
  $e = { key: 2, class: `text-[10px] text-muted-foreground leading-snug` },
  et = { key: 1 },
  tt = { class: `text-xs text-muted-foreground italic` },
  nt = { class: `text-xs font-medium text-muted-foreground mb-1.5` },
  rt = [`innerHTML`],
  it = { class: `text-xs font-medium text-muted-foreground mb-1.5` },
  at = {
    class: `text-xs font-mono bg-muted rounded-lg px-3 py-2.5 overflow-x-auto text-foreground/80 leading-relaxed`
  },
  ot = D({
    __name: `ComponentPropFill`,
    props: { def: {} },
    emits: [`update:values`],
    setup(e, { emit: t }) {
      let n = e,
        r = t,
        { t: i, locale: a } = U(),
        o = N({}),
        s = !1;
      function l() {
        s = !0;
        let e = Oe(n.def);
        for (let e of Object.keys(o)) delete o[e];
        Object.assign(o, e), r(`update:values`, { ...o }), (s = !1);
      }
      T(
        () => [n.def.id, n.def.example, a.value],
        () => {
          l();
        },
        { immediate: !0 }
      ),
        T(
          o,
          () => {
            s || r(`update:values`, { ...o });
          },
          { deep: !0 }
        );
      let u = A(() => {
          try {
            let e = we(n.def, { ...o }),
              t = X(e);
            if (t) return t;
          } catch {}
          return `<span style="color:#aaa;font-size:12px;">${i(
            `component.noContent`
          )}</span>`;
        }),
        d = A(() => De(n.def, { ...o }));
      return (t, n) => {
        let r = c,
          a = Pe,
          s = Fe,
          l = Ne,
          f = Q,
          p = Z,
          m = ee;
        return (
          k(),
          B(`div`, qe, [
            e.def.props.length > 0
              ? (k(),
                B(`div`, Je, [
                  z(`p`, Ye, S(V(i)(`component.fillProps`)), 1),
                  z(`div`, Xe, [
                    (k(!0),
                    B(
                      I,
                      null,
                      O(
                        e.def.props,
                        (t) => (
                          k(),
                          B(
                            `div`,
                            {
                              key: t.name,
                              class: `grid grid-cols-1 sm:grid-cols-[7rem_1fr] gap-1.5 sm:gap-3 items-start sm:items-center`
                            },
                            [
                              b(
                                r,
                                {
                                  for: `fill-${e.def.id}-${t.name}`,
                                  class: `text-xs font-mono text-primary pt-0 sm:pt-2`
                                },
                                {
                                  default: R(() => [
                                    E(S(t.name) + ` `, 1),
                                    t.required
                                      ? (k(), B(`span`, Ze, `*`))
                                      : j(``, !0)
                                  ]),
                                  _: 2
                                },
                                1032,
                                [`for`]
                              ),
                              z(`div`, Qe, [
                                t.type === `boolean`
                                  ? (k(),
                                    H(
                                      p,
                                      {
                                        key: 0,
                                        'model-value': V(o)[t.name] || `true`,
                                        'onUpdate:modelValue': (e) => {
                                          V(o)[t.name] = String(e);
                                        }
                                      },
                                      {
                                        default: R(() => [
                                          b(
                                            s,
                                            {
                                              id: `fill-${e.def.id}-${t.name}`,
                                              class: `h-8 text-xs`
                                            },
                                            { default: R(() => [b(a)]), _: 1 },
                                            8,
                                            [`id`]
                                          ),
                                          b(f, null, {
                                            default: R(() => [
                                              b(
                                                l,
                                                { value: `true` },
                                                {
                                                  default: R(() => [
                                                    ...(n[0] ||= [
                                                      E(` true `, -1)
                                                    ])
                                                  ]),
                                                  _: 1
                                                }
                                              ),
                                              b(
                                                l,
                                                { value: `false` },
                                                {
                                                  default: R(() => [
                                                    ...(n[1] ||= [
                                                      E(` false `, -1)
                                                    ])
                                                  ]),
                                                  _: 1
                                                }
                                              )
                                            ]),
                                            _: 1
                                          })
                                        ]),
                                        _: 2
                                      },
                                      1032,
                                      [`model-value`, `onUpdate:modelValue`]
                                    ))
                                  : (k(),
                                    H(
                                      m,
                                      {
                                        key: 1,
                                        id: `fill-${e.def.id}-${t.name}`,
                                        modelValue: V(o)[t.name],
                                        'onUpdate:modelValue': (e) =>
                                          (V(o)[t.name] = e),
                                        class: `h-8 text-xs font-mono`,
                                        placeholder:
                                          t.description || t.default || t.name
                                      },
                                      null,
                                      8,
                                      [
                                        `id`,
                                        `modelValue`,
                                        `onUpdate:modelValue`,
                                        `placeholder`
                                      ]
                                    )),
                                t.description
                                  ? (k(), B(`p`, $e, S(t.description), 1))
                                  : j(``, !0)
                              ])
                            ]
                          )
                        )
                      ),
                      128
                    ))
                  ])
                ]))
              : (k(),
                B(`div`, et, [
                  z(`p`, tt, S(V(i)(`component.noPropsDefined`)), 1)
                ])),
            z(`div`, null, [
              z(`p`, nt, S(V(i)(`common.preview`)), 1),
              z(
                `div`,
                {
                  class: `rounded-lg border bg-background px-3 py-2.5 text-sm leading-relaxed overflow-auto max-h-48`,
                  innerHTML: V(u)
                },
                null,
                8,
                rt
              )
            ]),
            z(`div`, null, [
              z(`p`, it, S(V(i)(`component.example`)), 1),
              z(`pre`, at, [z(`code`, null, S(V(d)), 1)])
            ])
          ])
        );
      };
    }
  }),
  st = { class: `space-y-5 p-4 sm:p-5 border rounded-xl bg-muted/30` },
  ct = { class: `text-sm font-semibold` },
  lt = { class: `space-y-1.5` },
  ut = { class: `text-muted-foreground text-xs font-normal ml-1` },
  dt = { key: 0, class: `text-sm text-red-500` },
  ft = { class: `space-y-1.5` },
  pt = { class: `space-y-2` },
  mt = { class: `flex items-center justify-between` },
  ht = { class: `hidden sm:grid grid-cols-13 gap-2 px-1` },
  gt = { class: `col-span-3 text-xs text-muted-foreground` },
  _t = { class: `col-span-2 text-xs text-muted-foreground` },
  vt = { class: `col-span-4 text-xs text-muted-foreground` },
  yt = { class: `col-span-3 text-xs text-muted-foreground` },
  bt = { class: `space-y-2` },
  xt = { class: `w-full sm:col-span-3 flex gap-1 items-center` },
  St = { class: `text-xs text-muted-foreground sm:hidden w-12 shrink-0` },
  Ct = { class: `w-full sm:col-span-2 flex gap-1 items-center` },
  wt = { class: `text-xs text-muted-foreground sm:hidden w-12 shrink-0` },
  Tt = { class: `w-full sm:col-span-4 flex gap-1 items-center` },
  Et = { class: `text-xs text-muted-foreground sm:hidden w-12 shrink-0` },
  Dt = { class: `w-full sm:col-span-3 flex gap-1 items-center` },
  Ot = { class: `text-xs text-muted-foreground sm:hidden w-12 shrink-0` },
  kt = { class: `flex items-center gap-2 sm:col-span-1 sm:justify-center` },
  At = [`title`],
  jt = [`onUpdate:modelValue`],
  Mt = {
    key: 1,
    class: `rounded-lg border border-dashed bg-muted/20 px-3 py-4 text-xs text-muted-foreground`
  },
  Nt = { class: `text-xs text-muted-foreground` },
  Pt = { class: `space-y-1.5` },
  Ft = { key: 0, class: `text-sm text-red-500` },
  It = { class: `text-xs text-muted-foreground space-y-0.5` },
  Lt = { key: 0, class: `space-y-1.5` },
  Rt = { class: `flex items-center justify-between` },
  zt = [`innerHTML`],
  Bt = { class: `flex gap-2 justify-end` },
  Vt = `<section style="text-align:center;">
  <img src="https://api.qrserver.com/v1/create-qr-code/?data={{url}}" />
  <p>{{text}}</p>
</section>`,
  Ht = D({
    __name: `CustomComponentForm`,
    props: { mode: {}, initial: {} },
    emits: [`save`, `cancel`],
    setup(e, { emit: t }) {
      let n = e,
        r = t,
        { t: i } = U(),
        o = Ee(),
        s = N({ name: ``, description: ``, template: `` }),
        u = L([]),
        d = N({ name: ``, template: `` });
      function f() {
        n.mode === `edit` && n.initial
          ? ((s.name = n.initial.name),
            (s.description = n.initial.description || ``),
            (s.template = n.initial.template),
            (u.value = n.initial.props.length
              ? n.initial.props.map((e) => ({
                  name: e.name,
                  description: e.description || ``,
                  default: e.default || ``,
                  required: !!e.required,
                  type: e.type || `string`
                }))
              : []))
          : ((s.name = ``),
            (s.description = ``),
            (s.template = ``),
            (u.value = [])),
          (d.name = ``),
          (d.template = ``);
      }
      f();
      function p() {
        u.value.push({
          name: ``,
          description: ``,
          default: ``,
          required: !1,
          type: `string`
        });
      }
      function m(e) {
        e < 0 || e >= u.value.length || u.value.splice(e, 1);
      }
      function h() {
        (d.name = ``), (d.template = ``);
        let e = s.name.trim();
        if (!e) return (d.name = i(`component.nameRequired`)), !1;
        if (!/^[A-Z][a-zA-Z0-9]*$/.test(e))
          return (d.name = i(`component.nameInvalid`)), !1;
        if (Ce(e))
          return (d.name = i(`component.nameReserved`, { name: e })), !1;
        let t = n.initial?.id;
        return o.userComponents.find(
          (r) => r.name === e && (n.mode === `create` || r.id !== t)
        )
          ? ((d.name = i(`component.nameDuplicate`)), !1)
          : s.template.trim()
            ? !0
            : ((d.template = i(`component.templateRequired`)), !1);
      }
      function g() {
        return u.value
          .filter((e) => e.name.trim())
          .map((e) => ({
            name: e.name.trim(),
            description: e.description.trim() || void 0,
            default: e.default || void 0,
            required: e.required || void 0,
            type: e.type === `string` ? void 0 : e.type
          }));
      }
      function _() {
        h() &&
          r(`save`, {
            name: s.name.trim(),
            description: s.description.trim() || void 0,
            template: s.template,
            props: g()
          });
      }
      function v() {
        r(`cancel`);
      }
      let y = L(!1),
        C = A(() => {
          if (!s.template.trim()) return ``;
          let e = g(),
            t = {
              id: `__preview__`,
              name: s.name.trim() || `Preview`,
              template: s.template,
              props: e
            },
            n = {};
          for (let t of e)
            t.default !== void 0 && t.default !== ``
              ? (n[t.name] = t.default)
              : t.type === `array`
                ? (n[t.name] = `[]`)
                : t.type === `boolean`
                  ? (n[t.name] = `true`)
                  : t.type === `number` && (n[t.name] = `0`);
          try {
            let e = we(t, n);
            return X(e);
          } catch {
            return ``;
          }
        }),
        w = A(
          () =>
            `<span style="color:#aaa;font-size:12px;">${i(
              `component.noContent`
            )}</span>`
        );
      function T(e) {
        return e === `array`
          ? `["item1","item2"]`
          : i(`component.defaultValue`);
      }
      return (t, n) => {
        let r = c,
          o = ee,
          f = a,
          h = Pe,
          g = Fe,
          D = Ne,
          A = Q,
          te = Z,
          M = l;
        return (
          k(),
          B(`div`, st, [
            z(
              `h3`,
              ct,
              S(
                e.mode === `create`
                  ? V(i)(`component.create`)
                  : V(i)(`component.edit`)
              ),
              1
            ),
            z(`div`, lt, [
              b(
                r,
                { for: `comp-name` },
                {
                  default: R(() => [
                    E(S(V(i)(`component.nameLabel`)) + ` `, 1),
                    (n[4] ||= z(
                      `span`,
                      { class: `text-red-500 ml-0.5` },
                      `*`,
                      -1
                    )),
                    z(`span`, ut, S(V(i)(`component.nameHint`)), 1)
                  ]),
                  _: 1
                }
              ),
              b(
                o,
                {
                  id: `comp-name`,
                  modelValue: V(s).name,
                  'onUpdate:modelValue': (n[0] ||= (e) => (V(s).name = e)),
                  placeholder: V(i)(`component.namePlaceholder`),
                  class: x({ 'border-red-500': V(d).name })
                },
                null,
                8,
                [`modelValue`, `placeholder`, `class`]
              ),
              V(d).name ? (k(), B(`p`, dt, S(V(d).name), 1)) : j(``, !0)
            ]),
            z(`div`, ft, [
              b(
                r,
                { for: `comp-desc` },
                {
                  default: R(() => [E(S(V(i)(`component.descLabel`)), 1)]),
                  _: 1
                }
              ),
              b(
                o,
                {
                  id: `comp-desc`,
                  modelValue: V(s).description,
                  'onUpdate:modelValue': (n[1] ||= (e) =>
                    (V(s).description = e)),
                  placeholder: V(i)(`component.descPlaceholder`)
                },
                null,
                8,
                [`modelValue`, `placeholder`]
              )
            ]),
            z(`div`, pt, [
              z(`div`, mt, [
                b(r, null, {
                  default: R(() => [E(S(V(i)(`component.propsLabel`)), 1)]),
                  _: 1
                }),
                b(
                  f,
                  { variant: `outline`, size: `sm`, onClick: p },
                  {
                    default: R(() => [
                      b(V(ye), { class: `size-3 mr-1` }),
                      E(` ` + S(V(i)(`component.addProp`)), 1)
                    ]),
                    _: 1
                  }
                )
              ]),
              V(u).length > 0
                ? (k(),
                  B(
                    I,
                    { key: 0 },
                    [
                      z(`div`, ht, [
                        z(`span`, gt, S(V(i)(`component.propName`)), 1),
                        z(`span`, _t, S(V(i)(`component.propType`)), 1),
                        z(`span`, vt, S(V(i)(`component.propDesc`)), 1),
                        z(`span`, yt, S(V(i)(`component.propDefault`)), 1),
                        (n[5] ||= z(`span`, { class: `col-span-1` }, null, -1))
                      ]),
                      z(`div`, bt, [
                        (k(!0),
                        B(
                          I,
                          null,
                          O(
                            V(u),
                            (e, t) => (
                              k(),
                              B(
                                `div`,
                                {
                                  key: t,
                                  class: `flex flex-col sm:grid sm:grid-cols-13 gap-2 items-start sm:items-center p-3 sm:p-0 border sm:border-0 rounded-lg sm:rounded-none bg-muted/20 sm:bg-transparent`
                                },
                                [
                                  z(`div`, xt, [
                                    z(
                                      `span`,
                                      St,
                                      S(V(i)(`component.propName`)),
                                      1
                                    ),
                                    b(
                                      o,
                                      {
                                        modelValue: e.name,
                                        'onUpdate:modelValue': (t) =>
                                          (e.name = t),
                                        placeholder: `propName`,
                                        class: `h-8 text-sm flex-1`
                                      },
                                      null,
                                      8,
                                      [`modelValue`, `onUpdate:modelValue`]
                                    )
                                  ]),
                                  z(`div`, Ct, [
                                    z(
                                      `span`,
                                      wt,
                                      S(V(i)(`component.propType`)),
                                      1
                                    ),
                                    b(
                                      te,
                                      {
                                        modelValue: e.type,
                                        'onUpdate:modelValue': (t) =>
                                          (e.type = t)
                                      },
                                      {
                                        default: R(() => [
                                          b(
                                            g,
                                            {
                                              class: `h-8 text-sm w-full`,
                                              'aria-label':
                                                V(i)(`component.propType`)
                                            },
                                            { default: R(() => [b(h)]), _: 1 },
                                            8,
                                            [`aria-label`]
                                          ),
                                          b(A, null, {
                                            default: R(() => [
                                              b(
                                                D,
                                                { value: `string` },
                                                {
                                                  default: R(() => [
                                                    ...(n[6] ||= [
                                                      E(` string `, -1)
                                                    ])
                                                  ]),
                                                  _: 1
                                                }
                                              ),
                                              b(
                                                D,
                                                { value: `number` },
                                                {
                                                  default: R(() => [
                                                    ...(n[7] ||= [
                                                      E(` number `, -1)
                                                    ])
                                                  ]),
                                                  _: 1
                                                }
                                              ),
                                              b(
                                                D,
                                                { value: `boolean` },
                                                {
                                                  default: R(() => [
                                                    ...(n[8] ||= [
                                                      E(` boolean `, -1)
                                                    ])
                                                  ]),
                                                  _: 1
                                                }
                                              ),
                                              b(
                                                D,
                                                { value: `array` },
                                                {
                                                  default: R(() => [
                                                    ...(n[9] ||= [
                                                      E(` array `, -1)
                                                    ])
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
                                      [`modelValue`, `onUpdate:modelValue`]
                                    )
                                  ]),
                                  z(`div`, Tt, [
                                    z(
                                      `span`,
                                      Et,
                                      S(V(i)(`component.propDesc`)),
                                      1
                                    ),
                                    b(
                                      o,
                                      {
                                        modelValue: e.description,
                                        'onUpdate:modelValue': (t) =>
                                          (e.description = t),
                                        placeholder: V(i)(`component.propDesc`),
                                        class: `h-8 text-sm flex-1`
                                      },
                                      null,
                                      8,
                                      [
                                        `modelValue`,
                                        `onUpdate:modelValue`,
                                        `placeholder`
                                      ]
                                    )
                                  ]),
                                  z(`div`, Dt, [
                                    z(
                                      `span`,
                                      Ot,
                                      S(V(i)(`component.propDefault`)),
                                      1
                                    ),
                                    b(
                                      o,
                                      {
                                        modelValue: e.default,
                                        'onUpdate:modelValue': (t) =>
                                          (e.default = t),
                                        placeholder: T(e.type),
                                        class: `h-8 text-sm flex-1`
                                      },
                                      null,
                                      8,
                                      [
                                        `modelValue`,
                                        `onUpdate:modelValue`,
                                        `placeholder`
                                      ]
                                    )
                                  ]),
                                  z(`div`, kt, [
                                    z(
                                      `label`,
                                      {
                                        class: `flex items-center gap-1 text-xs cursor-pointer select-none`,
                                        title: V(i)(`component.required`)
                                      },
                                      [
                                        F(
                                          z(
                                            `input`,
                                            {
                                              'onUpdate:modelValue': (t) =>
                                                (e.required = t),
                                              type: `checkbox`,
                                              class: `cursor-pointer`
                                            },
                                            null,
                                            8,
                                            jt
                                          ),
                                          [[re, e.required]]
                                        )
                                      ],
                                      8,
                                      At
                                    ),
                                    b(
                                      f,
                                      {
                                        variant: `ghost`,
                                        size: `icon`,
                                        class: `size-7 text-muted-foreground hover:text-red-500`,
                                        'aria-label': V(i)(`common.delete`),
                                        title: V(i)(`common.delete`),
                                        onClick: (e) => m(t)
                                      },
                                      {
                                        default: R(() => [
                                          b(V(be), { class: `size-3.5` })
                                        ]),
                                        _: 1
                                      },
                                      8,
                                      [`aria-label`, `title`, `onClick`]
                                    )
                                  ])
                                ]
                              )
                            )
                          ),
                          128
                        ))
                      ])
                    ],
                    64
                  ))
                : (k(), B(`div`, Mt, S(V(i)(`component.noProps`)), 1)),
              z(`p`, Nt, S(V(i)(`component.propRefHint`)), 1)
            ]),
            z(`div`, Pt, [
              b(
                r,
                { for: `comp-template` },
                {
                  default: R(() => [
                    E(S(V(i)(`component.htmlTemplate`)) + ` `, 1),
                    (n[10] ||= z(
                      `span`,
                      { class: `text-red-500 ml-0.5` },
                      `*`,
                      -1
                    ))
                  ]),
                  _: 1
                }
              ),
              b(
                M,
                {
                  id: `comp-template`,
                  modelValue: V(s).template,
                  'onUpdate:modelValue': (n[2] ||= (e) => (V(s).template = e)),
                  placeholder: Vt,
                  class: x([
                    `font-mono text-sm resize-none h-44`,
                    { 'border-red-500': V(d).template }
                  ])
                },
                null,
                8,
                [`modelValue`, `class`]
              ),
              V(d).template
                ? (k(), B(`p`, Ft, S(V(d).template), 1))
                : j(``, !0),
              z(`div`, It, [
                z(`p`, null, S(V(i)(`component.templateHint1`)), 1),
                z(`p`, null, S(V(i)(`component.templateHint2`)), 1),
                z(`p`, null, S(V(i)(`component.templateHint3`)), 1),
                z(`p`, null, S(V(i)(`component.templateHint4`)), 1)
              ])
            ]),
            V(s).template.trim()
              ? (k(),
                B(`div`, Lt, [
                  z(`div`, Rt, [
                    b(
                      r,
                      { class: `text-muted-foreground` },
                      {
                        default: R(() => [
                          E(S(V(i)(`component.previewLabel`)), 1)
                        ]),
                        _: 1
                      }
                    ),
                    b(
                      f,
                      {
                        variant: `ghost`,
                        size: `sm`,
                        class: `h-6 px-2 text-xs`,
                        onClick: (n[3] ||= (e) => (y.value = !V(y)))
                      },
                      {
                        default: R(() => [
                          E(
                            S(
                              V(y)
                                ? V(i)(`common.collapse`)
                                : V(i)(`common.expand`)
                            ),
                            1
                          )
                        ]),
                        _: 1
                      }
                    )
                  ]),
                  V(y)
                    ? (k(),
                      B(
                        `div`,
                        {
                          key: 0,
                          class: `rounded-lg border bg-white dark:bg-card p-3 text-sm overflow-x-auto`,
                          innerHTML: V(C) || V(w)
                        },
                        null,
                        8,
                        zt
                      ))
                    : j(``, !0)
                ]))
              : j(``, !0),
            z(`div`, Bt, [
              b(
                f,
                { variant: `outline`, onClick: v },
                { default: R(() => [E(S(V(i)(`common.cancel`)), 1)]), _: 1 }
              ),
              b(
                f,
                { onClick: _ },
                {
                  default: R(() => [
                    E(
                      S(
                        e.mode === `create`
                          ? V(i)(`common.create`)
                          : V(i)(`common.save`)
                      ),
                      1
                    )
                  ]),
                  _: 1
                }
              )
            ])
          ])
        );
      };
    }
  }),
  Ut = { class: `flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-6` },
  Wt = { key: 1 },
  Gt = { class: `inline-flex items-center gap-1.5` },
  Kt = { class: `inline-flex items-center gap-1.5` },
  qt = [`onClick`],
  Jt = {
    class: `size-8 sm:size-9 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center`
  },
  Yt = { class: `flex-1 min-w-0` },
  Xt = { class: `flex flex-wrap items-center gap-1.5 mb-0.5` },
  Zt = { class: `text-sm font-semibold text-primary` },
  Qt = {
    class: `text-[10px] border px-1.5 py-px rounded-full bg-muted text-muted-foreground`
  },
  $t = {
    key: 0,
    class: `text-xs text-muted-foreground leading-relaxed line-clamp-1`
  },
  en = { key: 0, class: `border-t px-3 sm:px-4 py-3 space-y-3 bg-muted/20` },
  tn = { key: 0 },
  nn = { class: `text-xs font-medium text-muted-foreground mb-2` },
  rn = { class: `hidden sm:block rounded-lg border overflow-hidden` },
  an = { class: `w-full text-xs border-separate border-spacing-0` },
  on = { class: `bg-muted/40` },
  sn = {
    class: `text-left px-3 py-2 font-medium text-muted-foreground w-28 border-b border-r border-border/50`
  },
  cn = {
    class: `text-left px-3 py-2 font-medium text-muted-foreground w-16 border-b border-r border-border/50`
  },
  ln = {
    class: `text-left px-3 py-2 font-medium text-muted-foreground w-16 border-b border-r border-border/50`
  },
  un = {
    class: `text-left px-3 py-2 font-medium text-muted-foreground border-b border-r border-border/50`
  },
  dn = {
    class: `text-left px-3 py-2 font-medium text-muted-foreground w-24 border-b border-border/50`
  },
  fn = { class: `px-3 py-2 border-b border-r border-border/30` },
  pn = { class: `font-mono text-primary font-medium` },
  mn = { class: `px-3 py-2 border-b border-r border-border/30` },
  hn = {
    class: `text-[10px] bg-muted/60 px-1.5 py-0.5 rounded text-muted-foreground`
  },
  gn = { class: `px-3 py-2 border-b border-r border-border/30` },
  _n = {
    class: `px-3 py-2 border-b border-r border-border/30 text-muted-foreground`
  },
  vn = { class: `px-3 py-2 border-b border-border/30` },
  yn = {
    key: 0,
    class: `text-[11px] bg-muted px-1.5 py-0.5 rounded text-foreground`
  },
  bn = { key: 1, class: `text-muted-foreground/50` },
  xn = { class: `sm:hidden space-y-2` },
  Sn = { class: `flex items-center gap-2` },
  Cn = { class: `font-mono text-sm font-semibold text-primary` },
  wn = {
    class: `text-[10px] bg-muted/60 px-1.5 py-0.5 rounded text-muted-foreground`
  },
  Tn = { key: 0, class: `text-xs text-muted-foreground` },
  En = {
    key: 1,
    class: `flex items-center gap-1 text-xs text-muted-foreground`
  },
  Dn = { class: `bg-muted px-1.5 py-0.5 rounded text-foreground` },
  On = { class: `flex items-center gap-2` },
  kn = { key: 1, class: `border-t pt-3 space-y-2` },
  An = { class: `flex items-center justify-between` },
  jn = {
    class: `text-xs font-medium text-muted-foreground flex items-center gap-1.5`
  },
  Mn = { key: 0, class: `text-center py-4` },
  Nn = { class: `text-xs text-muted-foreground` },
  Pn = { key: 1, class: `space-y-1.5` },
  Fn = [`src`, `alt`],
  In = {
    key: 1,
    class: `size-7 rounded-full bg-muted flex items-center justify-center shrink-0`
  },
  Ln = { class: `flex-1 min-w-0` },
  Rn = { class: `text-xs font-medium truncate` },
  zn = { key: 0, class: `text-[10px] text-muted-foreground truncate` },
  Bn = { class: `flex items-center justify-between` },
  Vn = { class: `flex items-center gap-1.5` },
  Hn = { class: `text-sm font-medium text-muted-foreground` },
  Un = { class: `text-xs text-muted-foreground/60` },
  Wn = { class: `flex items-center gap-1.5` },
  Gn = { key: 0, class: `text-center py-8 border rounded-xl bg-card/50` },
  Kn = { class: `text-xs text-muted-foreground` },
  qn = { key: 1, class: `space-y-2` },
  Jn = [`onClick`],
  Yn = {
    class: `size-8 sm:size-9 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center`
  },
  Xn = { class: `flex-1 min-w-0` },
  Zn = { class: `flex flex-wrap items-center gap-1.5 mb-0.5` },
  Qn = { class: `text-sm font-semibold text-foreground` },
  $n = {
    class: `text-[10px] border px-1.5 py-px rounded-full bg-muted text-muted-foreground`
  },
  er = {
    key: 0,
    class: `text-xs text-muted-foreground leading-relaxed line-clamp-1`
  },
  tr = { key: 0, class: `border-t px-3 sm:px-4 py-3 space-y-3 bg-muted/20` },
  nr = { key: 0 },
  rr = { class: `text-xs font-medium text-muted-foreground mb-2` },
  ir = { class: `hidden sm:block rounded-lg border overflow-hidden` },
  ar = { class: `w-full text-xs` },
  or = { class: `bg-muted/50` },
  sr = { class: `text-left px-3 py-2 font-medium text-muted-foreground w-28` },
  cr = { class: `text-left px-3 py-2 font-medium text-muted-foreground w-16` },
  lr = { class: `text-left px-3 py-2 font-medium text-muted-foreground w-16` },
  ur = { class: `text-left px-3 py-2 font-medium text-muted-foreground` },
  dr = { class: `text-left px-3 py-2 font-medium text-muted-foreground w-24` },
  fr = { class: `px-3 py-2` },
  pr = { class: `font-mono text-primary font-medium` },
  mr = { class: `px-3 py-2` },
  hr = {
    class: `text-[10px] bg-muted/60 px-1.5 py-0.5 rounded text-muted-foreground`
  },
  gr = { class: `px-3 py-2` },
  _r = { class: `px-3 py-2 text-muted-foreground` },
  vr = { class: `px-3 py-2` },
  yr = {
    key: 0,
    class: `text-[11px] bg-muted px-1.5 py-0.5 rounded text-foreground`
  },
  br = { key: 1, class: `text-muted-foreground/50` },
  xr = { class: `sm:hidden space-y-2` },
  Sr = { class: `flex items-center gap-2` },
  Cr = { class: `font-mono text-sm font-semibold text-primary` },
  wr = {
    class: `text-[10px] bg-muted/60 px-1.5 py-0.5 rounded text-muted-foreground`
  },
  Tr = { key: 0, class: `text-xs text-muted-foreground` },
  Er = {
    key: 1,
    class: `flex items-center gap-1 text-xs text-muted-foreground`
  },
  Dr = { class: `bg-muted px-1.5 py-0.5 rounded text-foreground` },
  Or = { class: `flex items-center gap-2 pt-1 border-t` },
  kr = D({
    __name: `CustomComponentDialog`,
    setup(i) {
      let { t: o } = U(),
        s = je(),
        c = Me(),
        l = Ee(),
        u = Te(),
        d = A(() => u.value.filter((e) => !e.hidden)),
        f = ze(),
        p = ke(),
        { toggleShowComponentDialog: m } = p,
        h = L(!1),
        g = L(`create`),
        _ = L(``),
        v = L(null);
      function y() {
        (g.value = `create`), (_.value = ``), (v.value = null), (h.value = !0);
      }
      function ee(e) {
        (g.value = `edit`), (_.value = e.id), (v.value = e), (h.value = !0);
      }
      function w(e) {
        if (g.value === `create`) {
          if (!l.createComponent(e)) return;
        } else if (!l.updateComponent(_.value, e)) return;
        h.value = !1;
      }
      function D() {
        h.value = !1;
      }
      function P() {
        let e = JSON.stringify(l.userComponents, null, 2),
          t = new Blob([e], { type: `application/json` }),
          n = URL.createObjectURL(t),
          r = document.createElement(`a`);
        (r.href = n),
          (r.download = `md-components-${Date.now()}.json`),
          r.click(),
          URL.revokeObjectURL(n),
          q.success(o(`component.exportSuccess`));
      }
      let F = L(null);
      function re() {
        F.value?.click();
      }
      function ie(e) {
        let t = e.target.files?.[0];
        if (!t) return;
        let n = new FileReader();
        (n.onload = (e) => {
          try {
            let t = JSON.parse(e.target?.result);
            if (!Array.isArray(t)) throw Error(o(`component.formatError`));
            let n = 0;
            for (let e of t) {
              if (!e.name || !e.template || Ce(e.name)) continue;
              let t = l.userComponents.find((t) => t.name === e.name);
              t
                ? l.updateComponent(t.id, {
                    name: e.name,
                    description: e.description,
                    template: e.template,
                    props: e.props || []
                  })
                : l.createComponent({
                    name: e.name,
                    description: e.description,
                    template: e.template,
                    props: e.props || []
                  }),
                n++;
            }
            q.success(o(`component.importSuccess`, { count: n }));
          } catch {
            q.error(o(`component.importFailed`));
          }
          F.value && (F.value.value = ``);
        }),
          n.readAsText(t);
      }
      let W = L(`builtin`),
        G = L(null),
        K = N({}),
        Y = L(null);
      T(W, () => {
        G.value = null;
      });
      function X(e) {
        G.value = G.value === e ? null : e;
      }
      function we(e, t) {
        K[e] = t;
      }
      function Oe(e) {
        if (G.value === e.id) return K[e.id];
      }
      function Z(e) {
        let t = Oe(e);
        if (t) {
          let n = Ae(e, t);
          if (n.length) {
            q.error(o(`component.requiredEmpty`, { props: n.join(`, `) }));
            return;
          }
        }
        let n = t ? De(e, t) : e.example || l.buildSnippet(e);
        c.insertAtCursor(n),
          q.success(o(`component.insertSuccess`, { name: e.name })),
          m(!1);
      }
      function Ne(e) {
        s.confirm({
          title: o(`component.confirmDelete`),
          description: o(`component.deleteConfirm`, { name: e.name }),
          onConfirm: () => {
            l.deleteComponent(e.id);
          }
        });
      }
      function Pe(e) {
        e || (m(!1), (h.value = !1), (G.value = null));
      }
      async function Fe(e) {
        let t = Oe(e);
        if (t) {
          let n = Ae(e, t);
          if (n.length) {
            q.error(o(`component.requiredEmpty`, { props: n.join(`, `) }));
            return;
          }
        }
        let n = t ? De(e, t) : e.example || l.buildSnippet(e);
        try {
          await navigator.clipboard.writeText(n),
            (Y.value = e.id),
            setTimeout(() => {
              Y.value = null;
            }, 1500);
        } catch {
          q.error(o(`common.copyFailed`));
        }
      }
      function Q(e) {
        return e.required
          ? {
              label: o(`component.required`),
              class: `bg-red-50 text-red-600 border-red-200`
            }
          : e.default !== void 0 && e.default !== ``
            ? {
                label: o(`component.optional`),
                class: `bg-blue-50 text-blue-600 border-blue-200`
              }
            : {
                label: o(`component.optional`),
                class: `bg-muted text-muted-foreground border-border`
              };
      }
      let $ = L(!1),
        Be = L(null);
      function Ve(e) {
        return e.name === `MpProfile`;
      }
      function He(e) {
        let t =
            e.logo ||
            `https://cdn-doocs.oss-cn-shenzhen.aliyuncs.com/gh/doocs/md/images/mp-logo.png`,
          n = [
            `mpId="${Se(e.mpId)}"`,
            `nickname="${Se(e.name)}"`,
            `headimg="${Se(t)}"`
          ];
        return (
          e.desc && n.push(`signature="${Se(e.desc)}"`),
          n.push(`serviceType="${e.serviceType || `1`}"`),
          n.push(`verifyStatus="${e.verify || `0`}"`),
          `<MpProfile ${n.join(` `)} />`
        );
      }
      function Ue(e) {
        let t = He(e);
        c.insertAtCursor(t),
          q.success(o(`component.insertMpSuccess`, { name: e.name })),
          m(!1);
      }
      function We() {
        (Be.value = null), ($.value = !0);
      }
      function Ge(e) {
        (Be.value = e), ($.value = !0);
      }
      function qe(e) {
        s.confirm({
          title: o(`component.confirmDelete`),
          description: o(`component.deleteMpConfirm`, { name: e.name }),
          onConfirm: () => {
            f.deleteAccount(e.id), q.success(o(`component.deleted`));
          }
        });
      }
      return (
        T(
          () => p.isShowComponentDialog,
          (e) => {
            if (e && p.componentDialogTarget) {
              let e = p.componentDialogTarget;
              (p.componentDialogTarget = null),
                C(() => {
                  let t = l.builtInComponents.find((t) => t.name === e);
                  t && (G.value = t.id);
                });
            }
            e || (G.value = null);
          }
        ),
        (i, s) => {
          let c = r,
            u = pe,
            m = t,
            _ = ce,
            C = oe,
            T = a,
            A = fe,
            N = de,
            L = le,
            U = ue,
            K = se,
            q = ae,
            Se = n,
            Ce = e,
            Te = Ke;
          return (
            k(),
            B(
              I,
              null,
              [
                b(
                  Ce,
                  { open: V(p).isShowComponentDialog, 'onUpdate:open': Pe },
                  {
                    default: R(() => [
                      b(
                        Se,
                        {
                          class: `sm:max-w-4xl h-[80vh] flex flex-col p-0 gap-0`
                        },
                        {
                          default: R(() => [
                            b(
                              m,
                              {
                                class: `px-4 sm:px-6 pt-5 pb-4 border-b shrink-0`
                              },
                              {
                                default: R(() => [
                                  b(
                                    c,
                                    {
                                      class: `flex items-center gap-2 text-base`
                                    },
                                    {
                                      default: R(() => [
                                        b(V(J), { class: `size-4.5` }),
                                        E(` ` + S(V(o)(`menu.component`)), 1)
                                      ]),
                                      _: 1
                                    }
                                  ),
                                  b(
                                    u,
                                    { class: `text-xs leading-relaxed mt-1` },
                                    {
                                      default: R(() => [
                                        E(
                                          S(V(o)(`component.description`)) +
                                            ` `,
                                          1
                                        ),
                                        (s[4] ||= z(
                                          `code`,
                                          {
                                            class: `bg-muted px-1 py-0.5 rounded font-mono`
                                          },
                                          `<QRCodeBlock url="…" />`,
                                          -1
                                        ))
                                      ]),
                                      _: 1
                                    }
                                  )
                                ]),
                                _: 1
                              }
                            ),
                            z(`div`, Ut, [
                              V(h)
                                ? (k(),
                                  H(
                                    Ht,
                                    {
                                      key: 0,
                                      mode: V(g),
                                      initial: V(v),
                                      onSave: w,
                                      onCancel: D
                                    },
                                    null,
                                    8,
                                    [`mode`, `initial`]
                                  ))
                                : j(``, !0),
                              V(h)
                                ? j(``, !0)
                                : (k(),
                                  B(`div`, Wt, [
                                    b(
                                      q,
                                      {
                                        modelValue: V(W),
                                        'onUpdate:modelValue': (s[2] ||= (e) =>
                                          te(W) ? (W.value = e) : null),
                                        class: `w-full`
                                      },
                                      {
                                        default: R(() => [
                                          b(
                                            C,
                                            {
                                              class: `grid w-full grid-cols-2`
                                            },
                                            {
                                              default: R(() => [
                                                b(
                                                  _,
                                                  { value: `builtin` },
                                                  {
                                                    default: R(() => [
                                                      z(`span`, Gt, [
                                                        b(V(Ie), {
                                                          class: `size-3.5`
                                                        }),
                                                        E(
                                                          ` ` +
                                                            S(
                                                              V(o)(
                                                                `component.builtin`
                                                              )
                                                            ),
                                                          1
                                                        )
                                                      ])
                                                    ]),
                                                    _: 1
                                                  }
                                                ),
                                                b(
                                                  _,
                                                  { value: `custom` },
                                                  {
                                                    default: R(() => [
                                                      z(`span`, Kt, [
                                                        b(V(J), {
                                                          class: `size-3.5`
                                                        }),
                                                        E(
                                                          ` ` +
                                                            S(
                                                              V(o)(
                                                                `component.custom`
                                                              )
                                                            ),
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
                                          b(
                                            K,
                                            {
                                              value: `builtin`,
                                              class: `mt-4 space-y-2`
                                            },
                                            {
                                              default: R(() => [
                                                (k(!0),
                                                B(
                                                  I,
                                                  null,
                                                  O(
                                                    V(d),
                                                    (e) => (
                                                      k(),
                                                      B(
                                                        `div`,
                                                        {
                                                          key: e.id,
                                                          class: x([
                                                            `border rounded-xl overflow-hidden transition-all`,
                                                            V(G) === e.id
                                                              ? `border-primary/30 bg-primary/2`
                                                              : `hover:border-border/80 bg-card`
                                                          ])
                                                        },
                                                        [
                                                          z(
                                                            `div`,
                                                            {
                                                              class: `flex items-start sm:items-center gap-3 p-3 sm:p-4 cursor-pointer select-none`,
                                                              onClick: (t) =>
                                                                X(e.id)
                                                            },
                                                            [
                                                              z(`div`, Jt, [
                                                                b(V(J), {
                                                                  class: `size-4 text-primary`
                                                                })
                                                              ]),
                                                              z(`div`, Yt, [
                                                                z(`div`, Xt, [
                                                                  z(
                                                                    `code`,
                                                                    Zt,
                                                                    S(e.name),
                                                                    1
                                                                  ),
                                                                  z(
                                                                    `span`,
                                                                    Qt,
                                                                    S(
                                                                      V(o)(
                                                                        `component.propCount`,
                                                                        {
                                                                          count:
                                                                            e
                                                                              .props
                                                                              .length
                                                                        }
                                                                      )
                                                                    ),
                                                                    1
                                                                  )
                                                                ]),
                                                                e.description
                                                                  ? (k(),
                                                                    B(
                                                                      `p`,
                                                                      $t,
                                                                      S(
                                                                        e.description
                                                                      ),
                                                                      1
                                                                    ))
                                                                  : j(``, !0)
                                                              ]),
                                                              z(
                                                                `div`,
                                                                {
                                                                  class: `flex items-center gap-1 shrink-0`,
                                                                  onClick:
                                                                    (s[0] ||=
                                                                      M(() => {}, [
                                                                        `stop`
                                                                      ]))
                                                                },
                                                                [
                                                                  b(
                                                                    T,
                                                                    {
                                                                      variant: `default`,
                                                                      size: `sm`,
                                                                      class: `h-7 px-2.5 text-xs gap-1`,
                                                                      onClick: (
                                                                        t
                                                                      ) => Z(e)
                                                                    },
                                                                    {
                                                                      default:
                                                                        R(
                                                                          () => [
                                                                            b(
                                                                              V(
                                                                                Re
                                                                              ),
                                                                              {
                                                                                class: `size-3`
                                                                              }
                                                                            ),
                                                                            E(
                                                                              ` ` +
                                                                                S(
                                                                                  V(
                                                                                    o
                                                                                  )(
                                                                                    `common.insert`
                                                                                  )
                                                                                ),
                                                                              1
                                                                            )
                                                                          ]
                                                                        ),
                                                                      _: 1
                                                                    },
                                                                    8,
                                                                    [`onClick`]
                                                                  ),
                                                                  b(
                                                                    T,
                                                                    {
                                                                      variant: `ghost`,
                                                                      size: `icon`,
                                                                      class: `size-7 text-muted-foreground`,
                                                                      'aria-label':
                                                                        V(G) ===
                                                                        e.id
                                                                          ? V(
                                                                              o
                                                                            )(
                                                                              `common.collapse`
                                                                            )
                                                                          : V(
                                                                              o
                                                                            )(
                                                                              `common.expand`
                                                                            ),
                                                                      'aria-expanded':
                                                                        V(G) ===
                                                                        e.id,
                                                                      onClick: (
                                                                        t
                                                                      ) =>
                                                                        X(e.id)
                                                                    },
                                                                    {
                                                                      default:
                                                                        R(
                                                                          () => [
                                                                            b(
                                                                              V(
                                                                                he
                                                                              ),
                                                                              {
                                                                                class:
                                                                                  x(
                                                                                    [
                                                                                      `size-3.5 transition-transform duration-200`,
                                                                                      {
                                                                                        'rotate-180':
                                                                                          V(
                                                                                            G
                                                                                          ) ===
                                                                                          e.id
                                                                                      }
                                                                                    ]
                                                                                  )
                                                                              },
                                                                              null,
                                                                              8,
                                                                              [
                                                                                `class`
                                                                              ]
                                                                            )
                                                                          ]
                                                                        ),
                                                                      _: 2
                                                                    },
                                                                    1032,
                                                                    [
                                                                      `aria-label`,
                                                                      `aria-expanded`,
                                                                      `onClick`
                                                                    ]
                                                                  )
                                                                ]
                                                              )
                                                            ],
                                                            8,
                                                            qt
                                                          ),
                                                          b(
                                                            ne,
                                                            {
                                                              'enter-active-class': `transition-all duration-200 ease-out`,
                                                              'enter-from-class': `opacity-0 -translate-y-1`,
                                                              'enter-to-class': `opacity-100 translate-y-0`,
                                                              'leave-active-class': `transition-all duration-150 ease-in`,
                                                              'leave-from-class': `opacity-100 translate-y-0`,
                                                              'leave-to-class': `opacity-0 -translate-y-1`
                                                            },
                                                            {
                                                              default: R(() => [
                                                                V(G) === e.id
                                                                  ? (k(),
                                                                    B(
                                                                      `div`,
                                                                      en,
                                                                      [
                                                                        e.props
                                                                          .length >
                                                                        0
                                                                          ? (k(),
                                                                            B(
                                                                              `div`,
                                                                              tn,
                                                                              [
                                                                                z(
                                                                                  `p`,
                                                                                  nn,
                                                                                  S(
                                                                                    V(
                                                                                      o
                                                                                    )(
                                                                                      `component.propDocs`
                                                                                    )
                                                                                  ),
                                                                                  1
                                                                                ),
                                                                                z(
                                                                                  `div`,
                                                                                  rn,
                                                                                  [
                                                                                    z(
                                                                                      `table`,
                                                                                      an,
                                                                                      [
                                                                                        z(
                                                                                          `thead`,
                                                                                          null,
                                                                                          [
                                                                                            z(
                                                                                              `tr`,
                                                                                              on,
                                                                                              [
                                                                                                z(
                                                                                                  `th`,
                                                                                                  sn,
                                                                                                  S(
                                                                                                    V(
                                                                                                      o
                                                                                                    )(
                                                                                                      `component.propNameCol`
                                                                                                    )
                                                                                                  ),
                                                                                                  1
                                                                                                ),
                                                                                                z(
                                                                                                  `th`,
                                                                                                  cn,
                                                                                                  S(
                                                                                                    V(
                                                                                                      o
                                                                                                    )(
                                                                                                      `component.typeCol`
                                                                                                    )
                                                                                                  ),
                                                                                                  1
                                                                                                ),
                                                                                                z(
                                                                                                  `th`,
                                                                                                  ln,
                                                                                                  S(
                                                                                                    V(
                                                                                                      o
                                                                                                    )(
                                                                                                      `component.statusCol`
                                                                                                    )
                                                                                                  ),
                                                                                                  1
                                                                                                ),
                                                                                                z(
                                                                                                  `th`,
                                                                                                  un,
                                                                                                  S(
                                                                                                    V(
                                                                                                      o
                                                                                                    )(
                                                                                                      `component.descCol`
                                                                                                    )
                                                                                                  ),
                                                                                                  1
                                                                                                ),
                                                                                                z(
                                                                                                  `th`,
                                                                                                  dn,
                                                                                                  S(
                                                                                                    V(
                                                                                                      o
                                                                                                    )(
                                                                                                      `component.defaultCol`
                                                                                                    )
                                                                                                  ),
                                                                                                  1
                                                                                                )
                                                                                              ]
                                                                                            )
                                                                                          ]
                                                                                        ),
                                                                                        z(
                                                                                          `tbody`,
                                                                                          null,
                                                                                          [
                                                                                            (k(
                                                                                              !0
                                                                                            ),
                                                                                            B(
                                                                                              I,
                                                                                              null,
                                                                                              O(
                                                                                                e.props,
                                                                                                (
                                                                                                  e
                                                                                                ) => (
                                                                                                  k(),
                                                                                                  B(
                                                                                                    `tr`,
                                                                                                    {
                                                                                                      key: e.name,
                                                                                                      class: `bg-background`
                                                                                                    },
                                                                                                    [
                                                                                                      z(
                                                                                                        `td`,
                                                                                                        fn,
                                                                                                        [
                                                                                                          z(
                                                                                                            `code`,
                                                                                                            pn,
                                                                                                            S(
                                                                                                              e.name
                                                                                                            ),
                                                                                                            1
                                                                                                          )
                                                                                                        ]
                                                                                                      ),
                                                                                                      z(
                                                                                                        `td`,
                                                                                                        mn,
                                                                                                        [
                                                                                                          z(
                                                                                                            `code`,
                                                                                                            hn,
                                                                                                            S(
                                                                                                              e.type ||
                                                                                                                `string`
                                                                                                            ),
                                                                                                            1
                                                                                                          )
                                                                                                        ]
                                                                                                      ),
                                                                                                      z(
                                                                                                        `td`,
                                                                                                        gn,
                                                                                                        [
                                                                                                          z(
                                                                                                            `span`,
                                                                                                            {
                                                                                                              class:
                                                                                                                x(
                                                                                                                  [
                                                                                                                    `inline-flex items-center px-1.5 py-0.5 rounded border text-[10px] font-medium`,
                                                                                                                    Q(
                                                                                                                      e
                                                                                                                    )
                                                                                                                      .class
                                                                                                                  ]
                                                                                                                )
                                                                                                            },
                                                                                                            S(
                                                                                                              Q(
                                                                                                                e
                                                                                                              )
                                                                                                                .label
                                                                                                            ),
                                                                                                            3
                                                                                                          )
                                                                                                        ]
                                                                                                      ),
                                                                                                      z(
                                                                                                        `td`,
                                                                                                        _n,
                                                                                                        S(
                                                                                                          e.description ||
                                                                                                            `—`
                                                                                                        ),
                                                                                                        1
                                                                                                      ),
                                                                                                      z(
                                                                                                        `td`,
                                                                                                        vn,
                                                                                                        [
                                                                                                          e.default
                                                                                                            ? (k(),
                                                                                                              B(
                                                                                                                `code`,
                                                                                                                yn,
                                                                                                                S(
                                                                                                                  e.default
                                                                                                                ),
                                                                                                                1
                                                                                                              ))
                                                                                                            : (k(),
                                                                                                              B(
                                                                                                                `span`,
                                                                                                                bn,
                                                                                                                `—`
                                                                                                              ))
                                                                                                        ]
                                                                                                      )
                                                                                                    ]
                                                                                                  )
                                                                                                )
                                                                                              ),
                                                                                              128
                                                                                            ))
                                                                                          ]
                                                                                        )
                                                                                      ]
                                                                                    )
                                                                                  ]
                                                                                ),
                                                                                z(
                                                                                  `div`,
                                                                                  xn,
                                                                                  [
                                                                                    (k(
                                                                                      !0
                                                                                    ),
                                                                                    B(
                                                                                      I,
                                                                                      null,
                                                                                      O(
                                                                                        e.props,
                                                                                        (
                                                                                          e
                                                                                        ) => (
                                                                                          k(),
                                                                                          B(
                                                                                            `div`,
                                                                                            {
                                                                                              key: e.name,
                                                                                              class: `rounded-lg border bg-card p-3 space-y-1`
                                                                                            },
                                                                                            [
                                                                                              z(
                                                                                                `div`,
                                                                                                Sn,
                                                                                                [
                                                                                                  z(
                                                                                                    `code`,
                                                                                                    Cn,
                                                                                                    S(
                                                                                                      e.name
                                                                                                    ),
                                                                                                    1
                                                                                                  ),
                                                                                                  z(
                                                                                                    `code`,
                                                                                                    wn,
                                                                                                    S(
                                                                                                      e.type ||
                                                                                                        `string`
                                                                                                    ),
                                                                                                    1
                                                                                                  ),
                                                                                                  z(
                                                                                                    `span`,
                                                                                                    {
                                                                                                      class:
                                                                                                        x(
                                                                                                          [
                                                                                                            `inline-flex items-center px-1.5 py-0.5 rounded border text-[10px] font-medium`,
                                                                                                            Q(
                                                                                                              e
                                                                                                            )
                                                                                                              .class
                                                                                                          ]
                                                                                                        )
                                                                                                    },
                                                                                                    S(
                                                                                                      Q(
                                                                                                        e
                                                                                                      )
                                                                                                        .label
                                                                                                    ),
                                                                                                    3
                                                                                                  )
                                                                                                ]
                                                                                              ),
                                                                                              e.description
                                                                                                ? (k(),
                                                                                                  B(
                                                                                                    `p`,
                                                                                                    Tn,
                                                                                                    S(
                                                                                                      e.description
                                                                                                    ),
                                                                                                    1
                                                                                                  ))
                                                                                                : j(
                                                                                                    ``,
                                                                                                    !0
                                                                                                  ),
                                                                                              e.default
                                                                                                ? (k(),
                                                                                                  B(
                                                                                                    `div`,
                                                                                                    En,
                                                                                                    [
                                                                                                      z(
                                                                                                        `span`,
                                                                                                        null,
                                                                                                        S(
                                                                                                          V(
                                                                                                            o
                                                                                                          )(
                                                                                                            `component.defaultPrefix`
                                                                                                          )
                                                                                                        ),
                                                                                                        1
                                                                                                      ),
                                                                                                      z(
                                                                                                        `code`,
                                                                                                        Dn,
                                                                                                        S(
                                                                                                          e.default
                                                                                                        ),
                                                                                                        1
                                                                                                      )
                                                                                                    ]
                                                                                                  ))
                                                                                                : j(
                                                                                                    ``,
                                                                                                    !0
                                                                                                  )
                                                                                            ]
                                                                                          )
                                                                                        )
                                                                                      ),
                                                                                      128
                                                                                    ))
                                                                                  ]
                                                                                )
                                                                              ]
                                                                            ))
                                                                          : j(
                                                                              ``,
                                                                              !0
                                                                            ),
                                                                        b(
                                                                          ot,
                                                                          {
                                                                            def: e,
                                                                            'onUpdate:values':
                                                                              (
                                                                                t
                                                                              ) =>
                                                                                we(
                                                                                  e.id,
                                                                                  t
                                                                                )
                                                                          },
                                                                          null,
                                                                          8,
                                                                          [
                                                                            `def`,
                                                                            `onUpdate:values`
                                                                          ]
                                                                        ),
                                                                        z(
                                                                          `div`,
                                                                          On,
                                                                          [
                                                                            b(
                                                                              T,
                                                                              {
                                                                                variant: `default`,
                                                                                size: `sm`,
                                                                                class: `h-7 px-2.5 text-xs gap-1`,
                                                                                onClick:
                                                                                  (
                                                                                    t
                                                                                  ) =>
                                                                                    Z(
                                                                                      e
                                                                                    )
                                                                              },
                                                                              {
                                                                                default:
                                                                                  R(
                                                                                    () => [
                                                                                      b(
                                                                                        V(
                                                                                          Re
                                                                                        ),
                                                                                        {
                                                                                          class: `size-3`
                                                                                        }
                                                                                      ),
                                                                                      E(
                                                                                        ` ` +
                                                                                          S(
                                                                                            V(
                                                                                              o
                                                                                            )(
                                                                                              `component.insertWithValues`
                                                                                            )
                                                                                          ),
                                                                                        1
                                                                                      )
                                                                                    ]
                                                                                  ),
                                                                                _: 1
                                                                              },
                                                                              8,
                                                                              [
                                                                                `onClick`
                                                                              ]
                                                                            ),
                                                                            b(
                                                                              T,
                                                                              {
                                                                                variant: `ghost`,
                                                                                size: `icon`,
                                                                                class: `size-7 text-muted-foreground`,
                                                                                'aria-label':
                                                                                  V(
                                                                                    o
                                                                                  )(
                                                                                    `common.copy`
                                                                                  ),
                                                                                title:
                                                                                  V(
                                                                                    o
                                                                                  )(
                                                                                    `common.copy`
                                                                                  ),
                                                                                onClick:
                                                                                  (
                                                                                    t
                                                                                  ) =>
                                                                                    Fe(
                                                                                      e
                                                                                    )
                                                                              },
                                                                              {
                                                                                default:
                                                                                  R(
                                                                                    () => [
                                                                                      V(
                                                                                        Y
                                                                                      ) ===
                                                                                      e.id
                                                                                        ? (k(),
                                                                                          H(
                                                                                            V(
                                                                                              me
                                                                                            ),
                                                                                            {
                                                                                              key: 0,
                                                                                              class: `size-3 text-green-500`
                                                                                            }
                                                                                          ))
                                                                                        : (k(),
                                                                                          H(
                                                                                            V(
                                                                                              ge
                                                                                            ),
                                                                                            {
                                                                                              key: 1,
                                                                                              class: `size-3`
                                                                                            }
                                                                                          ))
                                                                                    ]
                                                                                  ),
                                                                                _: 2
                                                                              },
                                                                              1032,
                                                                              [
                                                                                `aria-label`,
                                                                                `title`,
                                                                                `onClick`
                                                                              ]
                                                                            )
                                                                          ]
                                                                        ),
                                                                        Ve(e)
                                                                          ? (k(),
                                                                            B(
                                                                              `div`,
                                                                              kn,
                                                                              [
                                                                                z(
                                                                                  `div`,
                                                                                  An,
                                                                                  [
                                                                                    z(
                                                                                      `p`,
                                                                                      jn,
                                                                                      [
                                                                                        b(
                                                                                          V(
                                                                                            Le
                                                                                          ),
                                                                                          {
                                                                                            class: `size-3.5`
                                                                                          }
                                                                                        ),
                                                                                        E(
                                                                                          ` ` +
                                                                                            S(
                                                                                              V(
                                                                                                o
                                                                                              )(
                                                                                                `component.savedAccounts`
                                                                                              )
                                                                                            ),
                                                                                          1
                                                                                        )
                                                                                      ]
                                                                                    ),
                                                                                    b(
                                                                                      T,
                                                                                      {
                                                                                        variant: `outline`,
                                                                                        size: `sm`,
                                                                                        class: `h-6 px-2 text-xs gap-1`,
                                                                                        onClick:
                                                                                          We
                                                                                      },
                                                                                      {
                                                                                        default:
                                                                                          R(
                                                                                            () => [
                                                                                              b(
                                                                                                V(
                                                                                                  ye
                                                                                                ),
                                                                                                {
                                                                                                  class: `size-3`
                                                                                                }
                                                                                              ),
                                                                                              E(
                                                                                                ` ` +
                                                                                                  S(
                                                                                                    V(
                                                                                                      o
                                                                                                    )(
                                                                                                      `common.add`
                                                                                                    )
                                                                                                  ),
                                                                                                1
                                                                                              )
                                                                                            ]
                                                                                          ),
                                                                                        _: 1
                                                                                      }
                                                                                    )
                                                                                  ]
                                                                                ),
                                                                                V(
                                                                                  f
                                                                                )
                                                                                  .accounts
                                                                                  .length ===
                                                                                0
                                                                                  ? (k(),
                                                                                    B(
                                                                                      `div`,
                                                                                      Mn,
                                                                                      [
                                                                                        z(
                                                                                          `p`,
                                                                                          Nn,
                                                                                          S(
                                                                                            V(
                                                                                              o
                                                                                            )(
                                                                                              `component.noAccounts`
                                                                                            )
                                                                                          ),
                                                                                          1
                                                                                        )
                                                                                      ]
                                                                                    ))
                                                                                  : (k(),
                                                                                    B(
                                                                                      `div`,
                                                                                      Pn,
                                                                                      [
                                                                                        (k(
                                                                                          !0
                                                                                        ),
                                                                                        B(
                                                                                          I,
                                                                                          null,
                                                                                          O(
                                                                                            V(
                                                                                              f
                                                                                            )
                                                                                              .accounts,
                                                                                            (
                                                                                              e
                                                                                            ) => (
                                                                                              k(),
                                                                                              B(
                                                                                                `div`,
                                                                                                {
                                                                                                  key: e.id,
                                                                                                  class: `flex items-center gap-2 p-2 rounded-lg border bg-card hover:bg-muted/50 transition-colors`
                                                                                                },
                                                                                                [
                                                                                                  e.logo
                                                                                                    ? (k(),
                                                                                                      B(
                                                                                                        `img`,
                                                                                                        {
                                                                                                          key: 0,
                                                                                                          src: e.logo,
                                                                                                          class: `size-7 rounded-full object-cover shrink-0`,
                                                                                                          alt: e.name
                                                                                                        },
                                                                                                        null,
                                                                                                        8,
                                                                                                        Fn
                                                                                                      ))
                                                                                                    : (k(),
                                                                                                      B(
                                                                                                        `div`,
                                                                                                        In,
                                                                                                        [
                                                                                                          b(
                                                                                                            V(
                                                                                                              Le
                                                                                                            ),
                                                                                                            {
                                                                                                              class: `size-3.5 text-muted-foreground`
                                                                                                            }
                                                                                                          )
                                                                                                        ]
                                                                                                      )),
                                                                                                  z(
                                                                                                    `div`,
                                                                                                    Ln,
                                                                                                    [
                                                                                                      z(
                                                                                                        `p`,
                                                                                                        Rn,
                                                                                                        S(
                                                                                                          e.name
                                                                                                        ),
                                                                                                        1
                                                                                                      ),
                                                                                                      e.desc
                                                                                                        ? (k(),
                                                                                                          B(
                                                                                                            `p`,
                                                                                                            zn,
                                                                                                            S(
                                                                                                              e.desc
                                                                                                            ),
                                                                                                            1
                                                                                                          ))
                                                                                                        : j(
                                                                                                            ``,
                                                                                                            !0
                                                                                                          )
                                                                                                    ]
                                                                                                  ),
                                                                                                  b(
                                                                                                    U,
                                                                                                    {
                                                                                                      'delay-duration': 300
                                                                                                    },
                                                                                                    {
                                                                                                      default:
                                                                                                        R(
                                                                                                          () => [
                                                                                                            b(
                                                                                                              L,
                                                                                                              null,
                                                                                                              {
                                                                                                                default:
                                                                                                                  R(
                                                                                                                    () => [
                                                                                                                      b(
                                                                                                                        A,
                                                                                                                        {
                                                                                                                          'as-child': ``
                                                                                                                        },
                                                                                                                        {
                                                                                                                          default:
                                                                                                                            R(
                                                                                                                              () => [
                                                                                                                                b(
                                                                                                                                  T,
                                                                                                                                  {
                                                                                                                                    variant: `ghost`,
                                                                                                                                    size: `icon`,
                                                                                                                                    class: `size-6 shrink-0 text-primary hover:text-primary`,
                                                                                                                                    'aria-label':
                                                                                                                                      V(
                                                                                                                                        o
                                                                                                                                      )(
                                                                                                                                        `common.insert`
                                                                                                                                      ),
                                                                                                                                    onClick:
                                                                                                                                      (
                                                                                                                                        t
                                                                                                                                      ) =>
                                                                                                                                        Ue(
                                                                                                                                          e
                                                                                                                                        )
                                                                                                                                  },
                                                                                                                                  {
                                                                                                                                    default:
                                                                                                                                      R(
                                                                                                                                        () => [
                                                                                                                                          b(
                                                                                                                                            V(
                                                                                                                                              Re
                                                                                                                                            ),
                                                                                                                                            {
                                                                                                                                              class: `size-3`
                                                                                                                                            }
                                                                                                                                          )
                                                                                                                                        ]
                                                                                                                                      ),
                                                                                                                                    _: 1
                                                                                                                                  },
                                                                                                                                  8,
                                                                                                                                  [
                                                                                                                                    `aria-label`,
                                                                                                                                    `onClick`
                                                                                                                                  ]
                                                                                                                                )
                                                                                                                              ]
                                                                                                                            ),
                                                                                                                          _: 2
                                                                                                                        },
                                                                                                                        1024
                                                                                                                      ),
                                                                                                                      b(
                                                                                                                        N,
                                                                                                                        {
                                                                                                                          side: `top`,
                                                                                                                          class: `z-250`
                                                                                                                        },
                                                                                                                        {
                                                                                                                          default:
                                                                                                                            R(
                                                                                                                              () => [
                                                                                                                                E(
                                                                                                                                  S(
                                                                                                                                    V(
                                                                                                                                      o
                                                                                                                                    )(
                                                                                                                                      `common.insert`
                                                                                                                                    )
                                                                                                                                  ),
                                                                                                                                  1
                                                                                                                                )
                                                                                                                              ]
                                                                                                                            ),
                                                                                                                          _: 1
                                                                                                                        }
                                                                                                                      )
                                                                                                                    ]
                                                                                                                  ),
                                                                                                                _: 2
                                                                                                              },
                                                                                                              1024
                                                                                                            )
                                                                                                          ]
                                                                                                        ),
                                                                                                      _: 2
                                                                                                    },
                                                                                                    1024
                                                                                                  ),
                                                                                                  b(
                                                                                                    U,
                                                                                                    {
                                                                                                      'delay-duration': 300
                                                                                                    },
                                                                                                    {
                                                                                                      default:
                                                                                                        R(
                                                                                                          () => [
                                                                                                            b(
                                                                                                              L,
                                                                                                              null,
                                                                                                              {
                                                                                                                default:
                                                                                                                  R(
                                                                                                                    () => [
                                                                                                                      b(
                                                                                                                        A,
                                                                                                                        {
                                                                                                                          'as-child': ``
                                                                                                                        },
                                                                                                                        {
                                                                                                                          default:
                                                                                                                            R(
                                                                                                                              () => [
                                                                                                                                b(
                                                                                                                                  T,
                                                                                                                                  {
                                                                                                                                    variant: `ghost`,
                                                                                                                                    size: `icon`,
                                                                                                                                    class: `size-6 shrink-0 text-muted-foreground`,
                                                                                                                                    'aria-label':
                                                                                                                                      V(
                                                                                                                                        o
                                                                                                                                      )(
                                                                                                                                        `common.edit`
                                                                                                                                      ),
                                                                                                                                    onClick:
                                                                                                                                      (
                                                                                                                                        t
                                                                                                                                      ) =>
                                                                                                                                        Ge(
                                                                                                                                          e.id
                                                                                                                                        )
                                                                                                                                  },
                                                                                                                                  {
                                                                                                                                    default:
                                                                                                                                      R(
                                                                                                                                        () => [
                                                                                                                                          b(
                                                                                                                                            V(
                                                                                                                                              ve
                                                                                                                                            ),
                                                                                                                                            {
                                                                                                                                              class: `size-3`
                                                                                                                                            }
                                                                                                                                          )
                                                                                                                                        ]
                                                                                                                                      ),
                                                                                                                                    _: 1
                                                                                                                                  },
                                                                                                                                  8,
                                                                                                                                  [
                                                                                                                                    `aria-label`,
                                                                                                                                    `onClick`
                                                                                                                                  ]
                                                                                                                                )
                                                                                                                              ]
                                                                                                                            ),
                                                                                                                          _: 2
                                                                                                                        },
                                                                                                                        1024
                                                                                                                      ),
                                                                                                                      b(
                                                                                                                        N,
                                                                                                                        {
                                                                                                                          side: `top`,
                                                                                                                          class: `z-250`
                                                                                                                        },
                                                                                                                        {
                                                                                                                          default:
                                                                                                                            R(
                                                                                                                              () => [
                                                                                                                                E(
                                                                                                                                  S(
                                                                                                                                    V(
                                                                                                                                      o
                                                                                                                                    )(
                                                                                                                                      `common.edit`
                                                                                                                                    )
                                                                                                                                  ),
                                                                                                                                  1
                                                                                                                                )
                                                                                                                              ]
                                                                                                                            ),
                                                                                                                          _: 1
                                                                                                                        }
                                                                                                                      )
                                                                                                                    ]
                                                                                                                  ),
                                                                                                                _: 2
                                                                                                              },
                                                                                                              1024
                                                                                                            )
                                                                                                          ]
                                                                                                        ),
                                                                                                      _: 2
                                                                                                    },
                                                                                                    1024
                                                                                                  ),
                                                                                                  b(
                                                                                                    U,
                                                                                                    {
                                                                                                      'delay-duration': 300
                                                                                                    },
                                                                                                    {
                                                                                                      default:
                                                                                                        R(
                                                                                                          () => [
                                                                                                            b(
                                                                                                              L,
                                                                                                              null,
                                                                                                              {
                                                                                                                default:
                                                                                                                  R(
                                                                                                                    () => [
                                                                                                                      b(
                                                                                                                        A,
                                                                                                                        {
                                                                                                                          'as-child': ``
                                                                                                                        },
                                                                                                                        {
                                                                                                                          default:
                                                                                                                            R(
                                                                                                                              () => [
                                                                                                                                b(
                                                                                                                                  T,
                                                                                                                                  {
                                                                                                                                    variant: `ghost`,
                                                                                                                                    size: `icon`,
                                                                                                                                    class: `size-6 shrink-0 text-destructive hover:text-destructive`,
                                                                                                                                    'aria-label':
                                                                                                                                      V(
                                                                                                                                        o
                                                                                                                                      )(
                                                                                                                                        `common.delete`
                                                                                                                                      ),
                                                                                                                                    onClick:
                                                                                                                                      (
                                                                                                                                        t
                                                                                                                                      ) =>
                                                                                                                                        qe(
                                                                                                                                          e
                                                                                                                                        )
                                                                                                                                  },
                                                                                                                                  {
                                                                                                                                    default:
                                                                                                                                      R(
                                                                                                                                        () => [
                                                                                                                                          b(
                                                                                                                                            V(
                                                                                                                                              be
                                                                                                                                            ),
                                                                                                                                            {
                                                                                                                                              class: `size-3`
                                                                                                                                            }
                                                                                                                                          )
                                                                                                                                        ]
                                                                                                                                      ),
                                                                                                                                    _: 1
                                                                                                                                  },
                                                                                                                                  8,
                                                                                                                                  [
                                                                                                                                    `aria-label`,
                                                                                                                                    `onClick`
                                                                                                                                  ]
                                                                                                                                )
                                                                                                                              ]
                                                                                                                            ),
                                                                                                                          _: 2
                                                                                                                        },
                                                                                                                        1024
                                                                                                                      ),
                                                                                                                      b(
                                                                                                                        N,
                                                                                                                        {
                                                                                                                          side: `top`,
                                                                                                                          class: `z-250`
                                                                                                                        },
                                                                                                                        {
                                                                                                                          default:
                                                                                                                            R(
                                                                                                                              () => [
                                                                                                                                E(
                                                                                                                                  S(
                                                                                                                                    V(
                                                                                                                                      o
                                                                                                                                    )(
                                                                                                                                      `common.delete`
                                                                                                                                    )
                                                                                                                                  ),
                                                                                                                                  1
                                                                                                                                )
                                                                                                                              ]
                                                                                                                            ),
                                                                                                                          _: 1
                                                                                                                        }
                                                                                                                      )
                                                                                                                    ]
                                                                                                                  ),
                                                                                                                _: 2
                                                                                                              },
                                                                                                              1024
                                                                                                            )
                                                                                                          ]
                                                                                                        ),
                                                                                                      _: 2
                                                                                                    },
                                                                                                    1024
                                                                                                  )
                                                                                                ]
                                                                                              )
                                                                                            )
                                                                                          ),
                                                                                          128
                                                                                        ))
                                                                                      ]
                                                                                    ))
                                                                              ]
                                                                            ))
                                                                          : j(
                                                                              ``,
                                                                              !0
                                                                            )
                                                                      ]
                                                                    ))
                                                                  : j(``, !0)
                                                              ]),
                                                              _: 2
                                                            },
                                                            1024
                                                          )
                                                        ],
                                                        2
                                                      )
                                                    )
                                                  ),
                                                  128
                                                ))
                                              ]),
                                              _: 1
                                            }
                                          ),
                                          b(
                                            K,
                                            {
                                              value: `custom`,
                                              class: `mt-4 space-y-4`
                                            },
                                            {
                                              default: R(() => [
                                                z(
                                                  `input`,
                                                  {
                                                    ref_key: `importFileRef`,
                                                    ref: F,
                                                    type: `file`,
                                                    accept: `.json`,
                                                    class: `hidden`,
                                                    onChange: ie
                                                  },
                                                  null,
                                                  544
                                                ),
                                                z(`div`, Bn, [
                                                  z(`div`, Vn, [
                                                    b(V(J), {
                                                      class: `size-3.5 text-muted-foreground`
                                                    }),
                                                    z(
                                                      `h4`,
                                                      Hn,
                                                      S(
                                                        V(o)(`component.custom`)
                                                      ),
                                                      1
                                                    ),
                                                    z(
                                                      `span`,
                                                      Un,
                                                      S(
                                                        V(o)(
                                                          `component.propCount`,
                                                          {
                                                            count:
                                                              V(l)
                                                                .userComponents
                                                                .length
                                                          }
                                                        )
                                                      ),
                                                      1
                                                    )
                                                  ]),
                                                  z(`div`, Wn, [
                                                    b(
                                                      T,
                                                      {
                                                        variant: `outline`,
                                                        size: `sm`,
                                                        class: `h-6 px-2 text-xs gap-1`,
                                                        disabled:
                                                          V(l).userComponents
                                                            .length === 0,
                                                        onClick: P
                                                      },
                                                      {
                                                        default: R(() => [
                                                          b(V(_e), {
                                                            class: `size-3`
                                                          }),
                                                          E(
                                                            ` ` +
                                                              S(
                                                                V(o)(
                                                                  `common.export`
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
                                                    b(
                                                      T,
                                                      {
                                                        variant: `outline`,
                                                        size: `sm`,
                                                        class: `h-6 px-2 text-xs gap-1`,
                                                        onClick: re
                                                      },
                                                      {
                                                        default: R(() => [
                                                          b(V(xe), {
                                                            class: `size-3`
                                                          }),
                                                          E(
                                                            ` ` +
                                                              S(
                                                                V(o)(
                                                                  `common.import`
                                                                )
                                                              ),
                                                            1
                                                          )
                                                        ]),
                                                        _: 1
                                                      }
                                                    ),
                                                    b(
                                                      T,
                                                      {
                                                        variant: `outline`,
                                                        size: `sm`,
                                                        class: `h-6 px-2 text-xs`,
                                                        onClick: y
                                                      },
                                                      {
                                                        default: R(() => [
                                                          b(V(ye), {
                                                            class: `mr-1 size-3`
                                                          }),
                                                          E(
                                                            ` ` +
                                                              S(
                                                                V(o)(
                                                                  `common.create`
                                                                )
                                                              ),
                                                            1
                                                          )
                                                        ]),
                                                        _: 1
                                                      }
                                                    )
                                                  ])
                                                ]),
                                                V(l).userComponents.length === 0
                                                  ? (k(),
                                                    B(`div`, Gn, [
                                                      z(
                                                        `p`,
                                                        Kn,
                                                        S(
                                                          V(o)(
                                                            `component.noCustom`
                                                          )
                                                        ),
                                                        1
                                                      )
                                                    ]))
                                                  : (k(),
                                                    B(`div`, qn, [
                                                      (k(!0),
                                                      B(
                                                        I,
                                                        null,
                                                        O(
                                                          V(l).userComponents,
                                                          (e) => (
                                                            k(),
                                                            B(
                                                              `div`,
                                                              {
                                                                key: e.id,
                                                                class: x([
                                                                  `border rounded-xl overflow-hidden transition-all`,
                                                                  V(G) === e.id
                                                                    ? `border-primary/30 bg-primary/2`
                                                                    : `hover:border-border/80 bg-card`
                                                                ])
                                                              },
                                                              [
                                                                z(
                                                                  `div`,
                                                                  {
                                                                    class: `flex items-start sm:items-center gap-3 p-3 sm:p-4 cursor-pointer select-none`,
                                                                    onClick: (
                                                                      t
                                                                    ) => X(e.id)
                                                                  },
                                                                  [
                                                                    z(
                                                                      `div`,
                                                                      Yn,
                                                                      [
                                                                        b(
                                                                          V(J),
                                                                          {
                                                                            class: `size-4 text-primary`
                                                                          }
                                                                        )
                                                                      ]
                                                                    ),
                                                                    z(
                                                                      `div`,
                                                                      Xn,
                                                                      [
                                                                        z(
                                                                          `div`,
                                                                          Zn,
                                                                          [
                                                                            z(
                                                                              `code`,
                                                                              Qn,
                                                                              S(
                                                                                e.name
                                                                              ),
                                                                              1
                                                                            ),
                                                                            z(
                                                                              `span`,
                                                                              $n,
                                                                              S(
                                                                                V(
                                                                                  o
                                                                                )(
                                                                                  `component.propCount`,
                                                                                  {
                                                                                    count:
                                                                                      e
                                                                                        .props
                                                                                        .length
                                                                                  }
                                                                                )
                                                                              ),
                                                                              1
                                                                            )
                                                                          ]
                                                                        ),
                                                                        e.description
                                                                          ? (k(),
                                                                            B(
                                                                              `p`,
                                                                              er,
                                                                              S(
                                                                                e.description
                                                                              ),
                                                                              1
                                                                            ))
                                                                          : j(
                                                                              ``,
                                                                              !0
                                                                            )
                                                                      ]
                                                                    ),
                                                                    z(
                                                                      `div`,
                                                                      {
                                                                        class: `flex items-center gap-1 shrink-0`,
                                                                        onClick:
                                                                          (s[1] ||=
                                                                            M(() => {}, [
                                                                              `stop`
                                                                            ]))
                                                                      },
                                                                      [
                                                                        b(
                                                                          T,
                                                                          {
                                                                            variant: `default`,
                                                                            size: `sm`,
                                                                            class: `h-7 px-2.5 text-xs gap-1`,
                                                                            onClick:
                                                                              (
                                                                                t
                                                                              ) =>
                                                                                Z(
                                                                                  e
                                                                                )
                                                                          },
                                                                          {
                                                                            default:
                                                                              R(
                                                                                () => [
                                                                                  b(
                                                                                    V(
                                                                                      Re
                                                                                    ),
                                                                                    {
                                                                                      class: `size-3`
                                                                                    }
                                                                                  ),
                                                                                  E(
                                                                                    ` ` +
                                                                                      S(
                                                                                        V(
                                                                                          o
                                                                                        )(
                                                                                          `common.insert`
                                                                                        )
                                                                                      ),
                                                                                    1
                                                                                  )
                                                                                ]
                                                                              ),
                                                                            _: 1
                                                                          },
                                                                          8,
                                                                          [
                                                                            `onClick`
                                                                          ]
                                                                        ),
                                                                        b(
                                                                          T,
                                                                          {
                                                                            variant: `ghost`,
                                                                            size: `icon`,
                                                                            class: `size-7 text-muted-foreground`,
                                                                            'aria-label':
                                                                              V(
                                                                                G
                                                                              ) ===
                                                                              e.id
                                                                                ? V(
                                                                                    o
                                                                                  )(
                                                                                    `common.collapse`
                                                                                  )
                                                                                : V(
                                                                                    o
                                                                                  )(
                                                                                    `common.expand`
                                                                                  ),
                                                                            'aria-expanded':
                                                                              V(
                                                                                G
                                                                              ) ===
                                                                              e.id,
                                                                            onClick:
                                                                              (
                                                                                t
                                                                              ) =>
                                                                                X(
                                                                                  e.id
                                                                                )
                                                                          },
                                                                          {
                                                                            default:
                                                                              R(
                                                                                () => [
                                                                                  b(
                                                                                    V(
                                                                                      he
                                                                                    ),
                                                                                    {
                                                                                      class:
                                                                                        x(
                                                                                          [
                                                                                            `size-3.5 transition-transform duration-200`,
                                                                                            {
                                                                                              'rotate-180':
                                                                                                V(
                                                                                                  G
                                                                                                ) ===
                                                                                                e.id
                                                                                            }
                                                                                          ]
                                                                                        )
                                                                                    },
                                                                                    null,
                                                                                    8,
                                                                                    [
                                                                                      `class`
                                                                                    ]
                                                                                  )
                                                                                ]
                                                                              ),
                                                                            _: 2
                                                                          },
                                                                          1032,
                                                                          [
                                                                            `aria-label`,
                                                                            `aria-expanded`,
                                                                            `onClick`
                                                                          ]
                                                                        )
                                                                      ]
                                                                    )
                                                                  ],
                                                                  8,
                                                                  Jn
                                                                ),
                                                                b(
                                                                  ne,
                                                                  {
                                                                    'enter-active-class': `transition-all duration-200 ease-out`,
                                                                    'enter-from-class': `opacity-0 -translate-y-1`,
                                                                    'enter-to-class': `opacity-100 translate-y-0`,
                                                                    'leave-active-class': `transition-all duration-150 ease-in`,
                                                                    'leave-from-class': `opacity-100 translate-y-0`,
                                                                    'leave-to-class': `opacity-0 -translate-y-1`
                                                                  },
                                                                  {
                                                                    default: R(
                                                                      () => [
                                                                        V(G) ===
                                                                        e.id
                                                                          ? (k(),
                                                                            B(
                                                                              `div`,
                                                                              tr,
                                                                              [
                                                                                e
                                                                                  .props
                                                                                  .length >
                                                                                0
                                                                                  ? (k(),
                                                                                    B(
                                                                                      `div`,
                                                                                      nr,
                                                                                      [
                                                                                        z(
                                                                                          `p`,
                                                                                          rr,
                                                                                          S(
                                                                                            V(
                                                                                              o
                                                                                            )(
                                                                                              `component.propDocs`
                                                                                            )
                                                                                          ),
                                                                                          1
                                                                                        ),
                                                                                        z(
                                                                                          `div`,
                                                                                          ir,
                                                                                          [
                                                                                            z(
                                                                                              `table`,
                                                                                              ar,
                                                                                              [
                                                                                                z(
                                                                                                  `thead`,
                                                                                                  or,
                                                                                                  [
                                                                                                    z(
                                                                                                      `tr`,
                                                                                                      null,
                                                                                                      [
                                                                                                        z(
                                                                                                          `th`,
                                                                                                          sr,
                                                                                                          S(
                                                                                                            V(
                                                                                                              o
                                                                                                            )(
                                                                                                              `component.propNameCol`
                                                                                                            )
                                                                                                          ),
                                                                                                          1
                                                                                                        ),
                                                                                                        z(
                                                                                                          `th`,
                                                                                                          cr,
                                                                                                          S(
                                                                                                            V(
                                                                                                              o
                                                                                                            )(
                                                                                                              `component.typeCol`
                                                                                                            )
                                                                                                          ),
                                                                                                          1
                                                                                                        ),
                                                                                                        z(
                                                                                                          `th`,
                                                                                                          lr,
                                                                                                          S(
                                                                                                            V(
                                                                                                              o
                                                                                                            )(
                                                                                                              `component.statusCol`
                                                                                                            )
                                                                                                          ),
                                                                                                          1
                                                                                                        ),
                                                                                                        z(
                                                                                                          `th`,
                                                                                                          ur,
                                                                                                          S(
                                                                                                            V(
                                                                                                              o
                                                                                                            )(
                                                                                                              `component.descCol`
                                                                                                            )
                                                                                                          ),
                                                                                                          1
                                                                                                        ),
                                                                                                        z(
                                                                                                          `th`,
                                                                                                          dr,
                                                                                                          S(
                                                                                                            V(
                                                                                                              o
                                                                                                            )(
                                                                                                              `component.defaultCol`
                                                                                                            )
                                                                                                          ),
                                                                                                          1
                                                                                                        )
                                                                                                      ]
                                                                                                    )
                                                                                                  ]
                                                                                                ),
                                                                                                z(
                                                                                                  `tbody`,
                                                                                                  null,
                                                                                                  [
                                                                                                    (k(
                                                                                                      !0
                                                                                                    ),
                                                                                                    B(
                                                                                                      I,
                                                                                                      null,
                                                                                                      O(
                                                                                                        e.props,
                                                                                                        (
                                                                                                          e
                                                                                                        ) => (
                                                                                                          k(),
                                                                                                          B(
                                                                                                            `tr`,
                                                                                                            {
                                                                                                              key: e.name,
                                                                                                              class: `border-t border-border/50`
                                                                                                            },
                                                                                                            [
                                                                                                              z(
                                                                                                                `td`,
                                                                                                                fr,
                                                                                                                [
                                                                                                                  z(
                                                                                                                    `code`,
                                                                                                                    pr,
                                                                                                                    S(
                                                                                                                      e.name
                                                                                                                    ),
                                                                                                                    1
                                                                                                                  )
                                                                                                                ]
                                                                                                              ),
                                                                                                              z(
                                                                                                                `td`,
                                                                                                                mr,
                                                                                                                [
                                                                                                                  z(
                                                                                                                    `code`,
                                                                                                                    hr,
                                                                                                                    S(
                                                                                                                      e.type ||
                                                                                                                        `string`
                                                                                                                    ),
                                                                                                                    1
                                                                                                                  )
                                                                                                                ]
                                                                                                              ),
                                                                                                              z(
                                                                                                                `td`,
                                                                                                                gr,
                                                                                                                [
                                                                                                                  z(
                                                                                                                    `span`,
                                                                                                                    {
                                                                                                                      class:
                                                                                                                        x(
                                                                                                                          [
                                                                                                                            `inline-flex items-center px-1.5 py-0.5 rounded border text-[10px] font-medium`,
                                                                                                                            Q(
                                                                                                                              e
                                                                                                                            )
                                                                                                                              .class
                                                                                                                          ]
                                                                                                                        )
                                                                                                                    },
                                                                                                                    S(
                                                                                                                      Q(
                                                                                                                        e
                                                                                                                      )
                                                                                                                        .label
                                                                                                                    ),
                                                                                                                    3
                                                                                                                  )
                                                                                                                ]
                                                                                                              ),
                                                                                                              z(
                                                                                                                `td`,
                                                                                                                _r,
                                                                                                                S(
                                                                                                                  e.description ||
                                                                                                                    `—`
                                                                                                                ),
                                                                                                                1
                                                                                                              ),
                                                                                                              z(
                                                                                                                `td`,
                                                                                                                vr,
                                                                                                                [
                                                                                                                  e.default
                                                                                                                    ? (k(),
                                                                                                                      B(
                                                                                                                        `code`,
                                                                                                                        yr,
                                                                                                                        S(
                                                                                                                          e.default
                                                                                                                        ),
                                                                                                                        1
                                                                                                                      ))
                                                                                                                    : (k(),
                                                                                                                      B(
                                                                                                                        `span`,
                                                                                                                        br,
                                                                                                                        `—`
                                                                                                                      ))
                                                                                                                ]
                                                                                                              )
                                                                                                            ]
                                                                                                          )
                                                                                                        )
                                                                                                      ),
                                                                                                      128
                                                                                                    ))
                                                                                                  ]
                                                                                                )
                                                                                              ]
                                                                                            )
                                                                                          ]
                                                                                        ),
                                                                                        z(
                                                                                          `div`,
                                                                                          xr,
                                                                                          [
                                                                                            (k(
                                                                                              !0
                                                                                            ),
                                                                                            B(
                                                                                              I,
                                                                                              null,
                                                                                              O(
                                                                                                e.props,
                                                                                                (
                                                                                                  e
                                                                                                ) => (
                                                                                                  k(),
                                                                                                  B(
                                                                                                    `div`,
                                                                                                    {
                                                                                                      key: e.name,
                                                                                                      class: `rounded-lg border bg-card p-3 space-y-1`
                                                                                                    },
                                                                                                    [
                                                                                                      z(
                                                                                                        `div`,
                                                                                                        Sr,
                                                                                                        [
                                                                                                          z(
                                                                                                            `code`,
                                                                                                            Cr,
                                                                                                            S(
                                                                                                              e.name
                                                                                                            ),
                                                                                                            1
                                                                                                          ),
                                                                                                          z(
                                                                                                            `code`,
                                                                                                            wr,
                                                                                                            S(
                                                                                                              e.type ||
                                                                                                                `string`
                                                                                                            ),
                                                                                                            1
                                                                                                          ),
                                                                                                          z(
                                                                                                            `span`,
                                                                                                            {
                                                                                                              class:
                                                                                                                x(
                                                                                                                  [
                                                                                                                    `inline-flex items-center px-1.5 py-0.5 rounded border text-[10px] font-medium`,
                                                                                                                    Q(
                                                                                                                      e
                                                                                                                    )
                                                                                                                      .class
                                                                                                                  ]
                                                                                                                )
                                                                                                            },
                                                                                                            S(
                                                                                                              Q(
                                                                                                                e
                                                                                                              )
                                                                                                                .label
                                                                                                            ),
                                                                                                            3
                                                                                                          )
                                                                                                        ]
                                                                                                      ),
                                                                                                      e.description
                                                                                                        ? (k(),
                                                                                                          B(
                                                                                                            `p`,
                                                                                                            Tr,
                                                                                                            S(
                                                                                                              e.description
                                                                                                            ),
                                                                                                            1
                                                                                                          ))
                                                                                                        : j(
                                                                                                            ``,
                                                                                                            !0
                                                                                                          ),
                                                                                                      e.default
                                                                                                        ? (k(),
                                                                                                          B(
                                                                                                            `div`,
                                                                                                            Er,
                                                                                                            [
                                                                                                              z(
                                                                                                                `span`,
                                                                                                                null,
                                                                                                                S(
                                                                                                                  V(
                                                                                                                    o
                                                                                                                  )(
                                                                                                                    `component.defaultPrefix`
                                                                                                                  )
                                                                                                                ),
                                                                                                                1
                                                                                                              ),
                                                                                                              z(
                                                                                                                `code`,
                                                                                                                Dr,
                                                                                                                S(
                                                                                                                  e.default
                                                                                                                ),
                                                                                                                1
                                                                                                              )
                                                                                                            ]
                                                                                                          ))
                                                                                                        : j(
                                                                                                            ``,
                                                                                                            !0
                                                                                                          )
                                                                                                    ]
                                                                                                  )
                                                                                                )
                                                                                              ),
                                                                                              128
                                                                                            ))
                                                                                          ]
                                                                                        )
                                                                                      ]
                                                                                    ))
                                                                                  : j(
                                                                                      ``,
                                                                                      !0
                                                                                    ),
                                                                                b(
                                                                                  ot,
                                                                                  {
                                                                                    def: e,
                                                                                    'onUpdate:values':
                                                                                      (
                                                                                        t
                                                                                      ) =>
                                                                                        we(
                                                                                          e.id,
                                                                                          t
                                                                                        )
                                                                                  },
                                                                                  null,
                                                                                  8,
                                                                                  [
                                                                                    `def`,
                                                                                    `onUpdate:values`
                                                                                  ]
                                                                                ),
                                                                                z(
                                                                                  `div`,
                                                                                  Or,
                                                                                  [
                                                                                    b(
                                                                                      T,
                                                                                      {
                                                                                        variant: `default`,
                                                                                        size: `sm`,
                                                                                        class: `h-7 px-2.5 text-xs gap-1`,
                                                                                        onClick:
                                                                                          (
                                                                                            t
                                                                                          ) =>
                                                                                            Z(
                                                                                              e
                                                                                            )
                                                                                      },
                                                                                      {
                                                                                        default:
                                                                                          R(
                                                                                            () => [
                                                                                              b(
                                                                                                V(
                                                                                                  Re
                                                                                                ),
                                                                                                {
                                                                                                  class: `size-3`
                                                                                                }
                                                                                              ),
                                                                                              E(
                                                                                                ` ` +
                                                                                                  S(
                                                                                                    V(
                                                                                                      o
                                                                                                    )(
                                                                                                      `component.insertWithValues`
                                                                                                    )
                                                                                                  ),
                                                                                                1
                                                                                              )
                                                                                            ]
                                                                                          ),
                                                                                        _: 1
                                                                                      },
                                                                                      8,
                                                                                      [
                                                                                        `onClick`
                                                                                      ]
                                                                                    ),
                                                                                    b(
                                                                                      T,
                                                                                      {
                                                                                        variant: `outline`,
                                                                                        size: `sm`,
                                                                                        class: `h-7 px-2.5 text-xs gap-1`,
                                                                                        onClick:
                                                                                          (
                                                                                            t
                                                                                          ) =>
                                                                                            ee(
                                                                                              e
                                                                                            )
                                                                                      },
                                                                                      {
                                                                                        default:
                                                                                          R(
                                                                                            () => [
                                                                                              b(
                                                                                                V(
                                                                                                  ve
                                                                                                ),
                                                                                                {
                                                                                                  class: `size-3`
                                                                                                }
                                                                                              ),
                                                                                              E(
                                                                                                ` ` +
                                                                                                  S(
                                                                                                    V(
                                                                                                      o
                                                                                                    )(
                                                                                                      `common.edit`
                                                                                                    )
                                                                                                  ),
                                                                                                1
                                                                                              )
                                                                                            ]
                                                                                          ),
                                                                                        _: 1
                                                                                      },
                                                                                      8,
                                                                                      [
                                                                                        `onClick`
                                                                                      ]
                                                                                    ),
                                                                                    b(
                                                                                      T,
                                                                                      {
                                                                                        variant: `outline`,
                                                                                        size: `sm`,
                                                                                        class: `h-7 px-2.5 text-xs gap-1 text-red-500 hover:text-red-600 hover:border-red-300`,
                                                                                        onClick:
                                                                                          (
                                                                                            t
                                                                                          ) =>
                                                                                            Ne(
                                                                                              e
                                                                                            )
                                                                                      },
                                                                                      {
                                                                                        default:
                                                                                          R(
                                                                                            () => [
                                                                                              b(
                                                                                                V(
                                                                                                  be
                                                                                                ),
                                                                                                {
                                                                                                  class: `size-3`
                                                                                                }
                                                                                              ),
                                                                                              E(
                                                                                                ` ` +
                                                                                                  S(
                                                                                                    V(
                                                                                                      o
                                                                                                    )(
                                                                                                      `common.delete`
                                                                                                    )
                                                                                                  ),
                                                                                                1
                                                                                              )
                                                                                            ]
                                                                                          ),
                                                                                        _: 1
                                                                                      },
                                                                                      8,
                                                                                      [
                                                                                        `onClick`
                                                                                      ]
                                                                                    )
                                                                                  ]
                                                                                )
                                                                              ]
                                                                            ))
                                                                          : j(
                                                                              ``,
                                                                              !0
                                                                            )
                                                                      ]
                                                                    ),
                                                                    _: 2
                                                                  },
                                                                  1024
                                                                )
                                                              ],
                                                              2
                                                            )
                                                          )
                                                        ),
                                                        128
                                                      ))
                                                    ]))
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
                ),
                b(
                  Te,
                  {
                    open: V($),
                    'onUpdate:open': (s[3] ||= (e) =>
                      te($) ? ($.value = e) : null),
                    'account-id': V(Be)
                  },
                  null,
                  8,
                  [`open`, `account-id`]
                )
              ],
              64
            )
          );
        }
      );
    }
  });
export { kr as default };
