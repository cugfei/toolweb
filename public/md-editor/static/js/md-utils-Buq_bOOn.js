import {
  O as e,
  P as t,
  T as n,
  f as r,
  g as i,
  p as a
} from './md-vendor_vue-CF0U36Rj.js';
import { t as o } from './md-createLucideIcon-jRURjY92.js';
var s = o({
  name: `x`,
  size: 24,
  node: [
    [`path`, { d: `M18 6 6 18`, key: `1bl5f8` }],
    [`path`, { d: `m6 6 12 12`, key: `d8bk6v` }]
  ]
});
function c(e) {
  var t,
    n,
    r = ``;
  if (typeof e == `string` || typeof e == `number`) r += e;
  else if (typeof e == `object`) {
    if (Array.isArray(e)) {
      var i = e.length;
      for (t = 0; t < i; t++)
        e[t] && (n = c(e[t])) && (r && (r += ` `), (r += n));
    } else for (n in e) e[n] && (r && (r += ` `), (r += n));
  }
  return r;
}
function l() {
  for (var e, t, n = 0, r = ``, i = arguments.length; n < i; n++)
    (e = arguments[n]) && (t = c(e)) && (r && (r += ` `), (r += t));
  return r;
}
function u(e) {
  return e ? e.flatMap((e) => (e.type === a ? u(e.children) : [e])) : [];
}
var d = n({
    name: `PrimitiveSlot`,
    inheritAttrs: !1,
    setup(e, { attrs: n, slots: a }) {
      return () => {
        if (!a.default) return null;
        let e = u(a.default()),
          o = e.findIndex((e) => e.type !== r);
        if (o === -1) return e;
        let s = e[o];
        delete s.props?.ref;
        let c = s.props ? t(n, s.props) : n,
          l = i({ ...s, props: {} }, c);
        return e.length === 1 ? l : ((e[o] = l), e);
      };
    }
  }),
  ee = [`area`, `img`, `input`],
  f = n({
    name: `Primitive`,
    inheritAttrs: !1,
    props: {
      asChild: { type: Boolean, default: !1 },
      as: { type: [String, Object], default: `div` }
    },
    setup(t, { attrs: n, slots: r }) {
      let i = t.asChild ? `template` : t.as;
      return typeof i == `string` && ee.includes(i)
        ? () => e(i, n)
        : i === `template`
          ? () => e(d, n, { default: r.default })
          : () => e(t.as, n, { default: r.default });
    }
  }),
  te = (e, t) => {
    let n = Array(e.length + t.length);
    for (let t = 0; t < e.length; t++) n[t] = e[t];
    for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
    return n;
  },
  p = (e, t) => ({ classGroupId: e, validator: t }),
  m = (e = new Map(), t = null, n) => ({
    nextPart: e,
    validators: t,
    classGroupId: n
  }),
  h = `-`,
  g = [],
  _ = `arbitrary..`,
  v = (e) => {
    let t = x(e),
      { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
    return {
      getClassGroupId: (e) => {
        if (e.startsWith(`[`) && e.endsWith(`]`)) return b(e);
        let n = e.split(h);
        return y(n, +(n[0] === `` && n.length > 1), t);
      },
      getConflictingClassGroupIds: (e, t) => {
        if (t) {
          let t = r[e],
            i = n[e];
          return t ? (i ? te(i, t) : t) : i || g;
        }
        return n[e] || g;
      }
    };
  },
  y = (e, t, n) => {
    if (e.length - t === 0) return n.classGroupId;
    let r = e[t],
      i = n.nextPart.get(r);
    if (i) {
      let n = y(e, t + 1, i);
      if (n) return n;
    }
    let a = n.validators;
    if (a === null) return;
    let o = t === 0 ? e.join(h) : e.slice(t).join(h),
      s = a.length;
    for (let e = 0; e < s; e++) {
      let t = a[e];
      if (t.validator(o)) return t.classGroupId;
    }
  },
  b = (e) =>
    e.slice(1, -1).indexOf(`:`) === -1
      ? void 0
      : (() => {
          let t = e.slice(1, -1),
            n = t.indexOf(`:`),
            r = t.slice(0, n);
          return r ? _ + r : void 0;
        })(),
  x = (e) => {
    let { theme: t, classGroups: n } = e;
    return S(n, t);
  },
  S = (e, t) => {
    let n = m();
    for (let r in e) {
      let i = e[r];
      C(i, n, r, t);
    }
    return n;
  },
  C = (e, t, n, r) => {
    let i = e.length;
    for (let a = 0; a < i; a++) {
      let i = e[a];
      ne(i, t, n, r);
    }
  },
  ne = (e, t, n, r) => {
    typeof e == `string`
      ? re(e, t, n)
      : typeof e == `function`
        ? w(e, t, n, r)
        : ie(e, t, n, r);
  },
  re = (e, t, n) => {
    let r = e === `` ? t : T(t, e);
    r.classGroupId = n;
  },
  w = (e, t, n, r) => {
    E(e)
      ? C(e(r), t, n, r)
      : (t.validators === null && (t.validators = []),
        t.validators.push(p(n, e)));
  },
  ie = (e, t, n, r) => {
    let i = Object.entries(e),
      a = i.length;
    for (let e = 0; e < a; e++) {
      let [a, o] = i[e];
      C(o, T(t, a), n, r);
    }
  },
  T = (e, t) => {
    let n = e,
      r = t.split(h),
      i = r.length;
    for (let e = 0; e < i; e++) {
      let t = r[e],
        i = n.nextPart.get(t);
      i || ((i = m()), n.nextPart.set(t, i)), (n = i);
    }
    return n;
  },
  E = (e) => `isThemeGetter` in e && e.isThemeGetter === !0,
  D = (e) => {
    if (e < 1) return { get: () => void 0, set: () => {} };
    let t = 0,
      n = Object.create(null),
      r = Object.create(null),
      i = (i, a) => {
        (n[i] = a), t++, t > e && ((t = 0), (r = n), (n = Object.create(null)));
      };
    return {
      get(e) {
        let t = n[e];
        if (t !== void 0) return t;
        if ((t = r[e]) !== void 0) return i(e, t), t;
      },
      set(e, t) {
        e in n ? (n[e] = t) : i(e, t);
      }
    };
  },
  O = `!`,
  k = `:`,
  A = [],
  j = (e, t, n, r, i) => ({
    modifiers: e,
    hasImportantModifier: t,
    baseClassName: n,
    maybePostfixModifierPosition: r,
    isExternal: i
  }),
  ae = (e) => {
    let { prefix: t, experimentalParseClassName: n } = e,
      r = (e) => {
        let t = [],
          n = 0,
          r = 0,
          i = 0,
          a,
          o = e.length;
        for (let s = 0; s < o; s++) {
          let c = e[s];
          if (n === 0 && r === 0) {
            if (c === k) {
              t.push(e.slice(i, s)), (i = s + 1);
              continue;
            }
            if (c === `/`) {
              a = s;
              continue;
            }
          }
          if (c === `[`) n++;
          else if (c === `]`) n--;
          else if (c === `(`) r++;
          else if (c === `)`) r--;
          else if (c === `\\`) s++;
          else if (c === `"` || c === `'`)
            for (; ++s < o; ) {
              let t = e[s];
              if (t === `\\`) s++;
              else if (t === c) break;
            }
        }
        let s = t.length === 0 ? e : e.slice(i),
          c = s,
          l = !1;
        s.endsWith(O)
          ? ((c = s.slice(0, -1)), (l = !0))
          : s.startsWith(O) && ((c = s.slice(1)), (l = !0));
        let u = l && s.startsWith(O) ? 1 : 0,
          d = a && a > i ? a - i - u : void 0;
        return j(t, l, c, d);
      };
    if (t) {
      let e = t + k,
        n = r;
      r = (t) =>
        t.startsWith(e) ? n(t.slice(e.length)) : j(A, !1, t, void 0, !0);
    }
    if (n) {
      let e = r;
      r = (t) => n({ className: t, parseClassName: e });
    }
    return r;
  },
  oe = (e) => {
    let t = new Map();
    return (
      e.orderSensitiveModifiers.forEach((e, n) => {
        t.set(e, 1e6 + n);
      }),
      (e) => {
        let n = [],
          r = [];
        for (let i = 0; i < e.length; i++) {
          let a = e[i],
            o = a[0] === `[`,
            s = t.has(a);
          o || s
            ? (r.length > 0 && (r.sort(), n.push(...r), (r = [])), n.push(a))
            : r.push(a);
        }
        return r.length > 0 && (r.sort(), n.push(...r)), n;
      }
    );
  },
  se = (e) => ({
    cache: D(e.cacheSize),
    parseClassName: ae(e),
    sortModifiers: oe(e),
    postfixLookupClassGroupIds: M(e),
    ...v(e)
  }),
  M = (e) => {
    let t = Object.create(null),
      n = e.postfixLookupClassGroups;
    if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
    return t;
  },
  N = /\s+/,
  P = (e, t) => {
    let {
        parseClassName: n,
        getClassGroupId: r,
        getConflictingClassGroupIds: i,
        sortModifiers: a,
        postfixLookupClassGroupIds: o
      } = t,
      s = [],
      c = e.trim().split(N),
      l = ``;
    for (let e = c.length - 1; e >= 0; --e) {
      let t = c[e],
        {
          isExternal: u,
          modifiers: d,
          hasImportantModifier: ee,
          baseClassName: f,
          maybePostfixModifierPosition: te
        } = n(t);
      if (u) {
        l = t + (l.length > 0 ? ` ` + l : l);
        continue;
      }
      let p = !!te,
        m;
      if (p) {
        m = r(f.substring(0, te));
        let e = m && o[m] ? r(f) : void 0;
        e && e !== m && ((m = e), (p = !1));
      } else m = r(f);
      if (!m) {
        if (!p || ((m = r(f)), !m)) {
          l = t + (l.length > 0 ? ` ` + l : l);
          continue;
        }
        p = !1;
      }
      let h = d.length === 0 ? `` : d.length === 1 ? d[0] : a(d).join(`:`),
        g = ee ? h + O : h,
        _ = g + m;
      if (s.indexOf(_) > -1) continue;
      s.push(_);
      let v = i(m, p);
      for (let e = 0; e < v.length; ++e) {
        let t = v[e];
        s.push(g + t);
      }
      l = t + (l.length > 0 ? ` ` + l : l);
    }
    return l;
  },
  F = (...e) => {
    let t = 0,
      n,
      r,
      i = ``;
    for (; t < e.length; )
      (n = e[t++]) && (r = ce(n)) && (i && (i += ` `), (i += r));
    return i;
  },
  ce = (e) => {
    if (typeof e == `string`) return e;
    let t,
      n = ``;
    for (let r = 0; r < e.length; r++)
      e[r] && (t = ce(e[r])) && (n && (n += ` `), (n += t));
    return n;
  },
  I = (e, ...t) => {
    let n,
      r,
      i,
      a,
      o = (o) => (
        (n = se(t.reduce((e, t) => t(e), e()))),
        (r = n.cache.get),
        (i = n.cache.set),
        (a = s),
        s(o)
      ),
      s = (e) => {
        let t = r(e);
        if (t) return t;
        let a = P(e, n);
        return i(e, a), a;
      };
    return (a = o), (...e) => a(F(...e));
  },
  le = [],
  L = (e) => {
    let t = (t) => t[e] || le;
    return (t.isThemeGetter = !0), (t.themeKey = e), t;
  },
  R = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
  z = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
  B = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,
  V = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  ue =
    /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/,
  de =
    /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i,
  fe =
    /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i,
  pe = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  me =
    /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  H = (e) => B.test(e),
  U = (e) => !!e && !Number.isNaN(Number(e)),
  W = (e) => !!e && Number.isInteger(Number(e)),
  he = (e) => e.endsWith(`%`) && U(e.slice(0, -1)),
  G = (e) => V.test(e),
  ge = () => !0,
  _e = (e) => ue.test(e) && !de.test(e),
  ve = (e) => fe.test(e) && !de.test(e),
  ye = () => !1,
  be = (e) => pe.test(e),
  xe = (e) => me.test(e),
  Se = (e) => !K(e) && !Y(e),
  Ce = (e) =>
    e.startsWith(`@container`) &&
    ((e[10] === `/` && e[11] !== void 0) ||
      (e[11] === `s` && e[16] !== void 0 && e.startsWith(`-size/`, 10)) ||
      (e[11] === `n` && e[18] !== void 0 && e.startsWith(`-normal/`, 10))),
  we = (e) => Q(e, ze, ye),
  K = (e) => R.test(e),
  q = (e) => Q(e, Be, _e),
  Te = (e) => Q(e, Ve, ve),
  Ee = (e) => Q(e, He, U),
  De = (e) => Q(e, We, ge),
  Oe = (e) => Q(e, Ue, ye),
  ke = (e) => Q(e, Le, ye),
  Ae = (e) => Q(e, Re, xe),
  J = (e) => Q(e, Ge, be),
  Y = (e) => z.test(e),
  X = (e) => $(e, Be),
  je = (e) => $(e, Ve, !0),
  Me = (e) => $(e, Ue),
  Ne = (e) => $(e, Le),
  Pe = (e) => $(e, ze),
  Fe = (e) => $(e, Re),
  Z = (e) => $(e, Ge, !0),
  Ie = (e) => $(e, We, !0),
  Q = (e, t, n) => {
    let r = R.exec(e);
    return r ? (r[1] ? t(r[1]) : n(r[2])) : !1;
  },
  $ = (e, t, n = !1) => {
    let r = z.exec(e);
    return r ? (r[1] ? t(r[1]) : n) : !1;
  },
  Le = (e) => e === `position` || e === `percentage`,
  Re = (e) => e === `image` || e === `url`,
  ze = (e) => e === `length` || e === `size` || e === `bg-size`,
  Be = (e) => e === `length`,
  Ve = (e) => e !== `color`,
  He = (e) => e === `number`,
  Ue = (e) => e === `family-name`,
  We = (e) => e === `number` || e === `weight`,
  Ge = (e) => e === `shadow`,
  Ke = I(() => {
    let e = L(`color`),
      t = L(`font`),
      n = L(`text`),
      r = L(`font-weight`),
      i = L(`tracking`),
      a = L(`leading`),
      o = L(`breakpoint`),
      s = L(`container`),
      c = L(`spacing`),
      l = L(`radius`),
      u = L(`shadow`),
      d = L(`inset-shadow`),
      ee = L(`text-shadow`),
      f = L(`drop-shadow`),
      te = L(`blur`),
      p = L(`perspective`),
      m = L(`aspect`),
      h = L(`ease`),
      g = L(`animate`),
      _ = () => [
        `auto`,
        `avoid`,
        `all`,
        `avoid-page`,
        `page`,
        `left`,
        `right`,
        `column`
      ],
      v = () => [
        `center`,
        `top`,
        `bottom`,
        `left`,
        `right`,
        `top-left`,
        `left-top`,
        `top-right`,
        `right-top`,
        `bottom-right`,
        `right-bottom`,
        `bottom-left`,
        `left-bottom`
      ],
      y = () => [...v(), Y, K],
      b = () => [`auto`, `hidden`, `clip`, `visible`, `scroll`],
      x = () => [`auto`, `contain`, `none`],
      S = () => [Y, K, c],
      C = () => [H, `full`, `auto`, ...S()],
      ne = () => [W, `none`, `subgrid`, Y, K],
      re = () => [`auto`, { span: [`full`, W, Y, K] }, W, Y, K],
      w = () => [W, `auto`, Y, K],
      ie = () => [`auto`, `min`, `max`, `fr`, Y, K],
      T = () => [
        `start`,
        `end`,
        `center`,
        `between`,
        `around`,
        `evenly`,
        `stretch`,
        `baseline`,
        `center-safe`,
        `end-safe`
      ],
      E = () => [
        `start`,
        `end`,
        `center`,
        `stretch`,
        `center-safe`,
        `end-safe`
      ],
      D = () => [`auto`, ...S()],
      O = () => [
        H,
        `auto`,
        `full`,
        `dvw`,
        `dvh`,
        `lvw`,
        `lvh`,
        `svw`,
        `svh`,
        `min`,
        `max`,
        `fit`,
        ...S()
      ],
      k = () => [
        s,
        H,
        `screen`,
        `full`,
        `dvw`,
        `lvw`,
        `svw`,
        `min`,
        `max`,
        `fit`,
        ...S()
      ],
      A = () => [
        H,
        `screen`,
        `full`,
        `lh`,
        `dvh`,
        `lvh`,
        `svh`,
        `min`,
        `max`,
        `fit`,
        ...S()
      ],
      j = () => [e, Y, K],
      ae = () => [...v(), Ne, ke, { position: [Y, K] }],
      oe = () => [`no-repeat`, { repeat: [``, `x`, `y`, `space`, `round`] }],
      se = () => [`auto`, `cover`, `contain`, Pe, we, { size: [Y, K] }],
      M = () => [he, X, q],
      N = () => [``, `none`, `full`, l, Y, K],
      P = () => [``, U, X, q],
      F = () => [`solid`, `dashed`, `dotted`, `double`],
      ce = () => [
        `normal`,
        `multiply`,
        `screen`,
        `overlay`,
        `darken`,
        `lighten`,
        `color-dodge`,
        `color-burn`,
        `hard-light`,
        `soft-light`,
        `difference`,
        `exclusion`,
        `hue`,
        `saturation`,
        `color`,
        `luminosity`
      ],
      I = () => [U, he, je, Te],
      le = () => [``, `none`, te, Y, K],
      R = () => [`none`, U, Y, K],
      z = () => [`none`, U, Y, K],
      B = () => [U, Y, K],
      V = () => [H, `full`, ...S()];
    return {
      cacheSize: 500,
      theme: {
        animate: [`spin`, `ping`, `pulse`, `bounce`],
        aspect: [`video`],
        blur: [G],
        breakpoint: [G],
        color: [ge],
        container: [G],
        'drop-shadow': [G],
        ease: [`in`, `out`, `in-out`],
        font: [Se],
        'font-weight': [
          `thin`,
          `extralight`,
          `light`,
          `normal`,
          `medium`,
          `semibold`,
          `bold`,
          `extrabold`,
          `black`
        ],
        'inset-shadow': [G],
        leading: [`none`, `tight`, `snug`, `normal`, `relaxed`, `loose`],
        perspective: [
          `dramatic`,
          `near`,
          `normal`,
          `midrange`,
          `distant`,
          `none`
        ],
        radius: [G],
        shadow: [G],
        spacing: [`px`, U],
        text: [G],
        'text-shadow': [G],
        tracking: [`tighter`, `tight`, `normal`, `wide`, `wider`, `widest`]
      },
      classGroups: {
        aspect: [{ aspect: [`auto`, `square`, H, K, Y, m] }],
        container: [`container`],
        'container-type': [{ '@container': [``, `normal`, `size`, Y, K] }],
        'container-named': [Ce],
        columns: [{ columns: [U, `auto`, K, Y, s] }],
        'break-after': [{ 'break-after': _() }],
        'break-before': [{ 'break-before': _() }],
        'break-inside': [
          { 'break-inside': [`auto`, `avoid`, `avoid-page`, `avoid-column`] }
        ],
        'box-decoration': [{ 'box-decoration': [`slice`, `clone`] }],
        box: [{ box: [`border`, `content`] }],
        display: [
          `block`,
          `inline-block`,
          `inline`,
          `flex`,
          `inline-flex`,
          `table`,
          `inline-table`,
          `table-caption`,
          `table-cell`,
          `table-column`,
          `table-column-group`,
          `table-footer-group`,
          `table-header-group`,
          `table-row-group`,
          `table-row`,
          `flow-root`,
          `grid`,
          `inline-grid`,
          `contents`,
          `list-item`,
          `hidden`
        ],
        sr: [`sr-only`],
        'not-sr': [`not-sr-only`],
        float: [{ float: [`right`, `left`, `none`, `start`, `end`] }],
        clear: [{ clear: [`left`, `right`, `both`, `none`, `start`, `end`] }],
        isolation: [`isolate`, `isolation-auto`],
        'object-fit': [
          { object: [`contain`, `cover`, `fill`, `none`, `scale-down`] }
        ],
        'object-position': [{ object: y() }],
        overflow: [{ overflow: b() }],
        'overflow-x': [{ 'overflow-x': b() }],
        'overflow-y': [{ 'overflow-y': b() }],
        overscroll: [{ overscroll: x() }],
        'overscroll-x': [{ 'overscroll-x': x() }],
        'overscroll-y': [{ 'overscroll-y': x() }],
        position: [`static`, `fixed`, `absolute`, `relative`, `sticky`],
        inset: [{ inset: C() }],
        'inset-x': [{ 'inset-x': C() }],
        'inset-y': [{ 'inset-y': C() }],
        start: [{ 'inset-s': C(), start: C() }],
        end: [{ 'inset-e': C(), end: C() }],
        'inset-bs': [{ 'inset-bs': C() }],
        'inset-be': [{ 'inset-be': C() }],
        top: [{ top: C() }],
        right: [{ right: C() }],
        bottom: [{ bottom: C() }],
        left: [{ left: C() }],
        visibility: [`visible`, `invisible`, `collapse`],
        z: [{ z: [W, `auto`, Y, K] }],
        basis: [{ basis: [H, `full`, `auto`, s, ...S()] }],
        'flex-direction': [
          { flex: [`row`, `row-reverse`, `col`, `col-reverse`] }
        ],
        'flex-wrap': [{ flex: [`nowrap`, `wrap`, `wrap-reverse`] }],
        flex: [{ flex: [U, H, `auto`, `initial`, `none`, Y, K] }],
        grow: [{ grow: [``, U, Y, K] }],
        shrink: [{ shrink: [``, U, Y, K] }],
        order: [{ order: [W, `first`, `last`, `none`, Y, K] }],
        'grid-cols': [{ 'grid-cols': ne() }],
        'col-start-end': [{ col: re() }],
        'col-start': [{ 'col-start': w() }],
        'col-end': [{ 'col-end': w() }],
        'grid-rows': [{ 'grid-rows': ne() }],
        'row-start-end': [{ row: re() }],
        'row-start': [{ 'row-start': w() }],
        'row-end': [{ 'row-end': w() }],
        'grid-flow': [
          { 'grid-flow': [`row`, `col`, `dense`, `row-dense`, `col-dense`] }
        ],
        'auto-cols': [{ 'auto-cols': ie() }],
        'auto-rows': [{ 'auto-rows': ie() }],
        gap: [{ gap: S() }],
        'gap-x': [{ 'gap-x': S() }],
        'gap-y': [{ 'gap-y': S() }],
        'justify-content': [{ justify: [...T(), `normal`] }],
        'justify-items': [{ 'justify-items': [...E(), `normal`] }],
        'justify-self': [{ 'justify-self': [`auto`, ...E()] }],
        'align-content': [{ content: [`normal`, ...T()] }],
        'align-items': [{ items: [...E(), { baseline: [``, `last`] }] }],
        'align-self': [{ self: [`auto`, ...E(), { baseline: [``, `last`] }] }],
        'place-content': [{ 'place-content': T() }],
        'place-items': [{ 'place-items': [...E(), `baseline`] }],
        'place-self': [{ 'place-self': [`auto`, ...E()] }],
        p: [{ p: S() }],
        px: [{ px: S() }],
        py: [{ py: S() }],
        ps: [{ ps: S() }],
        pe: [{ pe: S() }],
        pbs: [{ pbs: S() }],
        pbe: [{ pbe: S() }],
        pt: [{ pt: S() }],
        pr: [{ pr: S() }],
        pb: [{ pb: S() }],
        pl: [{ pl: S() }],
        m: [{ m: D() }],
        mx: [{ mx: D() }],
        my: [{ my: D() }],
        ms: [{ ms: D() }],
        me: [{ me: D() }],
        mbs: [{ mbs: D() }],
        mbe: [{ mbe: D() }],
        mt: [{ mt: D() }],
        mr: [{ mr: D() }],
        mb: [{ mb: D() }],
        ml: [{ ml: D() }],
        'space-x': [{ 'space-x': S() }],
        'space-x-reverse': [`space-x-reverse`],
        'space-y': [{ 'space-y': S() }],
        'space-y-reverse': [`space-y-reverse`],
        size: [{ size: O() }],
        'inline-size': [{ inline: [`auto`, ...k()] }],
        'min-inline-size': [{ 'min-inline': [`auto`, ...k()] }],
        'max-inline-size': [{ 'max-inline': [`none`, ...k()] }],
        'block-size': [{ block: [`auto`, ...A()] }],
        'min-block-size': [{ 'min-block': [`auto`, ...A()] }],
        'max-block-size': [{ 'max-block': [`none`, ...A()] }],
        w: [{ w: [s, `screen`, ...O()] }],
        'min-w': [{ 'min-w': [s, `screen`, `none`, ...O()] }],
        'max-w': [
          { 'max-w': [s, `screen`, `none`, `prose`, { screen: [o] }, ...O()] }
        ],
        h: [{ h: [`screen`, `lh`, ...O()] }],
        'min-h': [{ 'min-h': [`screen`, `lh`, `none`, ...O()] }],
        'max-h': [{ 'max-h': [`screen`, `lh`, `none`, ...O()] }],
        'font-size': [{ text: [`base`, n, X, q] }],
        'font-smoothing': [`antialiased`, `subpixel-antialiased`],
        'font-style': [`italic`, `not-italic`],
        'font-weight': [{ font: [r, Ie, De] }],
        'font-stretch': [
          {
            'font-stretch': [
              `ultra-condensed`,
              `extra-condensed`,
              `condensed`,
              `semi-condensed`,
              `normal`,
              `semi-expanded`,
              `expanded`,
              `extra-expanded`,
              `ultra-expanded`,
              he,
              K
            ]
          }
        ],
        'font-family': [{ font: [Me, Oe, t] }],
        'font-features': [{ 'font-features': [K] }],
        'fvn-normal': [`normal-nums`],
        'fvn-ordinal': [`ordinal`],
        'fvn-slashed-zero': [`slashed-zero`],
        'fvn-figure': [`lining-nums`, `oldstyle-nums`],
        'fvn-spacing': [`proportional-nums`, `tabular-nums`],
        'fvn-fraction': [`diagonal-fractions`, `stacked-fractions`],
        tracking: [{ tracking: [i, Y, K] }],
        'line-clamp': [{ 'line-clamp': [U, `none`, Y, K] }],
        leading: [{ leading: [`none`, a, ...S()] }],
        'list-image': [{ 'list-image': [`none`, Y, K] }],
        'list-style-position': [{ list: [`inside`, `outside`] }],
        'list-style-type': [{ list: [`disc`, `decimal`, `none`, Y, K] }],
        'text-alignment': [
          { text: [`left`, `center`, `right`, `justify`, `start`, `end`] }
        ],
        'placeholder-color': [{ placeholder: j() }],
        'text-color': [{ text: j() }],
        'text-decoration': [
          `underline`,
          `overline`,
          `line-through`,
          `no-underline`
        ],
        'text-decoration-style': [{ decoration: [...F(), `wavy`] }],
        'text-decoration-thickness': [
          { decoration: [U, `from-font`, `auto`, X, Ne, q] }
        ],
        'text-decoration-color': [{ decoration: j() }],
        'underline-offset': [{ 'underline-offset': [U, `auto`, Y, K] }],
        'text-transform': [
          `uppercase`,
          `lowercase`,
          `capitalize`,
          `normal-case`
        ],
        'text-overflow': [`truncate`, `text-ellipsis`, `text-clip`],
        'text-wrap': [{ text: [`wrap`, `nowrap`, `balance`, `pretty`] }],
        indent: [{ indent: S() }],
        'tab-size': [{ tab: [W, Y, K] }],
        'vertical-align': [
          {
            align: [
              `baseline`,
              `top`,
              `middle`,
              `bottom`,
              `text-top`,
              `text-bottom`,
              `sub`,
              `super`,
              Y,
              K
            ]
          }
        ],
        whitespace: [
          {
            whitespace: [
              `normal`,
              `nowrap`,
              `pre`,
              `pre-line`,
              `pre-wrap`,
              `break-spaces`
            ]
          }
        ],
        break: [{ break: [`normal`, `words`, `all`, `keep`] }],
        wrap: [{ wrap: [`break-word`, `anywhere`, `normal`] }],
        hyphens: [{ hyphens: [`none`, `manual`, `auto`] }],
        content: [{ content: [`none`, Y, K] }],
        'bg-attachment': [{ bg: [`fixed`, `local`, `scroll`] }],
        'bg-clip': [{ 'bg-clip': [`border`, `padding`, `content`, `text`] }],
        'bg-origin': [{ 'bg-origin': [`border`, `padding`, `content`] }],
        'bg-position': [{ bg: ae() }],
        'bg-repeat': [{ bg: oe() }],
        'bg-size': [{ bg: se() }],
        'bg-image': [
          {
            bg: [
              `none`,
              {
                linear: [
                  { to: [`t`, `tr`, `r`, `br`, `b`, `bl`, `l`, `tl`] },
                  W,
                  Y,
                  K
                ],
                radial: [``, Y, K],
                conic: [``, W, Y, K]
              },
              Fe,
              Ae
            ]
          }
        ],
        'bg-color': [{ bg: j() }],
        'gradient-from-pos': [{ from: M() }],
        'gradient-via-pos': [{ via: M() }],
        'gradient-to-pos': [{ to: M() }],
        'gradient-from': [{ from: j() }],
        'gradient-via': [{ via: j() }],
        'gradient-to': [{ to: j() }],
        rounded: [{ rounded: N() }],
        'rounded-s': [{ 'rounded-s': N() }],
        'rounded-e': [{ 'rounded-e': N() }],
        'rounded-t': [{ 'rounded-t': N() }],
        'rounded-r': [{ 'rounded-r': N() }],
        'rounded-b': [{ 'rounded-b': N() }],
        'rounded-l': [{ 'rounded-l': N() }],
        'rounded-ss': [{ 'rounded-ss': N() }],
        'rounded-se': [{ 'rounded-se': N() }],
        'rounded-ee': [{ 'rounded-ee': N() }],
        'rounded-es': [{ 'rounded-es': N() }],
        'rounded-tl': [{ 'rounded-tl': N() }],
        'rounded-tr': [{ 'rounded-tr': N() }],
        'rounded-br': [{ 'rounded-br': N() }],
        'rounded-bl': [{ 'rounded-bl': N() }],
        'border-w': [{ border: P() }],
        'border-w-x': [{ 'border-x': P() }],
        'border-w-y': [{ 'border-y': P() }],
        'border-w-s': [{ 'border-s': P() }],
        'border-w-e': [{ 'border-e': P() }],
        'border-w-bs': [{ 'border-bs': P() }],
        'border-w-be': [{ 'border-be': P() }],
        'border-w-t': [{ 'border-t': P() }],
        'border-w-r': [{ 'border-r': P() }],
        'border-w-b': [{ 'border-b': P() }],
        'border-w-l': [{ 'border-l': P() }],
        'divide-x': [{ 'divide-x': P() }],
        'divide-x-reverse': [`divide-x-reverse`],
        'divide-y': [{ 'divide-y': P() }],
        'divide-y-reverse': [`divide-y-reverse`],
        'border-style': [{ border: [...F(), `hidden`, `none`] }],
        'divide-style': [{ divide: [...F(), `hidden`, `none`] }],
        'border-color': [{ border: j() }],
        'border-color-x': [{ 'border-x': j() }],
        'border-color-y': [{ 'border-y': j() }],
        'border-color-s': [{ 'border-s': j() }],
        'border-color-e': [{ 'border-e': j() }],
        'border-color-bs': [{ 'border-bs': j() }],
        'border-color-be': [{ 'border-be': j() }],
        'border-color-t': [{ 'border-t': j() }],
        'border-color-r': [{ 'border-r': j() }],
        'border-color-b': [{ 'border-b': j() }],
        'border-color-l': [{ 'border-l': j() }],
        'divide-color': [{ divide: j() }],
        'outline-style': [{ outline: [...F(), `none`, `hidden`] }],
        'outline-offset': [{ 'outline-offset': [U, Y, K] }],
        'outline-w': [{ outline: [``, U, X, q] }],
        'outline-color': [{ outline: j() }],
        shadow: [{ shadow: [``, `inner`, `none`, u, Z, J] }],
        'shadow-color': [{ shadow: j() }],
        'inset-shadow': [{ 'inset-shadow': [`none`, d, Z, J] }],
        'inset-shadow-color': [{ 'inset-shadow': j() }],
        'ring-w': [{ ring: P() }],
        'ring-w-inset': [`ring-inset`],
        'ring-color': [{ ring: j() }],
        'ring-offset-w': [{ 'ring-offset': [U, q] }],
        'ring-offset-color': [{ 'ring-offset': j() }],
        'inset-ring-w': [{ 'inset-ring': P() }],
        'inset-ring-color': [{ 'inset-ring': j() }],
        'text-shadow': [{ 'text-shadow': [`none`, ee, Z, J] }],
        'text-shadow-color': [{ 'text-shadow': j() }],
        opacity: [{ opacity: [U, Y, K] }],
        'mix-blend': [
          { 'mix-blend': [...ce(), `plus-darker`, `plus-lighter`] }
        ],
        'bg-blend': [{ 'bg-blend': ce() }],
        'mask-clip': [
          {
            'mask-clip': [
              `border`,
              `padding`,
              `content`,
              `fill`,
              `stroke`,
              `view`
            ]
          },
          `mask-no-clip`
        ],
        'mask-composite': [
          { mask: [`add`, `subtract`, `intersect`, `exclude`] }
        ],
        'mask-image-linear-pos': [{ 'mask-linear': [U] }],
        'mask-image-linear-from-pos': [{ 'mask-linear-from': I() }],
        'mask-image-linear-to-pos': [{ 'mask-linear-to': I() }],
        'mask-image-linear-from-color': [{ 'mask-linear-from': j() }],
        'mask-image-linear-to-color': [{ 'mask-linear-to': j() }],
        'mask-image-t-from-pos': [{ 'mask-t-from': I() }],
        'mask-image-t-to-pos': [{ 'mask-t-to': I() }],
        'mask-image-t-from-color': [{ 'mask-t-from': j() }],
        'mask-image-t-to-color': [{ 'mask-t-to': j() }],
        'mask-image-r-from-pos': [{ 'mask-r-from': I() }],
        'mask-image-r-to-pos': [{ 'mask-r-to': I() }],
        'mask-image-r-from-color': [{ 'mask-r-from': j() }],
        'mask-image-r-to-color': [{ 'mask-r-to': j() }],
        'mask-image-b-from-pos': [{ 'mask-b-from': I() }],
        'mask-image-b-to-pos': [{ 'mask-b-to': I() }],
        'mask-image-b-from-color': [{ 'mask-b-from': j() }],
        'mask-image-b-to-color': [{ 'mask-b-to': j() }],
        'mask-image-l-from-pos': [{ 'mask-l-from': I() }],
        'mask-image-l-to-pos': [{ 'mask-l-to': I() }],
        'mask-image-l-from-color': [{ 'mask-l-from': j() }],
        'mask-image-l-to-color': [{ 'mask-l-to': j() }],
        'mask-image-x-from-pos': [{ 'mask-x-from': I() }],
        'mask-image-x-to-pos': [{ 'mask-x-to': I() }],
        'mask-image-x-from-color': [{ 'mask-x-from': j() }],
        'mask-image-x-to-color': [{ 'mask-x-to': j() }],
        'mask-image-y-from-pos': [{ 'mask-y-from': I() }],
        'mask-image-y-to-pos': [{ 'mask-y-to': I() }],
        'mask-image-y-from-color': [{ 'mask-y-from': j() }],
        'mask-image-y-to-color': [{ 'mask-y-to': j() }],
        'mask-image-radial': [{ 'mask-radial': [Y, K] }],
        'mask-image-radial-from-pos': [{ 'mask-radial-from': I() }],
        'mask-image-radial-to-pos': [{ 'mask-radial-to': I() }],
        'mask-image-radial-from-color': [{ 'mask-radial-from': j() }],
        'mask-image-radial-to-color': [{ 'mask-radial-to': j() }],
        'mask-image-radial-shape': [{ mask: [`circle`, `ellipse`] }],
        'mask-image-radial-size': [
          {
            'mask-radial': [
              { closest: [`side`, `corner`], farthest: [`side`, `corner`] }
            ]
          }
        ],
        'mask-image-radial-pos': [{ 'mask-radial-at': v() }],
        'mask-image-conic-pos': [{ 'mask-conic': [U] }],
        'mask-image-conic-from-pos': [{ 'mask-conic-from': I() }],
        'mask-image-conic-to-pos': [{ 'mask-conic-to': I() }],
        'mask-image-conic-from-color': [{ 'mask-conic-from': j() }],
        'mask-image-conic-to-color': [{ 'mask-conic-to': j() }],
        'mask-mode': [{ mask: [`alpha`, `luminance`, `match`] }],
        'mask-origin': [
          {
            'mask-origin': [
              `border`,
              `padding`,
              `content`,
              `fill`,
              `stroke`,
              `view`
            ]
          }
        ],
        'mask-position': [{ mask: ae() }],
        'mask-repeat': [{ mask: oe() }],
        'mask-size': [{ mask: se() }],
        'mask-type': [{ 'mask-type': [`alpha`, `luminance`] }],
        'mask-image': [{ mask: [`none`, Y, K] }],
        filter: [{ filter: [``, `none`, Y, K] }],
        blur: [{ blur: le() }],
        brightness: [{ brightness: [U, Y, K] }],
        contrast: [{ contrast: [U, Y, K] }],
        'drop-shadow': [{ 'drop-shadow': [``, `none`, f, Z, J] }],
        'drop-shadow-color': [{ 'drop-shadow': j() }],
        grayscale: [{ grayscale: [``, U, Y, K] }],
        'hue-rotate': [{ 'hue-rotate': [U, Y, K] }],
        invert: [{ invert: [``, U, Y, K] }],
        saturate: [{ saturate: [U, Y, K] }],
        sepia: [{ sepia: [``, U, Y, K] }],
        'backdrop-filter': [{ 'backdrop-filter': [``, `none`, Y, K] }],
        'backdrop-blur': [{ 'backdrop-blur': le() }],
        'backdrop-brightness': [{ 'backdrop-brightness': [U, Y, K] }],
        'backdrop-contrast': [{ 'backdrop-contrast': [U, Y, K] }],
        'backdrop-grayscale': [{ 'backdrop-grayscale': [``, U, Y, K] }],
        'backdrop-hue-rotate': [{ 'backdrop-hue-rotate': [U, Y, K] }],
        'backdrop-invert': [{ 'backdrop-invert': [``, U, Y, K] }],
        'backdrop-opacity': [{ 'backdrop-opacity': [U, Y, K] }],
        'backdrop-saturate': [{ 'backdrop-saturate': [U, Y, K] }],
        'backdrop-sepia': [{ 'backdrop-sepia': [``, U, Y, K] }],
        'border-collapse': [{ border: [`collapse`, `separate`] }],
        'border-spacing': [{ 'border-spacing': S() }],
        'border-spacing-x': [{ 'border-spacing-x': S() }],
        'border-spacing-y': [{ 'border-spacing-y': S() }],
        'table-layout': [{ table: [`auto`, `fixed`] }],
        caption: [{ caption: [`top`, `bottom`] }],
        transition: [
          {
            transition: [
              ``,
              `all`,
              `colors`,
              `opacity`,
              `shadow`,
              `transform`,
              `none`,
              Y,
              K
            ]
          }
        ],
        'transition-behavior': [{ transition: [`normal`, `discrete`] }],
        duration: [{ duration: [U, `initial`, Y, K] }],
        ease: [{ ease: [`linear`, `initial`, h, Y, K] }],
        delay: [{ delay: [U, Y, K] }],
        animate: [{ animate: [`none`, g, Y, K] }],
        backface: [{ backface: [`hidden`, `visible`] }],
        perspective: [{ perspective: [p, Y, K] }],
        'perspective-origin': [{ 'perspective-origin': y() }],
        rotate: [{ rotate: R() }],
        'rotate-x': [{ 'rotate-x': R() }],
        'rotate-y': [{ 'rotate-y': R() }],
        'rotate-z': [{ 'rotate-z': R() }],
        scale: [{ scale: z() }],
        'scale-x': [{ 'scale-x': z() }],
        'scale-y': [{ 'scale-y': z() }],
        'scale-z': [{ 'scale-z': z() }],
        'scale-3d': [`scale-3d`],
        skew: [{ skew: B() }],
        'skew-x': [{ 'skew-x': B() }],
        'skew-y': [{ 'skew-y': B() }],
        transform: [{ transform: [Y, K, ``, `none`, `gpu`, `cpu`] }],
        'transform-origin': [{ origin: y() }],
        'transform-style': [{ transform: [`3d`, `flat`] }],
        translate: [{ translate: V() }],
        'translate-x': [{ 'translate-x': V() }],
        'translate-y': [{ 'translate-y': V() }],
        'translate-z': [{ 'translate-z': V() }],
        'translate-none': [`translate-none`],
        zoom: [{ zoom: [W, Y, K] }],
        accent: [{ accent: j() }],
        appearance: [{ appearance: [`none`, `auto`] }],
        'caret-color': [{ caret: j() }],
        'color-scheme': [
          {
            scheme: [
              `normal`,
              `dark`,
              `light`,
              `light-dark`,
              `only-dark`,
              `only-light`
            ]
          }
        ],
        cursor: [
          {
            cursor: [
              `auto`,
              `default`,
              `pointer`,
              `wait`,
              `text`,
              `move`,
              `help`,
              `not-allowed`,
              `none`,
              `context-menu`,
              `progress`,
              `cell`,
              `crosshair`,
              `vertical-text`,
              `alias`,
              `copy`,
              `no-drop`,
              `grab`,
              `grabbing`,
              `all-scroll`,
              `col-resize`,
              `row-resize`,
              `n-resize`,
              `e-resize`,
              `s-resize`,
              `w-resize`,
              `ne-resize`,
              `nw-resize`,
              `se-resize`,
              `sw-resize`,
              `ew-resize`,
              `ns-resize`,
              `nesw-resize`,
              `nwse-resize`,
              `zoom-in`,
              `zoom-out`,
              Y,
              K
            ]
          }
        ],
        'field-sizing': [{ 'field-sizing': [`fixed`, `content`] }],
        'pointer-events': [{ 'pointer-events': [`auto`, `none`] }],
        resize: [{ resize: [`none`, ``, `y`, `x`] }],
        'scroll-behavior': [{ scroll: [`auto`, `smooth`] }],
        'scrollbar-thumb-color': [{ 'scrollbar-thumb': j() }],
        'scrollbar-track-color': [{ 'scrollbar-track': j() }],
        'scrollbar-gutter': [
          { 'scrollbar-gutter': [`auto`, `stable`, `both`] }
        ],
        'scrollbar-w': [{ scrollbar: [`auto`, `thin`, `none`] }],
        'scroll-m': [{ 'scroll-m': S() }],
        'scroll-mx': [{ 'scroll-mx': S() }],
        'scroll-my': [{ 'scroll-my': S() }],
        'scroll-ms': [{ 'scroll-ms': S() }],
        'scroll-me': [{ 'scroll-me': S() }],
        'scroll-mbs': [{ 'scroll-mbs': S() }],
        'scroll-mbe': [{ 'scroll-mbe': S() }],
        'scroll-mt': [{ 'scroll-mt': S() }],
        'scroll-mr': [{ 'scroll-mr': S() }],
        'scroll-mb': [{ 'scroll-mb': S() }],
        'scroll-ml': [{ 'scroll-ml': S() }],
        'scroll-p': [{ 'scroll-p': S() }],
        'scroll-px': [{ 'scroll-px': S() }],
        'scroll-py': [{ 'scroll-py': S() }],
        'scroll-ps': [{ 'scroll-ps': S() }],
        'scroll-pe': [{ 'scroll-pe': S() }],
        'scroll-pbs': [{ 'scroll-pbs': S() }],
        'scroll-pbe': [{ 'scroll-pbe': S() }],
        'scroll-pt': [{ 'scroll-pt': S() }],
        'scroll-pr': [{ 'scroll-pr': S() }],
        'scroll-pb': [{ 'scroll-pb': S() }],
        'scroll-pl': [{ 'scroll-pl': S() }],
        'snap-align': [{ snap: [`start`, `end`, `center`, `align-none`] }],
        'snap-stop': [{ snap: [`normal`, `always`] }],
        'snap-type': [{ snap: [`none`, `x`, `y`, `both`] }],
        'snap-strictness': [{ snap: [`mandatory`, `proximity`] }],
        touch: [{ touch: [`auto`, `none`, `manipulation`] }],
        'touch-x': [{ 'touch-pan': [`x`, `left`, `right`] }],
        'touch-y': [{ 'touch-pan': [`y`, `up`, `down`] }],
        'touch-pz': [`touch-pinch-zoom`],
        select: [{ select: [`none`, `text`, `all`, `auto`] }],
        'will-change': [
          { 'will-change': [`auto`, `scroll`, `contents`, `transform`, Y, K] }
        ],
        fill: [{ fill: [`none`, ...j()] }],
        'stroke-w': [{ stroke: [U, X, q, Ee] }],
        stroke: [{ stroke: [`none`, ...j()] }],
        'forced-color-adjust': [{ 'forced-color-adjust': [`auto`, `none`] }]
      },
      conflictingClassGroups: {
        'container-named': [`container-type`],
        overflow: [`overflow-x`, `overflow-y`],
        overscroll: [`overscroll-x`, `overscroll-y`],
        inset: [
          `inset-x`,
          `inset-y`,
          `inset-bs`,
          `inset-be`,
          `start`,
          `end`,
          `top`,
          `right`,
          `bottom`,
          `left`
        ],
        'inset-x': [`start`, `end`, `right`, `left`],
        'inset-y': [`inset-bs`, `inset-be`, `top`, `bottom`],
        flex: [`basis`, `grow`, `shrink`],
        gap: [`gap-x`, `gap-y`],
        'place-content': [`align-content`, `justify-content`],
        'place-items': [`align-items`, `justify-items`],
        'place-self': [`align-self`, `justify-self`],
        p: [`px`, `py`, `ps`, `pe`, `pbs`, `pbe`, `pt`, `pr`, `pb`, `pl`],
        px: [`ps`, `pe`, `pr`, `pl`],
        py: [`pbs`, `pbe`, `pt`, `pb`],
        m: [`mx`, `my`, `ms`, `me`, `mbs`, `mbe`, `mt`, `mr`, `mb`, `ml`],
        mx: [`ms`, `me`, `mr`, `ml`],
        my: [`mbs`, `mbe`, `mt`, `mb`],
        size: [`w`, `h`],
        'fvn-normal': [
          `fvn-ordinal`,
          `fvn-slashed-zero`,
          `fvn-figure`,
          `fvn-spacing`,
          `fvn-fraction`
        ],
        'fvn-ordinal': [`fvn-normal`],
        'fvn-slashed-zero': [`fvn-normal`],
        'fvn-figure': [`fvn-normal`],
        'fvn-spacing': [`fvn-normal`],
        'fvn-fraction': [`fvn-normal`],
        'line-clamp': [`display`, `overflow`],
        sr: `not-sr.position.size.w.h.p.px.py.ps.pe.pbs.pbe.pt.pr.pb.pl.m.mx.my.ms.me.mbs.mbe.mt.mr.mb.ml.overflow.overflow-x.overflow-y.whitespace`.split(
          `.`
        ),
        'not-sr': [`sr`],
        rounded: [
          `rounded-s`,
          `rounded-e`,
          `rounded-t`,
          `rounded-r`,
          `rounded-b`,
          `rounded-l`,
          `rounded-ss`,
          `rounded-se`,
          `rounded-ee`,
          `rounded-es`,
          `rounded-tl`,
          `rounded-tr`,
          `rounded-br`,
          `rounded-bl`
        ],
        'rounded-s': [`rounded-ss`, `rounded-es`],
        'rounded-e': [`rounded-se`, `rounded-ee`],
        'rounded-t': [`rounded-tl`, `rounded-tr`],
        'rounded-r': [`rounded-tr`, `rounded-br`],
        'rounded-b': [`rounded-br`, `rounded-bl`],
        'rounded-l': [`rounded-tl`, `rounded-bl`],
        'border-spacing': [`border-spacing-x`, `border-spacing-y`],
        'border-w': [
          `border-w-x`,
          `border-w-y`,
          `border-w-s`,
          `border-w-e`,
          `border-w-bs`,
          `border-w-be`,
          `border-w-t`,
          `border-w-r`,
          `border-w-b`,
          `border-w-l`
        ],
        'border-w-x': [`border-w-s`, `border-w-e`, `border-w-r`, `border-w-l`],
        'border-w-y': [
          `border-w-bs`,
          `border-w-be`,
          `border-w-t`,
          `border-w-b`
        ],
        'border-color': [
          `border-color-x`,
          `border-color-y`,
          `border-color-s`,
          `border-color-e`,
          `border-color-bs`,
          `border-color-be`,
          `border-color-t`,
          `border-color-r`,
          `border-color-b`,
          `border-color-l`
        ],
        'border-color-x': [
          `border-color-s`,
          `border-color-e`,
          `border-color-r`,
          `border-color-l`
        ],
        'border-color-y': [
          `border-color-bs`,
          `border-color-be`,
          `border-color-t`,
          `border-color-b`
        ],
        'mask-image-x-from-pos': [
          `mask-image-r-from-pos`,
          `mask-image-l-from-pos`
        ],
        'mask-image-x-to-pos': [`mask-image-r-to-pos`, `mask-image-l-to-pos`],
        'mask-image-x-from-color': [
          `mask-image-r-from-color`,
          `mask-image-l-from-color`
        ],
        'mask-image-x-to-color': [
          `mask-image-r-to-color`,
          `mask-image-l-to-color`
        ],
        'mask-image-y-from-pos': [
          `mask-image-t-from-pos`,
          `mask-image-b-from-pos`
        ],
        'mask-image-y-to-pos': [`mask-image-t-to-pos`, `mask-image-b-to-pos`],
        'mask-image-y-from-color': [
          `mask-image-t-from-color`,
          `mask-image-b-from-color`
        ],
        'mask-image-y-to-color': [
          `mask-image-t-to-color`,
          `mask-image-b-to-color`
        ],
        translate: [`translate-x`, `translate-y`, `translate-none`],
        'translate-none': [
          `translate`,
          `translate-x`,
          `translate-y`,
          `translate-z`
        ],
        'scroll-m': [
          `scroll-mx`,
          `scroll-my`,
          `scroll-ms`,
          `scroll-me`,
          `scroll-mbs`,
          `scroll-mbe`,
          `scroll-mt`,
          `scroll-mr`,
          `scroll-mb`,
          `scroll-ml`
        ],
        'scroll-mx': [`scroll-ms`, `scroll-me`, `scroll-mr`, `scroll-ml`],
        'scroll-my': [`scroll-mbs`, `scroll-mbe`, `scroll-mt`, `scroll-mb`],
        'scroll-p': [
          `scroll-px`,
          `scroll-py`,
          `scroll-ps`,
          `scroll-pe`,
          `scroll-pbs`,
          `scroll-pbe`,
          `scroll-pt`,
          `scroll-pr`,
          `scroll-pb`,
          `scroll-pl`
        ],
        'scroll-px': [`scroll-ps`, `scroll-pe`, `scroll-pr`, `scroll-pl`],
        'scroll-py': [`scroll-pbs`, `scroll-pbe`, `scroll-pt`, `scroll-pb`],
        touch: [`touch-x`, `touch-y`, `touch-pz`],
        'touch-x': [`touch`],
        'touch-y': [`touch`],
        'touch-pz': [`touch`]
      },
      conflictingClassGroupModifiers: { 'font-size': [`leading`] },
      postfixLookupClassGroups: [`container-type`],
      orderSensitiveModifiers: [
        `*`,
        `**`,
        `after`,
        `backdrop`,
        `before`,
        `details-content`,
        `file`,
        `first-letter`,
        `first-line`,
        `marker`,
        `placeholder`,
        `selection`
      ]
    };
  });
function qe(...e) {
  return Ke(l(e));
}
export { l as a, u as i, f as n, s as o, d as r, qe as t };
