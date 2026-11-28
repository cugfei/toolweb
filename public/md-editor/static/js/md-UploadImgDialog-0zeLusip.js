const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      './md-formatDoc-C0doRIjw.js',
      './md-rolldown-runtime-COiEfhsA.js',
      './md-preload-helper-DclECHGd.js'
    ])
) => i.map((i) => d[i]);
import { i as e, n as t, r as n, t as r } from './md-DialogTitle-MBMDDdKC.js';
import { i, n as a, r as o, t as s } from './md-TabsTrigger-Crheo28K.js';
import { t as c } from './md-Progress-Dtxs8n_w.js';
import { t as ee } from './md-Switch-Aej7bbMq.js';
import {
  a as te,
  i as ne,
  n as re,
  r as ie,
  t as ae
} from './md-SelectContent-Cs0q41fK.js';
import { t as oe } from './md-DialogDescription-BUNqkEmt.js';
import {
  C as l,
  Ct as se,
  Et as u,
  K as ce,
  P as le,
  Q as d,
  R as ue,
  S as f,
  T as p,
  U as m,
  V as h,
  W as g,
  Z as _,
  _ as v,
  b as y,
  ct as b,
  d as x,
  p as S,
  pt as C,
  r as w,
  tt as T,
  u as de,
  v as E,
  x as D,
  xt as O,
  y as k,
  z as fe
} from './md-vendor_vue-CF0U36Rj.js';
import { t as pe } from './md-cloud-upload-D9MRkaX7.js';
import { a as me, i as he } from './md-validate-image-BK0WRbVB.js';
import { n as ge, r as _e, t as ve } from './md-provider-registry-E5SUvAxa.js';
import { f as A } from './md-storage-B8fWCEP-.js';
import { Y as j, j as M, t as N, v as P } from './md-ui-DJckfwlJ.js';
import { t as F } from './md-DialogFooter-DBokRnrc.js';
import { n as I } from './md-button-DxHP6y8J.js';
import {
  l as ye,
  pt as be,
  rt as L,
  ut as R
} from './md-codemirror-B8fi9Swn.js';
import { t as z } from './md-preload-helper-DclECHGd.js';
import { n as B } from './md-vue-i18n--AMuV9Ei.js';
import { n as V } from './md-lib-D7BV6VKb.js';
import { t as H } from './md-_plugin-vue_export-helper-BDNMzG2s.js';
import {
  a as U,
  f as W,
  l as G,
  n as K,
  o as q,
  r as J,
  t as Y,
  u as xe
} from './md-form-schema-DFAnJEYz.js';
import { t as Se } from './md-Input-DNsKHqCG.js';
import { a as Ce } from './md-vendor_vueuse-CwiAAC_a.js';
async function we(e) {
  let t = e.state.doc.toString(),
    { formatDoc: n } = await z(
      async () => {
        let { formatDoc: e } = await import(`./md-formatDoc-C0doRIjw.js`);
        return { formatDoc: e };
      },
      __vite__mapDeps([0, 1, 2]),
      import.meta.url
    ),
    r = await n(t, `javascript`);
  e.dispatch({ changes: { from: 0, to: e.state.doc.length, insert: r } });
}
function Te() {
  return [M, ye(), R.of([{ key: `Shift-Alt-f`, run: (e) => (we(e), !0) }])];
}
var Ee = { class: `flex flex-col flex-1 overflow-hidden` },
  De = {
    class: `flex-1 overflow-y-auto p-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden space-y-4`
  },
  Oe = {
    class: `h-60 border border-gray-200 dark:border-gray-700 rounded-lg flex flex-col overflow-y-auto`
  },
  ke = H(
    p({
      __name: `CustomUploadForm`,
      setup(e) {
        let { t } = B(),
          n = A.reactive(
            `formCustomConfig`,
            j(`
  const { file, util, okCb, errCb } = CUSTOM_ARG
  param = new FormData()
  param.append('file', file)
  util.axios.post('${window.location.origin}/upload', param, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }).then(res => {
    okCb(res.url)
  }).catch(err => {
    errCb(err)
  })
`).trim()
          ),
          r = _(`formCustomTextarea`),
          i = N(),
          { isDark: a } = w(i),
          o = C(null),
          s = new be();
        ue(() => {
          let e = new L({
            parent: r.value,
            extensions: [Te(), s.of(P(a.value))],
            doc: n.value
          });
          o.value = e;
        }),
          d(a, (e) => {
            o.value?.dispatch({ effects: s.reconfigure(P(e)) });
          }),
          fe(() => {
            o.value && o.value.destroy();
          });
        function c() {
          let e = o.value.state.doc.toString();
          (n.value = e), V.success(t(`common.saveSuccess`));
        }
        return (e, n) => {
          let i = I,
            a = F;
          return (
            h(),
            D(`div`, Ee, [
              E(`div`, De, [
                E(`div`, Oe, [
                  E(
                    `div`,
                    {
                      ref_key: `formCustomTextarea`,
                      ref: r,
                      class: `flex-1 custom-codemirror`
                    },
                    null,
                    512
                  )
                ]),
                l(
                  i,
                  {
                    variant: `link`,
                    class: `p-0 h-auto text-left whitespace-normal`,
                    as: `a`,
                    href: `https://github.com/doocs/md/blob/main/docs/custom-upload.md`,
                    target: `_blank`,
                    rel: `noopener noreferrer`
                  },
                  {
                    default: T(() => [
                      f(u(O(t)(`customUpload.paramDetails`)), 1)
                    ]),
                    _: 1
                  }
                )
              ]),
              l(
                a,
                { class: `p-1` },
                {
                  default: T(() => [
                    l(
                      i,
                      { onClick: c },
                      {
                        default: T(() => [
                          f(u(O(t)(`customUpload.saveConfig`)), 1)
                        ]),
                        _: 1
                      }
                    )
                  ]),
                  _: 1
                }
              )
            ])
          );
        };
      }
    }),
    [[`__scopeId`, `data-v-4f960781`]]
  ),
  Ae = {
    class: `flex-1 overflow-y-auto p-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden`
  },
  X = p({
    __name: `UploadProviderForm`,
    props: { validationSchema: {}, initialValues: {} },
    emits: [`submit`],
    setup(e, { emit: t }) {
      let n = t,
        { t: r } = B();
      return (t, i) => {
        let a = I,
          o = F;
        return (
          h(),
          k(
            O(xe),
            {
              'validation-schema': e.validationSchema,
              'initial-values': e.initialValues,
              class: `flex flex-col flex-1 overflow-hidden`,
              onSubmit: (i[0] ||= (e) => n(`submit`, e))
            },
            {
              default: T(() => [
                E(`div`, Ae, [g(t.$slots, `default`)]),
                l(
                  o,
                  { class: `p-1` },
                  {
                    default: T(() => [
                      l(
                        a,
                        { type: `submit` },
                        {
                          default: T(() => [
                            f(u(O(r)(`upload.saveConfig`)), 1)
                          ]),
                          _: 1
                        }
                      )
                    ]),
                    _: 1
                  }
                )
              ]),
              _: 3
            },
            8,
            [`validation-schema`, `initial-values`]
          )
        );
      };
    }
  }),
  Z = p({
    __name: `UploadProviderSwitchField`,
    props: { name: {}, label: {} },
    setup(e) {
      return (t, n) => {
        let r = ee,
          i = W;
        return (
          h(),
          k(
            O(G),
            { name: e.name, type: `boolean` },
            {
              default: T(({ field: t, errorMessage: n }) => [
                l(
                  i,
                  { label: e.label, error: n },
                  {
                    default: T(() => [
                      l(
                        r,
                        {
                          'model-value': t.value,
                          name: t.name,
                          'aria-invalid': !!n,
                          'onUpdate:modelValue': t.onChange,
                          onBlur: t.onBlur
                        },
                        null,
                        8,
                        [
                          `model-value`,
                          `name`,
                          `aria-invalid`,
                          `onUpdate:modelValue`,
                          `onBlur`
                        ]
                      )
                    ]),
                    _: 2
                  },
                  1032,
                  [`label`, `error`]
                )
              ]),
              _: 1
            },
            8,
            [`name`]
          )
        );
      };
    }
  }),
  Q = p({
    __name: `UploadProviderTextField`,
    props: {
      name: {},
      label: {},
      placeholder: {},
      type: { default: `text` },
      required: { type: Boolean },
      inputClass: {}
    },
    setup(e) {
      return (t, n) => {
        let r = Se,
          i = W;
        return (
          h(),
          k(
            O(G),
            { name: e.name },
            {
              default: T(({ field: t, errorMessage: n }) => [
                l(
                  i,
                  { label: e.label, required: e.required, error: n },
                  {
                    default: T(() => [
                      l(
                        r,
                        le(t, {
                          modelValue: t.value,
                          'onUpdate:modelValue': (e) => (t.value = e),
                          class: e.inputClass,
                          type: e.type,
                          placeholder: e.placeholder,
                          'aria-invalid': !!n
                        }),
                        null,
                        16,
                        [
                          `modelValue`,
                          `onUpdate:modelValue`,
                          `class`,
                          `type`,
                          `placeholder`,
                          `aria-invalid`
                        ]
                      )
                    ]),
                    _: 2
                  },
                  1032,
                  [`label`, `required`, `error`]
                )
              ]),
              _: 1
            },
            8,
            [`name`]
          )
        );
      };
    }
  });
function $(e, t) {
  let { t: n } = B(),
    r = A.reactive(e, t);
  function i(e) {
    Object.assign(r.value, e), V.success(n(`common.saveSuccess`));
  }
  return { config: r, saveConfig: i };
}
var je = p({
    __name: `AliOSSConfigForm`,
    setup(e) {
      let { t } = B(),
        n = v(() =>
          J(
            q({
              accessKeyId: K(t(`upload.validation.accessKeyIdRequired`)),
              accessKeySecret: K(
                t(`upload.validation.accessKeySecretRequired`)
              ),
              bucket: K(t(`upload.validation.bucketRequired`)),
              region: K(t(`upload.validation.regionRequired`)),
              useSSL: U(),
              cdnHost: Y(),
              path: Y()
            })
          )
        ),
        { config: r, saveConfig: i } = $(`aliOSSConfig`, {
          accessKeyId: ``,
          accessKeySecret: ``,
          bucket: ``,
          region: ``,
          useSSL: !0,
          cdnHost: ``,
          path: ``
        });
      return (e, a) => {
        let o = I,
          s = W;
        return (
          h(),
          k(
            X,
            {
              'validation-schema': O(n),
              'initial-values': O(r),
              onSubmit: O(i)
            },
            {
              default: T(() => [
                l(
                  Q,
                  {
                    name: `accessKeyId`,
                    label: `AccessKey ID`,
                    placeholder: O(t)(`upload.placeholders.accessKeyId`),
                    required: ``
                  },
                  null,
                  8,
                  [`placeholder`]
                ),
                l(
                  Q,
                  {
                    name: `accessKeySecret`,
                    label: `AccessKey Secret`,
                    type: `password`,
                    placeholder: O(t)(`upload.placeholders.accessKeySecret`),
                    required: ``
                  },
                  null,
                  8,
                  [`placeholder`]
                ),
                l(
                  Q,
                  {
                    name: `bucket`,
                    label: `Bucket`,
                    placeholder: O(t)(`upload.placeholders.bucket`),
                    required: ``
                  },
                  null,
                  8,
                  [`placeholder`]
                ),
                l(
                  Q,
                  {
                    name: `region`,
                    label: O(t)(`upload.labels.bucketRegion`),
                    placeholder: O(t)(`upload.placeholders.ossRegion`),
                    required: ``
                  },
                  null,
                  8,
                  [`label`, `placeholder`]
                ),
                l(Z, { name: `useSSL`, label: `UseSSL` }),
                l(
                  Q,
                  {
                    name: `cdnHost`,
                    label: O(t)(`upload.labels.customCdn`),
                    placeholder: O(t)(`upload.placeholders.cdnHost`)
                  },
                  null,
                  8,
                  [`label`, `placeholder`]
                ),
                l(
                  Q,
                  {
                    name: `path`,
                    label: O(t)(`upload.labels.storagePath`),
                    placeholder: O(t)(`upload.placeholders.storagePath`)
                  },
                  null,
                  8,
                  [`label`, `placeholder`]
                ),
                l(s, null, {
                  default: T(() => [
                    l(
                      o,
                      {
                        variant: `link`,
                        class: `p-0 h-auto text-left whitespace-normal`,
                        as: `a`,
                        href: `https://help.aliyun.com/document_detail/31883.html`,
                        target: `_blank`,
                        rel: `noopener noreferrer`
                      },
                      {
                        default: T(() => [f(u(O(t)(`upload.help.aliOSS`)), 1)]),
                        _: 1
                      }
                    )
                  ]),
                  _: 1
                })
              ]),
              _: 1
            },
            8,
            [`validation-schema`, `initial-values`, `onSubmit`]
          )
        );
      };
    }
  }),
  Me = p({
    __name: `CloudinaryConfigForm`,
    setup(e) {
      let { t } = B(),
        n = v(() =>
          J(
            q({
              cloudName: K(t(`upload.validation.cloudNameRequired`)),
              apiKey: K(t(`upload.validation.apiKeyRequired`)),
              apiSecret: Y(),
              uploadPreset: Y(),
              folder: Y(),
              domain: Y()
            }).superRefine((e, n) => {
              !e.apiSecret?.trim() &&
                !e.uploadPreset?.trim() &&
                n.addIssue({
                  code: `custom`,
                  path: [`uploadPreset`],
                  message: t(`upload.validation.uploadPresetRequired`)
                });
            })
          )
        ),
        { config: r, saveConfig: i } = $(`cloudinaryConfig`, {
          cloudName: ``,
          apiKey: ``,
          apiSecret: ``,
          uploadPreset: ``,
          folder: ``,
          domain: ``
        });
      return (e, a) => {
        let o = I,
          s = W;
        return (
          h(),
          k(
            X,
            {
              'validation-schema': O(n),
              'initial-values': O(r),
              onSubmit: O(i)
            },
            {
              default: T(() => [
                l(
                  Q,
                  {
                    name: `cloudName`,
                    label: `Cloud Name`,
                    placeholder: O(t)(`upload.placeholders.cloudName`),
                    required: ``
                  },
                  null,
                  8,
                  [`placeholder`]
                ),
                l(
                  Q,
                  {
                    name: `apiKey`,
                    label: `API Key`,
                    placeholder: O(t)(`upload.placeholders.apiKey`),
                    required: ``
                  },
                  null,
                  8,
                  [`placeholder`]
                ),
                l(
                  Q,
                  {
                    name: `apiSecret`,
                    label: `API Secret`,
                    type: `password`,
                    placeholder: O(t)(`upload.placeholders.apiSecretOptional`)
                  },
                  null,
                  8,
                  [`placeholder`]
                ),
                l(
                  Q,
                  {
                    name: `uploadPreset`,
                    label: `Upload Preset`,
                    placeholder: O(t)(
                      `upload.placeholders.uploadPresetUnsigned`
                    )
                  },
                  null,
                  8,
                  [`placeholder`]
                ),
                l(
                  Q,
                  {
                    name: `folder`,
                    label: `Folder`,
                    placeholder: O(t)(`upload.placeholders.cloudinaryFolder`)
                  },
                  null,
                  8,
                  [`placeholder`]
                ),
                l(
                  Q,
                  {
                    name: `domain`,
                    label: O(t)(`upload.labels.customDomainCdn`),
                    placeholder: O(t)(`upload.placeholders.cloudinaryDomain`)
                  },
                  null,
                  8,
                  [`label`, `placeholder`]
                ),
                l(s, null, {
                  default: T(() => [
                    l(
                      o,
                      {
                        variant: `link`,
                        class: `p-0 h-auto text-left whitespace-normal`,
                        as: `a`,
                        href: `https://cloudinary.com/documentation/upload_images`,
                        target: `_blank`,
                        rel: `noopener noreferrer`
                      },
                      {
                        default: T(() => [
                          f(u(O(t)(`upload.help.cloudinary`)), 1)
                        ]),
                        _: 1
                      }
                    )
                  ]),
                  _: 1
                })
              ]),
              _: 1
            },
            8,
            [`validation-schema`, `initial-values`, `onSubmit`]
          )
        );
      };
    }
  }),
  Ne = p({
    __name: `GithubConfigForm`,
    setup(e) {
      let { t } = B(),
        n = v(() =>
          J(
            q({
              repo: K(t(`upload.validation.githubRepoRequired`)),
              branch: Y(),
              accessToken: K(t(`upload.validation.githubTokenRequired`)),
              useCDN: U()
            })
          )
        ),
        { config: r, saveConfig: i } = $(`githubConfig`, {
          repo: ``,
          branch: ``,
          accessToken: ``,
          useCDN: !1
        });
      return (e, a) => {
        let o = I,
          s = W;
        return (
          h(),
          k(
            X,
            {
              'validation-schema': O(n),
              'initial-values': O(r),
              onSubmit: O(i)
            },
            {
              default: T(() => [
                l(
                  Q,
                  {
                    name: `repo`,
                    label: O(t)(`upload.labels.githubRepo`),
                    placeholder: O(t)(`upload.placeholders.githubRepo`),
                    required: ``
                  },
                  null,
                  8,
                  [`label`, `placeholder`]
                ),
                l(
                  Q,
                  {
                    name: `branch`,
                    label: O(t)(`upload.labels.branch`),
                    placeholder: O(t)(`upload.placeholders.branch`)
                  },
                  null,
                  8,
                  [`label`, `placeholder`]
                ),
                l(
                  Q,
                  {
                    name: `accessToken`,
                    label: `Token`,
                    type: `password`,
                    placeholder: O(t)(`upload.placeholders.token`),
                    required: ``
                  },
                  null,
                  8,
                  [`placeholder`]
                ),
                l(
                  Z,
                  { name: `useCDN`, label: O(t)(`upload.labels.cdnAccel`) },
                  null,
                  8,
                  [`label`]
                ),
                l(s, null, {
                  default: T(() => [
                    l(
                      o,
                      {
                        variant: `link`,
                        class: `p-0 h-auto text-left whitespace-normal`,
                        as: `a`,
                        href: `https://docs.github.com/en/github/authenticating-to-github/creating-a-personal-access-token`,
                        target: `_blank`,
                        rel: `noopener noreferrer`
                      },
                      {
                        default: T(() => [
                          f(u(O(t)(`upload.help.githubToken`)), 1)
                        ]),
                        _: 1
                      }
                    )
                  ]),
                  _: 1
                })
              ]),
              _: 1
            },
            8,
            [`validation-schema`, `initial-values`, `onSubmit`]
          )
        );
      };
    }
  }),
  Pe = p({
    __name: `MinioConfigForm`,
    setup(e) {
      let { t } = B(),
        n = v(() =>
          J(
            q({
              endpoint: K(t(`upload.validation.endpointRequired`)),
              port: Y(),
              useSSL: U(),
              bucket: K(t(`upload.validation.bucketRequired`)),
              accessKey: K(t(`upload.validation.accessKeyRequired`)),
              secretKey: K(t(`upload.validation.secretKeyRequired`))
            })
          )
        ),
        { config: r, saveConfig: i } = $(`minioConfig`, {
          endpoint: ``,
          port: ``,
          useSSL: !0,
          bucket: ``,
          accessKey: ``,
          secretKey: ``
        });
      return (e, a) => {
        let o = I,
          s = W;
        return (
          h(),
          k(
            X,
            {
              'validation-schema': O(n),
              'initial-values': O(r),
              onSubmit: O(i)
            },
            {
              default: T(() => [
                l(
                  Q,
                  {
                    name: `endpoint`,
                    label: `Endpoint`,
                    placeholder: O(t)(`upload.placeholders.minioEndpoint`),
                    required: ``
                  },
                  null,
                  8,
                  [`placeholder`]
                ),
                l(
                  Q,
                  {
                    name: `port`,
                    label: `Port`,
                    type: `number`,
                    placeholder: O(t)(`upload.placeholders.minioPort`)
                  },
                  null,
                  8,
                  [`placeholder`]
                ),
                l(Z, { name: `useSSL`, label: `UseSSL` }),
                l(
                  Q,
                  {
                    name: `bucket`,
                    label: `Bucket`,
                    placeholder: O(t)(`upload.placeholders.bucket`),
                    required: ``
                  },
                  null,
                  8,
                  [`placeholder`]
                ),
                l(
                  Q,
                  {
                    name: `accessKey`,
                    label: `AccessKey`,
                    placeholder: O(t)(`upload.placeholders.minioAccessKey`),
                    required: ``
                  },
                  null,
                  8,
                  [`placeholder`]
                ),
                l(
                  Q,
                  {
                    name: `secretKey`,
                    label: `SecretKey`,
                    placeholder: O(t)(`upload.placeholders.minioSecretKey`),
                    required: ``
                  },
                  null,
                  8,
                  [`placeholder`]
                ),
                l(s, null, {
                  default: T(() => [
                    l(
                      o,
                      {
                        variant: `link`,
                        class: `p-0 h-auto text-left whitespace-normal`,
                        as: `a`,
                        href: `http://docs.minio.org.cn/docs/master/minio-client-complete-guide`,
                        target: `_blank`,
                        rel: `noopener noreferrer`
                      },
                      {
                        default: T(() => [f(u(O(t)(`upload.help.minio`)), 1)]),
                        _: 1
                      }
                    )
                  ]),
                  _: 1
                })
              ]),
              _: 1
            },
            8,
            [`validation-schema`, `initial-values`, `onSubmit`]
          )
        );
      };
    }
  }),
  Fe = { class: `flex flex-col items-start` },
  Ie = p({
    __name: `MpConfigForm`,
    setup(e) {
      let { t } = B(),
        n = window.location.protocol.startsWith(`http`),
        r = v(() => n && !0),
        i = v(() =>
          J(
            q({
              proxyOrigin: r.value
                ? K(t(`upload.validation.proxyRequired`))
                : Y(),
              appID: K(t(`upload.validation.appIdRequired`)),
              appsecret: K(t(`upload.validation.appSecretRequired`))
            })
          )
        ),
        { config: a, saveConfig: o } = $(`mpConfig`, {
          proxyOrigin: ``,
          appID: ``,
          appsecret: ``
        });
      return (e, n) => {
        let s = I,
          c = W;
        return (
          h(),
          k(
            X,
            {
              'validation-schema': O(i),
              'initial-values': O(a),
              onSubmit: O(o)
            },
            {
              default: T(() => [
                O(r)
                  ? (h(),
                    k(
                      Q,
                      {
                        key: 0,
                        name: `proxyOrigin`,
                        label: O(t)(`upload.labels.proxyDomain`),
                        placeholder: O(t)(`upload.placeholders.proxyExample`),
                        required: ``
                      },
                      null,
                      8,
                      [`label`, `placeholder`]
                    ))
                  : y(``, !0),
                l(
                  Q,
                  {
                    name: `appID`,
                    label: `appID`,
                    placeholder: O(t)(`upload.placeholders.appId`),
                    required: ``
                  },
                  null,
                  8,
                  [`placeholder`]
                ),
                l(
                  Q,
                  {
                    name: `appsecret`,
                    label: `appsecret`,
                    placeholder: O(t)(`upload.placeholders.appSecret`),
                    required: ``
                  },
                  null,
                  8,
                  [`placeholder`]
                ),
                l(c, null, {
                  default: T(() => [
                    E(`div`, Fe, [
                      l(
                        s,
                        {
                          variant: `link`,
                          class: `p-0 h-auto text-left whitespace-normal`,
                          as: `a`,
                          href: `https://developers.weixin.qq.com/doc/offiaccount/Getting_Started/Getting_Started_Guide.html`,
                          target: `_blank`,
                          rel: `noopener noreferrer`
                        },
                        {
                          default: T(() => [
                            f(u(O(t)(`upload.help.mpDevMode`)), 1)
                          ]),
                          _: 1
                        }
                      ),
                      l(
                        s,
                        {
                          variant: `link`,
                          class: `p-0 h-auto text-left whitespace-normal`,
                          as: `a`,
                          href: `https://md-pages.doocs.org/tutorial/`,
                          target: `_blank`,
                          rel: `noopener noreferrer`
                        },
                        {
                          default: T(() => [
                            f(u(O(t)(`upload.help.mpExtension`)), 1)
                          ]),
                          _: 1
                        }
                      )
                    ])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            },
            8,
            [`validation-schema`, `initial-values`, `onSubmit`]
          )
        );
      };
    }
  }),
  Le = p({
    __name: `QiniuConfigForm`,
    setup(e) {
      let { t } = B(),
        n = v(() =>
          J(
            q({
              accessKey: K(t(`upload.validation.accessKeyRequired`)),
              secretKey: K(t(`upload.validation.secretKeyRequired`)),
              bucket: K(t(`upload.validation.bucketRequired`)),
              domain: K(t(`upload.validation.domainRequired`)),
              region: Y(),
              path: Y()
            })
          )
        ),
        { config: r, saveConfig: i } = $(`qiniuConfig`, {
          accessKey: ``,
          secretKey: ``,
          bucket: ``,
          domain: ``,
          region: ``,
          path: ``
        });
      return (e, a) => {
        let o = I,
          s = W;
        return (
          h(),
          k(
            X,
            {
              'validation-schema': O(n),
              'initial-values': O(r),
              onSubmit: O(i)
            },
            {
              default: T(() => [
                l(
                  Q,
                  {
                    name: `accessKey`,
                    label: `AccessKey`,
                    placeholder: O(t)(`upload.placeholders.qiniuAccessKey`),
                    required: ``
                  },
                  null,
                  8,
                  [`placeholder`]
                ),
                l(
                  Q,
                  {
                    name: `secretKey`,
                    label: `SecretKey`,
                    type: `password`,
                    placeholder: O(t)(`upload.placeholders.qiniuSecretKey`),
                    required: ``
                  },
                  null,
                  8,
                  [`placeholder`]
                ),
                l(
                  Q,
                  {
                    name: `bucket`,
                    label: `Bucket`,
                    placeholder: O(t)(`upload.placeholders.qiniuBucket`),
                    required: ``
                  },
                  null,
                  8,
                  [`placeholder`]
                ),
                l(
                  Q,
                  {
                    name: `domain`,
                    label: O(t)(`upload.labels.domain`),
                    placeholder: O(t)(`upload.placeholders.qiniuDomain`),
                    required: ``
                  },
                  null,
                  8,
                  [`label`, `placeholder`]
                ),
                l(
                  Q,
                  {
                    name: `region`,
                    label: O(t)(`upload.labels.storageRegion`),
                    placeholder: O(t)(`upload.placeholders.qiniuRegion`)
                  },
                  null,
                  8,
                  [`label`, `placeholder`]
                ),
                l(
                  Q,
                  {
                    name: `path`,
                    label: O(t)(`upload.labels.storagePath`),
                    placeholder: O(t)(`upload.placeholders.storagePath`)
                  },
                  null,
                  8,
                  [`label`, `placeholder`]
                ),
                l(s, null, {
                  default: T(() => [
                    l(
                      o,
                      {
                        variant: `link`,
                        class: `p-0 h-auto text-left whitespace-normal`,
                        as: `a`,
                        href: `https://developer.qiniu.com/kodo`,
                        target: `_blank`,
                        rel: `noopener noreferrer`
                      },
                      {
                        default: T(() => [f(u(O(t)(`upload.help.qiniu`)), 1)]),
                        _: 1
                      }
                    )
                  ]),
                  _: 1
                })
              ]),
              _: 1
            },
            8,
            [`validation-schema`, `initial-values`, `onSubmit`]
          )
        );
      };
    }
  }),
  Re = { class: `flex flex-col items-start` },
  ze = {
    github: Ne,
    aliOSS: je,
    txCOS: p({
      __name: `TxCOSConfigForm`,
      setup(e) {
        let { t } = B(),
          n = v(() =>
            J(
              q({
                secretId: K(t(`upload.validation.secretIdRequired`)),
                secretKey: K(t(`upload.validation.secretKeyRequired`)),
                bucket: K(t(`upload.validation.bucketRequired`)),
                region: K(t(`upload.validation.regionRequired`)),
                cdnHost: Y(),
                path: Y()
              })
            )
          ),
          { config: r, saveConfig: i } = $(`txCOSConfig`, {
            secretId: ``,
            secretKey: ``,
            bucket: ``,
            region: ``,
            cdnHost: ``,
            path: ``
          });
        return (e, a) => {
          let o = I,
            s = W;
          return (
            h(),
            k(
              X,
              {
                'validation-schema': O(n),
                'initial-values': O(r),
                onSubmit: O(i)
              },
              {
                default: T(() => [
                  l(
                    Q,
                    {
                      name: `secretId`,
                      label: `SecretId`,
                      placeholder: O(t)(`upload.placeholders.secretId`),
                      required: ``
                    },
                    null,
                    8,
                    [`placeholder`]
                  ),
                  l(
                    Q,
                    {
                      name: `secretKey`,
                      label: `SecretKey`,
                      type: `password`,
                      placeholder: O(t)(`upload.placeholders.secretKey`),
                      required: ``
                    },
                    null,
                    8,
                    [`placeholder`]
                  ),
                  l(
                    Q,
                    {
                      name: `bucket`,
                      label: `Bucket`,
                      placeholder: O(t)(`upload.placeholders.cosBucket`),
                      required: ``
                    },
                    null,
                    8,
                    [`placeholder`]
                  ),
                  l(
                    Q,
                    {
                      name: `region`,
                      label: O(t)(`upload.labels.bucketRegion`),
                      placeholder: O(t)(`upload.placeholders.cosRegion`),
                      required: ``
                    },
                    null,
                    8,
                    [`label`, `placeholder`]
                  ),
                  l(
                    Q,
                    {
                      name: `cdnHost`,
                      label: O(t)(`upload.labels.customCdn`),
                      placeholder: O(t)(`upload.placeholders.cdnHost`)
                    },
                    null,
                    8,
                    [`label`, `placeholder`]
                  ),
                  l(
                    Q,
                    {
                      name: `path`,
                      label: O(t)(`upload.labels.storagePath`),
                      placeholder: O(t)(`upload.placeholders.storagePathRoot`)
                    },
                    null,
                    8,
                    [`label`, `placeholder`]
                  ),
                  l(s, null, {
                    default: T(() => [
                      l(
                        o,
                        {
                          variant: `link`,
                          class: `p-0 h-auto text-left whitespace-normal`,
                          as: `a`,
                          href: `https://cloud.tencent.com/document/product/436/38484`,
                          target: `_blank`,
                          rel: `noopener noreferrer`
                        },
                        {
                          default: T(() => [
                            f(u(O(t)(`upload.help.txCOS`)), 1)
                          ]),
                          _: 1
                        }
                      )
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              },
              8,
              [`validation-schema`, `initial-values`, `onSubmit`]
            )
          );
        };
      }
    }),
    qiniu: Le,
    minio: Pe,
    s3: p({
      __name: `S3ConfigForm`,
      setup(e) {
        let { t } = B(),
          n = v(() =>
            J(
              q({
                endpoint: Y(),
                region: K(t(`upload.validation.regionRequired`)),
                bucket: K(t(`upload.validation.bucketRequired`)),
                accessKeyId: K(t(`upload.validation.accessKeyIdRequired`)),
                accessKeySecret: K(
                  t(`upload.validation.secretAccessKeyRequired`)
                ),
                path: Y(),
                cdnHost: Y(),
                pathStyle: U().optional()
              })
            )
          ),
          { config: r, saveConfig: i } = $(`s3Config`, {
            endpoint: ``,
            region: ``,
            bucket: ``,
            accessKeyId: ``,
            accessKeySecret: ``,
            path: ``,
            cdnHost: ``,
            pathStyle: !1
          });
        return (e, a) => (
          h(),
          k(
            X,
            {
              'validation-schema': O(n),
              'initial-values': O(r),
              onSubmit: O(i)
            },
            {
              default: T(() => [
                l(
                  Q,
                  {
                    name: `endpoint`,
                    label: `Endpoint`,
                    placeholder: O(t)(`upload.placeholders.s3Endpoint`)
                  },
                  null,
                  8,
                  [`placeholder`]
                ),
                l(
                  Q,
                  {
                    name: `region`,
                    label: `Region`,
                    placeholder: O(t)(`upload.placeholders.s3Region`),
                    required: ``
                  },
                  null,
                  8,
                  [`placeholder`]
                ),
                l(
                  Q,
                  {
                    name: `bucket`,
                    label: `Bucket`,
                    placeholder: O(t)(`upload.placeholders.s3Bucket`),
                    required: ``
                  },
                  null,
                  8,
                  [`placeholder`]
                ),
                l(
                  Q,
                  {
                    name: `accessKeyId`,
                    label: `AccessKey ID`,
                    placeholder: O(t)(`upload.placeholders.s3AccessKeyId`),
                    required: ``
                  },
                  null,
                  8,
                  [`placeholder`]
                ),
                l(
                  Q,
                  {
                    name: `accessKeySecret`,
                    label: `AccessKey Secret`,
                    type: `password`,
                    placeholder: O(t)(`upload.placeholders.s3AccessKeySecret`),
                    required: ``
                  },
                  null,
                  8,
                  [`placeholder`]
                ),
                l(
                  Q,
                  {
                    name: `path`,
                    label: O(t)(`upload.labels.storagePath`),
                    placeholder: O(t)(`upload.placeholders.storagePathRoot`)
                  },
                  null,
                  8,
                  [`label`, `placeholder`]
                ),
                l(
                  Q,
                  {
                    name: `cdnHost`,
                    label: O(t)(`upload.labels.customDomain`),
                    placeholder: O(t)(`upload.placeholders.customDomain`)
                  },
                  null,
                  8,
                  [`label`, `placeholder`]
                ),
                l(Z, { name: `pathStyle`, label: `Force Path Style` })
              ]),
              _: 1
            },
            8,
            [`validation-schema`, `initial-values`, `onSubmit`]
          )
        );
      }
    }),
    mp: Ie,
    r2: p({
      __name: `R2ConfigForm`,
      setup(e) {
        let { t } = B(),
          n = v(() =>
            J(
              q({
                accountId: K(t(`upload.validation.accountIdRequired`)),
                accessKey: K(t(`upload.validation.accessKeyRequired`)),
                secretKey: K(t(`upload.validation.secretKeyRequired`)),
                bucket: K(t(`upload.validation.bucketRequired`)),
                domain: K(t(`upload.validation.domainRequired`)),
                path: Y()
              })
            )
          ),
          { config: r, saveConfig: i } = $(`r2Config`, {
            accountId: ``,
            accessKey: ``,
            secretKey: ``,
            bucket: ``,
            domain: ``,
            path: ``
          });
        return (e, a) => {
          let o = I,
            s = W;
          return (
            h(),
            k(
              X,
              {
                'validation-schema': O(n),
                'initial-values': O(r),
                onSubmit: O(i)
              },
              {
                default: T(() => [
                  l(
                    Q,
                    {
                      name: `accountId`,
                      label: `AccountId`,
                      placeholder: O(t)(`upload.placeholders.accountId`),
                      'input-class': `w-full min-w-0 md:min-w-[350px]`,
                      required: ``
                    },
                    null,
                    8,
                    [`placeholder`]
                  ),
                  l(
                    Q,
                    {
                      name: `accessKey`,
                      label: `AccessKey`,
                      placeholder: O(t)(`upload.placeholders.r2AccessKey`),
                      required: ``
                    },
                    null,
                    8,
                    [`placeholder`]
                  ),
                  l(
                    Q,
                    {
                      name: `secretKey`,
                      label: `SecretKey`,
                      type: `password`,
                      placeholder: O(t)(`upload.placeholders.r2SecretKey`),
                      required: ``
                    },
                    null,
                    8,
                    [`placeholder`]
                  ),
                  l(
                    Q,
                    {
                      name: `bucket`,
                      label: `Bucket`,
                      placeholder: O(t)(`upload.placeholders.qiniuBucket`),
                      required: ``
                    },
                    null,
                    8,
                    [`placeholder`]
                  ),
                  l(
                    Q,
                    {
                      name: `domain`,
                      label: O(t)(`upload.labels.domain`),
                      placeholder: O(t)(`upload.placeholders.r2Domain`),
                      required: ``
                    },
                    null,
                    8,
                    [`label`, `placeholder`]
                  ),
                  l(
                    Q,
                    {
                      name: `path`,
                      label: O(t)(`upload.labels.storagePath`),
                      placeholder: O(t)(`upload.placeholders.storagePath`)
                    },
                    null,
                    8,
                    [`label`, `placeholder`]
                  ),
                  l(s, null, {
                    default: T(() => [
                      E(`div`, Re, [
                        l(
                          o,
                          {
                            variant: `link`,
                            class: `p-0 h-auto text-left whitespace-normal`,
                            as: `a`,
                            href: `https://developers.cloudflare.com/r2/api/s3/api/`,
                            target: `_blank`,
                            rel: `noopener noreferrer`
                          },
                          {
                            default: T(() => [
                              f(u(O(t)(`upload.help.r2S3Api`)), 1)
                            ]),
                            _: 1
                          }
                        ),
                        l(
                          o,
                          {
                            variant: `link`,
                            class: `p-0 h-auto text-left whitespace-normal`,
                            as: `a`,
                            href: `https://developers.cloudflare.com/r2/buckets/cors/`,
                            target: `_blank`,
                            rel: `noopener noreferrer`
                          },
                          {
                            default: T(() => [
                              f(u(O(t)(`upload.help.r2Cors`)), 1)
                            ]),
                            _: 1
                          }
                        )
                      ])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              },
              8,
              [`validation-schema`, `initial-values`, `onSubmit`]
            )
          );
        };
      }
    }),
    upyun: p({
      __name: `UpyunConfigForm`,
      setup(e) {
        let { t } = B(),
          n = v(() =>
            J(
              q({
                bucket: K(t(`upload.validation.bucketRequired`)),
                operator: K(t(`upload.validation.operatorRequired`)),
                password: K(t(`upload.validation.passwordRequired`)),
                domain: K(t(`upload.validation.cdnDomainRequired`)),
                path: Y()
              })
            )
          ),
          { config: r, saveConfig: i } = $(`upyunConfig`, {
            bucket: ``,
            operator: ``,
            password: ``,
            domain: ``,
            path: ``
          });
        return (e, a) => {
          let o = I,
            s = W;
          return (
            h(),
            k(
              X,
              {
                'validation-schema': O(n),
                'initial-values': O(r),
                onSubmit: O(i)
              },
              {
                default: T(() => [
                  l(
                    Q,
                    {
                      name: `bucket`,
                      label: `Bucket`,
                      placeholder: O(t)(`upload.placeholders.upyunBucket`),
                      'input-class': `w-full min-w-0 md:min-w-[350px]`,
                      required: ``
                    },
                    null,
                    8,
                    [`placeholder`]
                  ),
                  l(
                    Q,
                    {
                      name: `operator`,
                      label: O(t)(`upload.labels.operator`),
                      placeholder: O(t)(`upload.placeholders.upyunOperator`),
                      required: ``
                    },
                    null,
                    8,
                    [`label`, `placeholder`]
                  ),
                  l(
                    Q,
                    {
                      name: `password`,
                      label: O(t)(`upload.labels.operatorPassword`),
                      type: `password`,
                      placeholder: O(t)(`upload.placeholders.r2SecretKey`),
                      required: ``
                    },
                    null,
                    8,
                    [`label`, `placeholder`]
                  ),
                  l(
                    Q,
                    {
                      name: `domain`,
                      label: O(t)(`upload.labels.domain`),
                      placeholder: O(t)(`upload.placeholders.upyunDomain`),
                      required: ``
                    },
                    null,
                    8,
                    [`label`, `placeholder`]
                  ),
                  l(
                    Q,
                    {
                      name: `path`,
                      label: O(t)(`upload.labels.storagePath`),
                      placeholder: O(t)(`upload.placeholders.storagePath`)
                    },
                    null,
                    8,
                    [`label`, `placeholder`]
                  ),
                  l(s, null, {
                    default: T(() => [
                      l(
                        o,
                        {
                          variant: `link`,
                          class: `p-0 h-auto text-left whitespace-normal`,
                          as: `a`,
                          href: `https://help.upyun.com/`,
                          target: `_blank`,
                          rel: `noopener noreferrer`
                        },
                        {
                          default: T(() => [
                            f(u(O(t)(`upload.help.upyun`)), 1)
                          ]),
                          _: 1
                        }
                      )
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              },
              8,
              [`validation-schema`, `initial-values`, `onSubmit`]
            )
          );
        };
      }
    }),
    telegram: p({
      __name: `TelegramConfigForm`,
      setup(e) {
        let { t } = B(),
          n = v(() =>
            J(
              q({
                token: K(t(`upload.validation.botTokenRequired`)),
                chatId: K(t(`upload.validation.chatIdRequired`))
              })
            )
          ),
          { config: r, saveConfig: i } = $(`telegramConfig`, {
            token: ``,
            chatId: ``
          });
        return (e, a) => {
          let o = I,
            s = W;
          return (
            h(),
            k(
              X,
              {
                'validation-schema': O(n),
                'initial-values': O(r),
                onSubmit: O(i)
              },
              {
                default: T(() => [
                  l(
                    Q,
                    {
                      name: `token`,
                      label: `Bot Token`,
                      placeholder: O(t)(`upload.placeholders.telegramToken`),
                      required: ``
                    },
                    null,
                    8,
                    [`placeholder`]
                  ),
                  l(
                    Q,
                    {
                      name: `chatId`,
                      label: `Chat ID`,
                      placeholder: O(t)(`upload.placeholders.telegramChatId`),
                      required: ``
                    },
                    null,
                    8,
                    [`placeholder`]
                  ),
                  l(s, null, {
                    default: T(() => [
                      l(
                        o,
                        {
                          variant: `link`,
                          class: `p-0 h-auto text-left whitespace-normal`,
                          as: `a`,
                          href: `https://github.com/doocs/md/blob/main/docs/telegram-usage.md`,
                          target: `_blank`,
                          rel: `noopener noreferrer`
                        },
                        {
                          default: T(() => [
                            f(u(O(t)(`upload.help.telegram`)), 1)
                          ]),
                          _: 1
                        }
                      )
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              },
              8,
              [`validation-schema`, `initial-values`, `onSubmit`]
            )
          );
        };
      }
    }),
    cloudinary: Me,
    formCustom: ke
  },
  Be = { class: `space-y-3 my-4` },
  Ve = { class: `flex items-center justify-between gap-4` },
  He = { class: `text-sm` },
  Ue = { class: `flex items-center justify-between gap-4` },
  We = { class: `text-sm` },
  Ge = { class: `text-xs text-muted-foreground mt-1.5` },
  Ke = { class: `text-center text-sm md:text-base px-4` },
  qe = {
    key: 1,
    class: `absolute left-0 right-0 h-full w-full flex items-center justify-center bg-white dark:bg-black`
  },
  Je = [`src`, `alt`],
  Ye = p({
    __name: `UploadImgDialog`,
    emits: [`uploadImage`],
    setup(le, { emit: d }) {
      let ue = d,
        { t: p } = B(),
        g = N(),
        { enableImageReupload: _ } = w(g),
        { toggleImageReupload: v } = g,
        fe = me(),
        j = ve.filter(ge),
        M = A.reactive(`imgHost`, `default`),
        P = A.reactive(`useCompression`, !1),
        F = C(`upload`);
      function I(e) {
        return fe.value.find((t) => t.value === e)?.label ?? e;
      }
      function ye() {
        V.success(p(`upload.hostSwitched`));
      }
      function be() {}
      async function L(e) {
        let t = he(e, p);
        if (!t.ok) return V.error(t.msg), !1;
        let n = M.value || `default`;
        return (await _e(n))
          ? !0
          : (V.error(p(`upload.configureHostFirst`, { host: I(n) })), !1);
      }
      let R = C(!1),
        { open: z, reset: H, onChange: U } = Ce({ accept: `image/*` });
      U(async (e) => {
        if (e == null) return;
        let t = e[0];
        (await L(t)) && q(t), H();
      });
      async function W(e) {
        (R.value = !1), e.stopPropagation();
        let t = [...e.dataTransfer.files][0];
        (await L(t)) && q(t);
      }
      let G = C(!1),
        K = C(``);
      function q(e) {
        (G.value = !0),
          ue(
            `uploadImage`,
            e,
            (e, t) => {
              (G.value = !1),
                t &&
                  ((K.value = `data:image/png;base64,${t}`),
                  setTimeout(() => {
                    K.value = ``;
                  }, 1e3));
            },
            !0
          );
      }
      function J(e) {
        if (e.deltaY !== 0) {
          e.preventDefault();
          let t = e.currentTarget;
          t.scrollLeft += e.deltaY;
        }
      }
      return (le, d) => {
        let ue = r,
          C = oe,
          w = t,
          me = s,
          he = a,
          ge = re,
          _e = ie,
          ve = ne,
          A = ae,
          N = te,
          L = ee,
          B = c,
          V = o,
          H = i,
          U = n,
          q = e;
        return (
          h(),
          k(
            q,
            {
              open: O(g).isShowUploadImgDialog,
              'onUpdate:open': (d[10] ||= (e) =>
                (O(g).isShowUploadImgDialog = e))
            },
            {
              default: T(() => [
                l(
                  U,
                  {
                    class: `md:max-w-3xl max-h-[90vh] flex flex-col overflow-hidden`,
                    onPointerDownOutside: (d[9] ||= (e) => e.preventDefault())
                  },
                  {
                    default: T(() => [
                      l(w, null, {
                        default: T(() => [
                          l(ue, null, {
                            default: T(() => [f(u(O(p)(`upload.title`)), 1)]),
                            _: 1
                          }),
                          l(C, null, {
                            default: T(() => [
                              f(u(O(p)(`upload.description`)), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      l(
                        H,
                        {
                          modelValue: O(F),
                          'onUpdate:modelValue': (d[8] ||= (e) =>
                            b(F) ? (F.value = e) : null),
                          class: `w-full md:w-full flex flex-col flex-1 overflow-hidden`
                        },
                        {
                          default: T(() => [
                            l(
                              he,
                              {
                                class: `flex w-full justify-start overflow-x-auto flex-nowrap gap-1 pb-1 scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden`,
                                onWheel: J
                              },
                              {
                                default: T(() => [
                                  l(
                                    me,
                                    {
                                      value: `upload`,
                                      class: `text-xs md:text-sm whitespace-nowrap`
                                    },
                                    {
                                      default: T(() => [
                                        f(u(O(p)(`upload.selectUpload`)), 1)
                                      ]),
                                      _: 1
                                    }
                                  ),
                                  (h(!0),
                                  D(
                                    S,
                                    null,
                                    m(
                                      O(j),
                                      (e) => (
                                        h(),
                                        k(
                                          me,
                                          {
                                            key: e.id,
                                            value: e.id,
                                            class: `text-xs md:text-sm whitespace-nowrap`
                                          },
                                          {
                                            default: T(() => [
                                              f(u(I(e.id)), 1)
                                            ]),
                                            _: 2
                                          },
                                          1032,
                                          [`value`]
                                        )
                                      )
                                    ),
                                    128
                                  ))
                                ]),
                                _: 1
                              }
                            ),
                            l(
                              V,
                              {
                                value: `upload`,
                                class: `flex-1 overflow-y-auto p-1 scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden`
                              },
                              {
                                default: T(() => [
                                  l(
                                    N,
                                    {
                                      modelValue: O(M),
                                      'onUpdate:modelValue': [
                                        (d[0] ||= (e) =>
                                          b(M) ? (M.value = e) : null),
                                        ye
                                      ],
                                      class: `my-4`
                                    },
                                    {
                                      default: T(() => [
                                        l(_e, null, {
                                          default: T(() => [
                                            l(
                                              ge,
                                              {
                                                placeholder: O(p)(
                                                  `upload.selectHostPlaceholder`
                                                )
                                              },
                                              null,
                                              8,
                                              [`placeholder`]
                                            )
                                          ]),
                                          _: 1
                                        }),
                                        l(
                                          A,
                                          { class: `max-h-64 md:max-h-96` },
                                          {
                                            default: T(() => [
                                              (h(!0),
                                              D(
                                                S,
                                                null,
                                                m(
                                                  O(fe),
                                                  (e) => (
                                                    h(),
                                                    k(
                                                      ve,
                                                      {
                                                        key: e.value,
                                                        label: e.label,
                                                        value: e.value
                                                      },
                                                      {
                                                        default: T(() => [
                                                          f(u(e.label), 1)
                                                        ]),
                                                        _: 2
                                                      },
                                                      1032,
                                                      [`label`, `value`]
                                                    )
                                                  )
                                                ),
                                                128
                                              ))
                                            ]),
                                            _: 1
                                          }
                                        )
                                      ]),
                                      _: 1
                                    },
                                    8,
                                    [`modelValue`]
                                  ),
                                  E(`div`, Be, [
                                    E(`div`, Ve, [
                                      E(
                                        `span`,
                                        He,
                                        u(O(p)(`upload.enableCompression`)),
                                        1
                                      ),
                                      l(
                                        L,
                                        {
                                          modelValue: O(P),
                                          'onUpdate:modelValue': [
                                            (d[1] ||= (e) =>
                                              b(P) ? (P.value = e) : null),
                                            be
                                          ],
                                          name: `UseCompression`
                                        },
                                        null,
                                        8,
                                        [`modelValue`]
                                      )
                                    ]),
                                    E(`div`, Ue, [
                                      E(
                                        `span`,
                                        We,
                                        u(O(p)(`upload.autoReuploadOnPaste`)),
                                        1
                                      ),
                                      l(
                                        L,
                                        {
                                          modelValue: O(_),
                                          'onUpdate:modelValue': [
                                            (d[2] ||= (e) =>
                                              b(_) ? (_.value = e) : null),
                                            O(v)
                                          ],
                                          name: `EnableImageReupload`
                                        },
                                        null,
                                        8,
                                        [`modelValue`, `onUpdate:modelValue`]
                                      )
                                    ]),
                                    E(
                                      `p`,
                                      Ge,
                                      u(O(p)(`upload.autoReuploadMdHint`)),
                                      1
                                    )
                                  ]),
                                  E(
                                    `div`,
                                    {
                                      role: `button`,
                                      tabindex: `0`,
                                      class: se([
                                        `bg-clip-padding mt-4 h-50 relative flex flex-col cursor-pointer items-center justify-evenly border-2 rounded border-dashed transition-colors hover:border-gray-700 hover:bg-gray-400/50 dark:hover:border-gray-200 dark:hover:bg-gray-500/50`,
                                        {
                                          'border-gray-700 bg-gray-400/50 dark:border-gray-200 dark:bg-gray-500/50':
                                            O(R)
                                        }
                                      ]),
                                      onClick: (d[3] ||= (e) => O(z)()),
                                      onKeydown: [
                                        (d[4] ||= de(
                                          x((e) => O(z)(), [`prevent`]),
                                          [`enter`]
                                        )),
                                        (d[5] ||= de(
                                          x((e) => O(z)(), [`prevent`]),
                                          [`space`]
                                        ))
                                      ],
                                      onDrop: x(W, [`prevent`]),
                                      onDragover: (d[6] ||= x(
                                        (e) => (R.value = !0),
                                        [`prevent`]
                                      )),
                                      onDragleave: (d[7] ||= x(
                                        (e) => (R.value = !1),
                                        [`prevent`]
                                      ))
                                    },
                                    [
                                      O(G)
                                        ? (h(),
                                          k(B, {
                                            key: 0,
                                            indeterminate: ``,
                                            class: `absolute left-0 right-0 rounded-none`,
                                            style: {
                                              top: `-24px`,
                                              height: `2px`
                                            }
                                          }))
                                        : y(``, !0),
                                      l(O(pe), { class: `size-16 md:size-20` }),
                                      E(`p`, Ke, [
                                        f(
                                          u(O(p)(`upload.dragOrClick`)) + ` `,
                                          1
                                        ),
                                        E(
                                          `strong`,
                                          null,
                                          u(O(p)(`upload.clickToUpload`)),
                                          1
                                        )
                                      ]),
                                      O(K)
                                        ? (h(),
                                          D(`div`, qe, [
                                            E(
                                              `img`,
                                              {
                                                src: O(K),
                                                class: `max-h-40 object-contain`,
                                                alt: O(p)(`common.preview`)
                                              },
                                              null,
                                              8,
                                              Je
                                            )
                                          ]))
                                        : y(``, !0)
                                    ],
                                    34
                                  )
                                ]),
                                _: 1
                              }
                            ),
                            (h(!0),
                            D(
                              S,
                              null,
                              m(
                                O(j),
                                (e) => (
                                  h(),
                                  k(
                                    V,
                                    {
                                      key: e.id,
                                      value: e.id,
                                      class: `flex-1 flex flex-col overflow-hidden`
                                    },
                                    {
                                      default: T(() => [
                                        (h(), k(ce(O(ze)[e.id])))
                                      ]),
                                      _: 2
                                    },
                                    1032,
                                    [`value`]
                                  )
                                )
                              ),
                              128
                            ))
                          ]),
                          _: 1
                        },
                        8,
                        [`modelValue`]
                      )
                    ]),
                    _: 1
                  }
                )
              ]),
              _: 1
            },
            8,
            [`open`]
          )
        );
      };
    }
  });
export { Ye as default };
