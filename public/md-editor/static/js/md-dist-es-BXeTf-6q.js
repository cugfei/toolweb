import {
  c as e,
  d as t,
  f as n,
  g as r,
  h as i,
  i as a,
  l as o,
  m as s,
  n as c,
  o as l,
  p as u,
  r as d,
  s as f,
  t as p,
  u as m
} from './md-SignatureV4MultiRegion-DgX23NmJ.js';
import {
  i as h,
  n as ee,
  r as g,
  t as te
} from './md-hex-encoding-fHm2krix.js';
import { t as ne } from './md-preload-helper-DclECHGd.js';
var re = { WHEN_SUPPORTED: `WHEN_SUPPORTED`, WHEN_REQUIRED: `WHEN_REQUIRED` },
  ie = re.WHEN_SUPPORTED,
  ae = { WHEN_SUPPORTED: `WHEN_SUPPORTED`, WHEN_REQUIRED: `WHEN_REQUIRED` },
  oe = re.WHEN_SUPPORTED,
  _;
(function (e) {
  (e.MD5 = `MD5`),
    (e.CRC32 = `CRC32`),
    (e.CRC32C = `CRC32C`),
    (e.CRC64NVME = `CRC64NVME`),
    (e.SHA1 = `SHA1`),
    (e.SHA256 = `SHA256`);
})((_ ||= {}));
var se;
(function (e) {
  (e.HEADER = `header`), (e.TRAILER = `trailer`);
})((se ||= {}));
var ce = _.CRC32;
function le(e, t, n) {
  return (e.$source ||= {}), (e.$source[t] = n), e;
}
function ue(e, t, n) {
  e.__aws_sdk_context
    ? e.__aws_sdk_context.features || (e.__aws_sdk_context.features = {})
    : (e.__aws_sdk_context = { features: {} }),
    (e.__aws_sdk_context.features[t] = n);
}
var de = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`,
  fe = Object.entries(de).reduce((e, [t, n]) => ((e[n] = Number(t)), e), {}),
  pe = de.split(``),
  me = (e) => {
    let t = (e.length / 4) * 3;
    e.slice(-2) === `==` ? (t -= 2) : e.slice(-1) === `=` && t--;
    let n = new ArrayBuffer(t),
      r = new DataView(n);
    for (let t = 0; t < e.length; t += 4) {
      let n = 0,
        i = 0;
      for (let r = t, a = t + 3; r <= a; r++)
        if (e[r] !== `=`) {
          if (!(e[r] in fe))
            throw TypeError(`Invalid character ${e[r]} in base64 string.`);
          (n |= fe[e[r]] << ((a - r) * 6)), (i += 6);
        } else n >>= 6;
      let a = (t / 4) * 3;
      n >>= i % 8;
      let o = Math.floor(i / 8);
      for (let e = 0; e < o; e++) {
        let t = (o - e - 1) * 8;
        r.setUint8(a + e, (n & (255 << t)) >> t);
      }
    }
    return new Uint8Array(n);
  };
function he(e) {
  let t;
  t = typeof e == `string` ? h(e) : e;
  let n = typeof t == `object` && typeof t.length == `number`,
    r =
      typeof t == `object` &&
      typeof t.byteOffset == `number` &&
      typeof t.byteLength == `number`;
  if (!n && !r)
    throw Error(
      `@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.`
    );
  let i = ``;
  for (let e = 0; e < t.length; e += 3) {
    let n = 0,
      r = 0;
    for (let i = e, a = Math.min(e + 3, t.length); i < a; i++)
      (n |= t[i] << ((a - i - 1) * 8)), (r += 8);
    let a = Math.ceil(r / 6);
    n <<= a * 6 - r;
    for (let e = 1; e <= a; e++) {
      let t = (a - e) * 6;
      i += pe[(n & (63 << t)) >> t];
    }
    i += `==`.slice(0, 4 - a);
  }
  return i;
}
function ge(e, t, n, r) {
  return class i extends Uint8Array {
    static fromString(e, n = `utf-8`) {
      if (typeof e == `string`)
        return n === `base64` ? i.mutate(r(e)) : i.mutate(t(e));
      throw Error(
        `Unsupported conversion from ${typeof e} to Uint8ArrayBlobAdapter.`
      );
    }
    static mutate(e) {
      return Object.setPrototypeOf(e, i.prototype), e;
    }
    transformToString(t = `utf-8`) {
      return t === `base64` ? n(this) : e(this);
    }
  };
}
var _e = (e) => {
    if (typeof e == `string`) return e;
    if (
      typeof e != `object` ||
      typeof e.byteOffset != `number` ||
      typeof e.byteLength != `number`
    )
      throw Error(
        `@smithy/util-utf8: toUtf8 encoder function only accepts string | Uint8Array.`
      );
    return new TextDecoder(`utf-8`).decode(e);
  },
  ve = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, `0`));
function ye(e) {
  return typeof crypto < `u` && typeof crypto.randomUUID == `function`
    ? () => crypto.randomUUID()
    : () => {
        let t = new Uint8Array(16);
        return (
          e(t),
          (t[6] = (t[6] & 15) | 64),
          (t[8] = (t[8] & 63) | 128),
          ve[t[0]] +
            ve[t[1]] +
            ve[t[2]] +
            ve[t[3]] +
            `-` +
            ve[t[4]] +
            ve[t[5]] +
            `-` +
            ve[t[6]] +
            ve[t[7]] +
            `-` +
            ve[t[8]] +
            ve[t[9]] +
            `-` +
            ve[t[10]] +
            ve[t[11]] +
            ve[t[12]] +
            ve[t[13]] +
            ve[t[14]] +
            ve[t[15]]
        );
      };
}
var be;
(function (e) {
  (e.HTTP = `http`), (e.HTTPS = `https`);
})((be ||= {}));
var xe;
(function (e) {
  (e.MD5 = `md5`),
    (e.CRC32 = `crc32`),
    (e.CRC32C = `crc32c`),
    (e.SHA1 = `sha1`),
    (e.SHA256 = `sha256`);
})((xe ||= {}));
var Se = class {
    statusCode;
    reason;
    headers;
    body;
    constructor(e) {
      (this.statusCode = e.statusCode),
        (this.reason = e.reason),
        (this.headers = e.headers || {}),
        (this.body = e.body);
    }
    static isInstance(e) {
      if (!e) return !1;
      let t = e;
      return typeof t.statusCode == `number` && typeof t.headers == `object`;
    }
  },
  Ce = RegExp(`^(?!.*-$)(?!-)[a-zA-Z0-9-]{1,63}$`),
  we = (e, t = !1) => {
    if (!t) return Ce.test(e);
    let n = e.split(`.`);
    for (let e of n) if (!we(e)) return !1;
    return !0;
  };
function Te(e) {
  return /^[a-z0-9][a-z0-9.-]*[a-z0-9]$/.test(e);
}
var Ee = (e) => {
    if (e != null) {
      if (typeof e == `string`) {
        let t = parseFloat(e);
        if (!Number.isNaN(t))
          return (
            String(t) !== String(e) &&
              Be.warn(ze(`Expected number but observed string: ${e}`)),
            t
          );
      }
      if (typeof e == `number`) return e;
      throw TypeError(`Expected number, got ${typeof e}: ${e}`);
    }
  },
  De = Math.ceil(2 ** 127 * (2 - 2 ** -23)),
  Oe = (e) => {
    let t = Ee(e);
    if (
      t !== void 0 &&
      !Number.isNaN(t) &&
      t !== 1 / 0 &&
      t !== -1 / 0 &&
      Math.abs(t) > De
    )
      throw TypeError(`Expected 32-bit float, got ${e}`);
    return t;
  },
  ke = (e) => {
    if (e != null) {
      if (Number.isInteger(e) && !Number.isNaN(e)) return e;
      throw TypeError(`Expected integer, got ${typeof e}: ${e}`);
    }
  },
  Ae = (e) => Me(e, 16),
  je = (e) => Me(e, 8),
  Me = (e, t) => {
    let n = ke(e);
    if (n !== void 0 && Ne(n, t) !== n)
      throw TypeError(`Expected ${t}-bit integer, got ${e}`);
    return n;
  },
  Ne = (e, t) => {
    switch (t) {
      case 32:
        return Int32Array.of(e)[0];
      case 16:
        return Int16Array.of(e)[0];
      case 8:
        return Int8Array.of(e)[0];
    }
  },
  Pe = (e) => Oe(typeof e == `string` ? Ie(e) : e),
  Fe = /(-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)|(-?Infinity)|(NaN)/g,
  Ie = (e) => {
    let t = e.match(Fe);
    if (t === null || t[0].length !== e.length)
      throw TypeError(`Expected real number, got implicit NaN`);
    return parseFloat(e);
  },
  Le = (e) => Ae(typeof e == `string` ? Ie(e) : e),
  Re = (e) => je(typeof e == `string` ? Ie(e) : e),
  ze = (e) =>
    String(TypeError(e).stack || e)
      .split(
        `
`
      )
      .slice(0, 5)
      .filter((e) => !e.includes(`stackTraceWarning`)).join(`
`),
  Be = { warn: console.warn },
  Ve = [`Sun`, `Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat`],
  He = [
    `Jan`,
    `Feb`,
    `Mar`,
    `Apr`,
    `May`,
    `Jun`,
    `Jul`,
    `Aug`,
    `Sep`,
    `Oct`,
    `Nov`,
    `Dec`
  ];
function Ue(e) {
  let t = e.getUTCFullYear(),
    n = e.getUTCMonth(),
    r = e.getUTCDay(),
    i = e.getUTCDate(),
    a = e.getUTCHours(),
    o = e.getUTCMinutes(),
    s = e.getUTCSeconds(),
    c = i < 10 ? `0${i}` : `${i}`,
    l = a < 10 ? `0${a}` : `${a}`,
    u = o < 10 ? `0${o}` : `${o}`,
    d = s < 10 ? `0${s}` : `${s}`;
  return `${Ve[r]}, ${c} ${He[n]} ${t} ${l}:${u}:${d} GMT`;
}
var We = new RegExp(
    /^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/
  ),
  Ge = new RegExp(
    /^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/
  ),
  Ke = new RegExp(
    /^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( [1-9]|\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? (\d{4})$/
  ),
  qe = (e) => {
    if (e == null) return;
    if (typeof e != `string`)
      throw TypeError(`RFC-7231 date-times must be expressed as strings`);
    let t = We.exec(e);
    if (t) {
      let [e, n, r, i, a, o, s, c] = t;
      return Je(Le(it(i)), Qe(r), nt(n, `day`, 1, 31), {
        hours: a,
        minutes: o,
        seconds: s,
        fractionalMilliseconds: c
      });
    }
    if (((t = Ge.exec(e)), t)) {
      let [e, n, r, i, a, o, s, c] = t;
      return Ze(
        Je(Ye(i), Qe(r), nt(n, `day`, 1, 31), {
          hours: a,
          minutes: o,
          seconds: s,
          fractionalMilliseconds: c
        })
      );
    }
    if (((t = Ke.exec(e)), t)) {
      let [e, n, r, i, a, o, s, c] = t;
      return Je(Le(it(c)), Qe(n), nt(r.trimLeft(), `day`, 1, 31), {
        hours: i,
        minutes: a,
        seconds: o,
        fractionalMilliseconds: s
      });
    }
    throw TypeError(`Invalid RFC-7231 date-time value`);
  },
  Je = (e, t, n, r) => {
    let i = t - 1;
    return (
      et(e, i, n),
      new Date(
        Date.UTC(
          e,
          i,
          n,
          nt(r.hours, `hour`, 0, 23),
          nt(r.minutes, `minute`, 0, 59),
          nt(r.seconds, `seconds`, 0, 60),
          rt(r.fractionalMilliseconds)
        )
      )
    );
  },
  Ye = (e) => {
    let t = new Date().getUTCFullYear(),
      n = Math.floor(t / 100) * 100 + Le(it(e));
    return n < t ? n + 100 : n;
  },
  Xe = 15768e8,
  Ze = (e) =>
    e.getTime() - new Date().getTime() > Xe
      ? new Date(
          Date.UTC(
            e.getUTCFullYear() - 100,
            e.getUTCMonth(),
            e.getUTCDate(),
            e.getUTCHours(),
            e.getUTCMinutes(),
            e.getUTCSeconds(),
            e.getUTCMilliseconds()
          )
        )
      : e,
  Qe = (e) => {
    let t = He.indexOf(e);
    if (t < 0) throw TypeError(`Invalid month: ${e}`);
    return t + 1;
  },
  $e = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
  et = (e, t, n) => {
    let r = $e[t];
    if ((t === 1 && tt(e) && (r = 29), n > r))
      throw TypeError(`Invalid day for ${He[t]} in ${e}: ${n}`);
  },
  tt = (e) => e % 4 == 0 && (e % 100 != 0 || e % 400 == 0),
  nt = (e, t, n, r) => {
    let i = Re(it(e));
    if (i < n || i > r)
      throw TypeError(`${t} must be between ${n} and ${r}, inclusive`);
    return i;
  },
  rt = (e) => (e == null ? 0 : Pe(`0.` + e) * 1e3),
  it = (e) => {
    let t = 0;
    for (; t < e.length - 1 && e.charAt(t) === `0`; ) t++;
    return t === 0 ? e : e.slice(t);
  },
  at = function (e) {
    return Object.assign(new String(e), {
      deserializeJSON() {
        return JSON.parse(String(e));
      },
      toString() {
        return String(e);
      },
      toJSON() {
        return String(e);
      }
    });
  };
(at.from = (e) =>
  e && typeof e == `object` && (e instanceof at || `deserializeJSON` in e)
    ? e
    : typeof e == `string` || Object.getPrototypeOf(e) === String.prototype
      ? at(String(e))
      : at(JSON.stringify(e))),
  (at.fromObject = at.from);
function ot(e) {
  return (
    (e.includes(`,`) || e.includes(`"`)) &&
      (e = `"${e.replace(/\\/g, `\\\\`).replace(/"/g, `\\"`)}"`),
    e
  );
}
var st = `(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)(?:[ne|u?r]?s?day)?`,
  ct = `(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)`,
  lt = `(\\d?\\d):(\\d{2}):(\\d{2})(?:\\.(\\d+))?`,
  ut = `(\\d?\\d)`,
  dt = `(\\d{4})`,
  ft = new RegExp(
    /^(\d{4})-(\d\d)-(\d\d)[tT](\d\d):(\d\d):(\d\d)(\.(\d+))?(([-+]\d\d:\d\d)|[zZ])$/
  ),
  pt =
    /^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), (?:0[1-9]|[12]\d|3[01]) (?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) [1-9]\d{3} (?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d GMT$/,
  mt = RegExp(`^${st}, ${ut} ${ct} ${dt} ${lt} GMT$`),
  ht = RegExp(`^${st}, ${ut}-${ct}-(\\d\\d) ${lt} GMT$`),
  gt = RegExp(`^${st} ${ct} ( [1-9]|\\d\\d) ${lt} ${dt}$`),
  _t = [
    `Jan`,
    `Feb`,
    `Mar`,
    `Apr`,
    `May`,
    `Jun`,
    `Jul`,
    `Aug`,
    `Sep`,
    `Oct`,
    `Nov`,
    `Dec`
  ],
  vt = (e) => {
    if (e == null) return;
    let t = NaN;
    if (typeof e == `number`) t = e;
    else if (typeof e == `string`) {
      if (!/^-?\d*\.?\d+$/.test(e))
        throw TypeError(`parseEpochTimestamp - numeric string invalid.`);
      t = Number.parseFloat(e);
    } else typeof e == `object` && e.tag === 1 && (t = e.value);
    if (isNaN(t) || Math.abs(t) === 1 / 0)
      throw TypeError(`Epoch timestamps must be valid finite numbers.`);
    return new Date(Math.round(t * 1e3));
  },
  yt = (e) => {
    if (e == null) return;
    if (typeof e != `string`)
      throw TypeError(`RFC3339 timestamps must be strings`);
    let t = ft.exec(e);
    if (!t) throw TypeError(`Invalid RFC3339 timestamp format ${e}`);
    let [, n, r, i, a, o, s, , c, l] = t;
    xt(r, 1, 12), xt(i, 1, 31), xt(a, 0, 23), xt(o, 0, 59), xt(s, 0, 60);
    let u = new Date(
      Date.UTC(
        Number(n),
        Number(r) - 1,
        Number(i),
        Number(a),
        Number(o),
        Number(s),
        Number(c) ? Math.round(parseFloat(`0.${c}`) * 1e3) : 0
      )
    );
    if ((u.setUTCFullYear(Number(n)), l.toUpperCase() != `Z`)) {
      let [, e, t, n] = /([+-])(\d\d):(\d\d)/.exec(l) || [void 0, `+`, 0, 0],
        r = e === `-` ? 1 : -1;
      u.setTime(
        u.getTime() + r * (Number(t) * 60 * 60 * 1e3 + Number(n) * 60 * 1e3)
      );
    }
    return u;
  },
  bt = (e) => {
    if (e == null) return;
    if (typeof e != `string`)
      throw TypeError(`RFC7231 timestamps must be strings.`);
    if (pt.test(e)) return new Date(e);
    let t, n, r, i, a, o, s, c;
    if (
      ((c = mt.exec(e))
        ? ([, t, n, r, i, a, o, s] = c)
        : (c = ht.exec(e))
          ? (([, t, n, r, i, a, o, s] = c), (r = (Number(r) + 1900).toString()))
          : (c = gt.exec(e)) && ([, n, t, i, a, o, s, r] = c),
      r && o)
    ) {
      let e = Date.UTC(
        Number(r),
        _t.indexOf(n),
        Number(t),
        Number(i),
        Number(a),
        Number(o),
        s ? Math.round(parseFloat(`0.${s}`) * 1e3) : 0
      );
      xt(t, 1, 31), xt(i, 0, 23), xt(a, 0, 59), xt(o, 0, 60);
      let c = new Date(e);
      return c.setUTCFullYear(Number(r)), c;
    }
    throw TypeError(`Invalid RFC7231 date-time value ${e}.`);
  };
function xt(e, t, n) {
  let r = Number(e);
  if (r < t || r > n) throw Error(`Value ${r} out of range [${t}, ${n}]`);
}
function St(e, t, n) {
  if (n <= 0 || !Number.isInteger(n))
    throw Error(`Invalid number of delimiters (` + n + `) for splitEvery.`);
  let r = e.split(t);
  if (n === 1) return r;
  let i = [],
    a = ``;
  for (let e = 0; e < r.length; e++)
    a === `` ? (a = r[e]) : (a += t + r[e]),
      (e + 1) % n === 0 && (i.push(a), (a = ``));
  return a !== `` && i.push(a), i;
}
var Ct = (e) => {
    let t = e.length,
      n = [],
      r = !1,
      i = !1,
      a = 0;
    for (let o = 0; o < t; ++o) {
      let t = e[o];
      switch (t) {
        case `"`:
          i || (r = !r);
          break;
        case `,`:
          r || (n.push(e.slice(a, o)), (a = o + 1));
      }
      i = t === `\\` && !i;
    }
    return (
      n.push(e.slice(a)),
      n.map((e) => {
        e = e.trim();
        let t = e.length;
        return t < 2
          ? e
          : e[0] === `"` && e[t - 1] === `"`
            ? ((e = e.slice(1, t - 1)), e.replace(/\\(["\\])/g, `$1`))
            : e.replace(/\\"/g, `"`);
      })
    );
  },
  wt = /^-?((0|[1-9]\d*)(\.\d+)?|\.\d+)([eE][+-]?\d+)?$/,
  Tt = class e {
    string;
    type;
    constructor(e, t) {
      if (((this.string = e), (this.type = t), !wt.test(e)))
        throw Error(
          `@smithy/core/serde - NumericValue string must conform to the Smithy bigDecimal format. Received: "${e}"`
        );
    }
    toString() {
      return this.string;
    }
    static [Symbol.hasInstance](t) {
      if (!t || typeof t != `object`) return !1;
      let n = t;
      return (
        e.prototype.isPrototypeOf(t) ||
        (n.type === `bigDecimal` && wt.test(n.string))
      );
    }
  },
  Et = typeof TextEncoder == `function` ? new TextEncoder() : null,
  Dt = (e) => {
    if (typeof e == `string`) {
      if (Et) return Et.encode(e).byteLength;
      let t = e.length;
      for (let n = t - 1; n >= 0; n--) {
        let r = e.charCodeAt(n);
        r > 127 && r <= 2047 ? t++ : r > 2047 && r <= 65535 && (t += 2),
          r >= 56320 && r <= 57343 && n--;
      }
      return t;
    }
    if (typeof e.byteLength == `number`) return e.byteLength;
    if (typeof e.size == `number`) return e.size;
    throw Error(`Body Length computation failed for ${e}`);
  };
function Ot(e, t) {
  if (t === void 0) {
    t = 0;
    for (let n of e) t += n.byteLength;
  }
  let n = new Uint8Array(t),
    r = 0;
  for (let t of e) n.set(t, r), (r += t.byteLength);
  return n;
}
var kt = class e {
    nodes;
    root;
    conditions;
    results;
    constructor(e, t, n, r) {
      (this.nodes = e),
        (this.root = t),
        (this.conditions = n),
        (this.results = r);
    }
    static from(t, n, r, i) {
      return new e(t, n, r, i);
    }
  },
  At = class {
    capacity;
    data = new Map();
    parameters = [];
    constructor({ size: e, params: t }) {
      (this.capacity = e ?? 50), t && (this.parameters = t);
    }
    get(e, t) {
      let n = this.hash(e);
      if (n === !1) return t();
      if (!this.data.has(n)) {
        if (this.data.size > this.capacity + 10) {
          let e = this.data.keys(),
            t = 0;
          for (;;) {
            let { value: n, done: r } = e.next();
            if ((this.data.delete(n), r || ++t > 10)) break;
          }
        }
        this.data.set(n, t());
      }
      return this.data.get(n);
    }
    size() {
      return this.data.size;
    }
    hash(e) {
      let t = ``,
        { parameters: n } = this;
      if (n.length === 0) return !1;
      for (let r of n) {
        let n = e[r],
          i = n == null ? `\0` : String(n);
        if (i.includes(`|;`)) return !1;
        t += i + `|;`;
      }
      return t;
    }
  },
  jt = class extends Error {
    constructor(e) {
      super(e), (this.name = `EndpointError`);
    }
  },
  Mt = `endpoints`;
function Nt(e) {
  return typeof e != `object` || !e
    ? e
    : `ref` in e
      ? `$${Nt(e.ref)}`
      : `fn` in e
        ? `${e.fn}(${(e.argv || []).map(Nt).join(`, `)})`
        : JSON.stringify(e, null, 2);
}
var Pt = {},
  Ft = (e, t) => e === t;
function It(...e) {
  for (let t of e) if (t != null) return t;
}
var Lt = (e) => {
    let t = e.split(`.`),
      n = [];
    for (let r of t) {
      let t = r.indexOf(`[`);
      if (t !== -1) {
        if (r.indexOf(`]`) !== r.length - 1)
          throw new jt(`Path: '${e}' does not end with ']'`);
        let i = r.slice(t + 1, -1);
        if (Number.isNaN(parseInt(i)))
          throw new jt(`Invalid array index: '${i}' in path: '${e}'`);
        t !== 0 && n.push(r.slice(0, t)), n.push(i);
      } else n.push(r);
    }
    return n;
  },
  Rt = (e, t) =>
    Lt(t).reduce((n, r) => {
      if (typeof n != `object`)
        throw new jt(
          `Index '${r}' in '${t}' not found in '${JSON.stringify(e)}'`
        );
      if (Array.isArray(n)) {
        let e = parseInt(r);
        return n[e < 0 ? n.length + e : e];
      }
      return n[r];
    }, e),
  zt = (e) => e != null;
function Bt(e, t, n) {
  return e ? t : n;
}
var Vt = (e) => !e,
  Ht = RegExp(
    `^(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}$`
  ),
  Ut = (e) => Ht.test(e) || (e.startsWith(`[`) && e.endsWith(`]`)),
  Wt = { [be.HTTP]: 80, [be.HTTPS]: 443 },
  Gt = (e) => {
    let t = (() => {
      try {
        if (e instanceof URL) return e;
        if (typeof e == `object` && `hostname` in e) {
          let {
              hostname: t,
              port: n,
              protocol: r = ``,
              path: i = ``,
              query: a = {}
            } = e,
            o = new URL(`${r}//${t}${n ? `:${n}` : ``}${i}`);
          return (
            (o.search = Object.entries(a)
              .map(([e, t]) => `${e}=${t}`)
              .join(`&`)),
            o
          );
        }
        return new URL(e);
      } catch {
        return null;
      }
    })();
    if (!t)
      return (
        console.error(`Unable to parse ${JSON.stringify(e)} as a whatwg URL.`),
        null
      );
    let n = t.href,
      { host: r, hostname: i, pathname: a, protocol: o, search: s } = t;
    if (s) return null;
    let c = o.slice(0, -1);
    if (!Object.values(be).includes(c)) return null;
    let l = Ut(i);
    return {
      scheme: c,
      authority: `${r}${
        n.includes(`${r}:${Wt[c]}`) ||
        (typeof e == `string` && e.includes(`${r}:${Wt[c]}`))
          ? `:${Wt[c]}`
          : ``
      }`,
      path: a,
      normalizedPath: a.endsWith(`/`) ? a : `${a}/`,
      isIp: l
    };
  };
function Kt(e, t, n) {
  if (n === 1) return [e];
  if (e === ``) return [``];
  let r = e.split(t);
  return n === 0 ? r : r.slice(0, n - 1).concat(r.slice(1).join(t));
}
var qt = {
    booleanEquals: Ft,
    coalesce: It,
    getAttr: Rt,
    isSet: zt,
    isValidHostLabel: we,
    ite: Bt,
    not: Vt,
    parseURL: Gt,
    split: Kt,
    stringEquals: (e, t) => e === t,
    substring: (e, t, n, r) =>
      e == null || t >= n || e.length < n || /[^\u0000-\u007f]/.test(e)
        ? null
        : r
          ? e.substring(e.length - n, e.length - t)
          : e.substring(t, n),
    uriEncode: (e) =>
      encodeURIComponent(e).replace(
        /[!*'()]/g,
        (e) => `%${e.charCodeAt(0).toString(16).toUpperCase()}`
      )
  },
  Jt = (e, t) => {
    let n = [],
      { referenceRecord: r, endpointParams: i } = t,
      a = 0;
    for (; a < e.length; ) {
      let t = e.indexOf(`{`, a);
      if (t === -1) {
        n.push(e.slice(a));
        break;
      }
      n.push(e.slice(a, t));
      let o = e.indexOf(`}`, t);
      if (o === -1) {
        n.push(e.slice(t));
        break;
      }
      e[t + 1] === `{` &&
        e[o + 1] === `}` &&
        (n.push(e.slice(t + 1, o)), (a = o + 2));
      let s = e.substring(t + 1, o);
      if (s.includes(`#`)) {
        let [e, t] = s.split(`#`);
        n.push(Rt(r[e] ?? i[e], t));
      } else n.push(r[s] ?? i[s]);
      a = o + 1;
    }
    return n.join(``);
  },
  Yt = ({ ref: e }, t) => t.referenceRecord[e] ?? t.endpointParams[e],
  Xt = (e, t, n) => {
    if (typeof e == `string`) return Jt(e, n);
    if (e.fn) return Qt.callFunction(e, n);
    if (e.ref) return Yt(e, n);
    throw new jt(
      `'${t}': ${String(e)} is not a string, function or reference.`
    );
  },
  Zt = ({ fn: e, argv: t }, n) => {
    let r = Array(t.length);
    for (let e = 0; e < r.length; ++e) {
      let i = t[e];
      typeof i == `boolean` || typeof i == `number`
        ? (r[e] = i)
        : (r[e] = Qt.evaluateExpression(i, `arg`, n));
    }
    let i = e.indexOf(`.`);
    if (i !== -1) {
      let t = Pt[e.slice(0, i)]?.[e.slice(i + 1)];
      if (typeof t == `function`) return t(...r);
    }
    let a = qt[e];
    if (typeof a == `function`) return a(...r);
    throw Error(`function ${e} not loaded in endpointFunctions.`);
  },
  Qt = { evaluateExpression: Xt, callFunction: Zt },
  $t = (e, t) => {
    let { assign: n } = e;
    if (n && n in t.referenceRecord)
      throw new jt(`'${n}' is already defined in Reference Record.`);
    let r = Zt(e, t);
    t.logger?.debug?.(`${Mt} evaluateCondition: ${Nt(e)} = ${Nt(r)}`);
    let i = r === `` || !!r;
    return n == null
      ? { result: i }
      : { result: i, toAssign: { name: n, value: r } };
  },
  en = (e, t) =>
    Object.entries(e ?? {}).reduce(
      (e, [n, r]) => (
        (e[n] = r.map((e) => {
          let r = Xt(e, `Header value entry`, t);
          if (typeof r != `string`)
            throw new jt(`Header '${n}' value '${r}' is not a string`);
          return r;
        })),
        e
      ),
      {}
    ),
  tn = (e, t) =>
    Object.entries(e).reduce(
      (e, [n, r]) => ((e[n] = rn.getEndpointProperty(r, t)), e),
      {}
    ),
  nn = (e, t) => {
    if (Array.isArray(e)) return e.map((e) => nn(e, t));
    switch (typeof e) {
      case `string`:
        return Jt(e, t);
      case `object`:
        if (e === null) throw new jt(`Unexpected endpoint property: ${e}`);
        return rn.getEndpointProperties(e, t);
      case `boolean`:
        return e;
      default:
        throw new jt(`Unexpected endpoint property type: ${typeof e}`);
    }
  },
  rn = { getEndpointProperty: nn, getEndpointProperties: tn },
  an = (e, t) => {
    let n = Xt(e, `Endpoint URL`, t);
    if (typeof n == `string`)
      try {
        return new URL(n);
      } catch (e) {
        throw (console.error(`Failed to construct URL with ${n}`, e), e);
      }
    throw new jt(`Endpoint URL must be a string, got ${typeof n}`);
  },
  on = 1e8,
  sn = (e, t) => {
    let { nodes: n, root: r, results: i, conditions: a } = e,
      o = r,
      s = {},
      c = {
        referenceRecord: s,
        endpointParams: t.endpointParams,
        logger: t.logger
      };
    for (; o !== 1 && o !== -1 && o < on; ) {
      let e = 3 * (Math.abs(o) - 1),
        [t, r, i] = [n[e], n[e + 1], n[e + 2]],
        [l, u, d] = a[t],
        f = $t({ fn: l, assign: d, argv: u }, c);
      if (f.toAssign) {
        let { name: e, value: t } = f.toAssign;
        s[e] = t;
      }
      o = o >= 0 === f.result ? r : i;
    }
    if (o >= on) {
      let e = i[o - on];
      if (e[0] === -1) {
        let [, t] = e;
        throw new jt(Xt(t, `Error`, c));
      }
      let [t, n, r] = e;
      return { url: an(t, c), properties: tn(n, c), headers: en(r ?? {}, c) };
    }
    throw new jt(`No matching endpoint.`);
  },
  cn = typeof ReadableStream == `function` ? ReadableStream : function () {},
  ln = class extends cn {},
  un = (e) =>
    typeof ReadableStream == `function` &&
    (e?.constructor?.name === ReadableStream.name ||
      e instanceof ReadableStream),
  dn = (e) =>
    typeof Blob == `function` &&
    (e?.constructor?.name === Blob.name || e instanceof Blob),
  fn = ({
    expectedChecksum: e,
    checksum: t,
    source: n,
    checksumSourceLocation: r,
    base64Encoder: i
  }) => {
    if (!un(n))
      throw Error(
        `@smithy/util-stream: unsupported source type ${
          n?.constructor?.name ?? n
        } in ChecksumStream.`
      );
    let a = i ?? he;
    if (typeof TransformStream != `function`)
      throw Error(
        `@smithy/util-stream: unable to instantiate ChecksumStream because API unavailable: ReadableStream/TransformStream.`
      );
    let o = new TransformStream({
      start() {},
      async transform(e, n) {
        t.update(e), n.enqueue(e);
      },
      async flush(n) {
        let i = await t.digest(),
          o = a(i);
        if (e !== o) {
          let t = Error(
            `Checksum mismatch: expected "${e}" but received "${o}" in response header "${r}".`
          );
          n.error(t);
        } else n.terminate();
      }
    });
    n.pipeThrough(o);
    let s = o.readable;
    return Object.setPrototypeOf(s, ln.prototype), s;
  },
  pn = class {
    allocByteArray;
    byteLength = 0;
    byteArrays = [];
    constructor(e) {
      this.allocByteArray = e;
    }
    push(e) {
      this.byteArrays.push(e), (this.byteLength += e.byteLength);
    }
    flush() {
      if (this.byteArrays.length === 1) {
        let e = this.byteArrays[0];
        return this.reset(), e;
      }
      let e = this.allocByteArray(this.byteLength),
        t = 0;
      for (let n = 0; n < this.byteArrays.length; ++n) {
        let r = this.byteArrays[n];
        e.set(r, t), (t += r.byteLength);
      }
      return this.reset(), e;
    }
    reset() {
      (this.byteArrays = []), (this.byteLength = 0);
    }
  };
function mn(e, t, n) {
  let r = e.getReader(),
    i = !1,
    a = 0,
    o = [``, new pn((e) => new Uint8Array(e))],
    s = -1,
    c = async (e) => {
      let { value: l, done: u } = await r.read(),
        d = l;
      if (u) {
        if (s !== -1) {
          let t = _n(o, s);
          vn(t) > 0 && e.enqueue(t);
        }
        e.close();
      } else {
        let r = yn(d, !1);
        if ((s !== r && (s >= 0 && e.enqueue(_n(o, s)), (s = r)), s === -1)) {
          e.enqueue(d);
          return;
        }
        let l = vn(d);
        a += l;
        let u = vn(o[s]);
        if (l >= t && u === 0) e.enqueue(d);
        else {
          let r = gn(o, s, d);
          !i &&
            a > t * 2 &&
            ((i = !0),
            n?.warn(
              `@smithy/util-stream - stream chunk size ${l} is below threshold of ${t}, automatically buffering.`
            )),
            r >= t ? e.enqueue(_n(o, s)) : await c(e);
        }
      }
    };
  return new ReadableStream({ pull: c });
}
var hn = mn;
function gn(e, t, n) {
  switch (t) {
    case 0:
      return (e[0] += n), vn(e[0]);
    case 1:
    case 2:
      return e[t].push(n), vn(e[t]);
  }
}
function _n(e, t) {
  switch (t) {
    case 0:
      let n = e[0];
      return (e[0] = ``), n;
    case 1:
    case 2:
      return e[t].flush();
  }
  throw Error(`@smithy/util-stream - invalid index ${t} given to flush()`);
}
function vn(e) {
  return e?.byteLength ?? e?.length ?? 0;
}
function yn(e, t = !0) {
  return t && typeof Buffer < `u` && e instanceof Buffer
    ? 2
    : e instanceof Uint8Array
      ? 1
      : typeof e == `string`
        ? 0
        : -1;
}
var bn = (e, t) => {
    let {
        base64Encoder: n,
        bodyLengthChecker: r,
        checksumAlgorithmFn: i,
        checksumLocationName: a,
        streamHasher: o
      } = t,
      s =
        n !== void 0 &&
        r !== void 0 &&
        i !== void 0 &&
        a !== void 0 &&
        o !== void 0,
      c = s ? o(i, e) : void 0;
    Promise.resolve(c).catch(() => {});
    let l = e.getReader();
    return new ReadableStream({
      async pull(e) {
        let { value: t, done: i } = await l.read();
        if (i) {
          if (
            (e.enqueue(`0\r
`),
            s)
          ) {
            let t = n(await c);
            e.enqueue(`${a}:${t}\r\n`),
              e.enqueue(`\r
`);
          }
          e.close();
        } else e.enqueue(`${(r(t) || 0).toString(16)}\r\n${t}\r\n`);
      }
    });
  },
  xn = async (e) => (dn(e) ? Sn(e) : Cn(e));
async function Sn(e) {
  return e.arrayBuffer().then((e) => new Uint8Array(e));
}
async function Cn(e) {
  let t = [],
    n = e.getReader(),
    r = 0;
  for (;;) {
    let { done: e, value: i } = await n.read();
    if ((i && (t.push(i), (r += i.length)), e)) break;
  }
  return Ot(t, r);
}
var wn = `The stream has already been transformed.`,
  Tn = (e) => {
    if (!En(e) && !un(e)) {
      let t = e?.__proto__?.constructor?.name || e;
      throw Error(
        `Unexpected stream implementation, expect Blob or ReadableStream, got ${t}`
      );
    }
    let t = !1,
      n = async () => {
        if (t) throw Error(wn);
        return (t = !0), await xn(e);
      },
      r = (e) => {
        if (typeof e.stream != `function`)
          throw Error(`Cannot transform payload Blob to web stream. Please make sure the Blob.stream() is polyfilled.
If you are using React Native, this API is not yet supported, see: https://react-native.canny.io/feature-requests/p/fetch-streaming-body`);
        return e.stream();
      };
    return Object.assign(e, {
      transformToByteArray: n,
      transformToString: async (e) => {
        let t = await n();
        if (e === `base64`) return he(t);
        if (e === `hex`) return ee(t);
        if (e === void 0 || e === `utf8` || e === `utf-8`) return _e(t);
        if (typeof TextDecoder == `function`)
          return new TextDecoder(e).decode(t);
        throw Error(
          `TextDecoder is not available, please make sure polyfill is provided.`
        );
      },
      transformToWebStream: () => {
        if (t) throw Error(wn);
        if (((t = !0), En(e))) return r(e);
        if (un(e)) return e;
        throw Error(`Cannot transform payload to web stream, got ${e}`);
      }
    });
  },
  En = (e) => typeof Blob == `function` && e instanceof Blob,
  Dn = class extends ge(_e, h, he, me) {},
  On = ye((e) => crypto.getRandomValues(e)),
  kn = On,
  An = async (e = new Uint8Array(), t) => {
    if (e instanceof Uint8Array) return Dn.mutate(e);
    if (!e) return Dn.mutate(new Uint8Array());
    let n = t.streamCollector(e);
    return Dn.mutate(await n);
  };
function jn(e) {
  return /^[\w.~-]+$/.test(e)
    ? e
    : encodeURIComponent(e).replace(/[!'()*]/g, function (e) {
        return `%` + e.charCodeAt(0).toString(16).toUpperCase();
      });
}
var Mn = (e) => (typeof e == `function` ? e() : e),
  Nn = (e, t, n, r, i) => ({
    name: t,
    namespace: e,
    traits: n,
    input: r,
    output: i
  }),
  Pn = (e) => (t, n) => async (r) => {
    let { response: a } = await t(r),
      { operationSchema: o } = i(n),
      [, s, c, l, u, d] = o ?? [];
    try {
      return {
        response: a,
        output: await e.protocol.deserializeResponse(
          Nn(s, c, l, u, d),
          { ...e, ...n },
          a
        )
      };
    } catch (e) {
      if (
        (Object.defineProperty(e, '$response', {
          value: a,
          enumerable: !1,
          writable: !1,
          configurable: !1
        }),
        !(`$metadata` in e))
      ) {
        let t = `Deserialization error: to see the raw response, inspect the hidden field {error}.$response on this object.`;
        try {
          e.message +=
            `
  ` + t;
        } catch {
          !n.logger || n.logger?.constructor?.name === `NoOpLogger`
            ? console.warn(t)
            : n.logger?.warn?.(t);
        }
        e.$responseBodyText !== void 0 &&
          e.$response &&
          (e.$response.body = e.$responseBodyText);
        try {
          if (Se.isInstance(a)) {
            let { headers: t = {}, statusCode: n } = a,
              r = Object.entries(t);
            e.$metadata = {
              httpStatusCode: n,
              requestId: Fn(/^x-[\w-]+-request-?id$/, r),
              extendedRequestId: Fn(/^x-[\w-]+-id-2$/, r),
              cfId: Fn(/^x-[\w-]+-cf-id$/, r)
            };
          }
        } catch {}
      }
      throw e;
    }
  },
  Fn = (e, t) => (t.find(([t]) => t.match(e)) || [void 0, void 0])[1],
  In = (e) => (n, r) => async (a) => {
    let { operationSchema: o } = i(r),
      [, s, c, l, u, d] = o ?? [],
      f = r.endpointV2 ? async () => t(r.endpointV2) : e.endpoint,
      p = await e.protocol.serializeRequest(Nn(s, c, l, u, d), a.input, {
        ...e,
        ...r,
        endpoint: f
      });
    return n({ ...a, request: p });
  },
  Ln = {
    name: `deserializerMiddleware`,
    step: `deserialize`,
    tags: [`DESERIALIZER`],
    override: !0
  },
  Rn = {
    name: `serializerMiddleware`,
    step: `serialize`,
    tags: [`SERIALIZER`],
    override: !0
  };
function zn(e) {
  return {
    applyToStack: (t) => {
      t.add(In(e), Rn), t.add(Pn(e), Ln), e.protocol.setSerdeContext(e);
    }
  };
}
var Bn = [];
function Vn(e) {
  if (typeof e == `object`) return e;
  if (((e |= 0), Bn[e])) return Bn[e];
  let t = {},
    n = 0;
  for (let r of [
    `httpLabel`,
    `idempotent`,
    `idempotencyToken`,
    `sensitive`,
    `httpPayload`,
    `httpResponseCode`,
    `httpQueryParams`
  ])
    ((e >> n++) & 1) == 1 && (t[r] = 1);
  return (Bn[e] = t);
}
var Hn = {
    it: Symbol.for(`@smithy/nor-struct-it`),
    ns: Symbol.for(`@smithy/ns`)
  },
  Un = [],
  Wn = {},
  Gn = class e {
    ref;
    memberName;
    static symbol = Symbol.for(`@smithy/nor`);
    symbol = e.symbol;
    name;
    schema;
    _isMemberSchema;
    traits;
    memberTraits;
    normalizedTraits;
    constructor(t, n) {
      (this.ref = t), (this.memberName = n);
      let r = [],
        i = t,
        a = t;
      for (this._isMemberSchema = !1; qn(i); )
        r.push(i[1]), (i = i[0]), (a = Mn(i)), (this._isMemberSchema = !0);
      if (r.length > 0) {
        this.memberTraits = {};
        for (let e = r.length - 1; e >= 0; --e) {
          let t = r[e];
          Object.assign(this.memberTraits, Vn(t));
        }
      } else this.memberTraits = 0;
      if (a instanceof e) {
        let e = this.memberTraits;
        Object.assign(this, a),
          (this.memberTraits = Object.assign(
            {},
            e,
            a.getMemberTraits(),
            this.getMemberTraits()
          )),
          (this.normalizedTraits = void 0),
          (this.memberName = n ?? a.memberName);
      } else if (
        ((this.schema = Mn(a)),
        Jn(this.schema)
          ? ((this.name = `${this.schema[1]}#${this.schema[2]}`),
            (this.traits = this.schema[3]))
          : ((this.name = this.memberName ?? String(a)), (this.traits = 0)),
        this._isMemberSchema && !n)
      )
        throw Error(
          `@smithy/core/schema - NormalizedSchema member init ${this.getName(
            !0
          )} missing member name.`
        );
    }
    static [Symbol.hasInstance](e) {
      let t = this.prototype.isPrototypeOf(e);
      return !t && typeof e == `object` && e ? e.symbol === this.symbol : t;
    }
    static of(t) {
      let n = typeof t == `function` || (typeof t == `object` && !!t);
      if (typeof t == `number`) {
        if (Un[t]) return Un[t];
      } else if (typeof t == `string`) {
        if (Wn[t]) return Wn[t];
      } else if (n && t[Hn.ns]) return t[Hn.ns];
      let r = Mn(t);
      if (r instanceof e) return r;
      if (qn(r)) {
        let [n, i] = r;
        if (n instanceof e) return Object.assign(n.getMergedTraits(), Vn(i)), n;
        throw Error(
          `@smithy/core/schema - may not init unwrapped member schema=${JSON.stringify(
            t,
            null,
            2
          )}.`
        );
      }
      let i = new e(r);
      return n
        ? (t[Hn.ns] = i)
        : typeof r == `string`
          ? (Wn[r] = i)
          : typeof r == `number`
            ? (Un[r] = i)
            : i;
    }
    getSchema() {
      let e = this.schema;
      return Array.isArray(e) && e[0] === 0 ? e[4] : e;
    }
    getName(e = !1) {
      let { name: t } = this;
      return !e && t && t.includes(`#`) ? t.split(`#`)[1] : t || void 0;
    }
    getMemberName() {
      return this.memberName;
    }
    isMemberSchema() {
      return this._isMemberSchema;
    }
    isListSchema() {
      let e = this.getSchema();
      return typeof e == `number` ? e >= 64 && e < 128 : e[0] === 1;
    }
    isMapSchema() {
      let e = this.getSchema();
      return typeof e == `number` ? e >= 128 && e <= 255 : e[0] === 2;
    }
    isStructSchema() {
      let e = this.getSchema();
      if (typeof e != `object`) return !1;
      let t = e[0];
      return t === 3 || t === -3 || t === 4;
    }
    isUnionSchema() {
      let e = this.getSchema();
      return typeof e == `object` && e[0] === 4;
    }
    isBlobSchema() {
      let e = this.getSchema();
      return e === 21 || e === 42;
    }
    isTimestampSchema() {
      let e = this.getSchema();
      return typeof e == `number` && e >= 4 && e <= 7;
    }
    isUnitSchema() {
      return this.getSchema() === `unit`;
    }
    isDocumentSchema() {
      return this.getSchema() === 15;
    }
    isStringSchema() {
      return this.getSchema() === 0;
    }
    isBooleanSchema() {
      return this.getSchema() === 2;
    }
    isNumericSchema() {
      return this.getSchema() === 1;
    }
    isBigIntegerSchema() {
      return this.getSchema() === 17;
    }
    isBigDecimalSchema() {
      return this.getSchema() === 19;
    }
    isStreaming() {
      let { streaming: e } = this.getMergedTraits();
      return !!e || this.getSchema() === 42;
    }
    isIdempotencyToken() {
      return !!this.getMergedTraits().idempotencyToken;
    }
    getMergedTraits() {
      return (this.normalizedTraits ??= {
        ...this.getOwnTraits(),
        ...this.getMemberTraits()
      });
    }
    getMemberTraits() {
      return Vn(this.memberTraits);
    }
    getOwnTraits() {
      return Vn(this.traits);
    }
    getKeySchema() {
      let [e, t] = [this.isDocumentSchema(), this.isMapSchema()];
      if (!e && !t)
        throw Error(
          `@smithy/core/schema - cannot get key for non-map: ${this.getName(
            !0
          )}`
        );
      let n = this.getSchema();
      return Kn([e ? 15 : n[4] ?? 0, 0], `key`);
    }
    getValueSchema() {
      let e = this.getSchema(),
        [t, n, r] = [
          this.isDocumentSchema(),
          this.isMapSchema(),
          this.isListSchema()
        ],
        i =
          typeof e == `number`
            ? 63 & e
            : e && typeof e == `object` && (n || r)
              ? e[3 + e[0]]
              : t
                ? 15
                : void 0;
      if (i != null) return Kn([i, 0], n ? `value` : `member`);
      throw Error(
        `@smithy/core/schema - ${this.getName(!0)} has no value member.`
      );
    }
    getMemberSchema(e) {
      let t = this.getSchema();
      if (this.isStructSchema() && t[4].includes(e)) {
        let n = t[4].indexOf(e),
          r = t[5][n];
        return Kn(qn(r) ? r : [r, 0], e);
      }
      if (this.isDocumentSchema()) return Kn([15, 0], e);
      throw Error(
        `@smithy/core/schema - ${this.getName(!0)} has no member=${e}.`
      );
    }
    getMemberSchemas() {
      let e = {};
      try {
        for (let [t, n] of this.structIterator()) e[t] = n;
      } catch {}
      return e;
    }
    getEventStreamMember() {
      if (this.isStructSchema()) {
        for (let [e, t] of this.structIterator())
          if (t.isStreaming() && t.isStructSchema()) return e;
      }
      return ``;
    }
    *structIterator() {
      if (this.isUnitSchema()) return;
      if (!this.isStructSchema())
        throw Error(`@smithy/core/schema - cannot iterate non-struct schema.`);
      let e = this.getSchema(),
        t = e[4].length,
        n = e[Hn.it];
      if (n && t === n.length) yield* n;
      else {
        n = Array(t);
        for (let r = 0; r < t; ++r) {
          let t = e[4][r],
            i = Kn([e[5][r], 0], t);
          yield (n[r] = [t, i]);
        }
        e[Hn.it] = n;
      }
    }
  };
function Kn(e, t) {
  return e instanceof Gn
    ? Object.assign(e, { memberName: t, _isMemberSchema: !0 })
    : new Gn(e, t);
}
var qn = (e) => Array.isArray(e) && e.length === 2,
  Jn = (e) => Array.isArray(e) && e.length >= 5,
  Yn = class e {
    namespace;
    schemas;
    exceptions;
    static registries = new Map();
    constructor(t, n = new Map(), r = new Map()) {
      (this.namespace = t),
        (this.schemas = n),
        (this.exceptions = r),
        e.registries.has(t) || e.registries.set(t, this);
    }
    static for(t) {
      return e.registries.get(t) ?? new e(t);
    }
    copyFrom(e) {
      let { schemas: t, exceptions: n } = this;
      for (let [n, r] of e.schemas) t.has(n) || t.set(n, r);
      for (let [t, r] of e.exceptions) n.has(t) || n.set(t, r);
    }
    register(t, n) {
      let r = this.normalizeShapeId(t);
      for (let t of [this, e.for(r.split(`#`)[0])])
        t.schemas.has(r) || t.schemas.set(r, n);
    }
    getSchema(e) {
      let t = this.normalizeShapeId(e);
      if (!this.schemas.has(t)) {
        if (!e.includes(`#`)) {
          let t = `#` + e,
            n = [];
          for (let [e, r] of this.schemas.entries()) e.endsWith(t) && n.push(r);
          if (n.length === 1) return n[0];
        }
        throw Error(`@smithy/core/schema - schema not found for ${t}`);
      }
      return this.schemas.get(t);
    }
    registerError(t, n) {
      let r = t,
        i = r[1],
        a = i + `#` + r[2];
      n.hasOwnProperty?.(`shapeId`) || (n.shapeId = a);
      for (let t of [this, e.for(i)])
        !t.schemas.has(a) &&
          !t.exceptions.has(r) &&
          (t.schemas.set(a, r), t.exceptions.set(r, n));
    }
    getErrorCtor(t) {
      let n = t;
      return this.exceptions.has(n)
        ? this.exceptions.get(n)
        : e.for(n[1]).exceptions.get(n);
    }
    getBaseException() {
      for (let e of this.exceptions.keys())
        if (Array.isArray(e)) {
          let [, t, n] = e,
            r = t + `#` + n;
          if (
            r.startsWith(`smithy.ts.sdk.synthetic.`) &&
            r.endsWith(`ServiceException`)
          )
            return e;
        }
    }
    find(e) {
      for (let t of this.schemas.values()) if (e(t)) return t;
    }
    clear() {
      this.schemas.clear(), this.exceptions.clear();
    }
    normalizeShapeId(e) {
      return e.includes(`#`) ? e : this.namespace + `#` + e;
    }
  },
  Xn = Symbol.for(`@smithy/schema-x`),
  Zn = class e extends Gn {
    static identity = Symbol.for(`@smithy/HttpBindingNormalizedSchema`);
    identity = e.identity;
    bindings;
    constructor(e) {
      super(e);
    }
    static of(t) {
      let n = Gn.of(t);
      if (n.identity === e.identity) return n;
      let r = n.isMemberSchema() ? n : n.getSchema(),
        i = typeof r == `object` && r ? r : n;
      return (i[Xn] ??= new e(n));
    }
    getHttpBindingLocation(e) {
      return e.httpPayload
        ? 36
        : e.httpLabel
          ? 33
          : e.httpHeader
            ? 38
            : typeof e.httpPrefixHeaders == `string`
              ? 39
              : e.httpQuery
                ? 34
                : e.httpQueryParams
                  ? 35
                  : e.httpResponseCode
                    ? 37
                    : 32;
    }
    getHttpBindingValue(e, t, n = !1) {
      let r = this.getSchema(),
        i = typeof r == `number` ? r & 255 : this.isListSchema() ? 64 : 255,
        a = e & 7,
        o = t.mediaType
          ? t.mediaType === `application/json` || t.mediaType.endsWith(`+json`)
            ? 2
            : 1
          : 0,
        s = t.streaming || i === 42 ? (this.isStructSchema() ? 2 : 1) : 0,
        c = i >= 4 && i <= 7 ? (a >= 6 ? 2 : +(a > 0 && a < 4)) : 0,
        l =
          i |
          (o << 8) |
          (!!t.idempotencyToken << 10) |
          (s << 11) |
          (!!t.sparse << 13) |
          (c << 14) |
          (!!t.hostLabel << 17) |
          ((e === 36 && typeof r != `object`) << 18),
        u = i & 192,
        d =
          a & 2 && (u === 64 || (!n && a & 1))
            ? this.getHttpBindingCollectionValue(e, t)
            : void 0,
        f = (d?.[1] ?? 0) & 255;
      return (l |= (a >= 6 && (f === 4 || f === 6)) << 16), [this, l, d];
    }
    getHttpBindingCollectionValue(t, n = this.getMergedTraits()) {
      let r = e.of(this.getValueSchema());
      return r.getHttpBindingValue(t, { ...r.getMergedTraits(), ...n }, !0);
    }
    getHttpBindings() {
      let e = this.getSchema();
      return typeof e != `object` || !e ? tr : (this.bindings ??= Qn(this));
    }
  },
  Qn = (e) => {
    let t = [],
      n = [],
      r = [],
      i = [],
      o = [],
      s = {},
      c = {},
      l = [],
      u = { headers: c, prefixHeaders: l },
      d = {
        request: { memberBindings: o, byName: s },
        response: { bodyMemberNames: t, bindings: u }
      },
      { request: f, response: p } = d;
    for (let [d, p] of e.structIterator()) {
      let e = Zn.of(p),
        m = e.getMergedTraits(),
        h = e.getHttpBindingLocation(m),
        ee =
          m.httpHeader?.toLowerCase() ??
          m.httpPrefixHeaders?.toLowerCase() ??
          m.httpQuery,
        g = e.getHttpBindingValue(h, m),
        te = [d, g, h, ee];
      d === `__proto__` && a(s),
        (s[d] = te),
        (g[1] >> 10) & 1 && (f.hasIdempotency = !0),
        o.push(te);
      let ne = h & 7;
      if ((ne === 0 && (r.push(d), i.push(p)), !(ne & 4))) t.push(d), n.push(p);
      else if ((ne & 6) == 4) {
        if (ne & 1) u.statusCode = te;
        else {
          u.payload = te;
          let e = g[1] & 255;
          f.contentTypeInstruction =
            m.mediaType ??
            (e === 0
              ? `text/plain`
              : e === 21 || e === 42
                ? `application/octet-stream`
                : null);
        }
      } else
        ne & 1
          ? ((f.hasPrefixHeaders = !0), l.push(te))
          : (ee === `__proto__` && a(c), (c[ee] = te));
    }
    return (
      f.contentTypeInstruction === void 0 &&
        r.length &&
        (f.contentTypeInstruction = null),
      (f.syntheticBodySchema = rr(e, r, i)),
      (p.syntheticBodySchema = rr(e, t, n)),
      d
    );
  },
  $n = (e) => {
    let t = [],
      n = 0;
    for (let r of e.matchAll(/\{([^{}+]+)(\+)?\}/g))
      r.index > n && t.push([e.slice(n, r.index), 0]),
        t.push([r[1], r[2] ? 2 : 1]),
        (n = r.index + r[0].length);
    return (
      t.length && n < e.length && t.push([e.slice(n), 0]), t.length ? t : void 0
    );
  },
  er = (e) => {
    let { http: t, endpoint: n } = Vn(e.traits ?? {}),
      [r, i] = t?.[1].split(`?`) ?? [];
    return [
      t?.[0],
      r,
      i ? [...new URLSearchParams(i)] : [],
      r ? $n(r) : void 0,
      n?.[0]
    ];
  },
  tr = {
    request: { memberBindings: [], byName: {} },
    response: {
      bodyMemberNames: [],
      bindings: { headers: {}, prefixHeaders: [] }
    }
  },
  nr = (e) => (e[Xn] ??= er(e)),
  rr = (e, t, n) => {
    if (!t.length) return;
    let r = e.getSchema(),
      i = [3, r[1], r[2], e.getMergedTraits(), t, n],
      a = r[6],
      o = a && t.reduce((e, t) => e + +(r[4].indexOf(t) < a), 0);
    return o && (i[6] = o), i;
  },
  ir = class {
    serdeContext;
    setSerdeContext(e) {
      this.serdeContext = e;
    }
  },
  ar = class extends ir {
    options;
    compositeErrorRegistry;
    constructor(e) {
      super(),
        (this.options = e),
        (this.compositeErrorRegistry = new Yn(e.defaultNamespace));
      for (let t of e.errorTypeRegistries ?? [])
        this.compositeErrorRegistry.copyFrom(t);
    }
    getRequestType() {
      return s;
    }
    getResponseType() {
      return Se;
    }
    setSerdeContext(e) {
      (this.serdeContext = e),
        this.serializer.setSerdeContext(e),
        this.deserializer.setSerdeContext(e),
        this.getPayloadCodec() && this.getPayloadCodec().setSerdeContext(e);
    }
    updateServiceEndpoint(e, t) {
      if (`url` in t) {
        (e.protocol = t.url.protocol),
          (e.hostname = t.url.hostname),
          (e.port = t.url.port ? Number(t.url.port) : void 0),
          (e.path = t.url.pathname),
          (e.fragment = t.url.hash || void 0),
          (e.username = t.url.username || void 0),
          (e.password = t.url.password || void 0),
          (e.query ||= {});
        for (let [n, r] of t.url.searchParams.entries()) e.query[n] = r;
        if (t.headers)
          for (let n in t.headers)
            g(t.headers, n) && (e.headers[n] = t.headers[n].join(`, `));
        return e;
      }
      if (
        ((e.protocol = t.protocol),
        (e.hostname = t.hostname),
        (e.port = t.port ? Number(t.port) : void 0),
        (e.path = t.path),
        (e.query = { ...t.query }),
        t.headers)
      )
        for (let n in t.headers)
          g(t.headers, n) && (e.headers[n] = t.headers[n]);
      return e;
    }
    setHostPrefix(e, t, n, r = nr(t)) {
      if (this.serdeContext?.disableHostPrefix) return;
      let i = r[4];
      if (typeof i != `string`) return;
      let a = i;
      for (let [e, [, r]] of Zn.of(t.input).getHttpBindings().request
        .memberBindings) {
        if (!((r >> 17) & 1)) continue;
        let t = n[e];
        if (typeof t != `string`)
          throw Error(
            `@smithy/core/schema - ${e} in input must be a string as hostLabel.`
          );
        a = a.replace(`{${e}}`, t);
      }
      if (((e.hostname = a + e.hostname), !Te(e.hostname)))
        throw Error(`[${e.hostname}] is not a valid hostname.`);
    }
    deserializeMetadata(e) {
      return {
        httpStatusCode: e.statusCode,
        requestId:
          e.headers[`x-amzn-requestid`] ??
          e.headers[`x-amzn-request-id`] ??
          e.headers[`x-amz-request-id`],
        extendedRequestId: e.headers[`x-amz-id-2`],
        cfId: e.headers[`x-amz-cf-id`]
      };
    }
    resolveError(e, t, n) {
      let r = [-3, ``, `Error`, 0, [], [], 0],
        i;
      for (let r of n)
        for (let n of t)
          try {
            i = n === `*` ? r.getSchema(e) : r.getSchema(n + `#` + e);
            let t = r.getErrorCtor(i);
            if (t) return [i, t, `modeled`];
            {
              let e = r.getBaseException();
              if (e) {
                let t = r.getErrorCtor(e);
                if (t) return [i, t, `synthetic`];
              }
            }
          } catch {}
      for (let e of n) {
        let t = e.getBaseException();
        if (t) {
          let n = e.getErrorCtor(t);
          if (n) return [t, n, `synthetic`];
        }
      }
      return [r, Error, `native`];
    }
    async serializeEventStream({
      eventStream: e,
      requestSchema: t,
      initialRequest: n
    }) {
      return (await this.loadEventStreamCapability()).serializeEventStream({
        eventStream: e,
        requestSchema: t,
        initialRequest: n
      });
    }
    async deserializeEventStream({
      response: e,
      responseSchema: t,
      initialResponseContainer: n
    }) {
      return (await this.loadEventStreamCapability()).deserializeEventStream({
        response: e,
        responseSchema: t,
        initialResponseContainer: n
      });
    }
    async loadEventStreamCapability() {
      let { EventStreamSerde: e, eventStreamSerdeProvider: t } = await ne(
        async () => {
          let { EventStreamSerde: e, eventStreamSerdeProvider: t } =
            await import(`./md-index.browser-CrE8w6lk.js`);
          return { EventStreamSerde: e, eventStreamSerdeProvider: t };
        },
        [],
        import.meta.url
      );
      return new e({
        marshaller: this.resolveEventStreamMarshaller(t),
        serializer: this.serializer,
        deserializer: this.deserializer,
        serdeContext: this.serdeContext,
        defaultContentType: this.getDefaultContentType(),
        compositeErrorRegistry: this.compositeErrorRegistry
      });
    }
    getDefaultContentType() {
      throw Error(
        `@smithy/core/protocols - ${this.constructor.name} getDefaultContentType() implementation missing.`
      );
    }
    async deserializeHttpMessage(e, t, n, r, i) {
      return [];
    }
    getEventStreamMarshaller() {
      let e = this.serdeContext;
      if (!e.eventStreamMarshaller)
        throw Error(
          `@smithy/core - HttpProtocol: eventStreamMarshaller missing in serdeContext.`
        );
      return e.eventStreamMarshaller;
    }
    resolveEventStreamMarshaller(e) {
      let t = this.serdeContext;
      return t.eventStreamMarshaller
        ? t.eventStreamMarshaller
        : e(this.serdeContext);
    }
  },
  or = class extends ar {
    async serializeRequest(e, t, n) {
      let r = t && typeof t == `object` ? t : {},
        i = {},
        a = {},
        o = await n.endpoint(),
        c = Zn.of(e?.input),
        l = c.getHttpBindings().request,
        u = nr(e),
        d = new s({ query: i, headers: a });
      if (o) {
        this.updateServiceEndpoint(d, o), this.setHostPrefix(d, e, r, u);
        let [t, n, a] = u;
        if (t) {
          (d.method = t), (d.path = d.path === `/` ? n : d.path + n);
          for (let [e, t] of a) i[e] = t;
        }
      }
      d.query = i;
      let f = this.serializeHttpBindings(r, d, l, u);
      return (
        f &&
          (d.body = await this.serializeEventStream({
            eventStream: f,
            requestSchema: c
          })),
        d
      );
    }
    serializeHttpBindings(e, t, n, r) {
      let i = this.serializer,
        a = typeof i.writeCodec == `function` ? i : void 0,
        o = t.query,
        s = t.headers,
        c = n.syntheticBodySchema,
        l = !1,
        u,
        d,
        f,
        p = Object.getOwnPropertyNames(e),
        m = Object.getPrototypeOf(e),
        h =
          (m === Object.prototype || m === null) &&
          !n.hasIdempotency &&
          !n.hasPrefixHeaders &&
          p.length * 2 < n.memberBindings.length,
        ee = h ? p.length : n.memberBindings.length;
      for (let t = 0; t < ee; ++t) {
        let r = h
          ? g(n.byName, p[t])
            ? n.byName[p[t]]
            : void 0
          : n.memberBindings[t];
        if (!r) continue;
        let c = r[1],
          m = r[0],
          ee = c[0],
          te = c[1],
          ne = c[2],
          re = r[2],
          ie = r[3],
          ae = e[m];
        if (ae != null || (te >> 10) & 1) {
          if (re === 36) {
            let e = (te >> 11) & 3;
            e
              ? e === 2
                ? (d = ae || void 0)
                : (u = ae)
              : (a ? a.writeCodec(ee, ae) : i.write(ee, ae), (u = i.flush()));
          } else if (re === 33 || re === 38) {
            let e = this.serializeHttpValue(c, ae, re, a);
            re === 33 ? ((f ??= Object.create(null))[m] = e) : (s[ie] = e);
          } else if (re === 39)
            for (let e in ae) {
              if (!g(ae, e)) continue;
              let t = ie + e;
              s[t.toLowerCase()] = this.serializeHttpValue(
                ne,
                ae[e],
                38,
                a,
                a ? ne[0] : [ne[0], { httpHeader: t }]
              );
            }
          else
            (re & 62) == 34 ? this.serializeQuery(c, ae, ie, o, a) : (l = !0);
        }
      }
      let te = r[1],
        ne = r[3];
      return (
        te &&
          ne &&
          t.path.endsWith(te) &&
          (t.path = t.path.slice(0, -te.length) + this.serializePath(ne, f, n)),
        l && c && (a ? a.writeCodec(c, e) : i.write(c, e), (u = i.flush())),
        (t.body = u),
        d
      );
    }
    serializeQuery(e, t, n, r, i) {
      let [a, o, s] = e,
        c = i ? void 0 : a.getMergedTraits();
      if (n === void 0)
        for (let e in t)
          !g(t, e) ||
            e in r ||
            (i ||
              Object.assign(s[0].getMergedTraits(), {
                ...c,
                httpQuery: e,
                httpQueryParams: void 0
              }),
            this.serializeQuery(s, t[e], e, r, i));
      else if ((o & 192) == 64) {
        let e = [];
        for (let n of t) {
          let t = this.serializeHttpValue(s, n, 34, i, i ? s[0] : [s[0], c]);
          ((o >> 13) & 1 || t !== void 0) && e.push(t);
        }
        r[n] = e;
      } else r[n] = this.serializeHttpValue(e, t, 34, i, i ? a : [a, c]);
    }
    serializeHttpValue(e, t, n, r, i = e[0]) {
      let a = e[1],
        o = a & 255;
      return r && !(a & 1792) && (o <= 2 || o === 17 || o === 19)
        ? String(t)
        : (r ? r.writeHttpBinding(e, t, n) : this.serializer.write(i, t),
          this.serializer.flush());
    }
    serializePath(e, t, n) {
      let r = ``;
      for (let [i, a] of e) {
        if (a === 0) {
          r += i;
          continue;
        }
        let e = t?.[i];
        if (e === void 0) {
          if (g(n.byName, i) && n.byName[i][2] === 33)
            throw Error(`No value provided for input HTTP label: ${i}.`);
          r += `{${i}${a === 2 ? `+` : ``}}`;
        } else r += a === 2 ? e.split(`/`).map(jn).join(`/`) : jn(e);
      }
      return r;
    }
    async deserializeResponse(e, t, n) {
      let r = this.deserializer,
        i = typeof r.readCodec == `function` ? r : void 0,
        a = Zn.of(e.output),
        o = a.getHttpBindings().response,
        s = {};
      if (n.statusCode >= 300) {
        let i = await An(n.body, t);
        throw (
          (i.byteLength > 0 && Object.assign(s, await r.read(15, i)),
          await this.handleError(e, t, n, s, this.deserializeMetadata(n)),
          Error(
            `@smithy/core/protocols - HTTP Protocol error handler failed to throw.`
          ))
        );
      }
      let c = await this.deserializeHttpMessage(a, t, n, s);
      if (c.length) {
        let e = await An(n.body, t);
        if (e.byteLength > 0) {
          let t = await (i
            ? i.readCodec(o.syntheticBodySchema, e)
            : r.read(o.syntheticBodySchema, e));
          for (let e of c) t[e] != null && (s[e] = t[e]);
        }
      } else o.bindings.payload || (await An(n.body, t));
      return (s.$metadata = this.deserializeMetadata(n)), s;
    }
    async deserializeHttpMessage(e, t, n, r, i) {
      let a = r instanceof Set ? i : r,
        o = this.deserializer,
        s = typeof o.readCodec == `function` ? o : void 0,
        c = Zn.of(e),
        {
          bodyMemberNames: l,
          bindings: { payload: u, statusCode: d, headers: f, prefixHeaders: p }
        } = c.getHttpBindings().response,
        m = n.headers;
      if (u) {
        let [e, r] = u,
          [i, l] = r,
          d = (l >> 11) & 3;
        if (d)
          a[e] =
            d === 2
              ? await this.deserializeEventStream({
                  response: n,
                  responseSchema: c
                })
              : Tn(n.body);
        else if (n.body) {
          let c = await An(n.body, t);
          c.byteLength > 0 &&
            (a[e] = await (s ? s.readPayload(r, c) : o.read(i, c)));
        }
      }
      for (let e in m) {
        if (!g(m, e)) continue;
        let t = e.toLowerCase(),
          n = m[e];
        t !== e && (delete m[e], (m[t] = n));
        let r = g(f, t) ? f[t] : void 0;
        if (!r) continue;
        let [i, [c, l, u], , d] = r;
        if (u) {
          let e = (l >> 16) & 1 ? St(n, `,`, 2) : Ct(n),
            t = [];
          for (let n of e)
            t.push(
              s
                ? s.readHttpBinding(u, n.trim(), 38)
                : await o.read([u[0], { httpHeader: d }], n.trim())
            );
          a[i] = t;
        } else a[i] = s ? s.readHttpBinding(r[1], n, 38) : await o.read(c, n);
      }
      for (let [e, [, , t], , n] of p) {
        a[e] = {};
        for (let r in m) {
          if (!g(m, r) || !r.startsWith(n)) continue;
          let i = m[r];
          a[e][r.slice(n.length)] = s
            ? s.readHttpBinding(t, i, 38)
            : await o.read([t[0], { httpHeader: r }], i);
        }
      }
      return d && (a[d[0]] = n.statusCode), l;
    }
  },
  sr = class extends ir {
    settings;
    constructor(e) {
      super(), (this.settings = e);
    }
    read(e, t) {
      let n = Zn.of(e),
        r = n.getMergedTraits(),
        i = n.getHttpBindingLocation(r);
      return this.readHttpBinding(n.getHttpBindingValue(i, r), t, i);
    }
    readHttpBinding([e, t, n], r, i) {
      let a = t & 255;
      if ((a & 192) == 64)
        return (
          (n ??= e.getHttpBindingCollectionValue(i)),
          Ct(r).map((e) => this.readHttpBinding(n, e, i))
        );
      switch (a) {
        case 21:
        case 42:
          return (this.serdeContext?.base64Decoder ?? me)(r);
        case 4:
        case 5:
        case 6:
        case 7: {
          let e = this.settings.httpBindings ? (t >> 14) & 3 : 0;
          switch (
            this.settings.timestampFormat.useTrait && a > 4
              ? a
              : e
                ? e + 4
                : this.settings.timestampFormat.default
          ) {
            case 5:
              return yt(r);
            case 6:
              return bt(r);
            case 7:
              return vt(r);
            default:
              return (
                console.warn(
                  `Missing timestamp format, parsing value with Date constructor:`,
                  r
                ),
                new Date(r)
              );
          }
        }
        case 0: {
          let e = (t >> 8) & 3;
          if (!e) return r;
          let n = r;
          return (
            (i & 6) == 6 &&
              (n = (this.serdeContext?.utf8Encoder ?? _e)(
                (this.serdeContext?.base64Decoder ?? me)(n)
              )),
            e === 2 ? at.from(n) : n
          );
        }
        case 1:
          return Number(r);
        case 2:
          return r.toLowerCase() === `true`;
        case 17:
          return BigInt(r);
        case 19:
          return new Tt(r, `bigDecimal`);
        default:
          return r;
      }
    }
  },
  cr = class extends ir {
    codecDeserializer;
    stringDeserializer;
    constructor(e, t) {
      super(),
        (this.codecDeserializer = e),
        (this.stringDeserializer = new sr(t));
    }
    setSerdeContext(e) {
      this.stringDeserializer.setSerdeContext(e),
        this.codecDeserializer.setSerdeContext(e),
        (this.serdeContext = e);
    }
    read(e, t) {
      let n = Zn.of(e),
        r = n.getMergedTraits();
      if (r.httpHeader || r.httpResponseCode) {
        let e = n.getHttpBindingValue(38, r);
        return this.readHttpBinding(e, t, 38);
      }
      return r.httpPayload
        ? this.readPayload(n.getHttpBindingValue(36, r), t)
        : this.readCodec(n, t);
    }
    readHttpBinding(e, t, n) {
      let r =
        typeof t == `string` ? t : (this.serdeContext?.utf8Encoder ?? _e)(t);
      return this.stringDeserializer.readHttpBinding(e, r, n);
    }
    readPayload([e, t], n) {
      let r = t & 255;
      return r === 21 || r === 42
        ? typeof n == `string`
          ? (this.serdeContext?.utf8Decoder ?? h)(n)
          : n
        : r === 0
          ? typeof n == `string`
            ? n
            : (this.serdeContext?.utf8Encoder ?? _e)(n)
          : this.readCodec(e, n);
    }
    readCodec(e, t) {
      return this.codecDeserializer.read(e, t);
    }
  },
  lr = class extends ir {
    settings;
    stringBuffer = ``;
    constructor(e) {
      super(), (this.settings = e);
    }
    write(e, t) {
      let n = Zn.of(e),
        r = n.getMergedTraits(),
        i = n.getHttpBindingLocation(r);
      this.writeHttpBinding(n.getHttpBindingValue(i, r), t, i);
    }
    writeHttpBinding([e, t, n], r, i) {
      let a = t & 255;
      switch (typeof r) {
        case `object`:
          if (r === null) {
            this.stringBuffer = `null`;
            return;
          }
          if (a >= 4 && a <= 7) {
            if (!(r instanceof Date))
              throw Error(
                `@smithy/core/protocols - received non-Date value ${r} when schema expected Date in ${e.getName(
                  !0
                )}`
              );
            let n = this.settings.httpBindings ? (t >> 14) & 3 : 0;
            switch (
              this.settings.timestampFormat.useTrait && a > 4
                ? a
                : n
                  ? n + 4
                  : this.settings.timestampFormat.default
            ) {
              case 5:
                this.stringBuffer = r.toISOString().replace(`.000Z`, `Z`);
                break;
              case 6:
                this.stringBuffer = Ue(r);
                break;
              case 7:
                this.stringBuffer = String(r.getTime() / 1e3);
                break;
              default:
                console.warn(
                  `Missing timestamp format, using epoch seconds`,
                  r
                ),
                  (this.stringBuffer = String(r.getTime() / 1e3));
            }
            return;
          }
          if ((a === 21 || a === 42) && `byteLength` in r) {
            this.stringBuffer = (this.serdeContext?.base64Encoder ?? he)(r);
            return;
          }
          if ((a & 192) == 64 && Array.isArray(r)) {
            n ??= e.getHttpBindingCollectionValue(i);
            let t = n[1] & 255,
              a = t >= 4 && t <= 7,
              o = ``;
            for (let e of r) {
              this.writeHttpBinding(n, e, i);
              let t = this.flush();
              o && (o += `, `), (o += a ? t : ot(t));
            }
            this.stringBuffer = o;
            return;
          }
          this.stringBuffer = JSON.stringify(r, null, 2);
          break;
        case `string`:
          let o = (t >> 8) & 3,
            s = r;
          if ((o === 2 && (s = at.from(s)), o && (i & 6) == 6)) {
            this.stringBuffer = (this.serdeContext?.base64Encoder ?? he)(
              s.toString()
            );
            return;
          }
          this.stringBuffer = r;
          break;
        default:
          this.stringBuffer = (t >> 10) & 1 ? kn() : String(r);
      }
    }
    flush() {
      let e = this.stringBuffer;
      return (this.stringBuffer = ``), e;
    }
  },
  ur = class {
    codecSerializer;
    stringSerializer;
    buffer;
    constructor(e, t, n = new lr(t)) {
      (this.codecSerializer = e), (this.stringSerializer = n);
    }
    setSerdeContext(e) {
      this.codecSerializer.setSerdeContext(e),
        this.stringSerializer.setSerdeContext(e);
    }
    write(e, t) {
      let n = Zn.of(e),
        r = n.getMergedTraits();
      if (r.httpHeader || r.httpLabel || r.httpQuery) {
        let e = n.getHttpBindingLocation(r);
        this.writeHttpBinding(n.getHttpBindingValue(e, r), t, e);
      } else this.writeCodec(n, t);
    }
    writeHttpBinding(e, t, n) {
      this.stringSerializer.writeHttpBinding(e, t, n),
        (this.buffer = this.stringSerializer.flush());
    }
    writeCodec(e, t) {
      this.codecSerializer.write(e, t);
    }
    flush() {
      if (this.buffer !== void 0) {
        let e = this.buffer;
        return (this.buffer = void 0), e;
      }
      return this.codecSerializer.flush();
    }
  };
function dr(e, t) {
  if (t.timestampFormat.useTrait) {
    let t = e.getSchema();
    if (t === 5 || t === 6 || t === 7) return t;
  }
  let {
    httpLabel: n,
    httpPrefixHeaders: r,
    httpHeader: i,
    httpQuery: a
  } = e.getMergedTraits();
  return (
    (t.httpBindings
      ? typeof r == `string` || i
        ? 6
        : a || n
          ? 5
          : void 0
      : void 0) ?? t.timestampFormat.default
  );
}
var fr = (e) => (
    e.logger &&
      e.logger.constructor?.name !== `NoOpLogger` &&
      e.requestHandler?.updateHttpClientConfig?.(
        Symbol.for(`logger`),
        e.logger
      ),
    e.defaultSocketTimeout &&
      e.requestHandler?.updateHttpClientConfig?.(
        Symbol.for(`@smithy/defaultSocketTimeout`),
        e.defaultSocketTimeout
      ),
    {
      setHttpHandler(t) {
        e.requestHandler = t;
      },
      httpHandler() {
        return e.requestHandler;
      },
      updateHttpClientConfig(t, n) {
        e.requestHandler?.updateHttpClientConfig(t, n);
      },
      httpHandlerConfigs() {
        return e.requestHandler.httpHandlerConfigs();
      }
    }
  ),
  pr = (e) => ({ requestHandler: e.httpHandler() }),
  mr = `content-length`;
function hr(e) {
  return (t) => async (n) => {
    let r = n.request;
    if (s.isInstance(r)) {
      let { body: t, headers: n } = r;
      if (
        t &&
        Object.keys(n)
          .map((e) => e.toLowerCase())
          .indexOf(mr) === -1
      )
        try {
          let n = e(t);
          n != null && (r.headers = { ...r.headers, [mr]: String(n) });
        } catch {}
    }
    return t({ ...n, request: r });
  };
}
var gr = {
    step: `build`,
    tags: [`SET_CONTENT_LENGTH`, `CONTENT_LENGTH`],
    name: `contentLengthMiddleware`,
    override: !0
  },
  _r = (e) => ({
    applyToStack: (t) => {
      t.add(hr(e.bodyLengthChecker), gr);
    }
  });
function vr(e) {
  return e;
}
var yr = (e) => (t) => async (n) => {
    if (!s.isInstance(n.request)) return t(n);
    let { request: r } = n,
      { handlerProtocol: i = `` } = e.requestHandler.metadata || {};
    if (i.indexOf(`h2`) >= 0 && !r.headers[`:authority`])
      delete r.headers.host,
        (r.headers[`:authority`] = r.hostname + (r.port ? `:` + r.port : ``));
    else if (!r.headers.host) {
      let e = r.hostname;
      r.port != null && (e += `:${r.port}`), (r.headers.host = e);
    }
    return t(n);
  },
  br = {
    name: `hostHeaderMiddleware`,
    step: `build`,
    priority: `low`,
    tags: [`HOST`],
    override: !0
  },
  xr = (e) => ({
    applyToStack: (t) => {
      t.add(yr(e), br);
    }
  }),
  Sr = (e, t) => {
    let n = [];
    if ((e && n.push(e), t)) for (let e of t) n.push(e);
    return n;
  },
  Cr = (e, t) =>
    `${e || `anonymous`}${t && t.length > 0 ? ` (a.k.a. ${t.join(`,`)})` : ``}`,
  wr = () => {
    let e = [],
      t = [],
      n = !1,
      r = new Set(),
      i = (e) =>
        e.sort(
          (e, t) =>
            Tr[t.step] - Tr[e.step] ||
            Er[t.priority || `normal`] - Er[e.priority || `normal`]
        ),
      a = (n) => {
        let i = !1,
          a = (e) => {
            let t = Sr(e.name, e.aliases);
            if (t.includes(n)) {
              i = !0;
              for (let e of t) r.delete(e);
              return !1;
            }
            return !0;
          };
        return (e = e.filter(a)), (t = t.filter(a)), i;
      },
      o = (n) => {
        let i = !1,
          a = (e) => {
            if (e.middleware === n) {
              i = !0;
              for (let t of Sr(e.name, e.aliases)) r.delete(t);
              return !1;
            }
            return !0;
          };
        return (e = e.filter(a)), (t = t.filter(a)), i;
      },
      s = (n) => (
        e.forEach((e) => {
          n.add(e.middleware, { ...e });
        }),
        t.forEach((e) => {
          n.addRelativeTo(e.middleware, { ...e });
        }),
        n.identifyOnResolve?.(u.identifyOnResolve()),
        n
      ),
      c = (e) => {
        let t = [];
        return (
          e.before.forEach((e) => {
            e.before.length === 0 && e.after.length === 0
              ? t.push(e)
              : t.push(...c(e));
          }),
          t.push(e),
          e.after.reverse().forEach((e) => {
            e.before.length === 0 && e.after.length === 0
              ? t.push(e)
              : t.push(...c(e));
          }),
          t
        );
      },
      l = (n = !1) => {
        let r = [],
          a = [],
          o = {};
        return (
          e.forEach((e) => {
            let t = { ...e, before: [], after: [] };
            for (let e of Sr(t.name, t.aliases)) o[e] = t;
            r.push(t);
          }),
          t.forEach((e) => {
            let t = { ...e, before: [], after: [] };
            for (let e of Sr(t.name, t.aliases)) o[e] = t;
            a.push(t);
          }),
          a.forEach((e) => {
            if (e.toMiddleware) {
              let t = o[e.toMiddleware];
              if (t === void 0) {
                if (n) return;
                throw Error(
                  `${e.toMiddleware} is not found when adding ${Cr(
                    e.name,
                    e.aliases
                  )} middleware ${e.relation} ${e.toMiddleware}`
                );
              }
              e.relation === `after` && t.after.push(e),
                e.relation === `before` && t.before.push(e);
            }
          }),
          i(r)
            .map(c)
            .reduce((e, t) => (e.push(...t), e), [])
        );
      },
      u = {
        add: (t, n = {}) => {
          let { name: i, override: a, aliases: o } = n,
            s = { step: `initialize`, priority: `normal`, middleware: t, ...n },
            c = Sr(i, o);
          if (c.length > 0) {
            if (c.some((e) => r.has(e))) {
              if (!a) throw Error(`Duplicate middleware name '${Cr(i, o)}'`);
              for (let t of c) {
                let n = e.findIndex(
                  (e) => e.name === t || e.aliases?.some((e) => e === t)
                );
                if (n === -1) continue;
                let r = e[n];
                if (r.step !== s.step || s.priority !== r.priority)
                  throw Error(
                    `"${Cr(r.name, r.aliases)}" middleware with ${
                      r.priority
                    } priority in ${r.step} step cannot be overridden by "${Cr(
                      i,
                      o
                    )}" middleware with ${s.priority} priority in ${
                      s.step
                    } step.`
                  );
                e.splice(n, 1);
              }
            }
            for (let e of c) r.add(e);
          }
          e.push(s);
        },
        addRelativeTo: (e, n) => {
          let { name: i, override: a, aliases: o } = n,
            s = { middleware: e, ...n },
            c = Sr(i, o);
          if (c.length > 0) {
            if (c.some((e) => r.has(e))) {
              if (!a) throw Error(`Duplicate middleware name '${Cr(i, o)}'`);
              for (let e of c) {
                let n = t.findIndex(
                  (t) => t.name === e || t.aliases?.some((t) => t === e)
                );
                if (n === -1) continue;
                let r = t[n];
                if (
                  r.toMiddleware !== s.toMiddleware ||
                  r.relation !== s.relation
                )
                  throw Error(
                    `"${Cr(r.name, r.aliases)}" middleware ${r.relation} "${
                      r.toMiddleware
                    }" middleware cannot be overridden by "${Cr(
                      i,
                      o
                    )}" middleware ${s.relation} "${
                      s.toMiddleware
                    }" middleware.`
                  );
                t.splice(n, 1);
              }
            }
            for (let e of c) r.add(e);
          }
          t.push(s);
        },
        clone: () => s(wr()),
        use: (e) => {
          e.applyToStack(u);
        },
        remove: (e) => (typeof e == `string` ? a(e) : o(e)),
        removeByTag: (n) => {
          let i = !1,
            a = (e) => {
              let { tags: t, name: a, aliases: o } = e;
              if (t && t.includes(n)) {
                let e = Sr(a, o);
                for (let t of e) r.delete(t);
                return (i = !0), !1;
              }
              return !0;
            };
          return (e = e.filter(a)), (t = t.filter(a)), i;
        },
        concat: (e) => {
          let t = s(wr());
          return (
            t.use(e),
            t.identifyOnResolve(
              n || t.identifyOnResolve() || (e.identifyOnResolve?.() ?? !1)
            ),
            t
          );
        },
        applyToStack: s,
        identify: () =>
          l(!0).map((e) => {
            let t = e.step ?? e.relation + ` ` + e.toMiddleware;
            return Cr(e.name, e.aliases) + ` - ` + t;
          }),
        identifyOnResolve(e) {
          return typeof e == `boolean` && (n = e), n;
        },
        resolve: (e, t) => {
          for (let n of l()
            .map((e) => e.middleware)
            .reverse())
            e = n(e, t);
          return n && console.log(u.identify()), e;
        }
      };
    return u;
  },
  Tr = {
    initialize: 5,
    serialize: 4,
    build: 3,
    finalizeRequest: 2,
    deserialize: 1
  },
  Er = { high: 3, normal: 2, low: 1 },
  Dr = (e) => () => Promise.reject(e),
  Or = () => {
    let e = new WeakSet();
    return (t, n) => {
      if (typeof n == `object` && n) {
        if (e.has(n)) return `[Circular]`;
        e.add(n);
      }
      return n;
    };
  },
  kr = (e) => new Promise((t) => setTimeout(t, e * 1e3)),
  Ar = { minDelay: 2, maxDelay: 120 },
  jr;
(function (e) {
  (e.ABORTED = `ABORTED`),
    (e.FAILURE = `FAILURE`),
    (e.SUCCESS = `SUCCESS`),
    (e.RETRY = `RETRY`),
    (e.TIMEOUT = `TIMEOUT`);
})((jr ||= {}));
var Mr = (e) => {
    if (e.state === jr.ABORTED) {
      let t = Error(
        `${JSON.stringify({ ...e, reason: `Request was aborted` }, Or())}`
      );
      throw ((t.name = `AbortError`), t);
    }
    if (e.state === jr.TIMEOUT) {
      let t = Error(
        `${JSON.stringify({ ...e, reason: `Waiter has timed out` }, Or())}`
      );
      throw ((t.name = `TimeoutError`), t);
    }
    if (e.state !== jr.SUCCESS) throw Error(`${JSON.stringify(e, Or())}`);
    return e;
  },
  Nr = async (
    {
      minDelay: e,
      maxDelay: t,
      maxWaitTime: n,
      abortController: r,
      client: i,
      abortSignal: a
    },
    o,
    s
  ) => {
    let c = {},
      [l, u] = [e * 1e3, t * 1e3],
      d = 0,
      f = Date.now() + n * 1e3,
      p = Date.now() + 6e4,
      m = !1;
    for (;;) {
      if (d > 0) {
        let e = Ir(l, u, d, f);
        if (r?.signal?.aborted || a?.aborted) {
          let e = `AbortController signal aborted.`;
          return (
            (c[e] |= 0),
            (c[e] += 1),
            { state: jr.ABORTED, observedResponses: c }
          );
        }
        if (Date.now() + e > f)
          return { state: jr.TIMEOUT, observedResponses: c };
        await kr(e / 1e3);
      }
      let { state: e, reason: t } = await s(i, o);
      if (t) {
        let e = Fr(t);
        (c[e] |= 0), (c[e] += 1);
      }
      if (e !== jr.RETRY)
        return { state: e, reason: t, final: t, observedResponses: c };
      (d += 1), !m && Date.now() >= p && (Pr(c, i), (m = !0));
    }
  },
  Pr = (e = {}, t) => {
    let n = Object.keys(e),
      r = 0,
      i = 0;
    for (let t of n) {
      let n = e[t] | 0;
      (r = Math.max(n, r)), t.startsWith(`403:`) && (i += n);
    }
    let a = t?.config?.logger,
      o =
        typeof a?.warn == `function` &&
        !a.constructor?.name?.includes?.(`NoOpLogger`)
          ? a
          : console;
    (i >= 3 || n[n.length - 1]?.startsWith(`403:`)) &&
      o.warn(
        `@smithy/util-waiter WARN - 403 status code encountered during waiter polling.`
      );
  },
  Fr = (e) => {
    let t = e?.$response?.statusCode ?? e?.$metadata?.httpStatusCode;
    return e?.$responseBodyText
      ? `${t ? t + `: ` : ``}Deserialization error for body: ${
          e.$responseBodyText
        }`
      : t
        ? e?.$response || e?.message
          ? `${t ?? `Unknown`}: ${e?.message}`
          : `${t}: OK`
        : String(e?.message ?? JSON.stringify(e, Or()) ?? `Unknown`);
  },
  Ir = (e, t, n, r) => {
    if (n > Math.log(t / e) / Math.log(2) + 1) return t;
    let i = e * 2 ** (n - 1),
      a = Lr(e, Math.min(i, t));
    if (Date.now() + a > r) {
      let e = r - Date.now();
      return Math.max(0, e - 500);
    }
    return a;
  },
  Lr = (e, t) => e + Math.random() * (t - e),
  Rr = (e) => {
    if (e.maxWaitTime <= 0)
      throw Error(`WaiterConfiguration.maxWaitTime must be greater than 0`);
    if (e.minDelay <= 0)
      throw Error(`WaiterConfiguration.minDelay must be greater than 0`);
    if (e.maxDelay <= 0)
      throw Error(`WaiterConfiguration.maxDelay must be greater than 0`);
    if (e.maxWaitTime <= e.minDelay)
      throw Error(
        `WaiterConfiguration.maxWaitTime [${e.maxWaitTime}] must be greater than WaiterConfiguration.minDelay [${e.minDelay}] for this waiter`
      );
    if (e.maxDelay < e.minDelay)
      throw Error(
        `WaiterConfiguration.maxDelay [${e.maxDelay}] must be greater than WaiterConfiguration.minDelay [${e.minDelay}] for this waiter`
      );
  },
  zr = (e) => {
    let t;
    return {
      clearListener() {
        typeof e.removeEventListener == `function` &&
          e.removeEventListener(`abort`, t);
      },
      aborted: new Promise((n) => {
        (t = () => n({ state: jr.ABORTED })),
          typeof e.addEventListener == `function`
            ? e.addEventListener(`abort`, t)
            : (e.onabort = t);
      })
    };
  },
  Br = async (e, t, n) => {
    let r = { ...Ar, ...e };
    Rr(r);
    let i = [Nr(r, t, n)],
      a = [];
    if (e.abortSignal) {
      let { aborted: t, clearListener: n } = zr(e.abortSignal);
      a.push(n), i.push(t);
    }
    if (e.abortController?.signal) {
      let { aborted: t, clearListener: n } = zr(e.abortController.signal);
      a.push(n), i.push(t);
    }
    return Promise.race(i).then((e) => {
      for (let e of a) e();
      return e;
    });
  },
  Vr = class {
    config;
    middlewareStack = wr();
    initConfig;
    handlers;
    constructor(e) {
      this.config = e;
      let { protocol: t, protocolSettings: n } = e;
      n && typeof t == `function` && (e.protocol = new t(n));
    }
    send(e, t, n) {
      let r = typeof t == `function` ? void 0 : t,
        i = typeof t == `function` ? t : n,
        a = r === void 0 && this.config.cacheMiddleware === !0,
        o;
      if (a) {
        this.handlers ||= new WeakMap();
        let t = this.handlers;
        t.has(e.constructor)
          ? (o = t.get(e.constructor))
          : ((o = e.resolveMiddleware(this.middlewareStack, this.config, r)),
            t.set(e.constructor, o));
      } else
        delete this.handlers,
          (o = e.resolveMiddleware(this.middlewareStack, this.config, r));
      if (i)
        o(e)
          .then(
            (e) => i(null, e.output),
            (e) => i(e)
          )
          .catch(() => {});
      else return o(e).then((e) => e.output);
    }
    destroy() {
      this.config?.requestHandler?.destroy?.(), delete this.handlers;
    }
  },
  Hr = `***SensitiveInformation***`;
function Ur(e, t) {
  if (t == null) return t;
  let n = Gn.of(e);
  if (n.getMergedTraits().sensitive) return Hr;
  if (n.isListSchema()) {
    let e = n.getValueSchema();
    if (e.getMergedTraits().sensitive) return Hr;
    if (Array.isArray(t)) return t.map((t) => Ur(e, t));
  } else if (n.isMapSchema()) {
    let e = n.getValueSchema();
    if (
      n.getKeySchema().getMergedTraits().sensitive ||
      e.getMergedTraits().sensitive
    )
      return Hr;
    if (typeof t == `object`)
      return Object.fromEntries(
        Object.entries(t).map(([t, n]) => [t, Ur(e, n)])
      );
  } else if (n.isStructSchema() && typeof t == `object`) {
    let e = t,
      r = {};
    for (let [t, i] of n.structIterator()) e[t] != null && (r[t] = Ur(i, e[t]));
    return r;
  }
  return t;
}
var Wr = Symbol.for(`@smithy/op-event-stream`),
  Gr = class {
    middlewareStack = wr();
    schema;
    static classBuilder() {
      return new Kr();
    }
    resolveMiddlewareWithContext(
      e,
      t,
      n,
      {
        middlewareFn: i,
        clientName: a,
        commandName: o,
        inputFilterSensitiveLog: s,
        outputFilterSensitiveLog: c,
        smithyContext: l,
        additionalContext: u,
        CommandCtor: d
      }
    ) {
      for (let r of i.bind(this)(d, e, t, n)) this.middlewareStack.use(r);
      let f = e.concat(this.middlewareStack),
        { logger: p } = t,
        m = u[r],
        h = {
          logger: p,
          clientName: a,
          commandName: o,
          inputFilterSensitiveLog: s,
          outputFilterSensitiveLog: c,
          ...u,
          [r]: {
            ...m,
            commandInstance: this,
            ...l,
            ...(n?.metricsRecorder === void 0
              ? {}
              : { metricsRecorder: n.metricsRecorder }),
            ...(n?.abortSignal === void 0 ? {} : { abortSignal: n.abortSignal })
          }
        },
        { requestHandler: ee } = t,
        g = n ?? {};
      g.metricsRecorder && ((g = { ...g }), delete g.metricsRecorder);
      let te,
        ne = this.schema,
        re = ne?.[Wr];
      if (re !== void 0) te = re;
      else if (ne && Array.isArray(ne) && ne[0] === 9) {
        let [, , , , e, t] = ne;
        te = ne[Wr] = !!(
          Gn.of(e).getEventStreamMember() || Gn.of(t).getEventStreamMember()
        );
      }
      return (
        te && (g = { isEventStream: te, ...g }),
        f.resolve((e) => ee.handle(e.request, g), h)
      );
    }
  },
  Kr = class {
    _init = () => {};
    _ep = {};
    _middlewareFn = () => [];
    _commandName = ``;
    _clientName = ``;
    _additionalContext = {};
    _smithyContext = {};
    _inputFilterSensitiveLog = void 0;
    _outputFilterSensitiveLog = void 0;
    _serializer = null;
    _deserializer = null;
    _operationSchema;
    init(e) {
      this._init = e;
    }
    ep(e) {
      return (this._ep = e), this;
    }
    m(e) {
      return (this._middlewareFn = e), this;
    }
    s(e, t, n = {}) {
      return (this._smithyContext = { service: e, operation: t, ...n }), this;
    }
    c(e = {}) {
      return (this._additionalContext = e), this;
    }
    n(e, t) {
      return (this._clientName = e), (this._commandName = t), this;
    }
    f(e = (e) => e, t = (e) => e) {
      return (
        (this._inputFilterSensitiveLog = e),
        (this._outputFilterSensitiveLog = t),
        this
      );
    }
    ser(e) {
      return (this._serializer = e), this;
    }
    de(e) {
      return (this._deserializer = e), this;
    }
    sc(e) {
      return (
        (this._operationSchema = e),
        (this._smithyContext.operationSchema = e),
        this
      );
    }
    build() {
      let e = this,
        t;
      return (t = class extends Gr {
        input;
        static getEndpointParameterInstructions() {
          return e._ep;
        }
        constructor(...[t]) {
          super(),
            (this.input = t ?? {}),
            e._init(this),
            (this.schema = e._operationSchema);
        }
        resolveMiddleware(n, r, i) {
          let a = e._operationSchema,
            o = a?.[4] ?? a?.input,
            s = a?.[5] ?? a?.output;
          return this.resolveMiddlewareWithContext(n, r, i, {
            CommandCtor: t,
            middlewareFn: e._middlewareFn,
            clientName: e._clientName,
            commandName: e._commandName,
            inputFilterSensitiveLog:
              e._inputFilterSensitiveLog ?? (a ? Ur.bind(null, o) : (e) => e),
            outputFilterSensitiveLog:
              e._outputFilterSensitiveLog ?? (a ? Ur.bind(null, s) : (e) => e),
            smithyContext: e._smithyContext,
            additionalContext: e._additionalContext
          });
        }
        serialize = e._serializer;
        deserialize = e._deserializer;
      });
    }
  },
  qr = (e, t, n) => {
    for (let [n, r] of Object.entries(e)) {
      let e = async function (e, t, n) {
          let i = new r(e);
          if (typeof t == `function`) this.send(i, t);
          else if (typeof n == `function`) {
            if (typeof t != `object`)
              throw Error(`Expected http options but got ${typeof t}`);
            this.send(i, t || {}, n);
          } else return this.send(i, t);
        },
        i = (n[0].toLowerCase() + n.slice(1)).replace(/Command$/, ``);
      t.prototype[i] = e;
    }
    let { paginators: r = {}, waiters: i = {} } = n ?? {};
    for (let [e, n] of Object.entries(r))
      t.prototype[e] === void 0 &&
        (t.prototype[e] = function (e = {}, t, ...r) {
          return n({ ...t, client: this }, e, ...r);
        });
    for (let [e, n] of Object.entries(i))
      t.prototype[e] === void 0 &&
        (t.prototype[e] = async function (e = {}, t, ...r) {
          let i = t;
          return (
            typeof t == `number` && (i = { maxWaitTime: t }),
            n({ ...i, client: this }, e, ...r)
          );
        });
  },
  Jr = class e extends Error {
    static shapeId = `smithy.ts.sdk.synthetic.nonamespace.client#ServiceException`;
    $fault;
    $response;
    $retryable;
    $metadata;
    constructor(e) {
      super(e.message),
        Object.setPrototypeOf(
          this,
          Object.getPrototypeOf(this).constructor.prototype
        ),
        (this.name = e.name),
        (this.$fault = e.$fault),
        (this.$metadata = e.$metadata);
    }
    static isInstance(t) {
      if (!t) return !1;
      let n = t;
      return (
        e.prototype.isPrototypeOf(n) ||
        (!!n.$fault &&
          !!n.$metadata &&
          (n.$fault === `client` || n.$fault === `server`))
      );
    }
    static [Symbol.hasInstance](t) {
      if (!t) return !1;
      let n = t;
      if (this === e) return e.isInstance(t);
      if (e.isInstance(t)) {
        if (this.prototype.isPrototypeOf(t)) return !0;
        let r = Object.prototype.hasOwnProperty.call(this, `shapeId`)
            ? this.shapeId
            : void 0,
          i = !1;
        if (r) {
          let t = Object.getPrototypeOf(n);
          for (; t && t !== Object.prototype; ) {
            let n = t.constructor,
              a =
                n !== e && Object.prototype.hasOwnProperty.call(n, `shapeId`)
                  ? n?.shapeId
                  : void 0;
            if (a && ((i = !0), a === r)) return !0;
            t = Object.getPrototypeOf(t);
          }
        }
        if (r && i) return !1;
        let a = this.name;
        if (a && a.length >= 6) {
          if (n.name === a) return !0;
          let e = Object.getPrototypeOf(n);
          for (; e && e !== Object.prototype; ) {
            let t = e.constructor?.name;
            if (t && t !== `Error` && t === a) return !0;
            e = Object.getPrototypeOf(e);
          }
        }
      }
      return !1;
    }
  },
  Yr = (e, t = {}) => (
    Object.entries(t)
      .filter(([, e]) => e !== void 0)
      .forEach(([t, n]) => {
        (e[t] == null || e[t] === ``) && (e[t] = n);
      }),
    (e.message = e.message || e.Message || `UnknownError`),
    delete e.Message,
    e
  ),
  Xr = (e) => {
    switch (e) {
      case `standard`:
        return { retryMode: `standard`, connectionTimeout: 3100 };
      case `in-region`:
        return { retryMode: `standard`, connectionTimeout: 1100 };
      case `cross-region`:
        return { retryMode: `standard`, connectionTimeout: 3100 };
      case `mobile`:
        return { retryMode: `standard`, connectionTimeout: 3e4 };
      default:
        return {};
    }
  },
  Zr = Object.values(xe),
  Qr = (e) => {
    let t = [];
    for (let n in xe) {
      if (!g(xe, n)) continue;
      let r = xe[n];
      e[r] !== void 0 &&
        t.push({ algorithmId: () => r, checksumConstructor: () => e[r] });
    }
    for (let [n, r] of Object.entries(e.checksumAlgorithms ?? {}))
      t.push({ algorithmId: () => n, checksumConstructor: () => r });
    return {
      addChecksumAlgorithm(n) {
        e.checksumAlgorithms = e.checksumAlgorithms ?? {};
        let r = n.algorithmId(),
          i = n.checksumConstructor();
        Zr.includes(r)
          ? (e.checksumAlgorithms[r.toUpperCase()] = i)
          : (e.checksumAlgorithms[r] = i),
          t.push(n);
      },
      checksumAlgorithms() {
        return t;
      }
    };
  },
  $r = (e) => {
    let t = {};
    return (
      e.checksumAlgorithms().forEach((e) => {
        let n = e.algorithmId();
        Zr.includes(n) && (t[n] = e.checksumConstructor());
      }),
      t
    );
  },
  ei = (e) => ({
    setRetryStrategy(t) {
      e.retryStrategy = t;
    },
    retryStrategy() {
      return e.retryStrategy;
    }
  }),
  ti = (e) => {
    let t = {};
    return (t.retryStrategy = e.retryStrategy()), t;
  },
  ni = (e) => Object.assign(Qr(e), ei(e)),
  ri = (e) => Object.assign($r(e), ti(e)),
  ii = (e) => {
    let t = `#text`;
    for (let n in e)
      g(e, n) &&
        (e[n][t] === void 0
          ? typeof e[n] == `object` && e[n] !== null && (e[n] = ii(e[n]))
          : (e[n] = e[n][t]));
    return e;
  },
  ai = class {
    trace() {}
    debug() {}
    info() {}
    warn() {}
    error() {}
  };
function oi(e, t, n, r) {
  return function (i, a, o, s, c = {}) {
    let l = Object.assign({}, e, i);
    return Gr.classBuilder()
      .ep(l)
      .m(function (e, t, n, i) {
        let o = a.call(this, e, t, n, i);
        return o.unshift(r(n, e.getEndpointParameterInstructions())), o;
      })
      .s(t, o, c)
      .n(n, o.charAt(0).toUpperCase() + o.slice(1) + `Command`)
      .sc(s)
      .build();
  };
}
var si = () => (e, t) => async (n) => {
    try {
      let r = await e(n),
        { logger: i } = t,
        a = i instanceof ai;
      if (i && !a) {
        let {
            clientName: e,
            commandName: a,
            dynamoDbDocumentClientOptions: o = {}
          } = t,
          {
            overrideInputFilterSensitiveLog: s,
            overrideOutputFilterSensitiveLog: c
          } = o,
          l = s ?? t.inputFilterSensitiveLog,
          u = c ?? t.outputFilterSensitiveLog,
          { $metadata: d, ...f } = r.output;
        i.info?.({
          clientName: e,
          commandName: a,
          input: l(n.input),
          output: u(f),
          metadata: d
        });
      }
      return r;
    } catch (e) {
      let {
          clientName: r,
          commandName: i,
          logger: a,
          dynamoDbDocumentClientOptions: o = {}
        } = t,
        { overrideInputFilterSensitiveLog: s } = o,
        c = s ?? t.inputFilterSensitiveLog;
      throw (
        (a?.error?.({
          clientName: r,
          commandName: i,
          input: c(n.input),
          error: e,
          metadata: e.$metadata
        }),
        e)
      );
    }
  },
  ci = {
    name: `loggerMiddleware`,
    tags: [`LOGGER`],
    step: `initialize`,
    override: !0
  },
  li = (e) => ({
    applyToStack: (e) => {
      e.add(si(), ci);
    }
  }),
  ui = (e) => ({ applyToStack: (e) => {} }),
  di = (e, t) => {
    if (!t || t.length === 0) return e;
    let n = [];
    for (let r of t)
      for (let t of e) t.schemeId.split(`#`)[1] === r && n.push(t);
    for (let t of e) n.find(({ schemeId: e }) => e === t.schemeId) || n.push(t);
    return n;
  };
function fi(e) {
  let t = new Map();
  for (let n of e) t.set(n.schemeId, n);
  return t;
}
var pi = (e, t) => (n, r) => async (a) => {
    let o = di(
        e.httpAuthSchemeProvider(
          await t.httpAuthSchemeParametersProvider(e, r, a.input)
        ),
        e.authSchemePreference ? await e.authSchemePreference() : []
      ),
      s = fi(e.httpAuthSchemes),
      c = i(r),
      l = [];
    for (let n of o) {
      let i = s.get(n.schemeId);
      if (!i) {
        l.push(
          `HttpAuthScheme \`${n.schemeId}\` was not enabled for this service.`
        );
        continue;
      }
      let a = i.identityProvider(await t.identityProviderConfigProvider(e));
      if (!a) {
        l.push(
          `HttpAuthScheme \`${n.schemeId}\` did not have an IdentityProvider configured.`
        );
        continue;
      }
      let { identityProperties: o = {}, signingProperties: u = {} } =
        n.propertiesExtractor?.(e, r) || {};
      (n.identityProperties = Object.assign(n.identityProperties || {}, o)),
        (n.signingProperties = Object.assign(n.signingProperties || {}, u)),
        (c.selectedHttpAuthScheme = {
          httpAuthOption: n,
          identity: await a(n.identityProperties),
          signer: i.signer
        });
      break;
    }
    if (!c.selectedHttpAuthScheme)
      throw Error(
        l.join(`
`)
      );
    return n(a);
  },
  mi = {
    step: `serialize`,
    tags: [`HTTP_AUTH_SCHEME`],
    name: `httpAuthSchemeMiddleware`,
    override: !0,
    relation: `before`,
    toMiddleware: `endpointV2Middleware`
  },
  hi = (
    e,
    { httpAuthSchemeParametersProvider: t, identityProviderConfigProvider: n }
  ) => ({
    applyToStack: (r) => {
      r.addRelativeTo(
        pi(e, {
          httpAuthSchemeParametersProvider: t,
          identityProviderConfigProvider: n
        }),
        mi
      );
    }
  }),
  gi = (e) => (e) => {
    throw e;
  },
  _i = (e, t) => {},
  vi = (e) => (e, t) => async (n) => {
    if (!s.isInstance(n.request)) return e(n);
    let r = i(t).selectedHttpAuthScheme;
    if (!r)
      throw Error(`No HttpAuthScheme was selected: unable to sign request`);
    let {
        httpAuthOption: { signingProperties: a = {} },
        identity: o,
        signer: c
      } = r,
      l = await e({ ...n, request: await c.sign(n.request, o, a) }).catch(
        (c.errorHandler || gi)(a)
      );
    return (c.successHandler || _i)(l.response, a), l;
  },
  yi = {
    step: `finalizeRequest`,
    tags: [`HTTP_SIGNING`],
    name: `httpSigningMiddleware`,
    aliases: [`apiKeyMiddleware`, `tokenMiddleware`, `awsAuthMiddleware`],
    override: !0,
    relation: `after`,
    toMiddleware: `retryMiddleware`
  },
  bi = (e) => ({
    applyToStack: (t) => {
      t.addRelativeTo(vi(e), yi);
    }
  }),
  xi = (e) => {
    if (typeof e == `function`) return e;
    let t = Promise.resolve(e);
    return () => t;
  },
  Si = async (e, t, n, r = (e) => e, ...i) => {
    let a = new e(n);
    return (a = r(a) ?? a), await t.send(a, ...i);
  };
function Ci(e, t, n, r, i) {
  return async function* (a, o, ...s) {
    let c = o,
      l = a.startingToken ?? c[n],
      u = !0,
      d;
    for (; u; ) {
      if (((c[n] = l), i && (c[i] = c[i] ?? a.pageSize), a.client instanceof e))
        d = await Si(t, a.client, o, a.withCommand, ...s);
      else throw Error(`Invalid client, expected instance of ${e.name}`);
      yield d;
      let f = l;
      (l = wi(d, r)), (u = !(!l || (a.stopOnSameToken && l === f)));
    }
    return void 0;
  };
}
var wi = (e, t) => {
    let n = e,
      r = t.split(`.`);
    for (let e of r) {
      if (!n || typeof n != `object`) return;
      n = n[e];
    }
    return n;
  },
  Ti = class {
    authSchemes = new Map();
    constructor(e) {
      for (let t in e) {
        if (!g(e, t)) continue;
        let n = e[t];
        n !== void 0 && this.authSchemes.set(t, n);
      }
    }
    getIdentityProvider(e) {
      return this.authSchemes.get(e);
    }
  },
  Ei = ((e) =>
    function (t) {
      return Di(t) && t.expiration.getTime() - Date.now() < e;
    })(3e5),
  Di = (e) => e.expiration !== void 0,
  Oi = (e, t, n) => {
    if (e === void 0) return;
    let r = typeof e == `function` ? e : async () => Promise.resolve(e),
      i,
      a,
      o,
      s = !1,
      c = async (e) => {
        a ||= r(e);
        try {
          (i = await a), (o = !0), (s = !1);
        } finally {
          a = void 0;
        }
        return i;
      };
    return t === void 0
      ? async (e) => ((!o || e?.forceRefresh) && (i = await c(e)), i)
      : async (e) => (
          (!o || e?.forceRefresh) && (i = await c(e)),
          s ? i : n(i) ? (t(i) && (await c(e)), i) : ((s = !0), i)
        );
  };
function ki(e) {
  return e === void 0 || (typeof e == `string` && e.length <= 50);
}
function Ai(e) {
  let t = xi(e.userAgentAppId ?? void 0),
    { customUserAgent: n } = e;
  return Object.assign(e, {
    customUserAgent: typeof n == `string` ? [[n]] : n,
    userAgentAppId: async () => {
      let n = await t();
      if (!ki(n)) {
        let t =
          e.logger?.constructor?.name === `NoOpLogger` || !e.logger
            ? console
            : e.logger;
        typeof n == `string`
          ? n.length > 50 &&
            t?.warn(
              `The provided userAgentAppId exceeds the maximum length of 50 characters.`
            )
          : t?.warn(`userAgentAppId must be a string or undefined.`);
      }
      return n;
    }
  });
}
var ji = {
    partitions: [
      {
        id: `aws`,
        outputs: {
          dnsSuffix: `amazonaws.com`,
          dualStackDnsSuffix: `api.aws`,
          implicitGlobalRegion: `us-east-1`,
          name: `aws`,
          supportsDualStack: !0,
          supportsFIPS: !0
        },
        regionRegex: `^(us|eu|ap|sa|ca|me|af|il|mx)\\-\\w+\\-\\d+$`,
        regions: {
          'af-south-1': { description: `Africa (Cape Town)` },
          'ap-east-1': { description: `Asia Pacific (Hong Kong)` },
          'ap-east-2': { description: `Asia Pacific (Taipei)` },
          'ap-northeast-1': { description: `Asia Pacific (Tokyo)` },
          'ap-northeast-2': { description: `Asia Pacific (Seoul)` },
          'ap-northeast-3': { description: `Asia Pacific (Osaka)` },
          'ap-south-1': { description: `Asia Pacific (Mumbai)` },
          'ap-south-2': { description: `Asia Pacific (Hyderabad)` },
          'ap-southeast-1': { description: `Asia Pacific (Singapore)` },
          'ap-southeast-2': { description: `Asia Pacific (Sydney)` },
          'ap-southeast-3': { description: `Asia Pacific (Jakarta)` },
          'ap-southeast-4': { description: `Asia Pacific (Melbourne)` },
          'ap-southeast-5': { description: `Asia Pacific (Malaysia)` },
          'ap-southeast-6': { description: `Asia Pacific (New Zealand)` },
          'ap-southeast-7': { description: `Asia Pacific (Thailand)` },
          'aws-global': { description: `aws global region` },
          'ca-central-1': { description: `Canada (Central)` },
          'ca-west-1': { description: `Canada West (Calgary)` },
          'eu-central-1': { description: `Europe (Frankfurt)` },
          'eu-central-2': { description: `Europe (Zurich)` },
          'eu-north-1': { description: `Europe (Stockholm)` },
          'eu-south-1': { description: `Europe (Milan)` },
          'eu-south-2': { description: `Europe (Spain)` },
          'eu-west-1': { description: `Europe (Ireland)` },
          'eu-west-2': { description: `Europe (London)` },
          'eu-west-3': { description: `Europe (Paris)` },
          'il-central-1': { description: `Israel (Tel Aviv)` },
          'me-central-1': { description: `Middle East (UAE)` },
          'me-south-1': { description: `Middle East (Bahrain)` },
          'me-west-1': { description: `Middle East (Saudi Arabia)` },
          'mx-central-1': { description: `Mexico (Central)` },
          'sa-east-1': { description: `South America (Sao Paulo)` },
          'sa-west-1': { description: `South America (Chile)` },
          'us-east-1': { description: `US East (N. Virginia)` },
          'us-east-2': { description: `US East (Ohio)` },
          'us-west-1': { description: `US West (N. California)` },
          'us-west-2': { description: `US West (Oregon)` }
        }
      },
      {
        id: `aws-cn`,
        outputs: {
          dnsSuffix: `amazonaws.com.cn`,
          dualStackDnsSuffix: `api.amazonwebservices.com.cn`,
          implicitGlobalRegion: `cn-northwest-1`,
          name: `aws-cn`,
          supportsDualStack: !0,
          supportsFIPS: !0
        },
        regionRegex: `^cn\\-\\w+\\-\\d+$`,
        regions: {
          'aws-cn-global': { description: `aws-cn global region` },
          'cn-north-1': { description: `China (Beijing)` },
          'cn-northwest-1': { description: `China (Ningxia)` }
        }
      },
      {
        id: `aws-eusc`,
        outputs: {
          dnsSuffix: `amazonaws.eu`,
          dualStackDnsSuffix: `api.amazonwebservices.eu`,
          implicitGlobalRegion: `eusc-de-east-1`,
          name: `aws-eusc`,
          supportsDualStack: !0,
          supportsFIPS: !0
        },
        regionRegex: `^eusc\\-(de)\\-\\w+\\-\\d+$`,
        regions: {
          'eusc-de-east-1': {
            description: `AWS European Sovereign Cloud (Germany)`
          }
        }
      },
      {
        id: `aws-iso`,
        outputs: {
          dnsSuffix: `c2s.ic.gov`,
          dualStackDnsSuffix: `api.aws.ic.gov`,
          implicitGlobalRegion: `us-iso-east-1`,
          name: `aws-iso`,
          supportsDualStack: !0,
          supportsFIPS: !0
        },
        regionRegex: `^us\\-iso\\-\\w+\\-\\d+$`,
        regions: {
          'aws-iso-global': { description: `aws-iso global region` },
          'us-iso-east-1': { description: `US ISO East` },
          'us-iso-west-1': { description: `US ISO WEST` }
        }
      },
      {
        id: `aws-iso-b`,
        outputs: {
          dnsSuffix: `sc2s.sgov.gov`,
          dualStackDnsSuffix: `api.aws.scloud`,
          implicitGlobalRegion: `us-isob-east-1`,
          name: `aws-iso-b`,
          supportsDualStack: !0,
          supportsFIPS: !0
        },
        regionRegex: `^us\\-isob\\-\\w+\\-\\d+$`,
        regions: {
          'aws-iso-b-global': { description: `aws-iso-b global region` },
          'us-isob-east-1': { description: `US ISOB East (Ohio)` },
          'us-isob-west-1': { description: `US ISOB West` }
        }
      },
      {
        id: `aws-iso-e`,
        outputs: {
          dnsSuffix: `cloud.adc-e.uk`,
          dualStackDnsSuffix: `api.cloud-aws.adc-e.uk`,
          implicitGlobalRegion: `eu-isoe-west-1`,
          name: `aws-iso-e`,
          supportsDualStack: !0,
          supportsFIPS: !0
        },
        regionRegex: `^eu\\-isoe\\-\\w+\\-\\d+$`,
        regions: {
          'aws-iso-e-global': { description: `aws-iso-e global region` },
          'eu-isoe-west-1': { description: `EU ISOE West` }
        }
      },
      {
        id: `aws-iso-f`,
        outputs: {
          dnsSuffix: `csp.hci.ic.gov`,
          dualStackDnsSuffix: `api.aws.hci.ic.gov`,
          implicitGlobalRegion: `us-isof-south-1`,
          name: `aws-iso-f`,
          supportsDualStack: !0,
          supportsFIPS: !0
        },
        regionRegex: `^us\\-isof\\-\\w+\\-\\d+$`,
        regions: {
          'aws-iso-f-global': { description: `aws-iso-f global region` },
          'us-isof-east-1': { description: `US ISOF EAST` },
          'us-isof-south-1': { description: `US ISOF SOUTH` }
        }
      },
      {
        id: `aws-us-gov`,
        outputs: {
          dnsSuffix: `amazonaws.com`,
          dualStackDnsSuffix: `api.aws`,
          implicitGlobalRegion: `us-gov-west-1`,
          name: `aws-us-gov`,
          supportsDualStack: !0,
          supportsFIPS: !0
        },
        regionRegex: `^us\\-gov\\-\\w+\\-\\d+$`,
        regions: {
          'aws-us-gov-global': { description: `aws-us-gov global region` },
          'us-gov-east-1': { description: `AWS GovCloud (US-East)` },
          'us-gov-west-1': { description: `AWS GovCloud (US-West)` }
        }
      }
    ],
    version: `1.1`
  },
  Mi = ``,
  Ni = (e) => {
    let { partitions: t } = ji;
    for (let n of t) {
      let { regions: t, outputs: r } = n;
      for (let [n, i] of Object.entries(t)) if (n === e) return { ...r, ...i };
    }
    for (let n of t) {
      let { regionRegex: t, outputs: r } = n;
      if (new RegExp(t).test(e)) return { ...r };
    }
    let n = t.find((e) => e.id === `aws`);
    if (!n)
      throw Error(
        `Provided region was not found in the partition array or regex, and default partition with id 'aws' doesn't exist.`
      );
    return { ...n.outputs };
  },
  Pi = () => Mi,
  Fi = (e) => e?.body instanceof ReadableStream,
  Ii = [
    `BandwidthLimitExceeded`,
    `EC2ThrottledException`,
    `LimitExceededException`,
    `PriorRequestNotComplete`,
    `ProvisionedThroughputExceededException`,
    `RequestLimitExceeded`,
    `RequestThrottled`,
    `RequestThrottledException`,
    `SlowDown`,
    `ThrottledException`,
    `Throttling`,
    `ThrottlingException`,
    `TooManyRequestsException`,
    `TransactionInProgressException`
  ],
  Li = [`TimeoutError`, `RequestTimeout`, `RequestTimeoutException`],
  Ri = [500, 502, 503, 504],
  zi = [`ECONNRESET`, `ECONNREFUSED`, `EPIPE`, `ETIMEDOUT`],
  Bi = [`EHOSTUNREACH`, `ENETUNREACH`, `ENOTFOUND`, `EAI_AGAIN`],
  Vi = (e) => e?.$retryable !== void 0,
  Hi = (e) => e.$metadata?.clockSkewCorrected,
  Ui = (e) => {
    let t = new Set([
      `Failed to fetch`,
      `NetworkError when attempting to fetch resource`,
      `The Internet connection appears to be offline`,
      `Load failed`,
      `Network request failed`
    ]);
    return e && e instanceof TypeError ? t.has(e.message) : !1;
  },
  Wi = (e) =>
    e.$metadata?.httpStatusCode === 429 ||
    Ii.includes(e.name) ||
    e.$retryable?.throttling == 1,
  Gi = (e, t = 0) =>
    e?.name !== `AbortError` &&
    (Vi(e) ||
      Hi(e) ||
      (e.name === `InvalidSignatureException` &&
        e.message?.includes(`Signature expired`)) ||
      Li.includes(e.name) ||
      zi.includes(e?.code || ``) ||
      Bi.includes(e?.code || ``) ||
      Ri.includes(e.$metadata?.httpStatusCode || 0) ||
      Ui(e) ||
      qi(e) ||
      (e.cause !== void 0 && t <= 10 && Gi(e.cause, t + 1))),
  Ki = (e) => {
    if (e.$metadata?.httpStatusCode !== void 0) {
      let t = e.$metadata.httpStatusCode;
      return 500 <= t && t <= 599 && !Gi(e);
    }
    return !1;
  };
function qi(e) {
  return (
    e.code === `ERR_HTTP2_STREAM_ERROR` &&
    e.message.includes(`NGHTTP2_REFUSED_STREAM`)
  );
}
var Ji = (e, t) => {
    if (!t) return e;
    let n = () => {},
      r = new Promise((e, r) => {
        let i = () => r(Yi(t));
        t.aborted
          ? i()
          : typeof t.addEventListener == `function`
            ? (t.addEventListener(`abort`, i, { once: !0 }),
              (n = () => t.removeEventListener(`abort`, i)))
            : (t.onabort = i);
      });
    return Promise.race([e, r]).finally(n);
  },
  Yi = (e) => {
    let t = e.reason;
    return t instanceof Error
      ? Object.assign(Error(`Request aborted`), {
          name: `AbortError`,
          cause: t
        })
      : Object.assign(Error(t ? String(t) : `Request aborted`), {
          name: `AbortError`
        });
  },
  Xi = (e) =>
    typeof e == `object` && !!e && `name` in e && e.name === `AbortError`,
  Zi = 2e4,
  Qi = `amz-sdk-invocation-id`,
  $i = `amz-sdk-request`;
function ea(e, t) {
  if (Se.isInstance(e))
    for (let n in e.headers) {
      if (!g(e.headers, n)) continue;
      let r = n.toLowerCase();
      if (r === `retry-after`) {
        let r = e.headers[n],
          i = NaN;
        if (r.endsWith(`GMT`))
          try {
            i = (qe(r).getTime() - Date.now()) / 1e3;
          } catch (e) {
            t?.trace?.(`Failed to parse retry-after header`), t?.trace?.(e);
          }
        else
          r.match(/ GMT, ((\d+)|(\d+\.\d+))$/)
            ? (i = Number(r.match(/ GMT, ([\d.]+)$/)?.[1]))
            : r.match(/^((\d+)|(\d+\.\d+))$/)
              ? (i = Number(r))
              : Date.parse(r) >= Date.now() &&
                (i = (Date.parse(r) - Date.now()) / 1e3);
        return isNaN(i) ? void 0 : new Date(Date.now() + i * 1e3);
      }
      if (r === `x-amz-retry-after`) {
        let r = e.headers[n],
          i = Number(r);
        if (isNaN(i)) {
          t?.trace?.(`Failed to parse x-amz-retry-after=${r}`);
          return;
        }
        return new Date(Date.now() + i);
      }
    }
}
var ta = (e) =>
  e instanceof Error
    ? e
    : e instanceof Object
      ? Object.assign(Error(), e)
      : Error(typeof e == `string` ? e : `AWS SDK error wrapper for ${e}`);
function na(e) {
  return (t) => (n, i) => async (a) => {
    let o = await t.retryStrategy(),
      c = await t.maxAttempts(),
      l = i[r]?.abortSignal;
    if (ra(o)) {
      o = o;
      let r = (i.partition_id ?? ``) + (i.__retryLongPoll ? `:longpoll` : ``),
        u = await Ji(o.acquireInitialRetryToken(r), l),
        d = Error(),
        f = 0,
        p = 0,
        { request: m } = a,
        h = s.isInstance(m);
      for (h && (m.headers[Qi] = On()); ; )
        try {
          h && (m.headers[$i] = `attempt=${f + 1}; max=${c}`);
          let { response: e, output: t } = await n(a);
          return (
            o.recordSuccess(u),
            (t.$metadata.attempts = f + 1),
            (t.$metadata.totalRetryDelay = p),
            { response: e, output: t }
          );
        } catch (n) {
          let r = ia(n, t.logger);
          if (((d = ta(n)), h && e(m)))
            throw (
              ((i.logger instanceof ai ? console : i.logger)?.warn(
                `An error was encountered in a non-retryable streaming request.`
              ),
              d)
            );
          try {
            if (l?.aborted) throw d;
            u = await Ji(o.refreshRetryTokenForRetry(u, r), l);
          } catch (e) {
            throw e !== d && l?.aborted && Xi(e)
              ? e
              : (d.$metadata || (d.$metadata = {}),
                (d.$metadata.attempts = f + 1),
                (d.$metadata.totalRetryDelay = p),
                d);
          }
          f = u.getRetryCount();
          let a = u.getRetryDelay();
          (p += (u?.$retryLog?.acquisitionDelay ?? 0) + a),
            a > 0 && (await Ji(new Promise((e) => setTimeout(e, a)), l));
        }
    } else
      return (
        (o = o),
        o?.mode &&
          (i.userAgent = [...(i.userAgent || []), [`cfg/retry-mode`, o.mode]]),
        o.retry(n, a)
      );
  };
}
var ra = (e) =>
    e.acquireInitialRetryToken !== void 0 &&
    e.refreshRetryTokenForRetry !== void 0 &&
    e.recordSuccess !== void 0,
  ia = (e, t) => {
    let n = { error: e, errorType: aa(e) },
      r = ea(e.$response, t);
    return r && (n.retryAfterHint = r), n;
  },
  aa = (e) =>
    Wi(e)
      ? `THROTTLING`
      : Gi(e)
        ? `TRANSIENT`
        : Ki(e)
          ? `SERVER_ERROR`
          : `CLIENT_ERROR`,
  oa = {
    name: `retryMiddleware`,
    tags: [`RETRY`],
    step: `finalizeRequest`,
    priority: `high`,
    override: !0
  };
function sa(e) {
  let t = na(e);
  return (e) => ({
    applyToStack: (n) => {
      n.add(t(e), oa);
    }
  });
}
var ca = class e {
    static setTimeoutFn = (e, t) => setTimeout(e, t);
    beta;
    minCapacity;
    minFillRate;
    scaleConstant;
    smooth;
    enabled = !1;
    availableTokens = 0;
    lastMaxRate = 0;
    measuredTxRate = 0;
    requestCount = 0;
    fillRate;
    lastThrottleTime;
    lastTimestamp = 0;
    lastTxRateBucket;
    maxCapacity;
    timeWindow = 0;
    constructor(e) {
      (this.beta = e?.beta ?? 0.7),
        (this.minCapacity = e?.minCapacity ?? 1),
        (this.minFillRate = e?.minFillRate ?? 0.5),
        (this.scaleConstant = e?.scaleConstant ?? 0.4),
        (this.smooth = e?.smooth ?? 0.8),
        (this.lastThrottleTime = this.getCurrentTimeInSeconds()),
        (this.lastTxRateBucket = Math.floor(this.getCurrentTimeInSeconds())),
        (this.fillRate = this.minFillRate),
        (this.maxCapacity = this.minCapacity);
    }
    async getSendToken() {
      return this.acquireTokenBucket(1);
    }
    updateClientSendingRate(e) {
      let t;
      this.updateMeasuredRate();
      let n = e;
      if (n?.errorType === `THROTTLING` || Wi(n?.error ?? e)) {
        let e = this.enabled
          ? Math.min(this.measuredTxRate, this.fillRate)
          : this.measuredTxRate;
        (this.lastMaxRate = e),
          this.calculateTimeWindow(),
          (this.lastThrottleTime = this.getCurrentTimeInSeconds()),
          (t = this.cubicThrottle(e)),
          this.enableTokenBucket();
      } else
        this.calculateTimeWindow(),
          (t = this.cubicSuccess(this.getCurrentTimeInSeconds()));
      let r = Math.min(t, 2 * this.measuredTxRate);
      this.updateTokenBucketRate(r);
    }
    getCurrentTimeInSeconds() {
      return Date.now() / 1e3;
    }
    async acquireTokenBucket(t) {
      if (this.enabled) {
        for (this.refillTokenBucket(); t > this.availableTokens; ) {
          let n = ((t - this.availableTokens) / this.fillRate) * 1e3;
          await new Promise((t) => e.setTimeoutFn(t, n)),
            this.refillTokenBucket();
        }
        this.availableTokens -= t;
      }
    }
    refillTokenBucket() {
      let e = this.getCurrentTimeInSeconds();
      if (!this.lastTimestamp) {
        this.lastTimestamp = e;
        return;
      }
      let t = (e - this.lastTimestamp) * this.fillRate;
      (this.availableTokens = Math.min(
        this.maxCapacity,
        this.availableTokens + t
      )),
        (this.lastTimestamp = e);
    }
    calculateTimeWindow() {
      this.timeWindow = this.getPrecise(
        ((this.lastMaxRate * (1 - this.beta)) / this.scaleConstant) ** (1 / 3)
      );
    }
    cubicThrottle(e) {
      return this.getPrecise(e * this.beta);
    }
    cubicSuccess(e) {
      return this.getPrecise(
        this.scaleConstant *
          (e - this.lastThrottleTime - this.timeWindow) ** 3 +
          this.lastMaxRate
      );
    }
    enableTokenBucket() {
      this.enabled = !0;
    }
    updateTokenBucketRate(e) {
      this.refillTokenBucket(),
        (this.fillRate = Math.max(e, this.minFillRate)),
        (this.maxCapacity = Math.max(e, this.minCapacity)),
        (this.availableTokens = Math.min(
          this.availableTokens,
          this.maxCapacity
        ));
    }
    updateMeasuredRate() {
      let e = this.getCurrentTimeInSeconds(),
        t = Math.floor(e * 2) / 2;
      if ((this.requestCount++, t > this.lastTxRateBucket)) {
        let e = this.requestCount / (t - this.lastTxRateBucket);
        (this.measuredTxRate = this.getPrecise(
          e * this.smooth + this.measuredTxRate * (1 - this.smooth)
        )),
          (this.requestCount = 0),
          (this.lastTxRateBucket = t);
      }
    }
    getPrecise(e) {
      return parseFloat(e.toFixed(8));
    }
  },
  la = class {
    static v2026 = !0;
    static delay() {
      return 50;
    }
    static throttlingDelay() {
      return 1e3;
    }
    static cost() {
      return 14;
    }
    static throttlingCost() {
      return 5;
    }
    static modifiedCostType() {
      return `THROTTLING`;
    }
  },
  ua = class {
    x = la.delay();
    computeNextBackoffDelay(e) {
      let t = Math.random() * Math.min(this.x * 2 ** e, Zi);
      return Math.floor(t);
    }
    setDelayBase(e) {
      this.x = e;
    }
  },
  da = class {
    delay;
    count;
    cost;
    longPoll;
    $retryLog = { acquisitionDelay: 0 };
    constructor(e, t, n, r) {
      (this.delay = e), (this.count = t), (this.cost = n), (this.longPoll = r);
    }
    getRetryCount() {
      return this.count;
    }
    getRetryDelay() {
      return Math.min(Zi, this.delay);
    }
    getRetryCost() {
      return this.cost;
    }
    isLongPoll() {
      return this.longPoll;
    }
  },
  fa;
(function (e) {
  (e.STANDARD = `standard`), (e.ADAPTIVE = `adaptive`);
})((fa ||= {}));
var pa = fa.STANDARD,
  ma = { incompatible: 1, attempts: 2, capacity: 3 },
  ha = class {
    mode = fa.STANDARD;
    retryBackoffStrategy;
    capacity = 500;
    maxAttemptsProvider;
    baseDelay;
    constructor(e) {
      typeof e == `number`
        ? (this.maxAttemptsProvider = async () => e)
        : typeof e == `function`
          ? (this.maxAttemptsProvider = e)
          : e &&
            typeof e == `object` &&
            ((this.maxAttemptsProvider = async () => e.maxAttempts),
            (this.baseDelay = e.baseDelay),
            (this.retryBackoffStrategy = e.backoff)),
        (this.maxAttemptsProvider ??= async () => 3),
        (this.baseDelay ??= la.delay()),
        (this.retryBackoffStrategy ??= new ua());
    }
    async acquireInitialRetryToken(e) {
      return new da(la.delay(), 0, void 0, e.includes(`:longpoll`));
    }
    async refreshRetryTokenForRetry(e, t) {
      let n = await this.getMaxAttempts(),
        r = this.retryCode(e, t, n),
        i = r === 0,
        a = e.isLongPoll?.();
      if (i || a) {
        let n = t.errorType;
        this.retryBackoffStrategy.setDelayBase(
          n === `THROTTLING` ? la.throttlingDelay() : this.baseDelay
        );
        let o = this.retryBackoffStrategy.computeNextBackoffDelay(
            e.getRetryCount()
          ),
          s = o;
        if (
          (t.retryAfterHint instanceof Date &&
            (s = Math.max(
              o,
              Math.min(t.retryAfterHint.getTime() - Date.now(), o + 5e3)
            )),
          i)
        ) {
          let t = this.getCapacityCost(n);
          this.capacity -= t;
          let r = new da(0, e.getRetryCount() + 1, t, e.isLongPoll?.() ?? !1);
          return (
            await new Promise((e) => setTimeout(e, s)),
            (r.$retryLog.acquisitionDelay = s),
            r
          );
        }
        {
          let e = r === ma.capacity && a ? s : 0;
          e > 0 && (await new Promise((t) => setTimeout(t, e)));
        }
      }
      throw Error(`No retry token available`);
    }
    recordSuccess(e) {
      this.capacity = Math.min(500, this.capacity + (e.getRetryCost() ?? 1));
    }
    getCapacity() {
      return this.capacity;
    }
    async maxAttempts() {
      return this.maxAttemptsProvider();
    }
    async getMaxAttempts() {
      try {
        return await this.maxAttemptsProvider();
      } catch {
        return (
          console.warn(
            `Max attempts provider could not resolve. Using default of 3`
          ),
          3
        );
      }
    }
    retryCode(e, t, n) {
      let r = e.getRetryCount() + 1,
        i = this.isRetryableError(t.errorType) ? 0 : ma.incompatible,
        a = r < n ? 0 : ma.attempts,
        o =
          this.capacity >= this.getCapacityCost(t.errorType) ? 0 : ma.capacity;
      return i || a || o;
    }
    getCapacityCost(e) {
      return e === la.modifiedCostType() ? la.throttlingCost() : la.cost();
    }
    isRetryableError(e) {
      return e === `THROTTLING` || e === `TRANSIENT`;
    }
  },
  ga = class {
    mode = fa.ADAPTIVE;
    rateLimiter;
    standardRetryStrategy;
    constructor(e, t) {
      let { rateLimiter: n } = t ?? {};
      (this.rateLimiter = n ?? new ca()),
        (this.standardRetryStrategy = t
          ? new ha({ maxAttempts: typeof e == `number` ? e : 3, ...t })
          : new ha(e));
    }
    async acquireInitialRetryToken(e) {
      let t = await this.standardRetryStrategy.acquireInitialRetryToken(e);
      return await this.rateLimiter.getSendToken(), t;
    }
    async refreshRetryTokenForRetry(e, t) {
      this.rateLimiter.updateClientSendingRate(t);
      let n = await this.standardRetryStrategy.refreshRetryTokenForRetry(e, t);
      return await this.rateLimiter.getSendToken(), n;
    }
    recordSuccess(e) {
      this.rateLimiter.updateClientSendingRate({}),
        this.standardRetryStrategy.recordSuccess(e);
    }
    async maxAttemptsProvider() {
      return this.standardRetryStrategy.maxAttempts();
    }
  },
  _a = (e, t) => {
    let { retryStrategy: n, retryMode: r } = e,
      { defaultMaxAttempts: i = 3, defaultBaseDelay: a = la.delay() } = t ?? {},
      o = u(e.maxAttempts ?? i),
      s = n ? Promise.resolve(n) : void 0,
      c = async () => {
        let e = await o();
        return (await u(r)()) === fa.ADAPTIVE
          ? new ga(o, { maxAttempts: e, baseDelay: a })
          : new ha({ maxAttempts: e, baseDelay: a });
      };
    return Object.assign(e, {
      maxAttempts: o,
      retryStrategy: () => (s ??= c())
    });
  },
  va = sa(Fi),
  ya = /\d{12}\.ddb/;
async function ba(e, t, n) {
  if (
    (n.request?.headers?.[`smithy-protocol`] === `rpc-v2-cbor` &&
      ue(e, `PROTOCOL_RPC_V2_CBOR`, `M`),
    typeof t.retryStrategy == `function`)
  ) {
    let n = await t.retryStrategy();
    if (typeof n.mode == `string`)
      switch (n.mode) {
        case fa.ADAPTIVE:
          ue(e, `RETRY_MODE_ADAPTIVE`, `F`);
          break;
        case fa.STANDARD:
          ue(e, `RETRY_MODE_STANDARD`, `E`);
      }
  }
  if (typeof t.accountIdEndpointMode == `function`) {
    let n = e.endpointV2;
    switch (
      (String(n?.url?.hostname).match(ya) && ue(e, `ACCOUNT_ID_ENDPOINT`, `O`),
      await t.accountIdEndpointMode?.())
    ) {
      case `disabled`:
        ue(e, `ACCOUNT_ID_MODE_DISABLED`, `Q`);
        break;
      case `preferred`:
        ue(e, `ACCOUNT_ID_MODE_PREFERRED`, `P`);
        break;
      case `required`:
        ue(e, `ACCOUNT_ID_MODE_REQUIRED`, `R`);
    }
  }
  let r = e.__smithy_context?.selectedHttpAuthScheme?.identity;
  if (r?.$source) {
    let t = r;
    t.accountId && ue(e, `RESOLVED_ACCOUNT_ID`, `T`);
    for (let [n, r] of Object.entries(t.$source ?? {})) ue(e, n, r);
  }
}
var xa = `user-agent`,
  Sa = `x-amz-user-agent`,
  Ca = /[^!$%&'*+\-.^_`|~\w]/g,
  wa = /[^!$%&'*+\-.^_`|~\w#]/g,
  Ta = 1024;
function Ea(e) {
  let t = ``;
  for (let n in e) {
    let r = e[n];
    if (t.length + r.length + 1 <= Ta) t.length ? (t += `,` + r) : (t += r);
    else break;
  }
  return t;
}
var Da = (e) => (t, n) => async (r) => {
    let { request: i } = r;
    if (!s.isInstance(i)) return t(r);
    let { headers: a } = i,
      o = n?.userAgent?.map(Oa) || [],
      c = (await e.defaultUserAgentProvider()).map(Oa);
    await ba(n, e, r);
    let l = n;
    c.push(
      `m/${Ea(
        Object.assign(
          {},
          n.__smithy_context?.features,
          l.__aws_sdk_context?.features
        )
      )}`
    );
    let u = e?.customUserAgent?.map(Oa) || [],
      d = await e.userAgentAppId();
    d && c.push(Oa([`app`, `${d}`]));
    let f = Pi(),
      p = (f ? [f] : []).concat([...c, ...o, ...u]).join(` `),
      m = [...c.filter((e) => e.startsWith(`aws-sdk-`)), ...u].join(` `);
    return (
      e.runtime === `browser`
        ? (a[Sa] = p)
        : (m && (a[Sa] = a[`x-amz-user-agent`] ? `${a[xa]} ${m}` : m),
          (a[xa] = p)),
      t({ ...r, request: i })
    );
  },
  Oa = (e) => {
    let t = e[0]
        .split(`/`)
        .map((e) => e.replace(Ca, `-`))
        .join(`/`),
      n = e[1]?.replace(wa, `-`),
      r = t.indexOf(`/`),
      i = t.substring(0, r),
      a = t.substring(r + 1);
    return (
      i === `api` && (a = a.toLowerCase()),
      [i, a, n]
        .filter((e) => e && e.length > 0)
        .reduce((e, t, n) => {
          switch (n) {
            case 0:
              return t;
            case 1:
              return `${e}/${t}`;
            default:
              return `${e}#${t}`;
          }
        }, ``)
    );
  },
  ka = {
    name: `getUserAgentMiddleware`,
    step: `build`,
    priority: `low`,
    tags: [`SET_USER_AGENT`, `USER_AGENT`],
    override: !0
  },
  Aa = (e) => ({
    applyToStack: (t) => {
      t.add(Da(e), ka);
    }
  }),
  ja =
    ({ serviceId: e, clientVersion: t }) =>
    async (n) => {
      let r = typeof window < `u` ? window.navigator : void 0,
        i = r?.userAgent ?? ``,
        a = r?.userAgentData?.platform ?? Ma.os(i) ?? `other`,
        o = r?.userAgentData?.brands ?? [],
        s = o[o.length - 1],
        c = s?.brand ?? Ma.browser(i) ?? `unknown`,
        l = s?.version ?? `unknown`,
        u = [
          [`aws-sdk-js`, t],
          [`ua`, `2.1`],
          [`os/${a}`, void 0],
          [`lang/js`],
          [`md/browser`, `${c}_${l}`]
        ];
      e && u.push([`api/${e}`, t]);
      let d = await n?.userAgentAppId?.();
      return d && u.push([`app/${d}`]), u;
    },
  Ma = {
    os(e) {
      if (/iPhone|iPad|iPod/.test(e)) return `iOS`;
      if (/Macintosh|Mac OS X/.test(e)) return `macOS`;
      if (/Windows NT/.test(e)) return `Windows`;
      if (/Android/.test(e)) return `Android`;
      if (/Linux/.test(e)) return `Linux`;
    },
    browser(e) {
      if (/EdgiOS|EdgA|Edg\//.test(e)) return `Microsoft Edge`;
      if (/Firefox\//.test(e)) return `Firefox`;
      if (/Chrome\//.test(e)) return `Chrome`;
      if (/Safari\//.test(e)) return `Safari`;
    }
  },
  Na = (e, t = !1) => {
    if (t) {
      for (let t of e.split(`.`)) if (!Na(t)) return !1;
      return !0;
    }
    return !(
      !we(e) ||
      e.length < 3 ||
      e.length > 63 ||
      e !== e.toLowerCase() ||
      Ut(e)
    );
  },
  Pa = `:`,
  Fa = `/`,
  Ia = {
    isVirtualHostableS3Bucket: Na,
    parseArn: (e) => {
      let t = e.split(Pa);
      if (t.length < 6) return null;
      let [n, r, i, a, o, ...s] = t;
      return n !== `arn` || r === `` || i === `` || s.join(Pa) === ``
        ? null
        : {
            partition: r,
            service: i,
            region: a,
            accountId: o,
            resourceId: s.map((e) => e.split(Fa)).flat()
          };
    },
    partition: Ni
  };
Pt.aws = Ia;
var La = (e, t, n) => {
    let r,
      i,
      a,
      o = !1,
      s = async () => {
        i ||= e();
        try {
          (r = await i), (a = !0), (o = !1);
        } finally {
          i = void 0;
        }
        return r;
      };
    return t === void 0
      ? async (e) => ((!a || e?.forceRefresh) && (r = await s()), r)
      : async (e) => (
          (!a || e?.forceRefresh) && (r = await s()),
          o ? r : n && !n(r) ? ((o = !0), r) : (t(r) && (await s()), r)
        );
  },
  Ra = new Set(),
  za = (e, t = we) => {
    if (!Ra.has(e) && !t(e)) {
      if (e === `*`)
        console.warn(
          `@smithy/config-resolver WARN - Please use the caller region instead of "*". See "sigv4a" in https://github.com/aws/aws-sdk-js-v3/blob/main/supplemental-docs/CLIENTS.md.`
        );
      else
        throw Error(
          `Region not accepted: region="${e}" is not a valid hostname component.`
        );
    } else Ra.add(e);
  },
  Ba = (e) =>
    typeof e == `string` && (e.startsWith(`fips-`) || e.endsWith(`-fips`)),
  Va = (e) =>
    Ba(e)
      ? [`fips-aws-global`, `aws-fips`].includes(e)
        ? `us-east-1`
        : e.replace(/fips-(dkr-|prod-)?|-fips/, ``)
      : e,
  Ha = (e) => {
    let { region: t, useFipsEndpoint: n } = e;
    if (!t) throw Error(`Region is missing`);
    return Object.assign(e, {
      region: async () => {
        let e = Va(typeof t == `function` ? await t() : t);
        return za(e), e;
      },
      useFipsEndpoint: async () =>
        Ba(typeof t == `string` ? t : await t())
          ? !0
          : typeof n == `function`
            ? n()
            : Promise.resolve(!!n)
    });
  },
  Ua = [`in-region`, `cross-region`, `mobile`, `standard`, `legacy`],
  Wa = ({ defaultsMode: e } = {}) =>
    La(async () => {
      let t = typeof e == `function` ? await e() : e;
      switch (t?.toLowerCase()) {
        case `auto`:
          return Promise.resolve(Ga() ? `mobile` : `standard`);
        case `mobile`:
        case `in-region`:
        case `cross-region`:
        case `standard`:
        case `legacy`:
          return Promise.resolve(t?.toLocaleLowerCase());
        case void 0:
          return Promise.resolve(`legacy`);
        default:
          throw Error(
            `Invalid parameter for "defaultsMode", expect ${Ua.join(
              `, `
            )}, got ${t}`
          );
      }
    }),
  Ga = () => {
    let e = window?.navigator;
    if (e?.connection) {
      let { effectiveType: t, rtt: n, downlink: r } = e.connection;
      if (
        (typeof t == `string` && t !== `4g`) ||
        Number(n) > 100 ||
        Number(r) < 10
      )
        return !0;
    }
    return (
      e?.userAgentData?.mobile ||
      (typeof e?.maxTouchPoints == `number` && e?.maxTouchPoints > 1)
    );
  },
  Ka = (e) => ({
    setRegion(t) {
      e.region = t;
    },
    region() {
      return e.region;
    }
  }),
  qa = (e) => ({ region: e.region() }),
  Ja = (
    e,
    {
      requestChecksumRequired: t,
      requestAlgorithmMember: n,
      requestChecksumCalculation: r
    }
  ) => {
    if (!n) return r === re.WHEN_SUPPORTED || t ? ce : void 0;
    if (e[n]) return e[n];
  },
  Ya = (e) =>
    e === _.MD5 ? `content-md5` : `x-amz-checksum-${e.toLowerCase()}`,
  Xa = (e, t) => {
    let n = e.toLowerCase();
    for (let e of Object.keys(t)) if (n === e.toLowerCase()) return !0;
    return !1;
  },
  Za = (e, t) => {
    let n = e.toLowerCase();
    for (let e of Object.keys(t)) if (e.toLowerCase().startsWith(n)) return !0;
    return !1;
  },
  Qa = (e) =>
    e !== void 0 && typeof e != `string` && !ArrayBuffer.isView(e) && !o(e),
  $a = new Uint32Array(256);
for (let e = 0; e < 256; ++e) {
  let t = e;
  for (let e = 0; e < 8; ++e) t = t & 1 ? 2197175160 ^ (t >>> 1) : t >>> 1;
  $a[e] = t >>> 0;
}
var eo = class {
    digestLength = 4;
    crc = 4294967295;
    update(e) {
      let t = this.crc;
      for (let n = 0; n < e.length; ++n) t = (t >>> 8) ^ $a[(t ^ e[n]) & 255];
      this.crc = t;
    }
    async digest() {
      let e = (this.crc ^ 4294967295) >>> 0,
        t = new Uint8Array(4);
      return (
        (t[0] = e >>> 24),
        (t[1] = (e >>> 16) & 255),
        (t[2] = (e >>> 8) & 255),
        (t[3] = e & 255),
        t
      );
    }
    reset() {
      this.crc = 4294967295;
    }
  },
  to = () => {
    let e = Array(8);
    for (let t = 0; t < 8; t++) {
      let n = Array(512);
      for (let e = 0; e < 256; e++) {
        let r = BigInt(e);
        for (let e = 0; e < 8 * (t + 1); e++)
          r & 1n ? (r = (r >> 1n) ^ 11127430586519243189n) : (r >>= 1n);
        (n[e * 2] = Number((r >> 32n) & 4294967295n)),
          (n[e * 2 + 1] = Number(r & 4294967295n));
      }
      e[t] = new Uint32Array(n);
    }
    return e;
  },
  no,
  ro,
  io,
  ao,
  oo,
  so,
  co,
  lo,
  uo,
  fo = () => {
    no || ((no = to()), ([ro, io, ao, oo, so, co, lo, uo] = no));
  },
  po = class {
    c1 = 0;
    c2 = 0;
    constructor() {
      fo(), this.reset();
    }
    update(e) {
      let t = e.length,
        n = 0,
        r = this.c1,
        i = this.c2;
      for (; n + 8 <= t; ) {
        let t = ((i ^ e[n++]) & 255) << 1,
          a = (((i >>> 8) ^ e[n++]) & 255) << 1,
          o = (((i >>> 16) ^ e[n++]) & 255) << 1,
          s = (((i >>> 24) ^ e[n++]) & 255) << 1,
          c = ((r ^ e[n++]) & 255) << 1,
          l = (((r >>> 8) ^ e[n++]) & 255) << 1,
          u = (((r >>> 16) ^ e[n++]) & 255) << 1,
          d = (((r >>> 24) ^ e[n++]) & 255) << 1;
        (r = uo[t] ^ lo[a] ^ co[o] ^ so[s] ^ oo[c] ^ ao[l] ^ io[u] ^ ro[d]),
          (i =
            uo[t + 1] ^
            lo[a + 1] ^
            co[o + 1] ^
            so[s + 1] ^
            oo[c + 1] ^
            ao[l + 1] ^
            io[u + 1] ^
            ro[d + 1]);
      }
      for (; n < t; ) {
        let t = ((i ^ e[n]) & 255) << 1;
        (i = ((i >>> 8) | ((r & 255) << 24)) >>> 0),
          (r = (r >>> 8) ^ ro[t]),
          (i ^= ro[t + 1]),
          ++n;
      }
      (this.c1 = r), (this.c2 = i);
    }
    async digest() {
      let e = this.c1 ^ 4294967295,
        t = this.c2 ^ 4294967295;
      return new Uint8Array([
        e >>> 24,
        (e >>> 16) & 255,
        (e >>> 8) & 255,
        e & 255,
        t >>> 24,
        (t >>> 16) & 255,
        (t >>> 8) & 255,
        t & 255
      ]);
    }
    reset() {
      (this.c1 = 4294967295), (this.c2 = 4294967295);
    }
  };
async function mo(e, t, n = 1048576) {
  let r = e.size,
    i = 0;
  for (; i < r; ) {
    let a = e.slice(i, Math.min(r, i + n));
    t(new Uint8Array(await a.arrayBuffer())), (i += a.size);
  }
}
var ho = async function (e, t) {
    let n = new e();
    return (
      await mo(t, (e) => {
        n.update(e);
      }),
      n.digest()
    );
  },
  go = class {
    digestLength = 16;
    state = Uint32Array.from(_o);
    writeBuffer = new DataView(new ArrayBuffer(64));
    bufferLength = 0;
    bytesHashed = 0;
    update(e) {
      let t = m(e),
        n = 0,
        r = t.byteLength;
      for (this.bytesHashed += r; r > 0; )
        this.writeBuffer.setUint8(this.bufferLength++, t[n++]),
          --r,
          this.bufferLength === 64 &&
            (xo(this.state, this.writeBuffer), (this.bufferLength = 0));
    }
    async digest() {
      let e = Uint32Array.from(this.state),
        t = new DataView(this.writeBuffer.buffer.slice(0)),
        n = this.bufferLength,
        r = this.bytesHashed * 8;
      if ((t.setUint8(n++, 128), this.bufferLength % 64 >= 56)) {
        for (let e = n; e < 64; ++e) t.setUint8(e, 0);
        xo(e, t), (n = 0);
      }
      for (let e = n; e < 56; ++e) t.setUint8(e, 0);
      t.setUint32(56, r >>> 0, !0),
        t.setUint32(60, Math.floor(r / 2 ** 32), !0),
        xo(e, t);
      let i = new Uint8Array(16),
        a = new DataView(i.buffer);
      for (let t = 0; t < 4; ++t) a.setUint32(t * 4, e[t], !0);
      return i;
    }
    reset() {
      this.state.set(_o),
        (this.writeBuffer = new DataView(new ArrayBuffer(64))),
        (this.bufferLength = 0),
        (this.bytesHashed = 0);
    }
  },
  _o = [1732584193, 4023233417, 2562383102, 271733878],
  vo = 4294967295,
  yo = Uint8Array.of(7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21),
  bo = Array.from(
    { length: 64 },
    (e, t) => (Math.abs(Math.sin(t + 1)) * 2 ** 32) >>> 0
  );
function xo(e, t) {
  let n = e[0],
    r = e[1],
    i = e[2],
    a = e[3];
  for (let e = 0; e < 64; ++e) {
    let o, s;
    e < 16
      ? ((o = (r & i) | (~r & a)), (s = e))
      : e < 32
        ? ((o = (a & r) | (i & ~a)), (s = (5 * e + 1) % 16))
        : e < 48
          ? ((o = r ^ i ^ a), (s = (3 * e + 5) % 16))
          : ((o = i ^ (r | ~a)), (s = (7 * e) % 16));
    let c = t.getUint32(s * 4, !0),
      l = a;
    (a = i), (i = r);
    let u = yo[(e >> 4) * 4 + (e & 3)],
      d = (((n + o) & vo) + ((c + bo[e]) & vo)) & vo;
    (r = (r + (((d << u) | (d >>> (32 - u))) >>> 0)) & vo), (n = l);
  }
  (e[0] = (e[0] + n) & vo),
    (e[1] = (e[1] + r) & vo),
    (e[2] = (e[2] + i) & vo),
    (e[3] = (e[3] + a) & vo);
}
var So = new Uint32Array(256);
for (let e = 0; e < 256; ++e) {
  let t = e;
  for (let e = 0; e < 8; ++e) t = t & 1 ? 3988292384 ^ (t >>> 1) : t >>> 1;
  So[e] = t >>> 0;
}
var Co = 4294967295,
  wo = class {
    digestLength = 4;
    checksum = Co;
    update(e) {
      for (let t = 0; t < e.length; ++t)
        this.checksum =
          (this.checksum >>> 8) ^ So[(this.checksum ^ e[t]) & 255];
    }
    digestSync() {
      return (this.checksum ^ Co) >>> 0;
    }
    async digest() {
      let e = this.digestSync(),
        t = new Uint8Array(4);
      return new DataView(t.buffer).setUint32(0, e, !1), t;
    }
    reset() {
      this.checksum = Co;
    }
  },
  To = 64,
  Eo = 32,
  Do = 2 ** 53 - 1,
  Oo = class e {
    digestLength = Eo;
    state = Int32Array.from(ko);
    w;
    buffer = new Uint8Array(64);
    bufferLength = 0;
    bytesHashed = 0;
    finished = !1;
    inner;
    outer;
    constructor(t) {
      if (t) {
        let n = e.normalizeKey(t);
        (this.inner = new e()), (this.outer = new e());
        let { inner: r, outer: i } = this,
          a = new Uint8Array(128);
        for (let e = 0; e < To; ++e)
          (a[e] = 54 ^ n[e]), (a[e + To] = 92 ^ n[e]);
        r.update(a.subarray(0, To)), i.update(a.subarray(To));
      }
    }
    update(e) {
      if (this.finished)
        throw Error(`Attempted to update an already finished HMAC.`);
      if (this.inner) {
        this.inner.update(e);
        return;
      }
      let t = m(e),
        n = 0,
        { byteLength: r } = t;
      if (((this.bytesHashed += r), this.bytesHashed * 8 > Do))
        throw Error(`Cannot hash more than 2^53 - 1 bits`);
      for (; r > 0; )
        (this.buffer[this.bufferLength++] = t[n++]),
          r--,
          this.bufferLength === To &&
            (this.hashBuffer(), (this.bufferLength = 0));
    }
    async digest() {
      let { inner: e, outer: t } = this;
      if (e && t) {
        if (this.finished)
          throw Error(`Attempted to digest an already finished HMAC.`);
        this.finished = !0;
        let n = e.digestSync();
        return t.update(n), t.digestSync();
      }
      return this.digestSync();
    }
    reset() {
      (this.state = Int32Array.from(ko)),
        (this.buffer = new Uint8Array(64)),
        (this.bufferLength = 0),
        (this.bytesHashed = 0);
    }
    digestSync() {
      let e = this.state.slice(),
        t = this.buffer.slice(),
        n = this.bufferLength,
        r = this.bytesHashed * 8,
        i = new DataView(t.buffer, t.byteOffset, t.byteLength);
      if ((i.setUint8(n++, 128), (n - 1) % To >= 56)) {
        for (let e = n; e < To; ++e) i.setUint8(e, 0);
        this.hashBufferWith(e, t), (n = 0);
      }
      for (let e = n; e < 56; ++e) i.setUint8(e, 0);
      i.setUint32(56, Math.floor(r / 4294967296), !1),
        i.setUint32(60, r, !1),
        this.hashBufferWith(e, t);
      let a = new Uint8Array(Eo);
      for (let t = 0; t < 8; ++t)
        (a[t * 4] = (e[t] >>> 24) & 255),
          (a[t * 4 + 1] = (e[t] >>> 16) & 255),
          (a[t * 4 + 2] = (e[t] >>> 8) & 255),
          (a[t * 4 + 3] = (e[t] >>> 0) & 255);
      return a;
    }
    static normalizeKey(t) {
      let n = m(t);
      if (n.byteLength > To) {
        let t = new e();
        t.update(n);
        let r = t.digestSync(),
          i = new Uint8Array(To);
        return i.set(r), i;
      }
      if (n.byteLength < To) {
        let e = new Uint8Array(To);
        return e.set(n), e;
      }
      return n;
    }
    hashBuffer() {
      this.hashBufferWith(this.state, this.buffer);
    }
    hashBufferWith(e, t) {
      let n = (this.w ??= new Int32Array(64)),
        r = e[0],
        i = e[1],
        a = e[2],
        o = e[3],
        s = e[4],
        c = e[5],
        l = e[6],
        u = e[7];
      for (let e = 0; e < To; ++e) {
        if (e < 16)
          n[e] =
            ((t[e * 4] & 255) << 24) |
            ((t[e * 4 + 1] & 255) << 16) |
            ((t[e * 4 + 2] & 255) << 8) |
            (t[e * 4 + 3] & 255);
        else {
          let t = n[e - 2],
            r =
              ((t >>> 17) | (t << 15)) ^ ((t >>> 19) | (t << 13)) ^ (t >>> 10);
          t = n[e - 15];
          let i =
            ((t >>> 7) | (t << 25)) ^ ((t >>> 18) | (t << 14)) ^ (t >>> 3);
          n[e] = ((r + n[e - 7]) | 0) + ((i + n[e - 16]) | 0);
        }
        let d =
            ((((((s >>> 6) | (s << 26)) ^
              ((s >>> 11) | (s << 21)) ^
              ((s >>> 25) | (s << 7))) +
              ((s & c) ^ (~s & l))) |
              0) +
              ((u + ((Ao[e] + n[e]) | 0)) | 0)) |
            0,
          f =
            ((((r >>> 2) | (r << 30)) ^
              ((r >>> 13) | (r << 19)) ^
              ((r >>> 22) | (r << 10))) +
              ((r & i) ^ (r & a) ^ (i & a))) |
            0;
        (u = l),
          (l = c),
          (c = s),
          (s = (o + d) | 0),
          (o = a),
          (a = i),
          (i = r),
          (r = (d + f) | 0);
      }
      (e[0] += r),
        (e[1] += i),
        (e[2] += a),
        (e[3] += o),
        (e[4] += s),
        (e[5] += c),
        (e[6] += l),
        (e[7] += u);
    }
  },
  ko = new Int32Array([
    1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924,
    528734635, 1541459225
  ]),
  Ao = new Int32Array([
    1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993,
    2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987,
    1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774,
    264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986,
    2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711,
    113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291,
    1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411,
    3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344,
    430227734, 506948616, 659060556, 883997877, 958139571, 1322822218,
    1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424,
    2428436474, 2756734187, 3204031479, 3329325298
  ]),
  { digest: jo, sign: Mo, importKey: No } = globalThis?.crypto?.subtle ?? {},
  Po =
    typeof jo == `function` &&
    typeof Mo == `function` &&
    typeof No == `function`
      ? globalThis.crypto.subtle
      : void 0,
  Fo = 8388608,
  Io = class {
    digestLength = 32;
    secret;
    pending = [];
    pendingBytes = 0;
    fallback;
    finished = !1;
    constructor(e) {
      e && (this.secret = m(e));
    }
    update(e) {
      if (this.finished)
        throw Error(`Attempted to update an already finished HMAC.`);
      this.fallback
        ? this.fallback.update(e)
        : (this.pending.push(e.slice()),
          (this.pendingBytes += e.byteLength),
          this.pendingBytes >= Fo && this.switchToFallback());
    }
    async digest() {
      if (this.fallback) return this.fallback.digest();
      if (this.secret && this.finished)
        throw Error(`Attempted to digest an already finished HMAC.`);
      let e = Ot(this.pending);
      if (Po) {
        if (this.secret) {
          this.finished = !0;
          let t = await Po.importKey(
              `raw`,
              this.secret,
              { name: `HMAC`, hash: `SHA-256` },
              !1,
              [`sign`]
            ),
            n = await Po.sign(`HMAC`, t, e);
          return new Uint8Array(n);
        }
        let t = await Po.digest(`SHA-256`, e);
        return new Uint8Array(t);
      }
      let t = new Oo(this.secret);
      return t.update(e), t.digest();
    }
    reset() {
      (this.pending = []),
        (this.pendingBytes = 0),
        (this.fallback = void 0),
        (this.finished = !1);
    }
    switchToFallback() {
      let e = new Oo(this.secret);
      for (let t of this.pending) e.update(t);
      (this.fallback = e), (this.pending = []), (this.pendingBytes = 0);
    }
  },
  Lo = [_.CRC32, _.CRC32C, _.CRC64NVME, _.SHA1, _.SHA256],
  Ro = [_.SHA256, _.SHA1, _.CRC32, _.CRC32C, _.CRC64NVME],
  zo = (e, t) => {
    let { checksumAlgorithms: n = {} } = t;
    switch (e) {
      case _.MD5:
        return n?.MD5 ?? t.md5;
      case _.CRC32:
        return n?.CRC32 ?? wo;
      case _.CRC32C:
        return n?.CRC32C ?? eo;
      case _.CRC64NVME:
        return n?.CRC64NVME ?? po;
      case _.SHA1:
        return n?.SHA1 ?? t.sha1;
      case _.SHA256:
        return n?.SHA256 ?? t.sha256;
      default:
        if (n?.[e]) return n[e];
        throw Error(
          `The checksum algorithm "${e}" is not supported by the client. Select one of ${Lo}, or provide an implementation to  the client constructor checksums field.`
        );
    }
  },
  Bo = (e, t) => {
    let n = new e();
    return n.update(m(t || ``)), n.digest();
  },
  Vo = {
    name: `flexibleChecksumsMiddleware`,
    step: `build`,
    tags: [`BODY_CHECKSUM`],
    override: !0
  },
  Ho = (e, t) => (n, r) => async (i) => {
    if (!s.isInstance(i.request) || Za(`x-amz-checksum-`, i.request.headers))
      return n(i);
    let { request: a, input: o } = i,
      { body: c, headers: l } = a,
      { base64Encoder: u, streamHasher: d } = e,
      { requestChecksumRequired: f, requestAlgorithmMember: p } = t,
      m = await e.requestChecksumCalculation(),
      h = p?.name,
      ee = p?.httpHeader;
    h &&
      !o[h] &&
      (m === re.WHEN_SUPPORTED || f) &&
      ((o[h] = ce), ee && (l[ee] = ce));
    let g = Ja(o, {
        requestChecksumRequired: f,
        requestAlgorithmMember: p?.name,
        requestChecksumCalculation: m
      }),
      te = c,
      ne = l;
    if (g) {
      switch (g) {
        case _.CRC32:
          ue(r, `FLEXIBLE_CHECKSUMS_REQ_CRC32`, `U`);
          break;
        case _.CRC32C:
          ue(r, `FLEXIBLE_CHECKSUMS_REQ_CRC32C`, `V`);
          break;
        case _.CRC64NVME:
          ue(r, `FLEXIBLE_CHECKSUMS_REQ_CRC64`, `W`);
          break;
        case _.SHA1:
          ue(r, `FLEXIBLE_CHECKSUMS_REQ_SHA1`, `X`);
          break;
        case _.SHA256:
          ue(r, `FLEXIBLE_CHECKSUMS_REQ_SHA256`, `Y`);
      }
      let t = Ya(g),
        n = zo(g, e);
      if (Qa(c)) {
        let { getAwsChunkedEncodingStream: i, bodyLengthChecker: a } = e;
        (te = i(
          typeof e.requestStreamBufferSize == `number` &&
            e.requestStreamBufferSize >= 8192
            ? hn(c, e.requestStreamBufferSize, r.logger)
            : c,
          {
            base64Encoder: u,
            bodyLengthChecker: a,
            checksumLocationName: t,
            checksumAlgorithmFn: n,
            streamHasher: d
          }
        )),
          (ne = {
            ...l,
            'content-encoding': l[`content-encoding`]
              ? `${l[`content-encoding`]},aws-chunked`
              : `aws-chunked`,
            'transfer-encoding': `chunked`,
            'x-amz-decoded-content-length': l[`content-length`],
            'x-amz-content-sha256': `STREAMING-UNSIGNED-PAYLOAD-TRAILER`,
            'x-amz-trailer': t
          }),
          delete ne[`content-length`];
      } else if (!Xa(t, l)) {
        let e = await Bo(n, c);
        ne = { ...l, [t]: u(e) };
      }
    }
    try {
      return await n({ ...i, request: { ...a, headers: ne, body: te } });
    } catch (e) {
      if (e instanceof Error && e.name === `InvalidChunkSizeError`)
        try {
          e.message.endsWith(`.`) || (e.message += `.`),
            (e.message += ` Set [requestStreamBufferSize=number e.g. 65_536] in client constructor to instruct AWS SDK to buffer your input stream.`);
        } catch {}
      throw e;
    }
  },
  Uo = {
    name: `flexibleChecksumsInputMiddleware`,
    toMiddleware: `serializerMiddleware`,
    relation: `before`,
    tags: [`BODY_CHECKSUM`],
    override: !0
  },
  Wo = (e, t) => (n, r) => async (i) => {
    let a = i.input,
      { requestValidationModeMember: o } = t,
      s = await e.requestChecksumCalculation(),
      c = await e.responseChecksumValidation();
    switch (s) {
      case re.WHEN_REQUIRED:
        ue(r, `FLEXIBLE_CHECKSUMS_REQ_WHEN_REQUIRED`, `a`);
        break;
      case re.WHEN_SUPPORTED:
        ue(r, `FLEXIBLE_CHECKSUMS_REQ_WHEN_SUPPORTED`, `Z`);
    }
    switch (c) {
      case ae.WHEN_REQUIRED:
        ue(r, `FLEXIBLE_CHECKSUMS_RES_WHEN_REQUIRED`, `c`);
        break;
      case ae.WHEN_SUPPORTED:
        ue(r, `FLEXIBLE_CHECKSUMS_RES_WHEN_SUPPORTED`, `b`);
    }
    return o && !a[o] && c === ae.WHEN_SUPPORTED && (a[o] = `ENABLED`), n(i);
  },
  Go = (e = []) => {
    let t = [],
      n = Ro.length;
    for (let r of e) {
      let e = Ro.indexOf(r);
      e === -1 ? (t[n++] = r) : (t[e] = r);
    }
    return t.filter(Boolean);
  },
  Ko = (e) => {
    let t = e.lastIndexOf(`-`);
    if (t !== -1) {
      let n = e.slice(t + 1);
      if (!n.startsWith(`0`)) {
        let e = parseInt(n, 10);
        if (!isNaN(e) && e >= 1 && e <= 1e4) return !0;
      }
    }
    return !1;
  },
  qo = async (e, { checksumAlgorithmFn: t, base64Encoder: n }) =>
    n(await Bo(t, e)),
  Jo = async (e, { config: t, responseAlgorithms: n, logger: r }) => {
    let i = Go(n),
      { body: a, headers: o } = e;
    for (let n of i) {
      let i = Ya(n),
        s = o[i];
      if (s) {
        let o;
        try {
          o = zo(n, t);
        } catch (e) {
          if (n === _.CRC64NVME) {
            r?.warn(
              `Skipping ${_.CRC64NVME} checksum validation: ${e.message}`
            );
            continue;
          }
          throw e;
        }
        let { base64Encoder: c } = t;
        if (Qa(a)) {
          e.body = fn({
            expectedChecksum: s,
            checksumSourceLocation: i,
            checksum: new o(),
            source: a,
            base64Encoder: c
          });
          return;
        }
        let l = await qo(a, { checksumAlgorithmFn: o, base64Encoder: c });
        if (l === s) break;
        throw Error(
          `Checksum mismatch: expected "${l}" but received "${s}" in response header "${i}".`
        );
      }
    }
  },
  Yo = {
    name: `flexibleChecksumsResponseMiddleware`,
    toMiddleware: `deserializerMiddleware`,
    relation: `after`,
    tags: [`BODY_CHECKSUM`],
    override: !0
  },
  Xo = (e, t) => (n, r) => async (i) => {
    if (!s.isInstance(i.request)) return n(i);
    let a = i.input,
      o = await n(i),
      c = o.response,
      { requestValidationModeMember: l, responseAlgorithms: u } = t;
    if (l && a[l] === `ENABLED`) {
      let { clientName: t, commandName: n } = r,
        i = Object.keys(e.checksumAlgorithms ?? {}).filter((e) => {
          let t = Ya(e);
          return c.headers[t] !== void 0;
        }),
        a = Go([...(u ?? []), ...i]);
      if (
        t === `S3Client` &&
        n === `GetObjectCommand` &&
        a.every((e) => {
          let t = Ya(e),
            n = c.headers[t];
          return !n || Ko(n);
        })
      )
        return o;
      await Jo(c, { config: e, responseAlgorithms: a, logger: r.logger });
    }
    return o;
  },
  Zo = (e, t) => ({
    applyToStack: (n) => {
      n.add(Ho(e, t), Vo),
        n.addRelativeTo(Wo(e, t), Uo),
        n.addRelativeTo(Xo(e, t), Yo);
    }
  }),
  Qo = (e) => {
    let {
      requestChecksumCalculation: t,
      responseChecksumValidation: n,
      requestStreamBufferSize: r
    } = e;
    return Object.assign(e, {
      requestChecksumCalculation: u(t ?? ie),
      responseChecksumValidation: u(n ?? oe),
      requestStreamBufferSize: Number(r ?? 0),
      checksumAlgorithms: e.checksumAlgorithms ?? {}
    });
  },
  $o = `content-length`,
  es = `x-amz-decoded-content-length`;
function ts() {
  return (e, t) => async (n) => {
    let { request: r } = n;
    if (s.isInstance(r) && !($o in r.headers) && !(es in r.headers)) {
      let e = `Are you using a Stream of unknown length as the Body of a PutObject request? Consider using Upload instead from @aws-sdk/lib-storage.`;
      typeof t?.logger?.warn == `function` && !(t.logger instanceof ai)
        ? t.logger.warn(e)
        : console.warn(e);
    }
    return e({ ...n });
  };
}
var ns = {
    step: `finalizeRequest`,
    tags: [`CHECK_CONTENT_LENGTH_HEADER`],
    name: `getCheckContentLengthHeaderPlugin`,
    override: !0
  },
  rs = (e) => ({
    applyToStack: (e) => {
      e.add(ts(), ns);
    }
  }),
  is = (e) => (t, n) => async (r) => {
    let i = await e.region(),
      a = e.region,
      o = () => {};
    n.__s3RegionRedirect &&
      (Object.defineProperty(e, 'region', {
        writable: !1,
        value: async () => n.__s3RegionRedirect
      }),
      (o = () =>
        Object.defineProperty(e, 'region', { writable: !0, value: a })));
    try {
      let a = await t(r);
      if (n.__s3RegionRedirect && (o(), i !== (await e.region())))
        throw Error(`Region was not restored following S3 region redirect.`);
      return a;
    } catch (e) {
      throw (o(), e);
    }
  },
  as = {
    tags: [`REGION_REDIRECT`, `S3`],
    name: `regionRedirectEndpointMiddleware`,
    override: !0,
    relation: `before`,
    toMiddleware: `endpointV2Middleware`
  };
function os(e) {
  return (t, n) => async (r) => {
    try {
      return await t(r);
    } catch (i) {
      if (e.followRegionRedirects) {
        let a = i?.$metadata?.httpStatusCode,
          o = n.commandName === `HeadBucketCommand`,
          s = i?.$response?.headers?.[`x-amz-bucket-region`];
        if (
          s &&
          (a === 301 ||
            (a === 400 &&
              (i?.name === `IllegalLocationConstraintException` || o)))
        ) {
          try {
            let t = s;
            n.logger?.debug(`Redirecting from ${await e.region()} to ${t}`),
              (n.__s3RegionRedirect = t),
              ue(n, `S3_REGION_REDIRECT`, `Ah`);
          } catch (e) {
            throw Error(`Region redirect failed: ` + e);
          }
          return t(r);
        }
      }
      throw i;
    }
  };
}
var ss = {
    step: `initialize`,
    tags: [`REGION_REDIRECT`, `S3`],
    name: `regionRedirectMiddleware`,
    override: !0
  },
  cs = (e) => ({
    applyToStack: (t) => {
      t.add(os(e), ss), t.addRelativeTo(is(e), as);
    }
  }),
  ls = class e {
    data;
    lastPurgeTime = Date.now();
    static EXPIRED_CREDENTIAL_PURGE_INTERVAL_MS = 3e4;
    constructor(e = {}) {
      this.data = e;
    }
    get(e) {
      let t = this.data[e];
      if (t) return t;
    }
    set(e, t) {
      return (this.data[e] = t), t;
    }
    delete(e) {
      delete this.data[e];
    }
    clear() {
      this.data = {};
    }
    async purgeExpired() {
      let t = Date.now();
      if (this.lastPurgeTime + e.EXPIRED_CREDENTIAL_PURGE_INTERVAL_MS > t)
        return;
      let n = this.data;
      for (let e in n) {
        let r = n[e];
        if (!r.isRefreshing) {
          let i = await r.identity;
          i.expiration &&
            i.expiration.getTime() < t &&
            n[e] === r &&
            delete n[e];
        }
      }
    }
  },
  us = class {
    _identity;
    isRefreshing;
    accessed;
    constructor(e, t = !1, n = Date.now()) {
      (this._identity = e), (this.isRefreshing = t), (this.accessed = n);
    }
    get identity() {
      return (this.accessed = Date.now()), this._identity;
    }
  },
  ds = class e {
    createSessionFn;
    cache;
    static REFRESH_WINDOW_MS = 6e4;
    accessKeyId;
    cacheGeneration = 0;
    constructor(e, t = new ls()) {
      (this.createSessionFn = e), (this.cache = t);
    }
    async getS3ExpressIdentity(t, n) {
      let r = n.Bucket,
        { cache: i } = this;
      t.accessKeyId !== this.accessKeyId &&
        ((this.accessKeyId = t.accessKeyId), this.cacheGeneration++, i.clear());
      let a = this.cacheGeneration,
        o = i.get(r);
      return o
        ? o.identity.then((t) =>
            (t.expiration?.getTime() ?? 0) < Date.now()
              ? i.set(r, new us(this.getIdentity(r))).identity
              : ((t.expiration?.getTime() ?? 0) <
                  Date.now() + e.REFRESH_WINDOW_MS &&
                  !o.isRefreshing &&
                  ((o.isRefreshing = !0),
                  this.getIdentity(r).then((e) => {
                    a === this.cacheGeneration &&
                      i.set(r, new us(Promise.resolve(e)));
                  })),
                t)
          )
        : i.set(r, new us(this.getIdentity(r))).identity;
    }
    async getIdentity(e) {
      await this.cache.purgeExpired().catch((e) => {
        console.warn(
          `Error while clearing expired entries in S3ExpressIdentityCache: 
` + e
        );
      });
      let t = await this.createSessionFn(e);
      if (!t.Credentials?.AccessKeyId || !t.Credentials?.SecretAccessKey)
        throw Error(
          `s3#createSession response credential missing AccessKeyId or SecretAccessKey.`
        );
      return {
        accessKeyId: t.Credentials.AccessKeyId,
        secretAccessKey: t.Credentials.SecretAccessKey,
        sessionToken: t.Credentials.SessionToken,
        expiration: t.Credentials.Expiration
          ? new Date(t.Credentials.Expiration)
          : void 0
      };
    }
  },
  fs = (e, { session: t }) => {
    let [n, r] = t,
      {
        forcePathStyle: i,
        useAccelerateEndpoint: a,
        disableMultiregionAccessPoints: o,
        followRegionRedirects: s,
        s3ExpressIdentityProvider: c,
        bucketEndpoint: l,
        expectContinueHeader: u
      } = e;
    return Object.assign(e, {
      forcePathStyle: i ?? !1,
      useAccelerateEndpoint: a ?? !1,
      disableMultiregionAccessPoints: o ?? !1,
      followRegionRedirects: s ?? !1,
      s3ExpressIdentityProvider:
        c ?? new ds(async (e) => n().send(new r({ Bucket: e }))),
      bucketEndpoint: l ?? !1,
      expectContinueHeader: u ?? 2097152
    });
  },
  ps = (e) => (e, t) => async (n) => {
    let r = await e(n),
      { response: i } = r;
    if (Se.isInstance(i) && i.headers.expires) {
      i.headers.expiresstring = i.headers.expires;
      try {
        qe(i.headers.expires);
      } catch (e) {
        t.logger?.warn(
          `AWS SDK Warning for ${t.clientName}::${t.commandName} response parsing (${i.headers.expires}): ${e}`
        ),
          delete i.headers.expires;
      }
    }
    return r;
  },
  ms = {
    tags: [`S3`],
    name: `s3ExpiresMiddleware`,
    override: !0,
    relation: `after`,
    toMiddleware: `deserializerMiddleware`
  },
  hs = (e) => ({
    applyToStack: (t) => {
      t.addRelativeTo(ps(e), ms);
    }
  }),
  gs = `sigv4-s3express`,
  _s = `x-amz-s3session-token`,
  vs = (e) => (t, n) => async (r) => {
    if (n.endpointV2) {
      let t = n.endpointV2,
        i = t.properties?.authSchemes?.[0]?.name === gs;
      if (
        ((t.properties?.backend === `S3Express` ||
          t.properties?.bucketType === `Directory`) &&
          (ue(n, `S3_EXPRESS_BUCKET`, `J`), (n.isS3ExpressBucket = !0)),
        i)
      ) {
        let t = r.input.Bucket;
        if (t) {
          let i = await e.s3ExpressIdentityProvider.getS3ExpressIdentity(
            await e.credentials(),
            { Bucket: t }
          );
          (n.s3ExpressIdentity = i),
            s.isInstance(r.request) &&
              i.sessionToken &&
              (r.request.headers[_s] = i.sessionToken);
        }
      }
    }
    return t(r);
  },
  ys = {
    name: `s3ExpressMiddleware`,
    step: `build`,
    tags: [`S3`, `S3_EXPRESS`],
    override: !0
  },
  bs = (e) => ({
    applyToStack: (t) => {
      t.add(vs(e), ys);
    }
  }),
  xs = async (e, t, n, r) => {
    let i = await r.signWithCredentials(n, e, {});
    if (i.headers[`X-Amz-Security-Token`] || i.headers[`x-amz-security-token`])
      throw Error(
        `X-Amz-Security-Token must not be set for s3-express requests.`
      );
    return i;
  },
  Ss = (e) => (e) => {
    throw e;
  },
  Cs = (e, t) => {},
  ws = (e) => (t, n) => async (r) => {
    if (!s.isInstance(r.request)) return t(r);
    let a = i(n).selectedHttpAuthScheme;
    if (!a)
      throw Error(`No HttpAuthScheme was selected: unable to sign request`);
    let {
        httpAuthOption: { signingProperties: o = {} },
        identity: c,
        signer: l
      } = a,
      u;
    u = n.s3ExpressIdentity
      ? await xs(n.s3ExpressIdentity, o, r.request, await e.signer())
      : await l.sign(r.request, c, o);
    let d = await t({ ...r, request: u }).catch((l.errorHandler || Ss)(o));
    return (l.successHandler || Cs)(d.response, o), d;
  },
  Ts = (e) => ({
    applyToStack: (t) => {
      t.addRelativeTo(ws(e), yi);
    }
  });
function Es(e) {
  return new ReadableStream({
    start(t) {
      t.enqueue(e), t.close();
    }
  });
}
var Ds = {
    CopyObjectCommand: !0,
    UploadPartCopyCommand: !0,
    CompleteMultipartUploadCommand: !0
  },
  Os = (e) => (t, n) => async (r) => {
    let i = await t(r),
      { response: a } = i;
    if (!Se.isInstance(a)) return i;
    let { statusCode: o, body: s } = a;
    if (o < 200 || o >= 300) return i;
    let c = await ks(s, e);
    if (((a.body = Es(c)), c.length === 0 && Ds[n.commandName])) {
      let e = Error(`S3 aborted request`);
      throw (
        ((e.$metadata = { httpStatusCode: 503 }), (e.name = `InternalError`), e)
      );
    }
    let l = e.utf8Encoder(c.subarray(c.length - 16));
    return l && l.endsWith(`</Error>`) && (a.statusCode = 503), i;
  },
  ks = (e = new Uint8Array(), t) =>
    e instanceof Uint8Array
      ? Promise.resolve(e)
      : t.streamCollector(e) || Promise.resolve(new Uint8Array()),
  As = {
    relation: `after`,
    toMiddleware: `deserializerMiddleware`,
    tags: [`THROW_200_EXCEPTIONS`, `S3`],
    name: `throw200ExceptionsMiddleware`,
    override: !0
  },
  js = (e) => ({
    applyToStack: (t) => {
      t.addRelativeTo(Os(e), As);
    }
  }),
  Ms = (e) =>
    typeof e == `string` && e.indexOf(`arn:`) === 0 && e.split(`:`).length >= 6;
function Ns(e) {
  return (t, n) => async (r) => {
    if (e.bucketEndpoint) {
      let e = n.endpointV2;
      if (e) {
        let t = r.input.Bucket;
        if (typeof t == `string`)
          try {
            let r = new URL(t);
            n.endpointV2 = { ...e, url: r };
          } catch (e) {
            let r = `@aws-sdk/middleware-sdk-s3: bucketEndpoint=true was set but Bucket=${t} could not be parsed as URL.`;
            throw (
              (n.logger?.constructor?.name === `NoOpLogger`
                ? console.warn(r)
                : n.logger?.warn?.(r),
              e)
            );
          }
      }
    }
    return t(r);
  };
}
var Ps = {
  name: `bucketEndpointMiddleware`,
  override: !0,
  relation: `after`,
  toMiddleware: `endpointV2Middleware`
};
function Fs({ bucketEndpoint: e }) {
  return (t) => async (n) => {
    let {
      input: { Bucket: r }
    } = n;
    if (!e && typeof r == `string` && !Ms(r) && r.indexOf(`/`) >= 0) {
      let e = Error(`Bucket name shouldn't contain '/', received '${r}'`);
      throw ((e.name = `InvalidBucketName`), e);
    }
    return t({ ...n });
  };
}
var Is = {
    step: `initialize`,
    tags: [`VALIDATE_BUCKET_NAME`],
    name: `validateBucketNameMiddleware`,
    override: !0
  },
  Ls = (e) => ({
    applyToStack: (t) => {
      t.add(Fs(e), Is), t.addRelativeTo(Ns(e), Ps);
    }
  }),
  Rs = class {
    queryCompat;
    errorRegistry;
    constructor(e = !1) {
      this.queryCompat = e;
    }
    resolveRestContentType(e, t) {
      let n = t.getMemberSchemas(),
        r = Object.values(n).find((e) => !!e.getMergedTraits().httpPayload);
      if (r)
        return (
          r.getMergedTraits().mediaType ||
          (r.isStringSchema()
            ? `text/plain`
            : r.isBlobSchema()
              ? `application/octet-stream`
              : e)
        );
      if (
        !t.isUnitSchema() &&
        Object.values(n).find((e) => {
          let {
            httpQuery: t,
            httpQueryParams: n,
            httpHeader: r,
            httpLabel: i,
            httpPrefixHeaders: a
          } = e.getMergedTraits();
          return !t && !n && !r && !i && a === void 0;
        })
      )
        return e;
    }
    async getErrorSchemaOrThrowBaseException(e, t, n, r, i, a) {
      let o = e;
      e.includes(`#`) && ([, o] = e.split(`#`));
      let s = {
        $metadata: i,
        $fault: n.statusCode < 500 ? `client` : `server`
      };
      if (!this.errorRegistry)
        throw Error(`@aws-sdk/core/protocols - error handler not initialized.`);
      try {
        return {
          errorSchema:
            a?.(this.errorRegistry, o) ?? this.errorRegistry.getSchema(e),
          errorMetadata: s
        };
      } catch {
        r.message = r.message ?? r.Message ?? `UnknownError`;
        let e = this.errorRegistry,
          t = e.getBaseException();
        if (t) {
          let n = e.getErrorCtor(t) ?? Error;
          throw this.decorateServiceException(
            Object.assign(new n({ name: o }), s),
            r
          );
        }
        let n = r,
          i =
            n?.message ?? n?.Message ?? n?.Error?.Message ?? n?.Error?.message;
        throw this.decorateServiceException(
          Object.assign(Error(i), { name: o }, s),
          r
        );
      }
    }
    compose(e, t, n) {
      let r = n;
      t.includes(`#`) && ([r] = t.split(`#`));
      let i = Yn.for(r),
        a = Yn.for(`smithy.ts.sdk.synthetic.` + n);
      e.copyFrom(i), e.copyFrom(a), (this.errorRegistry = e);
    }
    decorateServiceException(e, t = {}) {
      if (this.queryCompat) {
        let n = e.Message ?? t.Message,
          r = Yr(e, t);
        n && (r.message = n);
        let i = r.Error ?? {};
        (i.Type = r.Error?.Type),
          (i.Code = r.Error?.Code),
          (i.Message = r.Error?.message ?? r.Error?.Message ?? n),
          (r.Error = i);
        let a = r.$metadata.requestId;
        return a && (r.RequestId = a), r;
      }
      return Yr(e, t);
    }
    setQueryCompatError(e, t) {
      let n = t.headers?.[`x-amzn-query-error`];
      if (e !== void 0 && n != null) {
        let [t, r] = n.split(`;`),
          i = Object.keys(e),
          a = { Code: t, Type: r };
        (e.Code = t), (e.Type = r);
        for (let t = 0; t < i.length; t++) {
          let n = i[t];
          a[n === `message` ? `Message` : n] = e[n];
        }
        delete a.__type, (e.Error = a);
      }
    }
    queryCompatOutput(e, t) {
      e.Error && (t.Error = e.Error),
        e.Type && (t.Type = e.Type),
        e.Code && (t.Code = e.Code);
    }
    findQueryCompatibleError(e, t) {
      try {
        return e.getSchema(t);
      } catch {
        return e.find(
          (e) => Gn.of(e).getMergedTraits().awsQueryError?.[0] === t
        );
      }
    }
  },
  zs = /[&<>"]/g,
  Bs = { '&': `&amp;`, '<': `&lt;`, '>': `&gt;`, '"': `&quot;` };
function Vs(e) {
  return e.replace(zs, (e) => Bs[e]);
}
var Hs = /[&"'<>\r\n\u0085\u2028]/g,
  Us = {
    '&': `&amp;`,
    '"': `&quot;`,
    "'": `&apos;`,
    '<': `&lt;`,
    '>': `&gt;`,
    '\r': `&#x0D;`,
    '\n': `&#x0A;`,
    '': `&#x85;`,
    '\u2028': `&#x2028;`
  };
function Ws(e) {
  return e.replace(Hs, (e) => Us[e]);
}
var Gs = class {
    value;
    constructor(e) {
      this.value = e;
    }
    toString() {
      return Ws(`` + this.value);
    }
  },
  Ks = class e {
    name;
    children;
    attributes = {};
    static of(t, n, r) {
      let i = new e(t);
      return (
        n !== void 0 && i.addChildNode(new Gs(n)),
        r !== void 0 && i.withName(r),
        i
      );
    }
    constructor(e, t = []) {
      (this.name = e), (this.children = t);
    }
    withName(e) {
      return (this.name = e), this;
    }
    addAttribute(e, t) {
      return (this.attributes[e] = t), this;
    }
    addChildNode(e) {
      return this.children.push(e), this;
    }
    removeAttribute(e) {
      return delete this.attributes[e], this;
    }
    n(e) {
      return (this.name = e), this;
    }
    c(e) {
      return this.children.push(e), this;
    }
    a(e, t) {
      return t != null && (this.attributes[e] = t), this;
    }
    cc(t, n, r = n) {
      if (t[n] != null) {
        let i = e.of(n, t[n]).withName(r);
        this.c(i);
      }
    }
    l(e, t, n, r) {
      e[t] != null &&
        r().map((e) => {
          e.withName(n), this.c(e);
        });
    }
    lc(t, n, r, i) {
      if (t[n] != null) {
        let t = i(),
          n = new e(r);
        t.map((e) => {
          n.c(e);
        }),
          this.c(n);
      }
    }
    toString() {
      let e = !!this.children.length,
        t = `<${this.name}`,
        n = this.attributes;
      for (let e of Object.keys(n)) {
        let r = n[e];
        r != null && (t += ` ${e}="${Vs(`` + r)}"`);
      }
      return (t += e
        ? `>${this.children.map((e) => e.toString()).join(``)}</${this.name}>`
        : `/>`);
    }
  },
  qs;
function Js(e) {
  qs ||= new DOMParser();
  let t = qs.parseFromString(e, `application/xml`);
  if (t.getElementsByTagName(`parsererror`).length > 0)
    throw Error(`DOMParser XML parsing error.`);
  let n = (e) => {
    if (e.nodeType === Node.TEXT_NODE && e.textContent?.trim())
      return e.textContent;
    if (e.nodeType === Node.ELEMENT_NODE) {
      let t = e;
      if (t.attributes.length === 0 && t.childNodes.length === 0) return ``;
      let r = {},
        i = Array.from(t.attributes);
      for (let e of i) r[`${e.name}`] = e.value;
      let a = Array.from(t.childNodes);
      for (let e of a) {
        let o = n(e);
        if (o != null) {
          let t = e.nodeName;
          if (a.length === 1 && i.length === 0 && t === `#text`) return o;
          t in r
            ? Array.isArray(r[t])
              ? r[t].push(o)
              : (r[t] = [r[t], o])
            : (r[t] = o);
        } else if (a.length === 1 && i.length === 0) return t.textContent;
      }
      return r;
    }
    return null;
  };
  return { [t.documentElement.nodeName]: n(t.documentElement) };
}
var Ys = class {
    serdeContext;
    setSerdeContext(e) {
      this.serdeContext = e;
    }
  },
  Xs = class {
    from;
    to;
    keys;
    constructor(e, t) {
      (this.from = e), (this.to = t);
      let n = Object.keys(this.from),
        r = new Set(n);
      r.delete(`__type`), (this.keys = r);
    }
    mark(e) {
      this.keys.delete(e);
    }
    hasUnknown() {
      return this.keys.size === 1 && Object.keys(this.to).length === 0;
    }
    writeUnknown() {
      if (this.hasUnknown()) {
        let e = this.keys.values().next().value,
          t = this.from[e];
        this.to.$unknown = [e, t];
      }
    }
  };
function Zs(e) {
  Object.defineProperty(e, '__proto__', {
    value: void 0,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
var Qs = class extends Ys {
    settings;
    stringDeserializer;
    constructor(e) {
      super(), (this.settings = e), (this.stringDeserializer = new sr(e));
    }
    setSerdeContext(e) {
      (this.serdeContext = e), this.stringDeserializer.setSerdeContext(e);
    }
    read(e, t, n) {
      let r = Gn.of(e),
        i = r.getMemberSchemas();
      if (
        r.isStructSchema() &&
        r.isMemberSchema() &&
        Object.values(i).find((e) => !!e.getMemberTraits().eventPayload)
      ) {
        let e = {},
          n = Object.keys(i)[0];
        return (e[n] = i[n].isBlobSchema() ? t : this.read(i[n], t)), e;
      }
      let a = (this.serdeContext?.utf8Encoder ?? _e)(t),
        o = this.parseXml(a);
      return this.readSchema(e, n ? o[n] : o);
    }
    readSchema(e, t) {
      let n = Gn.of(e);
      if (n.isUnitSchema()) return;
      let r = n.getMergedTraits();
      if (n.isListSchema() && !Array.isArray(t)) return this.readSchema(n, [t]);
      if (t == null) return t;
      if (typeof t == `object`) {
        let e = !!r.xmlFlattened;
        if (n.isListSchema()) {
          let r = n.getValueSchema(),
            i = [],
            a = r.getMergedTraits().xmlName ?? `member`,
            o = e ? t : (t[0] ?? t)[a];
          if (o == null) return i;
          let s = Array.isArray(o) ? o : [o];
          for (let e of s) i.push(this.readSchema(r, e));
          return i;
        }
        let i = {};
        if (n.isMapSchema()) {
          let r = n.getKeySchema(),
            a = n.getValueSchema(),
            o;
          o = e
            ? Array.isArray(t)
              ? t
              : [t]
            : Array.isArray(t.entry)
              ? t.entry
              : [t.entry];
          let s = r.getMergedTraits().xmlName ?? `key`,
            c = a.getMergedTraits().xmlName ?? `value`;
          for (let e of o) {
            let t = e[s],
              n = e[c];
            t === `__proto__` && Zs(i), (i[t] = this.readSchema(a, n));
          }
          return i;
        }
        if (n.isStructSchema()) {
          let e = n.isUnionSchema(),
            r;
          e && (r = new Xs(t, i));
          for (let [a, o] of n.structIterator()) {
            let n = o.getMergedTraits(),
              s = n.httpPayload
                ? n.xmlName ?? o.getName()
                : o.getMemberTraits().xmlName ?? a;
            e && r.mark(s), t[s] != null && (i[a] = this.readSchema(o, t[s]));
          }
          return e && r.writeUnknown(), i;
        }
        if (n.isDocumentSchema()) return t;
        throw Error(
          `@aws-sdk/core/protocols - xml deserializer unhandled schema type for ${n.getName(
            !0
          )}`
        );
      }
      return n.isListSchema()
        ? []
        : n.isMapSchema() || n.isStructSchema()
          ? {}
          : this.stringDeserializer.read(n, t);
    }
    parseXml(e) {
      if (e.length) {
        let t;
        try {
          t = Js(e);
        } catch (t) {
          throw (
            (t &&
              typeof t == `object` &&
              Object.defineProperty(t, '$responseBodyText', { value: e }),
            t)
          );
        }
        let n = `#text`,
          r = Object.keys(t)[0],
          i = t[r];
        return i[n] && ((i[r] = i[n]), delete i[n]), ii(i);
      }
      return {};
    }
  },
  $s = (e, t) => {
    if (t?.Error?.Code !== void 0) return t.Error.Code;
    if (t?.Code !== void 0) return t.Code;
    if (e.statusCode == 404) return `NotFound`;
  },
  ec = class extends Ys {
    settings;
    stringBuffer;
    byteBuffer;
    buffer;
    constructor(e) {
      super(), (this.settings = e);
    }
    write(e, t) {
      let n = Gn.of(e);
      if (n.isStringSchema() && typeof t == `string`) this.stringBuffer = t;
      else if (n.isBlobSchema())
        this.byteBuffer =
          `byteLength` in t ? t : (this.serdeContext?.base64Decoder ?? me)(t);
      else {
        this.buffer = this.writeStruct(n, t, void 0);
        let e = n.getMergedTraits();
        e.httpPayload && !e.xmlName && this.buffer.withName(n.getName());
      }
    }
    flush() {
      if (this.byteBuffer !== void 0) {
        let e = this.byteBuffer;
        return delete this.byteBuffer, e;
      }
      if (this.stringBuffer !== void 0) {
        let e = this.stringBuffer;
        return delete this.stringBuffer, e;
      }
      let e = this.buffer;
      return (
        this.settings.xmlNamespace &&
          (e?.attributes?.xmlns ||
            e.addAttribute(`xmlns`, this.settings.xmlNamespace)),
        delete this.buffer,
        e.toString()
      );
    }
    writeStruct(e, t, n) {
      let r = e.getMergedTraits(),
        i =
          e.isMemberSchema() && !r.httpPayload
            ? e.getMemberTraits().xmlName ?? e.getMemberName()
            : r.xmlName ?? e.getName();
      if (!i || !e.isStructSchema())
        throw Error(
          `@aws-sdk/core/protocols - xml serializer, cannot write struct with empty name or non-struct, schema=${e.getName(
            !0
          )}.`
        );
      let a = Ks.of(i),
        [o, s] = this.getXmlnsAttribute(e, n);
      for (let [n, r] of e.structIterator()) {
        let e = t[n];
        if (e != null || r.isIdempotencyToken()) {
          if (r.getMergedTraits().xmlAttribute) {
            a.addAttribute(
              r.getMergedTraits().xmlName ?? n,
              this.writeSimple(r, e)
            );
            continue;
          }
          if (r.isListSchema()) this.writeList(r, e, a, s);
          else if (r.isMapSchema()) this.writeMap(r, e, a, s);
          else if (r.isStructSchema())
            a.addChildNode(this.writeStruct(r, e, s));
          else {
            let t = Ks.of(r.getMergedTraits().xmlName ?? r.getMemberName());
            this.writeSimpleInto(r, e, t, s), a.addChildNode(t);
          }
        }
      }
      let { $unknown: c } = t;
      if (
        c &&
        e.isUnionSchema() &&
        Array.isArray(c) &&
        Object.keys(t).length === 1
      ) {
        let [e, n] = c,
          r = Ks.of(e);
        if (typeof n != `string`) {
          if (t instanceof Ks || t instanceof Gs) a.addChildNode(t);
          else
            throw Error(
              `@aws-sdk - $unknown union member in XML requires value of type string, @aws-sdk/xml-builder::XmlNode or XmlText.`
            );
        }
        this.writeSimpleInto(0, n, r, s), a.addChildNode(r);
      }
      return s && a.addAttribute(o, s), a;
    }
    writeList(e, t, n, r) {
      if (!e.isMemberSchema())
        throw Error(
          `@aws-sdk/core/protocols - xml serializer, cannot write non-member list: ${e.getName(
            !0
          )}`
        );
      let i = e.getMergedTraits(),
        a = e.getValueSchema(),
        o = a.getMergedTraits(),
        s = !!o.sparse,
        c = !!i.xmlFlattened,
        [l, u] = this.getXmlnsAttribute(e, r),
        d = (t, n) => {
          if (a.isListSchema())
            this.writeList(a, Array.isArray(n) ? n : [n], t, u);
          else if (a.isMapSchema()) this.writeMap(a, n, t, u);
          else if (a.isStructSchema()) {
            let r = this.writeStruct(a, n, u);
            t.addChildNode(
              r.withName(
                c ? i.xmlName ?? e.getMemberName() : o.xmlName ?? `member`
              )
            );
          } else {
            let r = Ks.of(
              c ? i.xmlName ?? e.getMemberName() : o.xmlName ?? `member`
            );
            this.writeSimpleInto(a, n, r, u), t.addChildNode(r);
          }
        };
      if (c) for (let e of t) (s || e != null) && d(n, e);
      else {
        let r = Ks.of(i.xmlName ?? e.getMemberName());
        u && r.addAttribute(l, u);
        for (let e of t) (s || e != null) && d(r, e);
        n.addChildNode(r);
      }
    }
    writeMap(e, t, n, r, i = !1) {
      if (!e.isMemberSchema())
        throw Error(
          `@aws-sdk/core/protocols - xml serializer, cannot write non-member map: ${e.getName(
            !0
          )}`
        );
      let a = e.getMergedTraits(),
        o = e.getKeySchema(),
        s = o.getMergedTraits().xmlName ?? `key`,
        c = e.getValueSchema(),
        l = c.getMergedTraits(),
        u = l.xmlName ?? `value`,
        d = !!l.sparse,
        f = !!a.xmlFlattened,
        [p, m] = this.getXmlnsAttribute(e, r),
        h = (e, t, n) => {
          let r = Ks.of(s, t),
            [i, a] = this.getXmlnsAttribute(o, m);
          a && r.addAttribute(i, a), e.addChildNode(r);
          let l = Ks.of(u);
          c.isListSchema()
            ? this.writeList(c, n, l, m)
            : c.isMapSchema()
              ? this.writeMap(c, n, l, m, !0)
              : c.isStructSchema()
                ? (l = this.writeStruct(c, n, m))
                : this.writeSimpleInto(c, n, l, m),
            e.addChildNode(l);
        };
      if (f)
        for (let r in t) {
          let i = t[r];
          if (d || i != null) {
            let t = Ks.of(a.xmlName ?? e.getMemberName());
            h(t, r, i), n.addChildNode(t);
          }
        }
      else {
        let r;
        i ||
          ((r = Ks.of(a.xmlName ?? e.getMemberName())),
          m && r.addAttribute(p, m),
          n.addChildNode(r));
        for (let e in t) {
          let a = t[e];
          if (d || a != null) {
            let t = Ks.of(`entry`);
            h(t, e, a), (i ? n : r).addChildNode(t);
          }
        }
      }
    }
    writeSimple(e, t) {
      if (t === null)
        throw Error(
          `@aws-sdk/core/protocols - (XML serializer) cannot write null value.`
        );
      let n = Gn.of(e),
        r = null;
      if (t && typeof t == `object`) {
        if (n.isBlobSchema()) r = (this.serdeContext?.base64Encoder ?? he)(t);
        else if (n.isTimestampSchema() && t instanceof Date)
          switch (dr(n, this.settings)) {
            case 5:
              r = t.toISOString().replace(`.000Z`, `Z`);
              break;
            case 6:
              r = Ue(t);
              break;
            case 7:
              r = String(t.getTime() / 1e3);
              break;
            default:
              console.warn(`Missing timestamp format, using http date`, t),
                (r = Ue(t));
          }
        else if (n.isBigDecimalSchema() && t)
          return t instanceof Tt ? t.string : String(t);
        else if (n.isMapSchema() || n.isListSchema())
          throw Error(
            `@aws-sdk/core/protocols - xml serializer, cannot call _write() on List/Map schema, call writeList or writeMap() instead.`
          );
        else
          throw Error(
            `@aws-sdk/core/protocols - xml serializer, unhandled schema type for object value and schema: ${n.getName(
              !0
            )}`
          );
      }
      if (
        ((n.isBooleanSchema() ||
          n.isNumericSchema() ||
          n.isBigIntegerSchema() ||
          n.isBigDecimalSchema()) &&
          (r = String(t)),
        n.isStringSchema() &&
          (r = t === void 0 && n.isIdempotencyToken() ? kn() : String(t)),
        r === null)
      )
        throw Error(`Unhandled schema-value pair ${n.getName(!0)}=${t}`);
      return r;
    }
    writeSimpleInto(e, t, n, r) {
      let i = this.writeSimple(e, t),
        a = Gn.of(e),
        o = new Gs(i),
        [s, c] = this.getXmlnsAttribute(a, r);
      c && n.addAttribute(s, c), n.addChildNode(o);
    }
    getXmlnsAttribute(e, t) {
      let [n, r] = e.getMergedTraits().xmlNamespace ?? [];
      return r && r !== t ? [n ? `xmlns:${n}` : `xmlns`, r] : [void 0, void 0];
    }
  },
  tc = class extends Ys {
    settings;
    constructor(e) {
      super(), (this.settings = e);
    }
    createSerializer() {
      let e = new ec(this.settings);
      return e.setSerdeContext(this.serdeContext), e;
    }
    createDeserializer() {
      let e = new Qs(this.settings);
      return e.setSerdeContext(this.serdeContext), e;
    }
  },
  nc = class extends or {
    codec;
    serializer;
    deserializer;
    mixin = new Rs();
    constructor(e) {
      super(e);
      let t = {
        timestampFormat: { useTrait: !0, default: 5 },
        httpBindings: !0,
        xmlNamespace: e.xmlNamespace,
        serviceNamespace: e.defaultNamespace
      };
      (this.codec = new tc(t)),
        (this.serializer = new ur(this.codec.createSerializer(), t)),
        (this.deserializer = new cr(this.codec.createDeserializer(), t));
    }
    getPayloadCodec() {
      return this.codec;
    }
    getShapeId() {
      return `aws.protocols#restXml`;
    }
    async serializeRequest(e, t, n) {
      let r = await super.serializeRequest(e, t, n),
        i = Gn.of(e.input);
      if (!r.headers[`content-type`]) {
        let e = this.mixin.resolveRestContentType(
          this.getDefaultContentType(),
          i
        );
        e && (r.headers[`content-type`] = e);
      }
      return (
        typeof r.body == `string` &&
          r.headers[`content-type`] === this.getDefaultContentType() &&
          !r.body.startsWith(`<?xml `) &&
          !this.hasUnstructuredPayloadBinding(i) &&
          (r.body = `<?xml version="1.0" encoding="UTF-8"?>` + r.body),
        r
      );
    }
    async deserializeResponse(e, t, n) {
      return super.deserializeResponse(e, t, n);
    }
    async handleError(e, t, n, r, i) {
      let a = $s(n, r) ?? `Unknown`;
      if (
        (this.mixin.compose(
          this.compositeErrorRegistry,
          a,
          this.options.defaultNamespace
        ),
        r.Error && typeof r.Error == `object`)
      )
        for (let e of Object.keys(r.Error))
          (r[e] = r.Error[e]),
            e.toLowerCase() === `message` && (r.message = r.Error[e]);
      r.RequestId && !i.requestId && (i.requestId = r.RequestId);
      let { errorSchema: o, errorMetadata: s } =
          await this.mixin.getErrorSchemaOrThrowBaseException(
            a,
            this.options.defaultNamespace,
            n,
            r,
            i
          ),
        c = Gn.of(o),
        l =
          r.Error?.message ??
          r.Error?.Message ??
          r.message ??
          r.Message ??
          `UnknownError`,
        u = new (this.compositeErrorRegistry.getErrorCtor(o) ?? Error)({});
      await this.deserializeHttpMessage(o, t, n, r);
      let d = {},
        f = this.codec.createDeserializer();
      for (let [e, t] of c.structIterator()) {
        let n = t.getMergedTraits().xmlName ?? e,
          i = r.Error?.[n] ?? r[n];
        d[e] = f.readSchema(t, i);
      }
      throw this.mixin.decorateServiceException(
        Object.assign(
          u,
          s,
          { $fault: c.getMergedTraits().error, message: l },
          d
        ),
        r
      );
    }
    getDefaultContentType() {
      return `application/xml`;
    }
    hasUnstructuredPayloadBinding(e) {
      for (let [, t] of e.structIterator())
        if (t.getMergedTraits().httpPayload)
          return !(t.isStructSchema() || t.isMapSchema() || t.isListSchema());
      return !1;
    }
  },
  rc = class extends nc {
    async serializeRequest(e, t, n) {
      let r = await super.serializeRequest(e, t, n),
        i = Gn.of(e.input),
        a = i.getSchema(),
        o = 0,
        s = a[6] ?? 0;
      if (t && typeof t == `object`)
        for (let [e, n] of i.structIterator()) {
          if (++o > s) break;
          if (e === `Bucket`) {
            if (!t.Bucket && n.getMergedTraits().httpLabel)
              throw Error(`No value provided for input HTTP label: Bucket.`);
            break;
          }
        }
      return r;
    }
  };
function ic(e) {
  return (t) => async (n) => {
    let { request: r } = n;
    if (
      e.expectContinueHeader !== !1 &&
      s.isInstance(r) &&
      r.body &&
      e.runtime === `node` &&
      e.requestHandler?.constructor?.name !== `FetchHttpHandler`
    ) {
      let t = !0;
      if (typeof e.expectContinueHeader == `number`)
        try {
          t =
            (Number(r.headers?.[`content-length`]) ??
              e.bodyLengthChecker?.(r.body) ??
              1 / 0) >= e.expectContinueHeader;
        } catch {}
      else t = !!e.expectContinueHeader;
      t && (r.headers.Expect = `100-continue`);
    }
    return t({ ...n, request: r });
  };
}
var ac = {
    step: `build`,
    tags: [`SET_EXPECT_HEADER`, `EXPECT_HEADER`],
    name: `addExpectContinueMiddleware`,
    override: !0
  },
  oc = (e) => ({
    applyToStack: (t) => {
      t.add(ic(e), ac);
    }
  });
function sc(e) {
  return (t) => async (n) => {
    let { CreateBucketConfiguration: r } = n.input,
      i = await e.region();
    return (
      !r?.LocationConstraint &&
        !r?.Location &&
        i !== `us-east-1` &&
        ((n.input.CreateBucketConfiguration =
          n.input.CreateBucketConfiguration ?? {}),
        (n.input.CreateBucketConfiguration.LocationConstraint = i)),
      t(n)
    );
  };
}
var cc = {
    step: `initialize`,
    tags: [`LOCATION_CONSTRAINT`, `CREATE_BUCKET_CONFIGURATION`],
    name: `locationConstraintMiddleware`,
    override: !0
  },
  lc = (e) => ({
    applyToStack: (t) => {
      t.add(sc(e), cc);
    }
  });
function uc(e) {
  return (t) => async (n) => {
    let r = { ...n.input };
    for (let t of [
      { target: `SSECustomerKey`, hash: `SSECustomerKeyMD5` },
      {
        target: `CopySourceSSECustomerKey`,
        hash: `CopySourceSSECustomerKeyMD5`
      }
    ]) {
      let n = r[t.target];
      if (n) {
        let i;
        typeof n == `string`
          ? pc(n, e)
            ? (i = e.base64Decoder(n))
            : ((i = e.utf8Decoder(n)), (r[t.target] = e.base64Encoder(i)))
          : ((i = ArrayBuffer.isView(n)
              ? new Uint8Array(n.buffer, n.byteOffset, n.byteLength)
              : new Uint8Array(n)),
            (r[t.target] = e.base64Encoder(i)));
        let a = new e.md5();
        a.update(i), (r[t.hash] = e.base64Encoder(await a.digest()));
      }
    }
    return t({ ...n, input: r });
  };
}
var dc = {
    name: `ssecMiddleware`,
    step: `initialize`,
    tags: [`SSE`],
    override: !0
  },
  fc = (e) => ({
    applyToStack: (t) => {
      t.add(uc(e), dc);
    }
  });
function pc(e, t) {
  if (!/^(?:[A-Za-z0-9+/]{4})*([A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(e))
    return !1;
  try {
    return t.base64Decoder(e).length === 32;
  } catch {
    return !1;
  }
}
var mc = class e {
  bytes;
  constructor(e) {
    if (((this.bytes = e), e.byteLength !== 8))
      throw Error(`Int64 buffers must be exactly 8 bytes`);
  }
  static fromNumber(t) {
    if (t > 0x8000000000000000 || t < -0x8000000000000000)
      throw Error(
        `${t} is too large (or, if negative, too small) to represent as an Int64`
      );
    let n = new Uint8Array(8);
    for (let e = 7, r = Math.abs(Math.round(t)); e > -1 && r > 0; e--, r /= 256)
      n[e] = r;
    return t < 0 && hc(n), new e(n);
  }
  valueOf() {
    let e = this.bytes.slice(0),
      t = e[0] & 128;
    return t && hc(e), parseInt(ee(e), 16) * (t ? -1 : 1);
  }
  toString() {
    return String(this.valueOf());
  }
};
function hc(e) {
  for (let t = 0; t < 8; t++) e[t] ^= 255;
  for (let t = 7; t > -1 && (e[t]++, e[t] === 0); t--);
}
var gc = class {
    toUtf8;
    fromUtf8;
    constructor(e, t) {
      (this.toUtf8 = e), (this.fromUtf8 = t);
    }
    format(e) {
      let t = [];
      for (let n in e) {
        if (!g(e, n)) continue;
        let r = this.fromUtf8(n);
        if (r.byteLength > 255)
          throw Error(
            `@smithy/core/event-streams - header name exceeds 255 bytes: ${r.byteLength}`
          );
        t.push(
          Uint8Array.from([r.byteLength]),
          r,
          this.formatHeaderValue(e[n])
        );
      }
      let n = new Uint8Array(t.reduce((e, t) => e + t.byteLength, 0)),
        r = 0;
      for (let e of t) n.set(e, r), (r += e.byteLength);
      return n;
    }
    formatHeaderValue(e) {
      switch (e.type) {
        case `boolean`:
          return Uint8Array.from([+!e.value]);
        case `byte`:
          return Uint8Array.from([2, e.value]);
        case `short`:
          let t = new DataView(new ArrayBuffer(3));
          return (
            t.setUint8(0, 3),
            t.setInt16(1, e.value, !1),
            new Uint8Array(t.buffer)
          );
        case `integer`:
          let n = new DataView(new ArrayBuffer(5));
          return (
            n.setUint8(0, 4),
            n.setInt32(1, e.value, !1),
            new Uint8Array(n.buffer)
          );
        case `long`:
          let r = new Uint8Array(9);
          return (r[0] = 5), r.set(e.value.bytes, 1), r;
        case `binary`:
          if (e.value.byteLength > Oc)
            throw Error(
              `@smithy/core/event-streams - header value (binary) exceeds ${Oc} bytes: ${e.value.byteLength}`
            );
          let i = new DataView(new ArrayBuffer(3 + e.value.byteLength));
          i.setUint8(0, 6), i.setUint16(1, e.value.byteLength, !1);
          let a = new Uint8Array(i.buffer);
          return a.set(e.value, 3), a;
        case `string`:
          let o = this.fromUtf8(e.value);
          if (o.byteLength > Oc)
            throw Error(
              `@smithy/core/event-streams - header value (string) exceeds ${Oc} bytes: ${o.byteLength}`
            );
          let s = new DataView(new ArrayBuffer(3 + o.byteLength));
          s.setUint8(0, 7), s.setUint16(1, o.byteLength, !1);
          let c = new Uint8Array(s.buffer);
          return c.set(o, 3), c;
        case `timestamp`:
          let l = new Uint8Array(9);
          return (
            (l[0] = 8), l.set(mc.fromNumber(e.value.valueOf()).bytes, 1), l
          );
        case `uuid`:
          if (!Dc.test(e.value))
            throw Error(`Invalid UUID received: ${e.value}`);
          let u = new Uint8Array(17);
          return (u[0] = 9), u.set(te(e.value.replace(/-/g, ``)), 1), u;
      }
    }
    parse(e) {
      let t = {},
        n = 0;
      for (; n < e.byteLength; ) {
        let r = e.getUint8(n++),
          i = this.toUtf8(new Uint8Array(e.buffer, e.byteOffset + n, r));
        switch (((n += r), e.getUint8(n++))) {
          case 0:
            t[i] = { type: vc, value: !0 };
            break;
          case 1:
            t[i] = { type: vc, value: !1 };
            break;
          case 2:
            t[i] = { type: yc, value: e.getInt8(n++) };
            break;
          case 3:
            (t[i] = { type: bc, value: e.getInt16(n, !1) }), (n += 2);
            break;
          case 4:
            (t[i] = { type: xc, value: e.getInt32(n, !1) }), (n += 4);
            break;
          case 5:
            (t[i] = {
              type: Sc,
              value: new mc(new Uint8Array(e.buffer, e.byteOffset + n, 8))
            }),
              (n += 8);
            break;
          case 6:
            let r = e.getUint16(n, !1);
            (n += 2),
              (t[i] = {
                type: Cc,
                value: new Uint8Array(e.buffer, e.byteOffset + n, r)
              }),
              (n += r);
            break;
          case 7:
            let a = e.getUint16(n, !1);
            (n += 2),
              (t[i] = {
                type: wc,
                value: this.toUtf8(
                  new Uint8Array(e.buffer, e.byteOffset + n, a)
                )
              }),
              (n += a);
            break;
          case 8:
            (t[i] = {
              type: Tc,
              value: new Date(
                new mc(new Uint8Array(e.buffer, e.byteOffset + n, 8)).valueOf()
              )
            }),
              (n += 8);
            break;
          case 9:
            let o = new Uint8Array(e.buffer, e.byteOffset + n, 16);
            (n += 16),
              (t[i] = {
                type: Ec,
                value: `${ee(o.subarray(0, 4))}-${ee(o.subarray(4, 6))}-${ee(
                  o.subarray(6, 8)
                )}-${ee(o.subarray(8, 10))}-${ee(o.subarray(10))}`
              });
            break;
          default:
            throw Error(`Unrecognized header type tag`);
        }
      }
      return t;
    }
  },
  _c;
(function (e) {
  (e[(e.boolTrue = 0)] = `boolTrue`),
    (e[(e.boolFalse = 1)] = `boolFalse`),
    (e[(e.byte = 2)] = `byte`),
    (e[(e.short = 3)] = `short`),
    (e[(e.integer = 4)] = `integer`),
    (e[(e.long = 5)] = `long`),
    (e[(e.byteArray = 6)] = `byteArray`),
    (e[(e.string = 7)] = `string`),
    (e[(e.timestamp = 8)] = `timestamp`),
    (e[(e.uuid = 9)] = `uuid`);
})((_c ||= {}));
var vc = `boolean`,
  yc = `byte`,
  bc = `short`,
  xc = `integer`,
  Sc = `long`,
  Cc = `binary`,
  wc = `string`,
  Tc = `timestamp`,
  Ec = `uuid`,
  Dc = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
  Oc = 32767,
  kc = 4,
  Ac = 8,
  jc = 4,
  Mc = 16;
function Nc({ byteLength: e, byteOffset: t, buffer: n }) {
  if (e < Mc)
    throw Error(
      `Provided message too short to accommodate event stream message overhead`
    );
  let r = new DataView(n, t, e),
    i = r.getUint32(0, !1);
  if (e !== i)
    throw Error(
      `Reported message length does not match received message length`
    );
  let a = r.getUint32(kc, !1),
    o = r.getUint32(Ac, !1),
    s = r.getUint32(e - jc, !1),
    c = new wo();
  if ((c.update(new Uint8Array(n, t, Ac)), o !== c.digestSync()))
    throw Error(
      `The prelude checksum specified in the message (${o}) does not match the calculated CRC32 checksum (${c.digestSync()})`
    );
  if ((c.update(new Uint8Array(n, t + Ac, e - 12)), s !== c.digestSync()))
    throw Error(
      `The message checksum (${c.digestSync()}) did not match the expected value of ${s}`
    );
  return {
    headers: new DataView(n, t + Ac + jc, a),
    body: new Uint8Array(n, t + Ac + jc + a, i - a - 16)
  };
}
var Pc = class {
    headerMarshaller;
    messageBuffer;
    isEndOfStream;
    constructor(e, t) {
      (this.headerMarshaller = new gc(e, t)),
        (this.messageBuffer = []),
        (this.isEndOfStream = !1);
    }
    feed(e) {
      this.messageBuffer.push(this.decode(e));
    }
    endOfStream() {
      this.isEndOfStream = !0;
    }
    getMessage() {
      let e = this.messageBuffer.pop(),
        t = this.isEndOfStream;
      return {
        getMessage() {
          return e;
        },
        isEndOfStream() {
          return t;
        }
      };
    }
    getAvailableMessages() {
      let e = this.messageBuffer;
      this.messageBuffer = [];
      let t = this.isEndOfStream;
      return {
        getMessages() {
          return e;
        },
        isEndOfStream() {
          return t;
        }
      };
    }
    encode({ headers: e, body: t }) {
      let n = this.headerMarshaller.format(e),
        r = n.byteLength + t.byteLength + 16,
        i = new Uint8Array(r),
        a = new DataView(i.buffer, i.byteOffset, i.byteLength),
        o = new wo();
      return (
        a.setUint32(0, r, !1),
        a.setUint32(4, n.byteLength, !1),
        o.update(i.subarray(0, 8)),
        a.setUint32(8, o.digestSync(), !1),
        i.set(n, 12),
        i.set(t, n.byteLength + 12),
        o.update(i.subarray(8, r - 4)),
        a.setUint32(r - 4, o.digestSync(), !1),
        i
      );
    }
    decode(e) {
      let { headers: t, body: n } = Nc(e);
      return { headers: this.headerMarshaller.parse(t), body: n };
    }
    formatHeaders(e) {
      return this.headerMarshaller.format(e);
    }
  },
  Fc = class {
    options;
    constructor(e) {
      this.options = e;
    }
    [Symbol.asyncIterator]() {
      return this.asyncIterator();
    }
    async *asyncIterator() {
      for await (let e of this.options.inputStream)
        yield this.options.decoder.decode(e);
    }
  },
  Ic = class {
    options;
    constructor(e) {
      this.options = e;
    }
    [Symbol.asyncIterator]() {
      return this.asyncIterator();
    }
    async *asyncIterator() {
      for await (let e of this.options.messageStream)
        yield this.options.encoder.encode(e);
      this.options.includeEndFrame && (yield new Uint8Array());
    }
  },
  Lc = class {
    options;
    constructor(e) {
      this.options = e;
    }
    [Symbol.asyncIterator]() {
      return this.asyncIterator();
    }
    async *asyncIterator() {
      for await (let e of this.options.messageStream) {
        let t = await this.options.deserializer(e);
        t !== void 0 && (yield t);
      }
    }
  },
  Rc = class {
    options;
    constructor(e) {
      this.options = e;
    }
    [Symbol.asyncIterator]() {
      return this.asyncIterator();
    }
    async *asyncIterator() {
      for await (let e of this.options.inputStream)
        yield this.options.serializer(e);
    }
  };
function zc(e) {
  let t = 0,
    n = 0,
    r = null,
    i = null,
    a = (e) => {
      if (typeof e != `number`)
        throw Error(
          `Attempted to allocate an event message where size was not a number: ` +
            e
        );
      (t = e),
        (n = 4),
        (r = new Uint8Array(e)),
        new DataView(r.buffer).setUint32(0, e, !1);
    },
    o = async function* () {
      let o = e[Symbol.asyncIterator]();
      for (;;) {
        let { value: e, done: s } = await o.next();
        if (s) {
          if (!t) return;
          if (t === n) yield r;
          else throw Error(`Truncated event message received.`);
          return;
        }
        let c = e.length,
          l = 0;
        for (; l < c; ) {
          if (!r) {
            let t = c - l;
            i ||= new Uint8Array(4);
            let r = Math.min(4 - n, t);
            if ((i.set(e.slice(l, l + r), n), (n += r), (l += r), n < 4)) break;
            a(new DataView(i.buffer).getUint32(0, !1)), (i = null);
          }
          let o = Math.min(t - n, c - l);
          r.set(e.slice(l, l + o), n),
            (n += o),
            (l += o),
            t && t === n && (yield r, (r = null), (t = 0), (n = 0));
        }
      }
    };
  return { [Symbol.asyncIterator]: o };
}
function Bc(e, t) {
  return async function (n) {
    let { value: r } = n.headers[`:message-type`];
    if (r === `error`) {
      let e = Error(n.headers[`:error-message`].value || `UnknownError`);
      throw ((e.name = n.headers[`:error-code`].value), e);
    }
    if (r === `exception`) {
      let r = n.headers[`:exception-type`].value,
        i = await e({ [r]: n });
      if (i.$unknown) {
        let e = Error(t(n.body));
        throw ((e.name = r), e);
      }
      throw i[r];
    }
    if (r === `event`) {
      let t = await e({ [n.headers[`:event-type`].value]: n });
      return t.$unknown ? void 0 : t;
    }
    throw Error(`Unrecognizable event type: ${n.headers[`:event-type`].value}`);
  };
}
var Vc = class {
    eventStreamCodec;
    utfEncoder;
    constructor({ utf8Encoder: e, utf8Decoder: t }) {
      (this.eventStreamCodec = new Pc(e, t)), (this.utfEncoder = e);
    }
    deserialize(e, t) {
      return new Lc({
        messageStream: new Fc({
          inputStream: zc(e),
          decoder: this.eventStreamCodec
        }),
        deserializer: Bc(t, this.utfEncoder)
      });
    }
    serialize(e, t) {
      return new Ic({
        messageStream: new Rc({ inputStream: e, serializer: t }),
        encoder: this.eventStreamCodec,
        includeEndFrame: !0
      });
    }
  },
  Hc = (e) => ({
    [Symbol.asyncIterator]: async function* () {
      let t = e.getReader();
      try {
        for (;;) {
          let { done: e, value: n } = await t.read();
          if (e) return;
          yield n;
        }
      } finally {
        t.releaseLock();
      }
    }
  }),
  Uc = (e) => {
    let t = e[Symbol.asyncIterator]();
    return new ReadableStream({
      async pull(e) {
        let { done: n, value: r } = await t.next();
        if (n) return e.close();
        e.enqueue(r);
      }
    });
  },
  Wc = class {
    universalMarshaller;
    constructor({ utf8Encoder: e, utf8Decoder: t }) {
      this.universalMarshaller = new Vc({ utf8Decoder: t, utf8Encoder: e });
    }
    deserialize(e, t) {
      let n = Gc(e) ? Hc(e) : e;
      return this.universalMarshaller.deserialize(n, t);
    }
    serialize(e, t) {
      let n = this.universalMarshaller.serialize(e, t);
      return typeof ReadableStream == `function` ? Uc(n) : n;
    }
  },
  Gc = (e) =>
    typeof ReadableStream == `function` && e instanceof ReadableStream,
  Kc = (e) => new Wc(e),
  qc = (e) =>
    Object.assign(e, { eventStreamMarshaller: e.eventStreamSerdeProvider(e) }),
  Jc = class {
    marshaller;
    serializer;
    deserializer;
    serdeContext;
    defaultContentType;
    compositeErrorRegistry;
    constructor({
      marshaller: e,
      serializer: t,
      deserializer: n,
      serdeContext: r,
      defaultContentType: i,
      compositeErrorRegistry: a
    }) {
      (this.marshaller = e),
        (this.serializer = t),
        (this.deserializer = n),
        (this.serdeContext = r),
        (this.defaultContentType = i),
        (this.compositeErrorRegistry = a);
    }
    async serializeEventStream({
      eventStream: e,
      requestSchema: t,
      initialRequest: n,
      initialMessageType: r
    }) {
      let i = this.marshaller,
        a = t.getEventStreamMember(),
        o = t.getMemberSchema(a),
        s = this.serializer,
        c = this.defaultContentType,
        l = Symbol(`initialRequestMarker`),
        u = {
          async *[Symbol.asyncIterator]() {
            if (n) {
              let e = {
                ':event-type': {
                  type: `string`,
                  value: r ?? `initial-request`
                },
                ':message-type': { type: `string`, value: `event` },
                ':content-type': { type: `string`, value: c }
              };
              s.write(t, n);
              let i = s.flush();
              yield { [l]: !0, headers: e, body: i };
            }
            for await (let t of e) yield t;
          }
        };
      return i.serialize(u, (e) => {
        if (e[l]) return { headers: e.headers, body: e.body };
        let t = ``;
        for (let n in e)
          if (g(e, n) && n !== `__type`) {
            t = n;
            break;
          }
        let {
          additionalHeaders: n,
          body: r,
          eventType: i,
          explicitPayloadContentType: a
        } = this.writeEventBody(t, o, e);
        return {
          headers: {
            ':event-type': { type: `string`, value: i },
            ':message-type': { type: `string`, value: `event` },
            ':content-type': { type: `string`, value: a ?? c },
            ...n
          },
          body: r
        };
      });
    }
    async deserializeEventStream({
      response: e,
      responseSchema: t,
      initialResponseContainer: n,
      initialMessageType: r
    }) {
      let i = this.marshaller,
        a = t.getEventStreamMember(),
        o = t.getMemberSchema(a).getMemberSchemas(),
        s = Symbol(`initialResponseMarker`),
        c = i.deserialize(e.body, async (e) => {
          let n = ``;
          for (let t in e)
            if (g(e, t) && t !== `__type`) {
              n = t;
              break;
            }
          let i = e[n].body;
          if (n === (r ?? `initial-response`)) {
            let e = await this.deserializer.read(t, i);
            return delete e[a], { [s]: !0, ...e };
          }
          if (n in o) {
            let t = o[n];
            if (t.isStructSchema()) {
              let r = {},
                a = !1;
              for (let [o, s] of t.structIterator()) {
                let { eventHeader: t, eventPayload: c } = s.getMergedTraits();
                if (((a ||= !!(t || c)), c))
                  s.isBlobSchema()
                    ? (r[o] = i)
                    : s.isStringSchema()
                      ? (r[o] = (this.serdeContext?.utf8Encoder ?? _e)(i))
                      : s.isStructSchema() &&
                        (r[o] = await this.deserializer.read(s, i));
                else if (t) {
                  let t = e[n].headers[o]?.value;
                  t != null &&
                    (r[o] = s.isNumericSchema()
                      ? t && typeof t == `object` && `bytes` in t
                        ? BigInt(t.toString())
                        : Number(t)
                      : t);
                }
              }
              return { [n]: await this.readEventMember(t, i, a, r) };
            }
            return { [n]: await this.deserializer.read(t, i) };
          }
          return { $unknown: e };
        }),
        l = c[Symbol.asyncIterator](),
        u = await l.next();
      if (u.done) return c;
      if (u.value?.[s]) {
        if (!t)
          throw Error(
            `@smithy::core/protocols - initial-response event encountered in event stream but no response schema given.`
          );
        for (let e in u.value) g(u.value, e) && (n[e] = u.value[e]);
      }
      return {
        async *[Symbol.asyncIterator]() {
          for (u?.value?.[s] || (yield u.value); ; ) {
            let { done: e, value: t } = await l.next();
            if (e) break;
            yield t;
          }
        }
      };
    }
    async readEventMember(e, t, n, r) {
      let i,
        a = e.getSchema();
      if (Array.isArray(a) && a[0] === -3) {
        let e = a[1],
          t = Yn.for(e);
        this.compositeErrorRegistry?.copyFrom(t),
          (i = (this.compositeErrorRegistry ?? t)?.getErrorCtor(a));
      }
      let o = n
        ? r
        : t.byteLength === 0
          ? {}
          : await this.deserializer.read(e, t);
      if (i) {
        let t = o.message ?? o.Message ?? `Unknown`,
          n = {},
          r = e.getMergedTraits().error;
        return (
          r && (n.$fault = r), Object.assign(new i({}), n, { message: t }, o)
        );
      }
      return o;
    }
    writeEventBody(e, t, n) {
      let r = this.serializer,
        i = e,
        a = null,
        o,
        s = t.getSchema()[4].includes(e),
        c = {};
      if (s) {
        let i = t.getMemberSchema(e);
        if (i.isStructSchema()) {
          for (let [t, r] of i.structIterator()) {
            let { eventHeader: i, eventPayload: o } = r.getMergedTraits();
            if (o) a = t;
            else if (i) {
              let i = n[e][t],
                a = `binary`;
              r.isNumericSchema()
                ? (a = (-2) ** 31 <= i && i <= 2 ** 31 - 1 ? `integer` : `long`)
                : r.isTimestampSchema()
                  ? (a = `timestamp`)
                  : r.isStringSchema()
                    ? (a = `string`)
                    : r.isBooleanSchema() && (a = `boolean`),
                i != null && ((c[t] = { type: a, value: i }), delete n[e][t]);
            }
          }
          if (a !== null) {
            let t = i.getMemberSchema(a);
            t.isBlobSchema()
              ? (o = `application/octet-stream`)
              : t.isStringSchema() && (o = `text/plain`),
              r.write(t, n[e][a]);
          } else r.write(i, n[e]);
        } else if (i.isUnitSchema()) r.write(i, {});
        else
          throw Error(
            `@smithy/core/event-streams - non-struct member not supported in event stream union.`
          );
      } else {
        let [t, a] = n[e];
        (i = t), r.write(15, a);
      }
      let l = r.flush() ?? new Uint8Array();
      return {
        body:
          typeof l == `string` ? (this.serdeContext?.utf8Decoder ?? h)(l) : l,
        eventType: i,
        explicitPayloadContentType: o,
        additionalHeaders: c
      };
    }
  },
  Yc = (e) => (Se.isInstance(e) ? e.headers?.date ?? e.headers?.Date : void 0),
  Xc = (e) => (Se.isInstance(e) ? e.headers?.age ?? e.headers?.Age : void 0),
  Zc = (e) => new Date(Date.now() + e),
  Qc = (e, t, n, r) => {
    if (r !== void 0) return t;
    let i = Date.parse(e);
    if (Number.isNaN(i)) return t;
    let a = Date.now();
    return n !== void 0 && a - n > 9e5 ? t : i - a;
  },
  $c = (e, t) => {
    if (!t)
      throw Error(`Property \`${e}\` is not resolved for AWS SDK SigV4Auth`);
    return t;
  },
  el = (e) => e.context?.[r]?.eventStream?.output === !0,
  tl = async (e) => {
    let t = $c(`context`, e.context),
      n = $c(`config`, e.config),
      r = t.endpointV2?.properties?.authSchemes?.[0];
    return {
      config: n,
      signer: await $c(`signer`, n.signer)(r),
      signingRegion: e?.signingRegion,
      signingRegionSet: e?.signingRegionSet,
      signingName: e?.signingName
    };
  },
  nl = class {
    async sign(e, t, n) {
      if (!s.isInstance(e))
        throw Error(
          'The request is not an instance of `HttpRequest` and cannot be signed'
        );
      let r = await tl(n),
        { config: i, signer: a } = r,
        { signingRegion: o, signingName: c } = r,
        l = n.context;
      if (l?.authSchemes?.length ?? !1) {
        let [e, t] = l.authSchemes;
        e?.name === `sigv4a` &&
          t?.name === `sigv4` &&
          ((o = t?.signingRegion ?? o), (c = t?.signingName ?? c));
      }
      let u = (await i.disableClockSkewCorrection?.()) === !0;
      n._disableClockSkewCorrection = u;
      let d = u || el(n);
      return (
        (n._skipClockSkewSampling = d),
        d ||
          ((n._preRequestSystemClockOffset = i.systemClockOffset),
          (n._requestSentAt = Date.now())),
        await a.sign(e, {
          signingDate: u ? new Date() : Zc(i.systemClockOffset),
          signingRegion: o,
          signingService: c
        })
      );
    }
    errorHandler(e) {
      return (t) => {
        let n = t;
        if (!e._skipClockSkewSampling && !e._disableClockSkewCorrection) {
          let t = n.ServerTime ?? Yc(n.$response);
          if (t) {
            let r = $c(`config`, e.config),
              i = e._preRequestSystemClockOffset,
              a = e._requestSentAt,
              o = Xc(n.$response),
              s = Qc(t, r.systemClockOffset, a, o);
            (r.systemClockOffset = s),
              Math.abs(s) >= 24e4 &&
                (s !== i || (i !== void 0 && i !== s)) &&
                n.$metadata &&
                (n.$metadata.clockSkewCorrected = !0);
          }
        }
        throw t;
      };
    }
    successHandler(e, t) {
      if (t._skipClockSkewSampling || t._disableClockSkewCorrection) return;
      let n = Yc(e);
      if (n) {
        let r = $c(`config`, t.config),
          i = t._requestSentAt,
          a = Xc(e);
        r.systemClockOffset = Qc(n, r.systemClockOffset, i, a);
      }
    }
  },
  rl = class extends nl {
    async sign(e, t, n) {
      if (!s.isInstance(e))
        throw Error(
          'The request is not an instance of `HttpRequest` and cannot be signed'
        );
      let {
          config: r,
          signer: i,
          signingRegion: a,
          signingRegionSet: o,
          signingName: c
        } = await tl(n),
        l = ((await r.sigv4aSigningRegionSet?.()) ?? o ?? [a]).join(`,`),
        u = (await r.disableClockSkewCorrection?.()) === !0;
      return (
        (n._disableClockSkewCorrection = u),
        u ||
          ((n._preRequestSystemClockOffset = r.systemClockOffset),
          (n._requestSentAt = Date.now())),
        await i.sign(e, {
          signingDate: u ? new Date() : Zc(r.systemClockOffset),
          signingRegion: l,
          signingService: c
        })
      );
    }
  },
  il = (e) => ((e.sigv4aSigningRegionSet = xi(e.sigv4aSigningRegionSet)), e),
  al = (e) => (t) => {
    let n = t.credentials,
      r = !!t.credentials,
      i;
    Object.defineProperty(t, 'credentials', {
      set(e) {
        e && e !== n && e !== i && (r = !0), (n = e);
        let a = sl(
          t,
          ol(t, {
            credentials: n,
            credentialDefaultProvider: t.credentialDefaultProvider
          })
        );
        if (r && !a.attributed) {
          let e = typeof n == `object` && !!n;
          (i = async (t) => {
            let n = await a(t);
            return e && (!n.$source || Object.keys(n.$source).length === 0)
              ? le(n, `CREDENTIALS_CODE`, `e`)
              : n;
          }),
            (i.memoized = a.memoized),
            (i.configBound = a.configBound),
            (i.attributed = !0);
        } else i = a;
      },
      get() {
        return i;
      },
      enumerable: !0,
      configurable: !0
    }),
      (t.credentials = n);
    let {
        signingEscapePath: a = !0,
        systemClockOffset: o = t.systemClockOffset || 0,
        sha256: s
      } = t,
      l;
    return (
      (l = t.signer
        ? xi(t.signer)
        : t.regionInfoProvider
          ? () =>
              xi(t.region)()
                .then(async (e) => [
                  (await t.regionInfoProvider(e, {
                    useFipsEndpoint: await t.useFipsEndpoint(),
                    useDualstackEndpoint: await t.useDualstackEndpoint()
                  })) || {},
                  e
                ])
                .then(([e, n]) => {
                  let { signingRegion: r, signingService: i } = e;
                  (t.signingRegion = t.signingRegion || r || n),
                    (t.signingName = t.signingName || i || t.serviceId);
                  let o = {
                    ...t,
                    credentials: t.credentials,
                    region: t.signingRegion,
                    service: t.signingName,
                    sha256: s,
                    uriEscapePath: a
                  };
                  return new (t.signerConstructor || c)(o);
                })
          : async (e) => {
              e = Object.assign(
                {},
                {
                  name: `sigv4`,
                  signingName: t.signingName || t.defaultSigningName,
                  signingRegion: await xi(t.region)(),
                  properties: {}
                },
                e
              );
              let n = e.signingRegion,
                r = e.signingName;
              (t.signingRegion = t.signingRegion || n),
                (t.signingName = t.signingName || r || t.serviceId);
              let i = {
                ...t,
                credentials: t.credentials,
                region: t.signingRegion,
                service: t.signingName,
                sha256: s,
                uriEscapePath: a
              };
              return new (t.signerConstructor || c)(i);
            }),
      Object.assign(t, {
        systemClockOffset: o,
        signingEscapePath: a,
        signer: l,
        disableClockSkewCorrection: xi(t.disableClockSkewCorrection ?? e)
      })
    );
  };
function ol(e, { credentials: t, credentialDefaultProvider: n }) {
  let r;
  return (
    (r = t
      ? t?.memoized
        ? t
        : Oi(t, Ei, Di)
      : n
        ? xi(n(Object.assign({}, e, { parentClientConfig: e })))
        : async () => {
            throw Error(
              '@aws-sdk/core::resolveAwsSdkSigV4Config - `credentials` not provided and no credentialDefaultProvider was configured.'
            );
          }),
    (r.memoized = !0),
    r
  );
}
function sl(e, t) {
  if (t.configBound) return t;
  let n = async (n) => t({ ...n, callerClientConfig: e });
  return (n.memoized = t.memoized), (n.configBound = !0), n;
}
var cl = al(!1),
  v = `ref`,
  y = `argv`,
  ll = `backend`,
  ul = `authSchemes`,
  dl = `disableDoubleEncoding`,
  fl = `signingName`,
  pl = `signingRegion`,
  ml = `signingRegionSet`,
  b = -1,
  x = !0,
  hl = !1,
  gl = `isSet`,
  _l = `booleanEquals`,
  S = `stringEquals`,
  vl = `coalesce`,
  yl = `substring`,
  bl = ``,
  xl = `aws.partition`,
  Sl = `partitionResult`,
  Cl = `accessPointSuffix`,
  wl = `regionPrefix`,
  Tl = (e) => `outpostId_ssa_` + e + bl,
  El = `hardwareType`,
  Dl = `ite`,
  Ol = `isValidHostLabel`,
  kl = `sigv4`,
  Al = `aws.isVirtualHostableS3Bucket`,
  jl = `url`,
  Ml = `getAttr`,
  Nl = `bucketArn`,
  Pl = `--`,
  Fl = `arnType`,
  Il = `accesspoint`,
  Ll = (e) => `accessPointName_ssa_` + e + bl,
  Rl = `s3-object-lambda`,
  zl = `s3-outposts`,
  Bl = `bucketPartition`,
  Vl = `us-east-1`,
  Hl = `outpostType`,
  Ul = `name`,
  Wl = `s3`,
  Gl = `{url#scheme}://{Bucket}.{url#authority}{url#path}`,
  Kl = `{url#scheme}://{url#authority}{url#path}`,
  ql = `{url#scheme}://{url#authority}{url#normalizedPath}{Bucket}`,
  Jl = `https://{Bucket}.s3-accelerate.{partitionResult#dnsSuffix}`,
  Yl = `https://{Bucket}.s3.{partitionResult#dnsSuffix}`,
  Xl = (e) =>
    `{url#scheme}://{accessPointName_ssa_` +
    e +
    `}-{bucketArn#accountId}.{url#authority}{url#path}`,
  Zl = (e) =>
    'Invalid ARN: The access point name may only contain a-z, A-Z, 0-9 and `-`. Found: `{accessPointName_ssa_' +
    e +
    '}`',
  Ql = `sigv4a`,
  $l = `{url#scheme}://{url#authority}{url#normalizedPath}{uri_encoded_bucket}`,
  eu = `https://s3.{partitionResult#dnsSuffix}/{uri_encoded_bucket}`,
  tu = `https://s3.{partitionResult#dnsSuffix}`,
  nu = { [v]: `UseFIPS` },
  ru = { [v]: `UseDualStack` },
  iu = { [v]: `Bucket` },
  au = { fn: Ml, [y]: [{ [v]: Sl }, Ul] },
  ou = { [v]: jl },
  su = { [v]: `Region` },
  cu = { [v]: Nl },
  lu = { [v]: Fl },
  uu = { [v]: `accessPointName_ssa_1` },
  du = { fn: Ml, [y]: [cu, `region`] },
  fu = { [v]: El },
  pu = { fn: Ml, [y]: [cu, `service`] },
  mu = { fn: Ml, [y]: [cu, `accountId`] },
  hu = {
    [ll]: `S3Express`,
    [ul]: [
      { [dl]: !0, [Ul]: `{_s3e_auth}`, [fl]: `s3express`, [pl]: `{Region}` }
    ]
  },
  gu = {
    [ll]: `S3Express`,
    [ul]: [{ [dl]: !0, [Ul]: kl, [fl]: `s3express`, [pl]: `{Region}` }]
  },
  _u = {
    [ul]: [
      { [dl]: !0, [Ul]: Ql, [fl]: zl, [ml]: [`*`] },
      { [dl]: !0, [Ul]: kl, [fl]: zl, [pl]: `{Region}` }
    ]
  },
  vu = { [ul]: [{ [dl]: !0, [Ul]: kl, [fl]: Wl, [pl]: Vl }] },
  C = { [ul]: [{ [dl]: !0, [Ul]: kl, [fl]: Wl, [pl]: `{Region}` }] },
  yu = { [ul]: [{ [dl]: !0, [Ul]: kl, [fl]: Rl, [pl]: `{bucketArn#region}` }] },
  bu = { [ul]: [{ [dl]: !0, [Ul]: kl, [fl]: Wl, [pl]: `{bucketArn#region}` }] },
  xu = {
    [ul]: [
      { [dl]: !0, [Ul]: Ql, [fl]: zl, [ml]: [`*`] },
      { [dl]: !0, [Ul]: kl, [fl]: zl, [pl]: `{bucketArn#region}` }
    ]
  },
  Su = { [ul]: [{ [dl]: !0, [Ul]: kl, [fl]: Rl, [pl]: `{Region}` }] },
  Cu = [su],
  wu = [{ [v]: `Endpoint` }],
  Tu = [iu],
  Eu = [iu, 0, 7, !0],
  Du = [cu, `resourceId[1]`],
  Ou = [`*`],
  ku = {
    conditions: [
      [gl, Cu],
      [_l, [{ [v]: `Accelerate` }, x]],
      [_l, [nu, x]],
      [_l, [ru, x]],
      [gl, wu],
      [gl, Tu],
      [S, [{ fn: vl, [y]: [{ fn: yl, [y]: [iu, 0, 6, x] }, bl] }, `--x-s3`]],
      [S, [{ fn: vl, [y]: [{ fn: yl, [y]: Eu }, bl] }, `--xa-s3`]],
      [xl, Cu, Sl],
      [yl, Eu, Cl],
      [S, [{ [v]: Cl }, `--op-s3`]],
      [yl, [iu, 8, 12, x], wl],
      [yl, [iu, 32, 49, x], Tl(2)],
      [yl, [iu, 49, 50, x], El],
      [_l, [{ [v]: `ForcePathStyle` }, x]],
      [S, [au, `aws-cn`]],
      [Dl, [ru, `.dualstack`, bl], `_s3e_ds`],
      [Ol, [{ [v]: Tl(2) }, hl]],
      [Dl, [nu, `-fips`, bl], `_s3e_fips`],
      [
        Dl,
        [
          { fn: vl, [y]: [{ [v]: `DisableS3ExpressSessionAuth` }, hl] },
          kl,
          `sigv4-s3express`
        ],
        `_s3e_auth`
      ],
      [Al, [iu, hl]],
      [`parseURL`, wu, jl],
      [_l, [{ fn: vl, [y]: [{ [v]: `UseS3ExpressControlEndpoint` }, hl] }, x]],
      [Al, [iu, x]],
      [S, [{ fn: Ml, [y]: [ou, `scheme`] }, `http`]],
      [Ol, [su, hl]],
      [`aws.parseArn`, Tu, Nl],
      [
        Ml,
        [{ fn: `split`, [y]: [iu, Pl, 0] }, `[-2]`],
        `s3expressAvailabilityZoneId`
      ],
      [S, [{ fn: vl, [y]: [{ fn: yl, [y]: [iu, 0, 4, hl] }, bl] }, `arn:`]],
      [S, [{ fn: vl, [y]: [{ fn: yl, [y]: [iu, 16, 18, x] }, bl] }, Pl]],
      [_l, [{ fn: Ml, [y]: [ou, `isIp`] }, x]],
      [S, [{ fn: vl, [y]: [{ fn: yl, [y]: [iu, 21, 23, x] }, bl] }, Pl]],
      [S, [{ fn: vl, [y]: [{ fn: yl, [y]: [iu, 27, 29, x] }, bl] }, Pl]],
      [S, [{ [v]: wl }, `beta`]],
      [`uriEncode`, Tu, `uri_encoded_bucket`],
      [Ol, [su, x]],
      [_l, [{ fn: vl, [y]: [{ [v]: `UseObjectLambdaEndpoint` }, hl] }, x]],
      [Ml, [cu, `resourceId[0]`], Fl],
      [S, [lu, bl]],
      [S, [lu, Il]],
      [Ml, Du, Ll(1)],
      [S, [uu, bl]],
      [S, [du, bl]],
      [S, [{ fn: vl, [y]: [{ fn: yl, [y]: [iu, 14, 16, x] }, bl] }, Pl]],
      [S, [fu, `e`]],
      [S, [fu, `o`]],
      [S, [su, `aws-global`]],
      [S, [{ fn: vl, [y]: [{ fn: yl, [y]: [iu, 19, 21, x] }, bl] }, Pl]],
      [S, [pu, Rl]],
      [_l, [{ fn: vl, [y]: [{ [v]: `DisableAccessPoints` }, hl] }, x]],
      [S, [pu, zl]],
      [xl, [du], Bl],
      [Ol, [uu, x]],
      [S, [{ fn: vl, [y]: [{ fn: yl, [y]: [iu, 26, 28, x] }, bl] }, Pl]],
      [S, [{ fn: vl, [y]: [{ fn: yl, [y]: [iu, 15, 17, x] }, bl] }, Pl]],
      [Ml, [cu, `resourceId[4]`]],
      [S, [{ fn: vl, [y]: [{ fn: yl, [y]: [iu, 20, 22, x] }, bl] }, Pl]],
      [_l, [{ [v]: `UseGlobalEndpoint` }, x]],
      [S, [su, Vl]],
      [Ml, Du, Tl(1)],
      [_l, [{ fn: vl, [y]: [{ [v]: `UseArnRegion` }, x] }, x]],
      [Ol, [{ [v]: Tl(1) }, hl]],
      [Ml, [cu, `resourceId[2]`], Hl],
      [S, [su, du]],
      [S, [{ fn: Ml, [y]: [{ [v]: Bl }, Ul] }, au]],
      [_l, [{ [v]: `DisableMultiRegionAccessPoints` }, x]],
      [Ol, [du, x]],
      [S, [{ fn: Ml, [y]: [cu, `partition`] }, au]],
      [S, [mu, bl]],
      [S, [pu, Wl]],
      [Ol, [mu, hl]],
      [Ml, [cu, `resourceId[3]`], Ll(2)],
      [Ol, [uu, hl]],
      [S, [{ [v]: Hl }, Il]],
      [Ol, [{ [v]: Ll(2) }, hl]]
    ],
    results: [
      [b],
      [b, `Accelerate cannot be used with FIPS`],
      [b, `Cannot set dual-stack in combination with a custom endpoint.`],
      [b, `A custom endpoint cannot be combined with FIPS`],
      [b, `A custom endpoint cannot be combined with S3 Accelerate`],
      [b, `Partition does not support FIPS`],
      [b, `S3Express does not support S3 Accelerate.`],
      [`{url#scheme}://{url#authority}/{uri_encoded_bucket}{url#path}`, hu],
      [Gl, hu],
      [b, `S3Express bucket name is not a valid virtual hostable name.`],
      [
        `https://s3express-control{_s3e_fips}{_s3e_ds}.{Region}.{partitionResult#dnsSuffix}/{uri_encoded_bucket}`,
        gu
      ],
      [
        `https://{Bucket}.s3express{_s3e_fips}-{s3expressAvailabilityZoneId}{_s3e_ds}.{Region}.{partitionResult#dnsSuffix}`,
        hu
      ],
      [b, `Unrecognized S3Express bucket name format.`],
      [Kl, hu],
      [
        `https://s3express-control{_s3e_fips}{_s3e_ds}.{Region}.{partitionResult#dnsSuffix}`,
        gu
      ],
      [b, `Expected a endpoint to be specified but no endpoint was found`],
      [`https://{Bucket}.ec2.{url#authority}`, _u],
      [
        `https://{Bucket}.ec2.s3-outposts.{Region}.{partitionResult#dnsSuffix}`,
        _u
      ],
      [`https://{Bucket}.op-{outpostId_ssa_2}.{url#authority}`, _u],
      [
        `https://{Bucket}.op-{outpostId_ssa_2}.s3-outposts.{Region}.{partitionResult#dnsSuffix}`,
        _u
      ],
      [
        b,
        `Unrecognized hardware type: "Expected hardware type o or e but got {hardwareType}"`
      ],
      [b, `Invalid Outposts Bucket alias - it must be a valid bucket name.`],
      [
        b,
        'Invalid ARN: The outpost Id must only contain a-z, A-Z, 0-9 and `-`.'
      ],
      [b, 'Custom endpoint `{Endpoint}` was not a valid URI'],
      [b, `S3 Accelerate cannot be used in this region`],
      [
        `https://{Bucket}.s3-fips.dualstack.us-east-1.{partitionResult#dnsSuffix}`,
        vu
      ],
      [
        `https://{Bucket}.s3-fips.dualstack.{Region}.{partitionResult#dnsSuffix}`,
        C
      ],
      [`https://{Bucket}.s3-fips.us-east-1.{partitionResult#dnsSuffix}`, vu],
      [`https://{Bucket}.s3-fips.{Region}.{partitionResult#dnsSuffix}`, C],
      [
        `https://{Bucket}.s3-accelerate.dualstack.us-east-1.{partitionResult#dnsSuffix}`,
        vu
      ],
      [
        `https://{Bucket}.s3-accelerate.dualstack.{partitionResult#dnsSuffix}`,
        C
      ],
      [
        `https://{Bucket}.s3.dualstack.us-east-1.{partitionResult#dnsSuffix}`,
        vu
      ],
      [`https://{Bucket}.s3.dualstack.{Region}.{partitionResult#dnsSuffix}`, C],
      [ql, vu],
      [Gl, vu],
      [ql, C],
      [Gl, C],
      [Jl, vu],
      [Jl, C],
      [Yl, vu],
      [Yl, C],
      [`https://{Bucket}.s3.{Region}.{partitionResult#dnsSuffix}`, C],
      [b, `Invalid region: region was not a valid DNS name.`],
      [b, `S3 Object Lambda does not support Dual-stack`],
      [b, `S3 Object Lambda does not support S3 Accelerate`],
      [b, `Access points are not supported for this operation`],
      [
        b,
        'Invalid configuration: region from ARN `{bucketArn#region}` does not match client region `{Region}` and UseArnRegion is `false`'
      ],
      [b, `Invalid ARN: Missing account id`],
      [Xl(1), yu],
      [
        `https://{accessPointName_ssa_1}-{bucketArn#accountId}.s3-object-lambda-fips.{bucketArn#region}.{bucketPartition#dnsSuffix}`,
        yu
      ],
      [
        `https://{accessPointName_ssa_1}-{bucketArn#accountId}.s3-object-lambda.{bucketArn#region}.{bucketPartition#dnsSuffix}`,
        yu
      ],
      [b, Zl(1)],
      [
        b,
        'Invalid ARN: The account id may only contain a-z, A-Z, 0-9 and `-`. Found: `{bucketArn#accountId}`'
      ],
      [b, 'Invalid region in ARN: `{bucketArn#region}` (invalid DNS name)'],
      [
        b,
        'Client was configured for partition `{partitionResult#name}` but ARN (`{Bucket}`) has `{bucketPartition#name}`'
      ],
      [
        b,
        'Invalid ARN: The ARN may only contain a single resource component after `accesspoint`.'
      ],
      [b, `Invalid ARN: bucket ARN is missing a region`],
      [
        b,
        'Invalid ARN: Expected a resource of the format `accesspoint:<accesspoint name>` but no name was provided'
      ],
      [
        b,
        'Invalid ARN: Object Lambda ARNs only support `accesspoint` arn types, but found: `{arnType}`'
      ],
      [b, `Access Points do not support S3 Accelerate`],
      [
        `https://{accessPointName_ssa_1}-{bucketArn#accountId}.s3-accesspoint-fips.dualstack.{bucketArn#region}.{bucketPartition#dnsSuffix}`,
        bu
      ],
      [
        `https://{accessPointName_ssa_1}-{bucketArn#accountId}.s3-accesspoint-fips.{bucketArn#region}.{bucketPartition#dnsSuffix}`,
        bu
      ],
      [
        `https://{accessPointName_ssa_1}-{bucketArn#accountId}.s3-accesspoint.dualstack.{bucketArn#region}.{bucketPartition#dnsSuffix}`,
        bu
      ],
      [Xl(1), bu],
      [
        `https://{accessPointName_ssa_1}-{bucketArn#accountId}.s3-accesspoint.{bucketArn#region}.{bucketPartition#dnsSuffix}`,
        bu
      ],
      [
        b,
        `Invalid ARN: The ARN was not for the S3 service, found: {bucketArn#service}`
      ],
      [b, `S3 MRAP does not support dual-stack`],
      [b, `S3 MRAP does not support FIPS`],
      [b, `S3 MRAP does not support S3 Accelerate`],
      [
        b,
        `Invalid configuration: Multi-Region Access Point ARNs are disabled.`
      ],
      [
        `https://{accessPointName_ssa_1}.accesspoint.s3-global.{partitionResult#dnsSuffix}`,
        { [ul]: [{ [dl]: x, name: Ql, [fl]: Wl, [ml]: Ou }] }
      ],
      [
        b,
        'Client was configured for partition `{partitionResult#name}` but bucket referred to partition `{bucketArn#partition}`'
      ],
      [b, `Invalid Access Point Name`],
      [b, `S3 Outposts does not support Dual-stack`],
      [b, `S3 Outposts does not support FIPS`],
      [b, `S3 Outposts does not support S3 Accelerate`],
      [b, `Invalid Arn: Outpost Access Point ARN contains sub resources`],
      [
        `https://{accessPointName_ssa_2}-{bucketArn#accountId}.{outpostId_ssa_1}.{url#authority}`,
        xu
      ],
      [
        `https://{accessPointName_ssa_2}-{bucketArn#accountId}.{outpostId_ssa_1}.s3-outposts.{bucketArn#region}.{bucketPartition#dnsSuffix}`,
        xu
      ],
      [b, Zl(2)],
      [b, 'Expected an outpost type `accesspoint`, found {outpostType}'],
      [b, `Invalid ARN: expected an access point name`],
      [b, `Invalid ARN: Expected a 4-component resource`],
      [
        b,
        'Invalid ARN: The outpost Id may only contain a-z, A-Z, 0-9 and `-`. Found: `{outpostId_ssa_1}`'
      ],
      [b, `Invalid ARN: The Outpost Id was not set`],
      [b, `Invalid ARN: Unrecognized format: {Bucket} (type: {arnType})`],
      [b, `Invalid ARN: No ARN type specified`],
      [b, 'Invalid ARN: `{Bucket}` was not a valid ARN'],
      [b, `Path-style addressing cannot be used with ARN buckets`],
      [
        `https://s3-fips.dualstack.us-east-1.{partitionResult#dnsSuffix}/{uri_encoded_bucket}`,
        vu
      ],
      [
        `https://s3-fips.dualstack.{Region}.{partitionResult#dnsSuffix}/{uri_encoded_bucket}`,
        C
      ],
      [
        `https://s3-fips.us-east-1.{partitionResult#dnsSuffix}/{uri_encoded_bucket}`,
        vu
      ],
      [
        `https://s3-fips.{Region}.{partitionResult#dnsSuffix}/{uri_encoded_bucket}`,
        C
      ],
      [
        `https://s3.dualstack.us-east-1.{partitionResult#dnsSuffix}/{uri_encoded_bucket}`,
        vu
      ],
      [
        `https://s3.dualstack.{Region}.{partitionResult#dnsSuffix}/{uri_encoded_bucket}`,
        C
      ],
      [$l, vu],
      [$l, C],
      [eu, vu],
      [eu, C],
      [
        `https://s3.{Region}.{partitionResult#dnsSuffix}/{uri_encoded_bucket}`,
        C
      ],
      [b, `Path-style addressing cannot be used with S3 Accelerate`],
      [Kl, Su],
      [
        `https://s3-object-lambda-fips.{Region}.{partitionResult#dnsSuffix}`,
        Su
      ],
      [`https://s3-object-lambda.{Region}.{partitionResult#dnsSuffix}`, Su],
      [`https://s3-fips.dualstack.us-east-1.{partitionResult#dnsSuffix}`, vu],
      [`https://s3-fips.dualstack.{Region}.{partitionResult#dnsSuffix}`, C],
      [`https://s3-fips.us-east-1.{partitionResult#dnsSuffix}`, vu],
      [`https://s3-fips.{Region}.{partitionResult#dnsSuffix}`, C],
      [`https://s3.dualstack.us-east-1.{partitionResult#dnsSuffix}`, vu],
      [`https://s3.dualstack.{Region}.{partitionResult#dnsSuffix}`, C],
      [Kl, vu],
      [Kl, C],
      [tu, vu],
      [tu, C],
      [`https://s3.{Region}.{partitionResult#dnsSuffix}`, C],
      [b, `A region must be set when sending requests to S3.`]
    ]
  },
  Au = 2,
  ju = new Int32Array([
    -1, 1, -1, 0, 3, 100000115, 1, 424, 4, 2, 272, 5, 3, 233, 6, 4, 85, 7, 5,
    15, 8, 8, 9, 100000115, 16, 10, 13, 18, 11, 13, 19, 12, 13, 22, 100000014,
    13, 35, 14, 100000042, 36, 100000103, 435, 6, 271, 16, 7, 270, 17, 8, 19,
    18, 14, 501, 106, 9, 20, 24, 10, 21, 24, 11, 22, 24, 12, 23, 24, 13, 547,
    24, 14, 77, 25, 20, 73, 26, 26, 27, 78, 37, 28, 100000086, 38, 100000086,
    29, 39, 47, 30, 48, 100000058, 31, 50, 32, 100000085, 51, 33, 136, 55,
    100000076, 34, 59, 35, 100000084, 60, 39, 36, 61, 37, 100000083, 62, 38,
    146, 63, 41, 100000046, 61, 40, 100000083, 62, 41, 150, 64, 42, 100000054,
    66, 43, 100000053, 70, 44, 100000052, 71, 45, 100000081, 73, 46, 100000080,
    74, 100000078, 100000079, 40, 48, 100000057, 41, 100000057, 49, 42, 185, 50,
    48, 62, 51, 49, 100000045, 52, 51, 53, 526, 60, 56, 54, 62, 100000055, 55,
    63, 57, 100000046, 62, 100000055, 57, 64, 58, 100000054, 66, 59, 100000053,
    69, 60, 100000065, 70, 61, 100000052, 72, 100000064, 100000051, 49,
    100000045, 63, 51, 64, 526, 60, 67, 65, 62, 100000055, 66, 63, 68,
    100000046, 62, 100000055, 68, 64, 69, 100000054, 66, 70, 100000053, 68,
    100000047, 71, 70, 72, 100000052, 72, 100000050, 100000051, 25, 74,
    100000042, 46, 100000039, 75, 57, 76, 100000041, 58, 100000040, 100000041,
    26, 100000088, 78, 28, 100000087, 79, 34, 82, 80, 35, 81, 545, 36,
    100000103, 100000115, 46, 100000097, 83, 57, 84, 100000099, 58, 100000098,
    100000099, 5, 101, 86, 8, 87, 100000115, 16, 88, 89, 18, 91, 89, 19, 90, 92,
    21, 97, 95, 19, 93, 92, 21, 98, 95, 21, 97, 94, 22, 100000014, 95, 35, 96,
    100000042, 36, 100000103, 100000042, 22, 100000013, 98, 35, 99, 100000042,
    36, 100000101, 100, 46, 100000110, 100000111, 6, 214, 102, 7, 208, 103, 8,
    119, 104, 14, 118, 105, 21, 106, 100000023, 26, 107, 502, 37, 108,
    100000086, 38, 100000086, 109, 39, 112, 110, 48, 100000058, 111, 50, 136,
    100000085, 40, 113, 100000057, 41, 100000057, 114, 42, 115, 500, 48,
    100000056, 116, 52, 117, 100000072, 65, 100000069, 100000072, 21, 501,
    100000023, 9, 120, 124, 10, 121, 124, 11, 122, 124, 12, 123, 124, 13, 202,
    124, 14, 195, 125, 20, 190, 126, 21, 127, 100000023, 23, 128, 129, 24, 189,
    129, 26, 130, 197, 37, 131, 100000086, 38, 100000086, 132, 39, 159, 133, 48,
    100000058, 134, 50, 135, 100000085, 51, 141, 136, 55, 100000076, 137, 59,
    138, 100000084, 60, 100000083, 139, 61, 140, 100000083, 63, 100000083,
    100000046, 55, 100000076, 142, 59, 143, 100000084, 60, 148, 144, 61, 145,
    100000083, 62, 147, 146, 63, 150, 100000046, 63, 153, 100000046, 61, 149,
    100000083, 62, 153, 150, 64, 151, 100000054, 66, 152, 100000053, 70,
    100000082, 100000052, 64, 154, 100000054, 66, 155, 100000053, 70, 156,
    100000052, 71, 157, 100000081, 73, 158, 100000080, 74, 100000077, 100000079,
    40, 160, 100000057, 41, 100000057, 161, 42, 185, 162, 48, 174, 163, 49,
    100000045, 164, 51, 165, 526, 60, 168, 166, 62, 100000055, 167, 63, 169,
    100000046, 62, 100000055, 169, 64, 170, 100000054, 66, 171, 100000053, 69,
    172, 100000065, 70, 173, 100000052, 72, 100000063, 100000051, 49, 100000045,
    175, 51, 176, 526, 60, 179, 177, 62, 100000055, 178, 63, 180, 100000046, 62,
    100000055, 180, 64, 181, 100000054, 66, 182, 100000053, 68, 100000047, 183,
    70, 184, 100000052, 72, 100000048, 100000051, 48, 100000056, 186, 52, 187,
    100000072, 65, 100000069, 188, 67, 100000070, 100000071, 25, 100000036,
    100000042, 21, 191, 100000023, 25, 192, 100000042, 30, 194, 193, 46,
    100000034, 100000036, 46, 100000033, 100000035, 21, 196, 100000023, 26,
    100000088, 197, 28, 100000087, 198, 34, 201, 199, 35, 200, 545, 36,
    100000101, 100000115, 46, 100000095, 100000096, 17, 203, 100000022, 20, 204,
    100000021, 21, 205, 550, 33, 206, 550, 44, 100000016, 207, 45, 100000018,
    100000020, 8, 209, 215, 16, 210, 220, 18, 211, 220, 19, 212, 224, 20, 213,
    227, 21, 231, 401, 8, 218, 215, 19, 216, 100000009, 20, 217, 227, 21, 231,
    100000009, 16, 219, 220, 18, 223, 220, 19, 221, 224, 20, 222, 227, 21, 231,
    100000012, 19, 226, 224, 20, 225, 100000009, 21, 100000009, 100000012, 20,
    230, 227, 21, 228, 100000009, 30, 229, 100000009, 34, 100000007, 100000009,
    21, 231, 415, 30, 232, 100000008, 34, 100000007, 100000008, 4, 100000002,
    234, 5, 235, 480, 6, 271, 236, 7, 270, 237, 8, 238, 491, 9, 239, 243, 10,
    240, 243, 11, 241, 243, 12, 242, 243, 13, 547, 243, 14, 266, 244, 20, 264,
    245, 26, 246, 267, 37, 247, 100000086, 38, 100000086, 248, 39, 249, 518, 40,
    250, 100000057, 41, 100000057, 251, 42, 538, 252, 48, 100000043, 253, 49,
    100000045, 254, 51, 255, 526, 60, 258, 256, 62, 100000055, 257, 63, 259,
    100000046, 62, 100000055, 259, 64, 260, 100000054, 66, 261, 100000053, 69,
    262, 100000065, 70, 263, 100000052, 72, 100000062, 100000051, 25, 265,
    100000042, 46, 100000031, 100000032, 26, 100000088, 267, 28, 100000087, 268,
    34, 269, 544, 46, 100000093, 100000094, 8, 397, 100000009, 8, 407,
    100000009, 3, 346, 273, 4, 100000003, 274, 5, 284, 275, 8, 276, 100000115,
    15, 100000005, 277, 16, 278, 281, 18, 279, 281, 19, 280, 281, 22, 100000014,
    281, 35, 282, 100000042, 36, 100000102, 283, 46, 100000106, 100000107, 6,
    405, 285, 7, 395, 286, 8, 295, 287, 14, 501, 288, 26, 289, 502, 37, 290,
    100000086, 38, 100000086, 291, 39, 292, 307, 40, 293, 100000057, 41,
    100000057, 294, 42, 335, 500, 9, 296, 300, 10, 297, 300, 11, 298, 300, 12,
    299, 300, 13, 394, 300, 14, 339, 301, 15, 100000005, 302, 20, 337, 303, 26,
    304, 341, 37, 305, 100000086, 38, 100000086, 306, 39, 309, 307, 48,
    100000058, 308, 50, 100000074, 100000085, 40, 310, 100000057, 41, 100000057,
    311, 42, 335, 312, 48, 324, 313, 49, 100000045, 314, 51, 315, 526, 60, 318,
    316, 62, 100000055, 317, 63, 319, 100000046, 62, 100000055, 319, 64, 320,
    100000054, 66, 321, 100000053, 69, 322, 100000065, 70, 323, 100000052, 72,
    100000061, 100000051, 49, 100000045, 325, 51, 326, 526, 60, 329, 327, 62,
    100000055, 328, 63, 330, 100000046, 62, 100000055, 330, 64, 331, 100000054,
    66, 332, 100000053, 68, 100000047, 333, 70, 334, 100000052, 72, 100000049,
    100000051, 48, 100000056, 336, 52, 100000067, 100000072, 25, 338, 100000042,
    46, 100000027, 100000028, 15, 100000005, 340, 26, 100000088, 341, 28,
    100000087, 342, 34, 345, 343, 35, 344, 545, 36, 100000102, 100000115, 46,
    100000091, 100000092, 4, 100000002, 347, 5, 357, 348, 8, 349, 100000115, 15,
    100000005, 350, 16, 351, 354, 18, 352, 354, 19, 353, 354, 22, 100000014,
    354, 35, 355, 100000042, 36, 100000043, 356, 46, 100000104, 100000105, 6,
    405, 358, 7, 395, 359, 8, 360, 491, 9, 361, 365, 10, 362, 365, 11, 363, 365,
    12, 364, 365, 13, 394, 365, 14, 389, 366, 15, 100000005, 367, 20, 387, 368,
    26, 369, 391, 37, 370, 100000086, 38, 100000086, 371, 39, 372, 518, 40, 373,
    100000057, 41, 100000057, 374, 42, 538, 375, 48, 100000043, 376, 49,
    100000045, 377, 51, 378, 526, 60, 381, 379, 62, 100000055, 380, 63, 382,
    100000046, 62, 100000055, 382, 64, 383, 100000054, 66, 384, 100000053, 69,
    385, 100000065, 70, 386, 100000052, 72, 100000060, 100000051, 25, 388,
    100000042, 46, 100000025, 100000026, 15, 100000005, 390, 26, 100000088, 391,
    28, 100000087, 392, 34, 393, 544, 46, 100000089, 100000090, 15, 100000005,
    547, 8, 396, 100000009, 15, 100000005, 397, 16, 398, 410, 18, 399, 410, 19,
    400, 410, 20, 401, 100000009, 27, 402, 100000012, 29, 100000011, 403, 31,
    100000011, 404, 32, 100000011, 422, 8, 406, 100000009, 15, 100000005, 407,
    16, 408, 410, 18, 409, 410, 19, 411, 410, 20, 100000012, 100000009, 20, 414,
    412, 22, 413, 100000009, 34, 100000010, 100000009, 22, 416, 415, 27, 419,
    100000012, 27, 418, 417, 34, 100000010, 100000012, 34, 100000010, 419, 43,
    100000011, 420, 47, 100000011, 421, 53, 100000011, 422, 54, 100000011, 423,
    56, 100000011, 100000012, 2, 100000001, 425, 3, 478, 426, 4, 100000004, 427,
    5, 438, 428, 8, 429, 100000115, 16, 430, 433, 18, 431, 433, 19, 432, 433,
    22, 100000014, 433, 35, 434, 100000042, 36, 100000044, 435, 46, 100000112,
    436, 57, 437, 100000114, 58, 100000113, 100000114, 6, 100000006, 439, 7,
    100000006, 440, 8, 450, 441, 14, 501, 442, 26, 443, 502, 37, 444, 100000086,
    38, 100000086, 445, 39, 446, 465, 40, 447, 100000057, 41, 100000057, 448,
    42, 471, 449, 48, 100000044, 500, 9, 451, 455, 10, 452, 455, 11, 453, 455,
    12, 454, 455, 13, 547, 455, 14, 473, 456, 15, 460, 457, 20, 458, 461, 25,
    459, 100000042, 46, 100000037, 100000038, 20, 540, 461, 26, 462, 474, 37,
    463, 100000086, 38, 100000086, 464, 39, 467, 465, 48, 100000058, 466, 50,
    100000075, 100000085, 40, 468, 100000057, 41, 100000057, 469, 42, 471, 470,
    48, 100000044, 524, 48, 100000044, 472, 52, 100000068, 100000072, 26,
    100000088, 474, 28, 100000087, 475, 34, 100000100, 476, 35, 477, 545, 36,
    100000044, 100000115, 4, 100000002, 479, 5, 488, 480, 8, 481, 100000115, 16,
    482, 485, 18, 483, 485, 19, 484, 485, 22, 100000014, 485, 35, 486,
    100000042, 36, 100000043, 487, 46, 100000108, 100000109, 6, 100000006, 489,
    7, 100000006, 490, 8, 503, 491, 14, 501, 492, 26, 493, 502, 37, 494,
    100000086, 38, 100000086, 495, 39, 496, 518, 40, 497, 100000057, 41,
    100000057, 498, 42, 538, 499, 48, 100000043, 500, 49, 100000045, 526, 26,
    100000088, 502, 28, 100000087, 100000115, 9, 504, 508, 10, 505, 508, 11,
    506, 508, 12, 507, 508, 13, 547, 508, 14, 541, 509, 15, 513, 510, 20, 511,
    514, 25, 512, 100000042, 46, 100000029, 100000030, 20, 540, 514, 26, 515,
    542, 37, 516, 100000086, 38, 100000086, 517, 39, 520, 518, 48, 100000058,
    519, 50, 100000073, 100000085, 40, 521, 100000057, 41, 100000057, 522, 42,
    538, 523, 48, 100000043, 524, 49, 100000045, 525, 51, 529, 526, 60,
    100000055, 527, 62, 100000055, 528, 63, 100000055, 100000046, 60, 532, 530,
    62, 100000055, 531, 63, 533, 100000046, 62, 100000055, 533, 64, 534,
    100000054, 66, 535, 100000053, 69, 536, 100000065, 70, 537, 100000052, 72,
    100000059, 100000051, 48, 100000043, 539, 52, 100000066, 100000072, 25,
    100000024, 100000042, 26, 100000088, 542, 28, 100000087, 543, 34, 100000100,
    544, 35, 546, 545, 36, 100000042, 100000115, 36, 100000043, 100000115, 17,
    548, 100000022, 20, 549, 100000021, 33, 552, 550, 44, 100000017, 551, 45,
    100000019, 100000020, 44, 100000015, 553, 45, 100000015, 100000020
  ]),
  Mu = kt.from(ju, Au, ku.conditions, ku.results),
  Nu = new At({
    size: 50,
    params: [
      `Accelerate`,
      `Bucket`,
      `DisableAccessPoints`,
      `DisableMultiRegionAccessPoints`,
      `DisableS3ExpressSessionAuth`,
      `Endpoint`,
      `ForcePathStyle`,
      `Region`,
      `UseArnRegion`,
      `UseDualStack`,
      `UseFIPS`,
      `UseGlobalEndpoint`,
      `UseObjectLambdaEndpoint`,
      `UseS3ExpressControlEndpoint`
    ]
  }),
  Pu = (e, t = {}) =>
    Nu.get(e, () => sn(Mu, { endpointParams: e, logger: t.logger }));
Pt.aws = Ia;
var Fu = ((t) => async (n, r, a) => {
  if (!a)
    throw Error(
      'Could not find `input` for `defaultEndpointRuleSetHttpAuthSchemeParametersProvider`'
    );
  let o = await t(n, r, a),
    s = i(r)?.commandInstance?.constructor?.getEndpointParameterInstructions;
  if (!s)
    throw Error(
      `getEndpointParameterInstructions() is not defined on '${r.commandName}'`
    );
  let c = await e(a, { getEndpointParameterInstructions: s }, n);
  return Object.assign(o, c);
})(async (e, t, n) => ({
  operation: i(t).operation,
  region:
    (await u(e.region)()) ||
    (() => {
      throw Error('expected `region` to be configured for `aws.auth#sigv4`');
    })()
}));
function Iu(e) {
  return {
    schemeId: `aws.auth#sigv4`,
    signingProperties: { name: `s3`, region: e.region },
    propertiesExtractor: (e, t) => ({
      signingProperties: { config: e, context: t }
    })
  };
}
function Lu(e) {
  return {
    schemeId: `aws.auth#sigv4a`,
    signingProperties: { name: `s3`, region: e.region },
    propertiesExtractor: (e, t) => ({
      signingProperties: { config: e, context: t }
    })
  };
}
var Ru = ((e, t, n) => (r) => {
    let i = e(r).properties?.authSchemes;
    if (!i) return t(r);
    let a = [];
    for (let e of i) {
      let { name: t, properties: o = {}, ...s } = e,
        c = t.toLowerCase();
      t !== c &&
        console.warn(
          `HttpAuthScheme has been normalized with lowercasing: '${t}' to '${c}'`
        );
      let l;
      if (c === `sigv4a`) {
        l = `aws.auth#sigv4a`;
        let e = i.find((e) => {
          let t = e.name.toLowerCase();
          return t !== `sigv4a` && t.startsWith(`sigv4`);
        });
        if (p.sigv4aDependency() === `none` && e) continue;
      } else if (c.startsWith(`sigv4`)) l = `aws.auth#sigv4`;
      else
        throw Error(
          `Unknown HttpAuthScheme found in '@smithy.rules#endpointRuleSet': '${c}'`
        );
      let u = n[l];
      if (!u)
        throw Error(`Could not find HttpAuthOption create function for '${l}'`);
      let d = u(r);
      (d.schemeId = l),
        (d.signingProperties = { ...(d.signingProperties || {}), ...s, ...o }),
        a.push(d);
    }
    return a;
  })(
    Pu,
    (e) => {
      let t = [];
      return e.operation, t.push(Iu(e)), t.push(Lu(e)), t;
    },
    { 'aws.auth#sigv4': Iu, 'aws.auth#sigv4a': Lu }
  ),
  zu = (e) => {
    let t = il(cl(e));
    return Object.assign(t, {
      authSchemePreference: u(e.authSchemePreference ?? [])
    });
  },
  Bu = (e) =>
    Object.assign(e, {
      useFipsEndpoint: e.useFipsEndpoint ?? !1,
      useDualstackEndpoint: e.useDualstackEndpoint ?? !1,
      forcePathStyle: e.forcePathStyle ?? !1,
      useAccelerateEndpoint: e.useAccelerateEndpoint ?? !1,
      useGlobalEndpoint: e.useGlobalEndpoint ?? !1,
      disableMultiregionAccessPoints: e.disableMultiregionAccessPoints ?? !1,
      defaultSigningName: `s3`,
      clientContextParams: e.clientContextParams ?? {}
    }),
  w = oi(
    {
      ForcePathStyle: { type: `clientContextParams`, name: `forcePathStyle` },
      UseArnRegion: { type: `clientContextParams`, name: `useArnRegion` },
      DisableMultiRegionAccessPoints: {
        type: `clientContextParams`,
        name: `disableMultiregionAccessPoints`
      },
      Accelerate: {
        type: `clientContextParams`,
        name: `useAccelerateEndpoint`
      },
      DisableS3ExpressSessionAuth: {
        type: `clientContextParams`,
        name: `disableS3ExpressSessionAuth`
      },
      UseGlobalEndpoint: { type: `builtInParams`, name: `useGlobalEndpoint` },
      UseFIPS: { type: `builtInParams`, name: `useFipsEndpoint` },
      Endpoint: { type: `builtInParams`, name: `endpoint` },
      Region: { type: `builtInParams`, name: `region` },
      UseDualStack: { type: `builtInParams`, name: `useDualstackEndpoint` }
    },
    `AmazonS3`,
    `S3Client`,
    l
  ),
  Vu = {
    Bucket: { type: `contextParams`, name: `Bucket` },
    Key: { type: `contextParams`, name: `Key` }
  },
  Hu = {
    DisableS3ExpressSessionAuth: { type: `staticContextParams`, value: !0 },
    Bucket: { type: `contextParams`, name: `Bucket` },
    Key: { type: `contextParams`, name: `Key` },
    CopySource: { type: `contextParams`, name: `CopySource` }
  },
  Uu = {
    UseS3ExpressControlEndpoint: { type: `staticContextParams`, value: !0 },
    DisableAccessPoints: { type: `staticContextParams`, value: !0 },
    Bucket: { type: `contextParams`, name: `Bucket` }
  },
  T = {
    UseS3ExpressControlEndpoint: { type: `staticContextParams`, value: !0 },
    Bucket: { type: `contextParams`, name: `Bucket` }
  },
  Wu = {
    DisableS3ExpressSessionAuth: { type: `staticContextParams`, value: !0 },
    Bucket: { type: `contextParams`, name: `Bucket` }
  },
  Gu = { Bucket: { type: `contextParams`, name: `Bucket` } },
  Ku = {},
  qu = {
    UseS3ExpressControlEndpoint: { type: `staticContextParams`, value: !0 }
  },
  Ju = {
    Bucket: { type: `contextParams`, name: `Bucket` },
    Prefix: { type: `contextParams`, name: `Prefix` }
  },
  Yu = { UseObjectLambdaEndpoint: { type: `staticContextParams`, value: !0 } },
  E = (e, t, n, r) => [js(n)],
  Xu = (e, t, n, r) => [js(n), fc(n)],
  Zu = (e, t, n, r) => [js(n), lc(n)],
  Qu = (e, t, n, r) => [
    Zo(n, {
      requestAlgorithmMember: {
        httpHeader: `x-amz-sdk-checksum-algorithm`,
        name: `ChecksumAlgorithm`
      },
      requestChecksumRequired: !0
    })
  ],
  D = (e, t, n, r) => [],
  $u = (e, t, n, r) => [
    Zo(n, {
      requestAlgorithmMember: {
        httpHeader: `x-amz-sdk-checksum-algorithm`,
        name: `ChecksumAlgorithm`
      },
      requestChecksumRequired: !0
    }),
    js(n)
  ],
  ed = (e, t, n, r) => [
    Zo(n, {
      requestChecksumRequired: !1,
      requestValidationModeMember: `ChecksumMode`,
      responseAlgorithms: [
        `CRC64NVME`,
        `CRC32`,
        `CRC32C`,
        `SHA256`,
        `SHA1`,
        `SHA512`,
        `MD5`,
        `XXHASH64`,
        `XXHASH3`,
        `XXHASH128`
      ]
    })
  ],
  td = (e, t, n, r) => [
    Zo(n, {
      requestChecksumRequired: !1,
      requestValidationModeMember: `ChecksumMode`,
      responseAlgorithms: [
        `CRC64NVME`,
        `CRC32`,
        `CRC32C`,
        `SHA256`,
        `SHA1`,
        `SHA512`,
        `MD5`,
        `XXHASH64`,
        `XXHASH3`,
        `XXHASH128`
      ]
    }),
    fc(n),
    hs(n)
  ],
  nd = (e, t, n, r) => [js(n), fc(n), hs(n)],
  rd = (e, t, n, r) => [
    Zo(n, {
      requestAlgorithmMember: {
        httpHeader: `x-amz-sdk-checksum-algorithm`,
        name: `ChecksumAlgorithm`
      },
      requestChecksumRequired: !1
    })
  ],
  id = (e, t, n, r) => [
    Zo(n, {
      requestAlgorithmMember: {
        httpHeader: `x-amz-sdk-checksum-algorithm`,
        name: `ChecksumAlgorithm`
      },
      requestChecksumRequired: !1
    }),
    js(n)
  ],
  ad = (e, t, n, r) => [
    Zo(n, {
      requestAlgorithmMember: {
        httpHeader: `x-amz-sdk-checksum-algorithm`,
        name: `ChecksumAlgorithm`
      },
      requestChecksumRequired: !1
    }),
    rs(n),
    js(n),
    fc(n)
  ],
  od = (e, t, n, r) => [fc(n)],
  sd = (e, t, n, r) => [
    Zo(n, {
      requestAlgorithmMember: {
        httpHeader: `x-amz-sdk-checksum-algorithm`,
        name: `ChecksumAlgorithm`
      },
      requestChecksumRequired: !1
    }),
    js(n),
    fc(n)
  ],
  O = class e extends Jr {
    static shapeId = `smithy.ts.sdk.synthetic.com.amazonaws.s3#S3ServiceException`;
    constructor(t) {
      super(t), Object.setPrototypeOf(this, e.prototype);
    }
  },
  cd = class e extends O {
    static shapeId = `com.amazonaws.s3#NoSuchUpload`;
    name = `NoSuchUpload`;
    $fault = `client`;
    constructor(t) {
      super({ name: `NoSuchUpload`, $fault: `client`, ...t }),
        Object.setPrototypeOf(this, e.prototype);
    }
  },
  ld = class e extends O {
    static shapeId = `com.amazonaws.s3#AccessDenied`;
    name = `AccessDenied`;
    $fault = `client`;
    constructor(t) {
      super({ name: `AccessDenied`, $fault: `client`, ...t }),
        Object.setPrototypeOf(this, e.prototype);
    }
  },
  ud = class e extends O {
    static shapeId = `com.amazonaws.s3#ObjectNotInActiveTierError`;
    name = `ObjectNotInActiveTierError`;
    $fault = `client`;
    constructor(t) {
      super({ name: `ObjectNotInActiveTierError`, $fault: `client`, ...t }),
        Object.setPrototypeOf(this, e.prototype);
    }
  },
  dd = class e extends O {
    static shapeId = `com.amazonaws.s3#BucketAlreadyExists`;
    name = `BucketAlreadyExists`;
    $fault = `client`;
    constructor(t) {
      super({ name: `BucketAlreadyExists`, $fault: `client`, ...t }),
        Object.setPrototypeOf(this, e.prototype);
    }
  },
  fd = class e extends O {
    static shapeId = `com.amazonaws.s3#BucketAlreadyOwnedByYou`;
    name = `BucketAlreadyOwnedByYou`;
    $fault = `client`;
    constructor(t) {
      super({ name: `BucketAlreadyOwnedByYou`, $fault: `client`, ...t }),
        Object.setPrototypeOf(this, e.prototype);
    }
  },
  pd = class e extends O {
    static shapeId = `com.amazonaws.s3#NoSuchBucket`;
    name = `NoSuchBucket`;
    $fault = `client`;
    constructor(t) {
      super({ name: `NoSuchBucket`, $fault: `client`, ...t }),
        Object.setPrototypeOf(this, e.prototype);
    }
  },
  md = class e extends O {
    static shapeId = `com.amazonaws.s3#NoSuchKey`;
    name = `NoSuchKey`;
    $fault = `client`;
    constructor(t) {
      super({ name: `NoSuchKey`, $fault: `client`, ...t }),
        Object.setPrototypeOf(this, e.prototype);
    }
  },
  hd = class e extends O {
    static shapeId = `com.amazonaws.s3#InvalidObjectState`;
    name = `InvalidObjectState`;
    $fault = `client`;
    StorageClass;
    AccessTier;
    constructor(t) {
      super({ name: `InvalidObjectState`, $fault: `client`, ...t }),
        Object.setPrototypeOf(this, e.prototype),
        (this.StorageClass = t.StorageClass),
        (this.AccessTier = t.AccessTier);
    }
  },
  gd = class e extends O {
    static shapeId = `com.amazonaws.s3#NoSuchAnnotation`;
    name = `NoSuchAnnotation`;
    $fault = `client`;
    constructor(t) {
      super({ name: `NoSuchAnnotation`, $fault: `client`, ...t }),
        Object.setPrototypeOf(this, e.prototype);
    }
  },
  _d = class e extends O {
    static shapeId = `com.amazonaws.s3#NotFound`;
    name = `NotFound`;
    $fault = `client`;
    constructor(t) {
      super({ name: `NotFound`, $fault: `client`, ...t }),
        Object.setPrototypeOf(this, e.prototype);
    }
  },
  vd = class e extends O {
    static shapeId = `com.amazonaws.s3#InvalidPrefix`;
    name = `InvalidPrefix`;
    $fault = `client`;
    constructor(t) {
      super({ name: `InvalidPrefix`, $fault: `client`, ...t }),
        Object.setPrototypeOf(this, e.prototype);
    }
  },
  yd = class e extends O {
    static shapeId = `com.amazonaws.s3#EncryptionTypeMismatch`;
    name = `EncryptionTypeMismatch`;
    $fault = `client`;
    constructor(t) {
      super({ name: `EncryptionTypeMismatch`, $fault: `client`, ...t }),
        Object.setPrototypeOf(this, e.prototype);
    }
  },
  bd = class e extends O {
    static shapeId = `com.amazonaws.s3#InvalidRequest`;
    name = `InvalidRequest`;
    $fault = `client`;
    constructor(t) {
      super({ name: `InvalidRequest`, $fault: `client`, ...t }),
        Object.setPrototypeOf(this, e.prototype);
    }
  },
  xd = class e extends O {
    static shapeId = `com.amazonaws.s3#InvalidWriteOffset`;
    name = `InvalidWriteOffset`;
    $fault = `client`;
    constructor(t) {
      super({ name: `InvalidWriteOffset`, $fault: `client`, ...t }),
        Object.setPrototypeOf(this, e.prototype);
    }
  },
  Sd = class e extends O {
    static shapeId = `com.amazonaws.s3#TooManyParts`;
    name = `TooManyParts`;
    $fault = `client`;
    constructor(t) {
      super({ name: `TooManyParts`, $fault: `client`, ...t }),
        Object.setPrototypeOf(this, e.prototype);
    }
  },
  Cd = class e extends O {
    static shapeId = `com.amazonaws.s3#AnnotationLimitExceeded`;
    name = `AnnotationLimitExceeded`;
    $fault = `client`;
    constructor(t) {
      super({ name: `AnnotationLimitExceeded`, $fault: `client`, ...t }),
        Object.setPrototypeOf(this, e.prototype);
    }
  },
  wd = class e extends O {
    static shapeId = `com.amazonaws.s3#AnnotationNameTooLong`;
    name = `AnnotationNameTooLong`;
    $fault = `client`;
    constructor(t) {
      super({ name: `AnnotationNameTooLong`, $fault: `client`, ...t }),
        Object.setPrototypeOf(this, e.prototype);
    }
  },
  Td = class e extends O {
    static shapeId = `com.amazonaws.s3#InvalidAnnotationName`;
    name = `InvalidAnnotationName`;
    $fault = `client`;
    constructor(t) {
      super({ name: `InvalidAnnotationName`, $fault: `client`, ...t }),
        Object.setPrototypeOf(this, e.prototype);
    }
  },
  Ed = class e extends O {
    static shapeId = `com.amazonaws.s3#UnsupportedMediaType`;
    name = `UnsupportedMediaType`;
    $fault = `client`;
    constructor(t) {
      super({ name: `UnsupportedMediaType`, $fault: `client`, ...t }),
        Object.setPrototypeOf(this, e.prototype);
    }
  },
  Dd = class e extends O {
    static shapeId = `com.amazonaws.s3#IdempotencyParameterMismatch`;
    name = `IdempotencyParameterMismatch`;
    $fault = `client`;
    constructor(t) {
      super({ name: `IdempotencyParameterMismatch`, $fault: `client`, ...t }),
        Object.setPrototypeOf(this, e.prototype);
    }
  },
  Od = class e extends O {
    static shapeId = `com.amazonaws.s3#ObjectAlreadyInActiveTierError`;
    name = `ObjectAlreadyInActiveTierError`;
    $fault = `client`;
    constructor(t) {
      super({ name: `ObjectAlreadyInActiveTierError`, $fault: `client`, ...t }),
        Object.setPrototypeOf(this, e.prototype);
    }
  },
  kd = `Account`,
  Ad = `AnalyticsAndOperator`,
  jd = `AccelerateConfiguration`,
  Md = `AccessControlList`,
  Nd = `ACL`,
  Pd = `AnalyticsConfigurationList`,
  Fd = `AccessControlPolicy`,
  Id = `AccessControlTranslation`,
  Ld = `AnalyticsConfiguration`,
  Rd = `AnnotationCount`,
  zd = `AccessDenied`,
  Bd = `AbortDate`,
  Vd = `AnnotationDirective`,
  Hd = `AnnotationEntry`,
  Ud = `AnalyticsExportDestination`,
  Wd = `AnalyticsFilter`,
  Gd = `AllowedHeaders`,
  Kd = `AllowedHeader`,
  qd = `AccountId`,
  Jd = `AbortIncompleteMultipartUpload`,
  Yd = `AccessKeyId`,
  Xd = `AnnotationList`,
  Zd = `AnnotationLimitExceeded`,
  Qd = `AllowedMethods`,
  $d = `AbortMultipartUpload`,
  ef = `AbortMultipartUploadOutput`,
  tf = `AbortMultipartUploadRequest`,
  nf = `AllowedMethod`,
  rf = `AnnotationName`,
  af = `AnnotationNameTooLong`,
  of = `AllowedOrigins`,
  sf = `AllowedOrigin`,
  cf = `AnnotationPayload`,
  lf = `AccessPointAlias`,
  uf = `AccessPointArn`,
  df = `AnnotationPrefix`,
  ff = `AllowQuotedRecordDelimiter`,
  pf = `AcceptRanges`,
  mf = `AbortRuleId`,
  hf = `AbacStatus`,
  gf = `AnalyticsS3BucketDestination`,
  _f = `ApplyServerSideEncryptionByDefault`,
  vf = `ArchiveStatus`,
  yf = `AccessTier`,
  bf = `AnnotationTableConfiguration`,
  xf = `AnnotationTableConfigurationResult`,
  Sf = `AnnotationTableConfigurationUpdates`,
  Cf = `And`,
  wf = `Annotations`,
  k = `Bucket`,
  Tf = `BucketArn`,
  Ef = `BucketAlreadyExists`,
  Df = `BucketAccountId`,
  Of = `BucketAlreadyOwnedByYou`,
  kf = `BlockedEncryptionTypes`,
  Af = `BypassGovernanceRetention`,
  jf = `BucketInfo`,
  Mf = `BucketKeyEnabled`,
  Nf = `BucketLifecycleConfiguration`,
  Pf = `BucketLocationName`,
  Ff = `BucketLoggingStatus`,
  If = `BucketLocationType`,
  Lf = `BucketNamespace`,
  Rf = `BucketName`,
  zf = `BytesProcessed`,
  Bf = `BlockPublicAcls`,
  Vf = `BlockPublicPolicy`,
  Hf = `BucketRegion`,
  Uf = `BytesReturned`,
  Wf = `BytesScanned`,
  Gf = `Body`,
  Kf = `Buckets`,
  qf = `Checksum`,
  A = `ChecksumAlgorithm`,
  Jf = `CannedACL`,
  Yf = `CreateBucket`,
  Xf = `CreateBucketConfiguration`,
  Zf = `CreateBucketMetadataConfiguration`,
  Qf = `CreateBucketMetadataConfigurationRequest`,
  $f = `CreateBucketMetadataTableConfiguration`,
  ep = `CreateBucketMetadataTableConfigurationRequest`,
  tp = `CreateBucketOutput`,
  np = `CreateBucketRequest`,
  rp = `CacheControl`,
  ip = `ChecksumCRC32`,
  ap = `ChecksumCRC32C`,
  op = `ChecksumCRC64NVME`,
  sp = `Cache-Control`,
  cp = `CreationDate`,
  lp = `Content-Disposition`,
  up = `ContentDisposition`,
  dp = `ContinuationEvent`,
  fp = `Content-Encoding`,
  pp = `ContentEncoding`,
  mp = `CloudFunction`,
  hp = `CloudFunctionConfiguration`,
  gp = `ContentLanguage`,
  _p = `Content-Language`,
  vp = `Content-Length`,
  yp = `ContentLength`,
  j = `Content-MD5`,
  bp = `ChecksumMD5`,
  M = `ContentMD5`,
  xp = `CompletedMultipartUpload`,
  Sp = `CompleteMultipartUploadOutput`,
  Cp = `CreateMultipartUploadOutput`,
  wp = `CompleteMultipartUploadResult`,
  Tp = `CompleteMultipartUploadRequest`,
  Ep = `CreateMultipartUploadRequest`,
  Dp = `CompleteMultipartUpload`,
  Op = `CreateMultipartUpload`,
  kp = `ChecksumMode`,
  Ap = `CopyObject`,
  jp = `CopyObjectOutput`,
  Mp = `CopyObjectResult`,
  Np = `CORSConfiguration`,
  Pp = `CORSRules`,
  Fp = `CORSRule`,
  Ip = `CopyObjectRequest`,
  Lp = `CommonPrefix`,
  Rp = `CommonPrefixList`,
  zp = `CompletedPartList`,
  Bp = `CopyPartResult`,
  Vp = `CompletedPart`,
  Hp = `CommonPrefixes`,
  Up = `ContentRange`,
  Wp = `ConfirmRemoveSelfBucketAccess`,
  Gp = `Content-Range`,
  Kp = `ConfigurationState`,
  qp = `ChecksumSHA1`,
  Jp = `ChecksumSHA256`,
  Yp = `ChecksumSHA512`,
  Xp = `CopySourceIfMatch`,
  Zp = `CopySourceIfModifiedSince`,
  Qp = `CopySourceIfNoneMatch`,
  $p = `CopySourceIfUnmodifiedSince`,
  em = `CreateSessionOutput`,
  tm = `CreateSessionResult`,
  nm = `CopySourceRange`,
  rm = `CreateSessionRequest`,
  im = `CopySourceSSECustomerAlgorithm`,
  am = `CopySourceSSECustomerKey`,
  om = `CopySourceSSECustomerKeyMD5`,
  sm = `CSV`,
  cm = `CopySourceVersionId`,
  lm = `CSVInput`,
  um = `CSVOutput`,
  dm = `CopySource`,
  fm = `CreateSession`,
  pm = `ChecksumType`,
  mm = `Content-Type`,
  hm = `ClientToken`,
  gm = `ContentType`,
  _m = `CompressionType`,
  vm = `ContinuationToken`,
  ym = `ChecksumXXHASH64`,
  bm = `ChecksumXXHASH3`,
  xm = `ChecksumXXHASH128`,
  Sm = `Condition`,
  Cm = `Code`,
  wm = `Comments`,
  Tm = `Contents`,
  Em = `Cont`,
  Dm = `Credentials`,
  Om = `Days`,
  km = `DaysAfterInitiation`,
  Am = `DeleteBucket`,
  jm = `DeleteBucketAnalyticsConfiguration`,
  Mm = `DeleteBucketAnalyticsConfigurationRequest`,
  Nm = `DeleteBucketCors`,
  Pm = `DeleteBucketCorsRequest`,
  Fm = `DeleteBucketEncryption`,
  Im = `DeleteBucketEncryptionRequest`,
  Lm = `DeleteBucketInventoryConfiguration`,
  Rm = `DeleteBucketInventoryConfigurationRequest`,
  zm = `DeleteBucketIntelligentTieringConfiguration`,
  Bm = `DeleteBucketIntelligentTieringConfigurationRequest`,
  Vm = `DeleteBucketLifecycle`,
  Hm = `DeleteBucketLifecycleRequest`,
  Um = `DeleteBucketMetadataConfiguration`,
  Wm = `DeleteBucketMetadataConfigurationRequest`,
  Gm = `DeleteBucketMetricsConfigurationRequest`,
  Km = `DeleteBucketMetricsConfiguration`,
  qm = `DeleteBucketMetadataTableConfiguration`,
  Jm = `DeleteBucketMetadataTableConfigurationRequest`,
  Ym = `DeleteBucketOwnershipControls`,
  Xm = `DeleteBucketOwnershipControlsRequest`,
  Zm = `DeleteBucketPolicy`,
  Qm = `DeleteBucketPolicyRequest`,
  $m = `DeleteBucketRequest`,
  eh = `DeleteBucketReplicationRequest`,
  th = `DeleteBucketReplication`,
  nh = `DeleteBucketTagging`,
  rh = `DeleteBucketTaggingRequest`,
  ih = `DeleteBucketWebsite`,
  ah = `DeleteBucketWebsiteRequest`,
  oh = `DataExport`,
  sh = `DefaultEventHold`,
  ch = `DestinationIfMatch`,
  lh = `DestinationIfModifiedSince`,
  uh = `DestinationIfNoneMatch`,
  dh = `DestinationIfUnmodifiedSince`,
  fh = `DeleteMarker`,
  ph = `DeleteMarkerEntry`,
  mh = `DeleteMarkerReplication`,
  hh = `DeleteMarkerVersionId`,
  gh = `DeleteMarkers`,
  _h = `DisplayName`,
  vh = `DeletedObject`,
  yh = `DeleteObjectAnnotation`,
  bh = `DeleteObjectAnnotationOutput`,
  xh = `DeleteObjectAnnotationRequest`,
  Sh = `DeleteObjectOutput`,
  Ch = `DeleteObjectsOutput`,
  wh = `DeleteObjectRequest`,
  Th = `DeleteObjectsRequest`,
  Eh = `DeleteObjectTagging`,
  Dh = `DeleteObjectTaggingOutput`,
  Oh = `DeleteObjectTaggingRequest`,
  kh = `DeletedObjects`,
  Ah = `DeleteObject`,
  jh = `DeleteObjects`,
  Mh = `DeletePublicAccessBlock`,
  Nh = `DeletePublicAccessBlockRequest`,
  Ph = `DataRedundancy`,
  Fh = `DefaultRetention`,
  Ih = `DeleteResult`,
  Lh = `DestinationResult`,
  Rh = `Date`,
  zh = `Delete`,
  Bh = `Deleted`,
  Vh = `Delimiter`,
  Hh = `Destination`,
  Uh = `Description`,
  Wh = `Details`,
  Gh = `Error`,
  Kh = `EmailAddress`,
  qh = `EventBridgeConfiguration`,
  N = `ExpectedBucketOwner`,
  Jh = `EncryptionConfiguration`,
  Yh = `ErrorCode`,
  Xh = `ErrorDetails`,
  Zh = `ErrorDocument`,
  Qh = `EndEvent`,
  $h = `ExposeHeaders`,
  eg = `EventHoldDuration`,
  tg = `EventHold`,
  ng = `ExposeHeader`,
  rg = `ErrorMessage`,
  ig = `ExpiredObjectDeleteMarker`,
  ag = `ExistingObjectReplication`,
  og = `ExpiresString`,
  sg = `ExpectedSourceBucketOwner`,
  P = `ETag`,
  cg = `EncryptionTypeList`,
  lg = `EncryptionTypeMismatch`,
  ug = `EncryptionType`,
  dg = `EncodingType`,
  fg = `EventThreshold`,
  pg = `ExpressionType`,
  mg = `Encryption`,
  hg = `Enabled`,
  gg = `End`,
  _g = `Errors`,
  vg = `Events`,
  yg = `Event`,
  bg = `Expiration`,
  xg = `Expires`,
  Sg = `Expression`,
  Cg = `Filter`,
  wg = `FieldDelimiter`,
  Tg = `FileHeaderInfo`,
  Eg = `FetchOwner`,
  Dg = `FilterRule`,
  Og = `FilterRuleList`,
  kg = `FilterRules`,
  Ag = `Field`,
  jg = `Format`,
  Mg = `Frequency`,
  Ng = `Grants`,
  Pg = `GetBucketAbac`,
  Fg = `GetBucketAccelerateConfiguration`,
  Ig = `GetBucketAccelerateConfigurationOutput`,
  Lg = `GetBucketAnalyticsConfigurationOutput`,
  Rg = `GetBucketAccelerateConfigurationRequest`,
  zg = `GetBucketAnalyticsConfigurationRequest`,
  Bg = `GetBucketAnalyticsConfiguration`,
  Vg = `GetBucketAbacOutput`,
  Hg = `GetBucketAclOutput`,
  Ug = `GetBucketAbacRequest`,
  Wg = `GetBucketAclRequest`,
  Gg = `GetBucketAcl`,
  Kg = `GetBucketCors`,
  qg = `GetBucketCorsOutput`,
  Jg = `GetBucketCorsRequest`,
  Yg = `GetBucketEncryption`,
  Xg = `GetBucketEncryptionOutput`,
  Zg = `GetBucketEncryptionRequest`,
  Qg = `GetBucketInventoryConfiguration`,
  $g = `GetBucketInventoryConfigurationOutput`,
  e_ = `GetBucketInventoryConfigurationRequest`,
  t_ = `GetBucketIntelligentTieringConfiguration`,
  n_ = `GetBucketIntelligentTieringConfigurationOutput`,
  r_ = `GetBucketIntelligentTieringConfigurationRequest`,
  i_ = `GetBucketLocation`,
  a_ = `GetBucketLifecycleConfiguration`,
  o_ = `GetBucketLifecycleConfigurationOutput`,
  s_ = `GetBucketLifecycleConfigurationRequest`,
  c_ = `GetBucketLocationOutput`,
  l_ = `GetBucketLoggingOutput`,
  u_ = `GetBucketLocationRequest`,
  d_ = `GetBucketLoggingRequest`,
  f_ = `GetBucketLogging`,
  p_ = `GetBucketMetadataConfiguration`,
  m_ = `GetBucketMetadataConfigurationOutput`,
  h_ = `GetBucketMetricsConfigurationOutput`,
  g_ = `GetBucketMetadataConfigurationResult`,
  __ = `GetBucketMetadataConfigurationRequest`,
  v_ = `GetBucketMetricsConfigurationRequest`,
  y_ = `GetBucketMetricsConfiguration`,
  b_ = `GetBucketMetadataTableConfiguration`,
  x_ = `GetBucketMetadataTableConfigurationOutput`,
  S_ = `GetBucketMetadataTableConfigurationResult`,
  C_ = `GetBucketMetadataTableConfigurationRequest`,
  w_ = `GetBucketNotificationConfiguration`,
  T_ = `GetBucketNotificationConfigurationRequest`,
  E_ = `GetBucketOwnershipControls`,
  D_ = `GetBucketOwnershipControlsOutput`,
  O_ = `GetBucketOwnershipControlsRequest`,
  k_ = `GetBucketPolicy`,
  A_ = `GetBucketPolicyOutput`,
  j_ = `GetBucketPolicyRequest`,
  M_ = `GetBucketPolicyStatus`,
  N_ = `GetBucketPolicyStatusOutput`,
  P_ = `GetBucketPolicyStatusRequest`,
  F_ = `GetBucketReplication`,
  I_ = `GetBucketReplicationOutput`,
  L_ = `GetBucketRequestPayment`,
  R_ = `GetBucketRequestPaymentOutput`,
  z_ = `GetBucketRequestPaymentRequest`,
  B_ = `GetBucketReplicationRequest`,
  V_ = `GetBucketTagging`,
  H_ = `GetBucketTaggingOutput`,
  U_ = `GetBucketTaggingRequest`,
  W_ = `GetBucketVersioning`,
  G_ = `GetBucketVersioningOutput`,
  K_ = `GetBucketVersioningRequest`,
  q_ = `GetBucketWebsite`,
  J_ = `GetBucketWebsiteOutput`,
  Y_ = `GetBucketWebsiteRequest`,
  X_ = `GrantFullControl`,
  Z_ = `GlacierJobParameters`,
  Q_ = `GetObject`,
  $_ = `GetObjectAcl`,
  ev = `GetObjectAclOutput`,
  tv = `GetObjectAnnotationOutput`,
  nv = `GetObjectAttributesOutput`,
  rv = `GetObjectAttributesParts`,
  iv = `GetObjectAclRequest`,
  av = `GetObjectAnnotationRequest`,
  ov = `GetObjectAttributesResponse`,
  sv = `GetObjectAttributesRequest`,
  cv = `GetObjectAnnotation`,
  lv = `GetObjectAttributes`,
  uv = `GetObjectLockConfiguration`,
  dv = `GetObjectLockConfigurationOutput`,
  fv = `GetObjectLockConfigurationRequest`,
  pv = `GetObjectLegalHold`,
  mv = `GetObjectLegalHoldOutput`,
  hv = `GetObjectLegalHoldRequest`,
  gv = `GetObjectOutput`,
  _v = `GetObjectRequest`,
  vv = `GetObjectRetentionOutput`,
  yv = `GetObjectRetentionRequest`,
  bv = `GetObjectRetention`,
  xv = `GetObjectTagging`,
  Sv = `GetObjectTaggingOutput`,
  Cv = `GetObjectTorrentOutput`,
  wv = `GetObjectTaggingRequest`,
  Tv = `GetObjectTorrentRequest`,
  Ev = `GetObjectTorrent`,
  Dv = `GetPublicAccessBlock`,
  Ov = `GetPublicAccessBlockOutput`,
  kv = `GetPublicAccessBlockRequest`,
  Av = `GrantRead`,
  jv = `GrantReadACP`,
  Mv = `GrantWrite`,
  Nv = `GrantWriteACP`,
  Pv = `Grant`,
  Fv = `Grantee`,
  Iv = `HeadBucket`,
  Lv = `HeadBucketOutput`,
  Rv = `HeadBucketRequest`,
  zv = `HttpErrorCodeReturnedEquals`,
  Bv = `HostName`,
  Vv = `HeadObject`,
  Hv = `HeadObjectOutput`,
  Uv = `HeadObjectRequest`,
  Wv = `HttpRedirectCode`,
  Gv = `Id`,
  Kv = `InvalidAnnotationName`,
  qv = `InventoryConfiguration`,
  Jv = `InventoryConfigurationList`,
  Yv = `ID`,
  Xv = `IndexDocument`,
  Zv = `InventoryDestination`,
  Qv = `IsEnabled`,
  $v = `InventoryEncryption`,
  ey = `InventoryFilter`,
  ty = `IsLatest`,
  ny = `IfMatch`,
  ry = `IfMatchInitiatedTime`,
  iy = `IfMatchLastModifiedTime`,
  ay = `IfMatchSize`,
  oy = `If-Modified-Since`,
  sy = `IfModifiedSince`,
  cy = `InitiateMultipartUploadResult`,
  ly = `If-Match`,
  uy = `IfNoneMatch`,
  dy = `If-None-Match`,
  fy = `InventoryOptionalFields`,
  py = `InvalidObjectState`,
  my = `IncludedObjectVersions`,
  hy = `InvalidPrefix`,
  gy = `IgnorePublicAcls`,
  _y = `IdempotencyParameterMismatch`,
  vy = `IsPublic`,
  yy = `InvalidRequest`,
  by = `IsRestoreInProgress`,
  xy = `InputSerialization`,
  Sy = `InventoryS3BucketDestination`,
  Cy = `InventorySchedule`,
  wy = `IsTruncated`,
  Ty = `IntelligentTieringAndOperator`,
  Ey = `IntelligentTieringConfiguration`,
  Dy = `IntelligentTieringConfigurationList`,
  Oy = `InventoryTableConfigurationResult`,
  ky = `InventoryTableConfigurationUpdates`,
  Ay = `InventoryTableConfiguration`,
  jy = `IntelligentTieringFilter`,
  My = `IfUnmodifiedSince`,
  Ny = `If-Unmodified-Since`,
  Py = `InvalidWriteOffset`,
  Fy = `Initiator`,
  Iy = `Initiated`,
  Ly = `JSON`,
  Ry = `JSONInput`,
  zy = `JSONOutput`,
  By = `JournalTableConfiguration`,
  Vy = `JournalTableConfigurationResult`,
  Hy = `JournalTableConfigurationUpdates`,
  F = `Key`,
  Uy = `KeyCount`,
  Wy = `KeyId`,
  Gy = `KmsKeyArn`,
  Ky = `KeyMarker`,
  qy = `KMSContext`,
  Jy = `KMSKeyArn`,
  Yy = `KMSKeyId`,
  Xy = `KMSMasterKeyID`,
  Zy = `KeyPrefixEquals`,
  Qy = `Location`,
  $y = `ListAllMyBucketsResult`,
  eb = `ListAllMyDirectoryBucketsResult`,
  tb = `ListBuckets`,
  nb = `ListBucketAnalyticsConfigurations`,
  rb = `ListBucketAnalyticsConfigurationsOutput`,
  ib = `ListBucketAnalyticsConfigurationResult`,
  ab = `ListBucketAnalyticsConfigurationsRequest`,
  ob = `ListBucketInventoryConfigurations`,
  sb = `ListBucketInventoryConfigurationsOutput`,
  cb = `ListBucketInventoryConfigurationsRequest`,
  lb = `ListBucketIntelligentTieringConfigurations`,
  ub = `ListBucketIntelligentTieringConfigurationsOutput`,
  db = `ListBucketIntelligentTieringConfigurationsRequest`,
  fb = `ListBucketMetricsConfigurations`,
  pb = `ListBucketMetricsConfigurationsOutput`,
  mb = `ListBucketMetricsConfigurationsRequest`,
  hb = `ListBucketsOutput`,
  gb = `ListBucketsRequest`,
  _b = `ListBucketResult`,
  vb = `LocationConstraint`,
  yb = `LifecycleConfiguration`,
  bb = `ListDirectoryBuckets`,
  xb = `ListDirectoryBucketsOutput`,
  Sb = `ListDirectoryBucketsRequest`,
  Cb = `LoggingEnabled`,
  wb = `LifecycleExpiration`,
  Tb = `LambdaFunctionArn`,
  Eb = `LambdaFunctionConfiguration`,
  Db = `LambdaFunctionConfigurationList`,
  Ob = `LambdaFunctionConfigurations`,
  kb = `LegalHold`,
  Ab = `LocationInfo`,
  jb = `ListInventoryConfigurationsResult`,
  Mb = `LastModified`,
  Nb = `ListMetricsConfigurationsResult`,
  Pb = `LastModifiedTime`,
  Fb = `ListMultipartUploads`,
  Ib = `ListMultipartUploadsOutput`,
  Lb = `ListMultipartUploadsResult`,
  Rb = `ListMultipartUploadsRequest`,
  zb = `Last-Modified`,
  Bb = `ListObjects`,
  Vb = `ListObjectAnnotations`,
  Hb = `ListObjectAnnotationsOutput`,
  Ub = `ListObjectAnnotationsRequest`,
  Wb = `ListObjectsOutput`,
  Gb = `ListObjectsRequest`,
  Kb = `ListObjectsV2`,
  qb = `ListObjectsV2Output`,
  Jb = `ListObjectVersionsOutput`,
  Yb = `ListObjectsV2Request`,
  Xb = `ListObjectVersionsRequest`,
  Zb = `ListObjectVersions`,
  Qb = `ListParts`,
  $b = `ListPartsOutput`,
  ex = `ListPartsResult`,
  tx = `ListPartsRequest`,
  nx = `LifecycleRule`,
  rx = `LifecycleRuleAndOperator`,
  ix = `LifecycleRuleFilter`,
  ax = `LifecycleRules`,
  ox = `ListVersionsResult`,
  sx = `Metadata`,
  cx = `MetricsAndOperator`,
  lx = `MaxAnnotationResults`,
  ux = `MaxAgeSeconds`,
  dx = `MaxBuckets`,
  fx = `MetadataConfiguration`,
  px = `MetricsConfigurationList`,
  mx = `MetadataConfigurationResult`,
  hx = `MetricsConfiguration`,
  gx = `MetadataDirective`,
  _x = `MaxDirectoryBuckets`,
  vx = `MfaDelete`,
  yx = `MetadataEntry`,
  bx = `MetricsFilter`,
  xx = `MFA`,
  Sx = `MFADelete`,
  Cx = `MaxKeys`,
  wx = `MissingMeta`,
  Tx = `MpuObjectSize`,
  Ex = `MaxParts`,
  Dx = `MetadataTableConfiguration`,
  Ox = `MetadataTableConfigurationResult`,
  kx = `MetadataTableEncryptionConfiguration`,
  Ax = `MultipartUpload`,
  jx = `MultipartUploadList`,
  Mx = `MaxUploads`,
  Nx = `Marker`,
  Px = `Metrics`,
  Fx = `Message`,
  Ix = `Minutes`,
  Lx = `Mode`,
  Rx = `Name`,
  zx = `NotificationConfiguration`,
  Bx = `NotificationConfigurationFilter`,
  Vx = `NextContinuationToken`,
  Hx = `NoncurrentDays`,
  Ux = `NonEmptyKmsKeyArnString`,
  Wx = `NotFound`,
  Gx = `NextKeyMarker`,
  Kx = `NextMarker`,
  qx = `NewerNoncurrentVersions`,
  Jx = `NextPartNumberMarker`,
  Yx = `NoSuchAnnotation`,
  Xx = `NoSuchBucket`,
  Zx = `NoSuchKey`,
  Qx = `NoSuchUpload`,
  $x = `NextUploadIdMarker`,
  eS = `NoncurrentVersionExpiration`,
  tS = `NextVersionIdMarker`,
  nS = `NoncurrentVersionTransitions`,
  rS = `NoncurrentVersionTransitionList`,
  iS = `NoncurrentVersionTransition`,
  aS = `Not`,
  oS = `Owner`,
  sS = `ObjectAttributes`,
  cS = `ObjectAlreadyInActiveTierError`,
  lS = `OwnershipControls`,
  uS = `OwnershipControlsRule`,
  dS = `OwnershipControlsRules`,
  fS = `ObjectEncryption`,
  pS = `OptionalFields`,
  mS = `ObjectIdentifier`,
  hS = `ObjectIdentifierList`,
  gS = `ObjectIfMatch`,
  _S = `OutputLocation`,
  vS = `ObjectLockConfiguration`,
  yS = `ObjectLockEnabled`,
  bS = `ObjectLockEnabledForBucket`,
  xS = `ObjectLockEventHold`,
  SS = `ObjectLockEventHoldDurationDays`,
  CS = `ObjectLockEventHoldDurationYears`,
  wS = `ObjectLockLegalHold`,
  TS = `ObjectLockLegalHoldStatus`,
  ES = `ObjectLockMode`,
  DS = `ObjectLockRetention`,
  OS = `ObjectLockRetainUntilDate`,
  kS = `ObjectLockRule`,
  AS = `ObjectList`,
  jS = `ObjectNotInActiveTierError`,
  MS = `ObjectOwnership`,
  NS = `OptionalObjectAttributes`,
  PS = `ObjectParts`,
  FS = `ObjectPart`,
  IS = `ObjectSize`,
  LS = `ObjectSizeGreaterThan`,
  RS = `ObjectSizeLessThan`,
  zS = `OutputSchemaVersion`,
  BS = `OutputSerialization`,
  VS = `ObjectVersion`,
  HS = `ObjectVersionId`,
  US = `ObjectVersionList`,
  WS = `Objects`,
  GS = `Object`,
  KS = `Or`,
  I = `Prefix`,
  qS = `PublicAccessBlockConfiguration`,
  JS = `PutBucketAbac`,
  YS = `PutBucketAccelerateConfiguration`,
  XS = `PutBucketAccelerateConfigurationRequest`,
  ZS = `PutBucketAnalyticsConfigurationRequest`,
  QS = `PutBucketAnalyticsConfiguration`,
  $S = `PutBucketAbacRequest`,
  eC = `PutBucketAclRequest`,
  tC = `PutBucketAcl`,
  nC = `PutBucketCors`,
  rC = `PutBucketCorsRequest`,
  iC = `PutBucketEncryption`,
  aC = `PutBucketEncryptionRequest`,
  oC = `PutBucketInventoryConfiguration`,
  sC = `PutBucketInventoryConfigurationRequest`,
  cC = `PutBucketIntelligentTieringConfiguration`,
  lC = `PutBucketIntelligentTieringConfigurationRequest`,
  uC = `PutBucketLogging`,
  dC = `PutBucketLifecycleConfiguration`,
  fC = `PutBucketLifecycleConfigurationOutput`,
  pC = `PutBucketLifecycleConfigurationRequest`,
  mC = `PutBucketLoggingRequest`,
  hC = `PutBucketMetricsConfiguration`,
  gC = `PutBucketMetricsConfigurationRequest`,
  _C = `PutBucketNotificationConfiguration`,
  vC = `PutBucketNotificationConfigurationRequest`,
  yC = `PutBucketOwnershipControls`,
  bC = `PutBucketOwnershipControlsRequest`,
  xC = `PutBucketPolicy`,
  SC = `PutBucketPolicyRequest`,
  CC = `PutBucketReplication`,
  wC = `PutBucketRequestPayment`,
  TC = `PutBucketRequestPaymentRequest`,
  EC = `PutBucketReplicationRequest`,
  DC = `PutBucketTagging`,
  OC = `PutBucketTaggingRequest`,
  kC = `PutBucketVersioning`,
  AC = `PutBucketVersioningRequest`,
  jC = `PutBucketWebsite`,
  MC = `PutBucketWebsiteRequest`,
  NC = `PartsCount`,
  PC = `PartitionDateSource`,
  FC = `ProgressEvent`,
  IC = `ParquetInput`,
  LC = `PartsList`,
  RC = `PartNumber`,
  zC = `PartNumberMarker`,
  BC = `PutObject`,
  VC = `PutObjectAcl`,
  HC = `PutObjectAclOutput`,
  UC = `PutObjectAnnotationOutput`,
  WC = `PutObjectAclRequest`,
  GC = `PutObjectAnnotationRequest`,
  KC = `PutObjectAnnotation`,
  qC = `PutObjectLockConfiguration`,
  JC = `PutObjectLockConfigurationOutput`,
  YC = `PutObjectLockConfigurationRequest`,
  XC = `PutObjectLegalHold`,
  ZC = `PutObjectLegalHoldOutput`,
  QC = `PutObjectLegalHoldRequest`,
  $C = `PutObjectOutput`,
  ew = `PutObjectRequest`,
  tw = `PutObjectRetentionOutput`,
  nw = `PutObjectRetentionRequest`,
  rw = `PutObjectRetention`,
  iw = `PutObjectTagging`,
  aw = `PutObjectTaggingOutput`,
  ow = `PutObjectTaggingRequest`,
  sw = `PartitionedPrefix`,
  cw = `PutPublicAccessBlock`,
  lw = `PutPublicAccessBlockRequest`,
  uw = `PolicyStatus`,
  dw = `Parts`,
  fw = `Part`,
  pw = `Parquet`,
  mw = `Payer`,
  hw = `Payload`,
  gw = `Permission`,
  _w = `Policy`,
  vw = `Progress`,
  yw = `Prefixes`,
  bw = `Priority`,
  xw = `Protocol`,
  Sw = `Quiet`,
  Cw = `QueueArn`,
  ww = `QuoteCharacter`,
  Tw = `QueueConfigurationList`,
  Ew = `QueueConfigurations`,
  Dw = `QueueConfiguration`,
  Ow = `QuoteEscapeCharacter`,
  kw = `QuoteFields`,
  Aw = `Queue`,
  jw = `Role`,
  Mw = `RedirectAllRequestsTo`,
  L = `RequestCharged`,
  Nw = `ResponseCacheControl`,
  Pw = `ResponseContentDisposition`,
  Fw = `ResponseContentEncoding`,
  Iw = `ResponseContentLanguage`,
  Lw = `ResponseContentType`,
  Rw = `ReplicationConfiguration`,
  zw = `RecordDelimiter`,
  Bw = `ResponseExpires`,
  Vw = `RestoreExpiryDate`,
  Hw = `RecordExpiration`,
  Uw = `RecordsEvent`,
  Ww = `ReplicaKmsKeyID`,
  Gw = `ReplaceKeyPrefixWith`,
  Kw = `ReplaceKeyWith`,
  qw = `ReplicaModifications`,
  Jw = `RenameObject`,
  Yw = `RenameObjectOutput`,
  Xw = `RestoreObjectOutput`,
  Zw = `RestoreOutputPath`,
  Qw = `RenameObjectRequest`,
  $w = `RestoreObjectRequest`,
  eT = `RestoreObject`,
  R = `RequestPayer`,
  tT = `RestrictPublicBuckets`,
  nT = `RequestPaymentConfiguration`,
  rT = `ReplicationPrefixList`,
  iT = `RequestProgress`,
  aT = `RoutingRules`,
  oT = `ReplicationRuleAndOperator`,
  sT = `ReplicationRuleFilter`,
  cT = `ReplicationRuleNotOperator`,
  lT = `ReplicationRuleOrOperator`,
  uT = `ReplicationRule`,
  dT = `ReplicationRules`,
  fT = `RequestRoute`,
  pT = `RestoreRequest`,
  mT = `RoutingRule`,
  hT = `ReplicationStatus`,
  gT = `RestoreStatus`,
  _T = `RenameSource`,
  vT = `ReplicationTime`,
  yT = `ReplicationTimeValue`,
  bT = `RequestToken`,
  xT = `RetainUntilDate`,
  ST = `Range`,
  CT = `Restore`,
  wT = `Records`,
  TT = `Redirect`,
  ET = `Retention`,
  DT = `Rules`,
  OT = `Rule`,
  kT = `Status`,
  AT = `StartAfter`,
  jT = `SecretAccessKey`,
  MT = `SseAlgorithm`,
  NT = `StreamingBlob`,
  PT = `S3BucketDestination`,
  FT = `StorageClass`,
  IT = `StorageClassAnalysis`,
  LT = `StorageClassAnalysisDataExport`,
  RT = `SessionCredentialValue`,
  zT = `SessionCredentials`,
  BT = `StatusCode`,
  VT = `SkipDestinationValidation`,
  HT = `StatsEvent`,
  UT = `SourceIfMatch`,
  WT = `SourceIfModifiedSince`,
  GT = `SourceIfNoneMatch`,
  KT = `SourceIfUnmodifiedSince`,
  qT = `SSE-KMS`,
  JT = `SseKmsEncryptedObjects`,
  YT = `S3KeyFilter`,
  XT = `S3Key`,
  ZT = `S3Location`,
  QT = `SessionMode`,
  $T = `SelectObjectContent`,
  eE = `SelectObjectContentEventStream`,
  tE = `SelectObjectContentOutput`,
  nE = `SelectObjectContentRequest`,
  rE = `SelectParameters`,
  iE = `SimplePrefix`,
  aE = `ScanRange`,
  oE = `SSE-S3`,
  sE = `SourceSelectionCriteria`,
  cE = `ServerSideEncryption`,
  lE = `SSEAlgorithm`,
  uE = `ServerSideEncryptionByDefault`,
  dE = `ServerSideEncryptionConfiguration`,
  fE = `SSECustomerAlgorithm`,
  pE = `SSECustomerKey`,
  mE = `SSECustomerKeyMD5`,
  hE = `SSEKMS`,
  gE = `SSEKMSEncryption`,
  _E = `SSEKMSEncryptionContext`,
  vE = `SSEKMSKeyId`,
  yE = `ServerSideEncryptionRule`,
  bE = `ServerSideEncryptionRules`,
  xE = `SSES3`,
  SE = `SessionToken`,
  CE = `S3TablesDestination`,
  wE = `S3TablesDestinationResult`,
  TE = `S3`,
  EE = `Schedule`,
  DE = `Size`,
  OE = `Start`,
  kE = `Stats`,
  AE = `Suffix`,
  jE = `Tags`,
  ME = `TableArn`,
  NE = `TopicArn`,
  PE = `TargetBucket`,
  FE = `TableBucketArn`,
  IE = `TableBucketType`,
  LE = `TagCount`,
  RE = `TopicConfigurationList`,
  zE = `TopicConfigurations`,
  BE = `TopicConfiguration`,
  VE = `TaggingDirective`,
  HE = `TransitionDefaultMinimumObjectSize`,
  UE = `TargetGrants`,
  WE = `TargetGrant`,
  GE = `TieringList`,
  KE = `TransitionList`,
  qE = `TooManyParts`,
  JE = `TableName`,
  YE = `TableNamespace`,
  XE = `TargetObjectKeyFormat`,
  ZE = `TargetPrefix`,
  QE = `TotalPartsCount`,
  $E = `TableStatus`,
  eD = `TagSet`,
  tD = `Tag`,
  nD = `Tagging`,
  rD = `Tier`,
  iD = `Tierings`,
  aD = `Tiering`,
  oD = `Time`,
  sD = `Token`,
  cD = `Topic`,
  lD = `Transitions`,
  uD = `Transition`,
  dD = `Type`,
  fD = `Uploads`,
  pD = `UpdateBucketMetadataAnnotationTableConfiguration`,
  mD = `UpdateBucketMetadataAnnotationTableConfigurationRequest`,
  hD = `UpdateBucketMetadataInventoryTableConfiguration`,
  gD = `UpdateBucketMetadataInventoryTableConfigurationRequest`,
  _D = `UpdateBucketMetadataJournalTableConfiguration`,
  vD = `UpdateBucketMetadataJournalTableConfigurationRequest`,
  yD = `UploadId`,
  bD = `UploadIdMarker`,
  xD = `UserMetadata`,
  SD = `UnsupportedMediaType`,
  CD = `UpdateObjectEncryption`,
  wD = `UpdateObjectEncryptionRequest`,
  TD = `UpdateObjectEncryptionResponse`,
  ED = `UploadPart`,
  DD = `UploadPartCopy`,
  OD = `UploadPartCopyOutput`,
  kD = `UploadPartCopyRequest`,
  AD = `UploadPartOutput`,
  jD = `UploadPartRequest`,
  MD = `URI`,
  ND = `UseSourceMultiRegionKey`,
  PD = `Upload`,
  FD = `Value`,
  ID = `VersioningConfiguration`,
  z = `VersionId`,
  LD = `VersionIdMarker`,
  RD = `Versions`,
  zD = `Version`,
  BD = `WebsiteConfiguration`,
  VD = `WriteGetObjectResponse`,
  HD = `WriteGetObjectResponseRequest`,
  UD = `WriteOffsetBytes`,
  WD = `WebsiteRedirectLocation`,
  GD = `Years`,
  KD = `annotationName`,
  qD = `annotation-prefix`,
  JD = `accept-ranges`,
  YD = `bucket-region`,
  XD = `client`,
  ZD = `continuation-token`,
  QD = `delimiter`,
  $D = `error`,
  eO = `eventPayload`,
  tO = `endpoint`,
  nO = `encoding-type`,
  rO = `fetch-owner`,
  B = `http`,
  V = `httpChecksum`,
  iO = `httpError`,
  H = `httpHeader`,
  aO = `hostLabel`,
  U = `httpPayload`,
  oO = `httpPrefixHeaders`,
  W = `httpQuery`,
  sO = `http://www.w3.org/2001/XMLSchema-instance`,
  cO = `id`,
  lO = `idempotencyToken`,
  uO = `key-marker`,
  dO = `marker`,
  fO = `max-annotation-results`,
  pO = `max-buckets`,
  mO = `max-directory-buckets`,
  hO = `max-keys`,
  gO = `max-parts`,
  _O = `max-uploads`,
  vO = `prefix`,
  yO = `partNumber`,
  bO = `part-number-marker`,
  xO = `response-cache-control`,
  SO = `response-content-disposition`,
  CO = `response-content-encoding`,
  wO = `response-content-language`,
  TO = `response-content-type`,
  EO = `response-expires`,
  DO = `smithy.ts.sdk.synthetic.com.amazonaws.s3`,
  OO = `start-after`,
  kO = `streaming`,
  AO = `uploadId`,
  jO = `upload-id-marker`,
  MO = `versionId`,
  NO = `version-id-marker`,
  PO = `xsi`,
  FO = `xmlAttribute`,
  G = `xmlFlattened`,
  K = `xmlName`,
  IO = `xmlNamespace`,
  LO = `x-amz-acl`,
  RO = `x-amz-abort-date`,
  zO = `x-amz-access-point-alias`,
  BO = `x-amz-abort-rule-id`,
  VO = `x-amz-archive-status`,
  HO = `x-amz-bucket-arn`,
  UO = `x-amz-bypass-governance-retention`,
  WO = `x-amz-bucket-location-name`,
  GO = `x-amz-bucket-location-type`,
  KO = `x-amz-bucket-namespace`,
  qO = `x-amz-bucket-object-lock-enabled`,
  JO = `x-amz-bucket-object-lock-token`,
  YO = `x-amz-bucket-region`,
  XO = `x-amz-checksum-algorithm`,
  ZO = `x-amz-checksum-crc32`,
  QO = `x-amz-checksum-crc32c`,
  $O = `x-amz-checksum-crc64nvme`,
  ek = `x-amz-checksum-md5`,
  tk = `x-amz-checksum-mode`,
  nk = `x-amz-confirm-remove-self-bucket-access`,
  rk = `x-amz-checksum-sha1`,
  ik = `x-amz-checksum-sha256`,
  ak = `x-amz-checksum-sha512`,
  ok = `x-amz-copy-source`,
  sk = `x-amz-copy-source-if-match`,
  ck = `x-amz-copy-source-if-modified-since`,
  lk = `x-amz-copy-source-if-none-match`,
  uk = `x-amz-copy-source-if-unmodified-since`,
  dk = `x-amz-create-session-mode`,
  fk = `x-amz-copy-source-range`,
  pk = `x-amz-copy-source-server-side-encryption-customer-algorithm`,
  mk = `x-amz-copy-source-server-side-encryption-customer-key`,
  hk = `x-amz-copy-source-server-side-encryption-customer-key-MD5`,
  gk = `x-amz-copy-source-version-id`,
  _k = `x-amz-checksum-type`,
  vk = `x-amz-client-token`,
  yk = `x-amz-checksum-xxhash64`,
  bk = `x-amz-checksum-xxhash3`,
  xk = `x-amz-checksum-xxhash128`,
  Sk = `x-amz-delete-marker`,
  Ck = `x-amz-expiration`,
  q = `x-amz-expected-bucket-owner`,
  wk = `x-amz-fwd-error-code`,
  Tk = `x-amz-fwd-error-message`,
  Ek = `x-amz-fwd-header-Cache-Control`,
  Dk = `x-amz-fwd-header-Content-Disposition`,
  Ok = `x-amz-fwd-header-Content-Encoding`,
  kk = `x-amz-fwd-header-Content-Language`,
  Ak = `x-amz-fwd-header-Content-Range`,
  jk = `x-amz-fwd-header-Content-Type`,
  Mk = `x-amz-fwd-header-ETag`,
  Nk = `x-amz-fwd-header-Expires`,
  Pk = `x-amz-fwd-header-Last-Modified`,
  Fk = `x-amz-fwd-header-accept-ranges`,
  Ik = `x-amz-fwd-header-x-amz-checksum-crc32`,
  Lk = `x-amz-fwd-header-x-amz-checksum-crc32c`,
  Rk = `x-amz-fwd-header-x-amz-checksum-crc64nvme`,
  zk = `x-amz-fwd-header-x-amz-checksum-md5`,
  Bk = `x-amz-fwd-header-x-amz-checksum-sha1`,
  Vk = `x-amz-fwd-header-x-amz-checksum-sha256`,
  Hk = `x-amz-fwd-header-x-amz-checksum-sha512`,
  Uk = `x-amz-fwd-header-x-amz-checksum-xxhash64`,
  Wk = `x-amz-fwd-header-x-amz-checksum-xxhash3`,
  Gk = `x-amz-fwd-header-x-amz-checksum-xxhash128`,
  Kk = `x-amz-fwd-header-x-amz-delete-marker`,
  qk = `x-amz-fwd-header-x-amz-expiration`,
  Jk = `x-amz-fwd-header-x-amz-missing-meta`,
  Yk = `x-amz-fwd-header-x-amz-mp-parts-count`,
  Xk = `x-amz-fwd-header-x-amz-object-lock-legal-hold`,
  Zk = `x-amz-fwd-header-x-amz-object-lock-mode`,
  Qk = `x-amz-fwd-header-x-amz-object-lock-retain-until-date`,
  $k = `x-amz-fwd-header-x-amz-restore`,
  eA = `x-amz-fwd-header-x-amz-request-charged`,
  tA = `x-amz-fwd-header-x-amz-replication-status`,
  nA = `x-amz-fwd-header-x-amz-storage-class`,
  rA = `x-amz-fwd-header-x-amz-server-side-encryption`,
  iA = `x-amz-fwd-header-x-amz-server-side-encryption-aws-kms-key-id`,
  aA = `x-amz-fwd-header-x-amz-server-side-encryption-bucket-key-enabled`,
  oA = `x-amz-fwd-header-x-amz-server-side-encryption-customer-algorithm`,
  sA = `x-amz-fwd-header-x-amz-server-side-encryption-customer-key-MD5`,
  cA = `x-amz-fwd-header-x-amz-tagging-count`,
  lA = `x-amz-fwd-header-x-amz-version-id`,
  uA = `x-amz-fwd-status`,
  dA = `x-amz-grant-full-control`,
  fA = `x-amz-grant-read`,
  pA = `x-amz-grant-read-acp`,
  mA = `x-amz-grant-write`,
  hA = `x-amz-grant-write-acp`,
  gA = `x-amz-if-match-initiated-time`,
  _A = `x-amz-if-match-last-modified-time`,
  vA = `x-amz-if-match-size`,
  yA = `x-amz-meta-`,
  bA = `x-amz-mfa`,
  xA = `x-amz-metadata-directive`,
  SA = `x-amz-missing-meta`,
  CA = `x-amz-mp-object-size`,
  wA = `x-amz-max-parts`,
  TA = `x-amz-mp-parts-count`,
  EA = `x-amz-object-attributes`,
  DA = `x-amz-object-annotation-directive`,
  OA = `x-amz-object-if-match`,
  kA = `x-amz-object-lock-event-hold`,
  AA = `x-amz-object-lock-event-hold-duration-days`,
  jA = `x-amz-object-lock-event-hold-duration-years`,
  MA = `x-amz-object-lock-legal-hold`,
  NA = `x-amz-object-lock-mode`,
  PA = `x-amz-object-lock-retain-until-date`,
  FA = `x-amz-object-ownership`,
  IA = `x-amz-optional-object-attributes`,
  LA = `x-amz-object-size`,
  RA = `x-amz-object-version-id`,
  zA = `x-amz-part-number-marker`,
  BA = `x-amz-restore`,
  J = `x-amz-request-charged`,
  VA = `x-amz-restore-output-path`,
  Y = `x-amz-request-payer`,
  HA = `x-amz-request-route`,
  UA = `x-amz-replication-status`,
  WA = `x-amz-rename-source`,
  GA = `x-amz-rename-source-if-match`,
  KA = `x-amz-rename-source-if-modified-since`,
  qA = `x-amz-rename-source-if-none-match`,
  JA = `x-amz-rename-source-if-unmodified-since`,
  YA = `x-amz-request-token`,
  XA = `x-amz-storage-class`,
  X = `x-amz-sdk-checksum-algorithm`,
  ZA = `x-amz-skip-destination-validation`,
  QA = `x-amz-source-expected-bucket-owner`,
  $A = `x-amz-server-side-encryption`,
  ej = `x-amz-server-side-encryption-aws-kms-key-id`,
  tj = `x-amz-server-side-encryption-bucket-key-enabled`,
  nj = `x-amz-server-side-encryption-context`,
  rj = `x-amz-server-side-encryption-customer-algorithm`,
  ij = `x-amz-server-side-encryption-customer-key`,
  aj = `x-amz-server-side-encryption-customer-key-MD5`,
  oj = `x-amz-tagging`,
  sj = `x-amz-tagging-count`,
  cj = `x-amz-tagging-directive`,
  lj = `x-amz-transition-default-minimum-object-size`,
  uj = `x-amz-version-id`,
  dj = `x-amz-write-offset-bytes`,
  fj = `x-amz-website-redirect-location`,
  pj = `xsi:type`,
  Z = `com.amazonaws.s3`,
  mj = new Yn(DO),
  hj = [-3, DO, `S3ServiceException`, 0, [], []];
mj.registerError(hj, O);
var Q = new Yn(Z),
  gj = [-3, Z, zd, { [$D]: XD, [iO]: 403 }, [], []];
Q.registerError(gj, ld);
var _j = [-3, Z, Zd, { [$D]: XD, [iO]: 400 }, [], []];
Q.registerError(_j, Cd);
var vj = [-3, Z, af, { [$D]: XD, [iO]: 400 }, [], []];
Q.registerError(vj, wd);
var yj = [-3, Z, Ef, { [$D]: XD, [iO]: 409 }, [], []];
Q.registerError(yj, dd);
var bj = [-3, Z, Of, { [$D]: XD, [iO]: 409 }, [], []];
Q.registerError(bj, fd);
var xj = [-3, Z, lg, { [$D]: XD, [iO]: 400 }, [], []];
Q.registerError(xj, yd);
var Sj = [-3, Z, _y, { [$D]: XD, [iO]: 400 }, [], []];
Q.registerError(Sj, Dd);
var Cj = [-3, Z, Kv, { [$D]: XD, [iO]: 400 }, [], []];
Q.registerError(Cj, Td);
var wj = [-3, Z, py, { [$D]: XD, [iO]: 403 }, [FT, yf], [0, 0]];
Q.registerError(wj, hd);
var Tj = [-3, Z, hy, { [$D]: XD, [iO]: 400 }, [], []];
Q.registerError(Tj, vd);
var Ej = [-3, Z, yy, { [$D]: XD, [iO]: 400 }, [], []];
Q.registerError(Ej, bd);
var Dj = [-3, Z, Py, { [$D]: XD, [iO]: 400 }, [], []];
Q.registerError(Dj, xd);
var Oj = [-3, Z, Yx, { [$D]: XD, [iO]: 404 }, [], []];
Q.registerError(Oj, gd);
var kj = [-3, Z, Xx, { [$D]: XD, [iO]: 404 }, [], []];
Q.registerError(kj, pd);
var Aj = [-3, Z, Zx, { [$D]: XD, [iO]: 404 }, [], []];
Q.registerError(Aj, md);
var jj = [-3, Z, Qx, { [$D]: XD, [iO]: 404 }, [], []];
Q.registerError(jj, cd);
var Mj = [-3, Z, Wx, { [$D]: XD }, [], []];
Q.registerError(Mj, _d);
var Nj = [-3, Z, cS, { [$D]: XD, [iO]: 403 }, [], []];
Q.registerError(Nj, Od);
var Pj = [-3, Z, jS, { [$D]: XD, [iO]: 403 }, [], []];
Q.registerError(Pj, ud);
var Fj = [-3, Z, qE, { [$D]: XD, [iO]: 400 }, [], []];
Q.registerError(Fj, Sd);
var Ij = [-3, Z, SD, { [$D]: XD, [iO]: 415 }, [], []];
Q.registerError(Ij, Ed);
var Lj = [mj, Q],
  Rj = [0, Z, am, 8, 0],
  zj = [0, Z, Ux, 8, 0],
  Bj = [0, Z, RT, 8, 0],
  Vj = [0, Z, pE, 8, 0],
  Hj = [0, Z, _E, 8, 0],
  Uj = [0, Z, vE, 8, 0],
  Wj = [0, Z, NT, { [kO]: 1 }, 42],
  Gj = [3, Z, hf, 0, [kT], [0]],
  Kj = [3, Z, Jd, 0, [km], [1]],
  qj = [
    3,
    Z,
    ef,
    0,
    [L, z],
    [
      [0, { [H]: J }],
      [0, { [H]: uj }]
    ]
  ],
  Jj = [
    3,
    Z,
    tf,
    0,
    [k, F, yD, R, N, ry],
    [
      [0, 1],
      [0, 1],
      [0, { [W]: AO }],
      [0, { [H]: Y }],
      [0, { [H]: q }],
      [6, { [H]: gA }]
    ],
    3
  ],
  Yj = [3, Z, jd, 0, [kT], [0]],
  Xj = [3, Z, Fd, 0, [Ng, oS], [[() => wR, { [K]: Md }], () => dI]],
  Zj = [3, Z, Id, 0, [oS], [0], 1],
  Qj = [3, Z, Ad, 0, [I, jE], [0, [() => WR, { [G]: 1, [K]: tD }]]],
  $j = [3, Z, Ld, 0, [Gv, IT, Cg], [0, () => GL, [() => XR, 0]], 2],
  eM = [3, Z, Ud, 0, [PT], [() => tM], 1],
  tM = [3, Z, gf, 0, [jg, k, Df, I], [0, 0, 0, 0], 2],
  nM = [
    3,
    Z,
    Hd,
    0,
    [rf, Mb, DE, P, A, hT],
    [0, 4, 1, 0, [64, { [G]: 1 }], 0],
    3
  ],
  rM = [3, Z, bf, 0, [Kp, Jh, jw], [0, () => KF, 0], 1],
  iM = [3, Z, xf, 0, [Kp, $E, Gh, JE, ME, jw], [0, 0, () => _N, 0, 0, 0], 1],
  aM = [3, Z, Sf, 0, [Kp, Jh, jw], [0, () => KF, 0], 1],
  oM = [3, Z, kf, 0, [ug], [[() => xR, { [G]: 1 }]]],
  sM = [3, Z, k, 0, [Rx, cp, Hf, Tf], [0, 4, 0, 0]],
  cM = [3, Z, jf, 0, [Ph, dD], [0, 0]],
  lM = [3, Z, Nf, 0, [DT], [[() => kR, { [G]: 1, [K]: OT }]], 1],
  uM = [3, Z, Ff, 0, [Cb], [[() => BF, 0]]],
  dM = [
    3,
    Z,
    qf,
    0,
    [ip, ap, op, qp, Jp, Yp, bp, ym, bm, xm, pm],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  fM = [3, Z, Lp, 0, [I], [0]],
  pM = [3, Z, xp, 0, [dw], [[() => _R, { [G]: 1, [K]: fw }]]],
  mM = [
    3,
    Z,
    Vp,
    0,
    [P, ip, ap, op, qp, Jp, Yp, bp, ym, bm, xm, RC],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1]
  ],
  hM = [
    3,
    Z,
    Sp,
    { [K]: wp },
    [
      Qy,
      k,
      F,
      bg,
      P,
      ip,
      ap,
      op,
      qp,
      Jp,
      Yp,
      bp,
      ym,
      bm,
      xm,
      pm,
      cE,
      z,
      vE,
      Mf,
      L
    ],
    [
      0,
      0,
      0,
      [0, { [H]: Ck }],
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      [0, { [H]: $A }],
      [0, { [H]: uj }],
      [() => Uj, { [H]: ej }],
      [2, { [H]: tj }],
      [0, { [H]: J }]
    ]
  ],
  gM = [
    3,
    Z,
    Tp,
    0,
    [
      k,
      F,
      yD,
      Ax,
      ip,
      ap,
      op,
      qp,
      Jp,
      Yp,
      bp,
      ym,
      bm,
      xm,
      pm,
      Tx,
      R,
      N,
      ny,
      uy,
      fE,
      pE,
      mE
    ],
    [
      [0, 1],
      [0, 1],
      [0, { [W]: AO }],
      [() => pM, { [U]: 1, [K]: Dp }],
      [0, { [H]: ZO }],
      [0, { [H]: QO }],
      [0, { [H]: $O }],
      [0, { [H]: rk }],
      [0, { [H]: ik }],
      [0, { [H]: ak }],
      [0, { [H]: ek }],
      [0, { [H]: yk }],
      [0, { [H]: bk }],
      [0, { [H]: xk }],
      [0, { [H]: _k }],
      [1, { [H]: CA }],
      [0, { [H]: Y }],
      [0, { [H]: q }],
      [0, { [H]: ly }],
      [0, { [H]: dy }],
      [0, { [H]: rj }],
      [() => Vj, { [H]: ij }],
      [0, { [H]: aj }]
    ],
    3
  ],
  _M = [3, Z, Sm, 0, [zv, Zy], [0, 0]],
  vM = [3, Z, dp, 0, [], []],
  yM = [
    3,
    Z,
    jp,
    0,
    [Mp, bg, cm, z, cE, fE, mE, vE, _E, Mf, L],
    [
      [() => xM, 16],
      [0, { [H]: Ck }],
      [0, { [H]: gk }],
      [0, { [H]: uj }],
      [0, { [H]: $A }],
      [0, { [H]: rj }],
      [0, { [H]: aj }],
      [() => Uj, { [H]: ej }],
      [() => Hj, { [H]: nj }],
      [2, { [H]: tj }],
      [0, { [H]: J }]
    ]
  ],
  bM = [
    3,
    Z,
    Ip,
    0,
    [
      k,
      dm,
      F,
      Nd,
      rp,
      A,
      up,
      pp,
      gp,
      gm,
      Xp,
      Zp,
      Qp,
      $p,
      xg,
      X_,
      Av,
      jv,
      Nv,
      ny,
      uy,
      sx,
      gx,
      VE,
      Vd,
      cE,
      FT,
      WD,
      fE,
      pE,
      mE,
      vE,
      _E,
      Mf,
      im,
      am,
      om,
      R,
      nD,
      ES,
      OS,
      TS,
      xS,
      SS,
      CS,
      N,
      sg
    ],
    [
      [0, 1],
      [0, { [H]: ok }],
      [0, 1],
      [0, { [H]: LO }],
      [0, { [H]: sp }],
      [0, { [H]: XO }],
      [0, { [H]: lp }],
      [0, { [H]: fp }],
      [0, { [H]: _p }],
      [0, { [H]: mm }],
      [0, { [H]: sk }],
      [4, { [H]: ck }],
      [0, { [H]: lk }],
      [4, { [H]: uk }],
      [4, { [H]: xg }],
      [0, { [H]: dA }],
      [0, { [H]: fA }],
      [0, { [H]: pA }],
      [0, { [H]: hA }],
      [0, { [H]: ly }],
      [0, { [H]: dy }],
      [128, { [oO]: yA }],
      [0, { [H]: xA }],
      [0, { [H]: cj }],
      [0, { [H]: DA }],
      [0, { [H]: $A }],
      [0, { [H]: XA }],
      [0, { [H]: fj }],
      [0, { [H]: rj }],
      [() => Vj, { [H]: ij }],
      [0, { [H]: aj }],
      [() => Uj, { [H]: ej }],
      [() => Hj, { [H]: nj }],
      [2, { [H]: tj }],
      [0, { [H]: pk }],
      [() => Rj, { [H]: mk }],
      [0, { [H]: hk }],
      [0, { [H]: Y }],
      [0, { [H]: oj }],
      [0, { [H]: NA }],
      [5, { [H]: PA }],
      [0, { [H]: MA }],
      [0, { [H]: kA }],
      [1, { [H]: AA }],
      [1, { [H]: jA }],
      [0, { [H]: q }],
      [0, { [H]: QA }]
    ],
    3
  ],
  xM = [
    3,
    Z,
    Mp,
    0,
    [P, Mb, pm, ip, ap, op, qp, Jp, Yp, bp, ym, bm, xm],
    [0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  SM = [
    3,
    Z,
    Bp,
    0,
    [P, Mb, ip, ap, op, qp, Jp, Yp, bp, ym, bm, xm],
    [0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  CM = [3, Z, Np, 0, [Pp], [[() => vR, { [G]: 1, [K]: Fp }]], 1],
  wM = [
    3,
    Z,
    Fp,
    0,
    [Qd, of, Yv, Gd, $h, ux],
    [
      [64, { [G]: 1, [K]: nf }],
      [64, { [G]: 1, [K]: sf }],
      0,
      [64, { [G]: 1, [K]: Kd }],
      [64, { [G]: 1, [K]: ng }],
      1
    ],
    2
  ],
  TM = [3, Z, Xf, 0, [vb, Qy, k, jE], [0, () => zF, () => cM, [() => WR, 0]]],
  EM = [
    3,
    Z,
    Qf,
    0,
    [k, fx, M, A, N],
    [
      [0, 1],
      [() => VF, { [U]: 1, [K]: fx }],
      [0, { [H]: j }],
      [0, { [H]: X }],
      [0, { [H]: q }]
    ],
    2
  ],
  DM = [
    3,
    Z,
    ep,
    0,
    [k, Dx, M, A, N],
    [
      [0, 1],
      [() => WF, { [U]: 1, [K]: Dx }],
      [0, { [H]: j }],
      [0, { [H]: X }],
      [0, { [H]: q }]
    ],
    2
  ],
  OM = [
    3,
    Z,
    tp,
    0,
    [Qy, Tf],
    [
      [0, { [H]: Qy }],
      [0, { [H]: HO }]
    ]
  ],
  kM = [
    3,
    Z,
    np,
    0,
    [k, Nd, Xf, X_, Av, jv, Mv, Nv, bS, MS, Lf],
    [
      [0, 1],
      [0, { [H]: LO }],
      [() => TM, { [U]: 1, [K]: Xf }],
      [0, { [H]: dA }],
      [0, { [H]: fA }],
      [0, { [H]: pA }],
      [0, { [H]: mA }],
      [0, { [H]: hA }],
      [2, { [H]: qO }],
      [0, { [H]: FA }],
      [0, { [H]: KO }]
    ],
    1
  ],
  AM = [
    3,
    Z,
    Cp,
    { [K]: cy },
    [Bd, mf, k, F, yD, cE, fE, mE, vE, _E, Mf, L, A, pm, z],
    [
      [4, { [H]: RO }],
      [0, { [H]: BO }],
      [0, { [K]: k }],
      0,
      0,
      [0, { [H]: $A }],
      [0, { [H]: rj }],
      [0, { [H]: aj }],
      [() => Uj, { [H]: ej }],
      [() => Hj, { [H]: nj }],
      [2, { [H]: tj }],
      [0, { [H]: J }],
      [0, { [H]: XO }],
      [0, { [H]: _k }],
      [0, { [H]: uj }]
    ]
  ],
  jM = [
    3,
    Z,
    Ep,
    0,
    [
      k,
      F,
      Nd,
      rp,
      up,
      pp,
      gp,
      gm,
      xg,
      X_,
      Av,
      jv,
      Nv,
      sx,
      cE,
      FT,
      WD,
      fE,
      pE,
      mE,
      vE,
      _E,
      Mf,
      R,
      nD,
      ES,
      OS,
      TS,
      xS,
      SS,
      CS,
      N,
      A,
      pm
    ],
    [
      [0, 1],
      [0, 1],
      [0, { [H]: LO }],
      [0, { [H]: sp }],
      [0, { [H]: lp }],
      [0, { [H]: fp }],
      [0, { [H]: _p }],
      [0, { [H]: mm }],
      [4, { [H]: xg }],
      [0, { [H]: dA }],
      [0, { [H]: fA }],
      [0, { [H]: pA }],
      [0, { [H]: hA }],
      [128, { [oO]: yA }],
      [0, { [H]: $A }],
      [0, { [H]: XA }],
      [0, { [H]: fj }],
      [0, { [H]: rj }],
      [() => Vj, { [H]: ij }],
      [0, { [H]: aj }],
      [() => Uj, { [H]: ej }],
      [() => Hj, { [H]: nj }],
      [2, { [H]: tj }],
      [0, { [H]: Y }],
      [0, { [H]: oj }],
      [0, { [H]: NA }],
      [5, { [H]: PA }],
      [0, { [H]: MA }],
      [0, { [H]: kA }],
      [1, { [H]: AA }],
      [1, { [H]: jA }],
      [0, { [H]: q }],
      [0, { [H]: XO }],
      [0, { [H]: _k }]
    ],
    2
  ],
  MM = [
    3,
    Z,
    em,
    { [K]: tm },
    [Dm, cE, vE, _E, Mf],
    [
      [() => IL, { [K]: Dm }],
      [0, { [H]: $A }],
      [() => Uj, { [H]: ej }],
      [() => Hj, { [H]: nj }],
      [2, { [H]: tj }]
    ],
    1
  ],
  NM = [
    3,
    Z,
    rm,
    0,
    [k, QT, cE, vE, _E, Mf],
    [
      [0, 1],
      [0, { [H]: dk }],
      [0, { [H]: $A }],
      [() => Uj, { [H]: ej }],
      [() => Hj, { [H]: nj }],
      [2, { [H]: tj }]
    ],
    1
  ],
  PM = [3, Z, lm, 0, [Tg, wm, Ow, zw, wg, ww, ff], [0, 0, 0, 0, 0, 0, 2]],
  FM = [3, Z, um, 0, [kw, Ow, zw, wg, ww], [0, 0, 0, 0, 0]],
  IM = [3, Z, Fh, 0, [Lx, Om, GD, sh], [0, 1, 1, () => bN]],
  LM = [3, Z, zh, 0, [WS, Sw], [[() => NR, { [G]: 1, [K]: GS }], 2], 1],
  RM = [
    3,
    Z,
    Mm,
    0,
    [k, Gv, N],
    [
      [0, 1],
      [0, { [W]: cO }],
      [0, { [H]: q }]
    ],
    2
  ],
  zM = [
    3,
    Z,
    Pm,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  BM = [
    3,
    Z,
    Im,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  VM = [
    3,
    Z,
    Bm,
    0,
    [k, Gv, N],
    [
      [0, 1],
      [0, { [W]: cO }],
      [0, { [H]: q }]
    ],
    2
  ],
  HM = [
    3,
    Z,
    Rm,
    0,
    [k, Gv, N],
    [
      [0, 1],
      [0, { [W]: cO }],
      [0, { [H]: q }]
    ],
    2
  ],
  UM = [
    3,
    Z,
    Hm,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  WM = [
    3,
    Z,
    Wm,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  GM = [
    3,
    Z,
    Jm,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  KM = [
    3,
    Z,
    Gm,
    0,
    [k, Gv, N],
    [
      [0, 1],
      [0, { [W]: cO }],
      [0, { [H]: q }]
    ],
    2
  ],
  qM = [
    3,
    Z,
    Xm,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  JM = [
    3,
    Z,
    Qm,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  YM = [
    3,
    Z,
    eh,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  XM = [
    3,
    Z,
    $m,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  ZM = [
    3,
    Z,
    rh,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  QM = [
    3,
    Z,
    ah,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  $M = [3, Z, vh, 0, [F, z, fh, hh], [0, 0, 2, 0]],
  eN = [3, Z, ph, 0, [oS, F, z, ty, Mb], [() => dI, 0, 0, 2, 4]],
  tN = [3, Z, mh, 0, [kT], [0]],
  nN = [
    3,
    Z,
    bh,
    0,
    [HS, L],
    [
      [0, { [H]: RA }],
      [0, { [H]: J }]
    ]
  ],
  rN = [
    3,
    Z,
    xh,
    0,
    [k, F, rf, z, R, N, gS],
    [
      [0, 1],
      [0, 1],
      [0, { [W]: KD }],
      [0, { [W]: MO }],
      [0, { [H]: Y }],
      [0, { [H]: q }],
      [0, { [H]: OA }]
    ],
    3
  ],
  iN = [
    3,
    Z,
    Sh,
    0,
    [fh, z, L],
    [
      [2, { [H]: Sk }],
      [0, { [H]: uj }],
      [0, { [H]: J }]
    ]
  ],
  aN = [
    3,
    Z,
    wh,
    0,
    [k, F, xx, z, R, Af, N, ny, iy, ay],
    [
      [0, 1],
      [0, 1],
      [0, { [H]: bA }],
      [0, { [W]: MO }],
      [0, { [H]: Y }],
      [2, { [H]: UO }],
      [0, { [H]: q }],
      [0, { [H]: ly }],
      [6, { [H]: _A }],
      [1, { [H]: vA }]
    ],
    2
  ],
  oN = [
    3,
    Z,
    Ch,
    { [K]: Ih },
    [Bh, L, _g],
    [
      [() => yR, { [G]: 1 }],
      [0, { [H]: J }],
      [() => SR, { [G]: 1, [K]: Gh }]
    ]
  ],
  sN = [
    3,
    Z,
    Th,
    0,
    [k, zh, xx, R, Af, N, A],
    [
      [0, 1],
      [() => LM, { [U]: 1, [K]: zh }],
      [0, { [H]: bA }],
      [0, { [H]: Y }],
      [2, { [H]: UO }],
      [0, { [H]: q }],
      [0, { [H]: X }]
    ],
    2
  ],
  cN = [3, Z, Dh, 0, [z], [[0, { [H]: uj }]]],
  lN = [
    3,
    Z,
    Oh,
    0,
    [k, F, z, N],
    [
      [0, 1],
      [0, 1],
      [0, { [W]: MO }],
      [0, { [H]: q }]
    ],
    2
  ],
  uN = [
    3,
    Z,
    Nh,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  dN = [
    3,
    Z,
    Hh,
    0,
    [k, kd, FT, Id, Jh, vT, Px],
    [0, 0, 0, () => Zj, () => mN, () => gL, () => qF],
    1
  ],
  fN = [3, Z, Lh, 0, [IE, FE, YE], [0, 0, 0]],
  pN = [3, Z, mg, 0, [ug, Yy, qy], [0, [() => Uj, 0], 0], 1],
  mN = [3, Z, Jh, 0, [Ww, ND], [0, () => lR]],
  hN = [3, Z, Qh, 0, [], []],
  gN = [3, Z, Gh, 0, [F, z, Cm, Fx], [0, 0, 0, 0]],
  _N = [3, Z, Xh, 0, [Yh, rg], [0, 0]],
  vN = [3, Z, Zh, 0, [F], [0], 1],
  yN = [3, Z, qh, 0, [], []],
  bN = [3, Z, eg, 0, [Om, GD], [1, 1]],
  xN = [3, Z, ag, 0, [kT], [0], 1],
  SN = [3, Z, Dg, 0, [Rx, FD], [0, 0]],
  CN = [3, Z, Vg, 0, [hf], [[() => Gj, 16]]],
  wN = [
    3,
    Z,
    Ug,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  TN = [3, Z, Ig, { [K]: jd }, [kT, L], [0, [0, { [H]: J }]]],
  EN = [
    3,
    Z,
    Rg,
    0,
    [k, N, R],
    [
      [0, 1],
      [0, { [H]: q }],
      [0, { [H]: Y }]
    ],
    1
  ],
  DN = [3, Z, Hg, { [K]: Fd }, [oS, Ng], [() => dI, [() => wR, { [K]: Md }]]],
  ON = [
    3,
    Z,
    Wg,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  kN = [3, Z, Lg, 0, [Ld], [[() => $j, 16]]],
  AN = [
    3,
    Z,
    zg,
    0,
    [k, Gv, N],
    [
      [0, 1],
      [0, { [W]: cO }],
      [0, { [H]: q }]
    ],
    2
  ],
  jN = [3, Z, qg, { [K]: Np }, [Pp], [[() => vR, { [G]: 1, [K]: Fp }]]],
  MN = [
    3,
    Z,
    Jg,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  NN = [3, Z, Xg, 0, [dE], [[() => PL, 16]]],
  PN = [
    3,
    Z,
    Zg,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  FN = [3, Z, n_, 0, [Ey], [[() => JP, 16]]],
  IN = [
    3,
    Z,
    r_,
    0,
    [k, Gv, N],
    [
      [0, 1],
      [0, { [W]: cO }],
      [0, { [H]: q }]
    ],
    2
  ],
  LN = [3, Z, $g, 0, [qv], [[() => XP, 16]]],
  RN = [
    3,
    Z,
    e_,
    0,
    [k, Gv, N],
    [
      [0, 1],
      [0, { [W]: cO }],
      [0, { [H]: q }]
    ],
    2
  ],
  zN = [
    3,
    Z,
    o_,
    { [K]: yb },
    [DT, HE],
    [
      [() => kR, { [G]: 1, [K]: OT }],
      [0, { [H]: lj }]
    ]
  ],
  BN = [
    3,
    Z,
    s_,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  VN = [3, Z, c_, { [K]: vb }, [vb], [0]],
  HN = [
    3,
    Z,
    u_,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  UN = [3, Z, l_, { [K]: Ff }, [Cb], [[() => BF, 0]]],
  WN = [
    3,
    Z,
    d_,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  GN = [3, Z, m_, 0, [g_], [[() => qN, 16]]],
  KN = [
    3,
    Z,
    __,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  qN = [3, Z, g_, 0, [mx], [() => HF], 1],
  JN = [3, Z, x_, 0, [S_], [[() => XN, 16]]],
  YN = [
    3,
    Z,
    C_,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  XN = [3, Z, S_, 0, [Ox, kT, Gh], [() => GF, 0, () => _N], 2],
  ZN = [3, Z, h_, 0, [hx], [[() => YF, 16]]],
  QN = [
    3,
    Z,
    v_,
    0,
    [k, Gv, N],
    [
      [0, 1],
      [0, { [W]: cO }],
      [0, { [H]: q }]
    ],
    2
  ],
  $N = [
    3,
    Z,
    T_,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  eP = [3, Z, D_, 0, [lS], [[() => fI, 16]]],
  tP = [
    3,
    Z,
    O_,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  nP = [3, Z, A_, 0, [_w], [[0, 16]]],
  rP = [
    3,
    Z,
    j_,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  iP = [3, Z, N_, 0, [uw], [[() => _I, 16]]],
  aP = [
    3,
    Z,
    P_,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  oP = [3, Z, I_, 0, [Rw], [[() => uL, 16]]],
  sP = [
    3,
    Z,
    B_,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  cP = [3, Z, R_, { [K]: nT }, [mw], [0]],
  lP = [
    3,
    Z,
    z_,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  uP = [3, Z, H_, { [K]: nD }, [eD], [[() => WR, 0]], 1],
  dP = [
    3,
    Z,
    U_,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  fP = [3, Z, G_, { [K]: ID }, [kT, Sx], [0, [0, { [K]: vx }]]],
  pP = [
    3,
    Z,
    K_,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  mP = [
    3,
    Z,
    J_,
    { [K]: BD },
    [Mw, Xv, Zh, aT],
    [() => oL, () => WP, () => vN, [() => HR, 0]]
  ],
  hP = [
    3,
    Z,
    Y_,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  gP = [
    3,
    Z,
    ev,
    { [K]: Fd },
    [oS, Ng, L],
    [() => dI, [() => wR, { [K]: Md }], [0, { [H]: J }]]
  ],
  _P = [
    3,
    Z,
    iv,
    0,
    [k, F, z, R, N],
    [
      [0, 1],
      [0, 1],
      [0, { [W]: MO }],
      [0, { [H]: Y }],
      [0, { [H]: q }]
    ],
    2
  ],
  vP = [
    3,
    Z,
    tv,
    0,
    [cf, HS, Mb, yp, P, ip, ap, op, qp, Jp, Yp, bp, ym, bm, xm, pm, cE, L, hT],
    [
      [() => Wj, 16],
      [0, { [H]: RA }],
      [4, { [H]: zb }],
      [1, { [H]: vp }],
      [0, { [H]: P }],
      [0, { [H]: ZO }],
      [0, { [H]: QO }],
      [0, { [H]: $O }],
      [0, { [H]: rk }],
      [0, { [H]: ik }],
      [0, { [H]: ak }],
      [0, { [H]: ek }],
      [0, { [H]: yk }],
      [0, { [H]: bk }],
      [0, { [H]: xk }],
      [0, { [H]: _k }],
      [0, { [H]: $A }],
      [0, { [H]: J }],
      [0, { [H]: UA }]
    ]
  ],
  yP = [
    3,
    Z,
    av,
    0,
    [k, F, rf, z, R, N, kp],
    [
      [0, 1],
      [0, 1],
      [0, { [W]: KD }],
      [0, { [W]: MO }],
      [0, { [H]: Y }],
      [0, { [H]: q }],
      [0, { [H]: tk }]
    ],
    3
  ],
  bP = [
    3,
    Z,
    nv,
    { [K]: ov },
    [fh, Mb, z, L, P, qf, PS, FT, IS],
    [
      [2, { [H]: Sk }],
      [4, { [H]: zb }],
      [0, { [H]: uj }],
      [0, { [H]: J }],
      0,
      () => dM,
      [() => xP, 0],
      0,
      1
    ]
  ],
  xP = [
    3,
    Z,
    rv,
    0,
    [QE, zC, Jx, Ex, wy, dw],
    [[1, { [K]: NC }], 0, 0, 1, 2, [() => RR, { [G]: 1, [K]: fw }]]
  ],
  SP = [
    3,
    Z,
    sv,
    0,
    [k, F, sS, z, Ex, zC, fE, pE, mE, R, N],
    [
      [0, 1],
      [0, 1],
      [64, { [H]: EA }],
      [0, { [W]: MO }],
      [1, { [H]: wA }],
      [0, { [H]: zA }],
      [0, { [H]: rj }],
      [() => Vj, { [H]: ij }],
      [0, { [H]: aj }],
      [0, { [H]: Y }],
      [0, { [H]: q }]
    ],
    3
  ],
  CP = [3, Z, mv, 0, [kb], [[() => iI, { [U]: 1, [K]: kb }]]],
  wP = [
    3,
    Z,
    hv,
    0,
    [k, F, z, R, N],
    [
      [0, 1],
      [0, 1],
      [0, { [W]: MO }],
      [0, { [H]: Y }],
      [0, { [H]: q }]
    ],
    2
  ],
  TP = [3, Z, dv, 0, [vS], [[() => rI, 16]]],
  EP = [
    3,
    Z,
    fv,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  DP = [
    3,
    Z,
    gv,
    0,
    [
      Gf,
      fh,
      pf,
      bg,
      CT,
      Mb,
      yp,
      P,
      ip,
      ap,
      op,
      qp,
      Jp,
      Yp,
      bp,
      ym,
      bm,
      xm,
      pm,
      wx,
      z,
      rp,
      up,
      pp,
      gp,
      Up,
      gm,
      xg,
      og,
      WD,
      cE,
      sx,
      fE,
      mE,
      vE,
      Mf,
      FT,
      L,
      hT,
      NC,
      LE,
      ES,
      OS,
      TS,
      xS,
      SS,
      CS
    ],
    [
      [() => Wj, 16],
      [2, { [H]: Sk }],
      [0, { [H]: JD }],
      [0, { [H]: Ck }],
      [0, { [H]: BA }],
      [4, { [H]: zb }],
      [1, { [H]: vp }],
      [0, { [H]: P }],
      [0, { [H]: ZO }],
      [0, { [H]: QO }],
      [0, { [H]: $O }],
      [0, { [H]: rk }],
      [0, { [H]: ik }],
      [0, { [H]: ak }],
      [0, { [H]: ek }],
      [0, { [H]: yk }],
      [0, { [H]: bk }],
      [0, { [H]: xk }],
      [0, { [H]: _k }],
      [1, { [H]: SA }],
      [0, { [H]: uj }],
      [0, { [H]: sp }],
      [0, { [H]: lp }],
      [0, { [H]: fp }],
      [0, { [H]: _p }],
      [0, { [H]: Gp }],
      [0, { [H]: mm }],
      [4, { [H]: xg }],
      [0, { [H]: og }],
      [0, { [H]: fj }],
      [0, { [H]: $A }],
      [128, { [oO]: yA }],
      [0, { [H]: rj }],
      [0, { [H]: aj }],
      [() => Uj, { [H]: ej }],
      [2, { [H]: tj }],
      [0, { [H]: XA }],
      [0, { [H]: J }],
      [0, { [H]: UA }],
      [1, { [H]: TA }],
      [1, { [H]: sj }],
      [0, { [H]: NA }],
      [5, { [H]: PA }],
      [0, { [H]: MA }],
      [0, { [H]: kA }],
      [1, { [H]: AA }],
      [1, { [H]: jA }]
    ]
  ],
  OP = [
    3,
    Z,
    _v,
    0,
    [
      k,
      F,
      ny,
      sy,
      uy,
      My,
      ST,
      Nw,
      Pw,
      Fw,
      Iw,
      Lw,
      Bw,
      z,
      fE,
      pE,
      mE,
      R,
      RC,
      N,
      kp
    ],
    [
      [0, 1],
      [0, 1],
      [0, { [H]: ly }],
      [4, { [H]: oy }],
      [0, { [H]: dy }],
      [4, { [H]: Ny }],
      [0, { [H]: ST }],
      [0, { [W]: xO }],
      [0, { [W]: SO }],
      [0, { [W]: CO }],
      [0, { [W]: wO }],
      [0, { [W]: TO }],
      [6, { [W]: EO }],
      [0, { [W]: MO }],
      [0, { [H]: rj }],
      [() => Vj, { [H]: ij }],
      [0, { [H]: aj }],
      [0, { [H]: Y }],
      [1, { [W]: yO }],
      [0, { [H]: q }],
      [0, { [H]: tk }]
    ],
    2
  ],
  kP = [3, Z, vv, 0, [ET], [[() => aI, { [U]: 1, [K]: ET }]]],
  AP = [
    3,
    Z,
    yv,
    0,
    [k, F, z, R, N],
    [
      [0, 1],
      [0, 1],
      [0, { [W]: MO }],
      [0, { [H]: Y }],
      [0, { [H]: q }]
    ],
    2
  ],
  jP = [
    3,
    Z,
    Sv,
    { [K]: nD },
    [eD, z],
    [
      [() => WR, 0],
      [0, { [H]: uj }]
    ],
    1
  ],
  MP = [
    3,
    Z,
    wv,
    0,
    [k, F, z, N, R],
    [
      [0, 1],
      [0, 1],
      [0, { [W]: MO }],
      [0, { [H]: q }],
      [0, { [H]: Y }]
    ],
    2
  ],
  NP = [
    3,
    Z,
    Cv,
    0,
    [Gf, L],
    [
      [() => Wj, 16],
      [0, { [H]: J }]
    ]
  ],
  PP = [
    3,
    Z,
    Tv,
    0,
    [k, F, R, N],
    [
      [0, 1],
      [0, 1],
      [0, { [H]: Y }],
      [0, { [H]: q }]
    ],
    2
  ],
  FP = [3, Z, Ov, 0, [qS], [[() => bI, 16]]],
  IP = [
    3,
    Z,
    kv,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  LP = [3, Z, Z_, 0, [rD], [0], 1],
  RP = [3, Z, Pv, 0, [Fv, gw], [[() => zP, { [IO]: [PO, sO] }], 0]],
  zP = [
    3,
    Z,
    Fv,
    0,
    [dD, _h, Kh, Yv, MD],
    [[0, { [FO]: 1, [K]: pj }], 0, 0, 0, 0],
    1
  ],
  BP = [
    3,
    Z,
    Lv,
    0,
    [Tf, If, Pf, Hf, lf],
    [
      [0, { [H]: HO }],
      [0, { [H]: GO }],
      [0, { [H]: WO }],
      [0, { [H]: YO }],
      [2, { [H]: zO }]
    ]
  ],
  VP = [
    3,
    Z,
    Rv,
    0,
    [k, N],
    [
      [0, 1],
      [0, { [H]: q }]
    ],
    1
  ],
  HP = [
    3,
    Z,
    Hv,
    0,
    [
      fh,
      pf,
      bg,
      CT,
      vf,
      Mb,
      yp,
      ip,
      ap,
      op,
      qp,
      Jp,
      Yp,
      bp,
      ym,
      bm,
      xm,
      pm,
      P,
      wx,
      z,
      rp,
      up,
      pp,
      gp,
      gm,
      Up,
      xg,
      og,
      WD,
      cE,
      sx,
      fE,
      mE,
      vE,
      Mf,
      FT,
      L,
      hT,
      NC,
      LE,
      ES,
      OS,
      TS,
      xS,
      SS,
      CS
    ],
    [
      [2, { [H]: Sk }],
      [0, { [H]: JD }],
      [0, { [H]: Ck }],
      [0, { [H]: BA }],
      [0, { [H]: VO }],
      [4, { [H]: zb }],
      [1, { [H]: vp }],
      [0, { [H]: ZO }],
      [0, { [H]: QO }],
      [0, { [H]: $O }],
      [0, { [H]: rk }],
      [0, { [H]: ik }],
      [0, { [H]: ak }],
      [0, { [H]: ek }],
      [0, { [H]: yk }],
      [0, { [H]: bk }],
      [0, { [H]: xk }],
      [0, { [H]: _k }],
      [0, { [H]: P }],
      [1, { [H]: SA }],
      [0, { [H]: uj }],
      [0, { [H]: sp }],
      [0, { [H]: lp }],
      [0, { [H]: fp }],
      [0, { [H]: _p }],
      [0, { [H]: mm }],
      [0, { [H]: Gp }],
      [4, { [H]: xg }],
      [0, { [H]: og }],
      [0, { [H]: fj }],
      [0, { [H]: $A }],
      [128, { [oO]: yA }],
      [0, { [H]: rj }],
      [0, { [H]: aj }],
      [() => Uj, { [H]: ej }],
      [2, { [H]: tj }],
      [0, { [H]: XA }],
      [0, { [H]: J }],
      [0, { [H]: UA }],
      [1, { [H]: TA }],
      [1, { [H]: sj }],
      [0, { [H]: NA }],
      [5, { [H]: PA }],
      [0, { [H]: MA }],
      [0, { [H]: kA }],
      [1, { [H]: AA }],
      [1, { [H]: jA }]
    ]
  ],
  UP = [
    3,
    Z,
    Uv,
    0,
    [
      k,
      F,
      ny,
      sy,
      uy,
      My,
      ST,
      Nw,
      Pw,
      Fw,
      Iw,
      Lw,
      Bw,
      z,
      fE,
      pE,
      mE,
      R,
      RC,
      N,
      kp
    ],
    [
      [0, 1],
      [0, 1],
      [0, { [H]: ly }],
      [4, { [H]: oy }],
      [0, { [H]: dy }],
      [4, { [H]: Ny }],
      [0, { [H]: ST }],
      [0, { [W]: xO }],
      [0, { [W]: SO }],
      [0, { [W]: CO }],
      [0, { [W]: wO }],
      [0, { [W]: TO }],
      [6, { [W]: EO }],
      [0, { [W]: MO }],
      [0, { [H]: rj }],
      [() => Vj, { [H]: ij }],
      [0, { [H]: aj }],
      [0, { [H]: Y }],
      [1, { [W]: yO }],
      [0, { [H]: q }],
      [0, { [H]: tk }]
    ],
    2
  ],
  WP = [3, Z, Xv, 0, [AE], [0], 1],
  GP = [3, Z, Fy, 0, [Yv, _h], [0, 0]],
  KP = [3, Z, xy, 0, [sm, _m, Ly, pw], [() => PM, 0, () => cF, () => mI]],
  qP = [3, Z, Ty, 0, [I, jE], [0, [() => WR, { [G]: 1, [K]: tD }]]],
  JP = [
    3,
    Z,
    Ey,
    0,
    [Gv, kT, iD, Cg],
    [0, 0, [() => KR, { [G]: 1, [K]: aD }], [() => YP, 0]],
    3
  ],
  YP = [3, Z, jy, 0, [I, tD, Cf], [0, () => qL, [() => qP, 0]]],
  XP = [
    3,
    Z,
    qv,
    0,
    [Hh, Qv, Gv, my, EE, Cg, pS],
    [[() => ZP, 0], 2, 0, 0, () => tF, () => $P, [() => DR, 0]],
    5
  ],
  ZP = [3, Z, Zv, 0, [PT], [[() => eF, 0]], 1],
  QP = [
    3,
    Z,
    $v,
    0,
    [xE, hE],
    [
      [() => HL, { [K]: oE }],
      [() => zL, { [K]: qT }]
    ]
  ],
  $P = [3, Z, ey, 0, [I], [0], 1],
  eF = [3, Z, Sy, 0, [k, jg, qd, I, mg], [0, 0, 0, 0, [() => QP, 0]], 2],
  tF = [3, Z, Cy, 0, [Mg], [0], 1],
  nF = [3, Z, Ay, 0, [Kp, Jh], [0, () => KF], 1],
  rF = [3, Z, Oy, 0, [Kp, $E, Gh, JE, ME], [0, 0, () => _N, 0, 0], 1],
  iF = [3, Z, ky, 0, [Kp, Jh], [0, () => KF], 1],
  aF = [3, Z, By, 0, [Hw, Jh], [() => rL, () => KF], 1],
  oF = [3, Z, Vy, 0, [$E, JE, Hw, Gh, ME], [0, 0, () => rL, () => _N, 0], 3],
  sF = [3, Z, Hy, 0, [Hw], [() => rL], 1],
  cF = [3, Z, Ry, 0, [dD], [0]],
  lF = [3, Z, zy, 0, [zw], [0]],
  uF = [
    3,
    Z,
    Eb,
    0,
    [Tb, vg, Gv, Cg],
    [[0, { [K]: mp }], [64, { [G]: 1, [K]: yg }], 0, [() => eI, 0]],
    2
  ],
  dF = [3, Z, wb, 0, [Rh, Om, ig], [5, 1, 2]],
  fF = [
    3,
    Z,
    nx,
    0,
    [kT, bg, Yv, I, Cg, lD, nS, eS, Jd],
    [
      0,
      () => dF,
      0,
      0,
      [() => mF, 0],
      [() => JR, { [G]: 1, [K]: uD }],
      [() => MR, { [G]: 1, [K]: iS }],
      () => ZF,
      () => Kj
    ],
    1
  ],
  pF = [
    3,
    Z,
    rx,
    0,
    [I, jE, LS, RS],
    [0, [() => WR, { [G]: 1, [K]: tD }], 1, 1]
  ],
  mF = [3, Z, ix, 0, [I, tD, LS, RS, Cf], [0, () => qL, 1, 1, [() => pF, 0]]],
  hF = [
    3,
    Z,
    rb,
    { [K]: ib },
    [wy, vm, Vx, Pd],
    [2, 0, 0, [() => pR, { [G]: 1, [K]: Ld }]]
  ],
  gF = [
    3,
    Z,
    ab,
    0,
    [k, vm, N],
    [
      [0, 1],
      [0, { [W]: ZD }],
      [0, { [H]: q }]
    ],
    1
  ],
  _F = [
    3,
    Z,
    ub,
    0,
    [wy, vm, Vx, Dy],
    [2, 0, 0, [() => TR, { [G]: 1, [K]: Ey }]]
  ],
  vF = [
    3,
    Z,
    db,
    0,
    [k, vm, N],
    [
      [0, 1],
      [0, { [W]: ZD }],
      [0, { [H]: q }]
    ],
    1
  ],
  yF = [
    3,
    Z,
    sb,
    { [K]: jb },
    [vm, Jv, wy, Vx],
    [0, [() => ER, { [G]: 1, [K]: qv }], 2, 0]
  ],
  bF = [
    3,
    Z,
    cb,
    0,
    [k, vm, N],
    [
      [0, 1],
      [0, { [W]: ZD }],
      [0, { [H]: q }]
    ],
    1
  ],
  xF = [
    3,
    Z,
    pb,
    { [K]: Nb },
    [wy, vm, Vx, px],
    [2, 0, 0, [() => AR, { [G]: 1, [K]: hx }]]
  ],
  SF = [
    3,
    Z,
    mb,
    0,
    [k, vm, N],
    [
      [0, 1],
      [0, { [W]: ZD }],
      [0, { [H]: q }]
    ],
    1
  ],
  CF = [
    3,
    Z,
    hb,
    { [K]: $y },
    [Kf, oS, vm, I],
    [[() => hR, 0], () => dI, 0, 0]
  ],
  wF = [
    3,
    Z,
    gb,
    0,
    [dx, vm, I, Hf],
    [
      [1, { [W]: pO }],
      [0, { [W]: ZD }],
      [0, { [W]: vO }],
      [0, { [W]: YD }]
    ]
  ],
  TF = [3, Z, xb, { [K]: eb }, [Kf, vm], [[() => hR, 0], 0]],
  EF = [
    3,
    Z,
    Sb,
    0,
    [vm, _x],
    [
      [0, { [W]: ZD }],
      [1, { [W]: mO }]
    ]
  ],
  DF = [
    3,
    Z,
    Ib,
    { [K]: Lb },
    [k, Ky, bD, Gx, I, Vh, $x, Mx, wy, fD, Hp, dg, L],
    [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      2,
      [() => jR, { [G]: 1, [K]: PD }],
      [() => gR, { [G]: 1 }],
      0,
      [0, { [H]: J }]
    ]
  ],
  OF = [
    3,
    Z,
    Rb,
    0,
    [k, Vh, dg, Ky, Mx, I, bD, N, R],
    [
      [0, 1],
      [0, { [W]: QD }],
      [0, { [W]: nO }],
      [0, { [W]: uO }],
      [1, { [W]: _O }],
      [0, { [W]: vO }],
      [0, { [W]: jO }],
      [0, { [H]: q }],
      [0, { [H]: Y }]
    ],
    1
  ],
  kF = [
    3,
    Z,
    Hb,
    0,
    [wf, k, F, HS, df, lx, Rd, vm, Vx, L],
    [[() => mR, 0], 0, 0, [0, { [H]: RA }], 0, 1, 1, 0, 0, [0, { [H]: J }]]
  ],
  AF = [
    3,
    Z,
    Ub,
    0,
    [k, F, z, lx, df, vm, R, N],
    [
      [0, 1],
      [0, 1],
      [0, { [W]: MO }],
      [1, { [W]: fO }],
      [0, { [W]: qD }],
      [0, { [W]: ZD }],
      [0, { [H]: Y }],
      [0, { [H]: q }]
    ],
    2
  ],
  jF = [
    3,
    Z,
    Wb,
    { [K]: _b },
    [wy, Nx, Kx, Tm, Rx, I, Vh, Cx, Hp, dg, L],
    [
      2,
      0,
      0,
      [() => PR, { [G]: 1 }],
      0,
      0,
      0,
      1,
      [() => gR, { [G]: 1 }],
      0,
      [0, { [H]: J }]
    ]
  ],
  MF = [
    3,
    Z,
    Gb,
    0,
    [k, Vh, dg, Nx, Cx, I, R, N, NS],
    [
      [0, 1],
      [0, { [W]: QD }],
      [0, { [W]: nO }],
      [0, { [W]: dO }],
      [1, { [W]: hO }],
      [0, { [W]: vO }],
      [0, { [H]: Y }],
      [0, { [H]: q }],
      [64, { [H]: IA }]
    ],
    1
  ],
  NF = [
    3,
    Z,
    qb,
    { [K]: _b },
    [wy, Tm, Rx, I, Vh, Cx, Hp, dg, Uy, vm, Vx, AT, L],
    [
      2,
      [() => PR, { [G]: 1 }],
      0,
      0,
      0,
      1,
      [() => gR, { [G]: 1 }],
      0,
      1,
      0,
      0,
      0,
      [0, { [H]: J }]
    ]
  ],
  PF = [
    3,
    Z,
    Yb,
    0,
    [k, Vh, dg, Cx, I, vm, Eg, AT, R, N, NS],
    [
      [0, 1],
      [0, { [W]: QD }],
      [0, { [W]: nO }],
      [1, { [W]: hO }],
      [0, { [W]: vO }],
      [0, { [W]: ZD }],
      [2, { [W]: rO }],
      [0, { [W]: OO }],
      [0, { [H]: Y }],
      [0, { [H]: q }],
      [64, { [H]: IA }]
    ],
    1
  ],
  FF = [
    3,
    Z,
    Jb,
    { [K]: ox },
    [wy, Ky, LD, Gx, tS, RD, gh, Rx, I, Vh, Cx, Hp, dg, L],
    [
      2,
      0,
      0,
      0,
      0,
      [() => FR, { [G]: 1, [K]: zD }],
      [() => bR, { [G]: 1, [K]: fh }],
      0,
      0,
      0,
      1,
      [() => gR, { [G]: 1 }],
      0,
      [0, { [H]: J }]
    ]
  ],
  IF = [
    3,
    Z,
    Xb,
    0,
    [k, Vh, dg, Ky, Cx, I, LD, N, R, NS],
    [
      [0, 1],
      [0, { [W]: QD }],
      [0, { [W]: nO }],
      [0, { [W]: uO }],
      [1, { [W]: hO }],
      [0, { [W]: vO }],
      [0, { [W]: NO }],
      [0, { [H]: q }],
      [0, { [H]: Y }],
      [64, { [H]: IA }]
    ],
    1
  ],
  LF = [
    3,
    Z,
    $b,
    { [K]: ex },
    [Bd, mf, k, F, yD, zC, Jx, Ex, wy, dw, Fy, oS, FT, L, A, pm, z],
    [
      [4, { [H]: RO }],
      [0, { [H]: BO }],
      0,
      0,
      0,
      0,
      0,
      1,
      2,
      [() => LR, { [G]: 1, [K]: fw }],
      () => GP,
      () => dI,
      0,
      [0, { [H]: J }],
      0,
      0,
      [0, { [H]: uj }]
    ]
  ],
  RF = [
    3,
    Z,
    tx,
    0,
    [k, F, yD, Ex, zC, R, N, fE, pE, mE],
    [
      [0, 1],
      [0, 1],
      [0, { [W]: AO }],
      [1, { [W]: gO }],
      [0, { [W]: bO }],
      [0, { [H]: Y }],
      [0, { [H]: q }],
      [0, { [H]: rj }],
      [() => Vj, { [H]: ij }],
      [0, { [H]: aj }]
    ],
    3
  ],
  zF = [3, Z, Ab, 0, [dD, Rx], [0, 0]],
  BF = [3, Z, Cb, 0, [PE, ZE, UE, XE], [0, 0, [() => GR, 0], [() => XL, 0]], 2],
  VF = [3, Z, fx, 0, [By, Ay, bf], [() => aF, () => nF, () => rM], 1],
  HF = [
    3,
    Z,
    mx,
    0,
    [Lh, Vy, Oy, xf],
    [() => fN, () => oF, () => rF, () => iM],
    1
  ],
  UF = [3, Z, yx, 0, [Rx, FD], [0, 0]],
  WF = [3, Z, Dx, 0, [CE], [() => DL], 1],
  GF = [3, Z, Ox, 0, [wE], [() => OL], 1],
  KF = [3, Z, kx, 0, [MT, Gy], [0, 0], 1],
  qF = [3, Z, Px, 0, [kT, fg], [0, () => _L], 1],
  JF = [3, Z, cx, 0, [I, jE, uf], [0, [() => WR, { [G]: 1, [K]: tD }], 0]],
  YF = [3, Z, hx, 0, [Gv, Cg], [0, [() => ZR, 0]], 1],
  XF = [
    3,
    Z,
    Ax,
    0,
    [yD, F, Iy, FT, oS, Fy, A, pm, z],
    [0, 0, 4, 0, () => dI, () => GP, 0, 0, 0]
  ],
  ZF = [3, Z, eS, 0, [Hx, qx], [1, 1]],
  QF = [3, Z, iS, 0, [Hx, FT, qx], [1, 0, 1]],
  $F = [
    3,
    Z,
    zx,
    0,
    [zE, Ew, Ob, qh],
    [
      [() => qR, { [G]: 1, [K]: BE }],
      [() => zR, { [G]: 1, [K]: Dw }],
      [() => OR, { [G]: 1, [K]: hp }],
      () => yN
    ]
  ],
  eI = [3, Z, Bx, 0, [F], [[() => TL, { [K]: XT }]]],
  tI = [
    3,
    Z,
    GS,
    0,
    [F, Mb, P, A, pm, DE, FT, oS, gT],
    [0, 4, 0, [64, { [G]: 1 }], 0, 1, 0, () => dI, () => CL]
  ],
  nI = [3, Z, mS, 0, [F, z, P, Pb, DE], [0, 0, 0, 6, 1], 1],
  rI = [3, Z, vS, 0, [yS, OT], [0, () => oI]],
  iI = [3, Z, wS, 0, [kT], [0]],
  aI = [3, Z, DS, 0, [Lx, xT, tg, eg], [0, 5, 0, () => bN]],
  oI = [3, Z, kS, 0, [Fh], [() => IM]],
  sI = [
    3,
    Z,
    FS,
    0,
    [RC, DE, ip, ap, op, qp, Jp, Yp, bp, ym, bm, xm],
    [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  cI = [
    3,
    Z,
    VS,
    0,
    [P, A, pm, DE, FT, F, z, ty, Mb, oS, gT],
    [0, [64, { [G]: 1 }], 0, 1, 0, 0, 0, 2, 4, () => dI, () => CL]
  ],
  lI = [3, Z, _S, 0, [TE], [[() => EL, 0]]],
  uI = [3, Z, BS, 0, [sm, Ly], [() => FM, () => lF]],
  dI = [3, Z, oS, 0, [_h, Yv], [0, 0]],
  fI = [3, Z, lS, 0, [DT], [[() => IR, { [G]: 1, [K]: OT }]], 1],
  pI = [3, Z, uS, 0, [MS], [0], 1],
  mI = [3, Z, IC, 0, [], []],
  hI = [
    3,
    Z,
    fw,
    0,
    [RC, Mb, P, DE, ip, ap, op, qp, Jp, Yp, bp, ym, bm, xm],
    [1, 4, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  gI = [3, Z, sw, { [K]: sw }, [PC], [0]],
  _I = [3, Z, uw, 0, [vy], [[2, { [K]: vy }]]],
  vI = [3, Z, vw, 0, [Wf, zf, Uf], [1, 1, 1]],
  yI = [3, Z, FC, 0, [Wh], [[() => vI, { [eO]: 1 }]]],
  bI = [
    3,
    Z,
    qS,
    0,
    [Bf, gy, Vf, tT],
    [
      [2, { [K]: Bf }],
      [2, { [K]: gy }],
      [2, { [K]: Vf }],
      [2, { [K]: tT }]
    ]
  ],
  xI = [
    3,
    Z,
    $S,
    0,
    [k, hf, M, A, N],
    [
      [0, 1],
      [() => Gj, { [U]: 1, [K]: hf }],
      [0, { [H]: j }],
      [0, { [H]: X }],
      [0, { [H]: q }]
    ],
    2
  ],
  SI = [
    3,
    Z,
    XS,
    0,
    [k, jd, N, A],
    [
      [0, 1],
      [() => Yj, { [U]: 1, [K]: jd }],
      [0, { [H]: q }],
      [0, { [H]: X }]
    ],
    2
  ],
  CI = [
    3,
    Z,
    eC,
    0,
    [k, Nd, Fd, M, A, X_, Av, jv, Mv, Nv, N],
    [
      [0, 1],
      [0, { [H]: LO }],
      [() => Xj, { [U]: 1, [K]: Fd }],
      [0, { [H]: j }],
      [0, { [H]: X }],
      [0, { [H]: dA }],
      [0, { [H]: fA }],
      [0, { [H]: pA }],
      [0, { [H]: mA }],
      [0, { [H]: hA }],
      [0, { [H]: q }]
    ],
    1
  ],
  wI = [
    3,
    Z,
    ZS,
    0,
    [k, Gv, Ld, N],
    [
      [0, 1],
      [0, { [W]: cO }],
      [() => $j, { [U]: 1, [K]: Ld }],
      [0, { [H]: q }]
    ],
    3
  ],
  TI = [
    3,
    Z,
    rC,
    0,
    [k, Np, M, A, N],
    [
      [0, 1],
      [() => CM, { [U]: 1, [K]: Np }],
      [0, { [H]: j }],
      [0, { [H]: X }],
      [0, { [H]: q }]
    ],
    2
  ],
  EI = [
    3,
    Z,
    aC,
    0,
    [k, dE, M, A, N],
    [
      [0, 1],
      [() => PL, { [U]: 1, [K]: dE }],
      [0, { [H]: j }],
      [0, { [H]: X }],
      [0, { [H]: q }]
    ],
    2
  ],
  DI = [
    3,
    Z,
    lC,
    0,
    [k, Gv, Ey, N],
    [
      [0, 1],
      [0, { [W]: cO }],
      [() => JP, { [U]: 1, [K]: Ey }],
      [0, { [H]: q }]
    ],
    3
  ],
  OI = [
    3,
    Z,
    sC,
    0,
    [k, Gv, qv, N],
    [
      [0, 1],
      [0, { [W]: cO }],
      [() => XP, { [U]: 1, [K]: qv }],
      [0, { [H]: q }]
    ],
    3
  ],
  kI = [3, Z, fC, 0, [HE], [[0, { [H]: lj }]]],
  AI = [
    3,
    Z,
    pC,
    0,
    [k, A, yb, N, HE],
    [
      [0, 1],
      [0, { [H]: X }],
      [() => lM, { [U]: 1, [K]: yb }],
      [0, { [H]: q }],
      [0, { [H]: lj }]
    ],
    1
  ],
  jI = [
    3,
    Z,
    mC,
    0,
    [k, Ff, M, A, N],
    [
      [0, 1],
      [() => uM, { [U]: 1, [K]: Ff }],
      [0, { [H]: j }],
      [0, { [H]: X }],
      [0, { [H]: q }]
    ],
    2
  ],
  MI = [
    3,
    Z,
    gC,
    0,
    [k, Gv, hx, N],
    [
      [0, 1],
      [0, { [W]: cO }],
      [() => YF, { [U]: 1, [K]: hx }],
      [0, { [H]: q }]
    ],
    3
  ],
  NI = [
    3,
    Z,
    vC,
    0,
    [k, zx, N, VT],
    [
      [0, 1],
      [() => $F, { [U]: 1, [K]: zx }],
      [0, { [H]: q }],
      [2, { [H]: ZA }]
    ],
    2
  ],
  PI = [
    3,
    Z,
    bC,
    0,
    [k, lS, M, N, A],
    [
      [0, 1],
      [() => fI, { [U]: 1, [K]: lS }],
      [0, { [H]: j }],
      [0, { [H]: q }],
      [0, { [H]: X }]
    ],
    2
  ],
  FI = [
    3,
    Z,
    SC,
    0,
    [k, _w, M, A, Wp, N],
    [
      [0, 1],
      [0, 16],
      [0, { [H]: j }],
      [0, { [H]: X }],
      [2, { [H]: nk }],
      [0, { [H]: q }]
    ],
    2
  ],
  II = [
    3,
    Z,
    EC,
    0,
    [k, Rw, M, A, sD, N],
    [
      [0, 1],
      [() => uL, { [U]: 1, [K]: Rw }],
      [0, { [H]: j }],
      [0, { [H]: X }],
      [0, { [H]: JO }],
      [0, { [H]: q }]
    ],
    2
  ],
  LI = [
    3,
    Z,
    TC,
    0,
    [k, nT, M, A, N],
    [
      [0, 1],
      [() => vL, { [U]: 1, [K]: nT }],
      [0, { [H]: j }],
      [0, { [H]: X }],
      [0, { [H]: q }]
    ],
    2
  ],
  RI = [
    3,
    Z,
    OC,
    0,
    [k, nD, M, A, N],
    [
      [0, 1],
      [() => JL, { [U]: 1, [K]: nD }],
      [0, { [H]: j }],
      [0, { [H]: X }],
      [0, { [H]: q }]
    ],
    2
  ],
  zI = [
    3,
    Z,
    AC,
    0,
    [k, ID, M, A, xx, N],
    [
      [0, 1],
      [() => uR, { [U]: 1, [K]: ID }],
      [0, { [H]: j }],
      [0, { [H]: X }],
      [0, { [H]: bA }],
      [0, { [H]: q }]
    ],
    2
  ],
  BI = [
    3,
    Z,
    MC,
    0,
    [k, BD, M, A, N],
    [
      [0, 1],
      [() => dR, { [U]: 1, [K]: BD }],
      [0, { [H]: j }],
      [0, { [H]: X }],
      [0, { [H]: q }]
    ],
    2
  ],
  VI = [3, Z, HC, 0, [L], [[0, { [H]: J }]]],
  HI = [
    3,
    Z,
    WC,
    0,
    [k, F, Nd, Fd, M, A, X_, Av, jv, Mv, Nv, R, z, N],
    [
      [0, 1],
      [0, 1],
      [0, { [H]: LO }],
      [() => Xj, { [U]: 1, [K]: Fd }],
      [0, { [H]: j }],
      [0, { [H]: X }],
      [0, { [H]: dA }],
      [0, { [H]: fA }],
      [0, { [H]: pA }],
      [0, { [H]: mA }],
      [0, { [H]: hA }],
      [0, { [H]: Y }],
      [0, { [W]: MO }],
      [0, { [H]: q }]
    ],
    2
  ],
  UI = [
    3,
    Z,
    UC,
    0,
    [F, rf, HS, P, ip, ap, op, qp, Jp, Yp, bp, ym, bm, xm, pm, cE, L],
    [
      0,
      0,
      [0, { [H]: RA }],
      [0, { [H]: P }],
      [0, { [H]: ZO }],
      [0, { [H]: QO }],
      [0, { [H]: $O }],
      [0, { [H]: rk }],
      [0, { [H]: ik }],
      [0, { [H]: ak }],
      [0, { [H]: ek }],
      [0, { [H]: yk }],
      [0, { [H]: bk }],
      [0, { [H]: xk }],
      [0, { [H]: _k }],
      [0, { [H]: $A }],
      [0, { [H]: J }]
    ]
  ],
  WI = [
    3,
    Z,
    GC,
    0,
    [k, F, rf, cf, z, gS, A, ip, ap, op, qp, Jp, Yp, bp, ym, bm, xm, M, R, N],
    [
      [0, 1],
      [0, 1],
      [0, { [W]: KD }],
      [() => Wj, 16],
      [0, { [W]: MO }],
      [0, { [H]: OA }],
      [0, { [H]: X }],
      [0, { [H]: ZO }],
      [0, { [H]: QO }],
      [0, { [H]: $O }],
      [0, { [H]: rk }],
      [0, { [H]: ik }],
      [0, { [H]: ak }],
      [0, { [H]: ek }],
      [0, { [H]: yk }],
      [0, { [H]: bk }],
      [0, { [H]: xk }],
      [0, { [H]: j }],
      [0, { [H]: Y }],
      [0, { [H]: q }]
    ],
    4
  ],
  GI = [3, Z, ZC, 0, [L], [[0, { [H]: J }]]],
  KI = [
    3,
    Z,
    QC,
    0,
    [k, F, kb, R, z, M, A, N],
    [
      [0, 1],
      [0, 1],
      [() => iI, { [U]: 1, [K]: kb }],
      [0, { [H]: Y }],
      [0, { [W]: MO }],
      [0, { [H]: j }],
      [0, { [H]: X }],
      [0, { [H]: q }]
    ],
    2
  ],
  qI = [3, Z, JC, 0, [L], [[0, { [H]: J }]]],
  JI = [
    3,
    Z,
    YC,
    0,
    [k, vS, R, sD, M, A, N],
    [
      [0, 1],
      [() => rI, { [U]: 1, [K]: vS }],
      [0, { [H]: Y }],
      [0, { [H]: JO }],
      [0, { [H]: j }],
      [0, { [H]: X }],
      [0, { [H]: q }]
    ],
    1
  ],
  YI = [
    3,
    Z,
    $C,
    0,
    [
      bg,
      P,
      ip,
      ap,
      op,
      qp,
      Jp,
      Yp,
      bp,
      ym,
      bm,
      xm,
      pm,
      cE,
      z,
      fE,
      mE,
      vE,
      _E,
      Mf,
      DE,
      L
    ],
    [
      [0, { [H]: Ck }],
      [0, { [H]: P }],
      [0, { [H]: ZO }],
      [0, { [H]: QO }],
      [0, { [H]: $O }],
      [0, { [H]: rk }],
      [0, { [H]: ik }],
      [0, { [H]: ak }],
      [0, { [H]: ek }],
      [0, { [H]: yk }],
      [0, { [H]: bk }],
      [0, { [H]: xk }],
      [0, { [H]: _k }],
      [0, { [H]: $A }],
      [0, { [H]: uj }],
      [0, { [H]: rj }],
      [0, { [H]: aj }],
      [() => Uj, { [H]: ej }],
      [() => Hj, { [H]: nj }],
      [2, { [H]: tj }],
      [1, { [H]: LA }],
      [0, { [H]: J }]
    ]
  ],
  XI = [
    3,
    Z,
    ew,
    0,
    [
      k,
      F,
      Nd,
      Gf,
      rp,
      up,
      pp,
      gp,
      yp,
      M,
      gm,
      A,
      ip,
      ap,
      op,
      qp,
      Jp,
      Yp,
      bp,
      ym,
      bm,
      xm,
      xg,
      ny,
      uy,
      X_,
      Av,
      jv,
      Nv,
      UD,
      sx,
      cE,
      FT,
      WD,
      fE,
      pE,
      mE,
      vE,
      _E,
      Mf,
      R,
      nD,
      ES,
      OS,
      TS,
      xS,
      SS,
      CS,
      N
    ],
    [
      [0, 1],
      [0, 1],
      [0, { [H]: LO }],
      [() => Wj, 16],
      [0, { [H]: sp }],
      [0, { [H]: lp }],
      [0, { [H]: fp }],
      [0, { [H]: _p }],
      [1, { [H]: vp }],
      [0, { [H]: j }],
      [0, { [H]: mm }],
      [0, { [H]: X }],
      [0, { [H]: ZO }],
      [0, { [H]: QO }],
      [0, { [H]: $O }],
      [0, { [H]: rk }],
      [0, { [H]: ik }],
      [0, { [H]: ak }],
      [0, { [H]: ek }],
      [0, { [H]: yk }],
      [0, { [H]: bk }],
      [0, { [H]: xk }],
      [4, { [H]: xg }],
      [0, { [H]: ly }],
      [0, { [H]: dy }],
      [0, { [H]: dA }],
      [0, { [H]: fA }],
      [0, { [H]: pA }],
      [0, { [H]: hA }],
      [1, { [H]: dj }],
      [128, { [oO]: yA }],
      [0, { [H]: $A }],
      [0, { [H]: XA }],
      [0, { [H]: fj }],
      [0, { [H]: rj }],
      [() => Vj, { [H]: ij }],
      [0, { [H]: aj }],
      [() => Uj, { [H]: ej }],
      [() => Hj, { [H]: nj }],
      [2, { [H]: tj }],
      [0, { [H]: Y }],
      [0, { [H]: oj }],
      [0, { [H]: NA }],
      [5, { [H]: PA }],
      [0, { [H]: MA }],
      [0, { [H]: kA }],
      [1, { [H]: AA }],
      [1, { [H]: jA }],
      [0, { [H]: q }]
    ],
    2
  ],
  ZI = [3, Z, tw, 0, [L], [[0, { [H]: J }]]],
  QI = [
    3,
    Z,
    nw,
    0,
    [k, F, ET, R, z, Af, M, A, N],
    [
      [0, 1],
      [0, 1],
      [() => aI, { [U]: 1, [K]: ET }],
      [0, { [H]: Y }],
      [0, { [W]: MO }],
      [2, { [H]: UO }],
      [0, { [H]: j }],
      [0, { [H]: X }],
      [0, { [H]: q }]
    ],
    2
  ],
  $I = [3, Z, aw, 0, [z], [[0, { [H]: uj }]]],
  eL = [
    3,
    Z,
    ow,
    0,
    [k, F, nD, z, M, A, N, R],
    [
      [0, 1],
      [0, 1],
      [() => JL, { [U]: 1, [K]: nD }],
      [0, { [W]: MO }],
      [0, { [H]: j }],
      [0, { [H]: X }],
      [0, { [H]: q }],
      [0, { [H]: Y }]
    ],
    3
  ],
  tL = [
    3,
    Z,
    lw,
    0,
    [k, qS, M, A, N],
    [
      [0, 1],
      [() => bI, { [U]: 1, [K]: qS }],
      [0, { [H]: j }],
      [0, { [H]: X }],
      [0, { [H]: q }]
    ],
    2
  ],
  nL = [
    3,
    Z,
    Dw,
    0,
    [Cw, vg, Gv, Cg],
    [[0, { [K]: Aw }], [64, { [G]: 1, [K]: yg }], 0, [() => eI, 0]],
    2
  ],
  rL = [3, Z, Hw, 0, [bg, Om], [0, 1], 1],
  iL = [3, Z, Uw, 0, [hw], [[21, { [eO]: 1 }]]],
  aL = [3, Z, TT, 0, [Bv, Wv, xw, Gw, Kw], [0, 0, 0, 0, 0]],
  oL = [3, Z, Mw, 0, [Bv, xw], [0, 0], 1],
  sL = [3, Z, Yw, 0, [], []],
  cL = [
    3,
    Z,
    Qw,
    0,
    [k, F, _T, ch, uh, lh, dh, UT, GT, WT, KT, hm],
    [
      [0, 1],
      [0, 1],
      [0, { [H]: WA }],
      [0, { [H]: ly }],
      [0, { [H]: dy }],
      [4, { [H]: oy }],
      [4, { [H]: Ny }],
      [0, { [H]: GA }],
      [0, { [H]: qA }],
      [6, { [H]: KA }],
      [6, { [H]: JA }],
      [0, { [H]: vk, [lO]: 1 }]
    ],
    3
  ],
  lL = [3, Z, qw, 0, [kT], [0], 1],
  uL = [3, Z, Rw, 0, [jw, DT], [0, [() => VR, { [G]: 1, [K]: OT }]], 2],
  dL = [
    3,
    Z,
    uT,
    0,
    [kT, Hh, Yv, bw, I, Cg, sE, ag, mh],
    [0, () => dN, 0, 1, 0, [() => pL, 0], () => RL, () => xN, () => tN],
    2
  ],
  fL = [
    3,
    Z,
    oT,
    0,
    [I, jE, aS],
    [0, [() => WR, { [G]: 1, [K]: tD }], [() => mL, 0]]
  ],
  pL = [
    3,
    Z,
    sT,
    0,
    [I, tD, Cf, aS],
    [0, () => qL, [() => fL, 0], [() => mL, 0]]
  ],
  mL = [3, Z, cT, 0, [I, tD, KS], [0, () => qL, [() => hL, 0]]],
  hL = [
    3,
    Z,
    lT,
    0,
    [yw, jE],
    [
      [() => BR, { [G]: 1, [K]: I }],
      [() => WR, { [G]: 1, [K]: tD }]
    ]
  ],
  gL = [3, Z, vT, 0, [kT, oD], [0, () => _L], 2],
  _L = [3, Z, yT, 0, [Ix], [1]],
  vL = [3, Z, nT, 0, [mw], [0], 1],
  yL = [3, Z, iT, 0, [hg], [2]],
  bL = [
    3,
    Z,
    Xw,
    0,
    [L, Zw],
    [
      [0, { [H]: J }],
      [0, { [H]: VA }]
    ]
  ],
  xL = [
    3,
    Z,
    $w,
    0,
    [k, F, z, pT, R, A, N],
    [
      [0, 1],
      [0, 1],
      [0, { [W]: MO }],
      [() => SL, { [U]: 1, [K]: pT }],
      [0, { [H]: Y }],
      [0, { [H]: X }],
      [0, { [H]: q }]
    ],
    2
  ],
  SL = [
    3,
    Z,
    pT,
    0,
    [Om, Z_, dD, rD, Uh, rE, _S],
    [1, () => LP, 0, 0, 0, () => ML, [() => lI, 0]]
  ],
  CL = [3, Z, gT, 0, [by, Vw], [2, 4]],
  wL = [3, Z, mT, 0, [TT, Sm], [() => aL, () => _M], 1],
  TL = [3, Z, YT, 0, [kg], [[() => CR, { [G]: 1, [K]: Dg }]]],
  EL = [
    3,
    Z,
    ZT,
    0,
    [Rf, I, mg, Jf, Md, nD, xD, FT],
    [0, 0, [() => pN, 0], 0, [() => wR, 0], [() => JL, 0], [() => YR, 0], 0],
    2
  ],
  DL = [3, Z, CE, 0, [FE, JE], [0, 0], 2],
  OL = [3, Z, wE, 0, [FE, JE, ME, YE], [0, 0, 0, 0], 4],
  kL = [3, Z, aE, 0, [OE, gg], [1, 1]],
  AL = [3, Z, tE, 0, [hw], [[() => $R, 16]]],
  jL = [
    3,
    Z,
    nE,
    0,
    [k, F, Sg, pg, xy, BS, fE, pE, mE, iT, aE, N],
    [
      [0, 1],
      [0, 1],
      0,
      0,
      () => KP,
      () => uI,
      [0, { [H]: rj }],
      [() => Vj, { [H]: ij }],
      [0, { [H]: aj }],
      () => yL,
      () => kL,
      [0, { [H]: q }]
    ],
    6
  ],
  ML = [3, Z, rE, 0, [xy, pg, Sg, BS], [() => KP, 0, 0, () => uI], 4],
  NL = [3, Z, uE, 0, [lE, Xy], [0, [() => Uj, 0]], 1],
  PL = [3, Z, dE, 0, [DT], [[() => UR, { [G]: 1, [K]: OT }]], 1],
  FL = [3, Z, yE, 0, [_f, Mf, kf], [[() => NL, 0], 2, [() => oM, 0]]],
  IL = [
    3,
    Z,
    zT,
    0,
    [Yd, jT, SE, bg],
    [
      [0, { [K]: Yd }],
      [() => Bj, { [K]: jT }],
      [() => Bj, { [K]: SE }],
      [4, { [K]: bg }]
    ],
    4
  ],
  LL = [3, Z, iE, { [K]: iE }, [], []],
  RL = [3, Z, sE, 0, [JT, qw], [() => BL, () => lL]],
  zL = [3, Z, hE, { [K]: qT }, [Wy], [[() => Uj, 0]], 1],
  BL = [3, Z, JT, 0, [kT], [0], 1],
  VL = [3, Z, gE, { [K]: qT }, [Jy, Mf], [[() => zj, 0], 2], 1],
  HL = [3, Z, xE, { [K]: oE }, [], []],
  UL = [3, Z, kE, 0, [Wf, zf, Uf], [1, 1, 1]],
  WL = [3, Z, HT, 0, [Wh], [[() => UL, { [eO]: 1 }]]],
  GL = [3, Z, IT, 0, [oh], [() => KL]],
  KL = [3, Z, LT, 0, [zS, Hh], [0, () => eM], 2],
  qL = [3, Z, tD, 0, [F, FD], [0, 0], 2],
  JL = [3, Z, nD, 0, [eD], [[() => WR, 0]], 1],
  YL = [3, Z, WE, 0, [Fv, gw], [[() => zP, { [IO]: [PO, sO] }], 0]],
  XL = [
    3,
    Z,
    XE,
    0,
    [iE, sw],
    [
      [() => LL, { [K]: iE }],
      [() => gI, { [K]: sw }]
    ]
  ],
  ZL = [3, Z, aD, 0, [Om, yf], [1, 0], 2],
  QL = [
    3,
    Z,
    BE,
    0,
    [NE, vg, Gv, Cg],
    [[0, { [K]: cD }], [64, { [G]: 1, [K]: yg }], 0, [() => eI, 0]],
    2
  ],
  $L = [3, Z, uD, 0, [Rh, Om, FT], [5, 1, 0]],
  eR = [
    3,
    Z,
    mD,
    0,
    [k, bf, M, A, N],
    [
      [0, 1],
      [() => aM, { [U]: 1, [K]: bf }],
      [0, { [H]: j }],
      [0, { [H]: X }],
      [0, { [H]: q }]
    ],
    2
  ],
  tR = [
    3,
    Z,
    gD,
    0,
    [k, Ay, M, A, N],
    [
      [0, 1],
      [() => iF, { [U]: 1, [K]: Ay }],
      [0, { [H]: j }],
      [0, { [H]: X }],
      [0, { [H]: q }]
    ],
    2
  ],
  nR = [
    3,
    Z,
    vD,
    0,
    [k, By, M, A, N],
    [
      [0, 1],
      [() => sF, { [U]: 1, [K]: By }],
      [0, { [H]: j }],
      [0, { [H]: X }],
      [0, { [H]: q }]
    ],
    2
  ],
  rR = [
    3,
    Z,
    wD,
    0,
    [k, F, fS, z, R, N, M, A],
    [
      [0, 1],
      [0, 1],
      [() => QR, 16],
      [0, { [W]: MO }],
      [0, { [H]: Y }],
      [0, { [H]: q }],
      [0, { [H]: j }],
      [0, { [H]: X }]
    ],
    3
  ],
  iR = [3, Z, TD, 0, [L], [[0, { [H]: J }]]],
  aR = [
    3,
    Z,
    OD,
    0,
    [cm, Bp, cE, fE, mE, vE, Mf, L, z],
    [
      [0, { [H]: gk }],
      [() => SM, 16],
      [0, { [H]: $A }],
      [0, { [H]: rj }],
      [0, { [H]: aj }],
      [() => Uj, { [H]: ej }],
      [2, { [H]: tj }],
      [0, { [H]: J }],
      [0, { [H]: uj }]
    ]
  ],
  oR = [
    3,
    Z,
    kD,
    0,
    [k, dm, F, RC, yD, Xp, Zp, Qp, $p, nm, fE, pE, mE, im, am, om, R, N, sg],
    [
      [0, 1],
      [0, { [H]: ok }],
      [0, 1],
      [1, { [W]: yO }],
      [0, { [W]: AO }],
      [0, { [H]: sk }],
      [4, { [H]: ck }],
      [0, { [H]: lk }],
      [4, { [H]: uk }],
      [0, { [H]: fk }],
      [0, { [H]: rj }],
      [() => Vj, { [H]: ij }],
      [0, { [H]: aj }],
      [0, { [H]: pk }],
      [() => Rj, { [H]: mk }],
      [0, { [H]: hk }],
      [0, { [H]: Y }],
      [0, { [H]: q }],
      [0, { [H]: QA }]
    ],
    5
  ],
  sR = [
    3,
    Z,
    AD,
    0,
    [cE, P, ip, ap, op, qp, Jp, Yp, bp, ym, bm, xm, fE, mE, vE, Mf, L, z],
    [
      [0, { [H]: $A }],
      [0, { [H]: P }],
      [0, { [H]: ZO }],
      [0, { [H]: QO }],
      [0, { [H]: $O }],
      [0, { [H]: rk }],
      [0, { [H]: ik }],
      [0, { [H]: ak }],
      [0, { [H]: ek }],
      [0, { [H]: yk }],
      [0, { [H]: bk }],
      [0, { [H]: xk }],
      [0, { [H]: rj }],
      [0, { [H]: aj }],
      [() => Uj, { [H]: ej }],
      [2, { [H]: tj }],
      [0, { [H]: J }],
      [0, { [H]: uj }]
    ]
  ],
  cR = [
    3,
    Z,
    jD,
    0,
    [
      k,
      F,
      RC,
      yD,
      Gf,
      yp,
      M,
      A,
      ip,
      ap,
      op,
      qp,
      Jp,
      Yp,
      bp,
      ym,
      bm,
      xm,
      fE,
      pE,
      mE,
      R,
      N
    ],
    [
      [0, 1],
      [0, 1],
      [1, { [W]: yO }],
      [0, { [W]: AO }],
      [() => Wj, 16],
      [1, { [H]: vp }],
      [0, { [H]: j }],
      [0, { [H]: X }],
      [0, { [H]: ZO }],
      [0, { [H]: QO }],
      [0, { [H]: $O }],
      [0, { [H]: rk }],
      [0, { [H]: ik }],
      [0, { [H]: ak }],
      [0, { [H]: ek }],
      [0, { [H]: yk }],
      [0, { [H]: bk }],
      [0, { [H]: xk }],
      [0, { [H]: rj }],
      [() => Vj, { [H]: ij }],
      [0, { [H]: aj }],
      [0, { [H]: Y }],
      [0, { [H]: q }]
    ],
    4
  ],
  lR = [3, Z, ND, 0, [kT], [0], 1],
  uR = [3, Z, ID, 0, [Sx, kT], [[0, { [K]: vx }], 0]],
  dR = [
    3,
    Z,
    BD,
    0,
    [Zh, Xv, Mw, aT],
    [() => vN, () => WP, () => oL, [() => HR, 0]]
  ],
  fR = [
    3,
    Z,
    HD,
    0,
    [
      fT,
      bT,
      Gf,
      BT,
      Yh,
      rg,
      pf,
      rp,
      up,
      pp,
      gp,
      yp,
      Up,
      gm,
      ip,
      ap,
      op,
      qp,
      Jp,
      Yp,
      bp,
      ym,
      bm,
      xm,
      fh,
      P,
      xg,
      bg,
      Mb,
      wx,
      sx,
      ES,
      TS,
      OS,
      NC,
      hT,
      L,
      CT,
      cE,
      fE,
      vE,
      mE,
      FT,
      LE,
      z,
      Mf
    ],
    [
      [0, { [aO]: 1, [H]: HA }],
      [0, { [H]: YA }],
      [() => Wj, 16],
      [1, { [H]: uA }],
      [0, { [H]: wk }],
      [0, { [H]: Tk }],
      [0, { [H]: Fk }],
      [0, { [H]: Ek }],
      [0, { [H]: Dk }],
      [0, { [H]: Ok }],
      [0, { [H]: kk }],
      [1, { [H]: vp }],
      [0, { [H]: Ak }],
      [0, { [H]: jk }],
      [0, { [H]: Ik }],
      [0, { [H]: Lk }],
      [0, { [H]: Rk }],
      [0, { [H]: Bk }],
      [0, { [H]: Vk }],
      [0, { [H]: Hk }],
      [0, { [H]: zk }],
      [0, { [H]: Uk }],
      [0, { [H]: Wk }],
      [0, { [H]: Gk }],
      [2, { [H]: Kk }],
      [0, { [H]: Mk }],
      [4, { [H]: Nk }],
      [0, { [H]: qk }],
      [4, { [H]: Pk }],
      [1, { [H]: Jk }],
      [128, { [oO]: yA }],
      [0, { [H]: Zk }],
      [0, { [H]: Xk }],
      [5, { [H]: Qk }],
      [1, { [H]: Yk }],
      [0, { [H]: tA }],
      [0, { [H]: eA }],
      [0, { [H]: $k }],
      [0, { [H]: rA }],
      [0, { [H]: oA }],
      [() => Uj, { [H]: iA }],
      [0, { [H]: sA }],
      [0, { [H]: nA }],
      [1, { [H]: cA }],
      [0, { [H]: lA }],
      [2, { [H]: aA }]
    ],
    2
  ],
  $ = `unit`,
  pR = [1, Z, Pd, 0, [() => $j, 0]],
  mR = [1, Z, Xd, 0, [() => nM, { [K]: Hd }]],
  hR = [1, Z, Kf, 0, [() => sM, { [K]: k }]],
  gR = [1, Z, Rp, 0, () => fM],
  _R = [1, Z, zp, 0, () => mM],
  vR = [1, Z, Pp, 0, [() => wM, 0]],
  yR = [1, Z, kh, 0, () => $M],
  bR = [1, Z, gh, 0, () => eN],
  xR = [1, Z, cg, 0, [0, { [K]: ug }]],
  SR = [1, Z, _g, 0, () => gN],
  CR = [1, Z, Og, 0, () => SN],
  wR = [1, Z, Ng, 0, [() => RP, { [K]: Pv }]],
  TR = [1, Z, Dy, 0, [() => JP, 0]],
  ER = [1, Z, Jv, 0, [() => XP, 0]],
  DR = [1, Z, fy, 0, [0, { [K]: Ag }]],
  OR = [1, Z, Db, 0, [() => uF, 0]],
  kR = [1, Z, ax, 0, [() => fF, 0]],
  AR = [1, Z, px, 0, [() => YF, 0]],
  jR = [1, Z, jx, 0, () => XF],
  MR = [1, Z, rS, 0, () => QF],
  NR = [1, Z, hS, 0, () => nI],
  PR = [1, Z, AS, 0, [() => tI, 0]],
  FR = [1, Z, US, 0, [() => cI, 0]],
  IR = [1, Z, dS, 0, () => pI],
  LR = [1, Z, dw, 0, () => hI],
  RR = [1, Z, LC, 0, () => sI],
  zR = [1, Z, Tw, 0, [() => nL, 0]],
  BR = [1, Z, rT, 0, [0, { [K]: I }]],
  VR = [1, Z, dT, 0, [() => dL, 0]],
  HR = [1, Z, aT, 0, [() => wL, { [K]: mT }]],
  UR = [1, Z, bE, 0, [() => FL, 0]],
  WR = [1, Z, eD, 0, [() => qL, { [K]: tD }]],
  GR = [1, Z, UE, 0, [() => YL, { [K]: Pv }]],
  KR = [1, Z, GE, 0, () => ZL],
  qR = [1, Z, RE, 0, [() => QL, 0]],
  JR = [1, Z, KE, 0, () => $L],
  YR = [1, Z, xD, 0, [() => UF, { [K]: yx }]],
  XR = [4, Z, Wd, 0, [I, tD, Cf], [0, () => qL, [() => Qj, 0]]],
  ZR = [4, Z, bx, 0, [I, tD, uf, Cf], [0, () => qL, 0, [() => JF, 0]]],
  QR = [4, Z, fS, 0, [hE], [[() => VL, { [K]: qT }]]],
  $R = [
    4,
    Z,
    eE,
    { [kO]: 1 },
    [wT, kE, vw, Em, gg],
    [[() => iL, 0], [() => WL, 0], [() => yI, 0], () => vM, () => hN]
  ],
  ez = [
    9,
    Z,
    $d,
    { [B]: [`DELETE`, `/{Key+}?x-id=AbortMultipartUpload`, 204] },
    () => Jj,
    () => qj
  ],
  tz = [9, Z, Dp, { [B]: [`POST`, `/{Key+}`, 200] }, () => gM, () => hM],
  nz = [
    9,
    Z,
    Ap,
    { [B]: [`PUT`, `/{Key+}?x-id=CopyObject`, 200] },
    () => bM,
    () => yM
  ],
  rz = [9, Z, Yf, { [B]: [`PUT`, `/`, 200] }, () => kM, () => OM],
  iz = [
    9,
    Z,
    Zf,
    { [V]: `-`, [B]: [`POST`, `/?metadataConfiguration`, 200] },
    () => EM,
    () => $
  ],
  az = [
    9,
    Z,
    $f,
    { [V]: `-`, [B]: [`POST`, `/?metadataTable`, 200] },
    () => DM,
    () => $
  ],
  oz = [
    9,
    Z,
    Op,
    { [B]: [`POST`, `/{Key+}?uploads`, 200] },
    () => jM,
    () => AM
  ],
  sz = [9, Z, fm, { [B]: [`GET`, `/?session`, 200] }, () => NM, () => MM],
  cz = [9, Z, Am, { [B]: [`DELETE`, `/`, 204] }, () => XM, () => $],
  lz = [9, Z, jm, { [B]: [`DELETE`, `/?analytics`, 204] }, () => RM, () => $],
  uz = [9, Z, Nm, { [B]: [`DELETE`, `/?cors`, 204] }, () => zM, () => $],
  dz = [9, Z, Fm, { [B]: [`DELETE`, `/?encryption`, 204] }, () => BM, () => $],
  fz = [
    9,
    Z,
    zm,
    { [B]: [`DELETE`, `/?intelligent-tiering`, 204] },
    () => VM,
    () => $
  ],
  pz = [9, Z, Lm, { [B]: [`DELETE`, `/?inventory`, 204] }, () => HM, () => $],
  mz = [9, Z, Vm, { [B]: [`DELETE`, `/?lifecycle`, 204] }, () => UM, () => $],
  hz = [
    9,
    Z,
    Um,
    { [B]: [`DELETE`, `/?metadataConfiguration`, 204] },
    () => WM,
    () => $
  ],
  gz = [
    9,
    Z,
    qm,
    { [B]: [`DELETE`, `/?metadataTable`, 204] },
    () => GM,
    () => $
  ],
  _z = [9, Z, Km, { [B]: [`DELETE`, `/?metrics`, 204] }, () => KM, () => $],
  vz = [
    9,
    Z,
    Ym,
    { [B]: [`DELETE`, `/?ownershipControls`, 204] },
    () => qM,
    () => $
  ],
  yz = [9, Z, Zm, { [B]: [`DELETE`, `/?policy`, 204] }, () => JM, () => $],
  bz = [9, Z, th, { [B]: [`DELETE`, `/?replication`, 204] }, () => YM, () => $],
  xz = [9, Z, nh, { [B]: [`DELETE`, `/?tagging`, 204] }, () => ZM, () => $],
  Sz = [9, Z, ih, { [B]: [`DELETE`, `/?website`, 204] }, () => QM, () => $],
  Cz = [
    9,
    Z,
    Ah,
    { [B]: [`DELETE`, `/{Key+}?x-id=DeleteObject`, 204] },
    () => aN,
    () => iN
  ],
  wz = [
    9,
    Z,
    yh,
    { [B]: [`DELETE`, `/{Key+}?annotation`, 204] },
    () => rN,
    () => nN
  ],
  Tz = [
    9,
    Z,
    jh,
    { [V]: `-`, [B]: [`POST`, `/?delete`, 200] },
    () => sN,
    () => oN
  ],
  Ez = [
    9,
    Z,
    Eh,
    { [B]: [`DELETE`, `/{Key+}?tagging`, 204] },
    () => lN,
    () => cN
  ],
  Dz = [
    9,
    Z,
    Mh,
    { [B]: [`DELETE`, `/?publicAccessBlock`, 204] },
    () => uN,
    () => $
  ],
  Oz = [9, Z, Pg, { [B]: [`GET`, `/?abac`, 200] }, () => wN, () => CN],
  kz = [9, Z, Fg, { [B]: [`GET`, `/?accelerate`, 200] }, () => EN, () => TN],
  Az = [9, Z, Gg, { [B]: [`GET`, `/?acl`, 200] }, () => ON, () => DN],
  jz = [
    9,
    Z,
    Bg,
    { [B]: [`GET`, `/?analytics&x-id=GetBucketAnalyticsConfiguration`, 200] },
    () => AN,
    () => kN
  ],
  Mz = [9, Z, Kg, { [B]: [`GET`, `/?cors`, 200] }, () => MN, () => jN],
  Nz = [9, Z, Yg, { [B]: [`GET`, `/?encryption`, 200] }, () => PN, () => NN],
  Pz = [
    9,
    Z,
    t_,
    {
      [B]: [
        `GET`,
        `/?intelligent-tiering&x-id=GetBucketIntelligentTieringConfiguration`,
        200
      ]
    },
    () => IN,
    () => FN
  ],
  Fz = [
    9,
    Z,
    Qg,
    { [B]: [`GET`, `/?inventory&x-id=GetBucketInventoryConfiguration`, 200] },
    () => RN,
    () => LN
  ],
  Iz = [9, Z, a_, { [B]: [`GET`, `/?lifecycle`, 200] }, () => BN, () => zN],
  Lz = [9, Z, i_, { [B]: [`GET`, `/?location`, 200] }, () => HN, () => VN],
  Rz = [9, Z, f_, { [B]: [`GET`, `/?logging`, 200] }, () => WN, () => UN],
  zz = [
    9,
    Z,
    p_,
    { [B]: [`GET`, `/?metadataConfiguration`, 200] },
    () => KN,
    () => GN
  ],
  Bz = [9, Z, b_, { [B]: [`GET`, `/?metadataTable`, 200] }, () => YN, () => JN],
  Vz = [
    9,
    Z,
    y_,
    { [B]: [`GET`, `/?metrics&x-id=GetBucketMetricsConfiguration`, 200] },
    () => QN,
    () => ZN
  ],
  Hz = [9, Z, w_, { [B]: [`GET`, `/?notification`, 200] }, () => $N, () => $F],
  Uz = [
    9,
    Z,
    E_,
    { [B]: [`GET`, `/?ownershipControls`, 200] },
    () => tP,
    () => eP
  ],
  Wz = [9, Z, k_, { [B]: [`GET`, `/?policy`, 200] }, () => rP, () => nP],
  Gz = [9, Z, M_, { [B]: [`GET`, `/?policyStatus`, 200] }, () => aP, () => iP],
  Kz = [9, Z, F_, { [B]: [`GET`, `/?replication`, 200] }, () => sP, () => oP],
  qz = [
    9,
    Z,
    L_,
    { [B]: [`GET`, `/?requestPayment`, 200] },
    () => lP,
    () => cP
  ],
  Jz = [9, Z, V_, { [B]: [`GET`, `/?tagging`, 200] }, () => dP, () => uP],
  Yz = [9, Z, W_, { [B]: [`GET`, `/?versioning`, 200] }, () => pP, () => fP],
  Xz = [9, Z, q_, { [B]: [`GET`, `/?website`, 200] }, () => hP, () => mP],
  Zz = [
    9,
    Z,
    Q_,
    { [V]: `-`, [B]: [`GET`, `/{Key+}?x-id=GetObject`, 200] },
    () => OP,
    () => DP
  ],
  Qz = [9, Z, $_, { [B]: [`GET`, `/{Key+}?acl`, 200] }, () => _P, () => gP],
  $z = [
    9,
    Z,
    cv,
    {
      [V]: `-`,
      [B]: [`GET`, `/{Key+}?annotation&x-id=GetObjectAnnotation`, 200]
    },
    () => yP,
    () => vP
  ],
  eB = [
    9,
    Z,
    lv,
    { [B]: [`GET`, `/{Key+}?attributes`, 200] },
    () => SP,
    () => bP
  ],
  tB = [
    9,
    Z,
    pv,
    { [B]: [`GET`, `/{Key+}?legal-hold`, 200] },
    () => wP,
    () => CP
  ],
  nB = [9, Z, uv, { [B]: [`GET`, `/?object-lock`, 200] }, () => EP, () => TP],
  rB = [
    9,
    Z,
    bv,
    { [B]: [`GET`, `/{Key+}?retention`, 200] },
    () => AP,
    () => kP
  ],
  iB = [9, Z, xv, { [B]: [`GET`, `/{Key+}?tagging`, 200] }, () => MP, () => jP],
  aB = [9, Z, Ev, { [B]: [`GET`, `/{Key+}?torrent`, 200] }, () => PP, () => NP],
  oB = [
    9,
    Z,
    Dv,
    { [B]: [`GET`, `/?publicAccessBlock`, 200] },
    () => IP,
    () => FP
  ],
  sB = [9, Z, Iv, { [B]: [`HEAD`, `/`, 200] }, () => VP, () => BP],
  cB = [9, Z, Vv, { [B]: [`HEAD`, `/{Key+}`, 200] }, () => UP, () => HP],
  lB = [
    9,
    Z,
    nb,
    { [B]: [`GET`, `/?analytics&x-id=ListBucketAnalyticsConfigurations`, 200] },
    () => gF,
    () => hF
  ],
  uB = [
    9,
    Z,
    lb,
    {
      [B]: [
        `GET`,
        `/?intelligent-tiering&x-id=ListBucketIntelligentTieringConfigurations`,
        200
      ]
    },
    () => vF,
    () => _F
  ],
  dB = [
    9,
    Z,
    ob,
    { [B]: [`GET`, `/?inventory&x-id=ListBucketInventoryConfigurations`, 200] },
    () => bF,
    () => yF
  ],
  fB = [
    9,
    Z,
    fb,
    { [B]: [`GET`, `/?metrics&x-id=ListBucketMetricsConfigurations`, 200] },
    () => SF,
    () => xF
  ],
  pB = [
    9,
    Z,
    tb,
    { [B]: [`GET`, `/?x-id=ListBuckets`, 200] },
    () => wF,
    () => CF
  ],
  mB = [
    9,
    Z,
    bb,
    { [B]: [`GET`, `/?x-id=ListDirectoryBuckets`, 200] },
    () => EF,
    () => TF
  ],
  hB = [9, Z, Fb, { [B]: [`GET`, `/?uploads`, 200] }, () => OF, () => DF],
  gB = [
    9,
    Z,
    Vb,
    { [B]: [`GET`, `/{Key+}?annotation&x-id=ListObjectAnnotations`, 200] },
    () => AF,
    () => kF
  ],
  _B = [9, Z, Bb, { [B]: [`GET`, `/`, 200] }, () => MF, () => jF],
  vB = [9, Z, Kb, { [B]: [`GET`, `/?list-type=2`, 200] }, () => PF, () => NF],
  yB = [9, Z, Zb, { [B]: [`GET`, `/?versions`, 200] }, () => IF, () => FF],
  bB = [
    9,
    Z,
    Qb,
    { [B]: [`GET`, `/{Key+}?x-id=ListParts`, 200] },
    () => RF,
    () => LF
  ],
  xB = [9, Z, JS, { [V]: `-`, [B]: [`PUT`, `/?abac`, 200] }, () => xI, () => $],
  SB = [
    9,
    Z,
    YS,
    { [V]: `-`, [B]: [`PUT`, `/?accelerate`, 200] },
    () => SI,
    () => $
  ],
  CB = [9, Z, tC, { [V]: `-`, [B]: [`PUT`, `/?acl`, 200] }, () => CI, () => $],
  wB = [9, Z, QS, { [B]: [`PUT`, `/?analytics`, 200] }, () => wI, () => $],
  TB = [9, Z, nC, { [V]: `-`, [B]: [`PUT`, `/?cors`, 200] }, () => TI, () => $],
  EB = [
    9,
    Z,
    iC,
    { [V]: `-`, [B]: [`PUT`, `/?encryption`, 200] },
    () => EI,
    () => $
  ],
  DB = [
    9,
    Z,
    cC,
    { [B]: [`PUT`, `/?intelligent-tiering`, 200] },
    () => DI,
    () => $
  ],
  OB = [9, Z, oC, { [B]: [`PUT`, `/?inventory`, 200] }, () => OI, () => $],
  kB = [
    9,
    Z,
    dC,
    { [V]: `-`, [B]: [`PUT`, `/?lifecycle`, 200] },
    () => AI,
    () => kI
  ],
  AB = [
    9,
    Z,
    uC,
    { [V]: `-`, [B]: [`PUT`, `/?logging`, 200] },
    () => jI,
    () => $
  ],
  jB = [9, Z, hC, { [B]: [`PUT`, `/?metrics`, 200] }, () => MI, () => $],
  MB = [9, Z, _C, { [B]: [`PUT`, `/?notification`, 200] }, () => NI, () => $],
  NB = [
    9,
    Z,
    yC,
    { [V]: `-`, [B]: [`PUT`, `/?ownershipControls`, 200] },
    () => PI,
    () => $
  ],
  PB = [
    9,
    Z,
    xC,
    { [V]: `-`, [B]: [`PUT`, `/?policy`, 200] },
    () => FI,
    () => $
  ],
  FB = [
    9,
    Z,
    CC,
    { [V]: `-`, [B]: [`PUT`, `/?replication`, 200] },
    () => II,
    () => $
  ],
  IB = [
    9,
    Z,
    wC,
    { [V]: `-`, [B]: [`PUT`, `/?requestPayment`, 200] },
    () => LI,
    () => $
  ],
  LB = [
    9,
    Z,
    DC,
    { [V]: `-`, [B]: [`PUT`, `/?tagging`, 200] },
    () => RI,
    () => $
  ],
  RB = [
    9,
    Z,
    kC,
    { [V]: `-`, [B]: [`PUT`, `/?versioning`, 200] },
    () => zI,
    () => $
  ],
  zB = [
    9,
    Z,
    jC,
    { [V]: `-`, [B]: [`PUT`, `/?website`, 200] },
    () => BI,
    () => $
  ],
  BB = [
    9,
    Z,
    BC,
    { [V]: `-`, [B]: [`PUT`, `/{Key+}?x-id=PutObject`, 200] },
    () => XI,
    () => YI
  ],
  VB = [
    9,
    Z,
    VC,
    { [V]: `-`, [B]: [`PUT`, `/{Key+}?acl`, 200] },
    () => HI,
    () => VI
  ],
  HB = [
    9,
    Z,
    KC,
    { [V]: `-`, [B]: [`PUT`, `/{Key+}?annotation`, 200] },
    () => WI,
    () => UI
  ],
  UB = [
    9,
    Z,
    XC,
    { [V]: `-`, [B]: [`PUT`, `/{Key+}?legal-hold`, 200] },
    () => KI,
    () => GI
  ],
  WB = [
    9,
    Z,
    qC,
    { [V]: `-`, [B]: [`PUT`, `/?object-lock`, 200] },
    () => JI,
    () => qI
  ],
  GB = [
    9,
    Z,
    rw,
    { [V]: `-`, [B]: [`PUT`, `/{Key+}?retention`, 200] },
    () => QI,
    () => ZI
  ],
  KB = [
    9,
    Z,
    iw,
    { [V]: `-`, [B]: [`PUT`, `/{Key+}?tagging`, 200] },
    () => eL,
    () => $I
  ],
  qB = [
    9,
    Z,
    cw,
    { [V]: `-`, [B]: [`PUT`, `/?publicAccessBlock`, 200] },
    () => tL,
    () => $
  ],
  JB = [
    9,
    Z,
    Jw,
    { [B]: [`PUT`, `/{Key+}?renameObject`, 200] },
    () => cL,
    () => sL
  ],
  YB = [
    9,
    Z,
    eT,
    { [V]: `-`, [B]: [`POST`, `/{Key+}?restore`, 200] },
    () => xL,
    () => bL
  ],
  XB = [
    9,
    Z,
    $T,
    { [B]: [`POST`, `/{Key+}?select&select-type=2`, 200] },
    () => jL,
    () => AL
  ],
  ZB = [
    9,
    Z,
    pD,
    { [V]: `-`, [B]: [`PUT`, `/?metadataAnnotationTable`, 200] },
    () => eR,
    () => $
  ],
  QB = [
    9,
    Z,
    hD,
    { [V]: `-`, [B]: [`PUT`, `/?metadataInventoryTable`, 200] },
    () => tR,
    () => $
  ],
  $B = [
    9,
    Z,
    _D,
    { [V]: `-`, [B]: [`PUT`, `/?metadataJournalTable`, 200] },
    () => nR,
    () => $
  ],
  eV = [
    9,
    Z,
    CD,
    { [V]: `-`, [B]: [`PUT`, `/{Key+}?encryption`, 200] },
    () => rR,
    () => iR
  ],
  tV = [
    9,
    Z,
    ED,
    { [V]: `-`, [B]: [`PUT`, `/{Key+}?x-id=UploadPart`, 200] },
    () => cR,
    () => sR
  ],
  nV = [
    9,
    Z,
    DD,
    { [B]: [`PUT`, `/{Key+}?x-id=UploadPartCopy`, 200] },
    () => oR,
    () => aR
  ],
  rV = [
    9,
    Z,
    VD,
    {
      [tO]: [`{RequestRoute}.`],
      [B]: [`POST`, `/WriteGetObjectResponse`, 200]
    },
    () => fR,
    () => $
  ],
  iV = class extends w(Wu, E, `CreateSession`, sz) {},
  aV = {
    name: `@aws-sdk/client-s3`,
    version: `3.1177.0`,
    description: `AWS SDK for JavaScript S3 Client for Node.js, Browser and React Native`,
    homepage: `https://github.com/aws/aws-sdk-js-v3/tree/main/clients/client-s3`,
    license: `Apache-2.0`,
    author: {
      name: `AWS SDK for JavaScript Team`,
      url: `https://aws.amazon.com/sdk-for-javascript/`
    },
    repository: {
      type: `git`,
      url: `https://github.com/aws/aws-sdk-js-v3.git`,
      directory: `clients/client-s3`
    },
    files: [`dist-*/**`],
    sideEffects: !1,
    main: `./dist-cjs/index.js`,
    module: `./dist-es/index.js`,
    browser: { './dist-es/runtimeConfig': `./dist-es/runtimeConfig.browser` },
    types: `./dist-types/index.d.ts`,
    typesVersions: { '<4.5': { 'dist-types/*': [`dist-types/ts3.4/*`] } },
    'react-native': {
      './dist-es/runtimeConfig': `./dist-es/runtimeConfig.native`
    },
    scripts: {
      build: `concurrently 'yarn:build:types' 'yarn:build:es' && yarn build:cjs`,
      'build:cjs': `node ../../scripts/compilation/inline`,
      'build:es': `premove dist-es && tsc -p tsconfig.es.json`,
      'build:include:deps': `yarn g:turbo run build -F="$npm_package_name"`,
      'build:types': `premove dist-types && tsc -p tsconfig.types.json`,
      'build:types:downlevel': `downlevel-dts dist-types dist-types/ts3.4`,
      clean: `premove dist-cjs dist-es dist-types`,
      'extract:docs': `api-extractor run --local`,
      'generate:client': `node ../../scripts/generate-clients/single-service`,
      test: `yarn g:vitest run --passWithNoTests`,
      'test:watch': `yarn g:vitest watch --passWithNoTests`,
      'test:integration': `yarn g:vitest run --passWithNoTests -c vitest.config.integ.mts`,
      'test:integration:watch': `yarn g:vitest watch --passWithNoTests -c vitest.config.integ.mts`,
      'test:e2e': `yarn g:vitest run -c vitest.config.e2e.mts`,
      'test:e2e:watch': `yarn g:vitest watch -c vitest.config.e2e.mts`,
      'test:browser': `yarn g:vitest run -c vitest.config.browser.mts`,
      'test:browser:watch': `yarn g:vitest watch -c vitest.config.browser.mts`,
      'test:index': `tsc -p tsconfig.test.json && node ./test/index-objects.spec.mjs`
    },
    dependencies: {
      '@aws-sdk/checksums': `^3.1002.7`,
      '@aws-sdk/core': `^3.981.2`,
      '@aws-sdk/credential-provider-node': `^3.972.99`,
      '@aws-sdk/middleware-sdk-s3': `^3.972.92`,
      '@aws-sdk/signature-v4-multi-region': `^3.996.52`,
      '@aws-sdk/types': `^3.975.1`,
      '@smithy/core': `^3.41.1`,
      '@smithy/fetch-http-handler': `^5.8.1`,
      '@smithy/node-http-handler': `^4.14.2`,
      '@smithy/types': `^4.20.0`,
      tslib: `^2.6.2`
    },
    devDependencies: {
      '@aws-sdk/signature-v4-crt': `3.1177.0`,
      '@smithy/snapshot-testing': `^2.4.0`,
      '@tsconfig/node20': `20.1.8`,
      '@types/node': `^20.14.8`,
      concurrently: `7.0.0`,
      'downlevel-dts': `0.10.1`,
      premove: `4.0.0`,
      typescript: `~7.0.2`,
      vitest: `^4.0.17`
    },
    engines: { node: `>=20.0.0` }
  };
function oV(e, t) {
  return new Request(e, t);
}
function sV(e = 0) {
  let t;
  return {
    promise: new Promise((n, r) => {
      e &&
        (t = setTimeout(() => {
          let t = Error(`Request did not complete within ${e} ms`);
          (t.name = `TimeoutError`), r(t);
        }, e));
    }),
    cancel: () => clearTimeout(t)
  };
}
var cV = { supported: void 0 },
  lV = class e {
    config;
    configProvider;
    static create(t) {
      return typeof t?.handle == `function` ? t : new e(t);
    }
    constructor(e) {
      typeof e == `function`
        ? (this.configProvider = e().then((e) => e || {}))
        : ((this.config = e ?? {}),
          (this.configProvider = Promise.resolve(this.config))),
        cV.supported === void 0 &&
          (cV.supported =
            typeof Request < `u` && `keepalive` in oV(`https://[::1]`));
    }
    destroy() {}
    async handle(e, { abortSignal: t, requestTimeout: n } = {}) {
      this.config ||= await this.configProvider;
      let r = n ?? this.config.requestTimeout,
        i = this.config.keepAlive === !0,
        a = this.config.credentials,
        o = this.config.customFetch ?? fetch;
      if (t?.aborted) {
        let e = uV(t);
        return Promise.reject(e);
      }
      let s = e.path,
        c = d(e.query || {});
      c && (s += `?${c}`), e.fragment && (s += `#${e.fragment}`);
      let l = ``;
      (e.username != null || e.password != null) &&
        (l = `${e.username ?? ``}:${e.password ?? ``}@`);
      let { port: u, method: f } = e,
        p = `${e.protocol}//${l}${e.hostname}${u ? `:${u}` : ``}${s}`,
        m = f === `GET` || f === `HEAD` ? void 0 : e.body,
        h = {
          body: m,
          headers: new Headers(e.headers),
          method: f,
          credentials: a
        };
      this.config?.cache && (h.cache = this.config.cache),
        m && (h.duplex = `half`),
        typeof AbortController < `u` && (h.signal = t),
        cV.supported && (h.keepalive = i),
        typeof this.config.requestInit == `function` &&
          Object.assign(h, this.config.requestInit(e));
      let ee = () => {},
        g = sV(r),
        te = [
          o(oV(p, h)).then((e) => {
            let t = e.headers,
              n = {};
            for (let e of t.entries()) n[e[0]] = e[1];
            return e.body == null
              ? e
                  .blob()
                  .then((t) => ({
                    response: new Se({
                      headers: n,
                      reason: e.statusText,
                      statusCode: e.status,
                      body: t
                    })
                  }))
              : {
                  response: new Se({
                    headers: n,
                    reason: e.statusText,
                    statusCode: e.status,
                    body: e.body
                  })
                };
          }),
          g.promise
        ];
      return (
        t &&
          te.push(
            new Promise((e, n) => {
              let r = () => {
                n(uV(t));
              };
              if (typeof t.addEventListener == `function`) {
                let e = t;
                e.addEventListener(`abort`, r, { once: !0 }),
                  (ee = () => e.removeEventListener(`abort`, r));
              } else t.onabort = r;
            })
          ),
        Promise.race(te).finally(() => {
          g.cancel(), ee();
        })
      );
    }
    updateHttpClientConfig(e, t) {
      (this.config = void 0),
        (this.configProvider = this.configProvider.then(
          (n) => ((n[e] = t), n)
        ));
    }
    httpHandlerConfigs() {
      return this.config ?? {};
    }
  };
function uV(e) {
  let t = e && typeof e == `object` && `reason` in e ? e.reason : void 0;
  if (t) {
    if (t instanceof Error) {
      let e = Error(`Request aborted`);
      return (e.name = `AbortError`), (e.cause = t), e;
    }
    let e = Error(String(t));
    return (e.name = `AbortError`), e;
  }
  let n = Error(`Request aborted`);
  return (n.name = `AbortError`), n;
}
var dV = 64,
  fV = 20,
  pV = new Int32Array([
    1732584193, 4023233417, 2562383102, 271733878, 3285377520
  ]),
  mV = new Int32Array([1518500249, 1859775393, 2400959708, 3395469782]),
  hV = class e {
    digestLength = fV;
    state = Int32Array.from(pV);
    w;
    buffer = new Uint8Array(dV);
    bufferLength = 0;
    bytesHashed = 0;
    finished = !1;
    inner;
    outer;
    constructor(t) {
      if (t) {
        let n = e.normalizeKey(t);
        (this.inner = new e()), (this.outer = new e());
        let r = new Uint8Array(128);
        for (let e = 0; e < dV; ++e)
          (r[e] = 54 ^ n[e]), (r[e + dV] = 92 ^ n[e]);
        this.inner.update(r.subarray(0, dV)), this.outer.update(r.subarray(dV));
      }
    }
    update(e) {
      if (this.finished)
        throw Error(`Attempted to update an already finished HMAC.`);
      if (this.inner) {
        this.inner.update(e);
        return;
      }
      let t = 0,
        { length: n } = e;
      if (((this.bytesHashed += n), this.bufferLength > 0)) {
        for (; n > 0 && this.bufferLength < dV; )
          (this.buffer[this.bufferLength++] = e[t++]), --n;
        this.bufferLength === dV &&
          (this.hashBuffer(this.buffer, 0), (this.bufferLength = 0));
      }
      for (; n >= dV; ) this.hashBuffer(e, t), (t += dV), (n -= dV);
      for (; n > 0; ) (this.buffer[this.bufferLength++] = e[t++]), --n;
    }
    async digest() {
      if (this.inner && this.outer) {
        if (this.finished)
          throw Error(`Attempted to digest an already finished HMAC.`);
        this.finished = !0;
        let e = this.inner.digestSync();
        return this.outer.update(e), this.outer.digestSync();
      }
      return this.digestSync();
    }
    reset() {
      (this.state = Int32Array.from(pV)),
        (this.buffer = new Uint8Array(dV)),
        (this.bufferLength = 0),
        (this.bytesHashed = 0);
    }
    digestSync() {
      let e = this.state.slice(),
        t = this.buffer.slice(),
        n = this.bufferLength,
        r = (this.bytesHashed / 536870912) | 0,
        i = this.bytesHashed << 3;
      if (((t[n++] = 128), n > 56)) {
        for (let e = n; e < dV; ++e) t[e] = 0;
        this.hashBufferWith(e, t, 0), (n = 0);
      }
      for (let e = n; e < 56; ++e) t[e] = 0;
      let a = new DataView(t.buffer, t.byteOffset, dV);
      a.setUint32(56, r, !1),
        a.setUint32(60, i, !1),
        this.hashBufferWith(e, t, 0);
      let o = new Uint8Array(fV);
      return (
        (o[0] = (e[0] >>> 24) & 255),
        (o[1] = (e[0] >>> 16) & 255),
        (o[2] = (e[0] >>> 8) & 255),
        (o[3] = e[0] & 255),
        (o[4] = (e[1] >>> 24) & 255),
        (o[5] = (e[1] >>> 16) & 255),
        (o[6] = (e[1] >>> 8) & 255),
        (o[7] = e[1] & 255),
        (o[8] = (e[2] >>> 24) & 255),
        (o[9] = (e[2] >>> 16) & 255),
        (o[10] = (e[2] >>> 8) & 255),
        (o[11] = e[2] & 255),
        (o[12] = (e[3] >>> 24) & 255),
        (o[13] = (e[3] >>> 16) & 255),
        (o[14] = (e[3] >>> 8) & 255),
        (o[15] = e[3] & 255),
        (o[16] = (e[4] >>> 24) & 255),
        (o[17] = (e[4] >>> 16) & 255),
        (o[18] = (e[4] >>> 8) & 255),
        (o[19] = e[4] & 255),
        o
      );
    }
    static normalizeKey(t) {
      let n = m(t);
      if (n.byteLength > dV) {
        let t = new e();
        t.update(n);
        let r = t.digestSync(),
          i = new Uint8Array(dV);
        return i.set(r), i;
      }
      let r = new Uint8Array(dV);
      return r.set(n), r;
    }
    hashBuffer(e, t) {
      this.hashBufferWith(this.state, e, t);
    }
    hashBufferWith(e, t, n) {
      let r = (this.w ??= new Int32Array(80)),
        i = e[0],
        a = e[1],
        o = e[2],
        s = e[3],
        c = e[4];
      for (let e = 0; e < 16; ++e)
        r[e] =
          ((t[n + e * 4] & 255) << 24) |
          ((t[n + e * 4 + 1] & 255) << 16) |
          ((t[n + e * 4 + 2] & 255) << 8) |
          (t[n + e * 4 + 3] & 255);
      for (let e = 16; e < 80; ++e) {
        let t = r[e - 3] ^ r[e - 8] ^ r[e - 14] ^ r[e - 16];
        r[e] = (t << 1) | (t >>> 31);
      }
      for (let e = 0; e < 80; ++e) {
        let t = e < 20 ? 0 : e < 40 ? 1 : e < 60 ? 2 : 3,
          n =
            (((((i << 5) | (i >>> 27)) +
              (t === 0
                ? (a & o) ^ (~a & s)
                : t === 2
                  ? (a & o) ^ (a & s) ^ (o & s)
                  : a ^ o ^ s)) |
              0) +
              ((c + ((mV[t] + r[e]) | 0)) | 0)) |
            0;
        (c = s), (s = o), (o = (a << 30) | (a >>> 2)), (a = i), (i = n);
      }
      (e[0] = (e[0] + i) | 0),
        (e[1] = (e[1] + a) | 0),
        (e[2] = (e[2] + o) | 0),
        (e[3] = (e[3] + s) | 0),
        (e[4] = (e[4] + c) | 0);
    }
  },
  gV = (e) => ({
    apiVersion: `2006-03-01`,
    base64Decoder: e?.base64Decoder ?? me,
    base64Encoder: e?.base64Encoder ?? he,
    disableHostPrefix: e?.disableHostPrefix ?? !1,
    endpointProvider: e?.endpointProvider ?? Pu,
    extensions: e?.extensions ?? [],
    getAwsChunkedEncodingStream: e?.getAwsChunkedEncodingStream ?? bn,
    httpAuthSchemeProvider: e?.httpAuthSchemeProvider ?? Ru,
    httpAuthSchemes: e?.httpAuthSchemes ?? [
      {
        schemeId: `aws.auth#sigv4`,
        identityProvider: (e) => e.getIdentityProvider(`aws.auth#sigv4`),
        signer: new nl()
      },
      {
        schemeId: `aws.auth#sigv4a`,
        identityProvider: (e) => e.getIdentityProvider(`aws.auth#sigv4a`),
        signer: new rl()
      }
    ],
    logger: e?.logger ?? new ai(),
    md5: e?.md5 ?? go,
    protocol: e?.protocol ?? rc,
    protocolSettings: e?.protocolSettings ?? {
      defaultNamespace: `com.amazonaws.s3`,
      errorTypeRegistries: Lj,
      xmlNamespace: `http://s3.amazonaws.com/doc/2006-03-01/`,
      version: `2006-03-01`,
      serviceTarget: `AmazonS3`
    },
    sdkStreamMixin: e?.sdkStreamMixin ?? Tn,
    serviceId: e?.serviceId ?? `S3`,
    sha1: e?.sha1 ?? hV,
    sha256: e?.sha256 ?? Io,
    signerConstructor: e?.signerConstructor ?? p,
    signingEscapePath: e?.signingEscapePath ?? !1,
    urlParser: e?.urlParser ?? n,
    useArnRegion: e?.useArnRegion ?? void 0,
    utf8Decoder: e?.utf8Decoder ?? h,
    utf8Encoder: e?.utf8Encoder ?? _e
  }),
  _V = (e) => {
    let t = Wa(e),
      n = () => t().then(Xr),
      r = gV(e);
    return {
      ...r,
      ...e,
      runtime: `browser`,
      defaultsMode: t,
      bodyLengthChecker: e?.bodyLengthChecker ?? Dt,
      credentialDefaultProvider:
        e?.credentialDefaultProvider ??
        ((e) => () => Promise.reject(Error(`Credential is missing`))),
      defaultUserAgentProvider:
        e?.defaultUserAgentProvider ??
        ja({ serviceId: r.serviceId, clientVersion: aV.version }),
      eventStreamSerdeProvider: e?.eventStreamSerdeProvider ?? Kc,
      maxAttempts: e?.maxAttempts ?? 3,
      region: e?.region ?? Dr(`Region is missing`),
      requestHandler: lV.create(e?.requestHandler ?? n),
      retryMode: e?.retryMode ?? (async () => (await n()).retryMode || pa),
      streamCollector: e?.streamCollector ?? xn,
      streamHasher: e?.streamHasher ?? ho,
      useDualstackEndpoint:
        e?.useDualstackEndpoint ?? (() => Promise.resolve(!1)),
      useFipsEndpoint: e?.useFipsEndpoint ?? (() => Promise.resolve(!1))
    };
  },
  vV = (e) => {
    let t = e.httpAuthSchemes,
      n = e.httpAuthSchemeProvider,
      r = e.credentials;
    return {
      setHttpAuthScheme(e) {
        let n = t.findIndex((t) => t.schemeId === e.schemeId);
        n === -1 ? t.push(e) : t.splice(n, 1, e);
      },
      httpAuthSchemes() {
        return t;
      },
      setHttpAuthSchemeProvider(e) {
        n = e;
      },
      httpAuthSchemeProvider() {
        return n;
      },
      setCredentials(e) {
        r = e;
      },
      credentials() {
        return r;
      }
    };
  },
  yV = (e) => ({
    httpAuthSchemes: e.httpAuthSchemes(),
    httpAuthSchemeProvider: e.httpAuthSchemeProvider(),
    credentials: e.credentials()
  }),
  bV = (e, t) => {
    let n = Object.assign(Ka(e), ni(e), fr(e), vV(e));
    return (
      t.forEach((e) => e.configure(n)),
      Object.assign(e, qa(n), ri(n), pr(n), yV(n))
    );
  },
  xV = class extends Vr {
    config;
    constructor(...[e]) {
      let t = _V(e || {});
      super(t), (this.initConfig = t);
      let n = vr(Ha(_a(Qo(Ai(Bu(t)))))),
        r = bV(
          fs(zu(qc(f(n))), { session: [() => this, iV] }),
          e?.extensions || []
        );
      (this.config = r),
        this.middlewareStack.use(zn(this.config)),
        this.middlewareStack.use(Aa(this.config)),
        this.middlewareStack.use(va(this.config)),
        this.middlewareStack.use(_r(this.config)),
        this.middlewareStack.use(xr(this.config)),
        this.middlewareStack.use(li(this.config)),
        this.middlewareStack.use(ui(this.config)),
        this.middlewareStack.use(
          hi(this.config, {
            httpAuthSchemeParametersProvider: Fu,
            identityProviderConfigProvider: async (e) =>
              new Ti({
                'aws.auth#sigv4': e.credentials,
                'aws.auth#sigv4a': e.credentials
              })
          })
        ),
        this.middlewareStack.use(bi(this.config)),
        this.middlewareStack.use(Ls(this.config)),
        this.middlewareStack.use(oc(this.config)),
        this.middlewareStack.use(cs(this.config)),
        this.middlewareStack.use(bs(this.config)),
        this.middlewareStack.use(Ts(this.config));
    }
    destroy() {
      super.destroy();
    }
  },
  SV = class extends w(Vu, E, `AbortMultipartUpload`, ez) {},
  CV = class extends w(Vu, Xu, `CompleteMultipartUpload`, tz) {},
  wV = class extends w(Hu, Xu, `CopyObject`, nz) {},
  TV = class extends w(Uu, Zu, `CreateBucket`, rz) {},
  EV = class extends w(T, Qu, `CreateBucketMetadataConfiguration`, iz) {},
  DV = class extends w(T, Qu, `CreateBucketMetadataTableConfiguration`, az) {},
  OV = class extends w(Vu, Xu, `CreateMultipartUpload`, oz) {},
  kV = class extends w(T, D, `DeleteBucketAnalyticsConfiguration`, lz) {},
  AV = class extends w(T, D, `DeleteBucket`, cz) {},
  jV = class extends w(T, D, `DeleteBucketCors`, uz) {},
  MV = class extends w(T, D, `DeleteBucketEncryption`, dz) {},
  NV = class extends w(
    T,
    D,
    `DeleteBucketIntelligentTieringConfiguration`,
    fz
  ) {},
  PV = class extends w(T, D, `DeleteBucketInventoryConfiguration`, pz) {},
  FV = class extends w(T, D, `DeleteBucketLifecycle`, mz) {},
  IV = class extends w(T, D, `DeleteBucketMetadataConfiguration`, hz) {},
  LV = class extends w(T, D, `DeleteBucketMetadataTableConfiguration`, gz) {},
  RV = class extends w(T, D, `DeleteBucketMetricsConfiguration`, _z) {},
  zV = class extends w(T, D, `DeleteBucketOwnershipControls`, vz) {},
  BV = class extends w(T, D, `DeleteBucketPolicy`, yz) {},
  VV = class extends w(T, D, `DeleteBucketReplication`, bz) {},
  HV = class extends w(T, D, `DeleteBucketTagging`, xz) {},
  UV = class extends w(T, D, `DeleteBucketWebsite`, Sz) {},
  WV = class extends w(Gu, E, `DeleteObjectAnnotation`, wz) {},
  GV = class extends w(Vu, E, `DeleteObject`, Cz) {},
  KV = class extends w(Gu, $u, `DeleteObjects`, Tz) {},
  qV = class extends w(Gu, E, `DeleteObjectTagging`, Ez) {},
  JV = class extends w(T, D, `DeletePublicAccessBlock`, Dz) {},
  YV = class extends w(Gu, E, `GetBucketAbac`, Oz) {},
  XV = class extends w(T, E, `GetBucketAccelerateConfiguration`, kz) {},
  ZV = class extends w(T, E, `GetBucketAcl`, Az) {},
  QV = class extends w(T, E, `GetBucketAnalyticsConfiguration`, jz) {},
  $V = class extends w(T, E, `GetBucketCors`, Mz) {},
  eH = class extends w(T, E, `GetBucketEncryption`, Nz) {},
  tH = class extends w(T, E, `GetBucketIntelligentTieringConfiguration`, Pz) {},
  nH = class extends w(T, E, `GetBucketInventoryConfiguration`, Fz) {},
  rH = class extends w(T, E, `GetBucketLifecycleConfiguration`, Iz) {},
  iH = class extends w(T, E, `GetBucketLocation`, Lz) {},
  aH = class extends w(T, E, `GetBucketLogging`, Rz) {},
  oH = class extends w(T, E, `GetBucketMetadataConfiguration`, zz) {},
  sH = class extends w(T, E, `GetBucketMetadataTableConfiguration`, Bz) {},
  cH = class extends w(T, E, `GetBucketMetricsConfiguration`, Vz) {},
  lH = class extends w(T, E, `GetBucketNotificationConfiguration`, Hz) {},
  uH = class extends w(T, E, `GetBucketOwnershipControls`, Uz) {},
  dH = class extends w(T, D, `GetBucketPolicy`, Wz) {},
  fH = class extends w(T, E, `GetBucketPolicyStatus`, Gz) {},
  pH = class extends w(T, E, `GetBucketReplication`, Kz) {},
  mH = class extends w(T, E, `GetBucketRequestPayment`, qz) {},
  hH = class extends w(T, E, `GetBucketTagging`, Jz) {},
  gH = class extends w(T, E, `GetBucketVersioning`, Yz) {},
  _H = class extends w(T, E, `GetBucketWebsite`, Xz) {},
  vH = class extends w(Vu, E, `GetObjectAcl`, Qz) {},
  yH = class extends w(Vu, ed, `GetObjectAnnotation`, $z) {},
  bH = class extends w(Gu, Xu, `GetObjectAttributes`, eB) {},
  xH = class extends w(Vu, td, `GetObject`, Zz) {},
  SH = class extends w(Gu, E, `GetObjectLegalHold`, tB) {},
  CH = class extends w(Gu, E, `GetObjectLockConfiguration`, nB) {},
  wH = class extends w(Gu, E, `GetObjectRetention`, rB) {},
  TH = class extends w(Gu, E, `GetObjectTagging`, iB) {},
  EH = class extends w(Gu, D, `GetObjectTorrent`, aB) {},
  DH = class extends w(T, E, `GetPublicAccessBlock`, oB) {},
  OH = class extends w(Gu, E, `HeadBucket`, sB) {},
  kH = class extends w(Vu, nd, `HeadObject`, cB) {},
  AH = class extends w(T, E, `ListBucketAnalyticsConfigurations`, lB) {},
  jH = class extends w(
    T,
    E,
    `ListBucketIntelligentTieringConfigurations`,
    uB
  ) {},
  MH = class extends w(T, E, `ListBucketInventoryConfigurations`, dB) {},
  NH = class extends w(T, E, `ListBucketMetricsConfigurations`, fB) {},
  PH = class extends w(Ku, E, `ListBuckets`, pB) {},
  FH = class extends w(qu, E, `ListDirectoryBuckets`, mB) {},
  IH = class extends w(Ju, E, `ListMultipartUploads`, hB) {},
  LH = class extends w(Gu, E, `ListObjectAnnotations`, gB) {},
  RH = class extends w(Ju, E, `ListObjects`, _B) {},
  zH = class extends w(Ju, E, `ListObjectsV2`, vB) {},
  BH = class extends w(Ju, E, `ListObjectVersions`, yB) {},
  VH = class extends w(Vu, Xu, `ListParts`, bB) {},
  HH = class extends w(Gu, rd, `PutBucketAbac`, xB) {},
  UH = class extends w(T, rd, `PutBucketAccelerateConfiguration`, SB) {},
  WH = class extends w(T, Qu, `PutBucketAcl`, CB) {},
  GH = class extends w(T, D, `PutBucketAnalyticsConfiguration`, wB) {},
  KH = class extends w(T, Qu, `PutBucketCors`, TB) {},
  qH = class extends w(T, Qu, `PutBucketEncryption`, EB) {},
  JH = class extends w(T, D, `PutBucketIntelligentTieringConfiguration`, DB) {},
  YH = class extends w(T, D, `PutBucketInventoryConfiguration`, OB) {},
  XH = class extends w(T, $u, `PutBucketLifecycleConfiguration`, kB) {},
  ZH = class extends w(T, Qu, `PutBucketLogging`, AB) {},
  QH = class extends w(T, D, `PutBucketMetricsConfiguration`, jB) {},
  $H = class extends w(T, D, `PutBucketNotificationConfiguration`, MB) {},
  eU = class extends w(T, Qu, `PutBucketOwnershipControls`, NB) {},
  tU = class extends w(T, Qu, `PutBucketPolicy`, PB) {},
  nU = class extends w(T, Qu, `PutBucketReplication`, FB) {},
  rU = class extends w(T, Qu, `PutBucketRequestPayment`, IB) {},
  iU = class extends w(T, Qu, `PutBucketTagging`, LB) {},
  aU = class extends w(T, Qu, `PutBucketVersioning`, RB) {},
  oU = class extends w(T, Qu, `PutBucketWebsite`, zB) {},
  sU = class extends w(Vu, $u, `PutObjectAcl`, VB) {},
  cU = class extends w(Vu, id, `PutObjectAnnotation`, HB) {},
  lU = class extends w(Vu, ad, `PutObject`, BB) {},
  uU = class extends w(Gu, $u, `PutObjectLegalHold`, UB) {},
  dU = class extends w(Gu, $u, `PutObjectLockConfiguration`, WB) {},
  fU = class extends w(Gu, $u, `PutObjectRetention`, GB) {},
  pU = class extends w(Gu, $u, `PutObjectTagging`, KB) {},
  mU = class extends w(T, Qu, `PutPublicAccessBlock`, qB) {},
  hU = class extends w(Vu, E, `RenameObject`, JB) {},
  gU = class extends w(Gu, id, `RestoreObject`, YB) {},
  _U = class extends w(Gu, od, `SelectObjectContent`, XB) {},
  vU = class extends w(
    T,
    Qu,
    `UpdateBucketMetadataAnnotationTableConfiguration`,
    ZB
  ) {},
  yU = class extends w(
    T,
    Qu,
    `UpdateBucketMetadataInventoryTableConfiguration`,
    QB
  ) {},
  bU = class extends w(
    T,
    Qu,
    `UpdateBucketMetadataJournalTableConfiguration`,
    $B
  ) {},
  xU = class extends w(Gu, $u, `UpdateObjectEncryption`, eV) {},
  SU = class extends w(Vu, sd, `UploadPart`, tV) {},
  CU = class extends w(Wu, Xu, `UploadPartCopy`, nV) {},
  wU = class extends w(Yu, D, `WriteGetObjectResponse`, rV) {},
  TU = Ci(xV, PH, `ContinuationToken`, `ContinuationToken`, `MaxBuckets`),
  EU = Ci(
    xV,
    FH,
    `ContinuationToken`,
    `ContinuationToken`,
    `MaxDirectoryBuckets`
  ),
  DU = Ci(
    xV,
    LH,
    `ContinuationToken`,
    `NextContinuationToken`,
    `MaxAnnotationResults`
  ),
  OU = Ci(xV, zH, `ContinuationToken`, `NextContinuationToken`, `MaxKeys`),
  kU = Ci(xV, VH, `PartNumberMarker`, `NextPartNumberMarker`, `MaxParts`),
  AU = async (e, t) => {
    let n;
    try {
      return (n = await e.send(new OH(t))), { state: jr.SUCCESS, reason: n };
    } catch (e) {
      if (((n = e), e.name === `NotFound`))
        return { state: jr.RETRY, reason: n };
    }
    return { state: jr.RETRY, reason: n };
  },
  jU = async (e, t) => Br({ minDelay: 5, maxDelay: 120, ...e }, t, AU),
  MU = async (e, t) =>
    Mr(await Br({ minDelay: 5, maxDelay: 120, ...e }, t, AU)),
  NU = async (e, t) => {
    let n;
    try {
      n = await e.send(new OH(t));
    } catch (e) {
      if (((n = e), e.name === `NotFound`))
        return { state: jr.SUCCESS, reason: n };
    }
    return { state: jr.RETRY, reason: n };
  },
  PU = async (e, t) => Br({ minDelay: 5, maxDelay: 120, ...e }, t, NU),
  FU = async (e, t) =>
    Mr(await Br({ minDelay: 5, maxDelay: 120, ...e }, t, NU)),
  IU = async (e, t) => {
    let n;
    try {
      return (n = await e.send(new kH(t))), { state: jr.SUCCESS, reason: n };
    } catch (e) {
      if (((n = e), e.name === `NotFound`))
        return { state: jr.RETRY, reason: n };
    }
    return { state: jr.RETRY, reason: n };
  },
  LU = async (e, t) => Br({ minDelay: 5, maxDelay: 120, ...e }, t, IU),
  RU = async (e, t) =>
    Mr(await Br({ minDelay: 5, maxDelay: 120, ...e }, t, IU)),
  zU = async (e, t) => {
    let n;
    try {
      n = await e.send(new kH(t));
    } catch (e) {
      if (((n = e), e.name === `NotFound`))
        return { state: jr.SUCCESS, reason: n };
    }
    return { state: jr.RETRY, reason: n };
  },
  BU = async (e, t) => Br({ minDelay: 5, maxDelay: 120, ...e }, t, zU),
  VU = async (e, t) =>
    Mr(await Br({ minDelay: 5, maxDelay: 120, ...e }, t, zU)),
  HU = {
    AbortMultipartUploadCommand: SV,
    CompleteMultipartUploadCommand: CV,
    CopyObjectCommand: wV,
    CreateBucketCommand: TV,
    CreateBucketMetadataConfigurationCommand: EV,
    CreateBucketMetadataTableConfigurationCommand: DV,
    CreateMultipartUploadCommand: OV,
    CreateSessionCommand: iV,
    DeleteBucketCommand: AV,
    DeleteBucketAnalyticsConfigurationCommand: kV,
    DeleteBucketCorsCommand: jV,
    DeleteBucketEncryptionCommand: MV,
    DeleteBucketIntelligentTieringConfigurationCommand: NV,
    DeleteBucketInventoryConfigurationCommand: PV,
    DeleteBucketLifecycleCommand: FV,
    DeleteBucketMetadataConfigurationCommand: IV,
    DeleteBucketMetadataTableConfigurationCommand: LV,
    DeleteBucketMetricsConfigurationCommand: RV,
    DeleteBucketOwnershipControlsCommand: zV,
    DeleteBucketPolicyCommand: BV,
    DeleteBucketReplicationCommand: VV,
    DeleteBucketTaggingCommand: HV,
    DeleteBucketWebsiteCommand: UV,
    DeleteObjectCommand: GV,
    DeleteObjectAnnotationCommand: WV,
    DeleteObjectsCommand: KV,
    DeleteObjectTaggingCommand: qV,
    DeletePublicAccessBlockCommand: JV,
    GetBucketAbacCommand: YV,
    GetBucketAccelerateConfigurationCommand: XV,
    GetBucketAclCommand: ZV,
    GetBucketAnalyticsConfigurationCommand: QV,
    GetBucketCorsCommand: $V,
    GetBucketEncryptionCommand: eH,
    GetBucketIntelligentTieringConfigurationCommand: tH,
    GetBucketInventoryConfigurationCommand: nH,
    GetBucketLifecycleConfigurationCommand: rH,
    GetBucketLocationCommand: iH,
    GetBucketLoggingCommand: aH,
    GetBucketMetadataConfigurationCommand: oH,
    GetBucketMetadataTableConfigurationCommand: sH,
    GetBucketMetricsConfigurationCommand: cH,
    GetBucketNotificationConfigurationCommand: lH,
    GetBucketOwnershipControlsCommand: uH,
    GetBucketPolicyCommand: dH,
    GetBucketPolicyStatusCommand: fH,
    GetBucketReplicationCommand: pH,
    GetBucketRequestPaymentCommand: mH,
    GetBucketTaggingCommand: hH,
    GetBucketVersioningCommand: gH,
    GetBucketWebsiteCommand: _H,
    GetObjectCommand: xH,
    GetObjectAclCommand: vH,
    GetObjectAnnotationCommand: yH,
    GetObjectAttributesCommand: bH,
    GetObjectLegalHoldCommand: SH,
    GetObjectLockConfigurationCommand: CH,
    GetObjectRetentionCommand: wH,
    GetObjectTaggingCommand: TH,
    GetObjectTorrentCommand: EH,
    GetPublicAccessBlockCommand: DH,
    HeadBucketCommand: OH,
    HeadObjectCommand: kH,
    ListBucketAnalyticsConfigurationsCommand: AH,
    ListBucketIntelligentTieringConfigurationsCommand: jH,
    ListBucketInventoryConfigurationsCommand: MH,
    ListBucketMetricsConfigurationsCommand: NH,
    ListBucketsCommand: PH,
    ListDirectoryBucketsCommand: FH,
    ListMultipartUploadsCommand: IH,
    ListObjectAnnotationsCommand: LH,
    ListObjectsCommand: RH,
    ListObjectsV2Command: zH,
    ListObjectVersionsCommand: BH,
    ListPartsCommand: VH,
    PutBucketAbacCommand: HH,
    PutBucketAccelerateConfigurationCommand: UH,
    PutBucketAclCommand: WH,
    PutBucketAnalyticsConfigurationCommand: GH,
    PutBucketCorsCommand: KH,
    PutBucketEncryptionCommand: qH,
    PutBucketIntelligentTieringConfigurationCommand: JH,
    PutBucketInventoryConfigurationCommand: YH,
    PutBucketLifecycleConfigurationCommand: XH,
    PutBucketLoggingCommand: ZH,
    PutBucketMetricsConfigurationCommand: QH,
    PutBucketNotificationConfigurationCommand: $H,
    PutBucketOwnershipControlsCommand: eU,
    PutBucketPolicyCommand: tU,
    PutBucketReplicationCommand: nU,
    PutBucketRequestPaymentCommand: rU,
    PutBucketTaggingCommand: iU,
    PutBucketVersioningCommand: aU,
    PutBucketWebsiteCommand: oU,
    PutObjectCommand: lU,
    PutObjectAclCommand: sU,
    PutObjectAnnotationCommand: cU,
    PutObjectLegalHoldCommand: uU,
    PutObjectLockConfigurationCommand: dU,
    PutObjectRetentionCommand: fU,
    PutObjectTaggingCommand: pU,
    PutPublicAccessBlockCommand: mU,
    RenameObjectCommand: hU,
    RestoreObjectCommand: gU,
    SelectObjectContentCommand: _U,
    UpdateBucketMetadataAnnotationTableConfigurationCommand: vU,
    UpdateBucketMetadataInventoryTableConfigurationCommand: yU,
    UpdateBucketMetadataJournalTableConfigurationCommand: bU,
    UpdateObjectEncryptionCommand: xU,
    UploadPartCommand: SU,
    UploadPartCopyCommand: CU,
    WriteGetObjectResponseCommand: wU
  },
  UU = {
    paginateListBuckets: TU,
    paginateListDirectoryBuckets: EU,
    paginateListObjectAnnotations: DU,
    paginateListObjectsV2: OU,
    paginateListParts: kU
  },
  WU = {
    waitUntilBucketExists: MU,
    waitUntilBucketNotExists: FU,
    waitUntilObjectExists: RU,
    waitUntilObjectNotExists: VU
  },
  GU = class extends xV {};
qr(HU, GU, { paginators: UU, waiters: WU });
var KU = { Disabled: `Disabled`, Enabled: `Enabled` },
  qU = { requester: `requester` },
  JU = { requester: `requester` },
  YU = { Enabled: `Enabled`, Suspended: `Suspended` },
  XU = {
    AmazonCustomerByEmail: `AmazonCustomerByEmail`,
    CanonicalUser: `CanonicalUser`,
    Group: `Group`
  },
  ZU = {
    FULL_CONTROL: `FULL_CONTROL`,
    READ: `READ`,
    READ_ACP: `READ_ACP`,
    WRITE: `WRITE`,
    WRITE_ACP: `WRITE_ACP`
  },
  QU = { Destination: `Destination` },
  $U = { COMPOSITE: `COMPOSITE`, FULL_OBJECT: `FULL_OBJECT` },
  eW = {
    AES256: `AES256`,
    aws_backup: `aws:backup`,
    aws_fsx: `aws:fsx`,
    aws_kms: `aws:kms`,
    aws_kms_dsse: `aws:kms:dsse`
  },
  tW = {
    authenticated_read: `authenticated-read`,
    aws_exec_read: `aws-exec-read`,
    bucket_owner_full_control: `bucket-owner-full-control`,
    bucket_owner_read: `bucket-owner-read`,
    private: `private`,
    public_read: `public-read`,
    public_read_write: `public-read-write`
  },
  nW = { COPY: `COPY`, EXCLUDE: `EXCLUDE` },
  rW = {
    CRC32: `CRC32`,
    CRC32C: `CRC32C`,
    CRC64NVME: `CRC64NVME`,
    MD5: `MD5`,
    SHA1: `SHA1`,
    SHA256: `SHA256`,
    SHA512: `SHA512`,
    XXHASH128: `XXHASH128`,
    XXHASH3: `XXHASH3`,
    XXHASH64: `XXHASH64`
  },
  iW = { COPY: `COPY`, REPLACE: `REPLACE` },
  aW = { OFF: `OFF`, ON: `ON` },
  oW = { OFF: `OFF`, ON: `ON` },
  sW = { COMPLIANCE: `COMPLIANCE`, GOVERNANCE: `GOVERNANCE` },
  cW = {
    AWS_BACKUP_LOW_COST_WARM: `AWS_BACKUP_LOW_COST_WARM`,
    AWS_BACKUP_WARM: `AWS_BACKUP_WARM`,
    DEEP_ARCHIVE: `DEEP_ARCHIVE`,
    EXPRESS_ONEZONE: `EXPRESS_ONEZONE`,
    FSX_ONTAP: `FSX_ONTAP`,
    FSX_OPENZFS: `FSX_OPENZFS`,
    GLACIER: `GLACIER`,
    GLACIER_IR: `GLACIER_IR`,
    INTELLIGENT_TIERING: `INTELLIGENT_TIERING`,
    ONEZONE_IA: `ONEZONE_IA`,
    OUTPOSTS: `OUTPOSTS`,
    REDUCED_REDUNDANCY: `REDUCED_REDUNDANCY`,
    SNOW: `SNOW`,
    STANDARD: `STANDARD`,
    STANDARD_IA: `STANDARD_IA`
  },
  lW = { COPY: `COPY`, REPLACE: `REPLACE` },
  uW = {
    authenticated_read: `authenticated-read`,
    private: `private`,
    public_read: `public-read`,
    public_read_write: `public-read-write`
  },
  dW = { ACCOUNT_REGIONAL: `account-regional`, GLOBAL: `global` },
  fW = {
    SingleAvailabilityZone: `SingleAvailabilityZone`,
    SingleLocalZone: `SingleLocalZone`
  },
  pW = { Directory: `Directory` },
  mW = { AvailabilityZone: `AvailabilityZone`, LocalZone: `LocalZone` },
  hW = {
    EU: `EU`,
    af_south_1: `af-south-1`,
    ap_east_1: `ap-east-1`,
    ap_east_2: `ap-east-2`,
    ap_northeast_1: `ap-northeast-1`,
    ap_northeast_2: `ap-northeast-2`,
    ap_northeast_3: `ap-northeast-3`,
    ap_south_1: `ap-south-1`,
    ap_south_2: `ap-south-2`,
    ap_southeast_1: `ap-southeast-1`,
    ap_southeast_2: `ap-southeast-2`,
    ap_southeast_3: `ap-southeast-3`,
    ap_southeast_4: `ap-southeast-4`,
    ap_southeast_5: `ap-southeast-5`,
    ap_southeast_6: `ap-southeast-6`,
    ap_southeast_7: `ap-southeast-7`,
    ca_central_1: `ca-central-1`,
    ca_west_1: `ca-west-1`,
    cn_north_1: `cn-north-1`,
    cn_northwest_1: `cn-northwest-1`,
    eu_central_1: `eu-central-1`,
    eu_central_2: `eu-central-2`,
    eu_north_1: `eu-north-1`,
    eu_south_1: `eu-south-1`,
    eu_south_2: `eu-south-2`,
    eu_west_1: `eu-west-1`,
    eu_west_2: `eu-west-2`,
    eu_west_3: `eu-west-3`,
    il_central_1: `il-central-1`,
    me_central_1: `me-central-1`,
    me_south_1: `me-south-1`,
    mx_central_1: `mx-central-1`,
    sa_east_1: `sa-east-1`,
    us_east_2: `us-east-2`,
    us_gov_east_1: `us-gov-east-1`,
    us_gov_west_1: `us-gov-west-1`,
    us_west_1: `us-west-1`,
    us_west_2: `us-west-2`
  },
  gW = {
    BucketOwnerEnforced: `BucketOwnerEnforced`,
    BucketOwnerPreferred: `BucketOwnerPreferred`,
    ObjectWriter: `ObjectWriter`
  },
  _W = { DISABLED: `DISABLED`, ENABLED: `ENABLED` },
  vW = { AES256: `AES256`, aws_kms: `aws:kms` },
  yW = { DISABLED: `DISABLED`, ENABLED: `ENABLED` },
  bW = { DISABLED: `DISABLED`, ENABLED: `ENABLED` },
  xW = { ReadOnly: `ReadOnly`, ReadWrite: `ReadWrite` },
  SW = { CSV: `CSV` },
  CW = { V_1: `V_1` },
  wW = { NONE: `NONE`, SSE_C: `SSE-C` },
  TW = { Disabled: `Disabled`, Enabled: `Enabled` },
  EW = {
    ARCHIVE_ACCESS: `ARCHIVE_ACCESS`,
    DEEP_ARCHIVE_ACCESS: `DEEP_ARCHIVE_ACCESS`
  },
  DW = { CSV: `CSV`, ORC: `ORC`, Parquet: `Parquet` },
  OW = { All: `All`, Current: `Current` },
  kW = {
    BucketKeyStatus: `BucketKeyStatus`,
    ChecksumAlgorithm: `ChecksumAlgorithm`,
    ETag: `ETag`,
    EncryptionStatus: `EncryptionStatus`,
    IntelligentTieringAccessTier: `IntelligentTieringAccessTier`,
    IntelligentTieringReferenceDate: `IntelligentTieringReferenceDate`,
    IsMultipartUploaded: `IsMultipartUploaded`,
    LastModifiedDate: `LastModifiedDate`,
    LifecycleExpirationDate: `LifecycleExpirationDate`,
    ObjectAccessControlList: `ObjectAccessControlList`,
    ObjectLockEventHoldDuration: `ObjectLockEventHoldDuration`,
    ObjectLockEventHoldStatus: `ObjectLockEventHoldStatus`,
    ObjectLockLegalHoldStatus: `ObjectLockLegalHoldStatus`,
    ObjectLockMode: `ObjectLockMode`,
    ObjectLockRetainUntilDate: `ObjectLockRetainUntilDate`,
    ObjectOwner: `ObjectOwner`,
    ReplicationStatus: `ReplicationStatus`,
    Size: `Size`,
    StorageClass: `StorageClass`
  },
  AW = { Daily: `Daily`, Weekly: `Weekly` },
  jW = {
    DEEP_ARCHIVE: `DEEP_ARCHIVE`,
    GLACIER: `GLACIER`,
    GLACIER_IR: `GLACIER_IR`,
    INTELLIGENT_TIERING: `INTELLIGENT_TIERING`,
    ONEZONE_IA: `ONEZONE_IA`,
    STANDARD_IA: `STANDARD_IA`
  },
  MW = { Disabled: `Disabled`, Enabled: `Enabled` },
  NW = {
    all_storage_classes_128K: `all_storage_classes_128K`,
    varies_by_storage_class: `varies_by_storage_class`
  },
  PW = { FULL_CONTROL: `FULL_CONTROL`, READ: `READ`, WRITE: `WRITE` },
  FW = { DeliveryTime: `DeliveryTime`, EventTime: `EventTime` },
  IW = { aws: `aws`, customer: `customer` },
  LW = {
    s3_IntelligentTiering: `s3:IntelligentTiering`,
    s3_LifecycleExpiration_: `s3:LifecycleExpiration:*`,
    s3_LifecycleExpiration_Delete: `s3:LifecycleExpiration:Delete`,
    s3_LifecycleExpiration_DeleteMarkerCreated: `s3:LifecycleExpiration:DeleteMarkerCreated`,
    s3_LifecycleTransition: `s3:LifecycleTransition`,
    s3_ObjectAcl_Put: `s3:ObjectAcl:Put`,
    s3_ObjectAnnotation_: `s3:ObjectAnnotation:*`,
    s3_ObjectAnnotation_Delete: `s3:ObjectAnnotation:Delete`,
    s3_ObjectAnnotation_Put: `s3:ObjectAnnotation:Put`,
    s3_ObjectCreated_: `s3:ObjectCreated:*`,
    s3_ObjectCreated_CompleteMultipartUpload: `s3:ObjectCreated:CompleteMultipartUpload`,
    s3_ObjectCreated_Copy: `s3:ObjectCreated:Copy`,
    s3_ObjectCreated_Post: `s3:ObjectCreated:Post`,
    s3_ObjectCreated_Put: `s3:ObjectCreated:Put`,
    s3_ObjectRemoved_: `s3:ObjectRemoved:*`,
    s3_ObjectRemoved_Delete: `s3:ObjectRemoved:Delete`,
    s3_ObjectRemoved_DeleteMarkerCreated: `s3:ObjectRemoved:DeleteMarkerCreated`,
    s3_ObjectRestore_: `s3:ObjectRestore:*`,
    s3_ObjectRestore_Completed: `s3:ObjectRestore:Completed`,
    s3_ObjectRestore_Delete: `s3:ObjectRestore:Delete`,
    s3_ObjectRestore_Post: `s3:ObjectRestore:Post`,
    s3_ObjectRetention_Put: `s3:ObjectRetention:Put`,
    s3_ObjectTagging_: `s3:ObjectTagging:*`,
    s3_ObjectTagging_Delete: `s3:ObjectTagging:Delete`,
    s3_ObjectTagging_Put: `s3:ObjectTagging:Put`,
    s3_ReducedRedundancyLostObject: `s3:ReducedRedundancyLostObject`,
    s3_Replication_: `s3:Replication:*`,
    s3_Replication_OperationFailedReplication: `s3:Replication:OperationFailedReplication`,
    s3_Replication_OperationMissedThreshold: `s3:Replication:OperationMissedThreshold`,
    s3_Replication_OperationNotTracked: `s3:Replication:OperationNotTracked`,
    s3_Replication_OperationReplicatedAfterThreshold: `s3:Replication:OperationReplicatedAfterThreshold`
  },
  RW = { prefix: `prefix`, suffix: `suffix` },
  zW = { Disabled: `Disabled`, Enabled: `Enabled` },
  BW = { Disabled: `Disabled`, Enabled: `Enabled` },
  VW = { Disabled: `Disabled`, Enabled: `Enabled` },
  HW = { Disabled: `Disabled`, Enabled: `Enabled` },
  UW = { Disabled: `Disabled`, Enabled: `Enabled` },
  WW = { Disabled: `Disabled`, Enabled: `Enabled` },
  GW = { Disabled: `Disabled`, Enabled: `Enabled` },
  KW = { Disabled: `Disabled`, Enabled: `Enabled` },
  qW = { BucketOwner: `BucketOwner`, Requester: `Requester` },
  JW = { Disabled: `Disabled`, Enabled: `Enabled` },
  YW = { Enabled: `Enabled`, Suspended: `Suspended` },
  XW = { http: `http`, https: `https` },
  ZW = {
    COMPLETE: `COMPLETE`,
    COMPLETED: `COMPLETED`,
    FAILED: `FAILED`,
    PENDING: `PENDING`,
    REPLICA: `REPLICA`
  },
  QW = { ENABLED: `ENABLED` },
  $W = {
    CHECKSUM: `Checksum`,
    ETAG: `ETag`,
    OBJECT_PARTS: `ObjectParts`,
    OBJECT_SIZE: `ObjectSize`,
    STORAGE_CLASS: `StorageClass`
  },
  eG = { Enabled: `Enabled` },
  tG = { COMPLIANCE: `COMPLIANCE`, GOVERNANCE: `GOVERNANCE` },
  nG = {
    ARCHIVE_ACCESS: `ARCHIVE_ACCESS`,
    DEEP_ARCHIVE_ACCESS: `DEEP_ARCHIVE_ACCESS`
  },
  rG = { url: `url` },
  iG = {
    AWS_BACKUP_LOW_COST_WARM: `AWS_BACKUP_LOW_COST_WARM`,
    AWS_BACKUP_WARM: `AWS_BACKUP_WARM`,
    DEEP_ARCHIVE: `DEEP_ARCHIVE`,
    EXPRESS_ONEZONE: `EXPRESS_ONEZONE`,
    FSX_ONTAP: `FSX_ONTAP`,
    FSX_OPENZFS: `FSX_OPENZFS`,
    GLACIER: `GLACIER`,
    GLACIER_IR: `GLACIER_IR`,
    INTELLIGENT_TIERING: `INTELLIGENT_TIERING`,
    ONEZONE_IA: `ONEZONE_IA`,
    OUTPOSTS: `OUTPOSTS`,
    REDUCED_REDUNDANCY: `REDUCED_REDUNDANCY`,
    SNOW: `SNOW`,
    STANDARD: `STANDARD`,
    STANDARD_IA: `STANDARD_IA`
  },
  aG = { RESTORE_STATUS: `RestoreStatus` },
  oG = { STANDARD: `STANDARD` },
  sG = { Disabled: `Disabled`, Enabled: `Enabled` },
  cG = { Bulk: `Bulk`, Expedited: `Expedited`, Standard: `Standard` },
  lG = { SQL: `SQL` },
  uG = { BZIP2: `BZIP2`, GZIP: `GZIP`, NONE: `NONE` },
  dG = { IGNORE: `IGNORE`, NONE: `NONE`, USE: `USE` },
  fG = { DOCUMENT: `DOCUMENT`, LINES: `LINES` },
  pG = { ALWAYS: `ALWAYS`, ASNEEDED: `ASNEEDED` },
  mG = { SELECT: `SELECT` };
export {
  Gr as $Command,
  Gj as AbacStatus$,
  Kj as AbortIncompleteMultipartUpload$,
  ez as AbortMultipartUpload$,
  SV as AbortMultipartUploadCommand,
  qj as AbortMultipartUploadOutput$,
  Jj as AbortMultipartUploadRequest$,
  Yj as AccelerateConfiguration$,
  Xj as AccessControlPolicy$,
  Zj as AccessControlTranslation$,
  ld as AccessDenied,
  gj as AccessDenied$,
  Qj as AnalyticsAndOperator$,
  $j as AnalyticsConfiguration$,
  eM as AnalyticsExportDestination$,
  XR as AnalyticsFilter$,
  tM as AnalyticsS3BucketDestination$,
  SW as AnalyticsS3ExportFileFormat,
  _W as AnnotationConfigurationState,
  nW as AnnotationDirective,
  nM as AnnotationEntry$,
  Cd as AnnotationLimitExceeded,
  _j as AnnotationLimitExceeded$,
  wd as AnnotationNameTooLong,
  vj as AnnotationNameTooLong$,
  rM as AnnotationTableConfiguration$,
  iM as AnnotationTableConfigurationResult$,
  aM as AnnotationTableConfigurationUpdates$,
  nG as ArchiveStatus,
  oM as BlockedEncryptionTypes$,
  sM as Bucket$,
  KU as BucketAbacStatus,
  YU as BucketAccelerateStatus,
  dd as BucketAlreadyExists,
  yj as BucketAlreadyExists$,
  fd as BucketAlreadyOwnedByYou,
  bj as BucketAlreadyOwnedByYou$,
  uW as BucketCannedACL,
  cM as BucketInfo$,
  lM as BucketLifecycleConfiguration$,
  hW as BucketLocationConstraint,
  uM as BucketLoggingStatus$,
  PW as BucketLogsPermission,
  dW as BucketNamespace,
  pW as BucketType,
  YW as BucketVersioningStatus,
  CM as CORSConfiguration$,
  wM as CORSRule$,
  PM as CSVInput$,
  FM as CSVOutput$,
  dM as Checksum$,
  rW as ChecksumAlgorithm,
  QW as ChecksumMode,
  $U as ChecksumType,
  fM as CommonPrefix$,
  tz as CompleteMultipartUpload$,
  CV as CompleteMultipartUploadCommand,
  hM as CompleteMultipartUploadOutput$,
  gM as CompleteMultipartUploadRequest$,
  pM as CompletedMultipartUpload$,
  mM as CompletedPart$,
  uG as CompressionType,
  _M as Condition$,
  vM as ContinuationEvent$,
  nz as CopyObject$,
  wV as CopyObjectCommand,
  yM as CopyObjectOutput$,
  bM as CopyObjectRequest$,
  xM as CopyObjectResult$,
  SM as CopyPartResult$,
  rz as CreateBucket$,
  TV as CreateBucketCommand,
  TM as CreateBucketConfiguration$,
  iz as CreateBucketMetadataConfiguration$,
  EV as CreateBucketMetadataConfigurationCommand,
  EM as CreateBucketMetadataConfigurationRequest$,
  az as CreateBucketMetadataTableConfiguration$,
  DV as CreateBucketMetadataTableConfigurationCommand,
  DM as CreateBucketMetadataTableConfigurationRequest$,
  OM as CreateBucketOutput$,
  kM as CreateBucketRequest$,
  oz as CreateMultipartUpload$,
  OV as CreateMultipartUploadCommand,
  AM as CreateMultipartUploadOutput$,
  jM as CreateMultipartUploadRequest$,
  sz as CreateSession$,
  iV as CreateSessionCommand,
  MM as CreateSessionOutput$,
  NM as CreateSessionRequest$,
  fW as DataRedundancy,
  IM as DefaultRetention$,
  LM as Delete$,
  cz as DeleteBucket$,
  lz as DeleteBucketAnalyticsConfiguration$,
  kV as DeleteBucketAnalyticsConfigurationCommand,
  RM as DeleteBucketAnalyticsConfigurationRequest$,
  AV as DeleteBucketCommand,
  uz as DeleteBucketCors$,
  jV as DeleteBucketCorsCommand,
  zM as DeleteBucketCorsRequest$,
  dz as DeleteBucketEncryption$,
  MV as DeleteBucketEncryptionCommand,
  BM as DeleteBucketEncryptionRequest$,
  fz as DeleteBucketIntelligentTieringConfiguration$,
  NV as DeleteBucketIntelligentTieringConfigurationCommand,
  VM as DeleteBucketIntelligentTieringConfigurationRequest$,
  pz as DeleteBucketInventoryConfiguration$,
  PV as DeleteBucketInventoryConfigurationCommand,
  HM as DeleteBucketInventoryConfigurationRequest$,
  mz as DeleteBucketLifecycle$,
  FV as DeleteBucketLifecycleCommand,
  UM as DeleteBucketLifecycleRequest$,
  hz as DeleteBucketMetadataConfiguration$,
  IV as DeleteBucketMetadataConfigurationCommand,
  WM as DeleteBucketMetadataConfigurationRequest$,
  gz as DeleteBucketMetadataTableConfiguration$,
  LV as DeleteBucketMetadataTableConfigurationCommand,
  GM as DeleteBucketMetadataTableConfigurationRequest$,
  _z as DeleteBucketMetricsConfiguration$,
  RV as DeleteBucketMetricsConfigurationCommand,
  KM as DeleteBucketMetricsConfigurationRequest$,
  vz as DeleteBucketOwnershipControls$,
  zV as DeleteBucketOwnershipControlsCommand,
  qM as DeleteBucketOwnershipControlsRequest$,
  yz as DeleteBucketPolicy$,
  BV as DeleteBucketPolicyCommand,
  JM as DeleteBucketPolicyRequest$,
  bz as DeleteBucketReplication$,
  VV as DeleteBucketReplicationCommand,
  YM as DeleteBucketReplicationRequest$,
  XM as DeleteBucketRequest$,
  xz as DeleteBucketTagging$,
  HV as DeleteBucketTaggingCommand,
  ZM as DeleteBucketTaggingRequest$,
  Sz as DeleteBucketWebsite$,
  UV as DeleteBucketWebsiteCommand,
  QM as DeleteBucketWebsiteRequest$,
  eN as DeleteMarkerEntry$,
  tN as DeleteMarkerReplication$,
  zW as DeleteMarkerReplicationStatus,
  Cz as DeleteObject$,
  wz as DeleteObjectAnnotation$,
  WV as DeleteObjectAnnotationCommand,
  nN as DeleteObjectAnnotationOutput$,
  rN as DeleteObjectAnnotationRequest$,
  GV as DeleteObjectCommand,
  iN as DeleteObjectOutput$,
  aN as DeleteObjectRequest$,
  Ez as DeleteObjectTagging$,
  qV as DeleteObjectTaggingCommand,
  cN as DeleteObjectTaggingOutput$,
  lN as DeleteObjectTaggingRequest$,
  Tz as DeleteObjects$,
  KV as DeleteObjectsCommand,
  oN as DeleteObjectsOutput$,
  sN as DeleteObjectsRequest$,
  Dz as DeletePublicAccessBlock$,
  JV as DeletePublicAccessBlockCommand,
  uN as DeletePublicAccessBlockRequest$,
  $M as DeletedObject$,
  dN as Destination$,
  fN as DestinationResult$,
  rG as EncodingType,
  pN as Encryption$,
  mN as EncryptionConfiguration$,
  wW as EncryptionType,
  yd as EncryptionTypeMismatch,
  xj as EncryptionTypeMismatch$,
  hN as EndEvent$,
  _N as ErrorDetails$,
  vN as ErrorDocument$,
  LW as Event,
  yN as EventBridgeConfiguration$,
  bN as EventHoldDuration$,
  xN as ExistingObjectReplication$,
  UW as ExistingObjectReplicationStatus,
  bW as ExpirationState,
  MW as ExpirationStatus,
  lG as ExpressionType,
  dG as FileHeaderInfo,
  SN as FilterRule$,
  RW as FilterRuleName,
  Oz as GetBucketAbac$,
  YV as GetBucketAbacCommand,
  CN as GetBucketAbacOutput$,
  wN as GetBucketAbacRequest$,
  kz as GetBucketAccelerateConfiguration$,
  XV as GetBucketAccelerateConfigurationCommand,
  TN as GetBucketAccelerateConfigurationOutput$,
  EN as GetBucketAccelerateConfigurationRequest$,
  Az as GetBucketAcl$,
  ZV as GetBucketAclCommand,
  DN as GetBucketAclOutput$,
  ON as GetBucketAclRequest$,
  jz as GetBucketAnalyticsConfiguration$,
  QV as GetBucketAnalyticsConfigurationCommand,
  kN as GetBucketAnalyticsConfigurationOutput$,
  AN as GetBucketAnalyticsConfigurationRequest$,
  Mz as GetBucketCors$,
  $V as GetBucketCorsCommand,
  jN as GetBucketCorsOutput$,
  MN as GetBucketCorsRequest$,
  Nz as GetBucketEncryption$,
  eH as GetBucketEncryptionCommand,
  NN as GetBucketEncryptionOutput$,
  PN as GetBucketEncryptionRequest$,
  Pz as GetBucketIntelligentTieringConfiguration$,
  tH as GetBucketIntelligentTieringConfigurationCommand,
  FN as GetBucketIntelligentTieringConfigurationOutput$,
  IN as GetBucketIntelligentTieringConfigurationRequest$,
  Fz as GetBucketInventoryConfiguration$,
  nH as GetBucketInventoryConfigurationCommand,
  LN as GetBucketInventoryConfigurationOutput$,
  RN as GetBucketInventoryConfigurationRequest$,
  Iz as GetBucketLifecycleConfiguration$,
  rH as GetBucketLifecycleConfigurationCommand,
  zN as GetBucketLifecycleConfigurationOutput$,
  BN as GetBucketLifecycleConfigurationRequest$,
  Lz as GetBucketLocation$,
  iH as GetBucketLocationCommand,
  VN as GetBucketLocationOutput$,
  HN as GetBucketLocationRequest$,
  Rz as GetBucketLogging$,
  aH as GetBucketLoggingCommand,
  UN as GetBucketLoggingOutput$,
  WN as GetBucketLoggingRequest$,
  zz as GetBucketMetadataConfiguration$,
  oH as GetBucketMetadataConfigurationCommand,
  GN as GetBucketMetadataConfigurationOutput$,
  KN as GetBucketMetadataConfigurationRequest$,
  qN as GetBucketMetadataConfigurationResult$,
  Bz as GetBucketMetadataTableConfiguration$,
  sH as GetBucketMetadataTableConfigurationCommand,
  JN as GetBucketMetadataTableConfigurationOutput$,
  YN as GetBucketMetadataTableConfigurationRequest$,
  XN as GetBucketMetadataTableConfigurationResult$,
  Vz as GetBucketMetricsConfiguration$,
  cH as GetBucketMetricsConfigurationCommand,
  ZN as GetBucketMetricsConfigurationOutput$,
  QN as GetBucketMetricsConfigurationRequest$,
  Hz as GetBucketNotificationConfiguration$,
  lH as GetBucketNotificationConfigurationCommand,
  $N as GetBucketNotificationConfigurationRequest$,
  Uz as GetBucketOwnershipControls$,
  uH as GetBucketOwnershipControlsCommand,
  eP as GetBucketOwnershipControlsOutput$,
  tP as GetBucketOwnershipControlsRequest$,
  Wz as GetBucketPolicy$,
  dH as GetBucketPolicyCommand,
  nP as GetBucketPolicyOutput$,
  rP as GetBucketPolicyRequest$,
  Gz as GetBucketPolicyStatus$,
  fH as GetBucketPolicyStatusCommand,
  iP as GetBucketPolicyStatusOutput$,
  aP as GetBucketPolicyStatusRequest$,
  Kz as GetBucketReplication$,
  pH as GetBucketReplicationCommand,
  oP as GetBucketReplicationOutput$,
  sP as GetBucketReplicationRequest$,
  qz as GetBucketRequestPayment$,
  mH as GetBucketRequestPaymentCommand,
  cP as GetBucketRequestPaymentOutput$,
  lP as GetBucketRequestPaymentRequest$,
  Jz as GetBucketTagging$,
  hH as GetBucketTaggingCommand,
  uP as GetBucketTaggingOutput$,
  dP as GetBucketTaggingRequest$,
  Yz as GetBucketVersioning$,
  gH as GetBucketVersioningCommand,
  fP as GetBucketVersioningOutput$,
  pP as GetBucketVersioningRequest$,
  Xz as GetBucketWebsite$,
  _H as GetBucketWebsiteCommand,
  mP as GetBucketWebsiteOutput$,
  hP as GetBucketWebsiteRequest$,
  Zz as GetObject$,
  Qz as GetObjectAcl$,
  vH as GetObjectAclCommand,
  gP as GetObjectAclOutput$,
  _P as GetObjectAclRequest$,
  $z as GetObjectAnnotation$,
  yH as GetObjectAnnotationCommand,
  vP as GetObjectAnnotationOutput$,
  yP as GetObjectAnnotationRequest$,
  eB as GetObjectAttributes$,
  bH as GetObjectAttributesCommand,
  bP as GetObjectAttributesOutput$,
  xP as GetObjectAttributesParts$,
  SP as GetObjectAttributesRequest$,
  xH as GetObjectCommand,
  tB as GetObjectLegalHold$,
  SH as GetObjectLegalHoldCommand,
  CP as GetObjectLegalHoldOutput$,
  wP as GetObjectLegalHoldRequest$,
  nB as GetObjectLockConfiguration$,
  CH as GetObjectLockConfigurationCommand,
  TP as GetObjectLockConfigurationOutput$,
  EP as GetObjectLockConfigurationRequest$,
  DP as GetObjectOutput$,
  OP as GetObjectRequest$,
  rB as GetObjectRetention$,
  wH as GetObjectRetentionCommand,
  kP as GetObjectRetentionOutput$,
  AP as GetObjectRetentionRequest$,
  iB as GetObjectTagging$,
  TH as GetObjectTaggingCommand,
  jP as GetObjectTaggingOutput$,
  MP as GetObjectTaggingRequest$,
  aB as GetObjectTorrent$,
  EH as GetObjectTorrentCommand,
  NP as GetObjectTorrentOutput$,
  PP as GetObjectTorrentRequest$,
  oB as GetPublicAccessBlock$,
  DH as GetPublicAccessBlockCommand,
  FP as GetPublicAccessBlockOutput$,
  IP as GetPublicAccessBlockRequest$,
  LP as GlacierJobParameters$,
  RP as Grant$,
  zP as Grantee$,
  sB as HeadBucket$,
  OH as HeadBucketCommand,
  BP as HeadBucketOutput$,
  VP as HeadBucketRequest$,
  cB as HeadObject$,
  kH as HeadObjectCommand,
  HP as HeadObjectOutput$,
  UP as HeadObjectRequest$,
  Dd as IdempotencyParameterMismatch,
  Sj as IdempotencyParameterMismatch$,
  WP as IndexDocument$,
  GP as Initiator$,
  KP as InputSerialization$,
  EW as IntelligentTieringAccessTier,
  qP as IntelligentTieringAndOperator$,
  JP as IntelligentTieringConfiguration$,
  YP as IntelligentTieringFilter$,
  TW as IntelligentTieringStatus,
  Td as InvalidAnnotationName,
  Cj as InvalidAnnotationName$,
  hd as InvalidObjectState,
  wj as InvalidObjectState$,
  vd as InvalidPrefix,
  Tj as InvalidPrefix$,
  bd as InvalidRequest,
  Ej as InvalidRequest$,
  xd as InvalidWriteOffset,
  Dj as InvalidWriteOffset$,
  XP as InventoryConfiguration$,
  yW as InventoryConfigurationState,
  ZP as InventoryDestination$,
  QP as InventoryEncryption$,
  $P as InventoryFilter$,
  DW as InventoryFormat,
  AW as InventoryFrequency,
  OW as InventoryIncludedObjectVersions,
  kW as InventoryOptionalField,
  eF as InventoryS3BucketDestination$,
  tF as InventorySchedule$,
  nF as InventoryTableConfiguration$,
  rF as InventoryTableConfigurationResult$,
  iF as InventoryTableConfigurationUpdates$,
  cF as JSONInput$,
  lF as JSONOutput$,
  fG as JSONType,
  aF as JournalTableConfiguration$,
  oF as JournalTableConfigurationResult$,
  sF as JournalTableConfigurationUpdates$,
  uF as LambdaFunctionConfiguration$,
  dF as LifecycleExpiration$,
  fF as LifecycleRule$,
  pF as LifecycleRuleAndOperator$,
  mF as LifecycleRuleFilter$,
  lB as ListBucketAnalyticsConfigurations$,
  AH as ListBucketAnalyticsConfigurationsCommand,
  hF as ListBucketAnalyticsConfigurationsOutput$,
  gF as ListBucketAnalyticsConfigurationsRequest$,
  uB as ListBucketIntelligentTieringConfigurations$,
  jH as ListBucketIntelligentTieringConfigurationsCommand,
  _F as ListBucketIntelligentTieringConfigurationsOutput$,
  vF as ListBucketIntelligentTieringConfigurationsRequest$,
  dB as ListBucketInventoryConfigurations$,
  MH as ListBucketInventoryConfigurationsCommand,
  yF as ListBucketInventoryConfigurationsOutput$,
  bF as ListBucketInventoryConfigurationsRequest$,
  fB as ListBucketMetricsConfigurations$,
  NH as ListBucketMetricsConfigurationsCommand,
  xF as ListBucketMetricsConfigurationsOutput$,
  SF as ListBucketMetricsConfigurationsRequest$,
  pB as ListBuckets$,
  PH as ListBucketsCommand,
  CF as ListBucketsOutput$,
  wF as ListBucketsRequest$,
  mB as ListDirectoryBuckets$,
  FH as ListDirectoryBucketsCommand,
  TF as ListDirectoryBucketsOutput$,
  EF as ListDirectoryBucketsRequest$,
  hB as ListMultipartUploads$,
  IH as ListMultipartUploadsCommand,
  DF as ListMultipartUploadsOutput$,
  OF as ListMultipartUploadsRequest$,
  gB as ListObjectAnnotations$,
  LH as ListObjectAnnotationsCommand,
  kF as ListObjectAnnotationsOutput$,
  AF as ListObjectAnnotationsRequest$,
  yB as ListObjectVersions$,
  BH as ListObjectVersionsCommand,
  FF as ListObjectVersionsOutput$,
  IF as ListObjectVersionsRequest$,
  _B as ListObjects$,
  RH as ListObjectsCommand,
  jF as ListObjectsOutput$,
  MF as ListObjectsRequest$,
  vB as ListObjectsV2$,
  zH as ListObjectsV2Command,
  NF as ListObjectsV2Output$,
  PF as ListObjectsV2Request$,
  bB as ListParts$,
  VH as ListPartsCommand,
  LF as ListPartsOutput$,
  RF as ListPartsRequest$,
  zF as LocationInfo$,
  mW as LocationType,
  BF as LoggingEnabled$,
  sG as MFADelete,
  JW as MFADeleteStatus,
  VF as MetadataConfiguration$,
  HF as MetadataConfigurationResult$,
  iW as MetadataDirective,
  UF as MetadataEntry$,
  WF as MetadataTableConfiguration$,
  GF as MetadataTableConfigurationResult$,
  KF as MetadataTableEncryptionConfiguration$,
  qF as Metrics$,
  JF as MetricsAndOperator$,
  YF as MetricsConfiguration$,
  ZR as MetricsFilter$,
  VW as MetricsStatus,
  XF as MultipartUpload$,
  gd as NoSuchAnnotation,
  Oj as NoSuchAnnotation$,
  pd as NoSuchBucket,
  kj as NoSuchBucket$,
  md as NoSuchKey,
  Aj as NoSuchKey$,
  cd as NoSuchUpload,
  jj as NoSuchUpload$,
  ZF as NoncurrentVersionExpiration$,
  QF as NoncurrentVersionTransition$,
  _d as NotFound,
  Mj as NotFound$,
  $F as NotificationConfiguration$,
  eI as NotificationConfigurationFilter$,
  Od as ObjectAlreadyInActiveTierError,
  Nj as ObjectAlreadyInActiveTierError$,
  $W as ObjectAttributes,
  tW as ObjectCannedACL,
  QR as ObjectEncryption$,
  nI as ObjectIdentifier$,
  rI as ObjectLockConfiguration$,
  eG as ObjectLockEnabled,
  aW as ObjectLockEventHold,
  iI as ObjectLockLegalHold$,
  oW as ObjectLockLegalHoldStatus,
  sW as ObjectLockMode,
  aI as ObjectLockRetention$,
  tG as ObjectLockRetentionMode,
  oI as ObjectLockRule$,
  ud as ObjectNotInActiveTierError,
  Pj as ObjectNotInActiveTierError$,
  gW as ObjectOwnership,
  sI as ObjectPart$,
  iG as ObjectStorageClass,
  cI as ObjectVersion$,
  oG as ObjectVersionStorageClass,
  aG as OptionalObjectAttributes,
  lI as OutputLocation$,
  uI as OutputSerialization$,
  dI as Owner$,
  QU as OwnerOverride,
  fI as OwnershipControls$,
  pI as OwnershipControlsRule$,
  mI as ParquetInput$,
  hI as Part$,
  FW as PartitionDateSource,
  gI as PartitionedPrefix$,
  qW as Payer,
  ZU as Permission,
  _I as PolicyStatus$,
  vI as Progress$,
  yI as ProgressEvent$,
  XW as Protocol,
  bI as PublicAccessBlockConfiguration$,
  xB as PutBucketAbac$,
  HH as PutBucketAbacCommand,
  xI as PutBucketAbacRequest$,
  SB as PutBucketAccelerateConfiguration$,
  UH as PutBucketAccelerateConfigurationCommand,
  SI as PutBucketAccelerateConfigurationRequest$,
  CB as PutBucketAcl$,
  WH as PutBucketAclCommand,
  CI as PutBucketAclRequest$,
  wB as PutBucketAnalyticsConfiguration$,
  GH as PutBucketAnalyticsConfigurationCommand,
  wI as PutBucketAnalyticsConfigurationRequest$,
  TB as PutBucketCors$,
  KH as PutBucketCorsCommand,
  TI as PutBucketCorsRequest$,
  EB as PutBucketEncryption$,
  qH as PutBucketEncryptionCommand,
  EI as PutBucketEncryptionRequest$,
  DB as PutBucketIntelligentTieringConfiguration$,
  JH as PutBucketIntelligentTieringConfigurationCommand,
  DI as PutBucketIntelligentTieringConfigurationRequest$,
  OB as PutBucketInventoryConfiguration$,
  YH as PutBucketInventoryConfigurationCommand,
  OI as PutBucketInventoryConfigurationRequest$,
  kB as PutBucketLifecycleConfiguration$,
  XH as PutBucketLifecycleConfigurationCommand,
  kI as PutBucketLifecycleConfigurationOutput$,
  AI as PutBucketLifecycleConfigurationRequest$,
  AB as PutBucketLogging$,
  ZH as PutBucketLoggingCommand,
  jI as PutBucketLoggingRequest$,
  jB as PutBucketMetricsConfiguration$,
  QH as PutBucketMetricsConfigurationCommand,
  MI as PutBucketMetricsConfigurationRequest$,
  MB as PutBucketNotificationConfiguration$,
  $H as PutBucketNotificationConfigurationCommand,
  NI as PutBucketNotificationConfigurationRequest$,
  NB as PutBucketOwnershipControls$,
  eU as PutBucketOwnershipControlsCommand,
  PI as PutBucketOwnershipControlsRequest$,
  PB as PutBucketPolicy$,
  tU as PutBucketPolicyCommand,
  FI as PutBucketPolicyRequest$,
  FB as PutBucketReplication$,
  nU as PutBucketReplicationCommand,
  II as PutBucketReplicationRequest$,
  IB as PutBucketRequestPayment$,
  rU as PutBucketRequestPaymentCommand,
  LI as PutBucketRequestPaymentRequest$,
  LB as PutBucketTagging$,
  iU as PutBucketTaggingCommand,
  RI as PutBucketTaggingRequest$,
  RB as PutBucketVersioning$,
  aU as PutBucketVersioningCommand,
  zI as PutBucketVersioningRequest$,
  zB as PutBucketWebsite$,
  oU as PutBucketWebsiteCommand,
  BI as PutBucketWebsiteRequest$,
  BB as PutObject$,
  VB as PutObjectAcl$,
  sU as PutObjectAclCommand,
  VI as PutObjectAclOutput$,
  HI as PutObjectAclRequest$,
  HB as PutObjectAnnotation$,
  cU as PutObjectAnnotationCommand,
  UI as PutObjectAnnotationOutput$,
  WI as PutObjectAnnotationRequest$,
  lU as PutObjectCommand,
  UB as PutObjectLegalHold$,
  uU as PutObjectLegalHoldCommand,
  GI as PutObjectLegalHoldOutput$,
  KI as PutObjectLegalHoldRequest$,
  WB as PutObjectLockConfiguration$,
  dU as PutObjectLockConfigurationCommand,
  qI as PutObjectLockConfigurationOutput$,
  JI as PutObjectLockConfigurationRequest$,
  YI as PutObjectOutput$,
  XI as PutObjectRequest$,
  GB as PutObjectRetention$,
  fU as PutObjectRetentionCommand,
  ZI as PutObjectRetentionOutput$,
  QI as PutObjectRetentionRequest$,
  KB as PutObjectTagging$,
  pU as PutObjectTaggingCommand,
  $I as PutObjectTaggingOutput$,
  eL as PutObjectTaggingRequest$,
  qB as PutPublicAccessBlock$,
  mU as PutPublicAccessBlockCommand,
  tL as PutPublicAccessBlockRequest$,
  nL as QueueConfiguration$,
  pG as QuoteFields,
  rL as RecordExpiration$,
  iL as RecordsEvent$,
  aL as Redirect$,
  oL as RedirectAllRequestsTo$,
  JB as RenameObject$,
  hU as RenameObjectCommand,
  sL as RenameObjectOutput$,
  cL as RenameObjectRequest$,
  lL as ReplicaModifications$,
  WW as ReplicaModificationsStatus,
  uL as ReplicationConfiguration$,
  dL as ReplicationRule$,
  fL as ReplicationRuleAndOperator$,
  pL as ReplicationRuleFilter$,
  mL as ReplicationRuleNotOperator$,
  hL as ReplicationRuleOrOperator$,
  KW as ReplicationRuleStatus,
  ZW as ReplicationStatus,
  gL as ReplicationTime$,
  HW as ReplicationTimeStatus,
  _L as ReplicationTimeValue$,
  qU as RequestCharged,
  JU as RequestPayer,
  vL as RequestPaymentConfiguration$,
  yL as RequestProgress$,
  YB as RestoreObject$,
  gU as RestoreObjectCommand,
  bL as RestoreObjectOutput$,
  xL as RestoreObjectRequest$,
  SL as RestoreRequest$,
  mG as RestoreRequestType,
  CL as RestoreStatus$,
  wL as RoutingRule$,
  GU as S3,
  xV as S3Client,
  TL as S3KeyFilter$,
  EL as S3Location$,
  O as S3ServiceException,
  hj as S3ServiceException$,
  IW as S3TablesBucketType,
  DL as S3TablesDestination$,
  OL as S3TablesDestinationResult$,
  zL as SSEKMS$,
  VL as SSEKMSEncryption$,
  HL as SSES3$,
  kL as ScanRange$,
  XB as SelectObjectContent$,
  _U as SelectObjectContentCommand,
  $R as SelectObjectContentEventStream$,
  AL as SelectObjectContentOutput$,
  jL as SelectObjectContentRequest$,
  ML as SelectParameters$,
  eW as ServerSideEncryption,
  NL as ServerSideEncryptionByDefault$,
  PL as ServerSideEncryptionConfiguration$,
  FL as ServerSideEncryptionRule$,
  IL as SessionCredentials$,
  xW as SessionMode,
  LL as SimplePrefix$,
  RL as SourceSelectionCriteria$,
  BL as SseKmsEncryptedObjects$,
  GW as SseKmsEncryptedObjectsStatus,
  UL as Stats$,
  WL as StatsEvent$,
  cW as StorageClass,
  GL as StorageClassAnalysis$,
  KL as StorageClassAnalysisDataExport$,
  CW as StorageClassAnalysisSchemaVersion,
  vW as TableSseAlgorithm,
  qL as Tag$,
  JL as Tagging$,
  lW as TaggingDirective,
  YL as TargetGrant$,
  XL as TargetObjectKeyFormat$,
  cG as Tier,
  ZL as Tiering$,
  Sd as TooManyParts,
  Fj as TooManyParts$,
  QL as TopicConfiguration$,
  $L as Transition$,
  NW as TransitionDefaultMinimumObjectSize,
  jW as TransitionStorageClass,
  XU as Type,
  Ed as UnsupportedMediaType,
  Ij as UnsupportedMediaType$,
  ZB as UpdateBucketMetadataAnnotationTableConfiguration$,
  vU as UpdateBucketMetadataAnnotationTableConfigurationCommand,
  eR as UpdateBucketMetadataAnnotationTableConfigurationRequest$,
  QB as UpdateBucketMetadataInventoryTableConfiguration$,
  yU as UpdateBucketMetadataInventoryTableConfigurationCommand,
  tR as UpdateBucketMetadataInventoryTableConfigurationRequest$,
  $B as UpdateBucketMetadataJournalTableConfiguration$,
  bU as UpdateBucketMetadataJournalTableConfigurationCommand,
  nR as UpdateBucketMetadataJournalTableConfigurationRequest$,
  eV as UpdateObjectEncryption$,
  xU as UpdateObjectEncryptionCommand,
  rR as UpdateObjectEncryptionRequest$,
  iR as UpdateObjectEncryptionResponse$,
  tV as UploadPart$,
  SU as UploadPartCommand,
  nV as UploadPartCopy$,
  CU as UploadPartCopyCommand,
  aR as UploadPartCopyOutput$,
  oR as UploadPartCopyRequest$,
  sR as UploadPartOutput$,
  cR as UploadPartRequest$,
  lR as UseSourceMultiRegionKey$,
  BW as UseSourceMultiRegionKeyStatus,
  uR as VersioningConfiguration$,
  dR as WebsiteConfiguration$,
  rV as WriteGetObjectResponse$,
  wU as WriteGetObjectResponseCommand,
  fR as WriteGetObjectResponseRequest$,
  gN as _Error$,
  tI as _Object$,
  Vr as __Client,
  Uc as a,
  Bc as c,
  Lc as d,
  Lj as errorTypeRegistries,
  Ic as f,
  mc as g,
  gc as h,
  Kc as i,
  zc as l,
  Pc as m,
  qc as n,
  Hc as o,
  Fc as p,
  TU as paginateListBuckets,
  EU as paginateListDirectoryBuckets,
  DU as paginateListObjectAnnotations,
  OU as paginateListObjectsV2,
  kU as paginateListParts,
  Wc as r,
  Vc as s,
  Jc as t,
  Rc as u,
  jU as waitForBucketExists,
  PU as waitForBucketNotExists,
  LU as waitForObjectExists,
  BU as waitForObjectNotExists,
  MU as waitUntilBucketExists,
  FU as waitUntilBucketNotExists,
  RU as waitUntilObjectExists,
  VU as waitUntilObjectNotExists
};
