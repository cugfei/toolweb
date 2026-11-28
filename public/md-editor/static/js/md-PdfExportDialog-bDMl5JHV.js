import {
  C as e,
  Ct as t,
  Et as n,
  S as r,
  T as i,
  U as a,
  V as o,
  _ as s,
  b as ee,
  p as c,
  pt as te,
  r as l,
  tt as u,
  v as d,
  x as f,
  xt as p,
  y as m
} from './md-vendor_vue-CF0U36Rj.js';
import { t as h } from './md-file-text-D9GJKf36.js';
import { t as g } from './md-loader-circle-BrwIPq2e.js';
import { t as _ } from './md-createLucideIcon-jRURjY92.js';
import { t as ne } from './md-PanelDialog-DdabyhP1.js';
import { n as re } from './md-button-DxHP6y8J.js';
import { t as v } from './md-Label-_OWLj_Mi.js';
import { t as y } from './md-Switch-Aej7bbMq.js';
import { c as ie, s as b, t as x } from './md-ui-DJckfwlJ.js';
import { t as S } from './md-export-DCsUlPnZ.js';
import { n as C } from './md-vue-i18n--AMuV9Ei.js';
var w = _({
    name: `printer`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2`,
          key: `143wyd`
        }
      ],
      [`path`, { d: `M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6`, key: `1itne7` }],
      [
        `rect`,
        { x: `6`, y: `14`, width: `12`, height: `8`, rx: `1`, key: `1ue0tg` }
      ]
    ]
  }),
  T = { class: `space-y-1 px-4 py-4 sm:px-6` },
  E = { class: `flex items-center justify-between gap-4 border-b py-3` },
  D = { class: `min-w-0 space-y-0.5` },
  O = { class: `text-xs text-muted-foreground` },
  k = { class: `space-y-2 border-b py-3` },
  A = {
    role: `radiogroup`,
    'aria-labelledby': `pdf-page-number-format-label`,
    class: `flex flex-wrap gap-2`
  },
  j = [`aria-checked`, `onClick`],
  M = { class: `space-y-2 border-b py-3` },
  N = {
    role: `radiogroup`,
    'aria-labelledby': `pdf-page-number-position-label`,
    class: `flex flex-wrap gap-2`
  },
  P = [`aria-checked`, `onClick`],
  F = { class: `flex items-center justify-between gap-4 border-b py-3` },
  I = { class: `min-w-0 space-y-0.5` },
  L = { class: `text-xs text-muted-foreground` },
  R = { class: `flex items-center justify-between gap-4 border-b py-3` },
  z = { class: `min-w-0 space-y-0.5` },
  ae = [`title`],
  B = { class: `space-y-2 py-3` },
  V = {
    role: `radiogroup`,
    'aria-labelledby': `pdf-margins-label`,
    class: `flex flex-wrap gap-2`
  },
  H = [`aria-checked`, `onClick`],
  U = i({
    __name: `PdfExportDialog`,
    props: { open: { type: Boolean } },
    emits: [`update:open`],
    setup(i, { emit: _ }) {
      let U = i,
        W = _,
        { t: G } = C(),
        K = x(),
        q = S(),
        { pdfExportOptions: J } = l(K),
        Y = s({ get: () => U.open, set: (e) => W(`update:open`, e) }),
        X = te(!1),
        Z = s(() => ie()),
        oe = s(() => [
          { value: `nOfM`, label: G(`pdfExport.pageNumberFormat.nOfM`) },
          { value: `n`, label: G(`pdfExport.pageNumberFormat.n`) }
        ]),
        se = s(() => [
          {
            value: `bottomLeft`,
            label: G(`pdfExport.pageNumberPosition.bottomLeft`)
          },
          {
            value: `bottomCenter`,
            label: G(`pdfExport.pageNumberPosition.bottomCenter`)
          },
          {
            value: `bottomRight`,
            label: G(`pdfExport.pageNumberPosition.bottomRight`)
          }
        ]),
        ce = s(() => [
          { value: `compact`, label: G(`pdfExport.margins.compact`) },
          { value: `default`, label: G(`pdfExport.margins.default`) },
          { value: `comfortable`, label: G(`pdfExport.margins.comfortable`) }
        ]);
      function Q(e) {
        return e
          ? `border-primary bg-primary/5 font-medium text-primary ring-1 ring-primary/20`
          : `text-muted-foreground hover:bg-muted/50`;
      }
      function le(e) {
        J.value.pageNumberFormat = e;
      }
      function $(e) {
        J.value.pageNumberPosition = e;
      }
      function ue(e) {
        J.value.margins = e;
      }
      async function de() {
        if (!X.value) {
          X.value = !0;
          try {
            let e = b(J.value);
            (J.value = e), await q.exportEditorContent2PDF(e), (Y.value = !1);
          } finally {
            X.value = !1;
          }
        }
      }
      return (i, s) => (
        o(),
        m(
          ne,
          {
            open: Y.value,
            'onUpdate:open': (s[3] ||= (e) => (Y.value = e)),
            title: p(G)(`pdfExport.title`),
            description: p(G)(`pdfExport.description`),
            icon: p(h),
            size: `md`
          },
          {
            footer: u(() => [
              e(
                p(re),
                { class: `h-10 w-full gap-2`, disabled: X.value, onClick: de },
                {
                  default: u(() => [
                    X.value
                      ? (o(), m(p(g), { key: 0, class: `size-4 animate-spin` }))
                      : (o(), m(p(w), { key: 1, class: `size-4` })),
                    r(` ` + n(p(G)(`pdfExport.export`)), 1)
                  ]),
                  _: 1
                },
                8,
                [`disabled`]
              )
            ]),
            default: u(() => [
              d(`div`, T, [
                d(`div`, E, [
                  d(`div`, D, [
                    e(
                      p(v),
                      { for: `pdf-page-numbers` },
                      {
                        default: u(() => [
                          r(n(p(G)(`pdfExport.pageNumbers.label`)), 1)
                        ]),
                        _: 1
                      }
                    ),
                    d(`p`, O, n(p(G)(`pdfExport.pageNumbers.hint`)), 1)
                  ]),
                  e(
                    p(y),
                    {
                      id: `pdf-page-numbers`,
                      class: `shrink-0`,
                      'model-value': p(J).showPageNumbers,
                      'onUpdate:modelValue': (s[0] ||= (e) =>
                        (p(J).showPageNumbers = e))
                    },
                    null,
                    8,
                    [`model-value`]
                  )
                ]),
                p(J).showPageNumbers
                  ? (o(),
                    f(
                      c,
                      { key: 0 },
                      [
                        d(`div`, k, [
                          e(
                            p(v),
                            {
                              id: `pdf-page-number-format-label`,
                              class: `text-sm`
                            },
                            {
                              default: u(() => [
                                r(
                                  n(p(G)(`pdfExport.pageNumberFormat.label`)),
                                  1
                                )
                              ]),
                              _: 1
                            }
                          ),
                          d(`div`, A, [
                            (o(!0),
                            f(
                              c,
                              null,
                              a(
                                oe.value,
                                (e) => (
                                  o(),
                                  f(
                                    `button`,
                                    {
                                      key: e.value,
                                      type: `button`,
                                      role: `radio`,
                                      'aria-checked':
                                        p(J).pageNumberFormat === e.value,
                                      class: t([
                                        `rounded-md border px-3 py-1.5 text-sm transition-colors`,
                                        Q(p(J).pageNumberFormat === e.value)
                                      ]),
                                      onClick: (t) => le(e.value)
                                    },
                                    n(e.label),
                                    11,
                                    j
                                  )
                                )
                              ),
                              128
                            ))
                          ])
                        ]),
                        d(`div`, M, [
                          e(
                            p(v),
                            {
                              id: `pdf-page-number-position-label`,
                              class: `text-sm`
                            },
                            {
                              default: u(() => [
                                r(
                                  n(p(G)(`pdfExport.pageNumberPosition.label`)),
                                  1
                                )
                              ]),
                              _: 1
                            }
                          ),
                          d(`div`, N, [
                            (o(!0),
                            f(
                              c,
                              null,
                              a(
                                se.value,
                                (e) => (
                                  o(),
                                  f(
                                    `button`,
                                    {
                                      key: e.value,
                                      type: `button`,
                                      role: `radio`,
                                      'aria-checked':
                                        p(J).pageNumberPosition === e.value,
                                      class: t([
                                        `rounded-md border px-3 py-1.5 text-sm transition-colors`,
                                        Q(p(J).pageNumberPosition === e.value)
                                      ]),
                                      onClick: (t) => $(e.value)
                                    },
                                    n(e.label),
                                    11,
                                    P
                                  )
                                )
                              ),
                              128
                            ))
                          ])
                        ])
                      ],
                      64
                    ))
                  : ee(``, !0),
                d(`div`, F, [
                  d(`div`, I, [
                    e(
                      p(v),
                      { for: `pdf-title-header` },
                      {
                        default: u(() => [
                          r(n(p(G)(`pdfExport.titleHeader.label`)), 1)
                        ]),
                        _: 1
                      }
                    ),
                    d(`p`, L, n(p(G)(`pdfExport.titleHeader.hint`)), 1)
                  ]),
                  e(
                    p(y),
                    {
                      id: `pdf-title-header`,
                      class: `shrink-0`,
                      'model-value': p(J).showTitleHeader,
                      'onUpdate:modelValue': (s[1] ||= (e) =>
                        (p(J).showTitleHeader = e))
                    },
                    null,
                    8,
                    [`model-value`]
                  )
                ]),
                d(`div`, R, [
                  d(`div`, z, [
                    e(
                      p(v),
                      { for: `pdf-site-footer` },
                      {
                        default: u(() => [
                          r(n(p(G)(`pdfExport.siteFooter.label`)), 1)
                        ]),
                        _: 1
                      }
                    ),
                    d(
                      `p`,
                      {
                        class: `truncate text-xs text-muted-foreground`,
                        title: Z.value
                      },
                      n(p(G)(`pdfExport.siteFooter.hint`, { url: Z.value })),
                      9,
                      ae
                    )
                  ]),
                  e(
                    p(y),
                    {
                      id: `pdf-site-footer`,
                      class: `shrink-0`,
                      'model-value': p(J).showSiteFooter,
                      'onUpdate:modelValue': (s[2] ||= (e) =>
                        (p(J).showSiteFooter = e))
                    },
                    null,
                    8,
                    [`model-value`]
                  )
                ]),
                d(`div`, B, [
                  e(
                    p(v),
                    { id: `pdf-margins-label`, class: `text-sm` },
                    {
                      default: u(() => [
                        r(n(p(G)(`pdfExport.margins.label`)), 1)
                      ]),
                      _: 1
                    }
                  ),
                  d(`div`, V, [
                    (o(!0),
                    f(
                      c,
                      null,
                      a(
                        ce.value,
                        (e) => (
                          o(),
                          f(
                            `button`,
                            {
                              key: e.value,
                              type: `button`,
                              role: `radio`,
                              'aria-checked': p(J).margins === e.value,
                              class: t([
                                `rounded-md border px-3 py-1.5 text-sm transition-colors`,
                                Q(p(J).margins === e.value)
                              ]),
                              onClick: (t) => ue(e.value)
                            },
                            n(e.label),
                            11,
                            H
                          )
                        )
                      ),
                      128
                    ))
                  ])
                ])
              ])
            ]),
            _: 1
          },
          8,
          [`open`, `title`, `description`, `icon`]
        )
      );
    }
  });
export { U as default };
