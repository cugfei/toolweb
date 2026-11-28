import {
  C as e,
  Et as t,
  T as n,
  U as r,
  V as i,
  _ as a,
  p as o,
  tt as s,
  v as c,
  x as l,
  xt as u,
  y as d
} from './md-vendor_vue-CF0U36Rj.js';
import { t as f } from './md-external-link-eqvRqcom.js';
import { t as p } from './md-circle-question-mark-DvlhmipX.js';
import { t as m } from './md-PanelDialog-DdabyhP1.js';
import { n as h } from './md-button-DxHP6y8J.js';
import { n as g } from './md-vue-i18n--AMuV9Ei.js';
var _ = { class: `space-y-4 px-4 py-4 text-center sm:px-6` },
  v = { class: `text-sm text-muted-foreground` },
  y = [`alt`],
  b = { class: `grid grid-cols-3 gap-2` },
  x = { class: `truncate text-xs sm:text-sm` },
  S = n({
    __name: `AboutDialog`,
    props: { open: { type: Boolean } },
    emits: [`update:open`],
    setup(n, { emit: S }) {
      let C = n,
        w = S,
        { t: T } = g(),
        E = a({ get: () => C.open, set: (e) => w(`update:open`, e) }),
        D = [
          { label: `GitHub`, url: `https://github.com/doocs/md` },
          { label: `Gitee`, url: `https://gitee.com/doocs/md` },
          { label: `GitCode`, url: `https://gitcode.com/doocs/md` }
        ];
      function O(e) {
        window.open(e, `_blank`, `noopener,noreferrer`);
      }
      return (n, a) => (
        i(),
        d(
          m,
          {
            open: E.value,
            'onUpdate:open': (a[0] ||= (e) => (E.value = e)),
            title: u(T)(`about.title`),
            description: u(T)(`about.description`),
            icon: u(p)
          },
          {
            default: s(() => [
              c(`div`, _, [
                c(`p`, v, t(u(T)(`about.followHint`)), 1),
                c(
                  `img`,
                  {
                    class: `mx-auto max-w-[200px] rounded-xl ring-1 ring-border`,
                    src: `https://cdn-doocs.oss-cn-shenzhen.aliyuncs.com/gh/doocs/md/images/1648303220922-7e14aefa-816e-44c1-8604-ade709ca1c69.png`,
                    alt: u(T)(`about.imageAlt`)
                  },
                  null,
                  8,
                  y
                ),
                c(`div`, b, [
                  (i(),
                  l(
                    o,
                    null,
                    r(D, (n) =>
                      e(
                        u(h),
                        {
                          key: n.url,
                          variant: `outline`,
                          class: `h-10 min-w-0 gap-1.5 px-2`,
                          onClick: (e) => O(n.url)
                        },
                        {
                          default: s(() => [
                            e(u(f), { class: `size-3.5 shrink-0` }),
                            c(`span`, x, t(n.label), 1)
                          ]),
                          _: 2
                        },
                        1032,
                        [`onClick`]
                      )
                    ),
                    64
                  ))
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
export { S as default };
