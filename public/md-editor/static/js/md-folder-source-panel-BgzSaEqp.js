import { n as e } from './md-button-DxHP6y8J.js';
import {
  C as t,
  Ct as n,
  Et as r,
  F as i,
  G as a,
  L as o,
  Q as s,
  S as c,
  T as l,
  Tt as u,
  U as d,
  V as f,
  _ as p,
  b as m,
  i as h,
  n as g,
  p as _,
  pt as v,
  r as y,
  tt as b,
  v as x,
  x as S,
  xt as C,
  y as w
} from './md-vendor_vue-CF0U36Rj.js';
import { t as T } from './md-createLucideIcon-jRURjY92.js';
import { t as E } from './md-folder-open-BW05zLQu.js';
import { t as D } from './md-loader-circle-BrwIPq2e.js';
import { t as ee } from './md-refresh-cw-CEUxbPjq.js';
import { o as O } from './md-utils-Buq_bOOn.js';
import { r as k } from './md-translate-DSI2C-kH.js';
import { n as A } from './md-lib-D7BV6VKb.js';
import { n as j } from './md-post-ws792sXI.js';
import { t as M } from './md-ui-DJckfwlJ.js';
import { t as N } from './md-chevron-down-CAAAvK2w.js';
import { t as P } from './md-chevron-right-D2EVNT7f.js';
import { t as F } from './md-_plugin-vue_export-helper-BDNMzG2s.js';
import { n as I } from './md-vue-i18n--AMuV9Ei.js';
var L = T({
    name: `file`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,
          key: `1oefj6`
        }
      ],
      [`path`, { d: `M14 2v5a1 1 0 0 0 1 1h5`, key: `wfsgrz` }]
    ]
  }),
  R = T({
    name: `folder-closed`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z`,
          key: `1kt360`
        }
      ],
      [`path`, { d: `M2 10h20`, key: `1ir3d8` }]
    ]
  }),
  z = T({
    name: `folder-plus`,
    size: 24,
    node: [
      [`path`, { d: `M12 10v6`, key: `1bos4e` }],
      [`path`, { d: `M9 13h6`, key: `1uhe8q` }],
      [
        `path`,
        {
          d: `M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z`,
          key: `1kt360`
        }
      ]
    ]
  }),
  B = T({
    name: `folder-tree`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z`,
          key: `hod4my`
        }
      ],
      [
        `path`,
        {
          d: `M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z`,
          key: `w4yl2u`
        }
      ],
      [`path`, { d: `M3 5a2 2 0 0 0 2 2h3`, key: `f2jnh7` }],
      [`path`, { d: `M3 3v13a2 2 0 0 0 2 2h3`, key: `k8epm1` }]
    ]
  }),
  V = T({
    name: `folder`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z`,
          key: `1kt360`
        }
      ]
    ]
  });
function H(e) {
  return e instanceof Error ? e.message : String(e);
}
function U(e) {
  return e instanceof Error ? e.name : `UnknownError`;
}
var W = g(`folderSource`, () => {
  let e = new Map(),
    t = v(null),
    n = v([]),
    r = v(``),
    i = v(!1),
    a = v(``),
    o = p(() => (t.value && e.get(t.value)) || null),
    s = p(() =>
      o.value
        ? {
            id: o.value.id,
            name: o.value.name,
            handle: o.value.handle,
            permission: !0
          }
        : null
    ),
    c = p(() => typeof window < `u` && `showDirectoryPicker` in window);
  async function l() {
    if (!c.value) A.error(k(`store.folder.apiNotSupported`));
    else
      try {
        (i.value = !0), (a.value = ``);
        let n = await window.showDirectoryPicker({
          mode: `readwrite`,
          startIn: `documents`
        });
        if ((await n.requestPermission({ mode: `readwrite` })) !== `granted`) {
          A.error(k(`store.folder.permissionDenied`));
          return;
        }
        let r,
          o = Array.from(e.values()).find((e) => e.name === n.name);
        if (o) (r = o.id), (o.handle = n);
        else {
          r = b();
          let t = { id: r, name: n.name, handle: n };
          e.set(r, t);
        }
        (t.value = r),
          await f(n),
          A.success(k(`store.folder.opened`, { name: n.name }));
      } catch (e) {
        if (U(e) === `AbortError`) return;
        let t = H(e);
        (a.value = t), A.error(k(`store.folder.openFailed`, { message: t }));
      } finally {
        i.value = !1;
      }
  }
  function u() {
    t.value && e.delete(t.value),
      (t.value = null),
      (n.value = []),
      (r.value = ``);
  }
  function d(n) {
    e.delete(n), t.value === n && u();
  }
  async function f(e) {
    try {
      let t = await m(e, e.name);
      n.value = [t];
    } catch (e) {
      throw ((a.value = H(e)), e);
    }
  }
  async function m(e, t) {
    let n = {
      name: e.name,
      path: t,
      type: `directory`,
      children: [],
      handle: e
    };
    try {
      for await (let r of e.values()) {
        let e = `${t}/${r.name}`;
        if (r.kind === `file`)
          r.name.toLowerCase().endsWith(`.md`) &&
            n.children.push({ name: r.name, path: e, type: `file`, handle: r });
        else if (r.kind === `directory`) {
          let t = await m(r, e);
          n.children.push(t);
        }
      }
      n.children.sort((e, t) =>
        e.type === t.type
          ? e.name.localeCompare(t.name, `zh-CN`)
          : e.type === `directory`
            ? -1
            : 1
      );
    } catch (e) {
      console.error(`Failed to read directory: ${t}`, H(e));
    }
    return n;
  }
  async function h(e) {
    if (!o.value) throw Error(k(`store.folder.noFolderSelected`));
    try {
      let t = _(n.value, e);
      if (!t) throw Error(k(`store.folder.fileNotFound`, { path: e }));
      if (t.type !== `file`)
        throw Error(k(`store.folder.notAFile`, { path: e }));
      return await (await t.handle.getFile()).text();
    } catch (e) {
      throw (A.error(k(`store.folder.readFailed`, { message: H(e) })), e);
    }
  }
  async function g(e, t) {
    if (!o.value) throw Error(k(`store.folder.noFolderSelected`));
    try {
      let n = e.split(`/`).slice(1),
        r = o.value.handle;
      for (let e = 0; e < n.length - 1; e++) {
        let t = n[e];
        try {
          r = await r.getDirectoryHandle(t);
        } catch {
          r = await r.getDirectoryHandle(t, { create: !0 });
        }
      }
      let i = n[n.length - 1],
        a = await (await r.getFileHandle(i, { create: !0 })).createWritable();
      await a.write(t), await a.close();
    } catch (e) {
      throw (console.error(`Failed to save file: ${H(e)}`), e);
    }
  }
  function _(e, t) {
    for (let n of e) {
      if (n.path === t) return n;
      if (n.children) {
        let e = _(n.children, t);
        if (e) return e;
      }
    }
    return null;
  }
  function y(e = n.value) {
    let t = [];
    for (let n of e)
      n.type === `file` && t.push(n), n.children && t.push(...y(n.children));
    return t;
  }
  function b() {
    return `folder_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
  }
  return {
    currentFolderHandle: s,
    fileTree: n,
    selectedFilePath: r,
    isLoading: i,
    loadError: a,
    isFileSystemAPISupported: c,
    selectFolder: l,
    closeFolder: u,
    removeFolder: d,
    loadFileTree: f,
    readFile: h,
    writeFile: g,
    findNodeByPath: _,
    getAllMarkdownFiles: y
  };
});
function G() {
  let e = j(),
    t = W(),
    n = v(null),
    r = null;
  function i(e) {
    n.value = e;
  }
  async function a(e, n) {
    if (e)
      try {
        await t.writeFile(e, n);
      } catch (e) {
        console.error(`文件同步失败:`, e);
      }
  }
  function c() {
    n.value &&
      e.currentPost &&
      (r && clearTimeout(r),
      (r = setTimeout(() => {
        let t = e.currentPost?.content || ``;
        a(n.value, t);
      }, 1e3)));
  }
  return (
    s(
      () => e.currentPost?.content,
      () => {
        c();
      },
      { deep: !1 }
    ),
    s(
      () => n.value,
      (e, t) => {
        t && e !== t && r && (clearTimeout(r), (r = null));
      }
    ),
    o(() => {
      r && clearTimeout(r);
    }),
    { currentFilePath: n, setCurrentFilePath: i }
  );
}
var K = { class: `folder-tree` },
  q = [`onClick`],
  J = [`onClick`],
  Y = { key: 1, class: `toggle-icon-placeholder` },
  X = { class: `node-icon` },
  Z = [`title`],
  Q = F(
    l({
      __name: `FolderTree`,
      props: {
        nodes: {},
        selectedPath: {},
        expandedPaths: { default: () => new Set() },
        level: { default: 0 }
      },
      emits: [`select`, `toggleExpand`],
      setup(e, { emit: t }) {
        let i = e,
          o = t,
          s = (e) => i.selectedPath === e,
          c = (e) => i.expandedPaths.has(e);
        function l(e, t) {
          t.stopPropagation(),
            e.type === `file` ? o(`select`, e) : o(`toggleExpand`, e.path);
        }
        function p(e, t) {
          t.stopPropagation(),
            e.type === `directory` && o(`toggleExpand`, e.path);
        }
        return (t, i) => {
          let h = a(`FolderTree`, !0);
          return (
            f(),
            S(`div`, K, [
              (f(!0),
              S(
                _,
                null,
                d(
                  e.nodes,
                  (t) => (
                    f(),
                    S(
                      _,
                      { key: t.path },
                      [
                        x(
                          `div`,
                          {
                            class: n([
                              `tree-node`,
                              {
                                selected: s(t.path),
                                directory: t.type === `directory`,
                                file: t.type === `file`
                              }
                            ]),
                            style: u({ paddingLeft: `${e.level * 16 + 8}px` }),
                            onClick: (e) => l(t, e)
                          },
                          [
                            t.type === `directory`
                              ? (f(),
                                S(
                                  `span`,
                                  {
                                    key: 0,
                                    class: `toggle-icon`,
                                    onClick: (e) => p(t, e)
                                  },
                                  [
                                    c(t.path)
                                      ? (f(),
                                        w(C(N), { key: 1, class: `h-4 w-4` }))
                                      : (f(),
                                        w(C(P), { key: 0, class: `h-4 w-4` }))
                                  ],
                                  8,
                                  J
                                ))
                              : (f(), S(`span`, Y)),
                            x(`span`, X, [
                              t.type === `directory` && !c(t.path)
                                ? (f(), w(C(V), { key: 0, class: `h-4 w-4` }))
                                : t.type === `directory` && c(t.path)
                                  ? (f(), w(C(E), { key: 1, class: `h-4 w-4` }))
                                  : (f(), w(C(L), { key: 2, class: `h-4 w-4` }))
                            ]),
                            x(
                              `span`,
                              { class: `node-name`, title: t.name },
                              r(t.name),
                              9,
                              Z
                            )
                          ],
                          14,
                          q
                        ),
                        t.type === `directory` && c(t.path) && t.children
                          ? (f(),
                            w(
                              h,
                              {
                                key: 0,
                                nodes: t.children,
                                'selected-path': e.selectedPath,
                                'expanded-paths': e.expandedPaths,
                                level: e.level + 1,
                                onSelect: (i[0] ||= (e) => o(`select`, e)),
                                onToggleExpand: (i[1] ||= (e) =>
                                  o(`toggleExpand`, e))
                              },
                              null,
                              8,
                              [
                                `nodes`,
                                `selected-path`,
                                `expanded-paths`,
                                `level`
                              ]
                            ))
                          : m(``, !0)
                      ],
                      64
                    )
                  )
                ),
                128
              ))
            ])
          );
        };
      }
    }),
    [[`__scopeId`, `data-v-65940d13`]]
  ),
  te = { class: `panel-header sticky top-0 z-10 bg-background border-b p-2` },
  ne = { class: `flex items-center justify-between mb-2` },
  re = { class: `text-sm font-semibold flex items-center gap-2` },
  ie = { class: `flex items-center gap-1` },
  ae = { class: `flex gap-1` },
  oe = { class: `panel-content flex-1 overflow-y-auto p-2` },
  se = {
    key: 0,
    class: `flex flex-col items-center justify-center h-full text-center p-4 text-muted-foreground`
  },
  ce = { class: `text-sm` },
  le = { class: `text-xs mt-1` },
  ue = { key: 1, class: `flex flex-col items-center justify-center h-full` },
  $ = { class: `text-sm text-muted-foreground mt-2` },
  de = {
    key: 2,
    class: `flex flex-col items-center justify-center h-full text-center p-4 text-destructive`
  },
  fe = { class: `text-sm` },
  pe = {
    key: 3,
    class: `flex flex-col items-center justify-center h-full text-center p-4 text-muted-foreground`
  },
  me = { class: `text-sm` },
  he = { class: `text-xs mt-1` },
  ge = { key: 4, class: `file-tree-container` },
  _e = { class: `text-xs text-muted-foreground mb-2 px-2` },
  ve = F(
    l({
      __name: `index`,
      setup(a) {
        let { t: o } = I(),
          l = W(),
          d = j(),
          p = M(),
          { setCurrentFilePath: g } = G(),
          { isMobile: T, isOpenFolderPanel: k } = y(p),
          N = v(!1);
        s(k, () => {
          T.value && (N.value = !0);
        }),
          s(T, () => {
            N.value = !1;
          });
        let {
            currentFolderHandle: P,
            fileTree: F,
            selectedFilePath: L,
            isLoading: V,
            loadError: H,
            isFileSystemAPISupported: U
          } = y(l),
          K = v(new Set());
        function q(e) {
          K.value.has(e) ? K.value.delete(e) : K.value.add(e),
            (K.value = new Set(K.value));
        }
        async function J() {
          await l.selectFolder(),
            await i(),
            F.value.length > 0 && K.value.add(F.value[0].path);
        }
        async function Y() {
          P.value && (await l.loadFileTree(P.value.handle));
        }
        function X() {
          l.closeFolder(), K.value.clear(), g(null);
        }
        async function Z(e) {
          try {
            let t = await l.readFile(e.path),
              n = e.name.replace(/\.md$/i, ``);
            d.addPost(n),
              d.updatePostContent(d.currentPostId, t),
              g(e.path),
              A.success(o(`folder.fileLoaded`, { name: e.name }));
          } catch (e) {
            console.error(o(`folder.openFileFailed`), e);
          }
        }
        return (i, a) => {
          let s = e;
          return (
            f(),
            S(
              _,
              null,
              [
                t(
                  h,
                  { name: `fade` },
                  {
                    default: b(() => [
                      C(T) && C(k)
                        ? (f(),
                          S(`div`, {
                            key: 0,
                            class: `fixed inset-0 bg-black/40 backdrop-blur-sm z-40`,
                            onClick: (a[0] ||= (e) => (k.value = !1))
                          }))
                        : m(``, !0)
                    ]),
                    _: 1
                  }
                ),
                x(
                  `div`,
                  {
                    class: n([
                      `folder-source-panel h-full flex flex-col`,
                      {
                        'fixed top-0 left-0 z-55 w-full bg-background border-r border-border shadow-xl':
                          C(T),
                        'animate-slider': C(T) && C(N)
                      }
                    ]),
                    style: u(
                      C(T)
                        ? {
                            transform: C(k)
                              ? `translateX(0)`
                              : `translateX(-100%)`
                          }
                        : void 0
                    )
                  },
                  [
                    x(`div`, te, [
                      x(`div`, ne, [
                        x(`h3`, re, [
                          t(C(B), { class: `h-4 w-4` }),
                          c(` ` + r(C(o)(`folder.title`)), 1)
                        ]),
                        x(`div`, ie, [
                          C(P)
                            ? (f(),
                              w(
                                s,
                                {
                                  key: 0,
                                  variant: `ghost`,
                                  size: `sm`,
                                  class: `h-7 w-7 p-0`,
                                  title: C(o)(`folder.closeFolder`),
                                  'aria-label': C(o)(`folder.closeFolder`),
                                  onClick: X
                                },
                                {
                                  default: b(() => [
                                    t(C(R), { class: `h-3 w-3` })
                                  ]),
                                  _: 1
                                },
                                8,
                                [`title`, `aria-label`]
                              ))
                            : m(``, !0),
                          t(
                            s,
                            {
                              variant: `ghost`,
                              size: `sm`,
                              class: `h-7 w-7 p-0`,
                              title: C(o)(`folder.closePanel`),
                              'aria-label': C(o)(`folder.closePanel`),
                              onClick: (a[1] ||= (e) => (k.value = !1))
                            },
                            {
                              default: b(() => [t(C(O), { class: `h-3 w-3` })]),
                              _: 1
                            },
                            8,
                            [`title`, `aria-label`]
                          )
                        ])
                      ]),
                      x(`div`, ae, [
                        t(
                          s,
                          {
                            variant: `outline`,
                            size: `sm`,
                            class: `flex-1 text-xs`,
                            disabled: C(V) || !C(U),
                            onClick: J
                          },
                          {
                            default: b(() => [
                              C(V)
                                ? (f(),
                                  w(C(D), {
                                    key: 1,
                                    class: `h-3 w-3 mr-1 animate-spin`
                                  }))
                                : (f(),
                                  w(C(z), { key: 0, class: `h-3 w-3 mr-1` })),
                              c(` ` + r(C(o)(`folder.openFolder`)), 1)
                            ]),
                            _: 1
                          },
                          8,
                          [`disabled`]
                        ),
                        C(P)
                          ? (f(),
                            w(
                              s,
                              {
                                key: 0,
                                variant: `outline`,
                                size: `sm`,
                                class: `text-xs`,
                                disabled: C(V),
                                'aria-label': C(o)(`common.refresh`),
                                title: C(o)(`common.refresh`),
                                'aria-busy': C(V),
                                onClick: Y
                              },
                              {
                                default: b(() => [
                                  t(
                                    C(ee),
                                    {
                                      class: n([
                                        `h-3 w-3`,
                                        { 'animate-spin': C(V) }
                                      ])
                                    },
                                    null,
                                    8,
                                    [`class`]
                                  )
                                ]),
                                _: 1
                              },
                              8,
                              [`disabled`, `aria-label`, `title`, `aria-busy`]
                            ))
                          : m(``, !0)
                      ])
                    ]),
                    x(`div`, oe, [
                      C(U)
                        ? C(V)
                          ? (f(),
                            S(`div`, ue, [
                              t(C(D), {
                                class: `h-8 w-8 animate-spin text-primary`
                              }),
                              x(`p`, $, r(C(o)(`common.loading`)), 1)
                            ]))
                          : C(H)
                            ? (f(), S(`div`, de, [x(`p`, fe, r(C(H)), 1)]))
                            : C(P)
                              ? (f(),
                                S(`div`, ge, [
                                  x(`div`, _e, r(C(P).name), 1),
                                  t(
                                    Q,
                                    {
                                      nodes: C(F),
                                      'selected-path': C(L),
                                      'expanded-paths': C(K),
                                      onSelect: Z,
                                      onToggleExpand: q
                                    },
                                    null,
                                    8,
                                    [`nodes`, `selected-path`, `expanded-paths`]
                                  )
                                ]))
                              : (f(),
                                S(`div`, pe, [
                                  t(C(E), {
                                    class: `h-12 w-12 mb-2 opacity-50`
                                  }),
                                  x(`p`, me, r(C(o)(`folder.noFolder`)), 1),
                                  x(`p`, he, r(C(o)(`folder.noFolderHint`)), 1)
                                ]))
                        : (f(),
                          S(`div`, se, [
                            t(C(R), { class: `h-12 w-12 mb-2 opacity-50` }),
                            x(`p`, ce, r(C(o)(`folder.browserUnsupported`)), 1),
                            x(`p`, le, r(C(o)(`folder.browserHint`)), 1)
                          ]))
                    ])
                  ],
                  6
                )
              ],
              64
            )
          );
        };
      }
    }),
    [[`__scopeId`, `data-v-4f2462e4`]]
  );
export { ve as default };
