import { i as e, n as t, r as n, t as r } from './md-TabsTrigger-Crheo28K.js';
import { n as i } from './md-button-DxHP6y8J.js';
import { t as ee } from './md-Checkbox-BgeyG8Dq.js';
import {
  C as a,
  Ct as te,
  Et as o,
  Q as ne,
  S as s,
  T as c,
  U as l,
  V as u,
  _ as d,
  b as re,
  ct as f,
  d as p,
  p as m,
  pt as h,
  tt as g,
  u as _,
  v,
  x as y,
  xt as b,
  y as x
} from './md-vendor_vue-CF0U36Rj.js';
import { t as ie } from './md-check--todnei8.js';
import { t as ae } from './md-copy-Ds2f9QNG.js';
import { t as S } from './md-createLucideIcon-jRURjY92.js';
import { t as C } from './md-cloud-upload-D9MRkaX7.js';
import { _ as w, g as T, h as E, q as oe, t as se } from './md-ui-DJckfwlJ.js';
import { t as D } from './md-PanelDialog-DdabyhP1.js';
import { t as ce } from './md-clipboard-BL7NGecx.js';
import { n as le } from './md-post-ws792sXI.js';
import { n as ue } from './md-vue-i18n--AMuV9Ei.js';
import { n as O } from './md-lib-D7BV6VKb.js';
var k = S({
    name: `expand`,
    size: 24,
    node: [
      [`path`, { d: `m15 15 6 6`, key: `1s409w` }],
      [`path`, { d: `m15 9 6-6`, key: `ko1vev` }],
      [`path`, { d: `M21 16v5h-5`, key: `1ck2sf` }],
      [`path`, { d: `M21 8V3h-5`, key: `1qoq8a` }],
      [`path`, { d: `M3 16v5h5`, key: `1t08am` }],
      [`path`, { d: `m3 21 6-6`, key: `wwnumi` }],
      [`path`, { d: `M3 8V3h5`, key: `1ln10m` }],
      [`path`, { d: `M9 9 3 3`, key: `v551iv` }]
    ]
  }),
  de = { class: `px-4 py-4 sm:px-6` },
  fe = { class: `grid gap-4 lg:grid-cols-2` },
  pe = {
    class: `flex min-h-[12rem] flex-col overflow-hidden rounded-lg border border-border lg:min-h-[24rem] lg:max-h-[24rem]`
  },
  me = {
    class: `shrink-0 border-b border-border bg-muted/50 p-2 text-sm font-medium text-muted-foreground`
  },
  he = {
    key: 0,
    class: `min-h-0 flex-1 space-y-2 overflow-auto px-3 py-2 text-left`
  },
  ge = [`for`],
  _e = { key: 1, class: `flex flex-1 items-center justify-center p-4` },
  ve = { class: `text-sm text-muted-foreground` },
  ye = {
    class: `flex min-h-[12rem] flex-col overflow-hidden rounded-lg border border-border lg:min-h-[24rem] lg:max-h-[24rem]`
  },
  be = {
    class: `relative shrink-0 border-b border-border bg-muted/50 p-2 text-sm font-medium text-muted-foreground`
  },
  xe = [`aria-label`, `title`],
  Se = { class: `min-h-0 flex-1 overflow-auto p-2` },
  Ce = { class: `text-left text-xs text-muted-foreground sm:text-sm` },
  A = { class: `flex justify-end` },
  we = { class: `grid gap-4 lg:grid-cols-2` },
  Te = {
    class: `flex min-h-[12rem] flex-col overflow-hidden rounded-lg border border-border lg:min-h-[24rem] lg:max-h-[24rem]`
  },
  Ee = {
    class: `relative shrink-0 border-b border-border bg-muted/50 p-2 text-sm font-medium text-muted-foreground`
  },
  De = [`aria-label`, `title`],
  Oe = { class: `min-h-0 flex-1 p-2` },
  ke = [`onKeydown`],
  Ae = { class: `text-sm text-muted-foreground` },
  je = { class: `mt-1 text-xs text-muted-foreground/60` },
  Me = { key: 1, class: `h-full overflow-auto` },
  Ne = { class: `text-left text-xs text-muted-foreground sm:text-sm` },
  Pe = {
    class: `flex min-h-[12rem] flex-col overflow-hidden rounded-lg border border-border lg:min-h-[24rem] lg:max-h-[24rem]`
  },
  Fe = {
    class: `shrink-0 border-b border-border bg-muted/50 p-2 text-sm font-medium text-muted-foreground`
  },
  Ie = { class: `min-h-0 flex-1 overflow-auto` },
  Le = { key: 0, class: `space-y-2 px-3 py-2 text-left` },
  Re = [`for`],
  ze = {
    key: 1,
    class: `flex h-full min-h-[10rem] items-center justify-center p-4 text-sm text-muted-foreground`
  },
  Be = { class: `flex flex-col-reverse gap-2 sm:flex-row sm:justify-end` },
  Ve = { class: `px-4 py-4 sm:px-6` },
  He = {
    class: `relative max-h-[min(60vh,28rem)] overflow-auto rounded-lg border border-border bg-muted p-4`
  },
  Ue = {
    class: `break-all text-left text-xs text-muted-foreground sm:text-sm`
  },
  j = c({
    __name: `EditorStateDialog`,
    props: { open: { type: Boolean } },
    emits: [`update:open`],
    setup(c, { emit: S }) {
      let j = c,
        M = S,
        { t: N, te: We } = ue();
      function P(e) {
        let t = `editorState.storeLabels.${e}`;
        return We(t) ? N(t) : e;
      }
      let F = d({ get: () => j.open, set: (e) => M(`update:open`, e) }),
        I = T(),
        L = se(),
        R = le(),
        z = w(),
        B = E(),
        V = h(`import`),
        Ge = d(() => [
          { value: `import`, label: N(`editorState.importTab`) },
          { value: `export`, label: N(`editorState.exportTab`) }
        ]),
        H = h({ data: {}, selected: {} });
      ne(
        () => j.open,
        (e) => {
          e && qe();
        },
        { immediate: !0 }
      );
      function Ke() {
        return {
          isDark: L.isDark,
          isOpenRightSlider: L.isOpenRightSlider,
          isOpenPostSlider: L.isOpenPostSlider,
          showAIToolbox: L.showAIToolbox,
          theme: I.theme,
          fontFamily: I.fontFamily,
          fontSize: I.fontSize,
          primaryColor: I.primaryColor,
          codeBlockTheme: I.codeBlockTheme,
          legend: I.legend,
          isMacCodeBlock: I.isMacCodeBlock,
          isShowLineNumber: I.isShowLineNumber,
          isCiteStatus: I.isCiteStatus,
          isCountStatus: I.isCountStatus,
          isUseIndent: I.isUseIndent,
          isUseJustify: I.isUseJustify,
          currentPostId: R.currentPostId,
          currentPostIndex: R.currentPostIndex,
          posts: R.posts,
          cssContentConfig: z.cssContentConfig,
          titleList: B.titleList,
          readingTime: B.readingTime,
          isShowCssEditor: L.isShowCssEditor,
          isShowTableEditDialog: L.isShowTableEditDialog,
          isShowUploadImgDialog: L.isShowUploadImgDialog,
          aiDialogVisible: L.aiDialogVisible,
          aiImageDialogVisible: L.aiImageDialogVisible
        };
      }
      async function qe() {
        try {
          let e = Ke();
          H.value = {
            data: e,
            selected: Object.keys(e).reduce((e, t) => ((e[t] = !0), e), {})
          };
        } catch {}
      }
      let U = d(() =>
          H.value.data
            ? Object.keys(H.value.data).reduce(
                (e, t) => (H.value.selected[t] && (e[t] = H.value.data[t]), e),
                {}
              )
            : {}
        ),
        W = h({ data: {}, selected: {} }),
        G = h(null),
        K = d(() =>
          W.value.data
            ? Object.keys(W.value.data).reduce(
                (e, t) => (W.value.selected[t] && (e[t] = W.value.data[t]), e),
                {}
              )
            : {}
        );
      function Je() {
        let e = Object.keys(H.value.data).reduce(
            (e, t) => (H.value.selected[t] && (e[t] = H.value.data[t]), e),
            {}
          ),
          t = new Date(),
          n = (e) => String(e).padStart(2, `0`),
          r = `doocs-md-config-${t.getFullYear()}-${n(t.getMonth() + 1)}-${n(
            t.getDate()
          )}_${n(t.getHours())}-${n(t.getMinutes())}-${n(t.getSeconds())}.json`;
        oe(JSON.stringify(e, null, 2), r, `application/json`),
          O.success(N(`editorState.exportSuccess`)),
          (F.value = !1);
      }
      let q = h(!1),
        J = d(() =>
          V.value === `export` ? U.value : V.value === `import` ? K.value : {}
        ),
        Y = h(!1);
      async function Ye(e) {
        try {
          await ce(e),
            (Y.value = !0),
            setTimeout(() => {
              Y.value = !1;
            }, 1500);
        } catch {
          O.error(N(`editorState.copyRetry`));
        }
      }
      let X = h(null),
        Z = h(!1);
      function Q() {
        X.value?.click();
      }
      function $(e) {
        let t = new FileReader();
        (t.onload = (e) => {
          try {
            let t = e.target?.result,
              n = JSON.parse(t);
            if (typeof n != `object` || Array.isArray(n)) {
              O.error(N(`editorState.importFormatError`));
              return;
            }
            let r = Object.keys(H.value.data).concat(Object.keys(W.value.data)),
              i = Object.keys(n).reduce(
                (e, t) => (r.includes(t) && (e[t] = n[t]), e),
                {}
              );
            if (Object.keys(i).length === 0) {
              O.error(N(`editorState.importNoApplicable`));
              return;
            }
            (G.value = n),
              (W.value = {
                data: n,
                selected: Object.keys(n).reduce((e, t) => ((e[t] = !0), e), {})
              }),
              O.success(N(`editorState.importSuccess`));
          } catch {
            O.error(N(`editorState.parseFailed`));
          }
        }),
          t.readAsText(e);
      }
      function Xe(e) {
        let t = e.target;
        t.files?.length && ($(t.files[0]), (t.value = ``));
      }
      function Ze(e) {
        e.preventDefault(), (Z.value = !1);
        let t = e.dataTransfer?.files?.[0];
        t && t.name.endsWith(`.json`)
          ? $(t)
          : O.error(N(`editorState.importFormatError`));
      }
      function Qe() {
        K.value &&
          (Object.keys(W.value.selected).forEach((e) => {
            if (W.value.selected[e] && W.value.data?.[e] !== void 0) {
              let t = W.value.data[e];
              e === `isDark`
                ? (L.isDark = t)
                : e === `isOpenRightSlider`
                  ? (L.isOpenRightSlider = t)
                  : e === `isOpenPostSlider`
                    ? (L.isOpenPostSlider = t)
                    : e === `showAIToolbox`
                      ? (L.showAIToolbox = t)
                      : e === `theme`
                        ? (I.theme = t)
                        : e === `fontFamily`
                          ? (I.fontFamily = t)
                          : e === `fontSize`
                            ? (I.fontSize = t)
                            : e === `primaryColor`
                              ? (I.primaryColor = t)
                              : e === `codeBlockTheme`
                                ? (I.codeBlockTheme = t)
                                : e === `legend`
                                  ? (I.legend = t)
                                  : e === `isMacCodeBlock`
                                    ? (I.isMacCodeBlock = t)
                                    : e === `isShowLineNumber`
                                      ? (I.isShowLineNumber = t)
                                      : e === `isCiteStatus`
                                        ? (I.isCiteStatus = t)
                                        : e === `isCountStatus`
                                          ? (I.isCountStatus = t)
                                          : e === `isUseIndent`
                                            ? (I.isUseIndent = t)
                                            : e === `isUseJustify`
                                              ? (I.isUseJustify = t)
                                              : e === `currentPostId`
                                                ? (R.currentPostId = t)
                                                : e === `currentPostIndex`
                                                  ? (R.currentPostIndex = t)
                                                  : e === `posts`
                                                    ? R.replacePosts(t)
                                                    : e === `cssContentConfig`
                                                      ? (z.cssContentConfig = t)
                                                      : e === `titleList`
                                                        ? (B.titleList = t)
                                                        : e === `readingTime`
                                                          ? (B.readingTime = t)
                                                          : e ===
                                                              `isShowCssEditor`
                                                            ? (L.isShowCssEditor =
                                                                t)
                                                            : e ===
                                                                `isShowTableEditDialog`
                                                              ? (L.isShowTableEditDialog =
                                                                  t)
                                                              : e ===
                                                                  `isShowUploadImgDialog`
                                                                ? (L.isShowUploadImgDialog =
                                                                    t)
                                                                : e ===
                                                                    `aiDialogVisible`
                                                                  ? (L.aiDialogVisible =
                                                                      t)
                                                                  : e ===
                                                                      `aiImageDialogVisible` &&
                                                                    (L.aiImageDialogVisible =
                                                                      t);
            }
          }),
          O.success(N(`editorState.applySuccess`)),
          (F.value = !1));
      }
      return (ne, c) => {
        let d = r,
          h = t,
          S = ee,
          w = i,
          T = n,
          E = e;
        return (
          u(),
          y(
            m,
            null,
            [
              a(
                D,
                {
                  open: F.value,
                  'onUpdate:open': (c[5] ||= (e) => (F.value = e)),
                  title: b(N)(`editorState.title`),
                  description: b(N)(`editorState.description`),
                  icon: b(C),
                  size: `4xl`
                },
                {
                  default: g(() => [
                    v(`div`, de, [
                      a(
                        E,
                        {
                          modelValue: b(V),
                          'onUpdate:modelValue': (c[4] ||= (e) =>
                            f(V) ? (V.value = e) : null),
                          class: `w-full`
                        },
                        {
                          default: g(() => [
                            a(
                              h,
                              { class: `grid h-auto w-full grid-cols-2` },
                              {
                                default: g(() => [
                                  (u(!0),
                                  y(
                                    m,
                                    null,
                                    l(
                                      Ge.value,
                                      (e) => (
                                        u(),
                                        x(
                                          d,
                                          { key: e.value, value: e.value },
                                          {
                                            default: g(() => [
                                              s(o(e.label), 1)
                                            ]),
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
                              }
                            ),
                            a(
                              T,
                              { value: `export`, class: `mt-4 space-y-4` },
                              {
                                default: g(() => [
                                  v(`div`, fe, [
                                    v(`div`, pe, [
                                      v(
                                        `p`,
                                        me,
                                        o(b(N)(`editorState.selectExport`)),
                                        1
                                      ),
                                      b(H).data
                                        ? (u(),
                                          y(`ul`, he, [
                                            (u(!0),
                                            y(
                                              m,
                                              null,
                                              l(
                                                b(H).data,
                                                (e, t) => (
                                                  u(),
                                                  y(
                                                    `li`,
                                                    {
                                                      key: t,
                                                      class: `flex items-center space-x-2`
                                                    },
                                                    [
                                                      a(
                                                        S,
                                                        {
                                                          id: `export-${t}`,
                                                          modelValue:
                                                            b(H).selected[t],
                                                          'onUpdate:modelValue':
                                                            (e) =>
                                                              (b(H).selected[
                                                                t
                                                              ] = e)
                                                        },
                                                        null,
                                                        8,
                                                        [
                                                          `id`,
                                                          `modelValue`,
                                                          `onUpdate:modelValue`
                                                        ]
                                                      ),
                                                      v(
                                                        `label`,
                                                        {
                                                          for: `export-${t}`,
                                                          class: `text-sm text-foreground`
                                                        },
                                                        o(P(t)),
                                                        9,
                                                        ge
                                                      )
                                                    ]
                                                  )
                                                )
                                              ),
                                              128
                                            ))
                                          ]))
                                        : (u(),
                                          y(`div`, _e, [
                                            v(
                                              `p`,
                                              ve,
                                              o(b(N)(`common.loading`)),
                                              1
                                            )
                                          ]))
                                    ]),
                                    v(`div`, ye, [
                                      v(`p`, be, [
                                        v(
                                          `span`,
                                          null,
                                          o(b(N)(`editorState.jsonPreview`)),
                                          1
                                        ),
                                        v(
                                          `button`,
                                          {
                                            type: `button`,
                                            class: `absolute right-2 top-2 cursor-pointer rounded p-1 text-muted-foreground hover:bg-muted`,
                                            'aria-label': b(N)(
                                              `editorState.fullscreenPreview`
                                            ),
                                            title: b(N)(
                                              `editorState.fullscreenPreview`
                                            ),
                                            onClick: (c[0] ||= (e) =>
                                              (q.value = !0))
                                          },
                                          [a(b(k), { class: `size-4` })],
                                          8,
                                          xe
                                        )
                                      ]),
                                      v(`div`, Se, [
                                        v(
                                          `pre`,
                                          Ce,
                                          o(JSON.stringify(U.value, null, 2)),
                                          1
                                        )
                                      ])
                                    ])
                                  ]),
                                  v(`div`, A, [
                                    a(
                                      w,
                                      {
                                        class: `h-10 w-full sm:w-auto`,
                                        disabled: Object.values(
                                          b(H).selected
                                        ).every((e) => !e),
                                        onClick: Je
                                      },
                                      {
                                        default: g(() => [
                                          s(
                                            o(
                                              b(N)(`editorState.exportSelected`)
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
                                ]),
                                _: 1
                              }
                            ),
                            a(
                              T,
                              { value: `import`, class: `mt-4 space-y-4` },
                              {
                                default: g(() => [
                                  v(
                                    `input`,
                                    {
                                      ref_key: `fileInputRef`,
                                      ref: X,
                                      type: `file`,
                                      accept: `.json`,
                                      class: `hidden`,
                                      onChange: Xe
                                    },
                                    null,
                                    544
                                  ),
                                  v(`div`, we, [
                                    v(`div`, Te, [
                                      v(`p`, Ee, [
                                        v(
                                          `span`,
                                          null,
                                          o(b(N)(`editorState.importJson`)),
                                          1
                                        ),
                                        b(G)
                                          ? (u(),
                                            y(
                                              `button`,
                                              {
                                                key: 0,
                                                type: `button`,
                                                class: `absolute right-2 top-2 cursor-pointer rounded p-1 text-muted-foreground hover:bg-muted`,
                                                'aria-label': b(N)(
                                                  `editorState.fullscreenPreview`
                                                ),
                                                title: b(N)(
                                                  `editorState.fullscreenPreview`
                                                ),
                                                onClick: (c[1] ||= (e) =>
                                                  (q.value = !0))
                                              },
                                              [a(b(k), { class: `size-4` })],
                                              8,
                                              De
                                            ))
                                          : re(``, !0)
                                      ]),
                                      v(`div`, Oe, [
                                        b(G)
                                          ? (u(),
                                            y(`div`, Me, [
                                              v(
                                                `pre`,
                                                Ne,
                                                o(
                                                  JSON.stringify(
                                                    K.value,
                                                    null,
                                                    2
                                                  )
                                                ),
                                                1
                                              )
                                            ]))
                                          : (u(),
                                            y(
                                              `div`,
                                              {
                                                key: 0,
                                                role: `button`,
                                                tabindex: `0`,
                                                class: te([
                                                  `flex h-full min-h-[10rem] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed transition-colors`,
                                                  {
                                                    'border-primary bg-primary/5':
                                                      b(Z),
                                                    'border-border hover:bg-muted':
                                                      !b(Z)
                                                  }
                                                ]),
                                                onClick: Q,
                                                onKeydown: [
                                                  _(p(Q, [`prevent`]), [
                                                    `enter`
                                                  ]),
                                                  _(p(Q, [`prevent`]), [
                                                    `space`
                                                  ])
                                                ],
                                                onDragover: (c[2] ||= p(
                                                  (e) => (Z.value = !0),
                                                  [`prevent`]
                                                )),
                                                onDragleave: (c[3] ||= p(
                                                  (e) => (Z.value = !1),
                                                  [`prevent`]
                                                )),
                                                onDrop: Ze
                                              },
                                              [
                                                a(b(C), {
                                                  class: `mb-2 size-12 text-muted-foreground sm:size-16`
                                                }),
                                                v(
                                                  `span`,
                                                  Ae,
                                                  o(
                                                    b(N)(
                                                      `editorState.jsonDropHint`
                                                    )
                                                  ),
                                                  1
                                                ),
                                                v(
                                                  `span`,
                                                  je,
                                                  o(
                                                    b(N)(
                                                      `editorState.jsonFormatHint`
                                                    )
                                                  ),
                                                  1
                                                )
                                              ],
                                              42,
                                              ke
                                            ))
                                      ])
                                    ]),
                                    v(`div`, Pe, [
                                      v(
                                        `p`,
                                        Fe,
                                        o(
                                          b(N)(`editorState.selectImportItems`)
                                        ),
                                        1
                                      ),
                                      v(`div`, Ie, [
                                        b(G)
                                          ? (u(),
                                            y(`ul`, Le, [
                                              (u(!0),
                                              y(
                                                m,
                                                null,
                                                l(
                                                  b(W).data,
                                                  (e, t) => (
                                                    u(),
                                                    y(
                                                      `li`,
                                                      {
                                                        key: t,
                                                        class: `flex items-center space-x-2`
                                                      },
                                                      [
                                                        a(
                                                          S,
                                                          {
                                                            id: `import-${t}`,
                                                            modelValue:
                                                              b(W).selected[t],
                                                            'onUpdate:modelValue':
                                                              (e) =>
                                                                (b(W).selected[
                                                                  t
                                                                ] = e)
                                                          },
                                                          null,
                                                          8,
                                                          [
                                                            `id`,
                                                            `modelValue`,
                                                            `onUpdate:modelValue`
                                                          ]
                                                        ),
                                                        v(
                                                          `label`,
                                                          {
                                                            for: `import-${t}`,
                                                            class: `text-sm text-foreground`
                                                          },
                                                          o(P(t)),
                                                          9,
                                                          Re
                                                        )
                                                      ]
                                                    )
                                                  )
                                                ),
                                                128
                                              ))
                                            ]))
                                          : (u(),
                                            y(
                                              `div`,
                                              ze,
                                              o(
                                                b(N)(`editorState.importFirst`)
                                              ),
                                              1
                                            ))
                                      ])
                                    ])
                                  ]),
                                  v(`div`, Be, [
                                    a(
                                      w,
                                      {
                                        variant: `outline`,
                                        class: `h-10 w-full sm:w-auto`,
                                        onClick: Q
                                      },
                                      {
                                        default: g(() => [
                                          s(o(b(N)(`editorState.reimport`)), 1)
                                        ]),
                                        _: 1
                                      }
                                    ),
                                    a(
                                      w,
                                      {
                                        class: `h-10 w-full sm:w-auto`,
                                        disabled: Object.values(
                                          b(W).selected
                                        ).every((e) => !e),
                                        onClick: Qe
                                      },
                                      {
                                        default: g(() => [
                                          s(
                                            o(
                                              b(N)(`editorState.applySelected`)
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
                    ])
                  ]),
                  _: 1
                },
                8,
                [`open`, `title`, `description`, `icon`]
              ),
              a(
                D,
                {
                  open: b(q),
                  'onUpdate:open': (c[7] ||= (e) =>
                    f(q) ? (q.value = e) : null),
                  title: b(N)(`editorState.fullscreenPreview`),
                  description: b(N)(`editorState.fullscreenDescription`),
                  size: `4xl`
                },
                {
                  default: g(() => [
                    v(`div`, Ve, [
                      v(`div`, He, [
                        b(Y)
                          ? (u(),
                            x(
                              w,
                              {
                                key: 0,
                                variant: `ghost`,
                                size: `icon`,
                                class: `absolute right-2 top-2 size-8 cursor-default`,
                                disabled: ``,
                                'aria-label': b(N)(`common.copied`)
                              },
                              {
                                default: g(() => [
                                  a(b(ie), { class: `size-4 text-green-500` })
                                ]),
                                _: 1
                              },
                              8,
                              [`aria-label`]
                            ))
                          : (u(),
                            x(
                              w,
                              {
                                key: 1,
                                variant: `ghost`,
                                size: `icon`,
                                class: `absolute right-2 top-2 size-8 text-muted-foreground hover:text-foreground`,
                                'aria-label': b(N)(`editorState.copyJson`),
                                onClick: (c[6] ||= (e) =>
                                  Ye(JSON.stringify(J.value, null, 2)))
                              },
                              {
                                default: g(() => [
                                  a(b(ae), { class: `size-4` })
                                ]),
                                _: 1
                              },
                              8,
                              [`aria-label`]
                            )),
                        v(`pre`, Ue, o(JSON.stringify(J.value, null, 2)), 1)
                      ])
                    ])
                  ]),
                  _: 1
                },
                8,
                [`open`, `title`, `description`]
              )
            ],
            64
          )
        );
      };
    }
  });
export { j as default };
