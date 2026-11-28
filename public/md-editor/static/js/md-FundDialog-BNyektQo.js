import {
  T as e,
  U as t,
  V as n,
  _ as r,
  p as i,
  tt as a,
  v as o,
  x as s,
  xt as c,
  y as l
} from './md-vendor_vue-CF0U36Rj.js';
import { t as u } from './md-heart-QYTu5Jvp.js';
import { t as d } from './md-PanelDialog-DdabyhP1.js';
import { n as f } from './md-vue-i18n--AMuV9Ei.js';
var p = { class: `px-4 py-4 sm:px-6` },
  m = { class: `grid grid-cols-2 gap-4` },
  h = [`src`, `alt`],
  g = e({
    __name: `FundDialog`,
    props: { open: { type: Boolean } },
    emits: [`update:open`],
    setup(e, { emit: g }) {
      let _ = e,
        v = g,
        { t: y } = f(),
        b = r({ get: () => _.open, set: (e) => v(`update:open`, e) }),
        x = r(() => [
          {
            name: `yanglbme`,
            imageUrl: `https://cdn-doocs.oss-cn-shenzhen.aliyuncs.com/gh/doocs/md/images/support1.jpg`,
            altText: y(`fund.qrAlt1`)
          },
          {
            name: `yangfong`,
            imageUrl: `https://cdn-doocs.oss-cn-shenzhen.aliyuncs.com/gh/doocs/md/images/support2.jpg`,
            altText: y(`fund.qrAlt2`)
          }
        ]);
      return (e, r) => (
        n(),
        l(
          d,
          {
            open: b.value,
            'onUpdate:open': (r[0] ||= (e) => (b.value = e)),
            title: c(y)(`fund.title`),
            description: c(y)(`fund.description`),
            icon: c(u)
          },
          {
            default: a(() => [
              o(`div`, p, [
                o(`div`, m, [
                  (n(!0),
                  s(
                    i,
                    null,
                    t(
                      x.value,
                      (e) => (
                        n(),
                        s(`div`, { key: e.name, class: `text-center` }, [
                          o(
                            `img`,
                            {
                              src: e.imageUrl,
                              alt: e.altText,
                              class: `mx-auto w-full max-w-[200px] rounded-xl ring-1 ring-border`
                            },
                            null,
                            8,
                            h
                          )
                        ])
                      )
                    ),
                    128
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
export { g as default };
