import { S as e, v as t } from './md-Teleport-pGZMMRTw.js';
import { n } from './md-utils-Buq_bOOn.js';
import { t as r } from './md-Collection-EKLtM0z5.js';
import {
  a as i,
  i as a,
  n as o,
  r as s
} from './md-RovingFocusGroup-Dqw1od93.js';
import {
  C as c,
  F as l,
  Q as u,
  R as d,
  T as f,
  V as p,
  W as m,
  _ as h,
  ht as g,
  tt as _,
  xt as v,
  y,
  z as b
} from './md-vendor_vue-CF0U36Rj.js';
import { g as x } from './md-vendor_vueuse-CwiAAC_a.js';
var S = f({
  __name: `RovingFocusItem`,
  props: {
    tabStopId: { type: String, required: !1 },
    focusable: { type: Boolean, required: !1, default: !0 },
    active: { type: Boolean, required: !1 },
    allowShiftKey: { type: Boolean, required: !1 },
    asChild: { type: Boolean, required: !1 },
    as: { type: null, required: !1, default: `span` }
  },
  setup(f) {
    let S = f,
      C = o(),
      w = t(),
      T = h(() => S.tabStopId || w),
      E = h(() => C.currentTabStopId.value === T.value),
      { getItems: D, CollectionItem: O } = r();
    d(() => {
      S.focusable && C.onFocusableItemAdd();
    }),
      b(() => {
        S.focusable && C.onFocusableItemRemove();
      }),
      u(
        () => S.focusable,
        (e, t) => {
          e !== t && (e ? C.onFocusableItemAdd() : C.onFocusableItemRemove());
        }
      );
    function k(e) {
      if (e.defaultPrevented) return;
      if (e.key === `Tab` && e.shiftKey) {
        C.onItemShiftTab();
        return;
      }
      if (e.target !== e.currentTarget) return;
      let t = a(e, C.orientation.value, C.dir.value);
      if (t !== void 0) {
        if (
          e.metaKey ||
          e.ctrlKey ||
          e.altKey ||
          (!S.allowShiftKey && e.shiftKey)
        )
          return;
        e.preventDefault();
        let n = [
          ...D()
            .map((e) => e.ref)
            .filter((e) => e.dataset.disabled !== ``)
        ];
        if (t === `last`) n.reverse();
        else if (t === `prev` || t === `next`) {
          t === `prev` && n.reverse();
          let r = n.indexOf(e.currentTarget);
          n = C.loop.value ? i(n, r + 1) : n.slice(r + 1);
        }
        l(() => s(n));
      }
    }
    let { forwardRef: A, currentElement: j } = e(),
      M = g();
    u(
      j,
      (e) => {
        M.value = e;
      },
      { immediate: !0, flush: `post` }
    ),
      x(M, `keydown`, k);
    function N(e) {
      M.value = e.currentTarget;
    }
    return (e, t) => (
      p(),
      y(v(O), null, {
        default: _(() => [
          c(
            v(n),
            {
              ref: v(A),
              tabindex: E.value ? 0 : -1,
              'data-orientation': v(C).orientation.value,
              'data-active': f.active ? `` : void 0,
              'data-disabled': f.focusable ? void 0 : ``,
              as: f.as,
              'as-child': f.asChild,
              onMousedown: (t[0] ||= (e) => {
                f.focusable ? v(C).onItemFocus(T.value) : e.preventDefault();
              }),
              onFocus: (t[1] ||= (e) => v(C).onItemFocus(T.value)),
              onFocusin: N
            },
            { default: _(() => [m(e.$slots, `default`)]), _: 3 },
            8,
            [
              `tabindex`,
              `data-orientation`,
              `data-active`,
              `data-disabled`,
              `as`,
              `as-child`
            ]
          )
        ]),
        _: 3
      })
    );
  }
});
export { S as t };
