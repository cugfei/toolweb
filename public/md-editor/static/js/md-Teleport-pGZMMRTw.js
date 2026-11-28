import {
  $ as e,
  A as t,
  B as n,
  Dt as r,
  E as i,
  F as a,
  H as o,
  O as s,
  Q as c,
  St as l,
  T as u,
  Tt as d,
  V as f,
  W as p,
  Y as m,
  _ as h,
  _t as g,
  b as _,
  bt as ee,
  dt as v,
  m as te,
  pt as y,
  tt as b,
  vt as ne,
  xt as x,
  y as S,
  yt as C,
  z as re
} from './md-vendor_vue-CF0U36Rj.js';
import { i as ie, n as ae } from './md-utils-Buq_bOOn.js';
import {
  C as w,
  S as oe,
  _ as se,
  g as ce,
  h as T,
  k as le,
  m as ue,
  p as de,
  w as E,
  x as fe
} from './md-vendor_vueuse-CwiAAC_a.js';
function D(e, n) {
  let r = typeof e == `string` && !n ? `${e}Context` : n,
    i = Symbol(r);
  return [
    (n) => {
      let r = t(i, n);
      if (r || r === null) return r;
      throw Error(
        `Injection \`${i.toString()}\` not found. Component must be used within ${
          Array.isArray(e)
            ? `one of the following components: ${e.join(`, `)}`
            : `\`${e}\``
        }`
      );
    },
    (e) => (o(i, e), e)
  ];
}
function O() {
  let e = document.activeElement;
  if (e == null) return null;
  for (
    ;
    e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null;

  )
    e = e.shadowRoot.activeElement;
  return e;
}
function k(e, t, n) {
  let r = n.originalEvent.target,
    i = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: n });
  t && r.addEventListener(e, t, { once: !0 }), r.dispatchEvent(i);
}
var [A, pe] = D(`ConfigProvider`),
  j = new WeakMap();
function me(e, t) {
  let n = j.get(e);
  n ||
    ((n = { owners: new Set(), original: e.body.style.pointerEvents }),
    j.set(e, n)),
    n.owners.add(t),
    (e.body.style.pointerEvents = `none`);
}
function M(e, t) {
  let n = j.get(e);
  n?.owners.delete(t) &&
    n.owners.size === 0 &&
    (j.delete(e), (e.body.style.pointerEvents = n.original));
}
function N(e) {
  if (typeof e != `object` || !e) return !1;
  let t = Object.getPrototypeOf(e);
  return (t !== null &&
    t !== Object.prototype &&
    Object.getPrototypeOf(t) !== null) ||
    Symbol.iterator in e
    ? !1
    : Symbol.toStringTag in e
      ? Object.prototype.toString.call(e) === `[object Module]`
      : !0;
}
function P(e, t, n = `.`, r) {
  if (!N(t)) return P(e, {}, n, r);
  let i = { ...t };
  for (let t of Object.keys(e)) {
    if (t === `__proto__` || t === `constructor`) continue;
    let a = e[t];
    a != null &&
      ((r && r(i, t, a, n)) ||
        (i[t] =
          Array.isArray(a) && Array.isArray(i[t])
            ? [...a, ...i[t]]
            : N(a) && N(i[t])
              ? P(a, i[t], (n ? `${n}.` : ``) + t.toString(), r)
              : a));
  }
  return i;
}
function he(e) {
  return (...t) => t.reduce((t, n) => P(t, n, ``, e), {});
}
var F = he(),
  I = Symbol(`useBodyScrollLock`),
  ge = oe(() => {
    let e = y(new Map()),
      t = y(),
      n = h(() => {
        for (let t of e.value.values()) if (t) return !0;
        return !1;
      }),
      r = A({ scrollBody: y(!0) }),
      i = null,
      o = () => {
        (document.body.style.paddingRight = ``),
          (document.body.style.marginRight = ``),
          M(document, I),
          document.documentElement.style.removeProperty(`--scrollbar-width`),
          (document.body.style.overflow = t.value ?? ``),
          E && i?.(),
          (t.value = void 0);
      };
    return (
      c(
        n,
        (e, s) => {
          if (!w) return;
          if (!e) {
            s && o();
            return;
          }
          t.value === void 0 && (t.value = document.body.style.overflow);
          let c = window.innerWidth - document.documentElement.clientWidth,
            l = { padding: c, margin: 0 },
            u = r.scrollBody?.value
              ? typeof r.scrollBody.value == `object`
                ? F(
                    {
                      padding:
                        r.scrollBody.value.padding === !0
                          ? c
                          : r.scrollBody.value.padding,
                      margin:
                        r.scrollBody.value.margin === !0
                          ? c
                          : r.scrollBody.value.margin
                    },
                    l
                  )
                : l
              : { padding: 0, margin: 0 };
          c > 0 &&
            ((document.body.style.paddingRight =
              typeof u.padding == `number`
                ? `${u.padding}px`
                : String(u.padding)),
            (document.body.style.marginRight =
              typeof u.margin == `number` ? `${u.margin}px` : String(u.margin)),
            document.documentElement.style.setProperty(
              `--scrollbar-width`,
              `${c}px`
            ),
            (document.body.style.overflow = `hidden`)),
            E && (i = ce(document, `touchmove`, (e) => ve(e), { passive: !1 })),
            a(() => {
              n.value &&
                (me(document, I), (document.body.style.overflow = `hidden`));
            });
        },
        { immediate: !0, flush: `sync` }
      ),
      e
    );
  });
function _e(e) {
  let t = Math.random().toString(36).substring(2, 7),
    n = ge();
  n.value.set(t, e ?? !1);
  let r = h({ get: () => n.value.get(t) ?? !1, set: (e) => n.value.set(t, e) });
  return (
    le(() => {
      n.value.delete(t);
    }),
    r
  );
}
function L(e) {
  let t = window.getComputedStyle(e);
  if (
    t.overflowX === `scroll` ||
    t.overflowY === `scroll` ||
    (t.overflowX === `auto` && e.clientWidth < e.scrollWidth) ||
    (t.overflowY === `auto` && e.clientHeight < e.scrollHeight)
  )
    return !0;
  {
    let t = e.parentNode;
    return !(t instanceof Element) || t.tagName === `BODY` ? !1 : L(t);
  }
}
function ve(e) {
  let t = e || window.event,
    n = t.target;
  return n instanceof Element && L(n)
    ? !1
    : t.touches.length > 1 ||
        (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
function R(e) {
  let t = i(),
    n = t?.type.emits,
    a = {};
  return (
    n?.length ||
      console.warn(
        `No emitted event found. Please check component: ${t?.type.__name}`
      ),
    n?.forEach((t) => {
      a[r(l(t))] = (...n) => e(t, ...n);
    }),
    a
  );
}
function z() {
  let e = i(),
    t = y(),
    r = h(() => a());
  n(() => {
    r.value !== a() && ee(t);
  });
  function a() {
    return t.value &&
      `$el` in t.value &&
      [`#text`, `#comment`].includes(t.value.$el.nodeName)
      ? t.value.$el.nextElementSibling
      : T(t);
  }
  let o = Object.assign({}, e.exposed),
    s = {};
  for (let t in e.props)
    Object.defineProperty(s, t, {
      enumerable: !0,
      configurable: !0,
      get: () => e.props[t]
    });
  if (Object.keys(o).length > 0)
    for (let e in o)
      Object.defineProperty(s, e, {
        enumerable: !0,
        configurable: !0,
        get: () => o[e]
      });
  Object.defineProperty(s, '$el', {
    enumerable: !0,
    configurable: !0,
    get: () => e.vnode.el
  }),
    (e.exposed = s);
  function c(n) {
    if (
      ((t.value = n),
      n &&
        (Object.defineProperty(s, '$el', {
          enumerable: !0,
          configurable: !0,
          get: () => (n instanceof Element ? n : n.$el)
        }),
        !(n instanceof Element) && !Object.hasOwn(n, `$el`)))
    ) {
      let t = n.$.exposed,
        r = Object.assign({}, s);
      for (let e in t)
        Object.defineProperty(r, e, {
          enumerable: !0,
          configurable: !0,
          get: () => t[e]
        });
      e.exposed = r;
    }
  }
  return { forwardRef: c, currentRef: t, currentElement: r };
}
function B(e) {
  let t = i(),
    n = Object.keys(t?.type.props ?? {}).reduce((e, n) => {
      let r = (t?.type.props[n]).default;
      return r !== void 0 && (e[n] = r), e;
    }, {}),
    r = g(e);
  return h(() => {
    let e = {},
      i = t?.vnode.props ?? {};
    return (
      Object.keys(i).forEach((t) => {
        e[l(t)] = i[t];
      }),
      Object.keys({ ...n, ...e }).reduce(
        (e, t) => (r.value[t] !== void 0 && (e[t] = r.value[t]), e),
        {}
      )
    );
  });
}
function ye(e, t) {
  let n = B(e),
    r = t ? R(t) : {};
  return h(() => ({ ...n.value, ...r }));
}
var be = function (e) {
    return typeof document > `u`
      ? null
      : (Array.isArray(e) ? e[0] : e).ownerDocument.body;
  },
  V = new WeakMap(),
  H = new WeakMap(),
  U = {},
  W = 0,
  G = function (e) {
    return e && (e.host || G(e.parentNode));
  },
  xe = function (e, t) {
    return t
      .map(function (t) {
        if (e.contains(t)) return t;
        var n = G(t);
        return n && e.contains(n)
          ? n
          : (console.error(
              `aria-hidden`,
              t,
              `in not contained inside`,
              e,
              `. Doing nothing`
            ),
            null);
      })
      .filter(function (e) {
        return !!e;
      });
  },
  Se = function (e, t, n, r) {
    var i = xe(t, Array.isArray(e) ? e : [e]);
    U[n] || (U[n] = new WeakMap());
    var a = U[n],
      o = [],
      s = new Set(),
      c = new Set(i),
      l = function (e) {
        e && !s.has(e) && (s.add(e), l(e.parentNode));
      };
    i.forEach(l);
    var u = function (e) {
      e &&
        !c.has(e) &&
        Array.prototype.forEach.call(e.children, function (e) {
          if (s.has(e)) u(e);
          else
            try {
              var t = e.getAttribute(r),
                i = t !== null && t !== `false`,
                c = (V.get(e) || 0) + 1,
                l = (a.get(e) || 0) + 1;
              V.set(e, c),
                a.set(e, l),
                o.push(e),
                c === 1 && i && H.set(e, !0),
                l === 1 && e.setAttribute(n, `true`),
                i || e.setAttribute(r, `true`);
            } catch (t) {
              console.error(`aria-hidden: cannot operate on `, e, t);
            }
        });
    };
    return (
      u(t),
      s.clear(),
      W++,
      function () {
        o.forEach(function (e) {
          var t = V.get(e) - 1,
            i = a.get(e) - 1;
          V.set(e, t),
            a.set(e, i),
            t || (H.has(e) || e.removeAttribute(r), H.delete(e)),
            i || e.removeAttribute(n);
        }),
          W--,
          W ||
            ((V = new WeakMap()),
            (V = new WeakMap()),
            (H = new WeakMap()),
            (U = {}));
      }
    );
  },
  Ce = function (e, t, n) {
    n === void 0 && (n = `data-aria-hidden`);
    var r = Array.from(Array.isArray(e) ? e : [e]),
      i = t || be(e);
    return i
      ? (r.push.apply(r, Array.from(i.querySelectorAll(`[aria-live], script`))),
        Se(r, i, n, `aria-hidden`))
      : function () {
          return null;
        };
  };
function we(e) {
  let t;
  c(
    () => T(e),
    (e) => {
      let n = !1;
      try {
        n = !!e?.closest(`[popover]:not(:popover-open)`);
      } catch {}
      e && !n ? (t = Ce(e)) : t && t();
    }
  ),
    re(() => {
      t && t();
    });
}
function Te(e, t = `reka`) {
  if (e) return e;
  let n,
    r = A({ useId: void 0 });
  return (n = r.useId ? r.useId() : m?.()), t ? `${t}-${n}` : n;
}
function Ee(e, t) {
  let n = y(e);
  function r(e) {
    return t[n.value][e] ?? n.value;
  }
  return {
    state: n,
    dispatch: (e) => {
      n.value = r(e);
    }
  };
}
function De(e, t) {
  let n = y({}),
    r = y(`none`),
    i = y(e),
    o = e.value ? `mounted` : `unmounted`,
    s,
    l = t.value?.ownerDocument.defaultView ?? de,
    { state: u, dispatch: d } = Ee(o, {
      mounted: { UNMOUNT: `unmounted`, ANIMATION_OUT: `unmountSuspended` },
      unmountSuspended: { MOUNT: `mounted`, ANIMATION_END: `unmounted` },
      unmounted: { MOUNT: `mounted` }
    }),
    f = (e) => {
      if (w) {
        let n = new CustomEvent(e, { bubbles: !1, cancelable: !1 });
        t.value?.dispatchEvent(n);
      }
    };
  c(
    e,
    async (e, i) => {
      let o = i !== e;
      if ((await a(), o)) {
        let a = r.value,
          o = K(t.value);
        e
          ? (d(`MOUNT`), f(`enter`), o === `none` && f(`after-enter`))
          : o === `none` || o === `undefined` || n.value?.display === `none`
            ? (d(`UNMOUNT`), f(`leave`), f(`after-leave`))
            : i && a !== o
              ? (d(`ANIMATION_OUT`), f(`leave`))
              : (d(`UNMOUNT`), f(`after-leave`));
      }
    },
    { immediate: !0 }
  );
  let p = (e) => {
      if (e.target !== t.value) return;
      let n = K(t.value),
        r = n.includes(CSS.escape(e.animationName)),
        a = u.value === `mounted` ? `enter` : `leave`;
      if (r && (f(`after-${a}`), d(`ANIMATION_END`), !i.value)) {
        let e = t.value.style.animationFillMode;
        (t.value.style.animationFillMode = `forwards`),
          (s = l?.setTimeout(() => {
            t.value?.style.animationFillMode === `forwards` &&
              (t.value.style.animationFillMode = e);
          }));
      }
      n === `none` && d(`ANIMATION_END`);
    },
    m = (e) => {
      e.target === t.value && (r.value = K(t.value));
    },
    g = c(
      t,
      (e, t) => {
        e
          ? ((n.value = getComputedStyle(e)),
            e.addEventListener(`animationstart`, m),
            e.addEventListener(`animationcancel`, p),
            e.addEventListener(`animationend`, p))
          : (d(`ANIMATION_END`),
            s !== void 0 && l?.clearTimeout(s),
            t?.removeEventListener(`animationstart`, m),
            t?.removeEventListener(`animationcancel`, p),
            t?.removeEventListener(`animationend`, p));
      },
      { immediate: !0 }
    ),
    _ = c(u, () => {
      let e = K(t.value);
      r.value = u.value === `mounted` ? e : `none`;
    });
  return (
    re(() => {
      g(),
        _(),
        t.value &&
          (t.value.removeEventListener(`animationstart`, m),
          t.value.removeEventListener(`animationcancel`, p),
          t.value.removeEventListener(`animationend`, p)),
        s !== void 0 && l?.clearTimeout(s);
    }),
    { isPresent: h(() => [`mounted`, `unmountSuspended`].includes(u.value)) }
  );
}
function K(e) {
  return (e && getComputedStyle(e).animationName) || `none`;
}
var Oe = u({
    name: `Presence`,
    props: {
      present: { type: Boolean, required: !0 },
      forceMount: { type: Boolean }
    },
    slots: {},
    setup(e, { slots: t, expose: n }) {
      let { present: r, forceMount: a } = ne(e),
        o = y(),
        { isPresent: c } = De(r, o);
      n({ present: c });
      let l = t.default({ present: c.value });
      l = ie(l || []);
      let u = i();
      if (l && l?.length > 1) {
        let e = u?.parent?.type.name
          ? `<${u.parent.type.name} />`
          : `component`;
        throw Error(
          [
            `Detected an invalid children for \`${e}\` for  \`Presence\` component.`,
            ``,
            'Note: Presence works similarly to `v-if` directly, but it waits for animation/transition to finished before unmounting. So it expect only one direct child of valid VNode type.',
            `You can apply a few solutions:`,
            [
              'Provide a single child element so that `presence` directive attach correctly.',
              `Ensure the first child is an actual element instead of a raw text node or comment node.`
            ].map((e) => `  - ${e}`).join(`
`)
          ].join(`
`)
        );
      }
      return () =>
        a.value || r.value || c.value
          ? s(t.default({ present: c.value })[0], {
              ref: (e) => {
                let t = T(e);
                return (
                  t?.hasAttribute === void 0 ||
                    (t?.hasAttribute(`data-reka-popper-content-wrapper`)
                      ? (o.value = t.firstElementChild)
                      : (o.value = t)),
                  t
                );
              }
            })
          : null;
    }
  }),
  ke = `dismissableLayer.pointerDownOutside`,
  Ae = `dismissableLayer.focusOutside`;
function je(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e.ownerDocument?.defaultView;
  return (
    (typeof Element < `u` && e instanceof Element) ||
    (!!t && e instanceof t.Element)
  );
}
function q(e, t) {
  if (!je(t)) return !1;
  if (e.contains(t)) return !0;
  let n = t.closest(`[data-dismissable-layer]`),
    r =
      e.dataset.dismissableLayer === ``
        ? e
        : e.querySelector(`[data-dismissable-layer]`),
    i = Array.from(
      e.ownerDocument.querySelectorAll(`[data-dismissable-layer]`)
    );
  return !!(n && (r === n || i.indexOf(r) < i.indexOf(n)));
}
function Me(t, n, r = !0) {
  let i = y(!1),
    a = y(() => {});
  return (
    e((e) => {
      if (!w || !C(r)) return;
      let o = n?.value?.ownerDocument ?? globalThis.document,
        s = async (e) => {
          let r = e.target;
          if (n?.value && r) {
            if (q(n.value, r))
              o.removeEventListener(`click`, a.value), (i.value = !1);
            else {
              if (e.target && !i.value) {
                let n = { originalEvent: e };
                function r() {
                  k(ke, t, n);
                }
                e.pointerType === `touch`
                  ? (o.removeEventListener(`click`, a.value),
                    (a.value = r),
                    o.addEventListener(`click`, a.value, { once: !0 }))
                  : r();
              } else o.removeEventListener(`click`, a.value);
              i.value = !1;
            }
          }
        },
        c = window.setTimeout(() => {
          o.addEventListener(`pointerdown`, s);
        }, 0);
      e(() => {
        window.clearTimeout(c),
          o.removeEventListener(`pointerdown`, s),
          o.removeEventListener(`click`, a.value);
      });
    }),
    {
      onPointerDownCapture: () => {
        C(r) && (i.value = !0);
      }
    }
  );
}
function Ne(t, n, r = !0) {
  let i = y(!1);
  return (
    e((e) => {
      if (!w || !C(r)) return;
      let o = n?.value?.ownerDocument ?? globalThis.document,
        s = async (e) => {
          if (!n?.value) return;
          await a(), await a();
          let r = e.target;
          n.value &&
            r &&
            !q(n.value, r) &&
            e.target &&
            !i.value &&
            k(Ae, t, { originalEvent: e });
        };
      o.addEventListener(`focusin`, s),
        e(() => o.removeEventListener(`focusin`, s));
    }),
    {
      onFocusCapture: () => {
        C(r) && (i.value = !0);
      },
      onBlurCapture: () => {
        C(r) && (i.value = !1);
      }
    }
  );
}
var J = v({
    layersRoot: new Set(),
    layersWithOutsidePointerEventsDisabled: new Set(),
    branches: new Set()
  }),
  Pe = u({
    __name: `DismissableLayer`,
    props: {
      disableOutsidePointerEvents: { type: Boolean, required: !1, default: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 },
      present: { type: Boolean, required: !1, default: !0 }
    },
    emits: [
      `escapeKeyDown`,
      `pointerDownOutside`,
      `focusOutside`,
      `interactOutside`,
      `dismiss`
    ],
    setup(t, { emit: n }) {
      let r = t,
        i = n,
        { forwardRef: o, currentElement: s } = z(),
        l = h(() => s.value?.ownerDocument ?? globalThis.document),
        u = h(() => J.layersRoot),
        m = h(() => (s.value ? Array.from(u.value).indexOf(s.value) : -1)),
        g = h(() => J.layersWithOutsidePointerEventsDisabled.size > 0),
        _ = h(() => {
          let e = Array.from(u.value),
            [t] = [...J.layersWithOutsidePointerEventsDisabled].slice(-1),
            n = e.indexOf(t);
          return m.value >= n;
        }),
        ee = Me(
          async (e) => {
            let t = [...J.branches].some((t) => t?.contains(e.target));
            r.present &&
              _.value &&
              !t &&
              (i(`pointerDownOutside`, e),
              i(`interactOutside`, e),
              await a(),
              e.defaultPrevented || i(`dismiss`));
          },
          s,
          () => r.present
        ),
        v = Ne((e) => {
          let t = [...J.branches].some((t) => t?.contains(e.target));
          r.present &&
            !t &&
            (i(`focusOutside`, e),
            i(`interactOutside`, e),
            e.defaultPrevented || i(`dismiss`));
        }, s);
      return (
        ue(
          `Escape`,
          (e) => {
            r.present &&
              m.value === u.value.size - 1 &&
              (i(`escapeKeyDown`, e), e.defaultPrevented || i(`dismiss`));
          },
          { target: () => l.value?.defaultView ?? globalThis.window }
        ),
        c(
          [s, () => r.disableOutsidePointerEvents, () => r.present],
          ([e, t, n], r, i) => {
            if (e && n && t) {
              let t = e.ownerDocument;
              me(t, e),
                J.layersWithOutsidePointerEventsDisabled.add(e),
                i(() => {
                  J.layersWithOutsidePointerEventsDisabled.delete(e), M(t, e);
                });
            }
          },
          { immediate: !0 }
        ),
        c(
          [s, () => r.present],
          ([e, t], n, r) => {
            e &&
              t &&
              (u.value.add(e),
              r(() => {
                u.value.delete(e);
              }));
          },
          { immediate: !0 }
        ),
        e((e) => {
          e(() => {
            s.value &&
              (u.value.delete(s.value),
              J.layersWithOutsidePointerEventsDisabled.delete(s.value));
          });
        }),
        (e, n) => (
          f(),
          S(
            x(ae),
            {
              ref: x(o),
              'as-child': t.asChild,
              as: t.as,
              'data-dismissable-layer': ``,
              style: d({
                pointerEvents: g.value ? (_.value ? `auto` : `none`) : void 0
              }),
              onFocusCapture: x(v).onFocusCapture,
              onBlurCapture: x(v).onBlurCapture,
              onPointerdownCapture: x(ee).onPointerDownCapture
            },
            { default: b(() => [p(e.$slots, `default`)]), _: 3 },
            8,
            [
              `as-child`,
              `as`,
              `style`,
              `onFocusCapture`,
              `onBlurCapture`,
              `onPointerdownCapture`
            ]
          )
        )
      );
    }
  }),
  Fe = fe(() => y([]));
function Ie() {
  let e = Fe();
  return {
    add(t) {
      let n = e.value[0];
      t !== n && n?.pause(), (e.value = Y(e.value, t)), e.value.unshift(t);
    },
    remove(t) {
      (e.value = Y(e.value, t)), e.value[0]?.resume();
    }
  };
}
function Y(e, t) {
  let n = [...e],
    r = n.indexOf(t);
  return r !== -1 && n.splice(r, 1), n;
}
var X = `focusScope.autoFocusOnMount`,
  Z = `focusScope.autoFocusOnUnmount`,
  Le = { bubbles: !1, cancelable: !0 };
function Re(e, t) {
  let n = t;
  for (; n; ) {
    if (e.contains(n)) return !0;
    n = n.getRootNode().host ?? null;
  }
  return !1;
}
function ze(e, { select: t = !1 } = {}) {
  let n = O();
  for (let r of e) if ((Q(r, { select: t }), O() !== n)) return !0;
}
function Be(e) {
  let t = Ve(e);
  return [He(t, e), He(t.reverse(), e)];
}
function Ve(e) {
  let t = [],
    n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
      acceptNode: (e) => {
        let t = e.tagName === `INPUT` && e.type === `hidden`;
        return e.disabled || e.hidden || t
          ? NodeFilter.FILTER_SKIP
          : e.tabIndex >= 0
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_SKIP;
      }
    });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return t.sort((e, t) =>
    e.tabIndex === t.tabIndex
      ? 0
      : e.tabIndex === 0
        ? 1
        : t.tabIndex === 0
          ? -1
          : e.tabIndex - t.tabIndex
  );
}
function He(e, t) {
  for (let n of e) if (!Ue(n, { upTo: t })) return n;
}
function Ue(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === `hidden`) return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === `none`) return !0;
    e = e.parentElement;
  }
  return !1;
}
function We(e) {
  return e instanceof HTMLInputElement && `select` in e;
}
function Q(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    let n = O();
    e.focus({ preventScroll: !0 }), e !== n && We(e) && t && e.select();
  }
}
var Ge = u({
    __name: `FocusScope`,
    props: {
      loop: { type: Boolean, required: !1, default: !1 },
      trapped: { type: Boolean, required: !1, default: !1 },
      present: { type: Boolean, required: !1, default: !0 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 }
    },
    emits: [`mountAutoFocus`, `unmountAutoFocus`],
    setup(t, { emit: n }) {
      let r = t,
        i = n,
        { currentRef: o, currentElement: s } = z(),
        l = y(null),
        u = Ie(),
        d = v({
          paused: !1,
          pause() {
            this.paused = !0;
          },
          resume() {
            this.paused = !1;
          }
        });
      e((e) => {
        if (!w) return;
        let t = s.value;
        if (!r.trapped) return;
        let n = t?.ownerDocument ?? document,
          i = t ? t.getRootNode() : n;
        function a(e) {
          if (d.paused || !t) return;
          let n = e.target;
          t.contains(n) ? (l.value = n) : Q(l.value, { select: !0 });
        }
        function o(e) {
          if (d.paused || !t) return;
          let n = e.relatedTarget;
          n !== null && (t.contains(n) || Q(l.value, { select: !0 }));
        }
        function c(e) {
          let n = l.value;
          if (n === null || !e.some((e) => e.removedNodes.length > 0)) return;
          let r = O();
          (r && t.contains(r)) || t.contains(n) || Q(t);
        }
        function u(e) {
          if (d.paused || !t) return;
          let n = e.composedPath()[0];
          Re(t, n) || Q(l.value, { select: !0 });
        }
        i.addEventListener(`focusin`, a),
          i.addEventListener(`focusout`, o),
          i !== n && n.addEventListener(`focusin`, u);
        let f = new MutationObserver(c);
        t && f.observe(t, { childList: !0, subtree: !0 }),
          e(() => {
            i.removeEventListener(`focusin`, a),
              i.removeEventListener(`focusout`, o),
              i !== n && n.removeEventListener(`focusin`, u),
              f.disconnect();
          });
      });
      function m(e, t) {
        let n = new CustomEvent(X, Le),
          r = (e) => i(`mountAutoFocus`, e);
        e.addEventListener(X, r),
          e.dispatchEvent(n),
          e.removeEventListener(X, r),
          n.defaultPrevented || (ze(Ve(e), { select: !0 }), O() === t && Q(e));
      }
      e(async (e) => {
        let t = s.value;
        if ((await a(), !t)) return;
        r.present !== !1 && u.add(d);
        let n = O();
        !t.contains(n) && r.present !== !1 && m(t, n),
          e(() => {
            let e = new CustomEvent(Z, Le),
              r = (e) => {
                i(`unmountAutoFocus`, e);
              };
            t.addEventListener(Z, r),
              t.dispatchEvent(e),
              t.setAttribute(`data-focus-scope-unmounting`, ``),
              setTimeout(() => {
                e.defaultPrevented || Q(n ?? document.body, { select: !0 }),
                  t.removeEventListener(Z, r),
                  u.remove(d),
                  t.removeAttribute(`data-focus-scope-unmounting`);
              }, 0);
          });
      }),
        c(
          () => r.present,
          async (e, t) => {
            if (!w) return;
            if (e === !1 && t === !0) {
              u.remove(d);
              return;
            }
            if (e !== !0 || t !== !1) return;
            u.add(d), await a();
            let n = s.value;
            if (!n) return;
            let r = O();
            n.contains(r) || m(n, r);
          }
        );
      function h(e) {
        if ((!r.loop && !r.trapped) || d.paused) return;
        let t = e.key === `Tab` && !e.altKey && !e.ctrlKey && !e.metaKey,
          n = O();
        if (t && n) {
          let t = e.currentTarget,
            [i, a] = Be(t);
          i && a
            ? !e.shiftKey && n === a
              ? (e.preventDefault(), r.loop && Q(i, { select: !0 }))
              : e.shiftKey &&
                n === i &&
                (e.preventDefault(), r.loop && Q(a, { select: !0 }))
            : n === t && e.preventDefault();
        }
      }
      return (e, n) => (
        f(),
        S(
          x(ae),
          {
            ref_key: `currentRef`,
            ref: o,
            tabindex: `-1`,
            'as-child': t.asChild,
            as: t.as,
            onKeydown: h
          },
          { default: b(() => [p(e.$slots, `default`)]), _: 3 },
          8,
          [`as-child`, `as`]
        )
      );
    }
  }),
  Ke = `menu.itemSelect`,
  $ = [`Enter`, ` `],
  qe = [`ArrowDown`, `PageUp`, `Home`],
  Je = [`ArrowUp`, `PageDown`, `End`],
  Ye = [...qe, ...Je],
  Xe = { ltr: [...$, `ArrowRight`], rtl: [...$, `ArrowLeft`] },
  Ze = { ltr: [`ArrowLeft`], rtl: [`ArrowRight`] };
function Qe(e) {
  return e ? `open` : `closed`;
}
function $e(e) {
  return e === `indeterminate`;
}
function et(e) {
  return $e(e) ? `indeterminate` : e ? `checked` : `unchecked`;
}
function tt(e) {
  let { onEntryFocus: t, onEntryFocusOnce: n, ...r } = e;
  return r;
}
function nt(e) {
  let t = O();
  for (let n of e) if (n === t || (n.focus(), O() !== t)) return;
}
function rt(e, t) {
  let { x: n, y: r } = e,
    i = !1;
  for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
    let o = t[e].x,
      s = t[e].y,
      c = t[a].x,
      l = t[a].y;
    s > r != l > r && n < ((c - o) * (r - s)) / (l - s) + o && (i = !i);
  }
  return i;
}
function it(e, t) {
  return t ? rt({ x: e.clientX, y: e.clientY }, t) : !1;
}
function at(e) {
  return e.pointerType === `mouse`;
}
var ot = u({
  __name: `Teleport`,
  props: {
    to: { type: null, required: !1 },
    disabled: { type: Boolean, required: !1 },
    defer: { type: Boolean, required: !1 },
    forceMount: { type: Boolean, required: !1 }
  },
  setup(e) {
    let t = e,
      n = A({}),
      r = h(() => t.to ?? n.teleportTo?.value ?? `body`),
      i = se();
    return (t, n) =>
      x(i) || e.forceMount
        ? (f(),
          S(
            te,
            { key: 0, to: r.value, disabled: e.disabled, defer: e.defer },
            [p(t.$slots, `default`)],
            8,
            [`to`, `disabled`, `defer`]
          ))
        : _(`v-if`, !0);
  }
});
export {
  R as C,
  k as D,
  A as E,
  O,
  z as S,
  F as T,
  Oe as _,
  $ as a,
  ye as b,
  nt as c,
  $e as d,
  at as f,
  Pe as g,
  Ge as h,
  Je as i,
  D as k,
  et as l,
  tt as m,
  Ye as n,
  Ze as o,
  it as p,
  Ke as r,
  Xe as s,
  ot as t,
  Qe as u,
  Te as v,
  _e as w,
  B as x,
  we as y
};
