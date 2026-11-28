import {
  C as e,
  Ct as t,
  Et as n,
  K as r,
  S as i,
  T as a,
  V as o,
  _ as s,
  b as ee,
  r as c,
  tt as l,
  v as u,
  x as d,
  xt as f,
  y as p
} from './md-vendor_vue-CF0U36Rj.js';
import { i as m, n as h, r as g } from './md-useSyncStatusMeta-Dwy53fSx.js';
import { n as _, t as v } from './md-sync-AOBeArdq.js';
import { t as y } from './md-loader-circle-BrwIPq2e.js';
import { t as b } from './md-log-in-BpNdX6U3.js';
import { t as te } from './md-refresh-cw-CEUxbPjq.js';
import { n as x, t as S } from './md-PanelCard-e_yyTEFW.js';
import { t as C } from './md-PanelDialog-DdabyhP1.js';
import { n as w, t as T } from './md-Alert-BI41yOW6.js';
import { n as E } from './md-button-DxHP6y8J.js';
import { n as D, t as O } from './md-auth-DfJBE51C.js';
import { t as k } from './md-locale-PNc65vpd.js';
import { t as A } from './md-ui-DJckfwlJ.js';
import { n as j } from './md-vue-i18n--AMuV9Ei.js';
import { n as M } from './md-lib-D7BV6VKb.js';
var N = { key: 2, class: `space-y-4 px-4 py-4 sm:px-6` },
  P = {
    class: `mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-background ring-1 ring-border/60`
  },
  F = { class: `space-y-1` },
  I = { class: `flex flex-wrap items-center gap-2` },
  L = { class: `inline-flex items-center gap-1.5 text-sm font-medium` },
  ne = { class: `text-xs leading-relaxed text-muted-foreground` },
  R = { class: `text-xs tabular-nums text-muted-foreground/80` },
  z = a({
    __name: `SyncDialog`,
    props: { open: { type: Boolean } },
    emits: [`update:open`],
    setup(a, { emit: z }) {
      let B = a,
        V = z,
        { t: H } = j(),
        U = O(),
        W = v(),
        G = A(),
        K = k(),
        { isLoggedIn: q } = c(U),
        {
          status: J,
          lastError: Y,
          lastSyncAt: X,
          isSyncing: Z,
          syncState: re
        } = c(W),
        { locale: ie } = c(K),
        { syncStatusMeta: Q } = h({ errorHint: `generic` }),
        $ = s({ get: () => B.open, set: (e) => V(`update:open`, e) }),
        ae = s(() =>
          X.value
            ? new Date(X.value).toLocaleString(ie.value, {
                month: `short`,
                day: `numeric`,
                hour: `2-digit`,
                minute: `2-digit`
              })
            : H(`sync.neverSynced`)
        );
      function oe() {
        ($.value = !1), G.toggleShowAccountDialog(!0);
      }
      async function se() {
        await W.sync(),
          J.value === `error`
            ? M.error(H(`sync.syncFailed`, { message: Y.value }))
            : M.success(H(`sync.syncSuccess`));
      }
      return (a, s) => (
        o(),
        p(
          C,
          {
            open: $.value,
            'onUpdate:open': (s[0] ||= (e) => ($.value = e)),
            title: f(H)(`sync.title`),
            description: f(H)(`sync.description`),
            icon: f(_)
          },
          {
            default: l(() => [
              f(D)()
                ? f(q)
                  ? (o(),
                    d(`div`, N, [
                      e(S, null, {
                        leading: l(() => [
                          u(`div`, P, [
                            (o(),
                            p(
                              r(f(Q).icon),
                              { class: t([`size-4`, f(Q).iconClass]) },
                              null,
                              8,
                              [`class`]
                            ))
                          ])
                        ]),
                        default: l(() => [
                          u(`div`, F, [
                            u(`div`, I, [
                              u(`span`, L, [
                                u(
                                  `span`,
                                  {
                                    class: t([
                                      `size-2 rounded-full`,
                                      f(Q).dotClass
                                    ])
                                  },
                                  null,
                                  2
                                ),
                                i(` ` + n(f(Q).label), 1)
                              ])
                            ]),
                            u(`p`, ne, n(f(Q).hint), 1),
                            u(
                              `p`,
                              R,
                              n(f(H)(`sync.lastSync`, { time: ae.value })),
                              1
                            )
                          ])
                        ]),
                        _: 1
                      }),
                      f(re) === `error` && f(Y)
                        ? (o(),
                          p(
                            f(T),
                            { key: 0, variant: `destructive`, class: `py-3` },
                            {
                              default: l(() => [
                                e(f(m), { class: `size-4` }),
                                e(
                                  f(w),
                                  { class: `text-xs leading-relaxed` },
                                  { default: l(() => [i(n(f(Y)), 1)]), _: 1 }
                                )
                              ]),
                              _: 1
                            }
                          ))
                        : ee(``, !0),
                      e(
                        f(E),
                        {
                          class: `h-10 w-full gap-2`,
                          disabled: f(Z),
                          onClick: se
                        },
                        {
                          default: l(() => [
                            f(Z)
                              ? (o(),
                                p(f(y), {
                                  key: 0,
                                  class: `size-4 animate-spin`
                                }))
                              : (o(), p(f(te), { key: 1, class: `size-4` })),
                            i(
                              ` ` +
                                n(
                                  f(Z)
                                    ? f(H)(`sync.syncing`)
                                    : f(H)(`sync.syncNow`)
                                ),
                              1
                            )
                          ]),
                          _: 1
                        },
                        8,
                        [`disabled`]
                      )
                    ]))
                  : (o(),
                    p(
                      x,
                      {
                        key: 1,
                        icon: f(_),
                        title: f(H)(`sync.loginTitle`),
                        'action-label': f(H)(`common.login`),
                        'action-icon': f(b),
                        onAction: oe
                      },
                      null,
                      8,
                      [`icon`, `title`, `action-label`, `action-icon`]
                    ))
                : (o(),
                  p(
                    x,
                    {
                      key: 0,
                      icon: f(g),
                      title: f(H)(`sync.notConfiguredTitle`),
                      description: f(H)(`sync.notConfiguredDescription`),
                      compact: ``
                    },
                    null,
                    8,
                    [`icon`, `title`, `description`]
                  ))
            ]),
            _: 1
          },
          8,
          [`open`, `title`, `description`, `icon`]
        )
      );
    }
  });
export { z as default };
