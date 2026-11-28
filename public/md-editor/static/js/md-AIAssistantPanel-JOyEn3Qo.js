import { n as e, t } from './md-AIConfig-CO3sKqiQ.js';
import {
  C as n,
  Ct as r,
  Et as i,
  F as a,
  K as o,
  Q as s,
  R as c,
  S as l,
  T as u,
  U as d,
  V as f,
  b as p,
  ct as m,
  d as h,
  p as g,
  pt as _,
  r as v,
  tt as y,
  v as b,
  x,
  xt as S,
  y as C
} from './md-vendor_vue-CF0U36Rj.js';
import { n as w } from './md-button-DxHP6y8J.js';
import {
  i as ee,
  n as te,
  r as ne,
  t as re
} from './md-DialogTitle-MBMDDdKC.js';
import { t as T } from './md-Input-DNsKHqCG.js';
import { n as E, r as ie, t as D } from './md-PopoverTrigger-BMErfxLF.js';
import { t as ae } from './md-Textarea-BUrTlWdA.js';
import { t as oe } from './md-quickCommands-DZm4lxj3.js';
import { n as se } from './md-vue-i18n--AMuV9Ei.js';
import { t as O } from './md-check--todnei8.js';
import { t as k } from './md-copy-Ds2f9QNG.js';
import { t as A } from './md-createLucideIcon-jRURjY92.js';
import { t as j } from './md-folder-open-BW05zLQu.js';
import { t as ce } from './md-image-6m3caD1u.js';
import { n as le, t as ue } from './md-refresh-ccw-3K2l3Kol.js';
import { t as de } from './md-plus-DstaRJn1.js';
import { t as fe } from './md-settings-COFWefL1.js';
import { t as pe } from './md-trash-DX1bgyRM.js';
import { f as M, h as N } from './md-storage-B8fWCEP-.js';
import { t as me } from './md-DialogDescription-BUNqkEmt.js';
import {
  n as he,
  r as ge,
  t as _e
} from './md-DropdownMenuTrigger-DnUIl_At.js';
import { t as ve } from './md-DropdownMenuItem-COjR7YHQ.js';
import {
  a as ye,
  i as be,
  r as xe
} from './md-useLocalizedAIServices-BM5yIPsU.js';
import { t as Se } from './md-clipboard-BL7NGecx.js';
import { t as Ce } from './md-aiConfig-DsQsDFrQ.js';
import { n as we } from './md-editor-9Xem2EzE.js';
import { t as Te } from './md-ui-DJckfwlJ.js';
import { n as P } from './md-lib-D7BV6VKb.js';
import { t as Ee } from './md-_plugin-vue_export-helper-BDNMzG2s.js';
var De = A({
    name: `file-plus-corner`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M11.35 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v5.35`,
          key: `17jvcc`
        }
      ],
      [`path`, { d: `M14 2v5a1 1 0 0 0 1 1h5`, key: `wfsgrz` }],
      [`path`, { d: `M14 19h6`, key: `bvotb8` }],
      [`path`, { d: `M17 16v6`, key: `18yu1i` }]
    ],
    aliases: [`file-plus-2`]
  }),
  Oe = A({
    name: `send`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z`,
          key: `1ffxy3`
        }
      ],
      [`path`, { d: `m21.854 2.147-10.94 10.939`, key: `12cjpa` }]
    ]
  }),
  F = { class: `space-y-4 flex-1 overflow-y-auto pr-1` },
  I = { class: `flex justify-end gap-2` },
  L = { class: `flex items-center justify-between gap-2` },
  R = { class: `flex min-w-0 items-center gap-2` },
  z = { class: `break-all text-sm` },
  B = {
    key: 0,
    class: `bg-muted text-muted-foreground shrink-0 rounded px-1.5 py-0.5 text-[10px] leading-none`
  },
  V = { key: 0, class: `flex shrink-0 gap-1` },
  ke = { class: `flex flex-col gap-2` },
  H = { class: `text-sm` },
  U = { class: `flex justify-end gap-2` },
  W = {
    key: 0,
    class: `text-muted-foreground whitespace-pre-wrap break-all text-xs`
  },
  G = { class: `space-y-2 mt-4 border rounded-md p-3` },
  Ae = u({
    __name: `QuickCommandManager`,
    props: { open: { type: Boolean } },
    emits: [`update:open`],
    setup(e, { emit: t }) {
      let r = e,
        a = t,
        o = _(r.open),
        c = _(null);
      s(
        () => r.open,
        (e) => (o.value = e)
      ),
        s(o, (e) => {
          a(`update:open`, e), e || (c.value = null);
        });
      let u = oe(),
        { t: m } = se(),
        h = _(``),
        v = _(``);
      function O() {
        h.value.trim() &&
          v.value.trim() &&
          (u.add(h.value.trim(), v.value.trim()),
          (h.value = ``),
          (v.value = ``));
      }
      let k = _(null),
        A = _(``),
        j = _(``);
      function ce(e) {
        e.builtin ||
          ((c.value = null),
          (k.value = e.id),
          (A.value = e.label),
          (j.value = e.template));
      }
      function le() {
        k.value = null;
      }
      function ue() {
        A.value.trim() &&
          j.value.trim() &&
          (u.update(k.value, A.value.trim(), j.value.trim()), (k.value = null));
      }
      return (e, t) => (
        f(),
        C(
          S(ee),
          { open: o.value, 'onUpdate:open': (t[6] ||= (e) => (o.value = e)) },
          {
            default: y(() => [
              n(
                S(ne),
                { class: `max-h-[90vh] w-[92vw] flex flex-col sm:max-w-lg` },
                {
                  default: y(() => [
                    n(S(te), null, {
                      default: y(() => [
                        n(S(re), null, {
                          default: y(() => [
                            l(i(S(m)(`ai.quickCommand.title`)), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    b(`div`, F, [
                      (f(!0),
                      x(
                        g,
                        null,
                        d(
                          S(u).commands,
                          (e) => (
                            f(),
                            x(
                              `div`,
                              {
                                key: e.id,
                                class: `flex flex-col gap-2 border rounded-md p-3`
                              },
                              [
                                !e.builtin && k.value === e.id
                                  ? (f(),
                                    x(
                                      g,
                                      { key: 0 },
                                      [
                                        n(
                                          S(T),
                                          {
                                            modelValue: A.value,
                                            'onUpdate:modelValue': (t[0] ||= (
                                              e
                                            ) => (A.value = e)),
                                            placeholder: S(m)(
                                              `ai.quickCommand.namePlaceholder`
                                            )
                                          },
                                          null,
                                          8,
                                          [`modelValue`, `placeholder`]
                                        ),
                                        n(
                                          S(ae),
                                          {
                                            modelValue: j.value,
                                            'onUpdate:modelValue': (t[1] ||= (
                                              e
                                            ) => (j.value = e)),
                                            rows: `2`,
                                            placeholder: S(m)(
                                              `ai.quickCommand.templatePlaceholder`
                                            )
                                          },
                                          null,
                                          8,
                                          [`modelValue`, `placeholder`]
                                        ),
                                        b(`div`, I, [
                                          n(
                                            S(w),
                                            {
                                              variant: `outline`,
                                              size: `xs`,
                                              onClick: le
                                            },
                                            {
                                              default: y(() => [
                                                l(i(S(m)(`common.cancel`)), 1)
                                              ]),
                                              _: 1
                                            }
                                          ),
                                          n(
                                            S(w),
                                            { size: `xs`, onClick: ue },
                                            {
                                              default: y(() => [
                                                l(i(S(m)(`common.save`)), 1)
                                              ]),
                                              _: 1
                                            }
                                          )
                                        ])
                                      ],
                                      64
                                    ))
                                  : (f(),
                                    x(
                                      g,
                                      { key: 1 },
                                      [
                                        b(`div`, L, [
                                          b(`div`, R, [
                                            b(`span`, z, i(e.label), 1),
                                            e.builtin
                                              ? (f(),
                                                x(
                                                  `span`,
                                                  B,
                                                  i(
                                                    S(m)(
                                                      `ai.quickCommand.builtin`
                                                    )
                                                  ),
                                                  1
                                                ))
                                              : p(``, !0)
                                          ]),
                                          e.builtin
                                            ? p(``, !0)
                                            : (f(),
                                              x(`div`, V, [
                                                n(
                                                  S(w),
                                                  {
                                                    variant: `ghost`,
                                                    size: `xs`,
                                                    onClick: (t) => ce(e)
                                                  },
                                                  {
                                                    default: y(() => [
                                                      l(
                                                        i(S(m)(`common.edit`)),
                                                        1
                                                      )
                                                    ]),
                                                    _: 1
                                                  },
                                                  8,
                                                  [`onClick`]
                                                ),
                                                n(
                                                  S(ie),
                                                  {
                                                    open: c.value === e.id,
                                                    'onUpdate:open': (t[3] ||= (
                                                      e
                                                    ) => {
                                                      e || (c.value = null);
                                                    })
                                                  },
                                                  {
                                                    default: y(() => [
                                                      n(
                                                        S(D),
                                                        { 'as-child': `` },
                                                        {
                                                          default: y(() => [
                                                            n(
                                                              S(w),
                                                              {
                                                                variant: `outline`,
                                                                size: `xs`,
                                                                onClick: (t) =>
                                                                  (c.value =
                                                                    e.id)
                                                              },
                                                              {
                                                                default: y(
                                                                  () => [
                                                                    l(
                                                                      i(
                                                                        S(m)(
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
                                                              [`onClick`]
                                                            )
                                                          ]),
                                                          _: 2
                                                        },
                                                        1024
                                                      ),
                                                      n(
                                                        S(E),
                                                        { class: `w-auto p-3` },
                                                        {
                                                          default: y(() => [
                                                            b(`div`, ke, [
                                                              b(
                                                                `p`,
                                                                H,
                                                                i(
                                                                  S(m)(
                                                                    `confirm.deleteItem`,
                                                                    {
                                                                      name: e.label
                                                                    }
                                                                  )
                                                                ),
                                                                1
                                                              ),
                                                              b(`div`, U, [
                                                                n(
                                                                  S(w),
                                                                  {
                                                                    size: `xs`,
                                                                    variant: `outline`,
                                                                    onClick:
                                                                      (t[2] ||=
                                                                        (e) =>
                                                                          (c.value =
                                                                            null))
                                                                  },
                                                                  {
                                                                    default: y(
                                                                      () => [
                                                                        l(
                                                                          i(
                                                                            S(
                                                                              m
                                                                            )(
                                                                              `common.cancel`
                                                                            )
                                                                          ),
                                                                          1
                                                                        )
                                                                      ]
                                                                    ),
                                                                    _: 1
                                                                  }
                                                                ),
                                                                n(
                                                                  S(w),
                                                                  {
                                                                    size: `xs`,
                                                                    variant: `destructive`,
                                                                    onClick: (
                                                                      t
                                                                    ) => {
                                                                      S(
                                                                        u
                                                                      ).remove(
                                                                        e.id
                                                                      ),
                                                                        (c.value =
                                                                          null);
                                                                    }
                                                                  },
                                                                  {
                                                                    default: y(
                                                                      () => [
                                                                        l(
                                                                          i(
                                                                            S(
                                                                              m
                                                                            )(
                                                                              `common.confirm`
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
                                                                )
                                                              ])
                                                            ])
                                                          ]),
                                                          _: 2
                                                        },
                                                        1024
                                                      )
                                                    ]),
                                                    _: 2
                                                  },
                                                  1032,
                                                  [`open`]
                                                )
                                              ]))
                                        ]),
                                        e.builtin
                                          ? (f(), x(`p`, W, i(e.template), 1))
                                          : p(``, !0)
                                      ],
                                      64
                                    ))
                              ]
                            )
                          )
                        ),
                        128
                      ))
                    ]),
                    b(`div`, G, [
                      n(
                        S(T),
                        {
                          modelValue: h.value,
                          'onUpdate:modelValue': (t[4] ||= (e) =>
                            (h.value = e)),
                          placeholder: S(m)(
                            `ai.quickCommand.nameExamplePlaceholder`
                          )
                        },
                        null,
                        8,
                        [`modelValue`, `placeholder`]
                      ),
                      n(
                        S(ae),
                        {
                          modelValue: v.value,
                          'onUpdate:modelValue': (t[5] ||= (e) =>
                            (v.value = e)),
                          rows: `2`,
                          placeholder: S(m)(
                            `ai.quickCommand.templateExamplePlaceholder`
                          )
                        },
                        null,
                        8,
                        [`modelValue`, `placeholder`]
                      ),
                      n(
                        S(w),
                        { class: `w-full`, onClick: O },
                        {
                          default: y(() => [l(i(S(m)(`common.add`)), 1)]),
                          _: 1
                        }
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
          [`open`]
        )
      );
    }
  }),
  je = { class: `space-x-1 flex items-center` },
  Me = { class: `flex-1 truncate` },
  Ne = { key: 0, class: `mb-3 flex flex-wrap gap-2 overflow-x-auto pb-1` },
  Pe = {
    key: 1,
    class: `text-muted-foreground flex items-center gap-2 border rounded-md border-dashed px-3 py-1 text-xs`
  },
  Fe = {
    key: 2,
    class: `custom-scroll space-y-3 chat-container mb-4 flex-1 overflow-y-auto pr-2`
  },
  Ie = { key: 0, class: `text-muted-foreground mb-1 italic` },
  Le = { class: `mt-1 flex gap-1` },
  Re = { key: 3, class: `relative mt-2` },
  ze = {
    class: `bg-background border-border flex flex-col items-baseline gap-2 border rounded-xl px-3 py-2 pr-12 shadow-inner`
  },
  Be = { class: `text-xs` },
  Ve = 1500,
  K = `ai_memory_context`,
  q = `ai_conversation_list`,
  J = Ee(
    u({
      __name: `AIAssistantPanel`,
      props: { open: { type: Boolean } },
      emits: [`update:open`],
      setup(u, { emit: T }) {
        let E = u,
          ie = T,
          D = we(),
          { editor: A } = v(D),
          { toggleAIImageDialog: Ee } = Te(),
          F = _(E.open);
        s(
          () => E.open,
          (e) => (F.value = e)
        ),
          s(F, (e) => {
            ie(`update:open`, e), e && $(!0);
          });
        let I = _(``),
          L = _([]),
          R = _(null),
          z = _(!1),
          { loading: B, abort: V, fetchSSE: ke } = ye(),
          H = _(null),
          U = _(null),
          W = _(!1),
          G = _(!1),
          J = _(null),
          Y = _([]),
          X = _([]),
          He = Ce(),
          {
            apiKey: Ue,
            endpoint: We,
            model: Ge,
            temperature: Ke,
            maxToken: qe,
            type: Je
          } = v(He),
          Ye = oe(),
          { t: Z } = se(),
          Xe = _(null);
        function Ze() {
          let e = Xe.value?.$el;
          return e instanceof HTMLTextAreaElement ? e : null;
        }
        function Qe() {
          Ze()?.focus();
        }
        function $e(e) {
          e.preventDefault(), a(Qe);
        }
        function et() {
          return D.getSelection();
        }
        function tt(e) {
          let t = et();
          (I.value = e.buildPrompt(t)),
            (R.value = null),
            a(() => {
              let e = Ze();
              e?.focus(),
                e && e.setSelectionRange(e.value.length, e.value.length);
            });
        }
        c(async () => {
          Y.value = await M.getJSON(q, []);
          let e = await M.getJSON(K, []);
          (X.value =
            e.length > 0 ? e.map((e) => ({ ...e, id: e.id || N() })) : Q()),
            await $(!0);
        });
        function Q() {
          return [
            { role: `assistant`, content: Z(`ai.chat.greeting`), id: N() }
          ];
        }
        function nt() {
          let e = X.value.find((e) => e.role === `user`);
          if (!e)
            return Z(`ai.chat.conversationTitle`, {
              date: new Date().toLocaleString()
            });
          let t = e.content.trim();
          return t.length > 20 && (t = `${t.substring(0, 20)}...`), t;
        }
        async function rt() {
          if (!(X.value.length <= 1)) {
            if (J.value) {
              let e = Y.value.find((e) => e.id === J.value);
              e && ((e.timestamp = Date.now()), await M.setJSON(q, Y.value));
            } else {
              J.value = N();
              let e = { id: J.value, name: nt(), timestamp: Date.now() };
              Y.value.unshift(e), await M.setJSON(q, Y.value);
            }
            await M.setJSON(`ai_conversation_${J.value}`, X.value);
          }
        }
        async function it() {
          await rt(),
            (J.value = null),
            (X.value = Q()),
            await M.setJSON(K, X.value),
            await $(!0),
            P.success(Z(`ai.chat.sessionCreated`));
        }
        async function at(e) {
          await rt();
          let t = await M.getJSON(`ai_conversation_${e}`, []);
          t.length > 0 &&
            ((X.value = t.map((e) => ({ ...e, id: e.id || N() }))),
            (J.value = e),
            await M.setJSON(K, X.value),
            await $(!0),
            P.success(Z(`ai.chat.conversationLoaded`)));
        }
        async function ot(e) {
          (Y.value = Y.value.filter((t) => t.id !== e)),
            await M.setJSON(q, Y.value),
            await M.remove(`ai_conversation_${e}`),
            J.value === e &&
              ((J.value = null), (X.value = Q()), await M.setJSON(K, X.value)),
            P.success(Z(`ai.chat.conversationDeleted`));
        }
        function st() {
          (z.value = !1), $(!0);
        }
        function ct() {
          ie(`update:open`, !1),
            setTimeout(() => {
              Ee(!0);
            }, 100);
        }
        function lt(e) {
          if (!(e.isComposing || e.keyCode === 229)) {
            if (e.key === `Enter` && !e.shiftKey) e.preventDefault(), _t();
            else if (e.key === `ArrowUp`) {
              if ((e.preventDefault(), L.value.length === 0)) return;
              R.value === null
                ? (R.value = L.value.length - 1)
                : R.value > 0 && R.value--,
                (I.value = L.value[R.value] || ``);
            } else if (e.key === `ArrowDown`) {
              if ((e.preventDefault(), R.value === null)) return;
              R.value < L.value.length - 1
                ? (R.value++, (I.value = L.value[R.value] || ``))
                : ((R.value = null), (I.value = ``));
            }
          }
        }
        async function ut(e, t) {
          Se(e), (H.value = t), setTimeout(() => (H.value = null), Ve);
        }
        function dt(e, t) {
          D.insertAtCursor(e),
            (U.value = t),
            setTimeout(() => (U.value = null), Ve),
            P.success(Z(`ai.chat.insertedToDoc`));
        }
        async function ft() {
          V(),
            (J.value &&=
              ((Y.value = Y.value.filter((e) => e.id !== J.value)),
              await M.setJSON(q, Y.value),
              await M.remove(`ai_conversation_${J.value}`),
              null)),
            (X.value = Q()),
            await M.setJSON(K, X.value),
            $(!0),
            P.success(Z(`ai.chat.sessionCleared`));
        }
        function pt() {
          V();
          let e = X.value[X.value.length - 1];
          e?.role === `assistant` && (e.done = !0), $(!0);
        }
        async function $(e = !1) {
          await a();
          let t = document.querySelector(`.chat-container`);
          if (t) {
            let n = t.scrollTop + t.clientHeight >= t.scrollHeight - 50;
            (e || n) &&
              ((t.scrollTop = t.scrollHeight),
              await new Promise((e) => setTimeout(e, 50)));
          }
        }
        function mt() {
          W.value = !W.value;
        }
        async function ht() {
          if (B.value) return;
          let e = X.value.length - 1;
          if (e < 0 || X.value[e].role !== `assistant`) return;
          X.value.splice(e, 1),
            (B.value = !0),
            X.value.push({
              role: `assistant`,
              content: ``,
              reasoning: ``,
              done: !1
            });
          let t = X.value[X.value.length - 1];
          await $(!0), await gt(t);
        }
        async function gt(e) {
          let t = X.value
              .slice(-12)
              .filter(
                (e, t, n) =>
                  !(t === n.length - 1 && e.role === `assistant` && !e.done) &&
                  (t !== 0 || e.role !== `assistant`)
              ),
            n;
          if (W.value) {
            let e = [];
            for (let n = t.length - 1; n >= 0 && e.length < 2; n--) {
              let r = t[n];
              (e.length === 0 || r.role === `user` || r.role === `assistant`) &&
                e.unshift(r);
            }
            n = e;
          } else n = t.slice(-10);
          let r = W.value
              ? [
                  {
                    role: `system`,
                    content: Z(`ai.chat.systemQuote`, {
                      content: A.value?.state.doc.toString() ?? ``
                    })
                  }
                ]
              : [],
            i = [
              { role: `system`, content: Z(`ai.chat.systemPrompt`) },
              ...r,
              ...n
            ],
            a = {
              model: Ge.value,
              messages: i,
              temperature: Ke.value,
              max_tokens: qe.value,
              stream: !0
            },
            o = xe(Ue.value, Je.value),
            s = be(We.value, `chat`);
          try {
            await ke(s, o, a, {
              onDelta(t) {
                let n = X.value[X.value.length - 1];
                n === e && ((n.content += t), $());
              },
              onReasoningDelta(t) {
                let n = X.value[X.value.length - 1];
                n === e && ((n.reasoning = (n.reasoning || ``) + t), $());
              },
              onDone() {
                let e = X.value[X.value.length - 1];
                e.role === `assistant` && ((e.done = !0), $(!0));
              }
            });
          } catch (e) {
            (X.value[X.value.length - 1].content = Z(`ai.chat.requestFailed`, {
              message: e.message
            })),
              await $(!0);
          } finally {
            await M.setJSON(K, X.value), await rt();
          }
        }
        async function _t() {
          if (!I.value.trim() || B.value) return;
          L.value.push(I.value.trim()), (R.value = null), (B.value = !0);
          let e = I.value.trim();
          X.value.push({ role: `user`, content: e }),
            (I.value = ``),
            X.value.push({
              role: `assistant`,
              content: ``,
              reasoning: ``,
              done: !1
            });
          let t = X.value[X.value.length - 1];
          await $(!0), await gt(t);
        }
        return (a, s) => {
          let c = Ae,
            u = t;
          return (
            f(),
            C(
              S(ee),
              {
                open: S(F),
                'onUpdate:open': (s[6] ||= (e) => (m(F) ? (F.value = e) : null))
              },
              {
                default: y(() => [
                  n(
                    S(ne),
                    {
                      class: `bg-card text-card-foreground h-dvh max-h-dvh w-full flex flex-col rounded-none shadow-xl sm:max-h-[80vh] sm:max-w-2xl sm:rounded-xl`,
                      onOpenAutoFocus: $e
                    },
                    {
                      default: y(() => [
                        n(
                          S(te),
                          { class: `space-y-1 flex flex-col items-start` },
                          {
                            default: y(() => [
                              b(`div`, je, [
                                n(S(re), null, {
                                  default: y(() => [
                                    l(i(S(Z)(`ai.chat.title`)), 1)
                                  ]),
                                  _: 1
                                }),
                                n(
                                  S(w),
                                  {
                                    title: S(z)
                                      ? S(Z)(`ai.chat.title`)
                                      : S(Z)(`ai.chat.configParams`),
                                    'aria-label': S(z)
                                      ? S(Z)(`ai.chat.title`)
                                      : S(Z)(`ai.chat.configParams`),
                                    variant: `ghost`,
                                    size: `icon`,
                                    onClick: (s[0] ||= (e) => (z.value = !S(z)))
                                  },
                                  {
                                    default: y(() => [
                                      S(z)
                                        ? (f(),
                                          C(S(le), {
                                            key: 0,
                                            class: `h-4 w-4`
                                          }))
                                        : (f(),
                                          C(S(fe), {
                                            key: 1,
                                            class: `h-4 w-4`
                                          }))
                                    ]),
                                    _: 1
                                  },
                                  8,
                                  [`title`, `aria-label`]
                                ),
                                n(
                                  S(w),
                                  {
                                    title: S(Z)(`ai.chat.imageGen`),
                                    'aria-label': S(Z)(`ai.chat.imageGen`),
                                    variant: `ghost`,
                                    size: `icon`,
                                    onClick: (s[1] ||= (e) => ct())
                                  },
                                  {
                                    default: y(() => [
                                      n(S(ce), { class: `h-4 w-4` })
                                    ]),
                                    _: 1
                                  },
                                  8,
                                  [`title`, `aria-label`]
                                ),
                                n(
                                  S(w),
                                  {
                                    title: S(Z)(`ai.chat.newSession`),
                                    'aria-label': S(Z)(`ai.chat.newSession`),
                                    variant: `ghost`,
                                    size: `icon`,
                                    onClick: it
                                  },
                                  {
                                    default: y(() => [
                                      n(S(de), { class: `h-4 w-4` })
                                    ]),
                                    _: 1
                                  },
                                  8,
                                  [`title`, `aria-label`]
                                ),
                                n(S(ge), null, {
                                  default: y(() => [
                                    n(
                                      S(_e),
                                      { 'as-child': `` },
                                      {
                                        default: y(() => [
                                          n(
                                            S(w),
                                            {
                                              title: S(Z)(
                                                `ai.chat.loadConversation`
                                              ),
                                              'aria-label': S(Z)(
                                                `ai.chat.loadConversation`
                                              ),
                                              variant: `ghost`,
                                              size: `icon`
                                            },
                                            {
                                              default: y(() => [
                                                n(S(j), { class: `h-4 w-4` })
                                              ]),
                                              _: 1
                                            },
                                            8,
                                            [`title`, `aria-label`]
                                          )
                                        ]),
                                        _: 1
                                      }
                                    ),
                                    n(
                                      S(he),
                                      {
                                        align: `end`,
                                        class: `max-h-64 overflow-y-auto w-64 z-[9999]`
                                      },
                                      {
                                        default: y(() => [
                                          S(Y).length === 0
                                            ? (f(),
                                              C(
                                                S(ve),
                                                {
                                                  key: 0,
                                                  disabled: ``,
                                                  class: `text-muted-foreground text-sm`
                                                },
                                                {
                                                  default: y(() => [
                                                    l(
                                                      i(
                                                        S(Z)(
                                                          `ai.chat.noSavedConversations`
                                                        )
                                                      ),
                                                      1
                                                    )
                                                  ]),
                                                  _: 1
                                                }
                                              ))
                                            : p(``, !0),
                                          (f(!0),
                                          x(
                                            g,
                                            null,
                                            d(
                                              S(Y),
                                              (e) => (
                                                f(),
                                                C(
                                                  S(ve),
                                                  {
                                                    key: e.id,
                                                    class: `flex items-center justify-between gap-2 cursor-pointer`,
                                                    onClick: (t) => at(e.id)
                                                  },
                                                  {
                                                    default: y(() => [
                                                      b(
                                                        `span`,
                                                        Me,
                                                        i(e.name),
                                                        1
                                                      ),
                                                      n(
                                                        S(w),
                                                        {
                                                          variant: `ghost`,
                                                          size: `icon`,
                                                          class: `h-6 w-6 flex-shrink-0`,
                                                          'aria-label':
                                                            S(Z)(
                                                              `common.delete`
                                                            ),
                                                          title:
                                                            S(Z)(
                                                              `common.delete`
                                                            ),
                                                          onClick: h(
                                                            (t) => ot(e.id),
                                                            [`stop`]
                                                          )
                                                        },
                                                        {
                                                          default: y(() => [
                                                            n(S(pe), {
                                                              class: `h-3 w-3`
                                                            })
                                                          ]),
                                                          _: 1
                                                        },
                                                        8,
                                                        [
                                                          `aria-label`,
                                                          `title`,
                                                          `onClick`
                                                        ]
                                                      )
                                                    ]),
                                                    _: 2
                                                  },
                                                  1032,
                                                  [`onClick`]
                                                )
                                              )
                                            ),
                                            128
                                          ))
                                        ]),
                                        _: 1
                                      }
                                    )
                                  ]),
                                  _: 1
                                }),
                                n(
                                  S(w),
                                  {
                                    title: S(Z)(`ai.chat.clearConversation`),
                                    'aria-label': S(Z)(
                                      `ai.chat.clearConversation`
                                    ),
                                    variant: `ghost`,
                                    size: `icon`,
                                    onClick: ft
                                  },
                                  {
                                    default: y(() => [
                                      n(S(pe), { class: `h-4 w-4` })
                                    ]),
                                    _: 1
                                  },
                                  8,
                                  [`title`, `aria-label`]
                                )
                              ]),
                              n(
                                S(me),
                                { class: `text-muted-foreground text-sm` },
                                {
                                  default: y(() => [
                                    l(i(S(Z)(`ai.chat.description`)), 1)
                                  ]),
                                  _: 1
                                }
                              )
                            ]),
                            _: 1
                          }
                        ),
                        S(z)
                          ? p(``, !0)
                          : (f(),
                            x(`div`, Ne, [
                              S(Ye).commands.length
                                ? (f(!0),
                                  x(
                                    g,
                                    { key: 0 },
                                    d(
                                      S(Ye).commands,
                                      (e) => (
                                        f(),
                                        C(
                                          S(w),
                                          {
                                            key: e.id,
                                            variant: `secondary`,
                                            size: `sm`,
                                            class: `text-xs`,
                                            onClick: (t) => tt(e)
                                          },
                                          {
                                            default: y(() => [
                                              l(i(e.label), 1)
                                            ]),
                                            _: 2
                                          },
                                          1032,
                                          [`onClick`]
                                        )
                                      )
                                    ),
                                    128
                                  ))
                                : (f(),
                                  x(
                                    `div`,
                                    Pe,
                                    i(S(Z)(`ai.chat.noQuickCommands`)),
                                    1
                                  )),
                              n(
                                S(w),
                                {
                                  variant: `ghost`,
                                  size: `sm`,
                                  title: S(Z)(`ai.chat.manageCommands`),
                                  'aria-label': S(Z)(`ai.chat.manageCommands`),
                                  onClick: (s[2] ||= (e) => (G.value = !0))
                                },
                                {
                                  default: y(() => [
                                    n(S(de), { class: `h-4 w-4` })
                                  ]),
                                  _: 1
                                },
                                8,
                                [`title`, `aria-label`]
                              ),
                              n(
                                c,
                                {
                                  open: S(G),
                                  'onUpdate:open': (s[3] ||= (e) =>
                                    m(G) ? (G.value = e) : null)
                                },
                                null,
                                8,
                                [`open`]
                              )
                            ])),
                        S(z)
                          ? (f(),
                            C(u, {
                              key: 1,
                              class: `mb-4 w-full border rounded-md p-4`,
                              onSaved: st
                            }))
                          : p(``, !0),
                        S(z)
                          ? p(``, !0)
                          : (f(),
                            x(`div`, Fe, [
                              (f(!0),
                              x(
                                g,
                                null,
                                d(
                                  S(X),
                                  (e, t) => (
                                    f(),
                                    x(
                                      `div`,
                                      {
                                        key: e.id || t,
                                        class: r([
                                          `flex flex-col`,
                                          e.role === `user`
                                            ? `items-end`
                                            : `items-start`
                                        ])
                                      },
                                      [
                                        b(
                                          `div`,
                                          {
                                            class: r([
                                              `ring-border/20 max-w-[75%] rounded-2xl px-4 py-2 text-sm leading-relaxed shadow-xs ring-1`,
                                              e.role === `user`
                                                ? `bg-black text-white dark:bg-primary dark:text-primary-foreground`
                                                : `bg-gray-100 text-gray-800 dark:bg-muted/60 dark:text-muted-foreground`
                                            ])
                                          },
                                          [
                                            e.reasoning
                                              ? (f(),
                                                x(`div`, Ie, i(e.reasoning), 1))
                                              : p(``, !0),
                                            b(
                                              `div`,
                                              {
                                                class: r([
                                                  `whitespace-pre-wrap`,
                                                  e.content
                                                    ? ``
                                                    : `animate-pulse text-muted-foreground`
                                                ])
                                              },
                                              i(
                                                e.content ||
                                                  (e.role === `assistant` &&
                                                  !e.done
                                                    ? S(Z)(`ai.chat.thinking`)
                                                    : ``)
                                              ),
                                              3
                                            )
                                          ],
                                          2
                                        ),
                                        b(`div`, Le, [
                                          t > 0 &&
                                          (e.role !== `assistant` ||
                                            t !== S(X).length - 1 ||
                                            e.done)
                                            ? (f(),
                                              C(
                                                S(w),
                                                {
                                                  key: 0,
                                                  variant: `ghost`,
                                                  size: `icon`,
                                                  class: `h-5 w-5 p-1`,
                                                  title:
                                                    S(Z)(`ai.chat.copyContent`),
                                                  'aria-label':
                                                    S(Z)(`ai.chat.copyContent`),
                                                  onClick: (n) =>
                                                    ut(e.content, t)
                                                },
                                                {
                                                  default: y(() => [
                                                    S(H) === t
                                                      ? (f(),
                                                        C(S(O), {
                                                          key: 0,
                                                          class: `h-3 w-3 text-green-600`
                                                        }))
                                                      : (f(),
                                                        C(S(k), {
                                                          key: 1,
                                                          class: `text-muted-foreground h-3 w-3`
                                                        }))
                                                  ]),
                                                  _: 2
                                                },
                                                1032,
                                                [
                                                  `title`,
                                                  `aria-label`,
                                                  `onClick`
                                                ]
                                              ))
                                            : p(``, !0),
                                          e.role === `assistant` &&
                                          (e.done || t < S(X).length - 1) &&
                                          t > 0
                                            ? (f(),
                                              C(
                                                S(w),
                                                {
                                                  key: 1,
                                                  variant: `ghost`,
                                                  size: `icon`,
                                                  class: `h-5 w-5 p-1`,
                                                  title:
                                                    S(Z)(`ai.chat.insertDoc`),
                                                  'aria-label':
                                                    S(Z)(`ai.chat.insertDoc`),
                                                  onClick: (n) =>
                                                    dt(e.content, t)
                                                },
                                                {
                                                  default: y(() => [
                                                    S(U) === t
                                                      ? (f(),
                                                        C(S(O), {
                                                          key: 0,
                                                          class: `h-3 w-3 text-green-600`
                                                        }))
                                                      : (f(),
                                                        C(S(De), {
                                                          key: 1,
                                                          class: `text-muted-foreground h-3 w-3`
                                                        }))
                                                  ]),
                                                  _: 2
                                                },
                                                1032,
                                                [
                                                  `title`,
                                                  `aria-label`,
                                                  `onClick`
                                                ]
                                              ))
                                            : p(``, !0),
                                          e.role === `assistant` &&
                                          e.done &&
                                          t === S(X).length - 1
                                            ? (f(),
                                              C(
                                                S(w),
                                                {
                                                  key: 2,
                                                  variant: `ghost`,
                                                  size: `icon`,
                                                  class: `h-5 w-5 p-1`,
                                                  title:
                                                    S(Z)(`ai.chat.regenerate`),
                                                  'aria-label':
                                                    S(Z)(`ai.chat.regenerate`),
                                                  onClick: ht
                                                },
                                                {
                                                  default: y(() => [
                                                    n(S(ue), {
                                                      class: `text-muted-foreground h-3 w-3`
                                                    })
                                                  ]),
                                                  _: 1
                                                },
                                                8,
                                                [`title`, `aria-label`]
                                              ))
                                            : p(``, !0)
                                        ])
                                      ],
                                      2
                                    )
                                  )
                                ),
                                128
                              ))
                            ])),
                        S(z)
                          ? p(``, !0)
                          : (f(),
                            x(`div`, Re, [
                              b(`div`, ze, [
                                n(
                                  S(ae),
                                  {
                                    ref_key: `chatInputRef`,
                                    ref: Xe,
                                    modelValue: S(I),
                                    'onUpdate:modelValue': (s[4] ||= (e) =>
                                      m(I) ? (I.value = e) : null),
                                    placeholder: S(Z)(
                                      `ai.chat.inputPlaceholder`
                                    ),
                                    rows: `2`,
                                    class: `custom-scroll min-h-16 w-full resize-none border-none bg-transparent p-0 focus-visible:outline-hidden focus:outline-hidden focus-visible:ring-0 focus:ring-0 focus-visible:ring-offset-0 focus:ring-offset-0 focus-visible:ring-transparent focus:ring-transparent`,
                                    onKeydown: lt
                                  },
                                  null,
                                  8,
                                  [`modelValue`, `placeholder`]
                                ),
                                n(
                                  S(w),
                                  {
                                    size: `sm`,
                                    variant: `outline`,
                                    class: r([
                                      `h-8 flex items-center gap-1 rounded-md px-3 font-medium transition-colors duration-150`,
                                      [
                                        S(W)
                                          ? `bg-primary text-white border-primary dark:bg-white dark:text-black dark:border-white`
                                          : `bg-background text-muted-foreground border-border hover:text-foreground hover:border-foreground dark:bg-muted dark:text-gray-400 dark:hover:text-white dark:hover:border-white/60`
                                      ]
                                    ]),
                                    'aria-label': S(Z)(`ai.chat.quoteFullText`),
                                    onClick: mt
                                  },
                                  {
                                    default: y(() => [
                                      (f(),
                                      C(o(S(W) ? S(O) : S(k)), {
                                        class: `h-4 w-4`
                                      })),
                                      b(
                                        `span`,
                                        Be,
                                        i(S(Z)(`ai.chat.quoteFullText`)),
                                        1
                                      )
                                    ]),
                                    _: 1
                                  },
                                  8,
                                  [`class`, `aria-label`]
                                ),
                                n(
                                  S(w),
                                  {
                                    disabled: !S(I).trim() && !S(B),
                                    size: `icon`,
                                    class: `absolute bottom-3 right-3 rounded-full disabled:opacity-40 bg-primary hover:bg-primary/90 text-primary-foreground`,
                                    'aria-label': S(B)
                                      ? S(Z)(`common.pause`)
                                      : S(Z)(`common.send`),
                                    onClick: (s[5] ||= (e) =>
                                      S(B) ? pt() : _t())
                                  },
                                  {
                                    default: y(() => [
                                      S(B)
                                        ? (f(),
                                          C(S(e), { key: 0, class: `h-4 w-4` }))
                                        : (f(),
                                          C(S(Oe), {
                                            key: 1,
                                            class: `h-4 w-4`
                                          }))
                                    ]),
                                    _: 1
                                  },
                                  8,
                                  [`disabled`, `aria-label`]
                                )
                              ])
                            ]))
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
    [[`__scopeId`, `data-v-bc437871`]]
  );
export { J as default };
