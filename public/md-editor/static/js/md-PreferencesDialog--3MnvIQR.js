import {
  C as e,
  Ct as t,
  Et as n,
  Q as r,
  S as i,
  T as a,
  U as o,
  V as s,
  _ as c,
  ct as l,
  p as u,
  pt as d,
  r as f,
  tt as p,
  v as m,
  x as h,
  xt as g,
  y as _
} from './md-vendor_vue-CF0U36Rj.js';
import { t as v } from './md-settings-COFWefL1.js';
import { t as y } from './md-PanelDialog-DdabyhP1.js';
import { n as b, r as x, t as S } from './md-DropdownMenuTrigger-DnUIl_At.js';
import { n as C, t as w } from './md-DropdownMenuRadioItem-BKLhK54X.js';
import { t as T } from './md-chevron-down-CAAAvK2w.js';
import { t as E } from './md-utils-Buq_bOOn.js';
import { t as D } from './md-Label-_OWLj_Mi.js';
import { t as O } from './md-Switch-Aej7bbMq.js';
import { i as k, n as ee, r as A, t as j } from './md-TabsTrigger-Crheo28K.js';
import { t as M } from './md-useEditorRefresh-DPoF3DVq.js';
import { d as te, l as ne } from './md-translate-DSI2C-kH.js';
import { t as re } from './md-locale-PNc65vpd.js';
import { g as ie, t as ae } from './md-ui-DJckfwlJ.js';
import { n as oe } from './md-vue-i18n--AMuV9Ei.js';
var N = { class: `truncate` },
  P = a({
    __name: `PanelSelect`,
    props: {
      modelValue: {},
      options: {},
      triggerClass: { type: [Boolean, null, String, Object, Array] }
    },
    emits: [`update:modelValue`],
    setup(r, { emit: a }) {
      let l = r,
        d = a,
        f = c(
          () =>
            l.options.find((e) => e.value === l.modelValue)?.label ??
            l.modelValue
        );
      function v(e) {
        typeof e == `string` && d(`update:modelValue`, e);
      }
      return (a, c) => {
        let d = S,
          y = w,
          D = C,
          O = b,
          k = x;
        return (
          s(),
          _(
            k,
            { modal: !1 },
            {
              default: p(() => [
                e(
                  d,
                  { 'as-child': `` },
                  {
                    default: p(() => [
                      m(
                        `button`,
                        {
                          type: `button`,
                          class: t(
                            g(E)(
                              `flex h-10 items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 text-start w-[140px] shrink-0`,
                              l.triggerClass
                            )
                          )
                        },
                        [
                          m(`span`, N, n(g(f)), 1),
                          e(g(T), { class: `h-4 w-4 shrink-0 opacity-50` })
                        ],
                        2
                      )
                    ]),
                    _: 1
                  }
                ),
                e(
                  O,
                  { align: `end`, class: `z-200 min-w-[140px]` },
                  {
                    default: p(() => [
                      e(
                        D,
                        {
                          'model-value': r.modelValue,
                          'onUpdate:modelValue': v
                        },
                        {
                          default: p(() => [
                            (s(!0),
                            h(
                              u,
                              null,
                              o(
                                r.options,
                                (e) => (
                                  s(),
                                  _(
                                    y,
                                    { key: e.value, value: e.value },
                                    {
                                      default: p(() => [i(n(e.label), 1)]),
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
                        },
                        8,
                        [`model-value`]
                      )
                    ]),
                    _: 1
                  }
                )
              ]),
              _: 1
            }
          )
        );
      };
    }
  }),
  F = { class: `flex items-center justify-between gap-4 border-b py-3` },
  I = { class: `min-w-0 space-y-0.5` },
  L = { class: `text-xs text-muted-foreground` },
  R = { class: `flex items-center justify-between gap-4 py-3` },
  z = { class: `min-w-0 space-y-0.5` },
  B = { class: `flex items-center justify-between gap-4 border-b py-3` },
  V = { class: `min-w-0 space-y-0.5` },
  H = { class: `flex items-center justify-between gap-4 border-b py-3` },
  U = { class: `min-w-0 space-y-0.5` },
  W = { class: `text-xs text-muted-foreground` },
  G = { class: `flex items-center justify-between gap-4 border-b py-3` },
  K = { class: `min-w-0 space-y-0.5` },
  q = { class: `text-xs text-muted-foreground` },
  se = { class: `flex items-center justify-between gap-4 py-3` },
  ce = { class: `min-w-0 space-y-0.5` },
  le = { class: `text-xs text-muted-foreground` },
  ue = { class: `flex items-center justify-between gap-4 border-b py-3` },
  de = { class: `min-w-0 space-y-0.5` },
  fe = { class: `flex items-center justify-between gap-4 py-3` },
  J = { class: `min-w-0 space-y-0.5` },
  pe = { class: `text-xs text-muted-foreground` },
  Y = a({
    __name: `PreferencesDialog`,
    props: { open: { type: Boolean } },
    emits: [`update:open`],
    setup(t, { emit: a }) {
      let o = t,
        u = a,
        { t: h } = oe(),
        b = re(),
        x = ae(),
        S = ie(),
        { editorRefresh: C } = M(),
        w = c({ get: () => o.open, set: (e) => u(`update:open`, e) }),
        {
          isDark: T,
          showAIToolbox: E,
          viewMode: N,
          previewDevice: Y,
          enableImageReupload: X,
          enableScrollSync: Z
        } = f(x),
        { isCountStatus: Q } = f(S),
        $ = d(`general`);
      r(w, (e) => {
        e || ($.value = `general`);
      });
      let me = c(() => [
          { value: `edit`, label: h(`preferences.viewModeOption.edit`) },
          { value: `split`, label: h(`preferences.viewModeOption.split`) },
          { value: `preview`, label: h(`preferences.viewModeOption.preview`) }
        ]),
        he = c(() => [
          {
            value: `desktop`,
            label: h(`preferences.previewDeviceOption.desktop`)
          },
          {
            value: `mobile`,
            label: h(`preferences.previewDeviceOption.mobile`)
          }
        ]),
        ge = c(() => ne.map((e) => ({ value: e.value, label: h(e.labelKey) })));
      function _e(e) {
        (Q.value = e), C();
      }
      function ve(e) {
        te.includes(e) && b.setLocale(e);
      }
      return (t, r) => (
        s(),
        _(
          y,
          {
            open: g(w),
            'onUpdate:open': (r[8] ||= (e) => (l(w) ? (w.value = e) : null)),
            title: g(h)(`preferences.title`),
            description: g(h)(`preferences.description`),
            icon: g(v),
            size: `lg`
          },
          {
            default: p(() => [
              e(
                g(k),
                {
                  modelValue: g($),
                  'onUpdate:modelValue': (r[7] ||= (e) =>
                    l($) ? ($.value = e) : null),
                  'activation-mode': `manual`,
                  class: `px-4 py-4 sm:px-6`
                },
                {
                  default: p(() => [
                    e(
                      g(ee),
                      { class: `grid w-full grid-cols-3` },
                      {
                        default: p(() => [
                          e(
                            g(j),
                            { value: `general` },
                            {
                              default: p(() => [
                                i(n(g(h)(`preferences.tab.general`)), 1)
                              ]),
                              _: 1
                            }
                          ),
                          e(
                            g(j),
                            { value: `editor` },
                            {
                              default: p(() => [
                                i(n(g(h)(`preferences.tab.editor`)), 1)
                              ]),
                              _: 1
                            }
                          ),
                          e(
                            g(j),
                            { value: `preview` },
                            {
                              default: p(() => [
                                i(n(g(h)(`preferences.tab.preview`)), 1)
                              ]),
                              _: 1
                            }
                          )
                        ]),
                        _: 1
                      }
                    ),
                    e(
                      g(A),
                      { value: `general`, class: `mt-4 space-y-1` },
                      {
                        default: p(() => [
                          m(`div`, F, [
                            m(`div`, I, [
                              e(g(D), null, {
                                default: p(() => [
                                  i(n(g(h)(`preferences.language.label`)), 1)
                                ]),
                                _: 1
                              }),
                              m(`p`, L, n(g(h)(`preferences.language.hint`)), 1)
                            ]),
                            e(
                              P,
                              {
                                'model-value': g(b).locale,
                                options: g(ge),
                                'onUpdate:modelValue': ve
                              },
                              null,
                              8,
                              [`model-value`, `options`]
                            )
                          ]),
                          m(`div`, R, [
                            m(`div`, z, [
                              e(
                                g(D),
                                { for: `pref-dark-mode` },
                                {
                                  default: p(() => [
                                    i(n(g(h)(`preferences.darkMode.label`)), 1)
                                  ]),
                                  _: 1
                                }
                              )
                            ]),
                            e(
                              g(O),
                              {
                                id: `pref-dark-mode`,
                                class: `shrink-0`,
                                'model-value': g(T),
                                'onUpdate:modelValue': (r[0] ||= (e) =>
                                  g(x).toggleDark(e))
                              },
                              null,
                              8,
                              [`model-value`]
                            )
                          ])
                        ]),
                        _: 1
                      }
                    ),
                    e(
                      g(A),
                      { value: `editor`, class: `mt-4 space-y-1` },
                      {
                        default: p(() => [
                          m(`div`, B, [
                            m(`div`, V, [
                              e(g(D), null, {
                                default: p(() => [
                                  i(n(g(h)(`preferences.viewMode.label`)), 1)
                                ]),
                                _: 1
                              })
                            ]),
                            e(
                              P,
                              {
                                'model-value': g(N),
                                options: g(me),
                                'onUpdate:modelValue': (r[1] ||= (e) =>
                                  g(x).setViewMode(e))
                              },
                              null,
                              8,
                              [`model-value`, `options`]
                            )
                          ]),
                          m(`div`, H, [
                            m(`div`, U, [
                              e(
                                g(D),
                                { for: `pref-scroll-sync` },
                                {
                                  default: p(() => [
                                    i(
                                      n(g(h)(`preferences.scrollSync.label`)),
                                      1
                                    )
                                  ]),
                                  _: 1
                                }
                              ),
                              m(
                                `p`,
                                W,
                                n(g(h)(`preferences.scrollSync.hint`)),
                                1
                              )
                            ]),
                            e(
                              g(O),
                              {
                                id: `pref-scroll-sync`,
                                class: `shrink-0`,
                                'model-value': g(Z),
                                'onUpdate:modelValue': (r[2] ||= (e) =>
                                  (Z.value = e))
                              },
                              null,
                              8,
                              [`model-value`]
                            )
                          ]),
                          m(`div`, G, [
                            m(`div`, K, [
                              e(
                                g(D),
                                { for: `pref-ai-toolbox` },
                                {
                                  default: p(() => [
                                    i(
                                      n(
                                        g(h)(`preferences.showAIToolbox.label`)
                                      ),
                                      1
                                    )
                                  ]),
                                  _: 1
                                }
                              ),
                              m(
                                `p`,
                                q,
                                n(g(h)(`preferences.showAIToolbox.hint`)),
                                1
                              )
                            ]),
                            e(
                              g(O),
                              {
                                id: `pref-ai-toolbox`,
                                class: `shrink-0`,
                                'model-value': g(E),
                                'onUpdate:modelValue': (r[3] ||= (e) =>
                                  (E.value = e))
                              },
                              null,
                              8,
                              [`model-value`]
                            )
                          ]),
                          m(`div`, se, [
                            m(`div`, ce, [
                              e(
                                g(D),
                                { for: `pref-image-reupload` },
                                {
                                  default: p(() => [
                                    i(
                                      n(
                                        g(h)(`preferences.imageReupload.label`)
                                      ),
                                      1
                                    )
                                  ]),
                                  _: 1
                                }
                              ),
                              m(
                                `p`,
                                le,
                                n(g(h)(`preferences.imageReupload.hint`)),
                                1
                              )
                            ]),
                            e(
                              g(O),
                              {
                                id: `pref-image-reupload`,
                                class: `shrink-0`,
                                'model-value': g(X),
                                'onUpdate:modelValue': (r[4] ||= (e) =>
                                  (X.value = e))
                              },
                              null,
                              8,
                              [`model-value`]
                            )
                          ])
                        ]),
                        _: 1
                      }
                    ),
                    e(
                      g(A),
                      { value: `preview`, class: `mt-4 space-y-1` },
                      {
                        default: p(() => [
                          m(`div`, ue, [
                            m(`div`, de, [
                              e(g(D), null, {
                                default: p(() => [
                                  i(
                                    n(g(h)(`preferences.previewDevice.label`)),
                                    1
                                  )
                                ]),
                                _: 1
                              })
                            ]),
                            e(
                              P,
                              {
                                'model-value': g(Y),
                                options: g(he),
                                'onUpdate:modelValue': (r[5] ||= (e) =>
                                  g(x).setPreviewDevice(e))
                              },
                              null,
                              8,
                              [`model-value`, `options`]
                            )
                          ]),
                          m(`div`, fe, [
                            m(`div`, J, [
                              e(
                                g(D),
                                { for: `pref-word-count` },
                                {
                                  default: p(() => [
                                    i(n(g(h)(`preferences.wordCount.label`)), 1)
                                  ]),
                                  _: 1
                                }
                              ),
                              m(
                                `p`,
                                pe,
                                n(g(h)(`preferences.wordCount.hint`)),
                                1
                              )
                            ]),
                            e(
                              g(O),
                              {
                                id: `pref-word-count`,
                                class: `shrink-0`,
                                'model-value': g(Q),
                                'onUpdate:modelValue': (r[6] ||= (e) => _e(e))
                              },
                              null,
                              8,
                              [`model-value`]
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
            ]),
            _: 1
          },
          8,
          [`open`, `title`, `description`, `icon`]
        )
      );
    }
  });
export { Y as default };
