import {
  $ as e,
  A as t,
  E as n,
  F as r,
  L as i,
  Q as a,
  R as o,
  _ as s,
  _t as c,
  at as l,
  ct as u,
  dt as d,
  ft as f,
  gt as p,
  ht as m,
  it as h,
  k as g,
  mt as _,
  ot as v,
  pt as y,
  st as b,
  ut as x,
  vt as S,
  xt as C,
  yt as w
} from './md-vendor_vue-CF0U36Rj.js';
function T(e, t) {
  return v() ? (x(e, t), !0) : !1;
}
function E() {
  let e = new Set(),
    t = (t) => {
      e.delete(t);
    };
  return {
    on: (n) => {
      e.add(n);
      let r = () => t(n);
      return T(r), { off: r };
    },
    off: t,
    trigger: (...t) => Promise.all(Array.from(e).map((e) => e(...t))),
    clear: () => {
      e.clear();
    }
  };
}
function D(e) {
  let t = !1,
    n,
    r = l(!0);
  return (...i) => ((t ||= ((n = r.run(() => e(...i))), !0)), n);
}
var O = typeof window < `u` && typeof document < `u`;
typeof WorkerGlobalScope < `u` && globalThis instanceof WorkerGlobalScope;
var k = (e) => e !== void 0,
  ee = Object.prototype.toString,
  A = (e) => ee.call(e) === `[object Object]`,
  j = () => {},
  te = ne();
function ne() {
  var e, t;
  return (
    O &&
    !!((e = window) != null && (e = e.navigator) != null && e.userAgent) &&
    (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) ||
      (((t = window) == null || (t = t.navigator) == null
        ? void 0
        : t.maxTouchPoints) > 2 &&
        /iPad|Macintosh/.test(window?.navigator.userAgent)))
  );
}
function re(...e) {
  if (e.length !== 1) return c(...e);
  let t = e[0];
  return typeof t == `function` ? f(h(() => ({ get: t, set: j }))) : y(t);
}
function ie(e, t) {
  function n(...n) {
    return new Promise((r, i) => {
      Promise.resolve(
        e(() => t.apply(this, n), { fn: t, thisArg: this, args: n })
      )
        .then(r)
        .catch(i);
    });
  }
  return (
    `cancel` in e &&
      Object.assign(n, {
        cancel: e.cancel,
        flush: e.flush,
        isPending: e.isPending
      }),
    n
  );
}
var ae = (e) => e();
function oe(e = ae, t = {}) {
  let { initialState: n = `active` } = t,
    r = re(n === `active`);
  function i() {
    r.value = !1;
  }
  function a() {
    r.value = !0;
  }
  return {
    isActive: _(r),
    pause: i,
    resume: a,
    eventFilter: (...t) => {
      r.value && e(...t);
    }
  };
}
function M(e) {
  return Array.isArray(e) ? e : [e];
}
function se(e) {
  return e || n();
}
function ce(e) {
  if (!O) return e;
  let t = 0,
    n,
    r,
    i = () => {
      --t, r && t <= 0 && (r.stop(), (n = void 0), (r = void 0));
    };
  return (...a) => (
    (t += 1), r || ((r = l(!0)), (n = r.run(() => e(...a)))), T(i), n
  );
}
function le(e) {
  return u(e)
    ? d(
        new Proxy(
          {},
          {
            get(t, n, r) {
              return C(Reflect.get(e.value, n, r));
            },
            set(t, n, r) {
              return (
                u(e.value[n]) && !u(r)
                  ? (e.value[n].value = r)
                  : (e.value[n] = r),
                !0
              );
            },
            deleteProperty(t, n) {
              return Reflect.deleteProperty(e.value, n);
            },
            has(t, n) {
              return Reflect.has(e.value, n);
            },
            ownKeys() {
              return Object.keys(e.value);
            },
            getOwnPropertyDescriptor() {
              return { enumerable: !0, configurable: !0 };
            }
          }
        )
      )
    : d(e);
}
function ue(e) {
  return le(s(e));
}
function de(e, ...t) {
  let n = t.flat(),
    r = n[0];
  return ue(() =>
    Object.fromEntries(
      typeof r == `function`
        ? Object.entries(S(e)).filter(([e, t]) => !r(w(t), e))
        : Object.entries(S(e)).filter((e) => !n.includes(e[0]))
    )
  );
}
function fe(e, t = 1e4) {
  return h((n, r) => {
    let i = w(e),
      a,
      o = () =>
        setTimeout(() => {
          (i = w(e)), r();
        }, w(t));
    return (
      T(() => {
        clearTimeout(a);
      }),
      {
        get() {
          return n(), i;
        },
        set(e) {
          (i = e), r(), clearTimeout(a), (a = o());
        }
      }
    );
  });
}
function pe(e, t, n = {}) {
  let { eventFilter: r = ae, ...i } = n;
  return a(e, ie(r, t), i);
}
function N(e, t, n = {}) {
  let { eventFilter: r, initialState: i = `active`, ...a } = n,
    {
      eventFilter: o,
      pause: s,
      resume: c,
      isActive: l
    } = oe(r, { initialState: i });
  return {
    stop: pe(e, t, { ...a, eventFilter: o }),
    pause: s,
    resume: c,
    isActive: l
  };
}
function me(e, t, ...[n]) {
  let {
      flush: r = `sync`,
      deep: i = !1,
      immediate: a = !0,
      direction: o = `both`,
      transform: s = {}
    } = n || {},
    c = [],
    l = (`ltr` in s && s.ltr) || ((e) => e),
    u = (`rtl` in s && s.rtl) || ((e) => e);
  return (
    (o === `both` || o === `ltr`) &&
      c.push(
        N(
          e,
          (e) => {
            c.forEach((e) => e.pause()),
              (t.value = l(e)),
              c.forEach((e) => e.resume());
          },
          { flush: r, deep: i, immediate: a }
        )
      ),
    (o === `both` || o === `rtl`) &&
      c.push(
        N(
          t,
          (t) => {
            c.forEach((e) => e.pause()),
              (e.value = u(t)),
              c.forEach((e) => e.resume());
          },
          { flush: r, deep: i, immediate: a }
        )
      ),
    () => {
      c.forEach((e) => e.stop());
    }
  );
}
function he(e, t) {
  se(t) && i(e, t);
}
function ge(e, t, n = {}) {
  let { immediate: r = !0, immediateCallback: i = !1 } = n,
    a = m(!1),
    o;
  function s() {
    o &&= (clearTimeout(o), void 0);
  }
  function c() {
    (a.value = !1), s();
  }
  function l(...n) {
    i && e(),
      s(),
      (a.value = !0),
      (o = setTimeout(() => {
        (a.value = !1), (o = void 0), e(...n);
      }, w(t)));
  }
  return (
    r && ((a.value = !0), O && l()),
    T(c),
    { isPending: _(a), start: l, stop: c }
  );
}
function _e(e, t, n) {
  return a(e, t, { ...n, immediate: !0 });
}
var P = O ? window : void 0;
O && window.document, O && window.navigator, O && window.location;
function F(e) {
  let t = w(e);
  return t?.$el ?? t;
}
function I(...e) {
  let t = (e, t, n, r) => (
      e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r)
    ),
    n = s(() => {
      let t = M(w(e[0])).filter((e) => e != null);
      return t.every((e) => typeof e != `string`) ? t : void 0;
    });
  return _e(
    () => [
      n.value?.map((e) => F(e)) ?? [P].filter((e) => e != null),
      M(w(n.value ? e[1] : e[0])),
      M(C(n.value ? e[2] : e[1])),
      w(n.value ? e[3] : e[2])
    ],
    ([e, n, r, i], a, o) => {
      if (!e?.length || !n?.length || !r?.length) return;
      let s = A(i) ? { ...i } : i,
        c = e.flatMap((e) => n.flatMap((n) => r.map((r) => t(e, n, r, s))));
      o(() => {
        c.forEach((e) => e());
      });
    },
    { flush: `post` }
  );
}
function L() {
  let e = m(!1),
    t = n();
  return (
    t &&
      o(() => {
        e.value = !0;
      }, t),
    e
  );
}
function ve(e) {
  let t = L();
  return s(() => (t.value, !!e()));
}
function ye(e) {
  return typeof e == `function`
    ? e
    : typeof e == `string`
      ? (t) => t.key === e
      : Array.isArray(e)
        ? (t) => e.includes(t.key)
        : () => !0;
}
function be(...e) {
  let t,
    n,
    r = {};
  e.length === 3
    ? ((t = e[0]), (n = e[1]), (r = e[2]))
    : e.length === 2
      ? typeof e[1] == `object`
        ? ((t = !0), (n = e[0]), (r = e[1]))
        : ((t = e[0]), (n = e[1]))
      : ((t = !0), (n = e[0]));
  let {
      target: i = P,
      eventName: a = `keydown`,
      passive: o = !1,
      dedupe: s = !1
    } = r,
    c = ye(t);
  return I(
    i,
    a,
    (e) => {
      (e.repeat && w(s)) || (c(e) && n(e));
    },
    o
  );
}
function xe(e) {
  return JSON.parse(JSON.stringify(e));
}
function Se(e, t, n = {}) {
  let { window: r = P, ...i } = n,
    o,
    c = ve(() => r && `ResizeObserver` in r),
    l = () => {
      o &&= (o.disconnect(), void 0);
    },
    u = a(
      s(() => {
        let t = w(e);
        return Array.isArray(t) ? t.map((e) => F(e)) : [F(t)];
      }),
      (e) => {
        if ((l(), c.value && r)) {
          o = new ResizeObserver(t);
          for (let t of e) t && o.observe(t, i);
        }
      },
      { immediate: !0, flush: `post` }
    ),
    d = () => {
      l(), u();
    };
  return T(d), { isSupported: c, stop: d };
}
function Ce(e, t, i, o = {}) {
  var c, l;
  let {
      clone: u = !1,
      passive: d = !1,
      eventName: f,
      deep: p = !1,
      defaultValue: m,
      shouldEmit: h
    } = o,
    g = n(),
    _ =
      i ||
      g?.emit ||
      (g == null || (c = g.$emit) == null ? void 0 : c.bind(g)) ||
      (g == null || (l = g.proxy) == null || (l = l.$emit) == null
        ? void 0
        : l.bind(g?.proxy)),
    v = f;
  (t ||= `modelValue`), (v ||= `update:${t.toString()}`);
  let b = (e) => (u ? (typeof u == `function` ? u(e) : xe(e)) : e),
    x = () => (k(e[t]) ? b(e[t]) : m),
    S = (e) => {
      h ? h(e) && _(v, e) : _(v, e);
    };
  if (d) {
    let n = y(x()),
      i = !1;
    return (
      a(
        () => e[t],
        (e) => {
          i || ((i = !0), (n.value = b(e)), r(() => (i = !1)));
        }
      ),
      a(
        n,
        (n) => {
          !i && (n !== e[t] || p) && S(n);
        },
        { deep: p }
      ),
      n
    );
  }
  return s({
    get() {
      return x();
    },
    set(e) {
      S(e);
    }
  });
}
function R(e, t) {
  return v() ? (x(e, t), !0) : !1;
}
function z() {
  let e = new Set(),
    t = (t) => {
      e.delete(t);
    };
  return {
    on: (n) => {
      e.add(n);
      let r = () => t(n);
      return R(r), { off: r };
    },
    off: t,
    trigger: (...t) => Promise.all(Array.from(e).map((e) => e(...t))),
    clear: () => {
      e.clear();
    }
  };
}
var B = new WeakMap(),
  we = (...e) => {
    let r = e[0],
      i = n()?.proxy ?? v();
    if (i == null && !g()) throw Error(`injectLocal must be called in setup`);
    return i && B.has(i) && r in B.get(i) ? B.get(i)[r] : t(...e);
  },
  V = typeof window < `u` && typeof document < `u`;
typeof WorkerGlobalScope < `u` && globalThis instanceof WorkerGlobalScope;
var Te = (e) => e !== void 0,
  Ee = Object.prototype.toString,
  De = (e) => Ee.call(e) === `[object Object]`,
  H = () => {},
  Oe = (e, t) => Object.hasOwn(e, t);
function U(...e) {
  if (e.length !== 1) return c(...e);
  let t = e[0];
  return typeof t == `function` ? f(h(() => ({ get: t, set: H }))) : y(t);
}
function W(e, t) {
  function n(...n) {
    return new Promise((r, i) => {
      Promise.resolve(
        e(() => t.apply(this, n), { fn: t, thisArg: this, args: n })
      )
        .then(r)
        .catch(i);
    });
  }
  return (
    `cancel` in e &&
      Object.assign(n, {
        cancel: e.cancel,
        flush: e.flush,
        isPending: e.isPending
      }),
    n
  );
}
var ke = (e) => e();
function Ae(e, t = {}) {
  let n,
    r,
    i = H,
    a = H,
    o = m(!1),
    s = (e) => {
      clearTimeout(e), i(), (i = H);
    },
    c;
  return Object.assign(
    (l) => {
      let u = w(e),
        d = w(t.maxWait);
      return (
        n && s(n),
        u <= 0 || (d !== void 0 && d <= 0)
          ? ((r &&= (s(r), void 0)), (o.value = !1), Promise.resolve(l()))
          : ((o.value = !0),
            new Promise((e, f) => {
              (i = t.rejectOnCancel ? f : e),
                (a = e),
                (c = l),
                d &&
                  !r &&
                  (r = setTimeout(() => {
                    n && s(n), (r = void 0), (o.value = !1), e(c());
                  }, d)),
                (n = setTimeout(() => {
                  r && s(r), (r = void 0), (o.value = !1), e(l());
                }, u));
            }))
      );
    },
    {
      cancel: () => {
        (n &&= (s(n), void 0)), (r &&= (s(r), void 0)), (o.value = !1), (a = H);
      },
      flush: () => {
        if (o.value) {
          (n &&= (clearTimeout(n), void 0)),
            (r &&= (clearTimeout(r), void 0)),
            (o.value = !1);
          let e = a;
          (i = H), (a = H), e(c());
        }
      },
      isPending: _(o)
    }
  );
}
function je(...e) {
  let t = 0,
    n,
    r = !0,
    i = H,
    a,
    o,
    s,
    c,
    l;
  !u(e[0]) && typeof e[0] == `object`
    ? ({
        delay: o,
        trailing: s = !0,
        leading: c = !0,
        rejectOnCancel: l = !1
      } = e[0])
    : ([o, s = !0, c = !0, l = !1] = e);
  let d = () => {
    n && (clearTimeout(n), (n = void 0), i(), (i = H));
  };
  return (e) => {
    let u = w(o),
      f = Date.now() - t,
      p = () => (a = e());
    return (
      d(),
      u <= 0
        ? ((t = Date.now()), p())
        : (f > u
            ? ((t = Date.now()), (c || !r) && p())
            : s &&
              (a = new Promise((e, a) => {
                (i = l ? a : e),
                  (n = setTimeout(
                    () => {
                      (t = Date.now()), (r = !0), e(p()), d();
                    },
                    Math.max(0, u - f)
                  ));
              })),
          !c && !n && (n = setTimeout(() => (r = !0), u)),
          (r = !1),
          a)
    );
  };
}
function Me(e = ke, t = {}) {
  let { initialState: n = `active` } = t,
    r = U(n === `active`);
  function i() {
    r.value = !1;
  }
  function a() {
    r.value = !0;
  }
  return {
    isActive: _(r),
    pause: i,
    resume: a,
    eventFilter: (...t) => {
      r.value && e(...t);
    }
  };
}
function Ne(e) {
  let t;
  function n() {
    return (t ||= e()), t;
  }
  return (
    (n.reset = async () => {
      let e = t;
      (t = void 0), e && (await e);
    }),
    n
  );
}
function Pe(e) {
  return e.endsWith(`rem`) ? Number.parseFloat(e) * 16 : Number.parseFloat(e);
}
function G(e) {
  return Array.isArray(e) ? e : [e];
}
function Fe(e) {
  return e || n();
}
function Ie(e) {
  if (!u(e)) return d(e);
  let t = new Proxy(
    {},
    {
      get(t, n, r) {
        return C(Reflect.get(e.value, n, r));
      },
      set(t, n, r) {
        return (
          u(e.value[n]) && !u(r) ? (e.value[n].value = r) : (e.value[n] = r), !0
        );
      },
      deleteProperty(t, n) {
        return Reflect.deleteProperty(e.value, n);
      },
      has(t, n) {
        return Reflect.has(e.value, n);
      },
      ownKeys() {
        return Object.keys(e.value);
      },
      getOwnPropertyDescriptor() {
        return { enumerable: !0, configurable: !0 };
      }
    }
  );
  return d(t);
}
function Le(e) {
  return Ie(s(e));
}
function Re(e, t, n) {
  let r = (e) => typeof e == `symbol` || t.includes(e),
    i = (t) => (
      (t = typeof t == `symbol` ? t : String(t)), !r(t) && e.hasOwnProperty(t)
    ),
    a;
  return new Proxy(
    {},
    {
      get(o, s) {
        if (r(s)) return;
        if (s === `__v_raw`)
          return n ? void 0 : (a ??= Re(b(e) ? e.__v_raw : e, t, !0));
        if (s === `hasOwnProperty`) return i;
        let c = e[s];
        return u(c) ? c.value : c;
      },
      set(t, n, i) {
        if (r(n)) return !0;
        let a = e[n];
        return u(a) && !u(i) ? (a.value = i) : (e[n] = i), !0;
      },
      deleteProperty(t, n) {
        return r(n) || Reflect.deleteProperty(e, n);
      },
      defineProperty(t, n, i) {
        return i.configurable === !1
          ? !1
          : r(n) || Reflect.defineProperty(e, n, i);
      },
      has(t, n) {
        return !r(n) && n in e;
      },
      ownKeys() {
        return Reflect.ownKeys(e).filter((e) => !r(e));
      },
      getOwnPropertyDescriptor(t, n) {
        if (r(n)) return;
        let i = Reflect.getOwnPropertyDescriptor(e, n);
        return i && (i.configurable = !0), i;
      }
    }
  );
}
function ze(e, ...t) {
  let n = t.flat(),
    r = n[0];
  return typeof r == `function`
    ? Le(() =>
        Object.fromEntries(Object.entries(S(e)).filter(([e, t]) => !r(w(t), e)))
      )
    : Re(
        e,
        n.map((e) => (typeof e == `number` ? String(e) : e)),
        !1
      );
}
function Be(e, t = 200, n = {}) {
  return W(Ae(t, n), e);
}
function Ve(e, t = 200, n = {}) {
  let r = y(w(e)),
    i = Be(
      () => {
        r.value = e.value;
      },
      t,
      n
    );
  return a(e, () => i()), _(r);
}
function He(e, t = 200, n = !0, r = !0, i = !1) {
  return W(je(t, n, r, i), e);
}
function Ue(e, t, n = {}) {
  let { eventFilter: r = ke, ...i } = n;
  return a(e, W(r, t), i);
}
function We(e, t, n = {}) {
  let { eventFilter: r, initialState: i = `active`, ...a } = n,
    {
      eventFilter: o,
      pause: s,
      resume: c,
      isActive: l
    } = Me(r, { initialState: i });
  return {
    stop: Ue(e, t, { ...a, eventFilter: o }),
    pause: s,
    resume: c,
    isActive: l
  };
}
function K(e, t = !0, n) {
  Fe(n) ? o(e, n) : t ? e() : r(e);
}
function Ge(e, t, n = {}) {
  let { immediate: r = !0, immediateCallback: i = !1 } = n,
    a = m(!1),
    o;
  function s() {
    o &&= (clearTimeout(o), void 0);
  }
  function c() {
    (a.value = !1), s();
  }
  function l(...n) {
    i && e(),
      s(),
      (a.value = !0),
      (o = setTimeout(() => {
        (a.value = !1), (o = void 0), e(...n);
      }, w(t)));
  }
  return (
    r && ((a.value = !0), V && l()),
    R(c),
    { isPending: _(a), start: l, stop: c }
  );
}
function Ke(e = !1, t = {}) {
  let { truthyValue: n = !0, falsyValue: r = !1 } = t,
    i = u(e),
    a = m(e);
  function o(e) {
    if (arguments.length) return (a.value = e), a.value;
    {
      let e = w(n);
      return (a.value = a.value === e ? w(r) : e), a.value;
    }
  }
  return i ? o : [a, o];
}
function qe(e, t, n) {
  return a(e, t, { ...n, immediate: !0 });
}
var q = V ? window : void 0,
  Je = V ? window.document : void 0,
  Ye = V ? window.navigator : void 0;
V && window.location;
function J(e) {
  let t = w(e);
  return t?.$el ?? t;
}
function Y(...e) {
  let t = (e, t, n, r) => (
      e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r)
    ),
    n = s(() => {
      let t = G(w(e[0])).filter((e) => e != null);
      return t.every((e) => typeof e != `string`) ? t : void 0;
    });
  return qe(
    () => [
      n.value?.map((e) => J(e)) ?? [q].filter((e) => e != null),
      G(w(n.value ? e[1] : e[0])),
      G(C(n.value ? e[2] : e[1])),
      w(n.value ? e[3] : e[2])
    ],
    ([e, n, r, i], a, o) => {
      if (!e?.length || !n?.length || !r?.length) return;
      let s = De(i) ? { ...i } : i,
        c = e.flatMap((e) => n.flatMap((n) => r.map((r) => t(e, n, r, s))));
      o(() => {
        c.forEach((e) => e());
      });
    },
    { flush: `post` }
  );
}
function Xe() {
  let e = m(!1),
    t = n();
  return (
    t &&
      o(() => {
        e.value = !0;
      }, t),
    e
  );
}
function X(e) {
  let t = Xe();
  return s(() => (t.value, !!e()));
}
var Ze = Symbol(`vueuse-ssr-width`);
function Qe() {
  let e = g() ? we(Ze, null) : null;
  return typeof e == `number` ? e : void 0;
}
function $e(t, n = {}) {
  let { window: r = q, ssrWidth: i = Qe() } = n,
    a = X(() => r && `matchMedia` in r && typeof r.matchMedia == `function`),
    o = m(typeof i == `number`),
    c = m(),
    l = m(!1);
  return (
    e(() => {
      if (o.value) {
        o.value = !a.value;
        let e = w(t).split(`,`);
        l.value = e.some((e) => {
          let t = e.includes(`not all`),
            n = e.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),
            r = e.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),
            a = !!(n || r);
          return (
            n && a && (a = i >= Pe(n[1])),
            r && a && (a = i <= Pe(r[1])),
            t ? !a : a
          );
        });
      } else
        a.value &&
          ((c.value = r.matchMedia(w(t))), (l.value = c.value.matches));
    }),
    Y(
      c,
      `change`,
      (e) => {
        l.value = e.matches;
      },
      { passive: !0 }
    ),
    s(() => l.value)
  );
}
function et(e, t = {}) {
  let { controls: n = !1, navigator: r = Ye } = t,
    i = X(() => r && `permissions` in r),
    a = m(),
    o = typeof e == `string` ? { name: e } : e,
    s = m(),
    c = () => {
      s.value = a.value?.state ?? `prompt`;
    };
  Y(a, `change`, c, { passive: !0 });
  let l = Ne(async () => {
    if (i.value) {
      if (!a.value)
        try {
          a.value = await r.permissions.query(o);
        } catch {
          a.value = void 0;
        } finally {
          c();
        }
      if (n) return p(a.value);
    }
  });
  return l(), n ? { state: s, isSupported: i, query: l } : s;
}
function tt(e = {}) {
  let {
      navigator: t = Ye,
      read: n = !1,
      source: r,
      copiedDuring: i = 1500,
      legacy: a = !1
    } = e,
    o = X(() => t && `clipboard` in t),
    c = et(`clipboard-read`),
    l = et(`clipboard-write`),
    u = s(() => o.value || a),
    d = m(``),
    f = m(!1),
    p = m(!1),
    h = Ge(() => (f.value = !1), i, { immediate: !1 }),
    g = 0;
  async function v() {
    let e = !(o.value && C(c.value));
    if (!e)
      try {
        d.value = await t.clipboard.readText();
      } catch {
        e = !0;
      }
    e && (d.value = S());
  }
  u.value && n && Y([`copy`, `cut`], v, { passive: !0 });
  async function y(e) {
    let n = e ?? w(r);
    if (u.value && n != null) {
      p.value = !0;
      let e = !(o.value && C(l.value));
      if (!e)
        try {
          let e = b(n);
          await t.clipboard.write([e]);
        } catch {
          e = !0;
        }
      if (e) {
        if (typeof n == `string`) (d.value = n), x(n);
        else {
          let e = ++g,
            t = await n();
          t != null && e === g && ((d.value = t), x(t));
        }
      }
      (f.value = !0), h.start(), (p.value = !1);
    }
  }
  function b(e) {
    return typeof e == `string`
      ? ((d.value = e), new ClipboardItem({ 'text/plain': e }))
      : new ClipboardItem({
          'text/plain': e().then(
            (e = ``) => ((d.value = e), new Blob([e], { type: `text/plain` }))
          )
        });
  }
  function x(e) {
    let t = document.createElement(`textarea`);
    (t.value = e),
      (t.style.position = `absolute`),
      (t.style.opacity = `0`),
      t.setAttribute(`readonly`, ``),
      document.body.appendChild(t),
      t.select(),
      document.execCommand(`copy`),
      t.remove();
  }
  function S() {
    var e, t;
    return (
      ((e = document) == null ||
      (t = e.getSelection) == null ||
      (t = t.call(e)) == null
        ? void 0
        : t.toString()) ?? ``
    );
  }
  function C(e) {
    return e === `granted` || e === `prompt`;
  }
  return {
    copyPending: _(p),
    isSupported: u,
    text: _(d),
    copied: _(f),
    copy: y
  };
}
function nt(e) {
  return JSON.parse(JSON.stringify(e));
}
var Z =
    typeof globalThis < `u`
      ? globalThis
      : typeof window < `u`
        ? window
        : typeof global < `u`
          ? global
          : typeof self < `u`
            ? self
            : {},
  Q = `__vueuse_ssr_handlers__`,
  rt = it();
function it() {
  return Q in Z || (Z[Q] = Z[Q] || {}), Z[Q];
}
function $(e, t) {
  return rt[e] || t;
}
function at(e) {
  return $e(`(prefers-color-scheme: dark)`, e);
}
function ot(e) {
  return e == null
    ? `any`
    : e instanceof Set
      ? `set`
      : e instanceof Map
        ? `map`
        : e instanceof Date
          ? `date`
          : typeof e == `boolean`
            ? `boolean`
            : typeof e == `string`
              ? `string`
              : typeof e == `object`
                ? `object`
                : Number.isNaN(e)
                  ? `any`
                  : `number`;
}
var st = {
    boolean: { read: (e) => e === `true`, write: (e) => String(e) },
    object: { read: (e) => JSON.parse(e), write: (e) => JSON.stringify(e) },
    number: { read: (e) => Number.parseFloat(e), write: (e) => String(e) },
    any: { read: (e) => e, write: (e) => String(e) },
    string: { read: (e) => e, write: (e) => String(e) },
    map: {
      read: (e) => new Map(JSON.parse(e)),
      write: (e) => JSON.stringify(Array.from(e.entries()))
    },
    set: {
      read: (e) => new Set(JSON.parse(e)),
      write: (e) => JSON.stringify(Array.from(e))
    },
    date: { read: (e) => new Date(e), write: (e) => e.toISOString() }
  },
  ct = `vueuse-storage`;
function lt(e, t, n, i = {}) {
  let {
      flush: o = `pre`,
      deep: c = !0,
      listenToStorageChanges: l = !0,
      writeDefaults: u = !0,
      mergeDefaults: d = !1,
      shallow: f,
      window: p = q,
      eventFilter: h,
      onError: g = (e) => {
        console.error(e);
      },
      initOnMounted: _
    } = i,
    v = (f ? m : y)(typeof t == `function` ? t() : t),
    b = s(() => w(e));
  if (!n)
    try {
      n = $(`getDefaultStorage`, () => q?.localStorage)();
    } catch (e) {
      g(e);
    }
  if (!n) return v;
  let x = w(t),
    S = ot(x),
    C = i.serializer ?? st[S],
    { pause: T, resume: E } = We(v, (e) => k(e), {
      flush: o,
      deep: c,
      eventFilter: h
    });
  a(b, () => A(), { flush: o });
  let D = !1;
  p &&
    l &&
    (n instanceof Storage
      ? Y(
          p,
          `storage`,
          (e) => {
            (!_ || D) && A(e);
          },
          { passive: !0 }
        )
      : Y(p, ct, (e) => {
          (!_ || D) && j(e);
        })),
    _
      ? K(() => {
          (D = !0), A();
        })
      : A();
  function O(e, t) {
    if (p) {
      let r = { key: b.value, oldValue: e, newValue: t, storageArea: n };
      p.dispatchEvent(
        n instanceof Storage
          ? new StorageEvent(`storage`, r)
          : new CustomEvent(ct, { detail: r })
      );
    }
  }
  function k(e) {
    try {
      let t = n.getItem(b.value);
      if (e == null) O(t, null), n.removeItem(b.value);
      else {
        let r = C.write(e);
        t !== r && (n.setItem(b.value, r), O(t, r));
      }
    } catch (e) {
      g(e);
    }
  }
  function ee(e) {
    let t = e ? e.newValue : n.getItem(b.value);
    if (t == null) return u && x != null && n.setItem(b.value, C.write(x)), x;
    if (!e && d) {
      let e = C.read(t);
      return typeof d == `function`
        ? d(e, x)
        : S === `object` && !Array.isArray(e)
          ? { ...x, ...e }
          : e;
    }
    return typeof t == `string` ? C.read(t) : t;
  }
  function A(e) {
    if (!(e && e.storageArea !== n)) {
      if (e && e.key == null) v.value = x;
      else if (!(e && e.key !== b.value)) {
        T();
        try {
          let t = C.write(v.value);
          (e === void 0 || e?.newValue !== t) && (v.value = ee(e));
        } catch (e) {
          g(e);
        } finally {
          e ? r(E) : E();
        }
      }
    }
  }
  function j(e) {
    A(e.detail);
  }
  return v;
}
var ut = `*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}`;
function dt(e = {}) {
  let {
      selector: t = `html`,
      attribute: n = `class`,
      initialValue: r = `auto`,
      window: i = q,
      storage: o,
      storageKey: c = `vueuse-color-scheme`,
      listenToStorageChanges: l = !0,
      storageRef: u,
      emitAuto: d,
      disableTransition: f = !0
    } = e,
    p = { auto: ``, light: `light`, dark: `dark`, ...(e.modes || {}) },
    m = at({ window: i }),
    h = s(() => (m.value ? `dark` : `light`)),
    g =
      u ||
      (c == null
        ? U(r)
        : lt(c, r, o, { window: i, listenToStorageChanges: l })),
    _ = s(() => (g.value === `auto` ? h.value : g.value)),
    v = $(`updateHTMLAttrs`, (e, t, n) => {
      let r = typeof e == `string` ? i?.document.querySelector(e) : J(e);
      if (!r) return;
      let a = new Set(),
        o = new Set(),
        s = null;
      if (t === `class`) {
        let e = n.split(/\s/g);
        Object.values(p)
          .flatMap((e) => (e || ``).split(/\s/g))
          .filter(Boolean)
          .forEach((t) => {
            e.includes(t) ? a.add(t) : o.add(t);
          });
      } else s = { key: t, value: n };
      if (a.size === 0 && o.size === 0 && s === null) return;
      let c;
      f &&
        ((c = i.document.createElement(`style`)),
        c.appendChild(document.createTextNode(ut)),
        i.document.head.appendChild(c));
      for (let e of a) r.classList.add(e);
      for (let e of o) r.classList.remove(e);
      s && r.setAttribute(s.key, s.value),
        f && (i.getComputedStyle(c).opacity, document.head.removeChild(c));
    });
  function y(e) {
    v(t, n, p[e] ?? e);
  }
  function b(t) {
    e.onChanged ? e.onChanged(t, y) : y(t);
  }
  a(_, b, { flush: `post`, immediate: !0 }), K(() => b(_.value));
  let x = s({
    get() {
      return d ? g.value : _.value;
    },
    set(e) {
      g.value = e;
    }
  });
  return Object.assign(x, { store: g, system: h, state: _ });
}
function ft(e = {}) {
  let { valueDark: t = `dark`, valueLight: n = `` } = e,
    r = dt({
      ...e,
      onChanged: (t, n) => {
        var r;
        e.onChanged
          ? (r = e.onChanged) == null || r.call(e, t === `dark`, n, t)
          : n(t);
      },
      modes: { dark: t, light: n }
    }),
    i = s(() => r.system.value);
  return s({
    get() {
      return r.value === `dark`;
    },
    set(e) {
      let t = e ? `dark` : `light`;
      i.value === t ? (r.value = `auto`) : (r.value = t);
    }
  });
}
function pt(e, t, n = {}) {
  let { window: r = q, ...i } = n,
    o,
    c = X(() => r && `ResizeObserver` in r),
    l = () => {
      o &&= (o.disconnect(), void 0);
    },
    u = s(() => {
      let t = w(e);
      return Array.isArray(t) ? t.map((e) => J(e)) : [J(t)];
    }),
    d = a(
      u,
      (e) => {
        if ((l(), c.value && r)) {
          o = new ResizeObserver(t);
          for (let t of e) t instanceof Element && o.observe(t, i);
        }
      },
      { immediate: !0, flush: `post` }
    ),
    f = () => {
      l(), d();
    };
  return R(f), { isSupported: c, stop: f };
}
function mt(e, t = { width: 0, height: 0 }, n = {}) {
  let { window: r = q, box: i = `content-box` } = n,
    o = s(() => {
      var t;
      return (t = J(e)) == null || (t = t.namespaceURI) == null
        ? void 0
        : t.includes(`svg`);
    }),
    c = m(t.width),
    l = m(t.height),
    { stop: u } = pt(
      e,
      ([t]) => {
        let n =
          i === `border-box`
            ? t.borderBoxSize
            : i === `content-box`
              ? t.contentBoxSize
              : t.devicePixelContentBoxSize;
        if (r && o.value) {
          let t = J(e);
          if (t) {
            let e = t.getBoundingClientRect();
            (c.value = e.width), (l.value = e.height);
          }
        } else if (n) {
          let e = G(n);
          (c.value = e.reduce((e, { inlineSize: t }) => e + t, 0)),
            (l.value = e.reduce((e, { blockSize: t }) => e + t, 0));
        } else
          (c.value = t.contentRect.width), (l.value = t.contentRect.height);
      },
      n
    );
  function d() {
    let n = J(e);
    if (n && `offsetWidth` in n) {
      if (i === `content-box` && r) {
        let e = r.getComputedStyle(n),
          t =
            Number.parseFloat(e.paddingLeft) +
            Number.parseFloat(e.paddingRight),
          i =
            Number.parseFloat(e.paddingTop) +
            Number.parseFloat(e.paddingBottom),
          a =
            Number.parseFloat(e.borderLeftWidth) +
            Number.parseFloat(e.borderRightWidth),
          o =
            Number.parseFloat(e.borderTopWidth) +
            Number.parseFloat(e.borderBottomWidth);
        (c.value = Math.max(0, n.offsetWidth - t - a)),
          (l.value = Math.max(0, n.offsetHeight - i - o));
      } else (c.value = n.offsetWidth), (l.value = n.offsetHeight);
    } else n && ((c.value = t.width), (l.value = t.height));
  }
  K(d);
  let f = a(
    () => J(e),
    (e) => {
      e ? d() : ((c.value = 0), (l.value = 0));
    }
  );
  function p() {
    u(), f();
  }
  return { width: c, height: l, stop: p };
}
var ht = { multiple: !0, accept: `*`, reset: !1, directory: !1 };
function gt(e) {
  if (!e) return null;
  if (e instanceof FileList) return e;
  let t = new DataTransfer();
  for (let n of e) t.items.add(n);
  return t.files;
}
function _t(t = {}) {
  let { document: n = Je } = t,
    r = y(gt(t.initialFiles)),
    { on: i, trigger: a } = z(),
    { on: o, trigger: c } = z(),
    l = s(() => {
      let e = J(t.input) ?? (n ? n.createElement(`input`) : void 0);
      return (
        e &&
          ((e.type = `file`),
          (e.onchange = (e) => {
            let t = e.target;
            (r.value = t.files), a(r.value);
          }),
          (e.oncancel = () => {
            c();
          })),
        e
      );
    }),
    u = () => {
      (r.value = null),
        l.value && l.value.value && ((l.value.value = ``), a(null));
    },
    d = (e) => {
      let t = l.value;
      t &&
        ((t.multiple = w(e.multiple)),
        (t.accept = w(e.accept)),
        (t.webkitdirectory = w(e.directory)),
        Oe(e, `capture`) && (t.capture = w(e.capture)));
    };
  return (
    e(() => {
      d(t);
    }),
    {
      files: f(r),
      open: (e) => {
        let n = l.value;
        if (!n) return;
        let r = { ...ht, ...t, ...e };
        d(r), w(r.reset) && u(), n.click();
      },
      reset: u,
      onCancel: o,
      onChange: i
    }
  );
}
function vt(e, t, i, o = {}) {
  var c, l;
  let {
      clone: u = !1,
      passive: d = !1,
      eventName: f,
      deep: p = !1,
      defaultValue: m,
      shouldEmit: h
    } = o,
    g = n(),
    _ =
      i ||
      g?.emit ||
      (g == null || (c = g.$emit) == null ? void 0 : c.bind(g)) ||
      (g == null || (l = g.proxy) == null || (l = l.$emit) == null
        ? void 0
        : l.bind(g?.proxy)),
    v = f;
  (t ||= `modelValue`), (v ||= `update:${t.toString()}`);
  let b = (e) => (u ? (typeof u == `function` ? u(e) : nt(e)) : e),
    x = () => (Te(e[t]) ? b(e[t]) : m),
    S = (e) => {
      h ? h(e) && _(v, e) : _(v, e);
    };
  if (d) {
    let n = x(),
      i = y(n),
      o = !1;
    return (
      a(
        () => e[t],
        (e) => {
          o || ((o = !0), (i.value = b(e)), r(() => (o = !1)));
        }
      ),
      a(
        i,
        (n) => {
          !o && (n !== e[t] || p) && S(n);
        },
        { deep: p }
      ),
      i
    );
  }
  return s({
    get() {
      return x();
    },
    set(e) {
      S(e);
    }
  });
}
export {
  T as A,
  O as C,
  fe as D,
  de as E,
  me as O,
  ce as S,
  ue as T,
  L as _,
  _t as a,
  E as b,
  ze as c,
  He as d,
  Ke as f,
  I as g,
  F as h,
  Y as i,
  ge as j,
  he as k,
  Ve as l,
  be as m,
  ft as n,
  $e as o,
  P as p,
  mt as r,
  vt as s,
  tt as t,
  Be as u,
  Se as v,
  te as w,
  D as x,
  Ce as y
};
