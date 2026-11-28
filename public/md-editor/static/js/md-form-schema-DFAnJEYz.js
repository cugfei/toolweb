import {
  $ as e,
  A as t,
  C as n,
  Ct as r,
  E as i,
  Et as a,
  F as o,
  H as s,
  K as c,
  L as l,
  O as u,
  Q as d,
  R as f,
  T as p,
  Tt as m,
  V as h,
  W as g,
  _,
  _t as v,
  b as y,
  ct as ee,
  dt as b,
  ft as te,
  ht as x,
  pt as S,
  tt as C,
  v as w,
  x as ne,
  xt as T,
  yt as E
} from './md-vendor_vue-CF0U36Rj.js';
import { t as re } from './md-Label-_OWLj_Mi.js';
import { t as ie } from './md-_plugin-vue_export-helper-BDNMzG2s.js';
var D = { class: `min-h-[auto] md:min-h-[64px]` },
  O = { class: `flex flex-1 flex-col justify-between` },
  ae = { class: `min-h-[40px] flex items-center w-full` },
  oe = { key: 0, class: `mt-1` },
  se = {
    key: 1,
    class: `mt-1 min-h-[20px] md:min-h-[24px] flex items-center text-[12px] text-red-500`
  },
  ce = ie(
    p({
      __name: `FormItem`,
      props: { label: {}, required: { type: Boolean }, error: {}, width: {} },
      setup(e) {
        let t = e;
        return (i, o) => {
          let s = re;
          return (
            h(),
            ne(`div`, D, [
              n(
                s,
                {
                  class: `mb-4 md:mb-[24px] flex flex-col md:flex-row md:items-start`,
                  style: m({
                    '--label-width': t.width ? `${t.width}px` : `150px`
                  })
                },
                {
                  default: C(() => [
                    w(
                      `span`,
                      {
                        class: r([
                          `mb-1 md:mb-0 md:mr-4 min-h-[auto] md:min-h-[40px] w-full md:w-[var(--label-width)] flex shrink-0 items-center justify-start md:justify-end text-sm whitespace-nowrap font-medium`,
                          { required: t.required }
                        ])
                      },
                      a(t.label),
                      3
                    ),
                    w(`div`, O, [
                      w(`div`, ae, [g(i.$slots, `default`, {}, void 0, !0)]),
                      i.$slots.hint
                        ? (h(),
                          ne(`div`, oe, [g(i.$slots, `hint`, {}, void 0, !0)]))
                        : y(``, !0),
                      e.error ? (h(), ne(`p`, se, a(e.error), 1)) : y(``, !0)
                    ])
                  ]),
                  _: 3
                },
                8,
                [`style`]
              )
            ])
          );
        };
      }
    }),
    [[`__scopeId`, `data-v-c3935112`]]
  );
function k(e) {
  return typeof e == `function`;
}
function A(e) {
  return e == null;
}
var j = (e) => e !== null && !!e && typeof e == `object` && !Array.isArray(e);
function M(e) {
  return Number(e) >= 0;
}
function le(e) {
  let t = parseFloat(e);
  return isNaN(t) ? e : t;
}
function ue(e) {
  return typeof e == `object` && !!e;
}
function de(e) {
  return e == null
    ? e === void 0
      ? `[object Undefined]`
      : `[object Null]`
    : Object.prototype.toString.call(e);
}
function N(e) {
  if (!ue(e) || de(e) !== `[object Object]`) return !1;
  if (Object.getPrototypeOf(e) === null) return !0;
  let t = e;
  for (; Object.getPrototypeOf(t) !== null; ) t = Object.getPrototypeOf(t);
  return Object.getPrototypeOf(e) === t;
}
function fe(e, t) {
  return (
    Object.keys(t).forEach((n) => {
      N(t[n]) && N(e[n])
        ? (e[n] || (e[n] = {}), fe(e[n], t[n]))
        : (e[n] = t[n]);
    }),
    e
  );
}
function pe(e) {
  let t = e.split(`.`);
  if (!t.length) return ``;
  let n = String(t[0]);
  for (let e = 1; e < t.length; e++)
    M(t[e]) ? (n += `[${t[e]}]`) : (n += `.${t[e]}`);
  return n;
}
var me = {};
function he(e) {
  return me[e];
}
function P(e, t, n) {
  typeof n.value == `object` && (n.value = F(n.value)),
    !n.enumerable ||
    n.get ||
    n.set ||
    !n.configurable ||
    !n.writable ||
    t === `__proto__`
      ? Object.defineProperty(e, t, n)
      : (e[t] = n.value);
}
function F(e) {
  if (typeof e != `object`) return e;
  var t = 0,
    n,
    r,
    i,
    a = Object.prototype.toString.call(e);
  if (
    (a === `[object Object]`
      ? (i = Object.create(e.__proto__ || null))
      : a === `[object Array]`
        ? (i = Array(e.length))
        : a === `[object Set]`
          ? ((i = new Set()),
            e.forEach(function (e) {
              i.add(F(e));
            }))
          : a === `[object Map]`
            ? ((i = new Map()),
              e.forEach(function (e, t) {
                i.set(F(t), F(e));
              }))
            : a === `[object Date]`
              ? (i = new Date(+e))
              : a === `[object RegExp]`
                ? (i = new RegExp(e.source, e.flags))
                : a === `[object DataView]`
                  ? (i = new e.constructor(F(e.buffer)))
                  : a === `[object ArrayBuffer]`
                    ? (i = e.slice(0))
                    : a.slice(-6) === `Array]` && (i = new e.constructor(e)),
    i)
  ) {
    for (r = Object.getOwnPropertySymbols(e); t < r.length; t++)
      P(i, r[t], Object.getOwnPropertyDescriptor(e, r[t]));
    for (t = 0, r = Object.getOwnPropertyNames(e); t < r.length; t++)
      (Object.hasOwnProperty.call(i, (n = r[t])) && i[n] === e[n]) ||
        P(i, n, Object.getOwnPropertyDescriptor(e, n));
  }
  return i || e;
}
var ge = Symbol(`vee-validate-form`),
  _e = Symbol(`vee-validate-form-context`),
  ve = Symbol(`vee-validate-field-instance`),
  ye = Symbol(`Default empty value`),
  be = typeof window < `u`;
function xe(e) {
  return k(e) && !!e.__locatorRef;
}
function I(e) {
  return !!e && k(e.parse) && e.__type === `VVTypedSchema`;
}
function Se(e) {
  return !!e && k(e.validate);
}
function Ce(e) {
  return e === `checkbox` || e === `radio`;
}
function we(e) {
  return j(e) || Array.isArray(e);
}
function Te(e) {
  return Array.isArray(e)
    ? e.length === 0
    : j(e) && Object.keys(e).length === 0;
}
function Ee(e) {
  return /^\[.+\]$/i.test(e);
}
function De(e) {
  return Oe(e) && e.multiple;
}
function Oe(e) {
  return e.tagName === `SELECT`;
}
function ke(e, t) {
  let n =
    ![!1, null, void 0, 0].includes(t.multiple) && !Number.isNaN(t.multiple);
  return e === `select` && `multiple` in t && n;
}
function Ae(e, t) {
  return !ke(e, t) && t.type !== `file` && !Ce(t.type);
}
function je(e) {
  return Me(e) && e.target && `submit` in e.target;
}
function Me(e) {
  return e
    ? !!(
        (typeof Event < `u` && k(Event) && e instanceof Event) ||
        (e && e.srcElement)
      )
    : !1;
}
function Ne(e, t) {
  return t in e && e[t] !== ye;
}
function L(e, t) {
  if (e === t) return !0;
  if (e && t && typeof e == `object` && typeof t == `object`) {
    if (e.constructor !== t.constructor) return !1;
    var n, r, i;
    if (Array.isArray(e)) {
      if (((n = e.length), n != t.length)) return !1;
      for (r = n; r-- !== 0; ) if (!L(e[r], t[r])) return !1;
      return !0;
    }
    if (e instanceof Map && t instanceof Map) {
      if (e.size !== t.size) return !1;
      for (r of e.entries()) if (!t.has(r[0])) return !1;
      for (r of e.entries()) if (!L(r[1], t.get(r[0]))) return !1;
      return !0;
    }
    if (Fe(e) && Fe(t))
      return (
        e.size === t.size &&
        e.name === t.name &&
        e.lastModified === t.lastModified &&
        e.type === t.type
      );
    if (e instanceof Set && t instanceof Set) {
      if (e.size !== t.size) return !1;
      for (r of e.entries()) if (!t.has(r[0])) return !1;
      return !0;
    }
    if (ArrayBuffer.isView(e) && ArrayBuffer.isView(t)) {
      if (((n = e.length), n != t.length)) return !1;
      for (r = n; r-- !== 0; ) if (e[r] !== t[r]) return !1;
      return !0;
    }
    if (e.constructor === RegExp)
      return e.source === t.source && e.flags === t.flags;
    if (e.valueOf !== Object.prototype.valueOf)
      return e.valueOf() === t.valueOf();
    if (e.toString !== Object.prototype.toString)
      return e.toString() === t.toString();
    if (
      ((e = Pe(e)),
      (t = Pe(t)),
      (i = Object.keys(e)),
      (n = i.length),
      n !== Object.keys(t).length)
    )
      return !1;
    for (r = n; r-- !== 0; )
      if (!Object.prototype.hasOwnProperty.call(t, i[r])) return !1;
    for (r = n; r-- !== 0; ) {
      var a = i[r];
      if (!L(e[a], t[a])) return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function Pe(e) {
  return Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0));
}
function Fe(e) {
  return be ? e instanceof File : !1;
}
function Ie(e) {
  return Ee(e) ? e.replace(/\[|\]/gi, ``) : e;
}
function R(e, t, n) {
  return e
    ? Ee(t)
      ? e[Ie(t)]
      : (t || ``)
          .split(/\.|\[(\d+)\]/)
          .filter(Boolean)
          .reduce((e, t) => (we(e) && t in e ? e[t] : n), e)
    : n;
}
function z(e, t, n) {
  if (Ee(t)) {
    e[Ie(t)] = n;
    return;
  }
  let r = t.split(/\.|\[(\d+)\]/).filter(Boolean),
    i = e;
  for (let e = 0; e < r.length; e++) {
    if (e === r.length - 1) {
      i[r[e]] = n;
      return;
    }
    (!(r[e] in i) || A(i[r[e]])) && (i[r[e]] = M(r[e + 1]) ? [] : {}),
      (i = i[r[e]]);
  }
}
function Le(e, t) {
  Array.isArray(e) && M(t) ? e.splice(Number(t), 1) : j(e) && delete e[t];
}
function Re(e, t) {
  if (Ee(t)) {
    delete e[Ie(t)];
    return;
  }
  let n = t.split(/\.|\[(\d+)\]/).filter(Boolean),
    r = e;
  for (let e = 0; e < n.length; e++) {
    if (e === n.length - 1) {
      Le(r, n[e]);
      break;
    }
    if (!(n[e] in r) || A(r[n[e]])) break;
    r = r[n[e]];
  }
  let i = n.map((t, r) => R(e, n.slice(0, r).join(`.`)));
  for (let t = i.length - 1; t >= 0; t--)
    Te(i[t]) && (t === 0 ? Le(e, n[0]) : Le(i[t - 1], n[t - 1]));
}
function B(e) {
  return Object.keys(e);
}
function V(e, n = void 0) {
  return i()?.provides[e] || t(e, n);
}
function ze(e, t, n) {
  if (Array.isArray(e)) {
    let n = [...e],
      r = n.findIndex((e) => L(e, t));
    return r >= 0 ? n.splice(r, 1) : n.push(t), n;
  }
  return L(e, t) ? n : t;
}
function Be(e, t = 0) {
  let n = null,
    r = [];
  return function (...i) {
    return (
      n && clearTimeout(n),
      (n = setTimeout(() => {
        let t = e(...i);
        r.forEach((e) => e(t)), (r = []);
      }, t)),
      new Promise((e) => r.push(e))
    );
  };
}
function Ve(e, t) {
  return j(t) && t.number ? le(e) : e;
}
function He(e, t) {
  let n;
  return async function (...r) {
    let i = e(...r);
    n = i;
    let a = await i;
    return i === n ? ((n = void 0), t(a, r)) : a;
  };
}
function Ue({ get: e, set: t }) {
  let n = S(F(e()));
  return (
    d(
      e,
      (e) => {
        L(e, n.value) || (n.value = F(e));
      },
      { deep: !0 }
    ),
    d(
      n,
      (n) => {
        L(n, e()) || t(F(n));
      },
      { deep: !0 }
    ),
    n
  );
}
function We(e) {
  return Array.isArray(e) ? e : e ? [e] : [];
}
function Ge(e, t) {
  let n = {};
  for (let r in e) t.includes(r) || (n[r] = e[r]);
  return n;
}
function Ke(e) {
  let t = null,
    n = [];
  return function (...r) {
    let i = o(() => {
      if (t !== i) return;
      let a = e(...r);
      n.forEach((e) => e(a)), (n = []), (t = null);
    });
    return (t = i), new Promise((e) => n.push(e));
  };
}
function qe(e, t, n) {
  return t.slots.default
    ? typeof e == `string` || !e
      ? t.slots.default(n())
      : {
          default: () => {
            var e;
            return (e = t.slots).default?.call(e, n());
          }
        }
    : t.slots.default;
}
function Je(e) {
  if (Ye(e)) return e._value;
}
function Ye(e) {
  return `_value` in e;
}
function Xe(e) {
  return e.type === `number` || e.type === `range`
    ? Number.isNaN(e.valueAsNumber)
      ? e.value
      : e.valueAsNumber
    : e.value;
}
function Ze(e) {
  if (!Me(e)) return e;
  let t = e.target;
  if (Ce(t.type) && Ye(t)) return Je(t);
  if (t.type === `file` && t.files) {
    let e = Array.from(t.files);
    return t.multiple ? e : e[0];
  }
  if (De(t))
    return Array.from(t.options)
      .filter((e) => e.selected && !e.disabled)
      .map(Je);
  if (Oe(t)) {
    let e = Array.from(t.options).find((e) => e.selected);
    return e ? Je(e) : t.value;
  }
  return Xe(t);
}
function Qe(e) {
  let t = {};
  return (
    Object.defineProperty(t, '_$$isNormalized', {
      value: !0,
      writable: !1,
      enumerable: !1,
      configurable: !1
    }),
    e
      ? j(e) && e._$$isNormalized
        ? e
        : j(e)
          ? Object.keys(e).reduce((t, n) => {
              let r = $e(e[n]);
              return e[n] !== !1 && (t[n] = et(r)), t;
            }, t)
          : typeof e == `string`
            ? e.split(`|`).reduce((e, t) => {
                let n = tt(t);
                return n.name && (e[n.name] = et(n.params)), e;
              }, t)
            : t
      : t
  );
}
function $e(e) {
  return e === !0 ? [] : Array.isArray(e) || j(e) ? e : [e];
}
function et(e) {
  let t = (e) => (typeof e == `string` && e[0] === `@` ? nt(e.slice(1)) : e);
  return Array.isArray(e)
    ? e.map(t)
    : e instanceof RegExp
      ? [e]
      : Object.keys(e).reduce((n, r) => ((n[r] = t(e[r])), n), {});
}
var tt = (e) => {
  let t = [],
    n = e.split(`:`)[0];
  return (
    e.includes(`:`) && (t = e.split(`:`).slice(1).join(`:`).split(`,`)),
    { name: n, params: t }
  );
};
function nt(e) {
  let t = (t) => R(t, e) ?? t[e];
  return (t.__locatorRef = e), t;
}
function rt(e) {
  return Array.isArray(e)
    ? e.filter(xe)
    : B(e)
        .filter((t) => xe(e[t]))
        .map((t) => e[t]);
}
var it = Object.assign(
    {},
    {
      generateMessage: ({ field: e }) => `${e} is not valid.`,
      bails: !0,
      validateOnBlur: !0,
      validateOnChange: !0,
      validateOnInput: !1,
      validateOnModelUpdate: !0
    }
  ),
  at = () => it;
async function ot(e, t, n = {}) {
  let r = n?.bails,
    i = await st(
      {
        name: n?.name || `{field}`,
        rules: t,
        label: n?.label,
        bails: r ?? !0,
        formData: n?.values || {}
      },
      e
    );
  return Object.assign(Object.assign({}, i), { valid: !i.errors.length });
}
async function st(e, t) {
  let n = e.rules;
  if (I(n) || Se(n))
    return ut(t, Object.assign(Object.assign({}, e), { rules: n }));
  if (k(n) || Array.isArray(n)) {
    let r = {
        field: e.label || e.name,
        name: e.name,
        label: e.label,
        form: e.formData,
        value: t
      },
      i = Array.isArray(n) ? n : [n],
      a = i.length,
      o = [];
    for (let n = 0; n < a; n++) {
      let a = i[n],
        s = await a(t, r);
      if (typeof s == `string` || Array.isArray(s) || !s) {
        if (Array.isArray(s)) o.push(...s);
        else {
          let e = typeof s == `string` ? s : ft(r);
          o.push(e);
        }
        if (e.bails) return { errors: o };
      }
    }
    return { errors: o };
  }
  let r = Object.assign(Object.assign({}, e), { rules: Qe(n) }),
    i = [],
    a = Object.keys(r.rules),
    o = a.length;
  for (let n = 0; n < o; n++) {
    let o = a[n],
      s = await dt(r, t, { name: o, params: r.rules[o] });
    if (s.error && (i.push(s.error), e.bails)) return { errors: i };
  }
  return { errors: i };
}
function ct(e) {
  return !!e && e.name === `ValidationError`;
}
function lt(e) {
  return {
    __type: `VVTypedSchema`,
    async parse(t, n) {
      try {
        return {
          output: await e.validate(t, {
            abortEarly: !1,
            context: n?.formData || {}
          }),
          errors: []
        };
      } catch (e) {
        if (!ct(e)) throw e;
        if (!e.inner?.length && e.errors.length)
          return { errors: [{ path: e.path, errors: e.errors }] };
        let t = e.inner.reduce((e, t) => {
          let n = t.path || ``;
          return (
            e[n] || (e[n] = { errors: [], path: n }),
            e[n].errors.push(...t.errors),
            e
          );
        }, {});
        return { errors: Object.values(t) };
      }
    }
  };
}
async function ut(e, t) {
  let n = await (I(t.rules) ? t.rules : lt(t.rules)).parse(e, {
      formData: t.formData
    }),
    r = [];
  for (let e of n.errors) e.errors.length && r.push(...e.errors);
  return { value: n.value, errors: r };
}
async function dt(e, t, n) {
  let r = he(n.name);
  if (!r) throw Error(`No such validator '${n.name}' exists.`);
  let i = pt(n.params, e.formData),
    a = {
      field: e.label || e.name,
      name: e.name,
      label: e.label,
      value: t,
      form: e.formData,
      rule: Object.assign(Object.assign({}, n), { params: i })
    },
    o = await r(t, i, a);
  return typeof o == `string` ? { error: o } : { error: o ? void 0 : ft(a) };
}
function ft(e) {
  let t = at().generateMessage;
  return t ? t(e) : `Field is invalid`;
}
function pt(e, t) {
  let n = (e) => (xe(e) ? e(t) : e);
  return Array.isArray(e)
    ? e.map(n)
    : Object.keys(e).reduce((t, r) => ((t[r] = n(e[r])), t), {});
}
async function mt(e, t) {
  let n = await (I(e) ? e : lt(e)).parse(F(t), { formData: F(t) }),
    r = {},
    i = {};
  for (let e of n.errors) {
    let t = e.errors,
      n = (e.path || ``).replace(/\["(\d+)"\]/g, (e, t) => `[${t}]`);
    (r[n] = { valid: !t.length, errors: t }), t.length && (i[n] = t[0]);
  }
  return {
    valid: !n.errors.length,
    results: r,
    errors: i,
    values: n.value,
    source: `schema`
  };
}
async function ht(e, t, n) {
  let r = B(e).map(async (r) => {
      let i = n?.names?.[r],
        a = await ot(R(t, r), e[r], {
          name: i?.name || r,
          label: i?.label,
          values: t,
          bails: n?.bailsMap?.[r] ?? !0
        });
      return Object.assign(Object.assign({}, a), { path: r });
    }),
    i = !0,
    a = await Promise.all(r),
    o = {},
    s = {};
  for (let e of a)
    (o[e.path] = { valid: e.valid, errors: e.errors }),
      e.valid || ((i = !1), (s[e.path] = e.errors[0]));
  return { valid: i, results: o, errors: s, source: `schema` };
}
var gt = 0;
function _t(e, t) {
  let {
    value: n,
    initialValue: r,
    setInitialValue: i
  } = vt(e, t.modelValue, t.form);
  if (!t.form) {
    let { errors: a, setErrors: o } = xt(),
      s = gt >= 2 ** 53 - 1 ? 0 : ++gt,
      c = bt(n, r, a, t.schema);
    function l(e) {
      `value` in e && (n.value = e.value),
        `errors` in e && o(e.errors),
        `touched` in e && (c.touched = e.touched ?? c.touched),
        `initialValue` in e && i(e.initialValue);
    }
    return {
      id: s,
      path: e,
      value: n,
      initialValue: r,
      meta: c,
      flags: { pendingUnmount: { [s]: !1 }, pendingReset: !1 },
      errors: a,
      setState: l
    };
  }
  let a = t.form.createPathState(e, {
      bails: t.bails,
      label: t.label,
      type: t.type,
      validate: t.validate,
      schema: t.schema
    }),
    o = _(() => a.errors);
  function s(r) {
    var a, o;
    `value` in r && (n.value = r.value),
      `errors` in r &&
        ((a = t.form) == null || a.setFieldError(T(e), r.errors)),
      `touched` in r &&
        ((o = t.form) == null || o.setFieldTouched(T(e), r.touched ?? !1)),
      `initialValue` in r && i(r.initialValue);
  }
  return {
    id: Array.isArray(a.id) ? a.id[a.id.length - 1] : a.id,
    path: e,
    value: n,
    errors: o,
    meta: a,
    initialValue: r,
    flags: a.__flags,
    setState: s
  };
}
function vt(e, t, n) {
  let r = S(T(t));
  function i() {
    return n ? R(n.initialValues.value, T(e), T(r)) : T(r);
  }
  function a(t) {
    n ? n.setFieldInitialValue(T(e), t, !0) : (r.value = t);
  }
  let o = _(i);
  if (!n) return { value: S(i()), initialValue: o, setInitialValue: a };
  let s = yt(t, n, o, e);
  return (
    n.stageInitialValue(T(e), s, !0),
    {
      value: _({
        get() {
          return R(n.values, T(e));
        },
        set(t) {
          n.setFieldValue(T(e), t, !1);
        }
      }),
      initialValue: o,
      setInitialValue: a
    }
  );
}
function yt(e, t, n, r) {
  return ee(e) ? T(e) : e === void 0 ? R(t.values, T(r), T(n)) : e;
}
function bt(e, t, n, r) {
  let i = _(() => {
      var e;
      return (e = E(r))?.describe?.call(e).required ?? !1;
    }),
    a = b({
      touched: !1,
      pending: !1,
      valid: !0,
      required: i,
      validated: !!T(n).length,
      initialValue: _(() => T(t)),
      dirty: _(() => !L(T(e), T(t)))
    });
  return (
    d(
      n,
      (e) => {
        a.valid = !e.length;
      },
      { immediate: !0, flush: `sync` }
    ),
    a
  );
}
function xt() {
  let e = S([]);
  return {
    errors: e,
    setErrors: (t) => {
      e.value = We(t);
    }
  };
}
function St(e, t, n) {
  return Ce(n?.type) ? Tt(e, t, n) : Ct(e, t, n);
}
function Ct(e, t, n) {
  let {
      initialValue: r,
      validateOnMount: a,
      bails: o,
      type: c,
      checkedValue: u,
      label: p,
      validateOnValueUpdate: m,
      uncheckedValue: h,
      controlled: g,
      keepValueOnUnmount: v,
      syncVModel: y,
      form: b
    } = wt(n),
    te = g ? V(ge) : void 0,
    x = b || te,
    S = _(() => pe(E(e))),
    C = _(() => {
      if (E(x?.schema)) return;
      let e = T(t);
      return Se(e) || I(e) || k(e) || Array.isArray(e) ? e : Qe(e);
    }),
    w = !k(C.value) && I(E(t)),
    {
      id: ne,
      value: re,
      initialValue: ie,
      meta: D,
      setState: O,
      errors: ae,
      flags: oe
    } = _t(S, {
      modelValue: r,
      form: x,
      bails: o,
      label: p,
      type: c,
      validate: C.value ? le : void 0,
      schema: w ? t : void 0
    }),
    se = _(() => ae.value[0]);
  y &&
    Et({
      value: re,
      prop: y,
      handleChange: ue,
      shouldValidate: () => m && !oe.pendingReset
    });
  let ce = (e, t = !1) => {
    (D.touched = !0), t && j();
  };
  async function A(e) {
    if (x?.validateSchema) {
      let { results: t } = await x.validateSchema(e);
      return t[E(S)] ?? { valid: !0, errors: [] };
    }
    return C.value
      ? ot(re.value, C.value, {
          name: E(S),
          label: E(p),
          values: x?.values ?? {},
          bails: o
        })
      : { valid: !0, errors: [] };
  }
  let j = He(
      async () => ((D.pending = !0), (D.validated = !0), A(`validated-only`)),
      (e) => (
        oe.pendingUnmount[P.id] ||
          (O({ errors: e.errors }), (D.pending = !1), (D.valid = e.valid)),
        e
      )
    ),
    M = He(
      async () => A(`silent`),
      (e) => ((D.valid = e.valid), e)
    );
  function le(e) {
    return e?.mode === `silent` ? M() : j();
  }
  function ue(e, t = !0) {
    me(Ze(e), t);
  }
  f(() => {
    if (a) return j();
    (x && x.validateSchema) || M();
  });
  function de(e) {
    D.touched = e;
  }
  function N(e) {
    let t = e && `value` in e ? e.value : ie.value;
    O({
      value: F(t),
      initialValue: F(t),
      touched: e?.touched ?? !1,
      errors: e?.errors || []
    }),
      (D.pending = !1),
      (D.validated = !1),
      M();
  }
  let fe = i();
  function me(e, t = !0) {
    (re.value = fe && y ? Ve(e, fe.props.modelModifiers) : e), (t ? j : M)();
  }
  function he(e) {
    O({ errors: Array.isArray(e) ? e : [e] });
  }
  let P = {
    id: ne,
    name: S,
    label: p,
    value: _({
      get() {
        return re.value;
      },
      set(e) {
        me(e, m);
      }
    }),
    meta: D,
    errors: ae,
    errorMessage: se,
    type: c,
    checkedValue: u,
    uncheckedValue: h,
    bails: o,
    keepValueOnUnmount: v,
    resetField: N,
    handleReset: () => N(),
    validate: le,
    handleChange: ue,
    handleBlur: ce,
    setState: O,
    setTouched: de,
    setErrors: he,
    setValue: me
  };
  if (
    (s(ve, P),
    ee(t) &&
      typeof T(t) != `function` &&
      d(
        t,
        (e, t) => {
          L(e, t) || (D.validated ? j() : M());
        },
        { deep: !0 }
      ),
    !x)
  )
    return P;
  let _e = _(() => {
    let e = C.value;
    return !e || k(e) || Se(e) || I(e) || Array.isArray(e)
      ? {}
      : Object.keys(e).reduce((t, n) => {
          let r = rt(e[n])
            .map((e) => e.__locatorRef)
            .reduce((e, t) => {
              let n = R(x.values, t) || x.values[t];
              return n !== void 0 && (e[t] = n), e;
            }, {});
          return Object.assign(t, r), t;
        }, {});
  });
  return (
    d(_e, (e, t) => {
      Object.keys(e).length && (L(e, t) || (D.validated ? j() : M()));
    }),
    l(() => {
      let e = E(P.keepValueOnUnmount) ?? E(x.keepValuesOnUnmount),
        t = E(S);
      if (e || !x || oe.pendingUnmount[P.id]) {
        x?.removePathState(t, ne);
        return;
      }
      oe.pendingUnmount[P.id] = !0;
      let n = x.getPathState(t);
      if (
        Array.isArray(n?.id) && n?.multiple
          ? n?.id.includes(P.id)
          : n?.id === P.id
      ) {
        if (n?.multiple && Array.isArray(n.value)) {
          let e = n.value.findIndex((e) => L(e, E(P.checkedValue)));
          if (e > -1) {
            let r = [...n.value];
            r.splice(e, 1), x.setFieldValue(t, r);
          }
          Array.isArray(n.id) && n.id.splice(n.id.indexOf(P.id), 1);
        } else x.unsetPathValue(E(S));
        x.removePathState(t, ne);
      }
    }),
    P
  );
}
function wt(e) {
  let t = () => ({
      initialValue: void 0,
      validateOnMount: !1,
      bails: !0,
      label: void 0,
      validateOnValueUpdate: !0,
      keepValueOnUnmount: void 0,
      syncVModel: !1,
      controlled: !0
    }),
    n = !!e?.syncVModel,
    r =
      typeof e?.syncVModel == `string`
        ? e.syncVModel
        : e?.modelPropName || `modelValue`,
    a = n && !(`initialValue` in (e || {})) ? Dt(i(), r) : e?.initialValue;
  if (!e) return Object.assign(Object.assign({}, t()), { initialValue: a });
  let o = `valueProp` in e ? e.valueProp : e.checkedValue,
    s = `standalone` in e ? !e.standalone : e.controlled,
    c = e?.modelPropName || e?.syncVModel || !1;
  return Object.assign(Object.assign(Object.assign({}, t()), e || {}), {
    initialValue: a,
    controlled: s ?? !0,
    checkedValue: o,
    syncVModel: c
  });
}
function Tt(e, t, n) {
  let r = n?.standalone ? void 0 : V(ge),
    i = n?.checkedValue,
    a = n?.uncheckedValue;
  function o(t) {
    let o = t.handleChange,
      s = _(() => {
        let e = E(t.value),
          n = E(i);
        return Array.isArray(e) ? e.findIndex((e) => L(e, n)) >= 0 : L(n, e);
      });
    function c(c, l = !0) {
      if (s.value === c?.target?.checked) {
        l && t.validate();
        return;
      }
      let u = E(e),
        d = r?.getPathState(u),
        f = Ze(c),
        p = E(i) ?? f;
      r && d?.multiple && d.type === `checkbox`
        ? (p = ze(R(r.values, u) || [], p, void 0))
        : n?.type === `checkbox` && (p = ze(E(t.value), p, E(a))),
        o(p, l);
    }
    return Object.assign(Object.assign({}, t), {
      checked: s,
      checkedValue: i,
      uncheckedValue: a,
      handleChange: c
    });
  }
  return o(Ct(e, t, n));
}
function Et({ prop: e, value: t, handleChange: n, shouldValidate: r }) {
  let a = i();
  if (!a || !e) return;
  let o = typeof e == `string` ? e : `modelValue`,
    s = `update:${o}`;
  o in a.props &&
    (d(t, (e) => {
      L(e, Dt(a, o)) || a.emit(s, e);
    }),
    d(
      () => Dt(a, o),
      (e) => {
        if (e === ye && t.value === void 0) return;
        let i = e === ye ? void 0 : e;
        L(i, t.value) || n(i, r());
      }
    ));
}
function Dt(e, t) {
  if (e) return e.props[t];
}
var Ot = p({
  name: `Field`,
  inheritAttrs: !1,
  props: {
    as: { type: [String, Object], default: void 0 },
    name: { type: String, required: !0 },
    rules: { type: [Object, String, Function], default: void 0 },
    validateOnMount: { type: Boolean, default: !1 },
    validateOnBlur: { type: Boolean, default: void 0 },
    validateOnChange: { type: Boolean, default: void 0 },
    validateOnInput: { type: Boolean, default: void 0 },
    validateOnModelUpdate: { type: Boolean, default: void 0 },
    bails: { type: Boolean, default: () => at().bails },
    label: { type: String, default: void 0 },
    uncheckedValue: { type: null, default: void 0 },
    modelValue: { type: null, default: ye },
    modelModifiers: { type: null, default: () => ({}) },
    'onUpdate:modelValue': { type: null, default: void 0 },
    standalone: { type: Boolean, default: !1 },
    keepValue: { type: Boolean, default: void 0 }
  },
  setup(e, t) {
    let n = v(e, `rules`),
      r = v(e, `name`),
      i = v(e, `label`),
      a = v(e, `uncheckedValue`),
      o = v(e, `keepValue`),
      {
        errors: s,
        value: l,
        errorMessage: d,
        validate: f,
        handleChange: p,
        handleBlur: m,
        setTouched: h,
        resetField: g,
        handleReset: y,
        meta: ee,
        checked: b,
        setErrors: te,
        setValue: x
      } = St(r, n, {
        validateOnMount: e.validateOnMount,
        bails: e.bails,
        standalone: e.standalone,
        type: t.attrs.type,
        initialValue: jt(e, t),
        checkedValue: t.attrs.value,
        uncheckedValue: a,
        label: i,
        validateOnValueUpdate: e.validateOnModelUpdate,
        keepValueOnUnmount: o,
        syncVModel: !0
      }),
      S = function (e, t = !0) {
        p(e, t);
      },
      C = _(() => {
        let {
          validateOnInput: n,
          validateOnChange: r,
          validateOnBlur: i,
          validateOnModelUpdate: a
        } = At(e);
        function o(e) {
          m(e, i), k(t.attrs.onBlur) && t.attrs.onBlur(e);
        }
        function s(e) {
          S(e, n), k(t.attrs.onInput) && t.attrs.onInput(e);
        }
        function c(e) {
          S(e, r), k(t.attrs.onChange) && t.attrs.onChange(e);
        }
        let l = { name: e.name, onBlur: o, onInput: s, onChange: c };
        return (l[`onUpdate:modelValue`] = (e) => S(e, a)), l;
      }),
      w = _(() => {
        let n = Object.assign({}, C.value);
        return (
          Ce(t.attrs.type) && b && (n.checked = b.value),
          Ae(kt(e, t), t.attrs) && (n.value = l.value),
          n
        );
      }),
      ne = _(() =>
        Object.assign(Object.assign({}, C.value), { modelValue: l.value })
      );
    function T() {
      return {
        field: w.value,
        componentField: ne.value,
        value: l.value,
        meta: ee,
        errors: s.value,
        errorMessage: d.value,
        validate: f,
        resetField: g,
        handleChange: S,
        handleInput: (e) => S(e, !1),
        handleReset: y,
        handleBlur: C.value.onBlur,
        setTouched: h,
        setErrors: te,
        setValue: x
      };
    }
    return (
      t.expose({
        value: l,
        meta: ee,
        errors: s,
        errorMessage: d,
        setErrors: te,
        setTouched: h,
        setValue: x,
        reset: g,
        validate: f,
        handleChange: p
      }),
      () => {
        let n = c(kt(e, t)),
          r = qe(n, t, T);
        return n
          ? u(n, Object.assign(Object.assign({}, t.attrs), w.value), r)
          : r;
      }
    );
  }
});
function kt(e, t) {
  let n = e.as || ``;
  return !e.as && !t.slots.default && (n = `input`), n;
}
function At(e) {
  let {
    validateOnInput: t,
    validateOnChange: n,
    validateOnBlur: r,
    validateOnModelUpdate: i
  } = at();
  return {
    validateOnInput: e.validateOnInput ?? t,
    validateOnChange: e.validateOnChange ?? n,
    validateOnBlur: e.validateOnBlur ?? r,
    validateOnModelUpdate: e.validateOnModelUpdate ?? i
  };
}
function jt(e, t) {
  return Ce(t.attrs.type)
    ? Ne(e, `modelValue`)
      ? e.modelValue
      : void 0
    : Ne(e, `modelValue`)
      ? e.modelValue
      : t.attrs.value;
}
var Mt = Ot,
  Nt = 0,
  Pt = [`bails`, `fieldsCount`, `id`, `multiple`, `type`, `validate`];
function Ft(e) {
  let t = e?.initialValues || {},
    n = Object.assign({}, E(t)),
    r = T(e?.validationSchema);
  return r && I(r) && k(r.cast) ? F(r.cast(n) || {}) : F(n);
}
function It(e) {
  let t = Nt++,
    n = e?.name || `Form`,
    r = 0,
    i = S(!1),
    a = S(!1),
    c = S(0),
    l = [],
    u = b(Ft(e)),
    p = S([]),
    m = S({}),
    h = S({}),
    g = Ke(() => {
      h.value = p.value.reduce((e, t) => ((e[pe(E(t.path))] = t), e), {});
    });
  function v(e, t) {
    let n = N(e);
    if (!n) typeof e == `string` && (m.value[pe(e)] = We(t));
    else {
      if (typeof e == `string`) {
        let t = pe(e);
        m.value[t] && delete m.value[t];
      }
      (n.errors = We(t)), (n.valid = !n.errors.length);
    }
  }
  function y(e) {
    B(e).forEach((t) => {
      v(t, e[t]);
    });
  }
  e?.initialErrors && y(e.initialErrors);
  let C = _(() => {
      let e = p.value.reduce(
        (e, t) => (t.errors.length && (e[E(t.path)] = t.errors), e),
        {}
      );
      return Object.assign(Object.assign({}, m.value), e);
    }),
    w = _(() =>
      B(C.value).reduce((e, t) => {
        let n = C.value[t];
        return n?.length && (e[t] = n[0]), e;
      }, {})
    ),
    ne = _(() =>
      p.value.reduce(
        (e, t) => (
          (e[E(t.path)] = { name: E(t.path) || ``, label: t.label || `` }), e
        ),
        {}
      )
    ),
    re = _(() =>
      p.value.reduce((e, t) => ((e[E(t.path)] = t.bails ?? !0), e), {})
    ),
    ie = Object.assign({}, e?.initialErrors || {}),
    D = e?.keepValuesOnUnmount ?? !1,
    {
      initialValues: O,
      originalInitialValues: ae,
      setInitialValues: oe
    } = Rt(p, u, e),
    se = Lt(p, u, ae, w),
    ce = _(() =>
      p.value.reduce((e, t) => {
        let n = R(u, E(t.path));
        return z(e, E(t.path), n), e;
      }, {})
    ),
    A = e?.validationSchema;
  function j(e, t) {
    let n = _(() => R(O.value, E(e))),
      i = h.value[E(e)],
      a = t?.type === `checkbox` || t?.type === `radio`;
    if (i && a) {
      i.multiple = !0;
      let e = r++;
      return (
        Array.isArray(i.id) ? i.id.push(e) : (i.id = [i.id, e]),
        i.fieldsCount++,
        (i.__flags.pendingUnmount[e] = !1),
        i
      );
    }
    let s = _(() => R(u, E(e))),
      c = E(e),
      l = he.findIndex((e) => e === c);
    l !== -1 && he.splice(l, 1);
    let f = _(() => {
        let n = E(A);
        if (I(n)) return n.describe?.call(n, E(e)).required ?? !1;
        let r = E(t?.schema);
        return I(r) ? r.describe?.call(r).required ?? !1 : !1;
      }),
      m = r++,
      v = b({
        id: m,
        path: e,
        touched: !1,
        pending: !1,
        valid: !0,
        validated: !!ie[c]?.length,
        required: f,
        initialValue: n,
        errors: x([]),
        bails: t?.bails ?? !1,
        label: t?.label,
        type: t?.type || `default`,
        value: s,
        multiple: !1,
        __flags: { pendingUnmount: { [m]: !1 }, pendingReset: !1 },
        fieldsCount: 1,
        validate: t?.validate,
        dirty: _(() => !L(T(s), T(n)))
      });
    return (
      p.value.push(v),
      (h.value[c] = v),
      g(),
      w.value[c] &&
        !ie[c] &&
        o(() => {
          V(c, { mode: `silent` });
        }),
      ee(e) &&
        d(e, (e) => {
          g();
          let t = F(s.value);
          (h.value[e] = v),
            o(() => {
              z(u, e, t);
            });
        }),
      v
    );
  }
  let M = Be(qe, 5),
    le = Be(qe, 5),
    ue = He(
      async (e) => await (e === `silent` ? M() : le()),
      (e, [t]) => {
        let n = B(we.errorBag.value),
          r = [
            ...new Set([...B(e.results), ...p.value.map((e) => e.path), ...n])
          ]
            .sort()
            .reduce(
              (n, r) => {
                let i = r,
                  a = N(i) || me(i),
                  o = e.results[i]?.errors || [],
                  s = E(a?.path) || i,
                  c = zt({ errors: o, valid: !o.length }, n.results[s]);
                return (
                  (n.results[s] = c),
                  c.valid || (n.errors[s] = c.errors[0]),
                  a && m.value[s] && delete m.value[s],
                  a
                    ? ((a.valid = c.valid),
                      t === `silent` ||
                        (t === `validated-only` && !a.validated) ||
                        v(a, c.errors),
                      n)
                    : (v(s, o), n)
                );
              },
              { valid: e.valid, results: {}, errors: {}, source: e.source }
            );
        return (
          e.values && ((r.values = e.values), (r.source = e.source)),
          B(r.results).forEach((e) => {
            let n = N(e);
            n &&
              t !== `silent` &&
              (t !== `validated-only` || n.validated) &&
              v(n, r.results[e]?.errors);
          }),
          r
        );
      }
    );
  function de(e) {
    p.value.forEach(e);
  }
  function N(e) {
    let t = typeof e == `string` ? pe(e) : e;
    return typeof t == `string` ? h.value[t] : t;
  }
  function me(e) {
    return p.value
      .filter((t) => e.startsWith(E(t.path)))
      .reduce(
        (e, t) => (e ? (t.path.length > e.path.length ? t : e) : t),
        void 0
      );
  }
  let he = [],
    P;
  function ve(e) {
    return (
      he.push(e),
      (P ||= o(() => {
        [...he]
          .sort()
          .reverse()
          .forEach((e) => {
            Re(u, e);
          }),
          (he = []),
          (P = null);
      })),
      P
    );
  }
  function ye(e) {
    return function (t, n) {
      return function (r) {
        return (
          r instanceof Event && (r.preventDefault(), r.stopPropagation()),
          de((e) => (e.touched = !0)),
          (i.value = !0),
          c.value++,
          Le()
            .then((i) => {
              let a = F(u);
              if (i.valid && typeof t == `function`) {
                let n = F(ce.value),
                  o = e ? n : a;
                return (
                  i.values &&
                    (o =
                      i.source === `schema`
                        ? i.values
                        : Object.assign({}, o, i.values)),
                  t(o, {
                    evt: r,
                    controlledValues: n,
                    setErrors: y,
                    setFieldError: v,
                    setTouched: Pe,
                    setFieldTouched: ke,
                    setValues: De,
                    setFieldValue: Te,
                    resetForm: Ie,
                    resetField: Fe
                  })
                );
              }
              !i.valid &&
                typeof n == `function` &&
                n({ values: a, evt: r, errors: i.errors, results: i.results });
            })
            .then(
              (e) => ((i.value = !1), e),
              (e) => {
                throw ((i.value = !1), e);
              }
            )
        );
      };
    };
  }
  let be = ye(!1);
  be.withControlled = ye(!0);
  function xe(e, t) {
    let n = p.value.findIndex(
        (n) =>
          n.path === e && (Array.isArray(n.id) ? n.id.includes(t) : n.id === t)
      ),
      r = p.value[n];
    if (n !== -1 && r) {
      if (
        (o(() => {
          V(e, { mode: `silent`, warn: !1 });
        }),
        r.multiple && r.fieldsCount && r.fieldsCount--,
        Array.isArray(r.id))
      ) {
        let e = r.id.indexOf(t);
        e >= 0 && r.id.splice(e, 1), delete r.__flags.pendingUnmount[t];
      }
      (!r.multiple || r.fieldsCount <= 0) &&
        (p.value.splice(n, 1), ze(e), g(), delete h.value[e]);
    }
  }
  function Ce(e) {
    B(h.value).forEach((t) => {
      t.startsWith(e) && delete h.value[t];
    }),
      (p.value = p.value.filter((t) => !t.path.startsWith(e))),
      o(() => {
        g();
      });
  }
  let we = {
    name: n,
    formId: t,
    values: u,
    controlledValues: ce,
    errorBag: C,
    errors: w,
    schema: A,
    submitCount: c,
    meta: se,
    isSubmitting: i,
    isValidating: a,
    fieldArrays: l,
    keepValuesOnUnmount: D,
    validateSchema: T(A) ? ue : void 0,
    validate: Le,
    setFieldError: v,
    validateField: V,
    setFieldValue: Te,
    setValues: De,
    setErrors: y,
    setFieldTouched: ke,
    setTouched: Pe,
    resetForm: Ie,
    resetField: Fe,
    handleSubmit: be,
    useFieldModel: Xe,
    defineInputBinds: Qe,
    defineComponentBinds: $e,
    defineField: Ye,
    stageInitialValue: Ve,
    unsetInitialValue: ze,
    setFieldInitialValue: Ue,
    createPathState: j,
    getPathState: N,
    unsetPathValue: ve,
    removePathState: xe,
    initialValues: O,
    getAllPathStates: () => p.value,
    destroyPath: Ce,
    isFieldTouched: Ae,
    isFieldDirty: Me,
    isFieldValid: Ne
  };
  function Te(e, t, n = !0) {
    let r = F(t),
      i = typeof e == `string` ? e : e.path;
    N(i) || j(i), z(u, i, r), n && V(i);
  }
  function Ee(e, t = !0) {
    B(u).forEach((e) => {
      delete u[e];
    }),
      B(e).forEach((t) => {
        Te(t, e[t], !1);
      }),
      t && Le();
  }
  function De(e, t = !0) {
    fe(u, e), l.forEach((e) => e && e.reset()), t && Le();
  }
  function Oe(e, t) {
    let n = N(E(e)) || j(e);
    return _({
      get() {
        return n.value;
      },
      set(n) {
        Te(E(e), n, E(t) ?? !1);
      }
    });
  }
  function ke(e, t) {
    let n = N(e);
    n && (n.touched = t);
  }
  function Ae(e) {
    let t = N(e);
    return t
      ? t.touched
      : p.value.filter((t) => t.path.startsWith(e)).some((e) => e.touched);
  }
  function Me(e) {
    let t = N(e);
    return t
      ? t.dirty
      : p.value.filter((t) => t.path.startsWith(e)).some((e) => e.dirty);
  }
  function Ne(e) {
    let t = N(e);
    return t
      ? t.valid
      : p.value.filter((t) => t.path.startsWith(e)).every((e) => e.valid);
  }
  function Pe(e) {
    typeof e == `boolean`
      ? de((t) => {
          t.touched = e;
        })
      : B(e).forEach((t) => {
          ke(t, !!e[t]);
        });
  }
  function Fe(e, t) {
    let n = t && `value` in t ? t.value : R(O.value, e),
      r = N(e);
    r && (r.__flags.pendingReset = !0),
      Ue(e, F(n), !0),
      Te(e, n, !1),
      ke(e, t?.touched ?? !1),
      v(e, t?.errors || []),
      o(() => {
        r && (r.__flags.pendingReset = !1);
      });
  }
  function Ie(e, t) {
    let n = F(e?.values ? e.values : ae.value);
    (n = t?.force ? n : fe(ae.value, n)),
      (n = I(A) && k(A.cast) ? A.cast(n) : n),
      oe(n, { force: t?.force }),
      de((t) => {
        (t.__flags.pendingReset = !0),
          (t.validated = !1),
          (t.touched = e?.touched?.[E(t.path)] || !1),
          Te(E(t.path), R(n, E(t.path)), !1),
          v(E(t.path), void 0);
      }),
      t?.force ? Ee(n, !1) : De(n, !1),
      y(e?.errors || {}),
      (c.value = e?.submitCount || 0),
      o(() => {
        Le({ mode: `silent` }),
          de((e) => {
            e.__flags.pendingReset = !1;
          });
      });
  }
  async function Le(e) {
    let t = e?.mode || `force`;
    if ((t === `force` && de((e) => (e.validated = !0)), we.validateSchema))
      return we.validateSchema(t);
    a.value = !0;
    let n = await Promise.all(
      p.value.map((t) =>
        t.validate
          ? t
              .validate(e)
              .then((e) => ({
                key: E(t.path),
                valid: e.valid,
                errors: e.errors,
                value: e.value
              }))
          : Promise.resolve({
              key: E(t.path),
              valid: !0,
              errors: [],
              value: void 0
            })
      )
    );
    a.value = !1;
    let r = {},
      i = {},
      o = {};
    for (let e of n)
      (r[e.key] = { valid: e.valid, errors: e.errors }),
        e.value && z(o, e.key, e.value),
        e.errors.length && (i[e.key] = e.errors[0]);
    return {
      valid: n.every((e) => e.valid),
      results: r,
      errors: i,
      values: o,
      source: `fields`
    };
  }
  async function V(e, t) {
    let n = N(e);
    if ((n && t?.mode !== `silent` && (n.validated = !0), A)) {
      let { results: n } = await ue(t?.mode || `validated-only`);
      return n[e] || { errors: [], valid: !0 };
    }
    return n?.validate
      ? n.validate(t)
      : (!n && t?.warn, Promise.resolve({ errors: [], valid: !0 }));
  }
  function ze(e) {
    Re(O.value, e);
  }
  function Ve(t, n, r = !1) {
    Ue(t, n), z(u, t, n), r && !e?.initialValues && z(ae.value, t, F(n));
  }
  function Ue(e, t, n = !1) {
    z(O.value, e, F(t)), n && z(ae.value, e, F(t));
  }
  async function qe() {
    let e = T(A);
    if (!e) return { valid: !0, results: {}, errors: {}, source: `none` };
    a.value = !0;
    let t =
      Se(e) || I(e)
        ? await mt(e, u)
        : await ht(e, u, { names: ne.value, bailsMap: re.value });
    return (a.value = !1), t;
  }
  let Je = be((e, { evt: t }) => {
    je(t) && t.target.submit();
  });
  f(() => {
    e?.initialErrors && y(e.initialErrors),
      e?.initialTouched && Pe(e.initialTouched),
      e?.validateOnMount
        ? Le()
        : we.validateSchema && we.validateSchema(`silent`);
  }),
    ee(A) &&
      d(A, () => {
        var e;
        (e = we.validateSchema) == null || e.call(we, `validated-only`);
      }),
    s(ge, we);
  function Ye(e, t) {
    let n = k(t) ? void 0 : t?.label,
      r = N(E(e)) || j(e, { label: n }),
      i = () => (k(t) ? t(Ge(r, Pt)) : t || {});
    function a() {
      (r.touched = !0),
        (i().validateOnBlur ?? at().validateOnBlur) && V(E(r.path));
    }
    function s() {
      (i().validateOnInput ?? at().validateOnInput) &&
        o(() => {
          V(E(r.path));
        });
    }
    function c() {
      (i().validateOnChange ?? at().validateOnChange) &&
        o(() => {
          V(E(r.path));
        });
    }
    let l = _(() => {
      let e = { onChange: c, onInput: s, onBlur: a };
      return k(t)
        ? Object.assign(Object.assign({}, e), t(Ge(r, Pt)).props || {})
        : t?.props
          ? Object.assign(Object.assign({}, e), t.props(Ge(r, Pt)))
          : e;
    });
    return [
      Oe(
        e,
        () => i().validateOnModelUpdate ?? at()?.validateOnModelUpdate ?? !0
      ),
      l
    ];
  }
  function Xe(e) {
    return Array.isArray(e) ? e.map((e) => Oe(e, !0)) : Oe(e);
  }
  function Qe(e, t) {
    let [n, r] = Ye(e, t);
    function i() {
      r.value.onBlur();
    }
    function a(t) {
      let n = Ze(t);
      Te(E(e), n, !1), r.value.onInput();
    }
    function o(t) {
      let n = Ze(t);
      Te(E(e), n, !1), r.value.onChange();
    }
    return _(() =>
      Object.assign(Object.assign({}, r.value), {
        onBlur: i,
        onInput: a,
        onChange: o,
        value: n.value
      })
    );
  }
  function $e(e, t) {
    let [n, r] = Ye(e, t),
      i = N(E(e));
    function a(e) {
      n.value = e;
    }
    return _(() => {
      let e = k(t) ? t(Ge(i, Pt)) : t || {};
      return Object.assign(
        {
          [e.model || `modelValue`]: n.value,
          [`onUpdate:${e.model || `modelValue`}`]: a
        },
        r.value
      );
    });
  }
  let et = Object.assign(Object.assign({}, we), {
    values: te(u),
    handleReset: () => Ie(),
    submitForm: Je
  });
  return s(_e, et), et;
}
function Lt(t, n, r, i) {
  let a = { touched: `some`, pending: `some`, valid: `every` },
    o = _(() => !L(n, T(r)));
  function s() {
    let e = t.value;
    return B(a).reduce((t, n) => {
      let r = a[n];
      return (t[n] = e[r]((e) => e[n])), t;
    }, {});
  }
  let c = b(s());
  return (
    e(() => {
      let e = s();
      (c.touched = e.touched), (c.valid = e.valid), (c.pending = e.pending);
    }),
    _(() =>
      Object.assign(Object.assign({ initialValues: T(r) }, c), {
        valid: c.valid && !B(i.value).length,
        dirty: o.value
      })
    )
  );
}
function Rt(e, t, n) {
  let r = Ft(n),
    i = S(r),
    a = S(F(r));
  function o(n, r) {
    r?.force
      ? ((i.value = F(n)), (a.value = F(n)))
      : ((i.value = fe(F(i.value) || {}, F(n))),
        (a.value = fe(F(a.value) || {}, F(n)))),
      r?.updateFields &&
        e.value.forEach((e) => {
          if (e.touched) return;
          let n = R(i.value, E(e.path));
          z(t, E(e.path), F(n));
        });
  }
  return { initialValues: i, originalInitialValues: a, setInitialValues: o };
}
function zt(e, t) {
  return t
    ? { valid: e.valid && t.valid, errors: [...e.errors, ...t.errors] }
    : e;
}
var Bt = p({
  name: `Form`,
  inheritAttrs: !1,
  props: {
    as: { type: null, default: `form` },
    validationSchema: { type: Object, default: void 0 },
    initialValues: { type: Object, default: void 0 },
    initialErrors: { type: Object, default: void 0 },
    initialTouched: { type: Object, default: void 0 },
    validateOnMount: { type: Boolean, default: !1 },
    onSubmit: { type: Function, default: void 0 },
    onInvalidSubmit: { type: Function, default: void 0 },
    keepValues: { type: Boolean, default: !1 },
    name: { type: String, default: `Form` }
  },
  setup(e, t) {
    let n = v(e, `validationSchema`),
      r = v(e, `keepValues`),
      {
        errors: i,
        errorBag: a,
        values: o,
        meta: s,
        isSubmitting: l,
        isValidating: d,
        submitCount: f,
        controlledValues: p,
        validate: m,
        validateField: h,
        handleReset: g,
        resetForm: _,
        handleSubmit: y,
        setErrors: ee,
        setFieldError: b,
        setFieldValue: te,
        setValues: x,
        setFieldTouched: S,
        setTouched: C,
        resetField: w
      } = It({
        validationSchema: n.value ? n : void 0,
        initialValues: e.initialValues,
        initialErrors: e.initialErrors,
        initialTouched: e.initialTouched,
        validateOnMount: e.validateOnMount,
        keepValuesOnUnmount: r,
        name: e.name
      }),
      ne = y((e, { evt: t }) => {
        je(t) && t.target.submit();
      }, e.onInvalidSubmit),
      T = e.onSubmit ? y(e.onSubmit, e.onInvalidSubmit) : ne;
    function E(e) {
      Me(e) && e.preventDefault(),
        g(),
        typeof t.attrs.onReset == `function` && t.attrs.onReset();
    }
    function re(t, n) {
      return y(typeof t == `function` && !n ? t : n, e.onInvalidSubmit)(t);
    }
    function ie() {
      return F(o);
    }
    function D() {
      return F(s.value);
    }
    function O() {
      return F(i.value);
    }
    function ae() {
      return {
        meta: s.value,
        errors: i.value,
        errorBag: a.value,
        values: o,
        isSubmitting: l.value,
        isValidating: d.value,
        submitCount: f.value,
        controlledValues: p.value,
        validate: m,
        validateField: h,
        handleSubmit: re,
        handleReset: g,
        submitForm: ne,
        setErrors: ee,
        setFieldError: b,
        setFieldValue: te,
        setValues: x,
        setFieldTouched: S,
        setTouched: C,
        resetForm: _,
        resetField: w,
        getValues: ie,
        getMeta: D,
        getErrors: O
      };
    }
    return (
      t.expose({
        setFieldError: b,
        setErrors: ee,
        setFieldValue: te,
        setValues: x,
        setFieldTouched: S,
        setTouched: C,
        resetForm: _,
        validate: m,
        validateField: h,
        resetField: w,
        getValues: ie,
        getMeta: D,
        getErrors: O,
        values: o,
        meta: s,
        errors: i
      }),
      function () {
        let n = e.as === `form` ? e.as : e.as ? c(e.as) : null,
          r = qe(n, t, ae);
        return n
          ? u(
              n,
              Object.assign(
                Object.assign(
                  Object.assign({}, n === `form` ? { novalidate: !0 } : {}),
                  t.attrs
                ),
                { onSubmit: T, onReset: E }
              ),
              r
            )
          : r;
      }
    );
  }
});
function Vt(e) {
  let t = V(ge, void 0),
    n = S([]),
    r = () => {},
    i = {
      fields: n,
      remove: r,
      push: r,
      swap: r,
      insert: r,
      update: r,
      replace: r,
      prepend: r,
      move: r
    };
  if (!t || !T(e)) return i;
  let a = t.fieldArrays.find((t) => T(t.path) === T(e));
  if (a) return a;
  let o = 0;
  function s() {
    return R(t?.values, E(e), []) || [];
  }
  function c() {
    let e = s();
    Array.isArray(e) && ((n.value = e.map((e, t) => f(e, t, n.value))), u());
  }
  c();
  function u() {
    let e = n.value.length;
    for (let t = 0; t < e; t++) {
      let r = n.value[t];
      (r.isFirst = t === 0), (r.isLast = t === e - 1);
    }
  }
  function f(r, i, a) {
    if (a && !A(i) && a[i]) return a[i];
    let s = o++;
    return {
      key: s,
      value: Ue({
        get() {
          let i = R(t?.values, E(e), []) || [],
            a = n.value.findIndex((e) => e.key === s);
          return a === -1 ? r : i[a];
        },
        set(e) {
          let t = n.value.findIndex((e) => e.key === s);
          t !== -1 && y(t, e);
        }
      }),
      isFirst: !1,
      isLast: !1
    };
  }
  function p() {
    u(), t?.validate({ mode: `silent` });
  }
  function m(r) {
    let i = E(e),
      a = R(t?.values, i);
    if (!a || !Array.isArray(a)) return;
    let o = [...a];
    o.splice(r, 1);
    let s = i + `[${r}]`;
    t.destroyPath(s),
      t.unsetInitialValue(s),
      z(t.values, i, o),
      n.value.splice(r, 1),
      p();
  }
  function h(r) {
    let i = F(r),
      a = E(e),
      o = R(t?.values, a),
      s = A(o) ? [] : o;
    if (!Array.isArray(s)) return;
    let c = [...s];
    c.push(i),
      t.stageInitialValue(a + `[${c.length - 1}]`, i),
      z(t.values, a, c),
      n.value.push(f(i)),
      p();
  }
  function g(r, i) {
    let a = E(e),
      o = R(t?.values, a);
    if (!Array.isArray(o) || !(r in o) || !(i in o)) return;
    let s = [...o],
      c = [...n.value],
      l = s[r];
    (s[r] = s[i]), (s[i] = l);
    let d = c[r];
    (c[r] = c[i]), (c[i] = d), z(t.values, a, s), (n.value = c), u();
  }
  function _(r, i) {
    let a = F(i),
      o = E(e),
      s = R(t?.values, o);
    if (!Array.isArray(s) || s.length < r) return;
    let c = [...s],
      l = [...n.value];
    c.splice(r, 0, a),
      l.splice(r, 0, f(a)),
      z(t.values, o, c),
      (n.value = l),
      p();
  }
  function v(n) {
    let r = E(e);
    t.stageInitialValue(r, n), z(t.values, r, n), c(), p();
  }
  function y(n, r) {
    let i = E(e),
      a = R(t?.values, i);
    !Array.isArray(a) ||
      a.length - 1 < n ||
      (z(t.values, `${i}[${n}]`, r), t?.validate({ mode: `validated-only` }));
  }
  function ee(r) {
    let i = F(r),
      a = E(e),
      o = R(t?.values, a),
      s = A(o) ? [] : o;
    if (!Array.isArray(s)) return;
    let c = [i, ...s];
    z(t.values, a, c),
      t.stageInitialValue(a + `[0]`, i),
      n.value.unshift(f(i)),
      p();
  }
  function b(r, i) {
    let a = E(e),
      o = R(t?.values, a),
      s = A(o) ? [] : [...o];
    if (!Array.isArray(o) || !(r in o) || !(i in o)) return;
    let c = [...n.value],
      l = c[r];
    c.splice(r, 1), c.splice(i, 0, l);
    let u = s[r];
    s.splice(r, 1), s.splice(i, 0, u), z(t.values, a, s), (n.value = c), p();
  }
  let te = {
    fields: n,
    remove: m,
    push: h,
    swap: g,
    insert: _,
    update: y,
    replace: v,
    prepend: ee,
    move: b
  };
  return (
    t.fieldArrays.push(Object.assign({ path: e, reset: c }, te)),
    l(() => {
      let n = t.fieldArrays.findIndex((t) => E(t.path) === E(e));
      n >= 0 && t.fieldArrays.splice(n, 1);
    }),
    d(s, (e) => {
      L(
        e,
        n.value.map((e) => e.value)
      ) || c();
    }),
    te
  );
}
p({
  name: `FieldArray`,
  inheritAttrs: !1,
  props: { name: { type: String, required: !0 } },
  setup(e, t) {
    let {
      push: n,
      remove: r,
      swap: i,
      insert: a,
      replace: o,
      update: s,
      prepend: c,
      move: l,
      fields: u
    } = Vt(() => e.name);
    function d() {
      return {
        fields: u.value,
        push: n,
        remove: r,
        swap: i,
        insert: a,
        update: s,
        replace: o,
        prepend: c,
        move: l
      };
    }
    return (
      t.expose({
        push: n,
        remove: r,
        swap: i,
        insert: a,
        update: s,
        replace: o,
        prepend: c,
        move: l
      }),
      () => qe(void 0, t, d)
    );
  }
}),
  p({
    name: `ErrorMessage`,
    props: {
      as: { type: String, default: void 0 },
      name: { type: String, required: !0 }
    },
    setup(e, n) {
      let r = t(ge, void 0),
        i = _(() => r?.errors.value[e.name]);
      function a() {
        return { message: i.value };
      }
      return () => {
        if (!i.value) return;
        let t = e.as ? c(e.as) : e.as,
          r = qe(t, n, a),
          o = Object.assign({ role: `alert` }, n.attrs);
        return !t && (Array.isArray(r) || !r) && r?.length
          ? r
          : (Array.isArray(r) || !r) && !r?.length
            ? u(t || `span`, o, i.value)
            : u(t, o, r);
      };
    }
  });
function Ht(e) {
  let t = Object.values(e).filter((e) => typeof e == `number`);
  return Object.entries(e)
    .filter(([e, n]) => t.indexOf(+e) === -1)
    .map(([e, t]) => t);
}
function Ut(e, t = `|`) {
  return e.map((e) => pn(e)).join(t);
}
function Wt(e, t) {
  return typeof t == `bigint` ? t.toString() : t;
}
var Gt = class {
  constructor(e) {
    (this._getter = e), (this._value = void 0);
  }
  get value() {
    let e = this._getter;
    return (
      e !== void 0 && ((this._value = e()), (this._getter = void 0)),
      this._value
    );
  }
};
function Kt(e) {
  return new Gt(e);
}
function qt(e) {
  return e == null;
}
function Jt(e) {
  let t = +!!e.startsWith(`^`),
    n = e.endsWith(`$`) ? e.length - 1 : e.length;
  return e.slice(t, n);
}
function Yt(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function Xt(e) {
  let t = Object.getOwnPropertyDescriptor(e, `shape`);
  return t?.get ? t.get.raw : t?.value;
}
function Zt(e) {
  return Xt(e._zod.def) ?? e._zod.def.shape;
}
function Qt(e, t, n) {
  Object.defineProperty(e, t, {
    get() {
      let e = n();
      return Yt(this, t, e), e;
    },
    enumerable: !0,
    configurable: !0
  });
}
function $t(e, t, n) {
  t in e ? Yt(e, t, n) : (e[t] = n);
}
function en(e, t, n, r) {
  let i = Zt(t);
  for (let a of n) {
    let n = Object.getOwnPropertyDescriptor(i, a);
    n.enumerable &&
      (n.get
        ? Qt(e, a, () => {
            let e = t._zod.def.shape[a];
            return r ? r(e, a) : e;
          })
        : $t(e, a, r ? r(n.value, a) : n.value));
  }
}
function tn(e, t) {
  for (let n of Reflect.ownKeys(t)) {
    let r = Object.getOwnPropertyDescriptor(t, n);
    r.enumerable && (r.get ? Qt(e, n, () => t[n]) : $t(e, n, r.value));
  }
}
function H(...e) {
  let t = {};
  for (let n of e) {
    let e = Object.getOwnPropertyDescriptors(n);
    Object.assign(t, e);
  }
  return Object.defineProperties({}, t);
}
function nn(e) {
  return JSON.stringify(e);
}
function rn(e) {
  return e
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, ``)
    .replace(/[\s_-]+/g, `-`)
    .replace(/^-+|-+$/g, ``);
}
var an = `captureStackTrace` in Error ? Error.captureStackTrace : (...e) => {};
function on(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
var sn = Kt(() => {
  if (
    K.jitless ||
    (typeof navigator < `u` && navigator?.userAgent?.includes(`Cloudflare`))
  )
    return !1;
  try {
    return Function(``), !0;
  } catch {
    return !1;
  }
});
function cn(e) {
  if (on(e) === !1) return !1;
  let t = e.constructor;
  if (t === void 0 || typeof t != `function`) return !0;
  let n = t.prototype;
  return (
    on(n) !== !1 &&
    Object.prototype.hasOwnProperty.call(n, `isPrototypeOf`) !== !1
  );
}
function ln(e) {
  return cn(e)
    ? { ...e }
    : Array.isArray(e)
      ? [...e]
      : e instanceof Map
        ? new Map(e)
        : e instanceof Set
          ? new Set(e)
          : e;
}
var un = new Set([`string`, `number`, `symbol`]);
function dn(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`);
}
function fn(e, t, n) {
  let r = new e._zod.constr(t ?? e._zod.def);
  return (!t || n?.parent) && (r._zod.parent = e), r;
}
function U(e) {
  let t = e;
  if (!t) return {};
  if (typeof t == `string`) return { error: () => t };
  if (t?.message !== void 0) {
    if (t?.error !== void 0)
      throw Error('Cannot specify both `message` and `error` params');
    t.error = t.message;
  }
  return (
    delete t.message,
    typeof t.error == `string` ? { ...t, error: () => t.error } : t
  );
}
function pn(e) {
  return typeof e == `bigint`
    ? e.toString() + `n`
    : typeof e == `string`
      ? `"${e}"`
      : `${e}`;
}
function mn(e) {
  return Object.keys(e).filter(
    (t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === `optional`
  );
}
var hn = {
    safeint: [-(2 ** 53 - 1), 2 ** 53 - 1],
    int32: [-2147483648, 2147483647],
    uint32: [0, 4294967295],
    float32: [-34028234663852886e22, 34028234663852886e22],
    float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
  },
  gn = {
    int64: [BigInt(`-9223372036854775808`), BigInt(`9223372036854775807`)],
    uint64: [BigInt(0), BigInt(`18446744073709551615`)]
  };
function _n(e, t) {
  let n = e._zod.def,
    r = n.checks;
  if (r && r.length > 0)
    throw Error(
      `.pick() cannot be used on object schemas containing refinements`
    );
  let i = {};
  return en(i, e, vn(e, t)), fn(e, H(n, { shape: i, checks: [] }));
}
function vn(e, t) {
  let n = Zt(e),
    r = [];
  for (let e of Reflect.ownKeys(t)) {
    if (!Object.getOwnPropertyDescriptor(n, e)?.enumerable)
      throw Error(`Unrecognized key: "${String(e)}"`);
    t[e] && r.push(e);
  }
  return r;
}
function yn(e, t) {
  let n = e._zod.def,
    r = n.checks;
  if (r && r.length > 0)
    throw Error(
      `.omit() cannot be used on object schemas containing refinements`
    );
  let i = new Set(vn(e, t)),
    a = {};
  return (
    en(
      a,
      e,
      Reflect.ownKeys(Zt(e)).filter((e) => !i.has(e))
    ),
    fn(e, H(n, { shape: a, checks: [] }))
  );
}
function bn(e, t) {
  if (!cn(t)) throw Error(`Invalid input to extend: expected a plain object`);
  let n = e._zod.def.checks;
  if (n && n.length > 0) {
    let n = Zt(e);
    for (let e of Reflect.ownKeys(t))
      if (Object.getOwnPropertyDescriptor(n, e) !== void 0)
        throw Error(
          'Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.'
        );
  }
  return fn(e, H(e._zod.def, { shape: xn(e, t) }));
}
function xn(e, t) {
  let n = {};
  return en(n, e, Reflect.ownKeys(Zt(e))), tn(n, t), n;
}
function Sn(e, t) {
  if (!cn(t))
    throw Error(`Invalid input to safeExtend: expected a plain object`);
  return fn(e, H(e._zod.def, { shape: xn(e, t) }));
}
function Cn(e, t) {
  if (!t?._zod?.def)
    throw Error(
      'Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.'
    );
  if (e._zod.def.checks?.length)
    throw Error(
      `.merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.`
    );
  let n = {};
  return (
    en(n, e, Reflect.ownKeys(Zt(e))),
    en(n, t, Reflect.ownKeys(Zt(t))),
    fn(
      e,
      H(e._zod.def, {
        shape: n,
        get catchall() {
          return t._zod.def.catchall;
        },
        checks: t._zod.def.checks ?? []
      })
    )
  );
}
function wn(e, t, n, r = `partial`) {
  let i = t._zod.def.checks;
  if (i && i.length > 0)
    throw Error(
      `.${r}() cannot be used on object schemas containing refinements`
    );
  let a = n ? new Set(vn(t, n)) : void 0,
    o = {};
  return (
    en(
      o,
      t,
      Reflect.ownKeys(Zt(t)),
      e &&
        ((t, n) =>
          a && !a.has(n) ? t : new e({ type: `optional`, innerType: t }))
    ),
    fn(t, H(t._zod.def, { shape: o, checks: [] }))
  );
}
function Tn(e, t, n) {
  let r = n ? new Set(vn(t, n)) : void 0,
    i = {};
  return (
    en(i, t, Reflect.ownKeys(Zt(t)), (t, n) =>
      r && !r.has(n) ? t : new e({ type: `nonoptional`, innerType: t })
    ),
    fn(t, H(t._zod.def, { shape: i }))
  );
}
function En(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let n = t; n < e.issues.length; n++)
    if (e.issues[n]?.continue !== !0) return !0;
  return !1;
}
function Dn(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let n = t; n < e.issues.length; n++)
    if (e.issues[n]?.continue === !1) return !0;
  return !1;
}
function On(e, t) {
  return t.map((t) => {
    var n;
    return (n = t).path ?? (n.path = []), t.path.unshift(e), t;
  });
}
function kn(e) {
  return typeof e == `string` ? e : e?.message;
}
function An(e) {
  let t = [];
  for (let n of e ?? []) {
    let e = n._zod.def;
    if (!/_(length|size)$|_equals$/.test(e.check)) break;
    let r = e.maximum ?? e.length ?? e.size;
    r >= 0 && t.push([r, n]);
  }
  return t;
}
function jn(e, t, n) {
  var r;
  for (let i = t; i < e.length; i++) (r = e[i]).schema ?? (r.schema = n);
}
function Mn(e, t, n) {
  var r;
  let i = e.inst?._zod?.traits;
  i?.has(`$ZodType`) &&
    (i.has(`$ZodCheck`)
      ? (r = e).schema ?? (r.schema = e.inst)
      : (e.schema = e.inst));
  let a = e.schema === e.inst ? void 0 : e.schema?._zod.def?.error,
    o = e.message
      ? e.message
      : kn(e.inst?._zod.def?.error?.(e)) ??
        kn(a?.(e)) ??
        kn(t?.error?.(e)) ??
        kn(n.customError?.(e)) ??
        kn(n.localeError?.(e)) ??
        `Invalid input`,
    s = {};
  for (let t of Object.keys(e))
    t !== `inst` &&
      t !== `schema` &&
      t !== `continue` &&
      t !== `input` &&
      t !== `__proto__` &&
      (s[t] = e[t]);
  return (
    (s.path ??= []), (s.message = o), t?.reportInput && (s.input = e.input), s
  );
}
var Nn = /[\uD800-\uDBFF]/;
function Pn(e) {
  let t = e.length;
  if (!Nn.test(e)) return t;
  let n = t;
  for (let r = 0; r < t - 1; r++)
    (e.charCodeAt(r) & 64512) == 55296 &&
      (e.charCodeAt(r + 1) & 64512) == 56320 &&
      (n--, r++);
  return n;
}
function Fn(e) {
  return Array.isArray(e)
    ? `array`
    : typeof e == `string`
      ? `string`
      : `unknown`;
}
function In(e) {
  let t = typeof e;
  switch (t) {
    case `number`:
      return Number.isNaN(e) ? `nan` : `number`;
    case `object`: {
      if (e === null) return `null`;
      if (Array.isArray(e)) return `array`;
      let t = e;
      if (
        t &&
        Object.getPrototypeOf(t) !== Object.prototype &&
        `constructor` in t &&
        t.constructor
      )
        return t.constructor.name;
    }
  }
  return t;
}
function Ln(...e) {
  let [t, n, r] = e;
  return typeof t == `string`
    ? { message: t, code: `custom`, input: n, inst: r }
    : { ...t };
}
function Rn(e, t) {
  for (let n in t) {
    let r = Object.getOwnPropertyDescriptor(t, n);
    r.get
      ? Object.defineProperty(e, n, { ...r, enumerable: !1 })
      : Hn(e, n, r.value);
  }
}
function zn(e, t, n, r = !0) {
  return (
    Object.defineProperty(e, t, {
      configurable: !0,
      writable: !0,
      enumerable: r,
      value: n
    }),
    n
  );
}
function Bn(e, t, n) {
  return zn(e, t, n, !1);
}
function Vn(e, t) {
  for (let n in e) {
    let r = e[n];
    Object.defineProperty(t, n, {
      configurable: !0,
      enumerable: !0,
      get() {
        return zn(this, n, r(this));
      },
      set(e) {
        zn(this, n, e);
      }
    });
  }
  return t;
}
function Hn(e, t, n) {
  Object.defineProperty(e, t, {
    configurable: !0,
    get() {
      return this == null ? n : zn(this, t, n.bind(this));
    },
    set(e) {
      zn(this, t, e);
    }
  });
}
function Un(e, t) {
  let n = Object.getPrototypeOf(e);
  return t in n ? void 0 : n;
}
var Wn,
  Gn = !1,
  Kn = {
    configurable: !0,
    get() {
      Gn = !0;
    }
  };
function W(e, t, n) {
  let r = Object.getPrototypeOf(e._zod);
  t in r && Wn !== e._zod
    ? (Wn = void 0)
    : ((Wn = e._zod),
      Object.defineProperty(r, t, {
        configurable: !0,
        get() {
          Object.defineProperty(this, t, Kn);
          let e = Gn;
          Gn = !1;
          try {
            let r = n(this);
            return (
              Gn
                ? delete this[t]
                : Object.defineProperty(this, t, {
                    configurable: !0,
                    writable: !0,
                    value: r
                  }),
              (Gn ||= e),
              r
            );
          } catch (n) {
            throw (delete this[t], (Gn ||= e), n);
          }
        },
        set(e) {
          Object.defineProperty(this, t, {
            configurable: !0,
            writable: !0,
            value: e
          });
        }
      }));
}
function qn(e, t, n, r) {
  let i = Un(e, t);
  i &&
    Object.defineProperty(i, t, {
      configurable: !0,
      get() {
        let e = {
          configurable: !0,
          writable: !0,
          enumerable: r,
          value: void 0
        };
        return (
          Object.defineProperty(this, t, e),
          (e.value = n(this)),
          Object.defineProperty(this, t, e),
          e.value
        );
      },
      set(e) {
        Object.defineProperty(this, t, {
          configurable: !0,
          writable: !0,
          enumerable: r,
          value: e
        });
      }
    });
}
var Jn = `~constantCatch`;
function Yn(e) {
  let t = () => e;
  return (t[Jn] = !0), t;
}
var Xn,
  Zn = { value: void 0, enumerable: !1 },
  Qn = `captureStackTrace` in Error ? Error : null;
function $n(e) {
  let t = Qn;
  if (t) {
    let n = t.stackTraceLimit;
    if (typeof n == `number`) {
      try {
        t.stackTraceLimit = 0;
      } catch {
        return (Qn = null), new e();
      }
      try {
        return new e();
      } finally {
        t.stackTraceLimit = n;
      }
    }
  }
  return new e();
}
function G(e, t, n, r) {
  let i = {};
  function a(e) {
    (this.def = e), (this.constr = d), (this.traits = new Set());
  }
  a.prototype = i;
  let o = n,
    s = o && new WeakSet();
  function c(n, r) {
    if (!n._zod) {
      Zn.value = new a(r);
      try {
        Object.defineProperty(n, '_zod', Zn);
      } finally {
        Zn.value = void 0;
      }
    } else if (n._zod.traits.has(e)) return;
    if ((n._zod.traits.add(e), t(n, r), s)) {
      let e = Object.getPrototypeOf(n),
        t = n._zod.constr.prototype,
        r = e;
      for (; r && r !== t; ) r = Object.getPrototypeOf(r);
      let i = r ?? e;
      s.has(i) || (s.add(i), Rn(i, o));
    }
    let i = d.prototype;
    for (let e in i)
      Object.prototype.hasOwnProperty.call(i, e) &&
        (e in n || (n[e] = i[e].bind(n)));
  }
  let l = r?.Parent ?? Object;
  class u extends l {}
  Object.defineProperty(u, 'name', { value: e });
  function d(e) {
    let t = r?.Parent ? $n(u) : this;
    c(t, e);
    let n = t._zod.deferred;
    if (n) {
      for (let e of n) e();
      t._zod.deferred = void 0;
    }
    let i = globalThis.__zod_globalConfig?.postProcessor;
    return i && i(t), t;
  }
  return (
    Object.defineProperty(d, 'init', { value: c }),
    Object.defineProperty(d, Symbol.hasInstance, {
      value: (t) =>
        r?.Parent && t instanceof r.Parent ? !0 : t?._zod?.traits?.has(e)
    }),
    Object.defineProperty(d, 'name', { value: e }),
    d
  );
}
var er = class extends Error {
    constructor() {
      super(
        `Encountered Promise during synchronous parse. Use .parseAsync() instead.`
      );
    }
  },
  tr = class extends Error {
    constructor(e) {
      super(`Encountered unidirectional transform during encode: ${e}`),
        (this.name = `ZodEncodeError`);
    }
  };
(Xn = globalThis).__zod_globalConfig ?? (Xn.__zod_globalConfig = {});
var K = globalThis.__zod_globalConfig;
function nr(e) {
  return e && Object.assign(K, e), K;
}
function rr() {
  let e = this._zod;
  return (e.message ??= JSON.stringify(e.def, Wt, 2)), e.message;
}
function ir(e) {
  this._zod.message = e;
}
var ar = { get: rr, set: ir, enumerable: !0, configurable: !0 },
  or = { value: void 0, enumerable: !1 },
  sr = new WeakSet([Object.prototype, Error.prototype]),
  cr = G(`$ZodError`, (e, t) => {
    (e.name = `$ZodError`),
      (or.value = t),
      Object.defineProperty(e, 'issues', or),
      (or.value = void 0),
      Object.defineProperty(e, 'message', ar);
    let n = Object.getPrototypeOf(e);
    sr.has(n) ||
      (sr.add(n),
      Object.defineProperty(n, 'toString', {
        configurable: !0,
        enumerable: !1,
        get() {
          let e = () => this.message;
          return (
            Object.defineProperty(this, 'toString', {
              value: e,
              configurable: !0,
              writable: !0
            }),
            e
          );
        },
        set(e) {
          Object.defineProperty(this, 'toString', {
            value: e,
            configurable: !0,
            writable: !0
          });
        }
      }));
  });
function lr(e, t, n) {
  return (
    Object.prototype.hasOwnProperty.call(e, t) ||
      (t === `__proto__`
        ? Object.defineProperty(e, t, {
            value: n(),
            writable: !0,
            enumerable: !0,
            configurable: !0
          })
        : (e[t] = n())),
    e[t]
  );
}
function ur(e, t = (e) => e.message) {
  let n = {},
    r = [];
  for (let i of e.issues)
    i.path.length > 0 ? lr(n, i.path[0], () => []).push(t(i)) : r.push(t(i));
  return { formErrors: r, fieldErrors: n };
}
function dr(e, t = (e) => e.message) {
  let n = { _errors: [] },
    r = (e, i = []) => {
      for (let a of e.issues)
        if (a.code === `invalid_union` && a.errors.length)
          a.errors.map((e) => r({ issues: e }, [...i, ...a.path]));
        else if (a.code === `invalid_key`)
          r({ issues: a.issues }, [...i, ...a.path]);
        else if (a.code === `invalid_element`)
          r({ issues: a.issues }, [...i, ...a.path]);
        else {
          let e = [...i, ...a.path];
          if (e.length === 0) n._errors.push(t(a));
          else {
            let r = n,
              i = 0;
            for (; i < e.length; ) {
              let n = e[i],
                o = i === e.length - 1;
              if (n === `_errors`) {
                o && r._errors.push(t(a)), i++;
                continue;
              }
              Object.prototype.hasOwnProperty.call(r, n) ||
                Object.defineProperty(r, n, {
                  value: { _errors: [] },
                  enumerable: !0,
                  writable: !0,
                  configurable: !0
                });
              let s = r[n];
              o && s._errors.push(t(a)), (r = s), i++;
            }
          }
        }
    };
  return r(e), n;
}
function fr(e, t) {
  return { callee: t?.callee ?? e, Err: t?.Err };
}
var pr = (e) => {
    let t = (n, r, i, a) => {
      let o = i ? { ...i, async: !1 } : { async: !1 },
        s = n._zod.run({ value: r, issues: [] }, o);
      if (s instanceof Promise) throw new er();
      if (s.issues.length) {
        let n = new (a?.Err ?? e)(s.issues.map((e) => Mn(e, o, nr())));
        throw (an(n, a?.callee ?? t), n);
      }
      return s.value;
    };
    return t;
  },
  mr = (e) => {
    let t = async (n, r, i, a) => {
      let o = i ? { ...i, async: !0 } : { async: !0 },
        s = n._zod.run({ value: r, issues: [] }, o);
      if ((s instanceof Promise && (s = await s), s.issues.length)) {
        let n = new (a?.Err ?? e)(s.issues.map((e) => Mn(e, o, nr())));
        throw (an(n, a?.callee ?? t), n);
      }
      return s.value;
    };
    return t;
  },
  hr = (e) => (t, n, r) => {
    let i = r ? { ...r, async: !1 } : { async: !1 },
      a = t._zod.run({ value: n, issues: [] }, i);
    if (a instanceof Promise) throw new er();
    return a.issues.length
      ? gr(e, a.issues, i)
      : { success: !0, data: a.value };
  };
function gr(e, t, n) {
  let r;
  return {
    success: !1,
    get error() {
      return (
        r ||
          ((r = new e(t.map((e) => Mn(e, n, nr())))),
          (t = void 0),
          (n = void 0)),
        r
      );
    },
    set error(e) {
      (r = e), (t = void 0), (n = void 0);
    }
  };
}
var _r = (e) => async (t, n, r) => {
    let i = r ? { ...r, async: !0 } : { async: !0 },
      a = t._zod.run({ value: n, issues: [] }, i);
    return (
      a instanceof Promise && (a = await a),
      a.issues.length ? gr(e, a.issues, i) : { success: !0, data: a.value }
    );
  },
  vr = Symbol.for(`zod.compile.invalid`),
  yr = Symbol.for(`zod.compile.fallback`),
  br = (e, t, n) => {
    let r = e._zod.bag.validator;
    if (r !== void 0) {
      if (r(t) !== vr) return !0;
      if (r.definite === !0 && n === void 0) return !1;
    }
    return xr(e, t, n);
  };
function xr(e, t, n) {
  let r = n
      ? { ...n, async: !1, abortEarly: !0 }
      : { async: !1, abortEarly: !0 },
    i = e._zod.bag.fallbackRun,
    a;
  if (
    (i
      ? ((r[yr] = !0), (a = i({ value: t, issues: [] }, r)))
      : (a = e._zod.run({ value: t, issues: [] }, r)),
    a instanceof Promise)
  )
    throw new er();
  return a.issues.length === 0;
}
var Sr = async (e, t, n) => {
    let r = n
        ? { ...n, async: !0, abortEarly: !0 }
        : { async: !0, abortEarly: !0 },
      i = e._zod.run({ value: t, issues: [] }, r);
    return i instanceof Promise && (i = await i), i.issues.length === 0;
  },
  Cr = (e) => {
    let t = pr(e),
      n = (e, r, i, a) => {
        let o = i ? { ...i, direction: `backward` } : { direction: `backward` };
        return t(e, r, o, fr(n, a));
      };
    return n;
  },
  wr = (e) => {
    let t = pr(e),
      n = (e, r, i, a) => t(e, r, i, fr(n, a));
    return n;
  },
  Tr = (e) => {
    let t = mr(e),
      n = async (e, r, i, a) => {
        let o = i ? { ...i, direction: `backward` } : { direction: `backward` };
        return await t(e, r, o, fr(n, a));
      };
    return n;
  },
  Er = (e) => {
    let t = mr(e),
      n = async (e, r, i, a) => await t(e, r, i, fr(n, a));
    return n;
  },
  Dr = (e) => (t, n, r) => {
    let i = r ? { ...r, direction: `backward` } : { direction: `backward` };
    return hr(e)(t, n, i);
  },
  Or = (e) => (t, n, r) => hr(e)(t, n, r),
  kr = (e) => async (t, n, r) => {
    let i = r ? { ...r, direction: `backward` } : { direction: `backward` };
    return _r(e)(t, n, i);
  },
  Ar = (e) => async (t, n, r) => _r(e)(t, n, r),
  jr = /^[cC][0-9a-z]{6,}$/,
  Mr = /^[0-9a-z]+$/,
  Nr = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
  Pr = /^[0-9a-vA-V]{20}$/,
  Fr = /^[A-Za-z0-9]{27}$/,
  Ir = /^[a-zA-Z0-9_-]{21}$/;
function Lr(e) {
  return RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var Rr =
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  zr =
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  Br = (e) =>
    e
      ? RegExp(
          `^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`
        )
      : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  Vr =
    /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
  Hr = `^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$`;
function Ur() {
  return new RegExp(Hr, `u`);
}
var Wr =
    /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
  Gr =
    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
  Kr =
    /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
  qr =
    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
  Jr =
    /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,
  Yr = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,
  Xr = /^https?$/,
  Zr = /^\+[1-9]\d{6,14}$/,
  Qr = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
function $r(e) {
  return RegExp(`^${e}$`);
}
var ei = $r(Qr);
function ti(e) {
  let t = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  return typeof e.precision == `number`
    ? e.precision === -1
      ? `${t}`
      : e.precision === 0
        ? `${t}:[0-5]\\d`
        : `${t}:[0-5]\\d\\.\\d{${e.precision}}`
    : e.seconds
      ? `${t}:[0-5]\\d(?:\\.\\d+)?`
      : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function ni(e) {
  return RegExp(`^${ti(e)}$`);
}
function ri(e) {
  let t = [`Z`];
  e.offset && t.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
  let n = `${ti({ precision: e.precision, seconds: !0 })}(?:${t.join(`|`)})`,
    r = e.local ? `${n}|${ti({ precision: e.precision })}` : n;
  return RegExp(`^${Qr}T(?:${r})$`);
}
var ii = /^[\s\S]{0,}$/,
  ai = /^(?:true|false)$/i,
  oi = /^[^A-Z]*$/,
  si = /^[^a-z]*$/,
  ci = G(`$ZodCheck`, (e, t) => {
    var n;
    (e._zod ??= {}),
      (e._zod.def = t),
      (n = e._zod).onattach ?? (n.onattach = []);
  }),
  li = (e) => {
    let t = e.value;
    return !qt(t) && t.length !== void 0;
  },
  ui = G(`$ZodCheckMaxLength`, (e, t) => {
    var n;
    ci.init(e, t),
      (n = e._zod.def).when ?? (n.when = li),
      (e._zod.check = (n) => {
        let r = n.value,
          i = r.length;
        if ((typeof r == `string` && i > t.maximum ? Pn(r) : i) <= t.maximum)
          return;
        let a = Fn(r);
        n.issues.push({
          origin: a,
          code: `too_big`,
          maximum: t.maximum,
          inclusive: !0,
          input: r,
          inst: e,
          continue: !t.abort
        });
      });
  }),
  di = G(`$ZodCheckMinLength`, (e, t) => {
    var n;
    ci.init(e, t),
      (n = e._zod.def).when ?? (n.when = li),
      (e._zod.check = (n) => {
        let r = n.value,
          i = r.length;
        if (
          (typeof r == `string` && i >= t.minimum && i < t.minimum * 2
            ? Pn(r)
            : i) >= t.minimum
        )
          return;
        let a = Fn(r);
        n.issues.push({
          origin: a,
          code: `too_small`,
          minimum: t.minimum,
          inclusive: !0,
          input: r,
          inst: e,
          continue: !t.abort
        });
      });
  }),
  fi = G(`$ZodCheckLengthEquals`, (e, t) => {
    var n;
    ci.init(e, t),
      (n = e._zod.def).when ?? (n.when = li),
      (e._zod.check = (n) => {
        let r = n.value,
          i = r.length,
          a =
            typeof r == `string` && i >= t.length && i <= t.length * 2
              ? Pn(r)
              : i;
        if (a === t.length) return;
        let o = Fn(r),
          s = a > t.length;
        n.issues.push({
          origin: o,
          ...(s
            ? { code: `too_big`, maximum: t.length }
            : { code: `too_small`, minimum: t.length }),
          inclusive: !0,
          exact: !0,
          input: n.value,
          inst: e,
          continue: !t.abort
        });
      });
  }),
  pi = G(`$ZodCheckStringFormat`, (e, t) => {
    var n, r;
    ci.init(e, t),
      t.pattern
        ? (n = e._zod).check ??
          (n.check = (n) => {
            (t.pattern.lastIndex = 0),
              t.pattern.test(n.value) ||
                n.issues.push({
                  origin: `string`,
                  code: `invalid_format`,
                  format: t.format,
                  input: n.value,
                  ...(t.pattern ? { pattern: t.pattern.toString() } : {}),
                  inst: e,
                  continue: !t.abort
                });
          })
        : (r = e._zod).check ?? (r.check = () => {});
  }),
  mi = G(`$ZodCheckRegex`, (e, t) => {
    pi.init(e, t),
      (e._zod.check = (n) => {
        (t.pattern.lastIndex = 0),
          t.pattern.test(n.value) ||
            n.issues.push({
              origin: `string`,
              code: `invalid_format`,
              format: `regex`,
              input: n.value,
              pattern: t.pattern.toString(),
              inst: e,
              continue: !t.abort
            });
      });
  }),
  hi = G(`$ZodCheckLowerCase`, (e, t) => {
    (t.pattern ??= oi), pi.init(e, t);
  }),
  gi = G(`$ZodCheckUpperCase`, (e, t) => {
    (t.pattern ??= si), pi.init(e, t);
  }),
  _i = G(`$ZodCheckIncludes`, (e, t) => {
    ci.init(e, t);
    let n = dn(t.includes);
    (t.pattern = new RegExp(
      typeof t.position == `number` ? `^.{${t.position},}${n}` : n
    )),
      (e._zod.check = (n) => {
        n.value.includes(t.includes, t.position) ||
          n.issues.push({
            origin: `string`,
            code: `invalid_format`,
            format: `includes`,
            includes: t.includes,
            input: n.value,
            inst: e,
            continue: !t.abort
          });
      });
  }),
  vi = G(`$ZodCheckStartsWith`, (e, t) => {
    ci.init(e, t);
    let n = RegExp(`^${dn(t.prefix)}.*`);
    (t.pattern ??= n),
      (e._zod.check = (n) => {
        n.value.startsWith(t.prefix) ||
          n.issues.push({
            origin: `string`,
            code: `invalid_format`,
            format: `starts_with`,
            prefix: t.prefix,
            input: n.value,
            inst: e,
            continue: !t.abort
          });
      });
  }),
  yi = G(`$ZodCheckEndsWith`, (e, t) => {
    ci.init(e, t);
    let n = RegExp(`.*${dn(t.suffix)}$`);
    (t.pattern ??= n),
      (e._zod.check = (n) => {
        n.value.endsWith(t.suffix) ||
          n.issues.push({
            origin: `string`,
            code: `invalid_format`,
            format: `ends_with`,
            suffix: t.suffix,
            input: n.value,
            inst: e,
            continue: !t.abort
          });
      });
  }),
  bi = G(`$ZodCheckOverwrite`, (e, t) => {
    ci.init(e, t),
      (e._zod.check = (e) => {
        e.value = t.tx(e.value);
      });
  }),
  xi = class {
    constructor(e = [], t = {}) {
      (this.content = []),
        (this.indent = 0),
        (this.args = e),
        (this.closed = t);
    }
    indented(e) {
      this.indent += 1;
      try {
        e(this);
      } finally {
        --this.indent;
      }
    }
    write(e) {
      if (typeof e == `function`) {
        e(this, { execution: `sync` }), e(this, { execution: `async` });
        return;
      }
      let t = e
          .split(
            `
`
          )
          .filter((e) => e),
        n = Math.min(...t.map((e) => e.length - e.trimStart().length)),
        r = t
          .map((e) => e.slice(n))
          .map((e) => ` `.repeat(this.indent * 2) + e);
      for (let e of r) this.content.push(e);
    }
    compile() {
      let e = Function,
        t = this?.content ?? [``];
      return new e(
        ...Object.keys(this.closed),
        `return function (${this.args.join(`, `)}) {\n${t.join(`
`)}\n};`
      )(...Object.values(this.closed));
    }
  },
  Si = { major: 4, minor: 6, patch: 7 },
  q = G(
    `$ZodType`,
    (e, t) => {
      var n;
      (e ??= {}),
        (e._zod.def = t),
        (e._zod.bag = e._zod.bag || {}),
        (e._zod.version = Si);
      let r = e._zod.def.checks,
        i = e._zod.traits.has(`$ZodCheck`)
          ? [e, ...(r ?? [])]
          : r?.length
            ? [...r]
            : [];
      for (let t of i) for (let n of t._zod.onattach) n(e);
      if (i.length === 0)
        (n = e._zod).deferred ?? (n.deferred = []),
          e._zod.deferred?.push(() => {
            e._zod.run = e._zod.parse;
          });
      else {
        let t = (t, n, r) => {
            if (t.memo) return t;
            let i = En(t),
              a;
            for (let o of n) {
              if (o._zod.def.when) {
                if (Dn(t) || !o._zod.def.when(t)) continue;
              } else if (i) continue;
              let n = t.issues.length,
                s = o._zod.check(t);
              if (s instanceof Promise && r?.async === !1) throw new er();
              if (a || s instanceof Promise)
                a = (a ?? Promise.resolve()).then(async () => {
                  await s,
                    t.issues.length !== n &&
                      (jn(t.issues, n, e), (i ||= En(t, n)));
                });
              else {
                if (t.issues.length === n) continue;
                jn(t.issues, n, e), (i ||= En(t, n));
              }
            }
            return a ? a.then(() => t) : t;
          },
          n = (n, r, a) => {
            if (En(n)) return (n.aborted = !0), n;
            let o = t(r, i, a);
            if (o instanceof Promise) {
              if (a.async === !1) throw new er();
              return o.then((t) => e._zod.parse(t, a));
            }
            return e._zod.parse(o, a);
          };
        e._zod.run = (r, a) => {
          if (a.skipChecks) return e._zod.parse(r, a);
          if (a.direction === `backward`) {
            let t = e._zod.parse(
              { value: r.value, issues: [] },
              { ...a, skipChecks: !0 }
            );
            return t instanceof Promise
              ? t.then((e) => n(e, r, a))
              : n(t, r, a);
          }
          let o = e._zod.parse(r, a);
          if (o instanceof Promise) {
            if (a.async === !1) throw new er();
            return o.then((e) => t(e, i, a));
          }
          return t(o, i, a);
        };
      }
    },
    {
      get '~standard'() {
        return Bn(this, `~standard`, Ti(this));
      },
      set '~standard'(e) {
        zn(this, `~standard`, e);
      }
    }
  ),
  Ci = (e, t) =>
    e.issues.length
      ? { issues: e.issues.map((e) => Mn(e, t, nr())) }
      : { value: e.value };
async function wi(e, t) {
  let n = { async: !0 };
  return Ci(await e._zod.run({ value: t, issues: [] }, n), n);
}
function Ti(e) {
  return {
    validate: (t) => {
      let n = { async: !1 };
      try {
        let r = e._zod.run({ value: t, issues: [] }, n);
        if (!(r instanceof Promise)) return Ci(r, n);
      } catch {}
      return wi(e, t);
    },
    vendor: `zod`,
    version: 1
  };
}
var Ei = G(`$ZodString`, (e, t) => {
    q.init(e, t),
      (e._zod.pattern = t.pattern ?? ii),
      (e._zod.parse = (n, r) => {
        if (t.coerce)
          try {
            n.value = String(n.value);
          } catch {}
        return (
          typeof n.value == `string` ||
            n.issues.push({
              expected: `string`,
              code: `invalid_type`,
              input: n.value,
              inst: e
            }),
          n
        );
      });
  }),
  J = G(`$ZodStringFormat`, (e, t) => {
    pi.init(e, t), Ei.init(e, t);
  }),
  Di = G(`$ZodGUID`, (e, t) => {
    (t.pattern ??= zr), J.init(e, t);
  }),
  Oi = G(`$ZodUUID`, (e, t) => {
    if (t.version) {
      let e = { v1: 1, v2: 2, v3: 3, v4: 4, v5: 5, v6: 6, v7: 7, v8: 8 }[
        t.version
      ];
      if (e === void 0) throw Error(`Invalid UUID version: "${t.version}"`);
      t.pattern ??= Br(e);
    } else t.pattern ??= Br();
    J.init(e, t);
  }),
  ki = G(`$ZodEmail`, (e, t) => {
    (t.pattern ??= Vr), J.init(e, t);
  });
function Ai(e) {
  try {
    return typeof URL < `u` && typeof URL.canParse == `function`
      ? URL.canParse(e)
      : (new URL(e), !0);
  } catch {
    return !1;
  }
}
function ji(e, t) {
  return !(`normalize` in t) && !(`hostname` in t) && !(`protocol` in t)
    ? Ai(e) || 2
    : Mi(e, t);
}
function Mi(e, t) {
  if (
    !t.normalize &&
    t.protocol?.source === Xr.source &&
    !/^https?:\/\//i.test(e)
  )
    return 1;
  try {
    if (typeof URL < `u`) {
      let t = URL;
      if (typeof t.parse == `function`) return t.parse(e) ?? 2;
    }
    return new URL(e);
  } catch {
    return 2;
  }
}
var Ni = /[\t\n\r]/g;
function Pi(e) {
  return e.replace(Ni, ``);
}
function Fi(e, t) {
  return (t.lastIndex = 0), t.test(e.hostname);
}
function Ii(e, t) {
  return (
    (t.lastIndex = 0),
    t.test(e.protocol.endsWith(`:`) ? e.protocol.slice(0, -1) : e.protocol)
  );
}
var Li = G(`$ZodURL`, (e, t) => {
    J.init(e, t),
      (e._zod.check = (n) => {
        try {
          let r = n.value.trim(),
            i = ji(r, t);
          if (i === 1) {
            n.issues.push({
              code: `invalid_format`,
              format: `url`,
              note: `Invalid URL format`,
              input: n.value,
              inst: e,
              continue: !t.abort
            });
            return;
          }
          if (i === 2) {
            n.issues.push({
              code: `invalid_format`,
              format: `url`,
              input: n.value,
              inst: e,
              continue: !t.abort
            });
            return;
          }
          if (i === !0) {
            n.value = Pi(r);
            return;
          }
          t.hostname &&
            !Fi(i, t.hostname) &&
            n.issues.push({
              code: `invalid_format`,
              format: `url`,
              note: `Invalid hostname`,
              pattern: t.hostname.source,
              input: n.value,
              inst: e,
              continue: !t.abort
            }),
            t.protocol &&
              !Ii(i, t.protocol) &&
              n.issues.push({
                code: `invalid_format`,
                format: `url`,
                note: `Invalid protocol`,
                pattern: t.protocol.source,
                input: n.value,
                inst: e,
                continue: !t.abort
              }),
            (n.value = t.normalize ? i.href : Pi(r));
          return;
        } catch {
          n.issues.push({
            code: `invalid_format`,
            format: `url`,
            input: n.value,
            inst: e,
            continue: !t.abort
          });
        }
      });
  }),
  Ri = G(`$ZodEmoji`, (e, t) => {
    (t.pattern ??= Ur()), J.init(e, t);
  }),
  zi = G(`$ZodNanoID`, (e, t) => {
    if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1))
      throw Error(`Invalid nanoid length: ${t.length}`);
    (t.pattern ??= t.length === void 0 ? Ir : Lr(t.length)), J.init(e, t);
  }),
  Bi = G(`$ZodCUID`, (e, t) => {
    (t.pattern ??= jr), J.init(e, t);
  }),
  Vi = G(`$ZodCUID2`, (e, t) => {
    (t.pattern ??= Mr), J.init(e, t);
  }),
  Hi = G(`$ZodULID`, (e, t) => {
    (t.pattern ??= Nr), J.init(e, t);
  }),
  Ui = G(`$ZodXID`, (e, t) => {
    (t.pattern ??= Pr), J.init(e, t);
  }),
  Wi = G(`$ZodKSUID`, (e, t) => {
    (t.pattern ??= Fr), J.init(e, t);
  }),
  Gi = G(`$ZodISODateTime`, (e, t) => {
    (t.pattern ??= ri(t)), J.init(e, t);
  }),
  Ki = G(`$ZodISODate`, (e, t) => {
    (t.pattern ??= ei), J.init(e, t);
  }),
  qi = G(`$ZodISOTime`, (e, t) => {
    (t.pattern ??= ni(t)), J.init(e, t);
  }),
  Ji = G(`$ZodISODuration`, (e, t) => {
    (t.pattern ??= Rr), J.init(e, t);
  }),
  Yi = G(`$ZodIPv4`, (e, t) => {
    (t.pattern ??= Wr), J.init(e, t);
  }),
  Xi = /^[0-9a-fA-F:.]+$/;
function Zi(e) {
  return Xi.test(e) ? Ai(`http://[${e}]`) : !1;
}
var Qi = G(`$ZodIPv6`, (e, t) => {
    (t.pattern ??= Gr),
      J.init(e, t),
      (e._zod.check = (n) => {
        Zi(n.value) ||
          n.issues.push({
            code: `invalid_format`,
            format: `ipv6`,
            input: n.value,
            inst: e,
            continue: !t.abort
          });
      });
  }),
  $i = G(`$ZodCIDRv4`, (e, t) => {
    (t.pattern ??= Kr), J.init(e, t);
  });
function ea(e) {
  let t = e.split(`/`);
  if (t.length !== 2) return !1;
  let [n, r] = t;
  if (!r) return !1;
  let i = Number(r);
  return `${i}` !== r || i < 0 || i > 128 ? !1 : Zi(n);
}
var ta = G(`$ZodCIDRv6`, (e, t) => {
  (t.pattern ??= qr),
    J.init(e, t),
    (e._zod.check = (n) => {
      ea(n.value) ||
        n.issues.push({
          code: `invalid_format`,
          format: `cidrv6`,
          input: n.value,
          inst: e,
          continue: !t.abort
        });
    });
});
function na(e) {
  if (e === ``) return !0;
  if (/\s/.test(e) || e.length % 4 != 0) return !1;
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}
var ra = /^[0-9a-zA-Z+/]*={0,2}$/,
  ia = G(`$ZodBase64`, (e, t) => {
    (t.pattern ??= ra),
      J.init(e, t),
      (e._zod.check = (n) => {
        na(n.value) ||
          n.issues.push({
            code: `invalid_format`,
            format: `base64`,
            input: n.value,
            inst: e,
            continue: !t.abort
          });
      });
  }),
  aa = /^[A-Za-z0-9_-]*$/;
function oa(e) {
  if (!aa.test(e)) return !1;
  let t = e.replace(/[-_]/g, (e) => (e === `-` ? `+` : `/`));
  return na(t.padEnd(Math.ceil(t.length / 4) * 4, `=`));
}
var sa = G(`$ZodBase64URL`, (e, t) => {
    (t.pattern ??= aa),
      J.init(e, t),
      (e._zod.check = (n) => {
        oa(n.value) ||
          n.issues.push({
            code: `invalid_format`,
            format: `base64url`,
            input: n.value,
            inst: e,
            continue: !t.abort
          });
      });
  }),
  ca = G(`$ZodE164`, (e, t) => {
    (t.pattern ??= Zr), J.init(e, t);
  });
function la(e, t = null) {
  try {
    let n = e.split(`.`);
    if (n.length !== 3) return !1;
    let [r] = n;
    if (!r) return !1;
    let i = JSON.parse(atob(r));
    return !(
      (`typ` in i && i?.typ !== `JWT`) ||
      !i.alg ||
      (t && (!(`alg` in i) || i.alg !== t))
    );
  } catch {
    return !1;
  }
}
var ua = G(`$ZodJWT`, (e, t) => {
    J.init(e, t),
      (e._zod.check = (n) => {
        la(n.value, t.alg) ||
          n.issues.push({
            code: `invalid_format`,
            format: `jwt`,
            input: n.value,
            inst: e,
            continue: !t.abort
          });
      });
  }),
  da = G(`$ZodBoolean`, (e, t) => {
    q.init(e, t),
      (e._zod.pattern = ai),
      (e._zod.parse = (n, r) => {
        if (t.coerce)
          try {
            n.value = !!n.value;
          } catch {}
        let i = n.value;
        return (
          typeof i == `boolean` ||
            n.issues.push({
              expected: `boolean`,
              code: `invalid_type`,
              input: i,
              inst: e
            }),
          n
        );
      });
  }),
  fa = G(`$ZodUnknown`, (e, t) => {
    q.init(e, t), (e._zod.parse = (e) => e);
  }),
  pa = G(`$ZodNever`, (e, t) => {
    q.init(e, t),
      (e._zod.parse = (t, n) => (
        t.issues.push({
          expected: `never`,
          code: `invalid_type`,
          input: t.value,
          inst: e
        }),
        t
      ));
  });
function ma(e, t) {
  let n = An(e._zod.def.checks);
  if (!n.length) return;
  let r = Math.min(...n.map((e) => e[0])),
    i = e._zod.parse;
  e._zod.parse = (n, a) => {
    let o = t(n.value);
    if (o > r && !a?.skipChecks && a?.direction !== `backward`) {
      for (let [t, r] of An(e._zod.def.checks))
        if (o > t && r._zod.def.when(n)) {
          let t = n.issues.length;
          return (
            r._zod.check(n), (n.issues[t].continue = !1), jn(n.issues, t, e), n
          );
        }
    }
    return i(n, a);
  };
}
var ha = (e) => (Array.isArray(e) ? e.length : -1);
function ga(e, t, n) {
  e.issues.length && t.issues.push(...On(n, e.issues)), (t.value[n] = e.value);
}
var _a = G(`$ZodArray`, (e, t) => {
  q.init(e, t);
  let n = K.memoizer;
  n?.attach(e),
    (e._zod.parse = (r, i) => {
      let a = r.value;
      if (!Array.isArray(a))
        return (
          r.issues.push({
            expected: `array`,
            code: `invalid_type`,
            input: a,
            inst: e
          }),
          r
        );
      r.value = n ? n.alloc(e, r, Array(a.length), i) : Array(a.length);
      let o = [],
        s = i?.abortEarly;
      for (let e = 0; e < a.length; e++) {
        let n = a[e],
          c = t.element._zod.run({ value: n, issues: [] }, i);
        if (c instanceof Promise) o.push(c.then((t) => ga(t, r, e)));
        else if ((ga(c, r, e), s && c.issues.length !== 0 && En(c))) break;
      }
      return o.length ? Promise.all(o).then(() => r) : r;
    }),
    ma(e, ha);
});
function va(e, t, n, r, i, a) {
  let o = n in r,
    s = a === `optional`;
  if (o || !s || i !== `optional`) {
    if (e.issues.length) {
      if (i !== void 0 && s && !o) return;
      t.issues.push(...On(n, e.issues));
    }
    !o && i === void 0
      ? e.issues.length ||
        t.issues.push({
          code: `invalid_type`,
          expected: `nonoptional`,
          input: void 0,
          path: [n]
        })
      : e.value === void 0
        ? (o || (i === `defaulted` && !s)) && (t.value[n] = void 0)
        : (t.value[n] = e.value);
  }
}
var ya = [];
function ba(e) {
  let t = Object.keys(e.shape),
    n = Object.getOwnPropertySymbols(e.shape),
    r = n.length ? n : ya,
    i = r.length ? [...t, ...r] : t;
  for (let t of i)
    if (!e.shape?.[t]?._zod?.traits?.has(`$ZodType`))
      throw Error(
        `Invalid element at key "${String(t)}": expected a Zod schema`
      );
  let a = mn(e.shape);
  return {
    ...e,
    allKeys: i,
    symbolKeys: r,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(a)
  };
}
function xa(e, t, n, r, i, a, o) {
  let s = [],
    c = i.keySet,
    l = i.catchall._zod,
    u = l.def.type,
    d = l.optin,
    f = l.optout,
    p = 0;
  for (let i in t) {
    if (o && n.issues.length !== p) {
      if (En(n, p)) break;
      p = n.issues.length;
    }
    if (c.has(i)) continue;
    if (i === `__proto__`) {
      u === `never` && s.push(i);
      continue;
    }
    if (u === `never`) {
      s.push(i);
      continue;
    }
    let a = l.run({ value: t[i], issues: [] }, r);
    a instanceof Promise
      ? e.push(a.then((e) => va(e, n, i, t, d, f)))
      : va(a, n, i, t, d, f);
  }
  return (
    s.length &&
      n.issues.push({
        code: `unrecognized_keys`,
        keys: s,
        input: t,
        inst: a,
        continue: !0
      }),
    e.length ? Promise.all(e).then(() => n) : n
  );
}
var Sa = G(`$ZodObject`, (e, t) => {
    q.init(e, t);
    let n = Object.getOwnPropertyDescriptor(t, `shape`),
      r = n?.get ? n.get.raw : t.shape ?? {};
    if (r) {
      let e = () => {
        let n = { ...r };
        return Object.defineProperty(t, 'shape', { value: n }), (e.raw = n), n;
      };
      (e.raw = r), Object.defineProperty(t, 'shape', { get: e });
    }
    let i = Kt(() => ba(t));
    W(e, `propValues`, (e) => {
      let t = e.def.shape,
        n = {};
      for (let e in t) {
        let r = t[e]._zod;
        if (r.values) {
          Object.prototype.hasOwnProperty.call(n, e) || Yt(n, e, new Set());
          for (let t of r.values) n[e].add(t);
          r.optin !== void 0 && n[e].add(void 0);
        }
      }
      return n;
    });
    let a = on,
      o = t.catchall,
      s,
      c = K.memoizer;
    c?.attach(e),
      (e._zod.parse = (t, n) => {
        s ??= i.value;
        let r = t.value;
        if (!a(r))
          return (
            t.issues.push({
              expected: `object`,
              code: `invalid_type`,
              input: r,
              inst: e
            }),
            t
          );
        t.value = c ? c.alloc(e, t, {}, n) : {};
        let l = [],
          u = s.shape,
          d = n?.abortEarly,
          f = t.issues.length;
        for (let e of s.allKeys) {
          if (d && t.issues.length !== f) {
            if (En(t, f)) break;
            f = t.issues.length;
          }
          if (e === `__proto__`) continue;
          let i = u[e],
            a = i._zod.optin,
            o = i._zod.optout,
            s = i._zod.run({ value: r[e], issues: [] }, n);
          s instanceof Promise
            ? l.push(s.then((n) => va(n, t, e, r, a, o)))
            : va(s, t, e, r, a, o);
        }
        return o
          ? xa(l, r, t, n, i.value, e, d === !0)
          : l.length
            ? Promise.all(l).then(() => t)
            : t;
      });
  }),
  Ca = G(`$ZodObjectJIT`, (e, t) => {
    Sa.init(e, t);
    let n = e._zod.parse,
      r = Kt(() => ba(t)),
      i = K.memoizer,
      a = (t) => {
        let n = r.value,
          a = n.symbolKeys,
          o = new xi([`payload`, `ctx`], {
            shape: t,
            inst: e,
            memo: i,
            syms: a
          }),
          s = (e) =>
            `shape[${e}]._zod.run({ value: input[${e}], issues: [] }, ctx)`,
          c = (e, t) => `
          let ${e}_ab = false;
          for (let i = 0; i < ${e}.issues.length; i++) {
            const iss = ${e}.issues[i];
            iss.path = iss.path ? [${t}, ...iss.path] : [${t}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${e}_ab = true;
          }
          if (${e}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
        o.write(`const input = payload.value;`);
        let l = Object.create(null),
          u = 0;
        for (let e of n.allKeys) l[e] = `key_${u++}`;
        o.write(
          i
            ? `const newResult = memo.alloc(inst, payload, {}, ctx);`
            : `const newResult = {};`
        );
        for (let e of n.allKeys) {
          if (e === `__proto__`) continue;
          let n = l[e],
            r = typeof e == `symbol` ? `syms[${a.indexOf(e)}]` : nn(e),
            i = `${r} in input`,
            u = t[e],
            d = u?._zod?.optin,
            f = d !== void 0,
            p = u?._zod?.optout === `optional`;
          if ((o.write(`const ${n} = ${s(r)};`), f && p)) {
            let e =
              d === `optional`
                ? `${n}_present`
                : `${n}.value !== undefined || ${n}_present`;
            o.write(`
        const ${n}_present = ${i};
        if (!${n}.issues.length || ${n}_present) {
          if (${n}.issues.length) {${c(n, r)}
          }

          if (${e}) {
            newResult[${r}] = ${n}.value;
          }
        }

      `);
          } else
            f
              ? (o.write(`
        if (${n}.issues.length) {${c(n, r)}
        }
      `),
                d === `defaulted`
                  ? o.write(`newResult[${r}] = ${n}.value;`)
                  : o.write(`
        if (${n}.value !== undefined || ${i}) {
          newResult[${r}] = ${n}.value;
        }
      `))
              : o.write(`
        const ${n}_present = ${i};
        if (${n}.issues.length) {${c(n, r)}
        }
        if (!${n}_present && !${n}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${r}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${n}_present) {
          newResult[${r}] = ${n}.value;
        }

      `);
        }
        return (
          o.write(`payload.value = newResult;`),
          o.write(`return payload;`),
          o.compile()
        );
      },
      o,
      s = on,
      c = !K.jitless,
      l = c && sn.value,
      u = t.catchall,
      d;
    e._zod.parse = (i, f) => {
      d ??= r.value;
      let p = i.value;
      return s(p)
        ? c && l && f?.async === !1 && f.jitless !== !0
          ? ((o ||= a(t.shape)),
            (i = o(i, f)),
            u ? xa([], p, i, f, d, e, f?.abortEarly === !0) : i)
          : n(i, f)
        : (i.issues.push({
            expected: `object`,
            code: `invalid_type`,
            input: p,
            inst: e
          }),
          i);
    };
  });
function wa(e, t, n, r) {
  for (let n of e) if (n.issues.length === 0) return (t.value = n.value), t;
  let i = e.filter((e) => !En(e));
  return i.length === 1
    ? ((t.value = i[0].value), i[0])
    : (t.issues.push({
        code: `invalid_union`,
        input: t.value,
        inst: n,
        errors: e.map((e) => e.issues.map((e) => Mn(e, r, nr())))
      }),
      t);
}
var Ta = G(`$ZodUnion`, (e, t) => {
    q.init(e, t),
      W(e, `optin`, (e) =>
        e.def.options.some((e) => e._zod.optin === `defaulted`)
          ? `defaulted`
          : e.def.options.some((e) => e._zod.optin !== void 0)
            ? `optional`
            : void 0
      ),
      W(e, `optout`, (e) =>
        e.def.options.some((e) => e._zod.optout === `optional`)
          ? `optional`
          : void 0
      ),
      W(e, `values`, (e) => {
        if (e.def.options.every((e) => e._zod.values))
          return new Set(
            e.def.options.flatMap((e) => Array.from(e._zod.values))
          );
      }),
      W(e, `pattern`, (e) => {
        if (e.def.options.every((e) => e._zod.pattern)) {
          let t = e.def.options.map((e) => e._zod.pattern);
          return RegExp(`^(${t.map((e) => Jt(e.source)).join(`|`)})$`);
        }
      });
    let n = t.options.length === 1 ? t.options[0]._zod.run : null;
    e._zod.parse = (r, i) => {
      if (n) return n(r, i);
      let a = !1,
        o = [];
      for (let e of t.options) {
        let t = e._zod.run({ value: r.value, issues: [] }, i);
        if (t instanceof Promise) o.push(t), (a = !0);
        else {
          if (t.issues.length === 0) return t;
          o.push(t);
        }
      }
      return a ? Promise.all(o).then((t) => wa(t, r, e, i)) : wa(o, r, e, i);
    };
  }),
  Ea = G(`$ZodIntersection`, (e, t) => {
    q.init(e, t),
      (e._zod.parse = (e, n) => {
        let r = e.value,
          i = t.left._zod.run({ value: r, issues: [] }, n),
          a = t.right._zod.run({ value: r, issues: [] }, n);
        return i instanceof Promise || a instanceof Promise
          ? Promise.all([i, a]).then(([t, n]) => Oa(e, t, n))
          : Oa(e, i, a);
      });
  });
function Da(e, t) {
  if (e === t || (e instanceof Date && t instanceof Date && +e == +t))
    return { valid: !0, data: e };
  if (cn(e) && cn(t)) {
    let n = Object.keys(t),
      r = Object.keys(e).filter((e) => n.indexOf(e) !== -1),
      i = { ...e, ...t };
    Object.prototype.hasOwnProperty.call(i, `__proto__`) && delete i.__proto__;
    for (let n of r) {
      if (n === `__proto__`) continue;
      let r = Da(e[n], t[n]);
      if (!r.valid)
        return { valid: !1, mergeErrorPath: [n, ...r.mergeErrorPath] };
      i[n] = r.data;
    }
    return { valid: !0, data: i };
  }
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length) return { valid: !1, mergeErrorPath: [] };
    let n = [];
    for (let r = 0; r < e.length; r++) {
      let i = e[r],
        a = t[r],
        o = Da(i, a);
      if (!o.valid)
        return { valid: !1, mergeErrorPath: [r, ...o.mergeErrorPath] };
      n.push(o.data);
    }
    return { valid: !0, data: n };
  }
  return { valid: !1, mergeErrorPath: [] };
}
function Oa(e, t, n) {
  let r = new Map(),
    i,
    a = new Map(),
    o = (e, t) => {
      let n;
      if (e.code === `unrecognized_keys` && !e.path?.length)
        (i ??= e), (n = e.keys);
      else if (
        e.code === `invalid_key` &&
        e.origin === `record` &&
        e.path?.length === 1
      ) {
        let t = String(e.path[0]);
        a.has(t) || a.set(t, e), (n = [t]);
      } else return !1;
      for (let e of n) r.has(e) || r.set(e, {}), (r.get(e)[t] = !0);
      return !0;
    };
  for (let n of t.issues) o(n, `l`) || e.issues.push(n);
  for (let t of n.issues) o(t, `r`) || e.issues.push(t);
  let s = [...r].filter(([, e]) => e.l && e.r).map(([e]) => e);
  if (s.length) {
    let t = i ? s.filter((e) => i.keys.includes(e)) : [];
    t.length && e.issues.push({ ...i, keys: t });
    for (let n of s) !t.includes(n) && a.has(n) && e.issues.push(a.get(n));
  }
  let c = Da(t.value, n.value);
  if (!c.valid) {
    if (En(e)) return e;
    throw Error(
      `Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`
    );
  }
  return (e.value = c.data), e;
}
var ka = G(`$ZodEnum`, (e, t) => {
    q.init(e, t);
    let n = Ht(t.entries),
      r = new Set(n);
    (e._zod.values = r),
      W(e, `pattern`, (e) => {
        let t = Ht(e.def.entries).filter((e) => un.has(typeof e));
        return RegExp(
          t.length
            ? `^(${t.map((e) => dn(e.toString())).join(`|`)})$`
            : `^[^\\s\\S]$`
        );
      }),
      (e._zod.parse = (t, i) => {
        let a = t.value;
        return (
          r.has(a) ||
            t.issues.push({
              code: `invalid_value`,
              values: n,
              input: a,
              inst: e
            }),
          t
        );
      });
  }),
  Aa = G(`$ZodTransform`, (e, t) => {
    q.init(e, t),
      (e._zod.optin = `optional`),
      K.memoizer?.guard(e),
      (e._zod.parse = (n, r) => {
        if (r.direction === `backward`) throw new tr(e.constructor.name);
        let i = t.transform(n.value, n);
        if (r.async)
          return (i instanceof Promise ? i : Promise.resolve(i)).then(
            (e) => ((n.value = e), n)
          );
        if (i instanceof Promise) throw new er();
        return (n.value = i), n;
      });
  });
function ja(e, t) {
  return (e.value = t.issues.length ? void 0 : t.value), e;
}
var Ma = G(`$ZodOptional`, (e, t) => {
    q.init(e, t),
      W(e, `optin`, (e) =>
        e.def.innerType._zod.optin === `defaulted` ? `defaulted` : `optional`
      ),
      (e._zod.optout = `optional`),
      W(e, `values`, (e) => {
        let t = e.def.innerType._zod.values;
        return t ? new Set([...t, void 0]) : void 0;
      }),
      W(e, `pattern`, (e) => {
        let t = e.def.innerType._zod.pattern;
        return t ? RegExp(`^(${Jt(t.source)})?$`) : void 0;
      }),
      (e._zod.parse = (e, n) => {
        if (e.value === void 0) {
          if (t.innerType._zod.optin !== `defaulted`) return e;
          let r = t.innerType._zod.run({ value: e.value, issues: [] }, n);
          return r instanceof Promise ? r.then((t) => ja(e, t)) : ja(e, r);
        }
        return t.innerType._zod.run(e, n);
      });
  }),
  Na = G(`$ZodExactOptional`, (e, t) => {
    Ma.init(e, t),
      W(e, `values`, (e) => e.def.innerType._zod.values),
      W(e, `pattern`, (e) => e.def.innerType._zod.pattern),
      (e._zod.parse = (e, n) => t.innerType._zod.run(e, n));
  }),
  Pa = G(`$ZodNullable`, (e, t) => {
    q.init(e, t),
      W(e, `optin`, (e) => e.def.innerType._zod.optin),
      W(e, `optout`, (e) => e.def.innerType._zod.optout),
      W(e, `pattern`, (e) => {
        let t = e.def.innerType._zod.pattern;
        return t ? RegExp(`^(${Jt(t.source)}|null)$`) : void 0;
      }),
      W(e, `values`, (e) =>
        e.def.innerType._zod.values
          ? new Set([...e.def.innerType._zod.values, null])
          : void 0
      ),
      (e._zod.parse = (e, n) =>
        e.value === null ? e : t.innerType._zod.run(e, n));
  }),
  Fa = G(`$ZodDefault`, (e, t) => {
    q.init(e, t),
      (e._zod.optin = `defaulted`),
      W(e, `values`, (e) => e.def.innerType._zod.values),
      (e._zod.parse = (e, n) => {
        if (n.direction === `backward`) return t.innerType._zod.run(e, n);
        if (e.value === void 0) return (e.value = t.defaultValue), e;
        let r = t.innerType._zod.run(e, n);
        return r instanceof Promise ? r.then((e) => Ia(e, t)) : Ia(r, t);
      });
  });
function Ia(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
var La = G(`$ZodPrefault`, (e, t) => {
    q.init(e, t),
      (e._zod.optin = `defaulted`),
      W(e, `values`, (e) => e.def.innerType._zod.values),
      (e._zod.parse = (e, n) => (
        n.direction === `backward` ||
          (e.value === void 0 && (e.value = t.defaultValue)),
        t.innerType._zod.run(e, n)
      ));
  }),
  Ra = G(`$ZodNonOptional`, (e, t) => {
    q.init(e, t),
      W(e, `values`, (e) => {
        let t = e.def.innerType._zod.values;
        return t ? new Set([...t].filter((e) => e !== void 0)) : void 0;
      }),
      (e._zod.parse = (n, r) => {
        let i = t.innerType._zod.run(n, r);
        return i instanceof Promise ? i.then((t) => za(t, e)) : za(i, e);
      });
  });
function za(e, t) {
  return (
    !e.issues.length &&
      e.value === void 0 &&
      e.issues.push({
        code: `invalid_type`,
        expected: `nonoptional`,
        input: e.value,
        inst: t
      }),
    e
  );
}
function Ba(e, t, n, r) {
  return t.issues.length
    ? ((e.value = n.catchValue({
        ...t,
        value: e.value,
        error: { issues: t.issues.map((e) => Mn(e, r, nr())) },
        input: e.value
      })),
      e)
    : ((e.value = t.value), t.memo && (e.memo = !0), e);
}
var Va = G(`$ZodCatch`, (e, t) => {
    q.init(e, t),
      W(e, `optin`, (e) =>
        e.def.innerType._zod.optin === `defaulted` ? `defaulted` : `optional`
      ),
      W(e, `optout`, (e) => e.def.innerType._zod.optout),
      W(e, `values`, (e) => e.def.innerType._zod.values),
      (e._zod.parse = (e, n) => {
        if (n.direction === `backward`) return t.innerType._zod.run(e, n);
        let r = t.innerType._zod.run({ value: e.value, issues: [] }, n);
        return r instanceof Promise
          ? r.then((r) => Ba(e, r, t, n))
          : Ba(e, r, t, n);
      });
  }),
  Ha = G(`$ZodPipe`, (e, t) => {
    q.init(e, t),
      W(e, `values`, (e) => e.def.in._zod.values),
      W(e, `optin`, (e) => e.def.in._zod.optin),
      W(e, `optout`, (e) => e.def.out._zod.optout),
      W(e, `propValues`, (e) => e.def.in._zod.propValues),
      (e._zod.parse = (e, n) => {
        if (n.direction === `backward`) {
          let r = t.out._zod.run(e, n);
          return r instanceof Promise
            ? r.then((e) => Ua(e, t.in, n))
            : Ua(r, t.in, n);
        }
        let r = t.in._zod.run(e, n);
        return r instanceof Promise
          ? r.then((e) => Ua(e, t.out, n))
          : Ua(r, t.out, n);
      });
  });
function Ua(e, t, n) {
  return e.issues.some((e) => e.code !== `unrecognized_keys`)
    ? ((e.aborted = !0), e)
    : t._zod.run({ value: e.value, issues: e.issues }, n);
}
var Wa = G(`$ZodReadonly`, (e, t) => {
  q.init(e, t),
    W(e, `propValues`, (e) => e.def.innerType._zod.propValues),
    W(e, `values`, (e) => e.def.innerType._zod.values),
    W(e, `optin`, (e) => e.def.innerType?._zod?.optin),
    W(e, `optout`, (e) => e.def.innerType?._zod?.optout),
    (e._zod.parse = (e, n) => {
      if (n.direction === `backward`) return t.innerType._zod.run(e, n);
      let r = t.innerType._zod.run(e, n);
      return r instanceof Promise ? r.then(Ga) : Ga(r);
    });
});
function Ga(e) {
  return e.memo || (e.value = Object.freeze(e.value)), e;
}
var Ka = G(`$ZodCustom`, (e, t) => {
  ci.init(e, t),
    q.init(e, t),
    (e._zod.parse = (e, t) => e),
    (e._zod.check = (n) => {
      let r = n.value,
        i = t.fn(r);
      if (i instanceof Promise) return i.then((t) => qa(t, n, r, e));
      qa(i, n, r, e);
    });
});
function qa(e, t, n, r) {
  if (!e) {
    let e = {
      code: `custom`,
      input: n,
      inst: r,
      path: [...(r._zod.def.path ?? [])],
      continue: !r._zod.def.abort
    };
    r._zod.def.params && (e.params = r._zod.def.params), t.issues.push(Ln(e));
  }
}
var Ja = class extends Error {
    constructor() {
      super(`Cannot parse a reference cycle that closes through a transform`),
        (this.name = `ZodCyclicError`);
    }
  },
  Ya = `~memo`,
  Xa = [];
function Za(e) {
  return typeof e == `object` && !!e;
}
function Qa(e) {
  return e.map((e) => (e.path ? { ...e, path: e.path.slice() } : { ...e }));
}
var $a = new WeakMap(),
  eo = 0,
  to = 1,
  no = 2;
function ro(e, t, n) {
  let r = $a.get(e);
  if (r !== void 0) return r ? no : eo;
  if (t.has(e)) return no;
  t.add(e);
  let i = eo,
    a = (e) => {
      if (i !== no && e?._zod) {
        let r = ro(e, t, n);
        r > i && (i = r);
      }
    },
    o = (e, r) => {
      let i = eo;
      for (let a of Reflect.ownKeys(e)) {
        let o = Object.getOwnPropertyDescriptor(e, a);
        if (r && !o.enumerable) continue;
        let s = o.get ? to : o.value?._zod ? ro(o.value, t, n) : eo;
        s > i && (i = s);
      }
      return i;
    },
    s = (e) => {
      e > i && (i = e);
    },
    c = e._zod.def;
  switch (c.type) {
    case `object`: {
      let e = Xt(c);
      s(e ? o(e, !0) : to), a(c.catchall);
      break;
    }
    case `array`:
      a(c.element);
      break;
    case `tuple`:
      for (let e of c.items) a(e);
      a(c.rest);
      break;
    case `record`:
    case `map`:
      a(c.keyType), a(c.valueType);
      break;
    case `set`:
      a(c.valueType);
      break;
    case `union`:
      for (let e of c.options) a(e);
      break;
    case `intersection`:
      a(c.left), a(c.right);
      break;
    case `optional`:
    case `nullable`:
    case `default`:
    case `prefault`:
    case `catch`:
    case `readonly`:
    case `nonoptional`:
    case `promise`:
    case `success`:
      a(c.innerType);
      break;
    case `pipe`:
      a(c.in), a(c.out);
      break;
    case `function`:
      a(c.input), a(c.output);
      break;
    case `lazy`: {
      let r = c._cachedInner ?? (n ? e._zod.innerType : void 0);
      s(r ? ro(r, t, !1) : to);
      break;
    }
    case `template_literal`:
    case `string`:
    case `number`:
    case `int`:
    case `boolean`:
    case `bigint`:
    case `symbol`:
    case `undefined`:
    case `null`:
    case `void`:
    case `never`:
    case `any`:
    case `unknown`:
    case `date`:
    case `nan`:
    case `enum`:
    case `literal`:
    case `file`:
    case `transform`:
    case `custom`:
      break;
    default:
      for (let e in c) {
        let t = Object.getOwnPropertyDescriptor(c, e);
        if (!t || t.get) continue;
        let n = t.value;
        if (n && typeof n == `object`) {
          if (n._zod) a(n);
          else if (Array.isArray(n)) for (let e of n) a(e);
        }
      }
  }
  return t.delete(e), io(e, i);
}
function io(e, t) {
  return t !== to && $a.set(e, t === no), t;
}
function ao(e, t) {
  let n = e.buckets.get(t);
  return n || ((n = new WeakMap()), e.buckets.set(t, n)), n;
}
var oo,
  so = [],
  co = {
    alloc(e, t, n) {
      let r = oo;
      if (!r) return n;
      oo = void 0;
      let i = { value: n, issues: null };
      return r.set(t.value, i), so.push(i), n;
    },
    guard(e) {
      var t;
      (t = e._zod).deferred ?? (t.deferred = []),
        e._zod.deferred.push(() => {
          let t = e._zod.parse,
            n = (e, n) => {
              if (n.direction !== `backward` && uo(n, e.value)) throw new Ja();
              return t(e, n);
            };
          (e._zod.parse = n), e._zod.run === t && (e._zod.run = n);
        });
    },
    attach(e) {
      var t;
      let n,
        r = !1,
        i,
        a;
      (t = e._zod).deferred ?? (t.deferred = []),
        e._zod.deferred.push(() => {
          let t = e._zod.parse,
            o = (s, c) => {
              if (n === void 0) {
                let i = ro(e, new Set(), !1);
                if (i === eo)
                  return (
                    (e._zod.parse = t),
                    e._zod.run === o && (e._zod.run = t),
                    t(s, c)
                  );
                i === no || r ? (n = !0) : (r = !0);
              }
              let l = s.value;
              if (!Za(l)) return t(s, c);
              let u = c[Ya];
              u ||
                ((u = { buckets: new WeakMap(), backEdges: void 0 }),
                (c[Ya] = u));
              let d;
              i === c ? (d = a) : ((d = ao(u, e)), (i = c), (a = d));
              let f = d.get(l);
              if (f)
                return (
                  (s.value = f.value),
                  f.issues
                    ? f.issues.length && s.issues.push(...Qa(f.issues))
                    : ((s.memo = !0),
                      u.backEdges ?? (u.backEdges = new WeakSet()),
                      u.backEdges.add(f.value)),
                  s
                );
              oo = d;
              let p = so.length,
                m = t(s, c);
              oo = void 0;
              let h = so.length > p ? so.pop() : void 0;
              return m instanceof Promise
                ? m.then(
                    (e) => (
                      h && (h.issues = e.issues.length ? Qa(e.issues) : Xa), e
                    )
                  )
                : (h && (h.issues = m.issues.length ? Qa(m.issues) : Xa), m);
            };
          (e._zod.parse = o), e._zod.run === t && (e._zod.run = o);
        });
    }
  };
function lo() {
  return co;
}
function uo(e, t) {
  let n = e[Ya]?.backEdges;
  return n !== void 0 && Za(t) && n.has(t);
}
var fo = () => {
  let e = {
    string: { unit: `characters`, verb: `to have` },
    file: { unit: `bytes`, verb: `to have` },
    array: { unit: `items`, verb: `to have` },
    set: { unit: `items`, verb: `to have` },
    map: { unit: `entries`, verb: `to have` }
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `input`,
      email: `email address`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO datetime`,
      date: `ISO date`,
      time: `ISO time`,
      duration: `ISO duration`,
      ipv4: `IPv4 address`,
      ipv6: `IPv6 address`,
      mac: `MAC address`,
      cidrv4: `IPv4 range`,
      cidrv6: `IPv6 range`,
      base64: `base64-encoded string`,
      base64url: `base64url-encoded string`,
      json_string: `JSON string`,
      e164: `E.164 number`,
      currency_code: `currency code`,
      credit_card: `credit card number`,
      iban: `IBAN`,
      jwt: `JWT`,
      template_literal: `input`
    },
    r = { nan: `NaN` };
  function i(e, t) {
    return e === `number` && typeof t == `number` && !Number.isFinite(t)
      ? String(t)
      : r[e] ?? e;
  }
  return (e) => {
    switch (e.code) {
      case `invalid_type`:
        return `Invalid input: expected ${i(e.expected)}, received ${i(
          In(e.input),
          e.input
        )}`;
      case `invalid_value`:
        return e.values.length === 1
          ? `Invalid input: expected ${pn(e.values[0])}`
          : `Invalid option: expected one of ${Ut(e.values, `|`)}`;
      case `too_big`: {
        let n = e.exact ? `exactly ` : e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `Too big: expected ${
              e.origin ?? `value`
            } to have ${n}${e.maximum.toString()} ${r.unit ?? `elements`}`
          : `Too big: expected ${
              e.origin ?? `value`
            } to be ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.exact ? `exactly ` : e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `Too small: expected ${
              e.origin
            } to have ${n}${e.minimum.toString()} ${r.unit}`
          : `Too small: expected ${e.origin} to be ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Invalid string: must start with "${t.prefix}"`
          : t.format === `ends_with`
            ? `Invalid string: must end with "${t.suffix}"`
            : t.format === `includes`
              ? `Invalid string: must include "${t.includes}"`
              : t.format === `regex`
                ? `Invalid string: must match pattern ${t.pattern}`
                : `Invalid ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Invalid number: must be a multiple of ${e.divisor}`;
      case `unrecognized_keys`:
        return `Unrecognized key${e.keys.length > 1 ? `s` : ``}: ${Ut(
          e.keys,
          `, `
        )}`;
      case `invalid_key`:
        return `Invalid key in ${e.origin}`;
      case `invalid_union`:
        return e.options && Array.isArray(e.options) && e.options.length > 0
          ? `Invalid discriminator value. Expected ${e.options
              .map((e) => `'${e}'`)
              .join(` | `)}`
          : e.inclusive === !1
            ? `Invalid input: more than one option matched`
            : `Invalid input`;
      case `invalid_element`:
        return `Invalid value in ${e.origin}`;
      default:
        return `Invalid input`;
    }
  };
};
function po() {
  return { localeError: fo() };
}
var mo,
  ho = class {
    constructor() {
      (this._map = new WeakMap()), (this._idmap = new Map());
    }
    add(e, ...t) {
      let n = t[0];
      return (
        this._map.set(e, n),
        n && typeof n == `object` && `id` in n && this._idmap.set(n.id, e),
        this
      );
    }
    clear() {
      return (this._map = new WeakMap()), (this._idmap = new Map()), this;
    }
    remove(e) {
      let t = this._map.get(e);
      return (
        t && typeof t == `object` && `id` in t && this._idmap.delete(t.id),
        this._map.delete(e),
        this
      );
    }
    get(e) {
      let t = e._zod.parent;
      if (t) {
        let n = { ...(this.get(t) ?? {}) };
        delete n.id;
        let r = { ...n, ...this._map.get(e) };
        return Object.keys(r).length ? r : void 0;
      }
      return this._map.get(e);
    }
    has(e) {
      return this._map.has(e);
    }
  };
function go() {
  return new ho();
}
(mo = globalThis).__zod_globalRegistry ?? (mo.__zod_globalRegistry = go());
var _o = globalThis.__zod_globalRegistry;
function vo(e) {
  return (e.checks &&= [...e.checks]), e;
}
function yo(e, t) {
  return new e(vo({ type: `string`, ...U(t) }));
}
function bo(e, t) {
  return new e({
    type: `string`,
    format: `email`,
    check: `string_format`,
    abort: !1,
    ...U(t)
  });
}
function xo(e, t) {
  return new e({
    type: `string`,
    format: `guid`,
    check: `string_format`,
    abort: !1,
    ...U(t)
  });
}
function So(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    ...U(t)
  });
}
function Co(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    version: `v4`,
    ...U(t)
  });
}
function wo(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    version: `v6`,
    ...U(t)
  });
}
function To(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    version: `v7`,
    ...U(t)
  });
}
function Eo(e, t) {
  return new e({
    type: `string`,
    format: `url`,
    check: `string_format`,
    abort: !1,
    ...U(t)
  });
}
function Do(e, t) {
  return new e({
    type: `string`,
    format: `emoji`,
    check: `string_format`,
    abort: !1,
    ...U(t)
  });
}
function Oo(e, t) {
  return new e({
    type: `string`,
    format: `nanoid`,
    check: `string_format`,
    abort: !1,
    ...U(t)
  });
}
function ko(e, t) {
  return new e({
    type: `string`,
    format: `cuid`,
    check: `string_format`,
    abort: !1,
    ...U(t)
  });
}
function Ao(e, t) {
  return new e({
    type: `string`,
    format: `cuid2`,
    check: `string_format`,
    abort: !1,
    ...U(t)
  });
}
function jo(e, t) {
  return new e({
    type: `string`,
    format: `ulid`,
    check: `string_format`,
    abort: !1,
    ...U(t)
  });
}
function Mo(e, t) {
  return new e({
    type: `string`,
    format: `xid`,
    check: `string_format`,
    abort: !1,
    ...U(t)
  });
}
function No(e, t) {
  return new e({
    type: `string`,
    format: `ksuid`,
    check: `string_format`,
    abort: !1,
    ...U(t)
  });
}
function Po(e, t) {
  return new e({
    type: `string`,
    format: `ipv4`,
    check: `string_format`,
    abort: !1,
    ...U(t)
  });
}
function Fo(e, t) {
  return new e({
    type: `string`,
    format: `ipv6`,
    check: `string_format`,
    abort: !1,
    ...U(t)
  });
}
function Io(e, t) {
  return new e({
    type: `string`,
    format: `cidrv4`,
    check: `string_format`,
    abort: !1,
    ...U(t)
  });
}
function Lo(e, t) {
  return new e({
    type: `string`,
    format: `cidrv6`,
    check: `string_format`,
    abort: !1,
    ...U(t)
  });
}
function Ro(e, t) {
  return new e({
    type: `string`,
    format: `base64`,
    check: `string_format`,
    abort: !1,
    ...U(t)
  });
}
function zo(e, t) {
  return new e({
    type: `string`,
    format: `base64url`,
    check: `string_format`,
    abort: !1,
    ...U(t)
  });
}
function Bo(e, t) {
  return new e({
    type: `string`,
    format: `e164`,
    check: `string_format`,
    abort: !1,
    ...U(t)
  });
}
function Vo(e, t) {
  return new e({
    type: `string`,
    format: `jwt`,
    check: `string_format`,
    abort: !1,
    ...U(t)
  });
}
function Ho(e, t) {
  return new e({
    type: `string`,
    format: `datetime`,
    check: `string_format`,
    offset: !1,
    local: !1,
    precision: null,
    ...U(t)
  });
}
function Uo(e, t) {
  return new e({
    type: `string`,
    format: `date`,
    check: `string_format`,
    ...U(t)
  });
}
function Wo(e, t) {
  return new e({
    type: `string`,
    format: `time`,
    check: `string_format`,
    precision: null,
    ...U(t)
  });
}
function Go(e, t) {
  return new e({
    type: `string`,
    format: `duration`,
    check: `string_format`,
    ...U(t)
  });
}
function Ko(e, t) {
  return new e({ type: `boolean`, ...U(t) });
}
function qo(e) {
  return new e({ type: `unknown` });
}
function Jo(e, t) {
  return new e({ type: `never`, ...U(t) });
}
function Yo(e, t) {
  return new ui({ check: `max_length`, ...U(t), maximum: e });
}
function Xo(e, t) {
  return new di({ check: `min_length`, ...U(t), minimum: e });
}
function Zo(e, t) {
  return new fi({ check: `length_equals`, ...U(t), length: e });
}
function Qo(e, t) {
  return new mi({
    check: `string_format`,
    format: `regex`,
    ...U(t),
    pattern: e
  });
}
function $o(e) {
  return new hi({ check: `string_format`, format: `lowercase`, ...U(e) });
}
function es(e) {
  return new gi({ check: `string_format`, format: `uppercase`, ...U(e) });
}
function ts(e, t) {
  return new _i({
    check: `string_format`,
    format: `includes`,
    ...U(t),
    includes: e
  });
}
function ns(e, t) {
  return new vi({
    check: `string_format`,
    format: `starts_with`,
    ...U(t),
    prefix: e
  });
}
function rs(e, t) {
  return new yi({
    check: `string_format`,
    format: `ends_with`,
    ...U(t),
    suffix: e
  });
}
function is(e) {
  return new bi({ check: `overwrite`, tx: e });
}
function as(e) {
  return is((t) => t.normalize(e));
}
function os() {
  return is((e) => e.trim());
}
function ss() {
  return is((e) => e.toLowerCase());
}
function cs() {
  return is((e) => e.toUpperCase());
}
function ls() {
  return is((e) => rn(e));
}
function us(e, t, n) {
  return new e({ type: `array`, element: t, ...U(n) });
}
function ds(e, t, n) {
  return new e({ type: `custom`, check: `custom`, fn: t, ...U(n) });
}
function fs(e, t) {
  let n = ps(
    (t) => (
      (t.addIssue = (e) => {
        if (typeof e == `string`) t.issues.push(Ln(e, t.value, n._zod.def));
        else {
          let r = e;
          r.fatal && (r.continue = !1),
            (r.code ??= `custom`),
            `input` in r || (r.input = t.value),
            (r.inst ??= n),
            (r.continue ??= !n._zod.def.abort),
            t.issues.push(Ln(r));
        }
      }),
      e(t.value, t)
    ),
    t
  );
  return n;
}
function ps(e, t) {
  let n = new ci({ check: `custom`, ...U(t) });
  return (n._zod.check = e), n;
}
function ms(e, ...t) {
  for (let n of t)
    for (let t of Reflect.ownKeys(n))
      Object.prototype.propertyIsEnumerable.call(n, t) && Yt(e, t, n[t]);
  return e;
}
function hs(e) {
  let t = e?.target ?? `draft-2020-12`;
  return (
    t === `draft-4` && (t = `draft-04`),
    t === `draft-7` && (t = `draft-07`),
    {
      processors: e.processors ?? {},
      metadataRegistry: e?.metadata ?? _o,
      target: t,
      unrepresentable: e?.unrepresentable ?? `throw`,
      override: e?.override ?? (() => {}),
      io: e?.io ?? `output`,
      counter: 0,
      seen: new Map(),
      sharedDefsExtractedFor: void 0,
      sharedEmitDoneFor: void 0,
      cycles: e?.cycles ?? `ref`,
      reused: e?.reused ?? `inline`,
      intersections: [],
      deferred: [],
      external: e?.external ?? void 0
    }
  );
}
function gs(e, t, n, r, i) {
  let a =
    typeof t.unrepresentable == `function`
      ? t.unrepresentable({ zodSchema: e, path: r.path, message: i })
      : t.unrepresentable;
  if (a === `any`) return !1;
  if (a === void 0 || a === `throw`) throw Error(i);
  return Object.assign(n, a), !0;
}
function Y(e, t, n = { path: [], schemaPath: [] }) {
  var r;
  let i = e._zod.def,
    a = t.seen.get(e);
  if (a)
    return a.count++, n.schemaPath.includes(e) && (a.cycle = n.path), a.schema;
  let o = { schema: {}, count: 1, cycle: void 0, path: n.path };
  t.seen.set(e, o),
    (t.sharedDefsExtractedFor = void 0),
    (t.sharedEmitDoneFor = void 0);
  let s = e._zod.toJSONSchema?.();
  if (s) o.schema = s;
  else {
    let r = { ...n, schemaPath: [...n.schemaPath, e], path: n.path };
    if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, o.schema, r);
    else {
      let n = o.schema,
        a = t.processors[i.type];
      if (!a)
        throw Error(
          `[toJSONSchema]: Non-representable type encountered: ${i.type}`
        );
      a(e, t, n, r);
    }
    let a = e._zod.parent;
    a && ((o.ref ||= a), Y(a, t, r), (t.seen.get(a).isParent = !0));
  }
  let c = t.metadataRegistry.get(e);
  return (
    c && ms(o.schema, c),
    t.io === `input` &&
      X(e) &&
      (delete o.schema.examples, delete o.schema.default),
    t.io === `input` &&
      `_prefault` in o.schema &&
      ((r = o.schema).default ?? (r.default = o.schema._prefault)),
    delete o.schema._prefault,
    t.seen.get(e).schema
  );
}
function _s(e) {
  return e.replace(/~/g, `~0`).replace(/\//g, `~1`);
}
function vs(e, t) {
  let n = e.seen.get(t);
  if (!n) throw Error(`Unprocessed schema. This is a bug in Zod.`);
  if (e.external && e.sharedDefsExtractedFor === e.external) return;
  let r = new Map();
  for (let t of e.seen.entries()) {
    let n = e.metadataRegistry.get(t[0])?.id;
    if (n) {
      let e = r.get(n);
      if (e && e !== t[0])
        throw Error(
          `Duplicate schema id "${n}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`
        );
      r.set(n, t[0]);
    }
  }
  let i = (t) => {
      let r = e.target === `draft-2020-12` ? `$defs` : `definitions`;
      if (e.external) {
        let n = e.external.registry.get(t[0])?.id,
          i = e.external.uri ?? ((e) => e);
        if (n) return { ref: i(n) };
        let a = t[1].defId ?? t[1].schema.id ?? `schema${e.counter++}`;
        return (
          (t[1].defId = a), { defId: a, ref: `${i(`__shared`)}#/${r}/${_s(a)}` }
        );
      }
      let i = `#/${r}/`;
      if (t[1] === n && !t[1].schema.id) return { ref: `#` };
      let a = t[1].schema.id ?? `__schema${e.counter++}`;
      return { defId: a, ref: i + _s(a) };
    },
    a = (e) => {
      if (e[1].schema.$ref) return;
      let t = e[1],
        { ref: n, defId: r } = i(e);
      (t.def = { ...t.schema }), r && (t.defId = r);
      let a = t.schema;
      for (let e in a) delete a[e];
      a.$ref = n;
    };
  if (e.cycles === `throw`)
    for (let t of e.seen.entries()) {
      let e = t[1];
      if (e.cycle)
        throw Error(`Cycle detected: #/${e.cycle?.join(`/`)}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
    }
  for (let n of e.seen.entries()) {
    let r = n[1];
    if (t === n[0]) a(n);
    else {
      if (e.external) {
        let r = e.external.registry.get(n[0])?.id;
        if (t !== n[0] && r) {
          a(n);
          continue;
        }
      }
      (e.metadataRegistry.get(n[0])?.id ||
        r.cycle ||
        (r.count > 1 && e.reused === `ref`)) &&
        a(n);
    }
  }
  e.external && (e.sharedDefsExtractedFor = e.external);
}
function ys(e) {
  let t = e.anyOf;
  if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
  let n = [];
  for (let e of t) {
    if (!e || typeof e != `object`) return;
    ys(e);
    let t = Object.keys(e);
    if (t.length !== 1 || t[0] !== `type`) return;
    let r = e.type;
    for (let e of Array.isArray(r) ? r : [r]) {
      if (typeof e != `string`) return;
      n.includes(e) || n.push(e);
    }
  }
  delete e.anyOf, (e.type = n.length === 1 ? n[0] : n);
}
var bs = new Set([`type`, `properties`, `required`, `additionalProperties`]),
  xs = [`oneOf`, `anyOf`];
function Ss(e) {
  let t = e.additionalProperties;
  return t === void 0 || t === !1 || typeof t != `object` || !t
    ? null
    : Object.keys(t).length
      ? t
      : null;
}
function Cs(e) {
  let t = [];
  for (let n of e) {
    if (typeof n != `object` || n.type !== `object`) return null;
    for (let e in n) if (!bs.has(e)) return null;
    t.push(n);
  }
  let n = {},
    r = new Set();
  for (let e of t) {
    for (let r in e.properties) {
      if (Object.prototype.hasOwnProperty.call(n, r)) continue;
      let e = [];
      for (let n of t) {
        let t = n.properties?.[r] ?? Ss(n);
        t != null &&
          (e.some((e) => JSON.stringify(e) === JSON.stringify(t)) || e.push(t));
      }
      Yt(n, r, e.length === 1 ? e[0] : Cs(e) ?? { allOf: e });
    }
    for (let t of e.required ?? []) r.add(t);
  }
  let i = { type: `object`, properties: n };
  if (
    (r.size && (i.required = [...r]),
    t.every((e) => e.additionalProperties === !1))
  )
    i.additionalProperties = !1;
  else {
    let e = [];
    for (let n of t) {
      let t = Ss(n);
      t && !e.some((e) => JSON.stringify(e) === JSON.stringify(t)) && e.push(t);
    }
    e.length === 1
      ? (i.additionalProperties = e[0])
      : e.length > 1 && (i.additionalProperties = { allOf: e });
  }
  return i;
}
function ws(e) {
  let t = e.allOf;
  if (!Array.isArray(t) || t.length < 2) return;
  for (let t of bs) if (t in e) return;
  let n = t.filter((e) => xs.some((t) => Array.isArray(e[t]))),
    r = null;
  if (!n.length) r = Cs(t);
  else {
    let e = n[0],
      i = xs.find((t) => Array.isArray(e[t]));
    if (Object.keys(e).length !== 1) return;
    let a = t.filter((t) => t !== e),
      o = e[i].map((e) => Cs([...a, e]));
    if (o.some((e) => !e)) return;
    r = { [i]: o };
  }
  r && (delete e.allOf, ms(e, r));
}
function Ts(e, t) {
  let n = e.seen.get(t);
  if (!n) throw Error(`Unprocessed schema. This is a bug in Zod.`);
  let r = (t) => {
    let n = e.seen.get(t);
    if (n.ref === null) return;
    let i = n.def ?? n.schema,
      a = { ...i },
      o = n.ref;
    if (((n.ref = null), o)) {
      r(o);
      let n = e.seen.get(o),
        s = n.schema;
      if (
        (s.$ref &&
        (e.target === `draft-07` ||
          e.target === `draft-04` ||
          e.target === `openapi-3.0`)
          ? ((i.allOf = i.allOf ?? []), i.allOf.push(s))
          : ms(i, s),
        ms(i, a),
        t._zod.parent === o)
      )
        for (let e in i)
          e !== `$ref` && e !== `allOf` && (e in a || delete i[e]);
      if (s.$ref && n.def)
        for (let e in i)
          e !== `$ref` &&
            e !== `allOf` &&
            e in n.def &&
            JSON.stringify(i[e]) === JSON.stringify(n.def[e]) &&
            delete i[e];
    }
    let s = t._zod.parent;
    if (s && s !== o) {
      r(s);
      let t = e.seen.get(s);
      if (t?.schema.$ref && ((i.$ref = t.schema.$ref), t.def))
        for (let e in i)
          e !== `$ref` &&
            e !== `allOf` &&
            e in t.def &&
            JSON.stringify(i[e]) === JSON.stringify(t.def[e]) &&
            delete i[e];
    }
    e.override({ zodSchema: t, jsonSchema: i, path: n.path ?? [] });
  };
  if (!e.external || e.sharedEmitDoneFor !== e.external) {
    for (let t of [...e.seen.entries()].reverse()) r(t[0]);
    if (e.target !== `openapi-3.0`)
      for (let t of e.seen.entries()) ys(t[1].def ?? t[1].schema);
    for (let t of e.deferred) t();
    if (e.intersections.length) {
      let t = new Map();
      for (let n of e.seen.values())
        for (let e of [n.schema, n.def]) {
          let n = e?.allOf;
          if (!Array.isArray(n)) continue;
          let r = t.get(n);
          r ? r.push(e) : t.set(n, [e]);
        }
      for (let n of e.intersections) for (let e of t.get(n) ?? []) ws(e);
    }
  }
  let i = {};
  if (
    (e.target === `draft-2020-12`
      ? (i.$schema = `https://json-schema.org/draft/2020-12/schema`)
      : e.target === `draft-07`
        ? (i.$schema = `http://json-schema.org/draft-07/schema#`)
        : e.target === `draft-04`
          ? (i.$schema = `http://json-schema.org/draft-04/schema#`)
          : e.target,
    e.external?.uri)
  ) {
    let n = e.external.registry.get(t)?.id;
    if (!n) throw Error('Schema is missing an `id` property');
    i.$id = e.external.uri(n);
  }
  ms(i, n.defId ? n.schema : n.def ?? n.schema);
  let a = e.metadataRegistry.get(t)?.id;
  a !== void 0 && i.id === a && delete i.id;
  let o = e.external?.defs ?? {};
  if (!e.external || e.sharedEmitDoneFor !== e.external)
    for (let t of e.seen.entries()) {
      let e = t[1];
      e.def &&
        e.defId &&
        (e.def.id === e.defId && delete e.def.id, Yt(o, e.defId, e.def));
    }
  e.external && (e.sharedEmitDoneFor = e.external),
    e.external ||
      (Object.keys(o).length > 0 &&
        (e.target === `draft-2020-12` ? (i.$defs = o) : (i.definitions = o)));
  try {
    let n = JSON.parse(JSON.stringify(i));
    return (
      Object.defineProperty(n, '~standard', {
        value: {
          ...t[`~standard`],
          jsonSchema: {
            input: Ds(t, `input`, e.processors),
            output: Ds(t, `output`, e.processors)
          }
        },
        enumerable: !1,
        writable: !1
      }),
      n
    );
  } catch {
    throw Error(`Error converting schema to JSON.`);
  }
}
function X(e, t) {
  let n = t ?? { seen: new Set() };
  if (n.seen.has(e)) return !1;
  n.seen.add(e);
  let r = e._zod.def;
  if (r.type === `transform`) return !0;
  if (r.type === `array`) return X(r.element, n);
  if (r.type === `set`) return X(r.valueType, n);
  if (r.type === `lazy`) return X(r.getter(), n);
  if (
    r.type === `promise` ||
    r.type === `optional` ||
    r.type === `nonoptional` ||
    r.type === `nullable` ||
    r.type === `readonly` ||
    r.type === 'default' ||
    r.type === `prefault` ||
    r.type === `catch`
  )
    return X(r.innerType, n);
  if (r.type === `intersection`) return X(r.left, n) || X(r.right, n);
  if (r.type === `record` || r.type === `map`)
    return X(r.keyType, n) || X(r.valueType, n);
  if (r.type === `pipe`)
    return e._zod.traits.has(`$ZodCodec`) ? !0 : X(r.in, n) || X(r.out, n);
  if (r.type === `object`) {
    for (let e in r.shape) if (X(r.shape[e], n)) return !0;
    return !1;
  }
  if (r.type === `union`) {
    for (let e of r.options) if (X(e, n)) return !0;
    return !1;
  }
  if (r.type === `tuple`) {
    for (let e of r.items) if (X(e, n)) return !0;
    return !!(r.rest && X(r.rest, n));
  }
  return !1;
}
var Es =
    (e, t = {}) =>
    (n) => {
      let r = hs({ ...n, processors: t });
      return Y(e, r), vs(r, e), Ts(r, e);
    },
  Ds =
    (e, t, n = {}) =>
    (r) => {
      let { libraryOptions: i, target: a } = r ?? {},
        o = hs({ ...(i ?? {}), target: a, io: t, processors: n });
      return Y(e, o), vs(o, e), Ts(o, e);
    },
  Os = (e, t, n) => {
    (e[t] === void 0 || n > e[t]) && (e[t] = n);
  },
  ks = (e, t, n) => {
    (e[t] === void 0 || n < e[t]) && (e[t] = n);
  },
  As = (e, t) => {
    Os(e, `minimum`, t), ks(e, `maximum`, t);
  },
  js = (e, t) => {
    (e.multipleOf ??= []), e.multipleOf.includes(t) || e.multipleOf.push(t);
  },
  Ms = (e, t) => {
    (e.patterns ??= new Set()), e.patterns.add(t);
  },
  Ns = (e, t) => {
    e.mime = e.mime ? e.mime.filter((e) => t.includes(e)) : [...t];
  },
  Ps = (e, t) => {
    (e.format = t), t.includes(`int`) && (e.isInt = !0);
  },
  Fs = (e, t) => Os(e, `minimum`, t.minimum),
  Is = (e, t) => ks(e, `maximum`, t.maximum),
  Ls = (e) => (t, n) => {
    Ps(t, n.format);
    let [r, i] = e[n.format];
    Os(t, `minimum`, r), ks(t, `maximum`, i);
  },
  Rs = {
    greater_than: (e, t) =>
      Os(e, t.inclusive ? `minimum` : `exclusiveMinimum`, t.value),
    less_than: (e, t) =>
      ks(e, t.inclusive ? `maximum` : `exclusiveMaximum`, t.value),
    multiple_of: (e, t) => js(e, t.value),
    number_format: Ls(hn),
    bigint_format: Ls(gn),
    min_length: Fs,
    max_length: Is,
    length_equals: (e, t) => As(e, t.length),
    min_size: Fs,
    max_size: Is,
    size_equals: (e, t) => As(e, t.size),
    string_format: (e, t) => {
      Ps(e, t.format),
        t.pattern && Ms(e, t.pattern),
        (t.format === `base64` || t.format === `base64url`) &&
          (e.contentEncoding = t.format),
        (t.local || t.precision === -1) && (e.laxFormat = !0);
    },
    mime_type: (e, t) => Ns(e, t.mime)
  };
function zs(e) {
  let t = {},
    n = e._zod.def,
    r = e._zod.traits.has(`$ZodCheck`)
      ? [e, ...(n.checks ?? [])]
      : n.checks ?? [];
  for (let e of r) Rs[e._zod.def.check]?.(t, e._zod.def);
  let i = e._zod.bag;
  i.minimum !== void 0 && Os(t, `minimum`, i.minimum),
    i.exclusiveMinimum !== void 0 &&
      Os(t, `exclusiveMinimum`, i.exclusiveMinimum),
    i.maximum !== void 0 && ks(t, `maximum`, i.maximum),
    i.exclusiveMaximum !== void 0 &&
      ks(t, `exclusiveMaximum`, i.exclusiveMaximum),
    i.multipleOf !== void 0 && js(t, i.multipleOf),
    i.format !== void 0 &&
      ((t.format ??= i.format), i.format.includes(`int`) && (t.isInt = !0)),
    i.mime && Ns(t, i.mime);
  for (let e of i.patterns ?? []) Ms(t, e);
  return t;
}
var Bs = {
    guid: `uuid`,
    url: `uri`,
    datetime: `date-time`,
    json_string: `json-string`,
    regex: ``
  },
  Vs = new Map([
    [ra, Jr],
    [aa, Yr]
  ]),
  Hs = (e) => Vs.get(e) ?? e,
  Us = (e, t, n, r) => {
    let i = n;
    i.type = `string`;
    let {
      minimum: a,
      maximum: o,
      format: s,
      patterns: c,
      contentEncoding: l,
      laxFormat: u
    } = zs(e);
    if (
      (typeof a == `number` && (i.minLength = a),
      typeof o == `number` && (i.maxLength = o),
      s &&
        ((i.format = Bs[s] ?? s),
        i.format === `` && delete i.format,
        (s === `time` || u) && delete i.format),
      l && (i.contentEncoding = l),
      c && c.size > 0)
    ) {
      let e = [...c].map(Hs);
      e.length === 1
        ? (i.pattern = e[0].source)
        : e.length > 1 &&
          (i.allOf = [
            ...e.map((e) => ({
              ...(t.target === `draft-07` ||
              t.target === `draft-04` ||
              t.target === `openapi-3.0`
                ? { type: `string` }
                : {}),
              pattern: e.source
            }))
          ]);
    }
  },
  Ws = (e, t, n, r) => {
    n.type = `boolean`;
  },
  Gs = (e, t, n, r) => {
    n.not = {};
  },
  Ks = (e, t, n, r) => {
    let i = e._zod.def,
      a = Ht(i.entries);
    a.length === 0
      ? (n.not = {})
      : (a.every((e) => typeof e == `number`) && (n.type = `number`),
        a.every((e) => typeof e == `string`) && (n.type = `string`),
        (n.enum = a));
  },
  qs = (e, t, n, r) => {
    gs(e, t, n, r, `Custom types cannot be represented in JSON Schema`);
  },
  Js = (e, t, n, r) => {
    gs(e, t, n, r, `Transforms cannot be represented in JSON Schema`);
  },
  Ys = (e, t, n, r) => {
    let i = n,
      a = e._zod.def,
      { minimum: o, maximum: s } = zs(e);
    typeof o == `number` && (i.minItems = o),
      typeof s == `number` && (i.maxItems = s),
      (i.type = `array`),
      (i.items = Y(a.element, t, { ...r, path: [...r.path, `items`] }));
  };
function Xs(e) {
  let t = e._zod.def;
  return t.type === `pipe` && t.in._zod.traits.has(`$ZodTransform`)
    ? Xs(t.out)
    : t.type === `catch`
      ? Xs(t.innerType)
      : e._zod.optin;
}
var Zs = (e, t, n, r) => {
    let i = n,
      a = e._zod.def,
      o = a.shape;
    if (
      Object.getOwnPropertySymbols(o).length &&
      gs(e, t, i, r, `Symbol keys cannot be represented in JSON Schema`)
    )
      return;
    (i.type = `object`), (i.properties = {});
    for (let e in o)
      Yt(
        i.properties,
        e,
        Y(o[e], t, { ...r, path: [...r.path, `properties`, e] })
      );
    let s = [];
    for (let e of Object.keys(o)) {
      let n = a.shape[e];
      (t.io === `input` ? Xs(n) === void 0 : n._zod.optout === void 0) &&
        s.push(e);
    }
    s.length > 0 && (i.required = s),
      a.catchall?._zod.def.type === `never`
        ? (i.additionalProperties = !1)
        : a.catchall
          ? a.catchall &&
            (i.additionalProperties = Y(a.catchall, t, {
              ...r,
              path: [...r.path, `additionalProperties`]
            }))
          : t.io === `output` && (i.additionalProperties = !1);
  },
  Qs = (e, t, n, r) => {
    let i = e._zod.def,
      a = i.inclusive === !1,
      o = i.options.map((e, n) =>
        Y(e, t, { ...r, path: [...r.path, a ? `oneOf` : `anyOf`, n] })
      );
    a ? (n.oneOf = o) : (n.anyOf = o);
  },
  $s = (e, t, n, r) => {
    let i = e._zod.def,
      a = Y(i.left, t, { ...r, path: [...r.path, `allOf`, 0] }),
      o = Y(i.right, t, { ...r, path: [...r.path, `allOf`, 1] }),
      s = (e) => `allOf` in e && Object.keys(e).length === 1,
      c = [...(s(a) ? a.allOf : [a]), ...(s(o) ? o.allOf : [o])];
    (n.allOf = c), t.intersections.push(c);
  },
  ec = (e, t, n, r) => {
    let i = e._zod.def,
      a = Y(i.innerType, t, r),
      o = t.seen.get(e);
    t.target === `openapi-3.0`
      ? ((o.ref = i.innerType), (n.nullable = !0))
      : (n.anyOf = [a, { type: `null` }]);
  },
  tc = (e, t, n, r) => {
    let i = e._zod.def;
    Y(i.innerType, t, r);
    let a = t.seen.get(e);
    a.ref = i.innerType;
  },
  nc = Symbol();
function rc(e, t, n, r, i) {
  let a = !1,
    o = JSON.stringify(e, (e, t) =>
      typeof t == `bigint` ? ((a = !0), null) : t
    );
  return a
    ? (gs(t, n, r, i, `BigInt defaults cannot be represented in JSON Schema`),
      nc)
    : JSON.parse(o);
}
var ic = (e, t, n, r) => {
    let i = e._zod.def;
    Y(i.innerType, t, r);
    let a = t.seen.get(e);
    a.ref = i.innerType;
    let o = rc(i.defaultValue, e, t, n, r);
    o !== nc && (n.default = o);
  },
  ac = (e, t, n, r) => {
    let i = e._zod.def;
    Y(i.innerType, t, r);
    let a = t.seen.get(e);
    if (((a.ref = i.innerType), t.io !== `input`)) return;
    let o = rc(i.defaultValue, e, t, n, r);
    o !== nc && (n._prefault = o);
  },
  oc = (e, t, n, r) => {
    let i = e._zod.def;
    Y(i.innerType, t, r);
    let a = t.seen.get(e);
    a.ref = i.innerType;
    let o;
    try {
      o = i.catchValue(void 0);
    } catch {
      gs(e, t, n, r, `Dynamic catch values are not supported in JSON Schema`);
      return;
    }
    n.default = o;
  },
  sc = (e, t, n, r) => {
    let i = e._zod.def,
      a = i.in._zod.traits.has(`$ZodTransform`),
      o = t.io === `input` ? (a ? i.out : i.in) : i.out;
    Y(o, t, r);
    let s = t.seen.get(e);
    s.ref = o;
  },
  cc = (e, t, n, r) => {
    let i = e._zod.def;
    Y(i.innerType, t, r);
    let a = t.seen.get(e);
    (a.ref = i.innerType), (n.readOnly = !0);
  },
  lc = (e, t, n, r) => {
    let i = e._zod.def;
    Y(i.innerType, t, r);
    let a = t.seen.get(e);
    a.ref = i.innerType;
  },
  uc = new WeakSet([Object.prototype, Error.prototype]);
function dc(e, t, n) {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    get() {
      let e = n(this);
      return (
        Object.defineProperty(this, t, {
          value: e,
          configurable: !0,
          writable: !0
        }),
        e
      );
    },
    set(e) {
      Object.defineProperty(this, t, {
        value: e,
        configurable: !0,
        writable: !0
      });
    }
  });
}
var Z = G(
    `ZodError`,
    (e, t) => {
      cr.init(e, t), (e.name = `ZodError`);
      let n = Object.getPrototypeOf(e);
      uc.has(n) ||
        (uc.add(n),
        dc(n, `format`, (e) => (t) => dr(e, t)),
        dc(n, `flatten`, (e) => (t) => ur(e, t)),
        dc(n, `addIssue`, (e) => (t) => {
          e.issues.push(t), (e.message = JSON.stringify(e.issues, Wt, 2));
        }),
        dc(n, `addIssues`, (e) => (t) => {
          e.issues.push(...t), (e.message = JSON.stringify(e.issues, Wt, 2));
        }),
        Object.defineProperty(n, 'isEmpty', {
          configurable: !0,
          enumerable: !1,
          get() {
            return this.issues.length === 0;
          }
        }));
    },
    void 0,
    { Parent: Error }
  ),
  fc = pr(Z),
  pc = mr(Z),
  mc = hr(Z),
  hc = _r(Z),
  gc = Cr(Z),
  _c = wr(Z),
  vc = Tr(Z),
  yc = Er(Z),
  bc = Dr(Z),
  xc = Or(Z),
  Sc = kr(Z),
  Cc = Ar(Z);
function wc() {
  K.localeError || nr(po());
}
function Tc() {
  K.memoizer || nr({ memoizer: lo() });
}
var Q = G(
    `ZodType`,
    (e, t) => (wc(), q.init(e, t), (e.def = t), (e.type = t.type), e),
    {
      check(...e) {
        let t = this.def;
        return this.clone(
          H(t, {
            checks: [
              ...(t.checks ?? []),
              ...e.map((e) =>
                typeof e == `function`
                  ? {
                      _zod: { check: e, def: { check: `custom` }, onattach: [] }
                    }
                  : e
              )
            ]
          }),
          { parent: !0 }
        );
      },
      with(...e) {
        return this.check(...e);
      },
      clone(e, t) {
        return fn(this, e, t);
      },
      brand() {
        return this;
      },
      register(e, t) {
        return e.add(this, t), this;
      },
      refine(e, t) {
        return this.check(Il(e, t));
      },
      superRefine(e, t) {
        return this.check(Ll(e, t));
      },
      overwrite(e) {
        return this.check(is(e));
      },
      optional() {
        return vl(this);
      },
      exactOptional() {
        return bl(this);
      },
      nullable() {
        return Sl(this);
      },
      nullish() {
        return vl(Sl(this));
      },
      nonoptional(e) {
        return Ol(this, e);
      },
      array() {
        return ol(this);
      },
      or(e) {
        return ul([this, e]);
      },
      and(e) {
        return fl(this, e);
      },
      transform(e) {
        return Ml(this, gl(e));
      },
      default(e) {
        return wl(this, e);
      },
      prefault(e) {
        return El(this, e);
      },
      catch(e) {
        return Al(this, e);
      },
      pipe(e) {
        return Ml(this, e);
      },
      readonly() {
        return Pl(this);
      },
      describe(e) {
        let t = this.clone();
        return _o.add(t, { description: e }), t;
      },
      meta(...e) {
        if (e.length === 0) return _o.get(this);
        let t = this.clone();
        return _o.add(t, e[0]), t;
      },
      isOptional() {
        return this.safeParse(void 0).success;
      },
      isNullable() {
        return this.safeParse(null).success;
      },
      apply(e, ...t) {
        return t.length === 0 ? e(this) : e(this, ...t);
      },
      get '~standard'() {
        return Bn(this, `~standard`, {
          ...Ti(this),
          jsonSchema: { input: Ds(this, `input`), output: Ds(this, `output`) }
        });
      },
      set '~standard'(e) {
        zn(this, `~standard`, e);
      },
      parse: function e(t, n) {
        return fc(this, t, n, { callee: e });
      },
      parseAsync: async function e(t, n) {
        return await pc(this, t, n, { callee: e });
      },
      safeParse(e, t) {
        return mc(this, e, t);
      },
      async safeParseAsync(e, t) {
        return hc(this, e, t);
      },
      get spa() {
        return this?.safeParseAsync;
      },
      set spa(e) {
        zn(this, `spa`, e);
      },
      validate(e, t) {
        return br(this, e, t);
      },
      validateAsync(e, t) {
        return Sr(this, e, t);
      },
      encode: function e(t, n) {
        return gc(this, t, n, { callee: e });
      },
      decode: function e(t, n) {
        return _c(this, t, n, { callee: e });
      },
      encodeAsync: async function e(t, n) {
        return await vc(this, t, n, { callee: e });
      },
      decodeAsync: async function e(t, n) {
        return await yc(this, t, n, { callee: e });
      },
      safeEncode(e, t) {
        return bc(this, e, t);
      },
      safeDecode(e, t) {
        return xc(this, e, t);
      },
      async safeEncodeAsync(e, t) {
        return Sc(this, e, t);
      },
      async safeDecodeAsync(e, t) {
        return Cc(this, e, t);
      },
      toJSONSchema(e) {
        return Es(this, {})(e);
      },
      get description() {
        return _o.get(this)?.description;
      },
      get _def() {
        return this._zod.def;
      }
    }
  ),
  Ec = G(
    `_ZodString`,
    (e, t) => {
      Ei.init(e, t),
        Q.init(e, t),
        (e._zod.processJSONSchema = (t, n, r) => Us(e, t, n, r));
    },
    Vn(
      {
        format: (e) => zs(e).format ?? null,
        minLength: (e) => zs(e).minimum ?? null,
        maxLength: (e) => zs(e).maximum ?? null
      },
      {
        regex(...e) {
          return this.check(Qo(...e));
        },
        includes(...e) {
          return this.check(ts(...e));
        },
        startsWith(...e) {
          return this.check(ns(...e));
        },
        endsWith(...e) {
          return this.check(rs(...e));
        },
        min(...e) {
          return this.check(Xo(...e));
        },
        max(...e) {
          return this.check(Yo(...e));
        },
        length(...e) {
          return this.check(Zo(...e));
        },
        nonempty(...e) {
          return this.check(Xo(1, ...e));
        },
        lowercase(e) {
          return this.check($o(e));
        },
        uppercase(e) {
          return this.check(es(e));
        },
        trim() {
          return this.check(os());
        },
        normalize(...e) {
          return this.check(as(...e));
        },
        toLowerCase() {
          return this.check(ss());
        },
        toUpperCase() {
          return this.check(cs());
        },
        slugify() {
          return this.check(ls());
        }
      }
    )
  ),
  Dc = G(
    `ZodString`,
    (e, t) => {
      Ei.init(e, t), Ec.init(e, t);
    },
    {
      email(e) {
        return this.check(bo(Nc, e));
      },
      url(e) {
        return this.check(Eo(Ic, e));
      },
      jwt(e) {
        return this.check(Vo(Qc, e));
      },
      emoji(e) {
        return this.check(Do(Rc, e));
      },
      guid(e) {
        return this.check(xo(Pc, e));
      },
      uuid(e) {
        return this.check(So(Fc, e));
      },
      uuidv4(e) {
        return this.check(Co(Fc, e));
      },
      uuidv6(e) {
        return this.check(wo(Fc, e));
      },
      uuidv7(e) {
        return this.check(To(Fc, e));
      },
      nanoid(e) {
        return this.check(Oo(zc, e));
      },
      cuid(e) {
        return this.check(ko(Bc, e));
      },
      cuid2(e) {
        return this.check(Ao(Vc, e));
      },
      ulid(e) {
        return this.check(jo(Hc, e));
      },
      base64(e) {
        return this.check(Ro(Yc, e));
      },
      base64url(e) {
        return this.check(zo(Xc, e));
      },
      xid(e) {
        return this.check(Mo(Uc, e));
      },
      ksuid(e) {
        return this.check(No(Wc, e));
      },
      ipv4(e) {
        return this.check(Po(Gc, e));
      },
      ipv6(e) {
        return this.check(Fo(Kc, e));
      },
      cidrv4(e) {
        return this.check(Io(qc, e));
      },
      cidrv6(e) {
        return this.check(Lo(Jc, e));
      },
      e164(e) {
        return this.check(Bo(Zc, e));
      },
      datetime(e) {
        return this.check(Ho(kc, e));
      },
      date(e) {
        return this.check(Uo(Ac, e));
      },
      time(e) {
        return this.check(Wo(jc, e));
      },
      duration(e) {
        return this.check(Go(Mc, e));
      }
    }
  );
function Oc(e) {
  return yo(Dc, e);
}
var $ = G(`ZodStringFormat`, (e, t) => {
    J.init(e, t), Ec.init(e, t);
  }),
  kc = G(`ZodISODateTime`, (e, t) => {
    Gi.init(e, t), $.init(e, t);
  }),
  Ac = G(`ZodISODate`, (e, t) => {
    Ki.init(e, t), $.init(e, t);
  }),
  jc = G(`ZodISOTime`, (e, t) => {
    qi.init(e, t), $.init(e, t);
  }),
  Mc = G(`ZodISODuration`, (e, t) => {
    Ji.init(e, t), $.init(e, t);
  }),
  Nc = G(`ZodEmail`, (e, t) => {
    ki.init(e, t), $.init(e, t);
  }),
  Pc = G(`ZodGUID`, (e, t) => {
    Di.init(e, t), $.init(e, t);
  }),
  Fc = G(`ZodUUID`, (e, t) => {
    Oi.init(e, t), $.init(e, t);
  }),
  Ic = G(`ZodURL`, (e, t) => {
    Li.init(e, t), $.init(e, t);
  });
function Lc(e) {
  return Eo(Ic, e);
}
var Rc = G(`ZodEmoji`, (e, t) => {
    Ri.init(e, t), $.init(e, t);
  }),
  zc = G(`ZodNanoID`, (e, t) => {
    zi.init(e, t), $.init(e, t);
  }),
  Bc = G(`ZodCUID`, (e, t) => {
    Bi.init(e, t), $.init(e, t);
  }),
  Vc = G(`ZodCUID2`, (e, t) => {
    Vi.init(e, t), $.init(e, t);
  }),
  Hc = G(`ZodULID`, (e, t) => {
    Hi.init(e, t), $.init(e, t);
  }),
  Uc = G(`ZodXID`, (e, t) => {
    Ui.init(e, t), $.init(e, t);
  }),
  Wc = G(`ZodKSUID`, (e, t) => {
    Wi.init(e, t), $.init(e, t);
  }),
  Gc = G(`ZodIPv4`, (e, t) => {
    Yi.init(e, t), $.init(e, t);
  }),
  Kc = G(`ZodIPv6`, (e, t) => {
    Qi.init(e, t), $.init(e, t);
  }),
  qc = G(`ZodCIDRv4`, (e, t) => {
    $i.init(e, t), $.init(e, t);
  }),
  Jc = G(`ZodCIDRv6`, (e, t) => {
    ta.init(e, t), $.init(e, t);
  }),
  Yc = G(`ZodBase64`, (e, t) => {
    ia.init(e, t), $.init(e, t);
  }),
  Xc = G(`ZodBase64URL`, (e, t) => {
    sa.init(e, t), $.init(e, t);
  }),
  Zc = G(`ZodE164`, (e, t) => {
    ca.init(e, t), $.init(e, t);
  }),
  Qc = G(`ZodJWT`, (e, t) => {
    ua.init(e, t), $.init(e, t);
  }),
  $c = G(`ZodBoolean`, (e, t) => {
    da.init(e, t),
      Q.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) => Ws(e, t, n, r));
  });
function el(e) {
  return Ko($c, e);
}
var tl = G(`ZodUnknown`, (e, t) => {
  fa.init(e, t), Q.init(e, t), (e._zod.processJSONSchema = (e, t, n) => void 0);
});
function nl() {
  return qo(tl);
}
var rl = G(`ZodNever`, (e, t) => {
  pa.init(e, t),
    Q.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Gs(e, t, n, r));
});
function il(e) {
  return Jo(rl, e);
}
var al = G(
  `ZodArray`,
  (e, t) => {
    Tc(),
      _a.init(e, t),
      Q.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) => Ys(e, t, n, r)),
      (e.element = t.element);
  },
  {
    min(e, t) {
      return this.check(Xo(e, t));
    },
    nonempty(e) {
      return this.check(Xo(1, e));
    },
    max(e, t) {
      return this.check(Yo(e, t));
    },
    length(e, t) {
      return this.check(Zo(e, t));
    },
    unwrap() {
      return this.element;
    }
  }
);
function ol(e, t) {
  return us(al, e, t);
}
var sl = G(
  `ZodObject`,
  (e, t) => {
    Tc(),
      Ca.init(e, t),
      Q.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) => Zs(e, t, n, r)),
      qn(e, `shape`, (e) => e._zod.def.shape, !1);
  },
  {
    keyof() {
      return ml(Object.keys(this._zod.def.shape));
    },
    catchall(e) {
      return this.clone(H(this._zod.def, { catchall: e }));
    },
    passthrough() {
      return this.clone(H(this._zod.def, { catchall: nl() }));
    },
    loose() {
      return this.clone(H(this._zod.def, { catchall: nl() }));
    },
    strict() {
      return this.clone(H(this._zod.def, { catchall: il() }));
    },
    strip() {
      return this.clone(H(this._zod.def, { catchall: void 0 }));
    },
    extend(e) {
      return bn(this, e);
    },
    safeExtend(e) {
      return Sn(this, e);
    },
    merge(e) {
      return Cn(this, e);
    },
    pick(e) {
      return _n(this, e);
    },
    omit(e) {
      return yn(this, e);
    },
    partial(...e) {
      return wn(_l, this, e[0]);
    },
    exactPartial(...e) {
      return wn(yl, this, e[0], `exactPartial`);
    },
    required(...e) {
      return Tn(Dl, this, e[0]);
    }
  }
);
function cl(e, t) {
  return new sl({ type: `object`, shape: e ?? {}, ...U(t) });
}
var ll = G(`ZodUnion`, (e, t) => {
  Ta.init(e, t),
    Q.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Qs(e, t, n, r)),
    (e.options = t.options);
});
function ul(e, t) {
  return new ll({ type: `union`, options: e, ...U(t) });
}
var dl = G(`ZodIntersection`, (e, t) => {
  Ea.init(e, t),
    Q.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => $s(e, t, n, r));
});
function fl(e, t) {
  return new dl({ type: `intersection`, left: e, right: t });
}
var pl = G(`ZodEnum`, (e, t) => {
  ka.init(e, t),
    Q.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Ks(e, t, n, r)),
    (e.enum = t.entries),
    (e.options = [...e._zod.values]);
  let n = new Set(Object.keys(t.entries));
  (e.extract = (e, r) => {
    let i = {};
    for (let r of e)
      if (n.has(r)) i[r] = t.entries[r];
      else throw Error(`Key ${r} not found in enum`);
    return new pl({ ...t, checks: [], ...U(r), entries: i });
  }),
    (e.exclude = (e, r) => {
      let i = { ...t.entries };
      for (let t of e)
        if (n.has(t)) delete i[t];
        else throw Error(`Key ${t} not found in enum`);
      return new pl({ ...t, checks: [], ...U(r), entries: i });
    });
});
function ml(e, t) {
  return new pl({
    type: `enum`,
    entries: Array.isArray(e) ? Object.fromEntries(e.map((e) => [e, e])) : e,
    ...U(t)
  });
}
var hl = G(`ZodTransform`, (e, t) => {
  Tc(),
    Aa.init(e, t),
    Q.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Js(e, t, n, r)),
    (e._zod.parse = (n, r) => {
      if (r.direction === `backward`) throw new tr(e.constructor.name);
      n.addIssue = (r) => {
        if (typeof r == `string`) n.issues.push(Ln(r, n.value, t));
        else {
          let t = r;
          t.fatal && (t.continue = !1),
            (t.code ??= `custom`),
            `input` in t || (t.input = n.value),
            (t.inst ??= e),
            n.issues.push(Ln(t));
        }
      };
      let i = t.transform(n.value, n);
      return i instanceof Promise
        ? i.then((e) => ((n.value = e), n))
        : ((n.value = i), n);
    });
});
function gl(e) {
  return new hl({ type: `transform`, transform: e });
}
var _l = G(`ZodOptional`, (e, t) => {
  Ma.init(e, t),
    Q.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => lc(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType);
});
function vl(e) {
  return new _l({ type: `optional`, innerType: e });
}
var yl = G(`ZodExactOptional`, (e, t) => {
  Na.init(e, t),
    Q.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => lc(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType);
});
function bl(e) {
  return new yl({ type: `optional`, innerType: e });
}
var xl = G(`ZodNullable`, (e, t) => {
  Pa.init(e, t),
    Q.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => ec(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType);
});
function Sl(e) {
  return new xl({ type: `nullable`, innerType: e });
}
var Cl = G(`ZodDefault`, (e, t) => {
  Fa.init(e, t),
    Q.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => ic(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType),
    (e.removeDefault = e.unwrap);
});
function wl(e, t) {
  return new Cl({
    type: `default`,
    innerType: e,
    get defaultValue() {
      return typeof t == `function` ? t() : ln(t);
    }
  });
}
var Tl = G(`ZodPrefault`, (e, t) => {
  La.init(e, t),
    Q.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => ac(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType);
});
function El(e, t) {
  return new Tl({
    type: `prefault`,
    innerType: e,
    get defaultValue() {
      return typeof t == `function` ? t() : ln(t);
    }
  });
}
var Dl = G(`ZodNonOptional`, (e, t) => {
  Ra.init(e, t),
    Q.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => tc(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType);
});
function Ol(e, t) {
  return new Dl({ type: `nonoptional`, innerType: e, ...U(t) });
}
var kl = G(`ZodCatch`, (e, t) => {
  Va.init(e, t),
    Q.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => oc(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType),
    (e.removeCatch = e.unwrap);
});
function Al(e, t) {
  return new kl({
    type: `catch`,
    innerType: e,
    catchValue: typeof t == `function` ? t : Yn(t)
  });
}
var jl = G(`ZodPipe`, (e, t) => {
  Ha.init(e, t),
    Q.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => sc(e, t, n, r)),
    (e.in = t.in),
    (e.out = t.out);
});
function Ml(e, t) {
  return new jl({ type: `pipe`, in: e, out: t });
}
var Nl = G(`ZodReadonly`, (e, t) => {
  Wa.init(e, t),
    Q.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => cc(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType);
});
function Pl(e) {
  return new Nl({ type: `readonly`, innerType: e });
}
var Fl = G(`ZodCustom`, (e, t) => {
  Ka.init(e, t),
    Q.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => qs(e, t, n, r));
});
function Il(e, t = {}) {
  return ds(Fl, e, t);
}
function Ll(e, t) {
  return fs(e, t);
}
function Rl(e) {
  return Oc().trim().min(1, e);
}
function zl() {
  return Oc().optional();
}
function Bl(e) {
  return {
    __type: `VVTypedSchema`,
    async parse(t) {
      let n = await e.safeParseAsync(Vl(t) ? t : {});
      if (n.success) return { value: n.data, errors: [] };
      let r = {};
      for (let e of n.error.issues) {
        let t = e.path.map(String).join(`.`);
        r[t] || (r[t] = { path: t, errors: [] }), r[t].errors.push(e.message);
      }
      return { errors: Object.values(r) };
    },
    cast(e) {
      return { ...(Vl(e) ? e : {}) };
    }
  };
}
function Vl(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
export {
  el as a,
  Lc as c,
  St as d,
  ce as f,
  ml as i,
  Mt as l,
  Rl as n,
  cl as o,
  Bl as r,
  Oc as s,
  zl as t,
  Bt as u
};
