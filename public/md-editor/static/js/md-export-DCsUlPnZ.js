import { r as e } from './md-translate-DSI2C-kH.js';
import {
  a as t,
  d as n,
  i as r,
  l as i,
  n as a,
  o,
  t as s,
  u as c
} from './md-ui-DJckfwlJ.js';
import { n as l } from './md-post-ws792sXI.js';
import { n as u } from './md-vendor_vue-CF0U36Rj.js';
import { t as d } from './md-markdown-DIS9UvXx.js';
import { n as f } from './md-lib-D7BV6VKb.js';
var p = u(`export`, () => {
  let u = l(),
    p = s();
  return {
    editorContent2HTML: () => n(),
    exportEditorContent2HTML: async () => {
      let e = u.currentPost;
      e && (await i(e.title));
    },
    exportEditorContent2PureHTML: (e) => {
      let t = u.currentPost;
      t && c(e, t.title);
    },
    downloadAsCardImage: async () => {
      let e = u.currentPost;
      e && (await t(e.title, { previewDevice: p.previewDevice }));
    },
    downloadAsSegmentedImages: async (t = a) => {
      let n = u.currentPost;
      if (!n) return;
      let i = f.loading(e(`store.png.segmentsStart`));
      try {
        let a = await r(n.title, {
          previewDevice: p.previewDevice,
          maxSegmentHeight: t,
          onProgress: (t, n) => {
            f.loading(e(`store.png.segmentsProgress`, { done: t, total: n }), {
              id: i
            });
          }
        });
        a === 0
          ? f.error(e(`store.png.segmentsEmpty`), { id: i })
          : f.success(e(`store.png.segmentsDone`, { count: a }), { id: i });
      } catch (t) {
        let n = t instanceof Error ? t.message : String(t);
        f.error(e(`store.png.segmentsFailed`, { message: n }), { id: i });
      }
    },
    exportEditorContent2PDF: async (e) => {
      let t = u.currentPost;
      t && (await o(t.title, e));
    },
    exportEditorContent2MD: (e) => {
      let t = u.currentPost;
      t && d(e, t.title);
    }
  };
});
export { p as t };
