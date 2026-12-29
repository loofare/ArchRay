#!/usr/bin/env node
var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// cli/src/main.ts
import {
  chmodSync as chmodSync2,
  closeSync,
  cpSync,
  existsSync as existsSync10,
  linkSync,
  lstatSync as lstatSync3,
  mkdirSync as mkdirSync7,
  openSync,
  readdirSync as readdirSync6,
  readFileSync as readFileSync11,
  realpathSync as realpathSync5,
  renameSync as renameSync3,
  rmSync as rmSync2,
  statSync as statSync6,
  unlinkSync,
  writeFileSync as writeFileSync7
} from "node:fs";
import { dirname as dirname8, isAbsolute as isAbsolute3, relative as relative8, resolve as resolve10, sep as sep7 } from "node:path";
import { fileURLToPath as fileURLToPath2 } from "node:url";
import { spawn, spawnSync as spawnSync2 } from "node:child_process";

// core/src/i18n.ts
function t(text, locale, fallback) {
  if (text === void 0) return "";
  if (typeof text === "string") return text;
  if (text[locale]) return text[locale];
  const lang = locale.split("-")[0];
  const byLang = Object.keys(text).find((k) => k.split("-")[0] === lang);
  if (byLang) return text[byLang];
  if (fallback && text[fallback]) return text[fallback];
  const first = Object.values(text)[0];
  return first ?? "";
}

// core/src/layers.ts
var LAYERS = [
  { id: "client", order: 0, label: { en: "Clients & frontend", zh: "\u5BA2\u6237\u7AEF\u4E0E\u524D\u7AEF" }, short: { en: "Client", zh: "\u524D\u7AEF" }, aliases: ["\u524D\u7AEF", "\u5BA2\u6237\u7AEF", "\u7528\u6237\u7AEF", "\u754C\u9762", "ui", "frontend", "front-end", "web", "mobile", "client", "presentation", "spa"] },
  { id: "edge", order: 1, label: { en: "Network & delivery", zh: "\u7F51\u7EDC\u4E0E\u4F20\u8F93" }, short: { en: "Network", zh: "\u7F51\u7EDC" }, aliases: ["\u7F51\u7EDC", "\u4F20\u8F93", "\u7F51\u7EDC\u5C42", "\u4F20\u8F93\u5C42", "\u5206\u53D1", "\u9759\u6001\u8D44\u6E90", "\u63A5\u5165\u5C42", "network", "transport", "edge", "cdn", "dns", "delivery", "http", "access", "access-layer"] },
  { id: "gateway", order: 2, label: { en: "Security & gateway", zh: "\u5B89\u5168\u4E0E\u7F51\u5173" }, short: { en: "Gateway", zh: "\u7F51\u5173" }, aliases: ["\u7F51\u5173", "\u5B89\u5168", "\u5B89\u5168\u7F51\u5173", "\u9274\u6743", "\u6743\u9650", "gateway", "security", "auth", "waf", "proxy", "ingress", "loadbalancer", "load-balancer", "lb"] },
  { id: "service", order: 3, label: { en: "Backend & middleware", zh: "\u540E\u7AEF\u4E0E\u4E2D\u95F4\u5C42" }, short: { en: "Backend", zh: "\u540E\u7AEF" }, aliases: ["\u540E\u7AEF", "\u670D\u52A1", "\u4E2D\u95F4\u5C42", "\u4E1A\u52A1", "\u4E1A\u52A1\u5C42", "\u5E94\u7528\u5C42", "\u5E94\u7528\u670D\u52A1", "\u5E94\u7528\u670D\u52A1\u5C42", "backend", "service", "services", "server", "api", "middleware", "microservice", "domain", "application", "application-services"] },
  { id: "async", order: 4, label: { en: "Async & automation", zh: "\u5F02\u6B65\u4E0E\u81EA\u52A8\u5316" }, short: { en: "Async", zh: "\u5F02\u6B65" }, aliases: ["\u5F02\u6B65", "\u4EFB\u52A1", "\u961F\u5217", "\u6D88\u606F", "\u8C03\u5EA6", "async", "worker", "job", "jobs", "queue", "messaging", "event", "events", "stream", "cron", "automation"] },
  { id: "data", order: 5, label: { en: "Data & storage", zh: "\u6570\u636E\u4E0E\u5B58\u50A8" }, short: { en: "Data", zh: "\u6570\u636E" }, aliases: ["\u6570\u636E", "\u5B58\u50A8", "\u6570\u636E\u5C42", "\u6570\u636E\u5E93", "\u7F13\u5B58", "\u6570\u4ED3", "data", "storage", "database", "db", "cache", "warehouse", "lake", "search", "vector"] },
  { id: "ai", order: 6, label: { en: "AI & models", zh: "AI \u4E0E\u6A21\u578B" }, short: { en: "AI", zh: "AI" }, aliases: ["ai", "\u6A21\u578B", "\u667A\u80FD", "\u7B97\u6CD5", "ml", "model", "models", "llm", "inference", "embedding", "agent"] },
  { id: "external", order: 7, label: { en: "External & SaaS", zh: "\u5916\u90E8\u4E0E SaaS" }, short: { en: "External", zh: "\u5916\u90E8" }, aliases: ["\u5916\u90E8", "\u7B2C\u4E09\u65B9", "\u5546\u4E1A", "saas", "external", "third-party", "thirdparty", "vendor", "partner", "api-external"] },
  { id: "platform", order: 8, label: { en: "Platform & infra", zh: "\u5E73\u53F0\u4E0E\u57FA\u7840\u8BBE\u65BD" }, short: { en: "Platform", zh: "\u5E73\u53F0" }, aliases: ["\u5E73\u53F0", "\u57FA\u7840\u8BBE\u65BD", "\u90E8\u7F72", "\u8FD0\u7EF4", "infra", "infrastructure", "platform", "devops", "cloud", "k8s", "kubernetes", "container", "hosting", "ci"] },
  { id: "observability", order: 9, label: { en: "Observability", zh: "\u53EF\u89C2\u6D4B" }, short: { en: "Monitoring", zh: "\u76D1\u63A7" }, aliases: ["\u76D1\u63A7", "\u65E5\u5FD7", "\u53EF\u89C2\u6D4B", "\u544A\u8B66", "observability", "monitoring", "logging", "tracing", "metrics", "alerting"] }
];
var BY_ID = new Map(LAYERS.map((l) => [l.id, l]));
var BY_ALIAS = /* @__PURE__ */ new Map();
for (const l of LAYERS) {
  BY_ALIAS.set(l.id, l.id);
  for (const a of l.aliases) BY_ALIAS.set(a.toLowerCase(), l.id);
}
var norm = (s) => s.trim().toLowerCase().replace(/[\s_]+/g, "-");
function canonicalLayer(token) {
  if (!token) return null;
  const key = token.trim();
  return BY_ALIAS.get(key.toLowerCase()) ?? BY_ALIAS.get(norm(key)) ?? (BY_ID.has(key) ? key : null);
}
function layerOrder(id) {
  return BY_ID.get(id)?.order ?? 99;
}
var ALL_TOKENS = /* @__PURE__ */ new Set(["all", "*", "\u5168\u90E8", "\u6240\u6709", "\u5168\u90E8\u5C42", "everything"]);
function graphLayerEntries(graph) {
  const declared = /* @__PURE__ */ new Map();
  for (const l of graph.layers ?? []) if (!declared.has(l.id)) declared.set(l.id, l);
  for (const n of graph.nodes) {
    if (!n.layer) continue;
    const key = graphLayerKey(graph, n.layer);
    if (key && !declared.has(key)) declared.set(key, { id: key, name: key, order: layerOrder(key) });
  }
  return [...declared.values()].sort((a, b) => a.order - b.order || a.id.localeCompare(b.id)).map((l) => ({ id: l.id, label: l.name, order: l.order }));
}
function graphLayers(graph) {
  return graphLayerEntries(graph).map((l) => l.id);
}
function graphLayerLabel(graph, id, locale) {
  const canonical = BY_ID.get(id);
  if (canonical) return t(canonical.label, locale, "en");
  const layer = graph.layers?.find((l) => l.id === id);
  if (layer) return t(layer.name, locale, "en");
  return id;
}
var layerKeys = (layer) => [layer.id, t(layer.name, "en", "en"), t(layer.name, "zh-CN", "en")].map((v) => canonicalLayer(v)).filter((v) => !!v);
function graphLayerKey(graph, raw) {
  if (!raw) return void 0;
  const declared = graph.layers ?? [];
  if (declared.some((l) => l.id === raw)) return raw;
  const canonical = canonicalLayer(raw);
  if (canonical) {
    const hit = declared.find((l) => layerKeys(l).includes(canonical));
    if (hit) return hit.id;
  }
  const byName = declared.find((l) => [t(l.name, "en", "en"), t(l.name, "zh-CN", "en")].some((n) => n.trim().toLowerCase() === raw.trim().toLowerCase()));
  return byName?.id ?? raw;
}
function resolveGraphLayer(graph, token) {
  const key = graphLayerKey(graph, token);
  if (!key) return null;
  return graphLayers(graph).includes(key) ? key : null;
}
function parseGraphLayers(graph, input) {
  const entries = graphLayerEntries(graph);
  const available = new Set(entries.map((l) => l.id));
  const order = new Map(entries.map((l, i) => [l.id, i]));
  const layers = [];
  const unknown = [];
  const add = (token) => {
    if (ALL_TOKENS.has(token.toLowerCase())) return;
    const id = resolveGraphLayer(graph, token);
    if (id && available.has(id)) {
      if (!layers.includes(id)) layers.push(id);
    } else {
      unknown.push(token);
    }
  };
  const atoms = Array.isArray(input) ? input.map(String) : [input ?? ""];
  for (const atom of atoms) {
    const value = atom.trim();
    if (!value) continue;
    if (resolveGraphLayer(graph, value)) {
      add(value);
      continue;
    }
    for (const token of value.split(/[,\s，、+]+/).filter(Boolean)) add(token);
  }
  layers.sort((a, b) => (order.get(a) ?? 99) - (order.get(b) ?? 99));
  return { layers, unknown };
}
function graphLayerCategory(graph, raw) {
  if (!raw) return void 0;
  const layer = graph.layers?.find((l) => l.id === raw);
  if (layer) {
    const byId = canonicalLayer(layer.id);
    if (byId) return byId;
    const byName = canonicalLayer(t(layer.name, "en", "en")) ?? canonicalLayer(t(layer.name, "zh-CN", "en"));
    if (byName) return byName;
  }
  return canonicalLayer(raw) ?? raw;
}

// core/src/graph.ts
function indexGraph(graph) {
  const byId = /* @__PURE__ */ new Map();
  const children = /* @__PURE__ */ new Map();
  for (const n of graph.nodes) byId.set(n.id, n);
  for (const n of graph.nodes) {
    const p = n.parent && byId.has(n.parent) ? n.parent : null;
    const list = children.get(p) ?? [];
    list.push(n);
    children.set(p, list);
  }
  const edgeById = new Map(graph.edges.map((e) => [e.id, e]));
  return { graph, byId, children, edgeById };
}
function layerOf(idx, id) {
  let n = idx.byId.get(id);
  while (n) {
    if (n.layer) return n.layer;
    n = n.parent ? idx.byId.get(n.parent) : void 0;
  }
  return void 0;
}
function applyScenario(graph, scenario) {
  const working = structuredClone(graph);
  let nodes = working.nodes;
  let edges = working.edges;
  let flows = working.flows ?? [];
  const diff = { added: /* @__PURE__ */ new Set(), removed: /* @__PURE__ */ new Set(), changed: /* @__PURE__ */ new Set(), addedEdges: /* @__PURE__ */ new Set(), removedEdges: /* @__PURE__ */ new Set() };
  const fail = (i, message) => {
    throw Error(`scenario ${scenario.id} patch ${i}: ${message}`);
  };
  scenario.patch.forEach((p, i) => {
    if (["removeNode", "updateNode", "replaceNode"].includes(p.op) && !nodes.some((n) => n.id === p.id)) fail(i, "unknown node");
    if (p.op === "addNode" && nodes.some((n) => n.id === p.node.id)) fail(i, "duplicate node");
    if (p.op === "replaceNode" && p.with.id !== p.id && nodes.some((n) => n.id === p.with.id)) fail(i, "duplicate replacement id");
    if (p.op === "addEdge" && edges.some((e) => e.id === p.edge.id)) fail(i, "duplicate edge");
    if (p.op === "removeEdge" && !edges.some((e) => e.id === p.id)) fail(i, "unknown edge");
    switch (p.op) {
      case "addNode":
        nodes.push({ ...p.node, lifecycle: p.node.lifecycle ?? "planned" });
        diff.added.add(p.node.id);
        break;
      case "updateNode":
        if ("id" in p.set) fail(i, "update cannot change id");
        nodes = nodes.map((n) => n.id === p.id ? { ...n, ...p.set } : n);
        diff.changed.add(p.id);
        break;
      case "replaceNode": {
        const old = nodes.find((n) => n.id === p.id);
        const next = { ...p.with, parent: p.with.parent ?? old.parent, layer: p.with.layer ?? old.layer, lifecycle: p.with.lifecycle ?? "planned" };
        nodes = nodes.filter((n) => n.id !== p.id).map((n) => n.parent === p.id ? { ...n, parent: next.id } : n);
        nodes.push(next);
        edges = edges.map((e) => ({ ...e, source: e.source === p.id ? next.id : e.source, target: e.target === p.id ? next.id : e.target }));
        flows = flows.map((f) => ({ ...f, steps: f.steps.map((s) => ({ ...s, from: s.from === p.id ? next.id : s.from, to: s.to === p.id ? next.id : s.to })) }));
        diff.removed.add(p.id);
        diff.added.add(next.id);
        break;
      }
      case "removeNode": {
        const removed = /* @__PURE__ */ new Set([p.id]);
        let count = -1;
        while (count !== removed.size) {
          count = removed.size;
          for (const n of nodes) if (n.parent && removed.has(n.parent)) removed.add(n.id);
        }
        for (const id of removed) diff.removed.add(id);
        const cut = new Set(edges.filter((e) => removed.has(e.source) || removed.has(e.target)).map((e) => e.id));
        for (const id of cut) diff.removedEdges.add(id);
        nodes = nodes.filter((n) => !removed.has(n.id));
        edges = edges.filter((e) => !cut.has(e.id));
        flows = flows.map((f) => ({ ...f, steps: f.steps.filter((s) => !removed.has(s.from) && !removed.has(s.to) && !cut.has(s.edge ?? "")) }));
        break;
      }
      case "addEdge":
        edges.push({ ...p.edge, lifecycle: p.edge.lifecycle ?? "planned" });
        diff.addedEdges.add(p.edge.id);
        break;
      case "removeEdge":
        edges = edges.filter((e) => e.id !== p.id);
        flows = flows.map((f) => ({ ...f, steps: f.steps.filter((s) => s.edge !== p.id) }));
        diff.removedEdges.add(p.id);
        break;
    }
    flows = flows.filter((f) => f.steps.length > 0);
    const result = validateGraph({ ...working, nodes, edges, flows }, false);
    if (!result.ok) fail(i, result.errors.map((e) => `${e.path}: ${e.message}`).join("; "));
  });
  return { graph: { ...working, nodes: nodes.map((n) => ({ ...n, alternatives: n.alternatives ? { ...n.alternatives, options: n.alternatives.options?.map((o) => ({ ...o, scenario: void 0 })) } : void 0 })), edges, flows, scenarios: [] }, diff };
}
function impactOf(idx, id) {
  const subtree = /* @__PURE__ */ new Set([id]);
  const stack = [id];
  while (stack.length) {
    const cur = stack.pop();
    for (const k of idx.children.get(cur) ?? []) if (!subtree.has(k.id)) {
      subtree.add(k.id);
      stack.push(k.id);
    }
  }
  const direct = /* @__PURE__ */ new Set();
  const callers = /* @__PURE__ */ new Map();
  for (const e of idx.graph.edges) {
    const list = callers.get(e.target) ?? [];
    list.push(e.source);
    callers.set(e.target, list);
    if (subtree.has(e.source) && !subtree.has(e.target)) direct.add(e.target);
    if (subtree.has(e.target) && !subtree.has(e.source)) direct.add(e.source);
  }
  const upstream = /* @__PURE__ */ new Set();
  const q = [...subtree];
  while (q.length) {
    const cur = q.shift();
    for (const s of callers.get(cur) ?? []) {
      if (subtree.has(s) || upstream.has(s)) continue;
      upstream.add(s);
      q.push(s);
    }
  }
  const node = idx.byId.get(id);
  const mustKeep = new Set(node?.contracts?.exposes ?? []);
  for (const e of idx.graph.edges) {
    if (subtree.has(e.target) && !subtree.has(e.source)) {
      const label = typeof e.label === "string" ? e.label : e.label ? Object.values(e.label)[0] : void 0;
      if (e.protocol || label) mustKeep.add([e.protocol, label].filter(Boolean).join(": "));
    }
  }
  const flows = (idx.graph.flows ?? []).filter((f) => f.steps.some((s) => subtree.has(s.from) || subtree.has(s.to))).map((f) => f.id);
  return { direct: [...direct], upstream: [...upstream], mustKeep: [...mustKeep], flows };
}

// node_modules/@sinclair/typebox/build/esm/type/guard/value.mjs
var value_exports = {};
__export(value_exports, {
  HasPropertyKey: () => HasPropertyKey,
  IsArray: () => IsArray,
  IsAsyncIterator: () => IsAsyncIterator,
  IsBigInt: () => IsBigInt,
  IsBoolean: () => IsBoolean,
  IsDate: () => IsDate,
  IsFunction: () => IsFunction,
  IsIterator: () => IsIterator,
  IsNull: () => IsNull,
  IsNumber: () => IsNumber,
  IsObject: () => IsObject,
  IsRegExp: () => IsRegExp,
  IsString: () => IsString,
  IsSymbol: () => IsSymbol,
  IsUint8Array: () => IsUint8Array,
  IsUndefined: () => IsUndefined
});
function HasPropertyKey(value, key) {
  return key in value;
}
function IsAsyncIterator(value) {
  return IsObject(value) && !IsArray(value) && !IsUint8Array(value) && Symbol.asyncIterator in value;
}
function IsArray(value) {
  return Array.isArray(value);
}
function IsBigInt(value) {
  return typeof value === "bigint";
}
function IsBoolean(value) {
  return typeof value === "boolean";
}
function IsDate(value) {
  return value instanceof globalThis.Date;
}
function IsFunction(value) {
  return typeof value === "function";
}
function IsIterator(value) {
  return IsObject(value) && !IsArray(value) && !IsUint8Array(value) && Symbol.iterator in value;
}
function IsNull(value) {
  return value === null;
}
function IsNumber(value) {
  return typeof value === "number";
}
function IsObject(value) {
  return typeof value === "object" && value !== null;
}
function IsRegExp(value) {
  return value instanceof globalThis.RegExp;
}
function IsString(value) {
  return typeof value === "string";
}
function IsSymbol(value) {
  return typeof value === "symbol";
}
function IsUint8Array(value) {
  return value instanceof globalThis.Uint8Array;
}
function IsUndefined(value) {
  return value === void 0;
}

// node_modules/@sinclair/typebox/build/esm/type/clone/value.mjs
function ArrayType(value) {
  return value.map((value2) => Visit(value2));
}
function DateType(value) {
  return new Date(value.getTime());
}
function Uint8ArrayType(value) {
  return new Uint8Array(value);
}
function RegExpType(value) {
  return new RegExp(value.source, value.flags);
}
function ObjectType(value) {
  const result = {};
  for (const key of Object.getOwnPropertyNames(value)) {
    result[key] = Visit(value[key]);
  }
  for (const key of Object.getOwnPropertySymbols(value)) {
    result[key] = Visit(value[key]);
  }
  return result;
}
function Visit(value) {
  return IsArray(value) ? ArrayType(value) : IsDate(value) ? DateType(value) : IsUint8Array(value) ? Uint8ArrayType(value) : IsRegExp(value) ? RegExpType(value) : IsObject(value) ? ObjectType(value) : value;
}
function Clone(value) {
  return Visit(value);
}

// node_modules/@sinclair/typebox/build/esm/type/clone/type.mjs
function CloneType(schema, options) {
  return options === void 0 ? Clone(schema) : Clone({ ...options, ...schema });
}

// node_modules/@sinclair/typebox/build/esm/value/guard/guard.mjs
function IsAsyncIterator2(value) {
  return IsObject2(value) && globalThis.Symbol.asyncIterator in value;
}
function IsIterator2(value) {
  return IsObject2(value) && globalThis.Symbol.iterator in value;
}
function IsStandardObject(value) {
  return IsObject2(value) && (globalThis.Object.getPrototypeOf(value) === Object.prototype || globalThis.Object.getPrototypeOf(value) === null);
}
function IsPromise(value) {
  return value instanceof globalThis.Promise;
}
function IsDate2(value) {
  return value instanceof Date && globalThis.Number.isFinite(value.getTime());
}
function IsMap(value) {
  return value instanceof globalThis.Map;
}
function IsSet(value) {
  return value instanceof globalThis.Set;
}
function IsTypedArray(value) {
  return globalThis.ArrayBuffer.isView(value);
}
function IsUint8Array2(value) {
  return value instanceof globalThis.Uint8Array;
}
function HasPropertyKey2(value, key) {
  return key in value;
}
function IsObject2(value) {
  return value !== null && typeof value === "object";
}
function IsArray2(value) {
  return globalThis.Array.isArray(value) && !globalThis.ArrayBuffer.isView(value);
}
function IsUndefined2(value) {
  return value === void 0;
}
function IsNull2(value) {
  return value === null;
}
function IsBoolean2(value) {
  return typeof value === "boolean";
}
function IsNumber2(value) {
  return typeof value === "number";
}
function IsInteger(value) {
  return globalThis.Number.isInteger(value);
}
function IsBigInt2(value) {
  return typeof value === "bigint";
}
function IsString2(value) {
  return typeof value === "string";
}
function IsFunction2(value) {
  return typeof value === "function";
}
function IsSymbol2(value) {
  return typeof value === "symbol";
}
function IsValueType(value) {
  return IsBigInt2(value) || IsBoolean2(value) || IsNull2(value) || IsNumber2(value) || IsString2(value) || IsSymbol2(value) || IsUndefined2(value);
}

// node_modules/@sinclair/typebox/build/esm/system/policy.mjs
var TypeSystemPolicy;
(function(TypeSystemPolicy2) {
  TypeSystemPolicy2.InstanceMode = "default";
  TypeSystemPolicy2.ExactOptionalPropertyTypes = false;
  TypeSystemPolicy2.AllowArrayObject = false;
  TypeSystemPolicy2.AllowNaN = false;
  TypeSystemPolicy2.AllowNullVoid = false;
  function IsExactOptionalProperty(value, key) {
    return TypeSystemPolicy2.ExactOptionalPropertyTypes ? key in value : value[key] !== void 0;
  }
  TypeSystemPolicy2.IsExactOptionalProperty = IsExactOptionalProperty;
  function IsObjectLike(value) {
    const isObject = IsObject2(value);
    return TypeSystemPolicy2.AllowArrayObject ? isObject : isObject && !IsArray2(value);
  }
  TypeSystemPolicy2.IsObjectLike = IsObjectLike;
  function IsRecordLike(value) {
    return IsObjectLike(value) && !(value instanceof Date) && !(value instanceof Uint8Array);
  }
  TypeSystemPolicy2.IsRecordLike = IsRecordLike;
  function IsNumberLike(value) {
    return TypeSystemPolicy2.AllowNaN ? IsNumber2(value) : Number.isFinite(value);
  }
  TypeSystemPolicy2.IsNumberLike = IsNumberLike;
  function IsVoidLike(value) {
    const isUndefined = IsUndefined2(value);
    return TypeSystemPolicy2.AllowNullVoid ? isUndefined || value === null : isUndefined;
  }
  TypeSystemPolicy2.IsVoidLike = IsVoidLike;
})(TypeSystemPolicy || (TypeSystemPolicy = {}));

// node_modules/@sinclair/typebox/build/esm/type/create/immutable.mjs
function ImmutableArray(value) {
  return globalThis.Object.freeze(value).map((value2) => Immutable(value2));
}
function ImmutableDate(value) {
  return value;
}
function ImmutableUint8Array(value) {
  return value;
}
function ImmutableRegExp(value) {
  return value;
}
function ImmutableObject(value) {
  const result = {};
  for (const key of Object.getOwnPropertyNames(value)) {
    result[key] = Immutable(value[key]);
  }
  for (const key of Object.getOwnPropertySymbols(value)) {
    result[key] = Immutable(value[key]);
  }
  return globalThis.Object.freeze(result);
}
function Immutable(value) {
  return IsArray(value) ? ImmutableArray(value) : IsDate(value) ? ImmutableDate(value) : IsUint8Array(value) ? ImmutableUint8Array(value) : IsRegExp(value) ? ImmutableRegExp(value) : IsObject(value) ? ImmutableObject(value) : value;
}

// node_modules/@sinclair/typebox/build/esm/type/create/type.mjs
function CreateType(schema, options) {
  const result = options !== void 0 ? { ...options, ...schema } : schema;
  switch (TypeSystemPolicy.InstanceMode) {
    case "freeze":
      return Immutable(result);
    case "clone":
      return Clone(result);
    default:
      return result;
  }
}

// node_modules/@sinclair/typebox/build/esm/type/error/error.mjs
var TypeBoxError = class extends Error {
  constructor(message) {
    super(message);
  }
};

// node_modules/@sinclair/typebox/build/esm/type/symbols/symbols.mjs
var TransformKind = Symbol.for("TypeBox.Transform");
var ReadonlyKind = Symbol.for("TypeBox.Readonly");
var OptionalKind = Symbol.for("TypeBox.Optional");
var Hint = Symbol.for("TypeBox.Hint");
var Kind = Symbol.for("TypeBox.Kind");

// node_modules/@sinclair/typebox/build/esm/type/guard/kind.mjs
function IsReadonly(value) {
  return IsObject(value) && value[ReadonlyKind] === "Readonly";
}
function IsOptional(value) {
  return IsObject(value) && value[OptionalKind] === "Optional";
}
function IsAny(value) {
  return IsKindOf(value, "Any");
}
function IsArgument(value) {
  return IsKindOf(value, "Argument");
}
function IsArray3(value) {
  return IsKindOf(value, "Array");
}
function IsAsyncIterator3(value) {
  return IsKindOf(value, "AsyncIterator");
}
function IsBigInt3(value) {
  return IsKindOf(value, "BigInt");
}
function IsBoolean3(value) {
  return IsKindOf(value, "Boolean");
}
function IsComputed(value) {
  return IsKindOf(value, "Computed");
}
function IsConstructor(value) {
  return IsKindOf(value, "Constructor");
}
function IsDate3(value) {
  return IsKindOf(value, "Date");
}
function IsFunction3(value) {
  return IsKindOf(value, "Function");
}
function IsInteger2(value) {
  return IsKindOf(value, "Integer");
}
function IsIntersect(value) {
  return IsKindOf(value, "Intersect");
}
function IsIterator3(value) {
  return IsKindOf(value, "Iterator");
}
function IsKindOf(value, kind) {
  return IsObject(value) && Kind in value && value[Kind] === kind;
}
function IsLiteralValue(value) {
  return IsBoolean(value) || IsNumber(value) || IsString(value);
}
function IsLiteral(value) {
  return IsKindOf(value, "Literal");
}
function IsMappedKey(value) {
  return IsKindOf(value, "MappedKey");
}
function IsMappedResult(value) {
  return IsKindOf(value, "MappedResult");
}
function IsNever(value) {
  return IsKindOf(value, "Never");
}
function IsNot(value) {
  return IsKindOf(value, "Not");
}
function IsNull3(value) {
  return IsKindOf(value, "Null");
}
function IsNumber3(value) {
  return IsKindOf(value, "Number");
}
function IsObject3(value) {
  return IsKindOf(value, "Object");
}
function IsPromise2(value) {
  return IsKindOf(value, "Promise");
}
function IsRecord(value) {
  return IsKindOf(value, "Record");
}
function IsRef(value) {
  return IsKindOf(value, "Ref");
}
function IsRegExp2(value) {
  return IsKindOf(value, "RegExp");
}
function IsString3(value) {
  return IsKindOf(value, "String");
}
function IsSymbol3(value) {
  return IsKindOf(value, "Symbol");
}
function IsTemplateLiteral(value) {
  return IsKindOf(value, "TemplateLiteral");
}
function IsThis(value) {
  return IsKindOf(value, "This");
}
function IsTransform(value) {
  return IsObject(value) && TransformKind in value;
}
function IsTuple(value) {
  return IsKindOf(value, "Tuple");
}
function IsUndefined3(value) {
  return IsKindOf(value, "Undefined");
}
function IsUnion(value) {
  return IsKindOf(value, "Union");
}
function IsUint8Array3(value) {
  return IsKindOf(value, "Uint8Array");
}
function IsUnknown(value) {
  return IsKindOf(value, "Unknown");
}
function IsUnsafe(value) {
  return IsKindOf(value, "Unsafe");
}
function IsVoid(value) {
  return IsKindOf(value, "Void");
}
function IsKind(value) {
  return IsObject(value) && Kind in value && IsString(value[Kind]);
}
function IsSchema(value) {
  return IsAny(value) || IsArgument(value) || IsArray3(value) || IsBoolean3(value) || IsBigInt3(value) || IsAsyncIterator3(value) || IsComputed(value) || IsConstructor(value) || IsDate3(value) || IsFunction3(value) || IsInteger2(value) || IsIntersect(value) || IsIterator3(value) || IsLiteral(value) || IsMappedKey(value) || IsMappedResult(value) || IsNever(value) || IsNot(value) || IsNull3(value) || IsNumber3(value) || IsObject3(value) || IsPromise2(value) || IsRecord(value) || IsRef(value) || IsRegExp2(value) || IsString3(value) || IsSymbol3(value) || IsTemplateLiteral(value) || IsThis(value) || IsTuple(value) || IsUndefined3(value) || IsUnion(value) || IsUint8Array3(value) || IsUnknown(value) || IsUnsafe(value) || IsVoid(value) || IsKind(value);
}

// node_modules/@sinclair/typebox/build/esm/type/guard/type.mjs
var type_exports = {};
__export(type_exports, {
  IsAny: () => IsAny2,
  IsArgument: () => IsArgument2,
  IsArray: () => IsArray4,
  IsAsyncIterator: () => IsAsyncIterator4,
  IsBigInt: () => IsBigInt4,
  IsBoolean: () => IsBoolean4,
  IsComputed: () => IsComputed2,
  IsConstructor: () => IsConstructor2,
  IsDate: () => IsDate4,
  IsFunction: () => IsFunction4,
  IsImport: () => IsImport,
  IsInteger: () => IsInteger3,
  IsIntersect: () => IsIntersect2,
  IsIterator: () => IsIterator4,
  IsKind: () => IsKind2,
  IsKindOf: () => IsKindOf2,
  IsLiteral: () => IsLiteral2,
  IsLiteralBoolean: () => IsLiteralBoolean,
  IsLiteralNumber: () => IsLiteralNumber,
  IsLiteralString: () => IsLiteralString,
  IsLiteralValue: () => IsLiteralValue2,
  IsMappedKey: () => IsMappedKey2,
  IsMappedResult: () => IsMappedResult2,
  IsNever: () => IsNever2,
  IsNot: () => IsNot2,
  IsNull: () => IsNull4,
  IsNumber: () => IsNumber4,
  IsObject: () => IsObject4,
  IsOptional: () => IsOptional2,
  IsPromise: () => IsPromise3,
  IsProperties: () => IsProperties,
  IsReadonly: () => IsReadonly2,
  IsRecord: () => IsRecord2,
  IsRecursive: () => IsRecursive,
  IsRef: () => IsRef2,
  IsRegExp: () => IsRegExp3,
  IsSchema: () => IsSchema2,
  IsString: () => IsString4,
  IsSymbol: () => IsSymbol4,
  IsTemplateLiteral: () => IsTemplateLiteral2,
  IsThis: () => IsThis2,
  IsTransform: () => IsTransform2,
  IsTuple: () => IsTuple2,
  IsUint8Array: () => IsUint8Array4,
  IsUndefined: () => IsUndefined4,
  IsUnion: () => IsUnion2,
  IsUnionLiteral: () => IsUnionLiteral,
  IsUnknown: () => IsUnknown2,
  IsUnsafe: () => IsUnsafe2,
  IsVoid: () => IsVoid2,
  TypeGuardUnknownTypeError: () => TypeGuardUnknownTypeError
});
var TypeGuardUnknownTypeError = class extends TypeBoxError {
};
var KnownTypes = [
  "Argument",
  "Any",
  "Array",
  "AsyncIterator",
  "BigInt",
  "Boolean",
  "Computed",
  "Constructor",
  "Date",
  "Enum",
  "Function",
  "Integer",
  "Intersect",
  "Iterator",
  "Literal",
  "MappedKey",
  "MappedResult",
  "Not",
  "Null",
  "Number",
  "Object",
  "Promise",
  "Record",
  "Ref",
  "RegExp",
  "String",
  "Symbol",
  "TemplateLiteral",
  "This",
  "Tuple",
  "Undefined",
  "Union",
  "Uint8Array",
  "Unknown",
  "Void"
];
function IsPattern(value) {
  try {
    new RegExp(value);
    return true;
  } catch {
    return false;
  }
}
function IsControlCharacterFree(value) {
  if (!IsString(value))
    return false;
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (code >= 7 && code <= 13 || code === 27 || code === 127) {
      return false;
    }
  }
  return true;
}
function IsAdditionalProperties(value) {
  return IsOptionalBoolean(value) || IsSchema2(value);
}
function IsOptionalBigInt(value) {
  return IsUndefined(value) || IsBigInt(value);
}
function IsOptionalNumber(value) {
  return IsUndefined(value) || IsNumber(value);
}
function IsOptionalBoolean(value) {
  return IsUndefined(value) || IsBoolean(value);
}
function IsOptionalString(value) {
  return IsUndefined(value) || IsString(value);
}
function IsOptionalPattern(value) {
  return IsUndefined(value) || IsString(value) && IsControlCharacterFree(value) && IsPattern(value);
}
function IsOptionalFormat(value) {
  return IsUndefined(value) || IsString(value) && IsControlCharacterFree(value);
}
function IsOptionalSchema(value) {
  return IsUndefined(value) || IsSchema2(value);
}
function IsReadonly2(value) {
  return IsObject(value) && value[ReadonlyKind] === "Readonly";
}
function IsOptional2(value) {
  return IsObject(value) && value[OptionalKind] === "Optional";
}
function IsAny2(value) {
  return IsKindOf2(value, "Any") && IsOptionalString(value.$id);
}
function IsArgument2(value) {
  return IsKindOf2(value, "Argument") && IsNumber(value.index);
}
function IsArray4(value) {
  return IsKindOf2(value, "Array") && value.type === "array" && IsOptionalString(value.$id) && IsSchema2(value.items) && IsOptionalNumber(value.minItems) && IsOptionalNumber(value.maxItems) && IsOptionalBoolean(value.uniqueItems) && IsOptionalSchema(value.contains) && IsOptionalNumber(value.minContains) && IsOptionalNumber(value.maxContains);
}
function IsAsyncIterator4(value) {
  return IsKindOf2(value, "AsyncIterator") && value.type === "AsyncIterator" && IsOptionalString(value.$id) && IsSchema2(value.items);
}
function IsBigInt4(value) {
  return IsKindOf2(value, "BigInt") && value.type === "bigint" && IsOptionalString(value.$id) && IsOptionalBigInt(value.exclusiveMaximum) && IsOptionalBigInt(value.exclusiveMinimum) && IsOptionalBigInt(value.maximum) && IsOptionalBigInt(value.minimum) && IsOptionalBigInt(value.multipleOf);
}
function IsBoolean4(value) {
  return IsKindOf2(value, "Boolean") && value.type === "boolean" && IsOptionalString(value.$id);
}
function IsComputed2(value) {
  return IsKindOf2(value, "Computed") && IsString(value.target) && IsArray(value.parameters) && value.parameters.every((schema) => IsSchema2(schema));
}
function IsConstructor2(value) {
  return IsKindOf2(value, "Constructor") && value.type === "Constructor" && IsOptionalString(value.$id) && IsArray(value.parameters) && value.parameters.every((schema) => IsSchema2(schema)) && IsSchema2(value.returns);
}
function IsDate4(value) {
  return IsKindOf2(value, "Date") && value.type === "Date" && IsOptionalString(value.$id) && IsOptionalNumber(value.exclusiveMaximumTimestamp) && IsOptionalNumber(value.exclusiveMinimumTimestamp) && IsOptionalNumber(value.maximumTimestamp) && IsOptionalNumber(value.minimumTimestamp) && IsOptionalNumber(value.multipleOfTimestamp);
}
function IsFunction4(value) {
  return IsKindOf2(value, "Function") && value.type === "Function" && IsOptionalString(value.$id) && IsArray(value.parameters) && value.parameters.every((schema) => IsSchema2(schema)) && IsSchema2(value.returns);
}
function IsImport(value) {
  return IsKindOf2(value, "Import") && HasPropertyKey(value, "$defs") && IsObject(value.$defs) && IsProperties(value.$defs) && HasPropertyKey(value, "$ref") && IsString(value.$ref) && value.$ref in value.$defs;
}
function IsInteger3(value) {
  return IsKindOf2(value, "Integer") && value.type === "integer" && IsOptionalString(value.$id) && IsOptionalNumber(value.exclusiveMaximum) && IsOptionalNumber(value.exclusiveMinimum) && IsOptionalNumber(value.maximum) && IsOptionalNumber(value.minimum) && IsOptionalNumber(value.multipleOf);
}
function IsProperties(value) {
  return IsObject(value) && Object.entries(value).every(([key, schema]) => IsControlCharacterFree(key) && IsSchema2(schema));
}
function IsIntersect2(value) {
  return IsKindOf2(value, "Intersect") && (IsString(value.type) && value.type !== "object" ? false : true) && IsArray(value.allOf) && value.allOf.every((schema) => IsSchema2(schema) && !IsTransform2(schema)) && IsOptionalString(value.type) && (IsOptionalBoolean(value.unevaluatedProperties) || IsOptionalSchema(value.unevaluatedProperties)) && IsOptionalString(value.$id);
}
function IsIterator4(value) {
  return IsKindOf2(value, "Iterator") && value.type === "Iterator" && IsOptionalString(value.$id) && IsSchema2(value.items);
}
function IsKindOf2(value, kind) {
  return IsObject(value) && Kind in value && value[Kind] === kind;
}
function IsLiteralString(value) {
  return IsLiteral2(value) && IsString(value.const);
}
function IsLiteralNumber(value) {
  return IsLiteral2(value) && IsNumber(value.const);
}
function IsLiteralBoolean(value) {
  return IsLiteral2(value) && IsBoolean(value.const);
}
function IsLiteral2(value) {
  return IsKindOf2(value, "Literal") && IsOptionalString(value.$id) && IsLiteralValue2(value.const);
}
function IsLiteralValue2(value) {
  return IsBoolean(value) || IsNumber(value) || IsString(value);
}
function IsMappedKey2(value) {
  return IsKindOf2(value, "MappedKey") && IsArray(value.keys) && value.keys.every((key) => IsNumber(key) || IsString(key));
}
function IsMappedResult2(value) {
  return IsKindOf2(value, "MappedResult") && IsProperties(value.properties);
}
function IsNever2(value) {
  return IsKindOf2(value, "Never") && IsObject(value.not) && Object.getOwnPropertyNames(value.not).length === 0;
}
function IsNot2(value) {
  return IsKindOf2(value, "Not") && IsSchema2(value.not);
}
function IsNull4(value) {
  return IsKindOf2(value, "Null") && value.type === "null" && IsOptionalString(value.$id);
}
function IsNumber4(value) {
  return IsKindOf2(value, "Number") && value.type === "number" && IsOptionalString(value.$id) && IsOptionalNumber(value.exclusiveMaximum) && IsOptionalNumber(value.exclusiveMinimum) && IsOptionalNumber(value.maximum) && IsOptionalNumber(value.minimum) && IsOptionalNumber(value.multipleOf);
}
function IsObject4(value) {
  return IsKindOf2(value, "Object") && value.type === "object" && IsOptionalString(value.$id) && IsProperties(value.properties) && IsAdditionalProperties(value.additionalProperties) && IsOptionalNumber(value.minProperties) && IsOptionalNumber(value.maxProperties);
}
function IsPromise3(value) {
  return IsKindOf2(value, "Promise") && value.type === "Promise" && IsOptionalString(value.$id) && IsSchema2(value.item);
}
function IsRecord2(value) {
  return IsKindOf2(value, "Record") && value.type === "object" && IsOptionalString(value.$id) && IsAdditionalProperties(value.additionalProperties) && IsObject(value.patternProperties) && ((schema) => {
    const keys = Object.getOwnPropertyNames(schema.patternProperties);
    return keys.length === 1 && IsPattern(keys[0]) && IsObject(schema.patternProperties) && IsSchema2(schema.patternProperties[keys[0]]);
  })(value);
}
function IsRecursive(value) {
  return IsObject(value) && Hint in value && value[Hint] === "Recursive";
}
function IsRef2(value) {
  return IsKindOf2(value, "Ref") && IsOptionalString(value.$id) && IsString(value.$ref);
}
function IsRegExp3(value) {
  return IsKindOf2(value, "RegExp") && IsOptionalString(value.$id) && IsString(value.source) && IsString(value.flags) && IsOptionalNumber(value.maxLength) && IsOptionalNumber(value.minLength);
}
function IsString4(value) {
  return IsKindOf2(value, "String") && value.type === "string" && IsOptionalString(value.$id) && IsOptionalNumber(value.minLength) && IsOptionalNumber(value.maxLength) && IsOptionalPattern(value.pattern) && IsOptionalFormat(value.format);
}
function IsSymbol4(value) {
  return IsKindOf2(value, "Symbol") && value.type === "symbol" && IsOptionalString(value.$id);
}
function IsTemplateLiteral2(value) {
  return IsKindOf2(value, "TemplateLiteral") && value.type === "string" && IsString(value.pattern) && value.pattern[0] === "^" && value.pattern[value.pattern.length - 1] === "$";
}
function IsThis2(value) {
  return IsKindOf2(value, "This") && IsOptionalString(value.$id) && IsString(value.$ref);
}
function IsTransform2(value) {
  return IsObject(value) && TransformKind in value;
}
function IsTuple2(value) {
  return IsKindOf2(value, "Tuple") && value.type === "array" && IsOptionalString(value.$id) && IsNumber(value.minItems) && IsNumber(value.maxItems) && value.minItems === value.maxItems && // empty
  (IsUndefined(value.items) && IsUndefined(value.additionalItems) && value.minItems === 0 || IsArray(value.items) && value.items.every((schema) => IsSchema2(schema)));
}
function IsUndefined4(value) {
  return IsKindOf2(value, "Undefined") && value.type === "undefined" && IsOptionalString(value.$id);
}
function IsUnionLiteral(value) {
  return IsUnion2(value) && value.anyOf.every((schema) => IsLiteralString(schema) || IsLiteralNumber(schema));
}
function IsUnion2(value) {
  return IsKindOf2(value, "Union") && IsOptionalString(value.$id) && IsObject(value) && IsArray(value.anyOf) && value.anyOf.every((schema) => IsSchema2(schema));
}
function IsUint8Array4(value) {
  return IsKindOf2(value, "Uint8Array") && value.type === "Uint8Array" && IsOptionalString(value.$id) && IsOptionalNumber(value.minByteLength) && IsOptionalNumber(value.maxByteLength);
}
function IsUnknown2(value) {
  return IsKindOf2(value, "Unknown") && IsOptionalString(value.$id);
}
function IsUnsafe2(value) {
  return IsKindOf2(value, "Unsafe");
}
function IsVoid2(value) {
  return IsKindOf2(value, "Void") && value.type === "void" && IsOptionalString(value.$id);
}
function IsKind2(value) {
  return IsObject(value) && Kind in value && IsString(value[Kind]) && !KnownTypes.includes(value[Kind]);
}
function IsSchema2(value) {
  return IsObject(value) && (IsAny2(value) || IsArgument2(value) || IsArray4(value) || IsBoolean4(value) || IsBigInt4(value) || IsAsyncIterator4(value) || IsComputed2(value) || IsConstructor2(value) || IsDate4(value) || IsFunction4(value) || IsInteger3(value) || IsIntersect2(value) || IsIterator4(value) || IsLiteral2(value) || IsMappedKey2(value) || IsMappedResult2(value) || IsNever2(value) || IsNot2(value) || IsNull4(value) || IsNumber4(value) || IsObject4(value) || IsPromise3(value) || IsRecord2(value) || IsRef2(value) || IsRegExp3(value) || IsString4(value) || IsSymbol4(value) || IsTemplateLiteral2(value) || IsThis2(value) || IsTuple2(value) || IsUndefined4(value) || IsUnion2(value) || IsUint8Array4(value) || IsUnknown2(value) || IsUnsafe2(value) || IsVoid2(value) || IsKind2(value));
}

// node_modules/@sinclair/typebox/build/esm/type/patterns/patterns.mjs
var PatternBoolean = "(true|false)";
var PatternNumber = "(0|[1-9][0-9]*)";
var PatternString = "(.*)";
var PatternNever = "(?!.*)";
var PatternBooleanExact = `^${PatternBoolean}$`;
var PatternNumberExact = `^${PatternNumber}$`;
var PatternStringExact = `^${PatternString}$`;
var PatternNeverExact = `^${PatternNever}$`;

// node_modules/@sinclair/typebox/build/esm/type/registry/format.mjs
var format_exports = {};
__export(format_exports, {
  Clear: () => Clear,
  Delete: () => Delete,
  Entries: () => Entries,
  Get: () => Get,
  Has: () => Has,
  Set: () => Set2
});
var map = /* @__PURE__ */ new Map();
function Entries() {
  return new Map(map);
}
function Clear() {
  return map.clear();
}
function Delete(format) {
  return map.delete(format);
}
function Has(format) {
  return map.has(format);
}
function Set2(format, func) {
  map.set(format, func);
}
function Get(format) {
  return map.get(format);
}

// node_modules/@sinclair/typebox/build/esm/type/registry/type.mjs
var type_exports2 = {};
__export(type_exports2, {
  Clear: () => Clear2,
  Delete: () => Delete2,
  Entries: () => Entries2,
  Get: () => Get2,
  Has: () => Has2,
  Set: () => Set3
});
var map2 = /* @__PURE__ */ new Map();
function Entries2() {
  return new Map(map2);
}
function Clear2() {
  return map2.clear();
}
function Delete2(kind) {
  return map2.delete(kind);
}
function Has2(kind) {
  return map2.has(kind);
}
function Set3(kind, func) {
  map2.set(kind, func);
}
function Get2(kind) {
  return map2.get(kind);
}

// node_modules/@sinclair/typebox/build/esm/type/sets/set.mjs
function SetIncludes(T, S) {
  return T.includes(S);
}
function SetDistinct(T) {
  return [...new Set(T)];
}
function SetIntersect(T, S) {
  return T.filter((L) => S.includes(L));
}
function SetIntersectManyResolve(T, Init) {
  return T.reduce((Acc, L) => {
    return SetIntersect(Acc, L);
  }, Init);
}
function SetIntersectMany(T) {
  return T.length === 1 ? T[0] : T.length > 1 ? SetIntersectManyResolve(T.slice(1), T[0]) : [];
}
function SetUnionMany(T) {
  const Acc = [];
  for (const L of T)
    Acc.push(...L);
  return Acc;
}

// node_modules/@sinclair/typebox/build/esm/type/any/any.mjs
function Any(options) {
  return CreateType({ [Kind]: "Any" }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/array/array.mjs
function Array2(items, options) {
  return CreateType({ [Kind]: "Array", type: "array", items }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/argument/argument.mjs
function Argument(index) {
  return CreateType({ [Kind]: "Argument", index });
}

// node_modules/@sinclair/typebox/build/esm/type/async-iterator/async-iterator.mjs
function AsyncIterator(items, options) {
  return CreateType({ [Kind]: "AsyncIterator", type: "AsyncIterator", items }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/computed/computed.mjs
function Computed(target, parameters, options) {
  return CreateType({ [Kind]: "Computed", target, parameters }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/discard/discard.mjs
function DiscardKey(value, key) {
  const { [key]: _, ...rest } = value;
  return rest;
}
function Discard(value, keys) {
  return keys.reduce((acc, key) => DiscardKey(acc, key), value);
}

// node_modules/@sinclair/typebox/build/esm/type/never/never.mjs
function Never(options) {
  return CreateType({ [Kind]: "Never", not: {} }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/mapped/mapped-result.mjs
function MappedResult(properties) {
  return CreateType({
    [Kind]: "MappedResult",
    properties
  });
}

// node_modules/@sinclair/typebox/build/esm/type/constructor/constructor.mjs
function Constructor(parameters, returns, options) {
  return CreateType({ [Kind]: "Constructor", type: "Constructor", parameters, returns }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/function/function.mjs
function Function(parameters, returns, options) {
  return CreateType({ [Kind]: "Function", type: "Function", parameters, returns }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/union/union-create.mjs
function UnionCreate(T, options) {
  return CreateType({ [Kind]: "Union", anyOf: T }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/union/union-evaluated.mjs
function IsUnionOptional(types) {
  return types.some((type) => IsOptional(type));
}
function RemoveOptionalFromRest(types) {
  return types.map((left) => IsOptional(left) ? RemoveOptionalFromType(left) : left);
}
function RemoveOptionalFromType(T) {
  return Discard(T, [OptionalKind]);
}
function ResolveUnion(types, options) {
  const isOptional = IsUnionOptional(types);
  return isOptional ? Optional(UnionCreate(RemoveOptionalFromRest(types), options)) : UnionCreate(RemoveOptionalFromRest(types), options);
}
function UnionEvaluated(T, options) {
  return T.length === 1 ? CreateType(T[0], options) : T.length === 0 ? Never(options) : ResolveUnion(T, options);
}

// node_modules/@sinclair/typebox/build/esm/type/union/union.mjs
function Union(types, options) {
  return types.length === 0 ? Never(options) : types.length === 1 ? CreateType(types[0], options) : UnionCreate(types, options);
}

// node_modules/@sinclair/typebox/build/esm/type/template-literal/parse.mjs
var TemplateLiteralParserError = class extends TypeBoxError {
};
function Unescape(pattern) {
  return pattern.replace(/\\\$/g, "$").replace(/\\\*/g, "*").replace(/\\\^/g, "^").replace(/\\\|/g, "|").replace(/\\\(/g, "(").replace(/\\\)/g, ")");
}
function IsNonEscaped(pattern, index, char) {
  return pattern[index] === char && pattern.charCodeAt(index - 1) !== 92;
}
function IsOpenParen(pattern, index) {
  return IsNonEscaped(pattern, index, "(");
}
function IsCloseParen(pattern, index) {
  return IsNonEscaped(pattern, index, ")");
}
function IsSeparator(pattern, index) {
  return IsNonEscaped(pattern, index, "|");
}
function IsGroup(pattern) {
  if (!(IsOpenParen(pattern, 0) && IsCloseParen(pattern, pattern.length - 1)))
    return false;
  let count = 0;
  for (let index = 0; index < pattern.length; index++) {
    if (IsOpenParen(pattern, index))
      count += 1;
    if (IsCloseParen(pattern, index))
      count -= 1;
    if (count === 0 && index !== pattern.length - 1)
      return false;
  }
  return true;
}
function InGroup(pattern) {
  return pattern.slice(1, pattern.length - 1);
}
function IsPrecedenceOr(pattern) {
  let count = 0;
  for (let index = 0; index < pattern.length; index++) {
    if (IsOpenParen(pattern, index))
      count += 1;
    if (IsCloseParen(pattern, index))
      count -= 1;
    if (IsSeparator(pattern, index) && count === 0)
      return true;
  }
  return false;
}
function IsPrecedenceAnd(pattern) {
  for (let index = 0; index < pattern.length; index++) {
    if (IsOpenParen(pattern, index))
      return true;
  }
  return false;
}
function Or(pattern) {
  let [count, start] = [0, 0];
  const expressions = [];
  for (let index = 0; index < pattern.length; index++) {
    if (IsOpenParen(pattern, index))
      count += 1;
    if (IsCloseParen(pattern, index))
      count -= 1;
    if (IsSeparator(pattern, index) && count === 0) {
      const range2 = pattern.slice(start, index);
      if (range2.length > 0)
        expressions.push(TemplateLiteralParse(range2));
      start = index + 1;
    }
  }
  const range = pattern.slice(start);
  if (range.length > 0)
    expressions.push(TemplateLiteralParse(range));
  if (expressions.length === 0)
    return { type: "const", const: "" };
  if (expressions.length === 1)
    return expressions[0];
  return { type: "or", expr: expressions };
}
function And(pattern) {
  function Group(value, index) {
    if (!IsOpenParen(value, index))
      throw new TemplateLiteralParserError(`TemplateLiteralParser: Index must point to open parens`);
    let count = 0;
    for (let scan = index; scan < value.length; scan++) {
      if (IsOpenParen(value, scan))
        count += 1;
      if (IsCloseParen(value, scan))
        count -= 1;
      if (count === 0)
        return [index, scan];
    }
    throw new TemplateLiteralParserError(`TemplateLiteralParser: Unclosed group parens in expression`);
  }
  function Range(pattern2, index) {
    for (let scan = index; scan < pattern2.length; scan++) {
      if (IsOpenParen(pattern2, scan))
        return [index, scan];
    }
    return [index, pattern2.length];
  }
  const expressions = [];
  for (let index = 0; index < pattern.length; index++) {
    if (IsOpenParen(pattern, index)) {
      const [start, end] = Group(pattern, index);
      const range = pattern.slice(start, end + 1);
      expressions.push(TemplateLiteralParse(range));
      index = end;
    } else {
      const [start, end] = Range(pattern, index);
      const range = pattern.slice(start, end);
      if (range.length > 0)
        expressions.push(TemplateLiteralParse(range));
      index = end - 1;
    }
  }
  return expressions.length === 0 ? { type: "const", const: "" } : expressions.length === 1 ? expressions[0] : { type: "and", expr: expressions };
}
function TemplateLiteralParse(pattern) {
  return IsGroup(pattern) ? TemplateLiteralParse(InGroup(pattern)) : IsPrecedenceOr(pattern) ? Or(pattern) : IsPrecedenceAnd(pattern) ? And(pattern) : { type: "const", const: Unescape(pattern) };
}
function TemplateLiteralParseExact(pattern) {
  return TemplateLiteralParse(pattern.slice(1, pattern.length - 1));
}

// node_modules/@sinclair/typebox/build/esm/type/template-literal/finite.mjs
var TemplateLiteralFiniteError = class extends TypeBoxError {
};
function IsNumberExpression(expression) {
  return expression.type === "or" && expression.expr.length === 2 && expression.expr[0].type === "const" && expression.expr[0].const === "0" && expression.expr[1].type === "const" && expression.expr[1].const === "[1-9][0-9]*";
}
function IsBooleanExpression(expression) {
  return expression.type === "or" && expression.expr.length === 2 && expression.expr[0].type === "const" && expression.expr[0].const === "true" && expression.expr[1].type === "const" && expression.expr[1].const === "false";
}
function IsStringExpression(expression) {
  return expression.type === "const" && expression.const === ".*";
}
function IsTemplateLiteralExpressionFinite(expression) {
  return IsNumberExpression(expression) || IsStringExpression(expression) ? false : IsBooleanExpression(expression) ? true : expression.type === "and" ? expression.expr.every((expr) => IsTemplateLiteralExpressionFinite(expr)) : expression.type === "or" ? expression.expr.every((expr) => IsTemplateLiteralExpressionFinite(expr)) : expression.type === "const" ? true : (() => {
    throw new TemplateLiteralFiniteError(`Unknown expression type`);
  })();
}
function IsTemplateLiteralFinite(schema) {
  const expression = TemplateLiteralParseExact(schema.pattern);
  return IsTemplateLiteralExpressionFinite(expression);
}

// node_modules/@sinclair/typebox/build/esm/type/template-literal/generate.mjs
var TemplateLiteralGenerateError = class extends TypeBoxError {
};
function* GenerateReduce(buffer) {
  if (buffer.length === 1)
    return yield* buffer[0];
  for (const left of buffer[0]) {
    for (const right of GenerateReduce(buffer.slice(1))) {
      yield `${left}${right}`;
    }
  }
}
function* GenerateAnd(expression) {
  return yield* GenerateReduce(expression.expr.map((expr) => [...TemplateLiteralExpressionGenerate(expr)]));
}
function* GenerateOr(expression) {
  for (const expr of expression.expr)
    yield* TemplateLiteralExpressionGenerate(expr);
}
function* GenerateConst(expression) {
  return yield expression.const;
}
function* TemplateLiteralExpressionGenerate(expression) {
  return expression.type === "and" ? yield* GenerateAnd(expression) : expression.type === "or" ? yield* GenerateOr(expression) : expression.type === "const" ? yield* GenerateConst(expression) : (() => {
    throw new TemplateLiteralGenerateError("Unknown expression");
  })();
}
function TemplateLiteralGenerate(schema) {
  const expression = TemplateLiteralParseExact(schema.pattern);
  return IsTemplateLiteralExpressionFinite(expression) ? [...TemplateLiteralExpressionGenerate(expression)] : [];
}

// node_modules/@sinclair/typebox/build/esm/type/literal/literal.mjs
function Literal(value, options) {
  return CreateType({
    [Kind]: "Literal",
    const: value,
    type: typeof value
  }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/boolean/boolean.mjs
function Boolean2(options) {
  return CreateType({ [Kind]: "Boolean", type: "boolean" }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/bigint/bigint.mjs
function BigInt2(options) {
  return CreateType({ [Kind]: "BigInt", type: "bigint" }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/number/number.mjs
function Number2(options) {
  return CreateType({ [Kind]: "Number", type: "number" }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/string/string.mjs
function String2(options) {
  return CreateType({ [Kind]: "String", type: "string" }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/template-literal/syntax.mjs
function* FromUnion(syntax) {
  const trim = syntax.trim().replace(/"|'/g, "");
  return trim === "boolean" ? yield Boolean2() : trim === "number" ? yield Number2() : trim === "bigint" ? yield BigInt2() : trim === "string" ? yield String2() : yield (() => {
    const literals = trim.split("|").map((literal) => Literal(literal.trim()));
    return literals.length === 0 ? Never() : literals.length === 1 ? literals[0] : UnionEvaluated(literals);
  })();
}
function* FromTerminal(syntax) {
  if (syntax[1] !== "{") {
    const L = Literal("$");
    const R = FromSyntax(syntax.slice(1));
    return yield* [L, ...R];
  }
  for (let i = 2; i < syntax.length; i++) {
    if (syntax[i] === "}") {
      const L = FromUnion(syntax.slice(2, i));
      const R = FromSyntax(syntax.slice(i + 1));
      return yield* [...L, ...R];
    }
  }
  yield Literal(syntax);
}
function* FromSyntax(syntax) {
  for (let i = 0; i < syntax.length; i++) {
    if (syntax[i] === "$") {
      const L = Literal(syntax.slice(0, i));
      const R = FromTerminal(syntax.slice(i));
      return yield* [L, ...R];
    }
  }
  yield Literal(syntax);
}
function TemplateLiteralSyntax(syntax) {
  return [...FromSyntax(syntax)];
}

// node_modules/@sinclair/typebox/build/esm/type/template-literal/pattern.mjs
var TemplateLiteralPatternError = class extends TypeBoxError {
};
function Escape(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Visit2(schema, acc) {
  return IsTemplateLiteral(schema) ? schema.pattern.slice(1, schema.pattern.length - 1) : IsUnion(schema) ? `(${schema.anyOf.map((schema2) => Visit2(schema2, acc)).join("|")})` : IsNumber3(schema) ? `${acc}${PatternNumber}` : IsInteger2(schema) ? `${acc}${PatternNumber}` : IsBigInt3(schema) ? `${acc}${PatternNumber}` : IsString3(schema) ? `${acc}${PatternString}` : IsLiteral(schema) ? `${acc}${Escape(schema.const.toString())}` : IsBoolean3(schema) ? `${acc}${PatternBoolean}` : (() => {
    throw new TemplateLiteralPatternError(`Unexpected Kind '${schema[Kind]}'`);
  })();
}
function TemplateLiteralPattern(kinds) {
  return `^${kinds.map((schema) => Visit2(schema, "")).join("")}$`;
}

// node_modules/@sinclair/typebox/build/esm/type/template-literal/union.mjs
function TemplateLiteralToUnion(schema) {
  const R = TemplateLiteralGenerate(schema);
  const L = R.map((S) => Literal(S));
  return UnionEvaluated(L);
}

// node_modules/@sinclair/typebox/build/esm/type/template-literal/template-literal.mjs
function TemplateLiteral(unresolved, options) {
  const pattern = IsString(unresolved) ? TemplateLiteralPattern(TemplateLiteralSyntax(unresolved)) : TemplateLiteralPattern(unresolved);
  return CreateType({ [Kind]: "TemplateLiteral", type: "string", pattern }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/indexed/indexed-property-keys.mjs
function FromTemplateLiteral(templateLiteral) {
  const keys = TemplateLiteralGenerate(templateLiteral);
  return keys.map((key) => key.toString());
}
function FromUnion2(types) {
  const result = [];
  for (const type of types)
    result.push(...IndexPropertyKeys(type));
  return result;
}
function FromLiteral(literalValue) {
  return [literalValue.toString()];
}
function IndexPropertyKeys(type) {
  return [...new Set(IsTemplateLiteral(type) ? FromTemplateLiteral(type) : IsUnion(type) ? FromUnion2(type.anyOf) : IsLiteral(type) ? FromLiteral(type.const) : IsNumber3(type) ? ["[number]"] : IsInteger2(type) ? ["[number]"] : [])];
}

// node_modules/@sinclair/typebox/build/esm/type/indexed/indexed-from-mapped-result.mjs
function FromProperties(type, properties, options) {
  const result = {};
  for (const K2 of Object.getOwnPropertyNames(properties)) {
    result[K2] = Index(type, IndexPropertyKeys(properties[K2]), options);
  }
  return result;
}
function FromMappedResult(type, mappedResult, options) {
  return FromProperties(type, mappedResult.properties, options);
}
function IndexFromMappedResult(type, mappedResult, options) {
  const properties = FromMappedResult(type, mappedResult, options);
  return MappedResult(properties);
}

// node_modules/@sinclair/typebox/build/esm/type/indexed/indexed.mjs
function FromRest(types, key) {
  return types.map((type) => IndexFromPropertyKey(type, key));
}
function FromIntersectRest(types) {
  return types.filter((type) => !IsNever(type));
}
function FromIntersect(types, key) {
  return IntersectEvaluated(FromIntersectRest(FromRest(types, key)));
}
function FromUnionRest(types) {
  return types.some((L) => IsNever(L)) ? [] : types;
}
function FromUnion3(types, key) {
  return UnionEvaluated(FromUnionRest(FromRest(types, key)));
}
function FromTuple(types, key) {
  return key in types ? types[key] : key === "[number]" ? UnionEvaluated(types) : Never();
}
function FromArray(type, key) {
  return key === "[number]" ? type : Never();
}
function FromProperty(properties, propertyKey) {
  return propertyKey in properties ? properties[propertyKey] : Never();
}
function IndexFromPropertyKey(type, propertyKey) {
  return IsIntersect(type) ? FromIntersect(type.allOf, propertyKey) : IsUnion(type) ? FromUnion3(type.anyOf, propertyKey) : IsTuple(type) ? FromTuple(type.items ?? [], propertyKey) : IsArray3(type) ? FromArray(type.items, propertyKey) : IsObject3(type) ? FromProperty(type.properties, propertyKey) : Never();
}
function IndexFromPropertyKeys(type, propertyKeys) {
  return propertyKeys.map((propertyKey) => IndexFromPropertyKey(type, propertyKey));
}
function FromSchema(type, propertyKeys) {
  return UnionEvaluated(IndexFromPropertyKeys(type, propertyKeys));
}
function Index(type, key, options) {
  if (IsRef(type) || IsRef(key)) {
    const error2 = `Index types using Ref parameters require both Type and Key to be of TSchema`;
    if (!IsSchema(type) || !IsSchema(key))
      throw new TypeBoxError(error2);
    return Computed("Index", [type, key]);
  }
  if (IsMappedResult(key))
    return IndexFromMappedResult(type, key, options);
  if (IsMappedKey(key))
    return IndexFromMappedKey(type, key, options);
  return CreateType(IsSchema(key) ? FromSchema(type, IndexPropertyKeys(key)) : FromSchema(type, key), options);
}

// node_modules/@sinclair/typebox/build/esm/type/indexed/indexed-from-mapped-key.mjs
function MappedIndexPropertyKey(type, key, options) {
  return { [key]: Index(type, [key], Clone(options)) };
}
function MappedIndexPropertyKeys(type, propertyKeys, options) {
  return propertyKeys.reduce((result, left) => {
    return { ...result, ...MappedIndexPropertyKey(type, left, options) };
  }, {});
}
function MappedIndexProperties(type, mappedKey, options) {
  return MappedIndexPropertyKeys(type, mappedKey.keys, options);
}
function IndexFromMappedKey(type, mappedKey, options) {
  const properties = MappedIndexProperties(type, mappedKey, options);
  return MappedResult(properties);
}

// node_modules/@sinclair/typebox/build/esm/type/iterator/iterator.mjs
function Iterator(items, options) {
  return CreateType({ [Kind]: "Iterator", type: "Iterator", items }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/object/object.mjs
function RequiredArray(properties) {
  return globalThis.Object.keys(properties).filter((key) => !IsOptional(properties[key]));
}
function _Object_(properties, options) {
  const required = RequiredArray(properties);
  const schema = required.length > 0 ? { [Kind]: "Object", type: "object", required, properties } : { [Kind]: "Object", type: "object", properties };
  return CreateType(schema, options);
}
var Object2 = _Object_;

// node_modules/@sinclair/typebox/build/esm/type/promise/promise.mjs
function Promise2(item, options) {
  return CreateType({ [Kind]: "Promise", type: "Promise", item }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/readonly/readonly.mjs
function RemoveReadonly(schema) {
  return CreateType(Discard(schema, [ReadonlyKind]));
}
function AddReadonly(schema) {
  return CreateType({ ...schema, [ReadonlyKind]: "Readonly" });
}
function ReadonlyWithFlag(schema, F) {
  return F === false ? RemoveReadonly(schema) : AddReadonly(schema);
}
function Readonly(schema, enable) {
  const F = enable ?? true;
  return IsMappedResult(schema) ? ReadonlyFromMappedResult(schema, F) : ReadonlyWithFlag(schema, F);
}

// node_modules/@sinclair/typebox/build/esm/type/readonly/readonly-from-mapped-result.mjs
function FromProperties2(K, F) {
  const Acc = {};
  for (const K2 of globalThis.Object.getOwnPropertyNames(K))
    Acc[K2] = Readonly(K[K2], F);
  return Acc;
}
function FromMappedResult2(R, F) {
  return FromProperties2(R.properties, F);
}
function ReadonlyFromMappedResult(R, F) {
  const P = FromMappedResult2(R, F);
  return MappedResult(P);
}

// node_modules/@sinclair/typebox/build/esm/type/tuple/tuple.mjs
function Tuple(types, options) {
  return CreateType(types.length > 0 ? { [Kind]: "Tuple", type: "array", items: types, additionalItems: false, minItems: types.length, maxItems: types.length } : { [Kind]: "Tuple", type: "array", minItems: types.length, maxItems: types.length }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/mapped/mapped.mjs
function FromMappedResult3(K, P) {
  return K in P ? FromSchemaType(K, P[K]) : MappedResult(P);
}
function MappedKeyToKnownMappedResultProperties(K) {
  return { [K]: Literal(K) };
}
function MappedKeyToUnknownMappedResultProperties(P) {
  const Acc = {};
  for (const L of P)
    Acc[L] = Literal(L);
  return Acc;
}
function MappedKeyToMappedResultProperties(K, P) {
  return SetIncludes(P, K) ? MappedKeyToKnownMappedResultProperties(K) : MappedKeyToUnknownMappedResultProperties(P);
}
function FromMappedKey(K, P) {
  const R = MappedKeyToMappedResultProperties(K, P);
  return FromMappedResult3(K, R);
}
function FromRest2(K, T) {
  return T.map((L) => FromSchemaType(K, L));
}
function FromProperties3(K, T) {
  const Acc = {};
  for (const K2 of globalThis.Object.getOwnPropertyNames(T))
    Acc[K2] = FromSchemaType(K, T[K2]);
  return Acc;
}
function FromSchemaType(K, T) {
  const options = { ...T };
  return (
    // unevaluated modifier types
    IsOptional(T) ? Optional(FromSchemaType(K, Discard(T, [OptionalKind]))) : IsReadonly(T) ? Readonly(FromSchemaType(K, Discard(T, [ReadonlyKind]))) : (
      // unevaluated mapped types
      IsMappedResult(T) ? FromMappedResult3(K, T.properties) : IsMappedKey(T) ? FromMappedKey(K, T.keys) : (
        // unevaluated types
        IsConstructor(T) ? Constructor(FromRest2(K, T.parameters), FromSchemaType(K, T.returns), options) : IsFunction3(T) ? Function(FromRest2(K, T.parameters), FromSchemaType(K, T.returns), options) : IsAsyncIterator3(T) ? AsyncIterator(FromSchemaType(K, T.items), options) : IsIterator3(T) ? Iterator(FromSchemaType(K, T.items), options) : IsIntersect(T) ? Intersect(FromRest2(K, T.allOf), options) : IsUnion(T) ? Union(FromRest2(K, T.anyOf), options) : IsTuple(T) ? Tuple(FromRest2(K, T.items ?? []), options) : IsObject3(T) ? Object2(FromProperties3(K, T.properties), options) : IsArray3(T) ? Array2(FromSchemaType(K, T.items), options) : IsPromise2(T) ? Promise2(FromSchemaType(K, T.item), options) : T
      )
    )
  );
}
function MappedFunctionReturnType(K, T) {
  const Acc = {};
  for (const L of K)
    Acc[L] = FromSchemaType(L, T);
  return Acc;
}
function Mapped(key, map3, options) {
  const K = IsSchema(key) ? IndexPropertyKeys(key) : key;
  const RT = map3({ [Kind]: "MappedKey", keys: K });
  const R = MappedFunctionReturnType(K, RT);
  return Object2(R, options);
}

// node_modules/@sinclair/typebox/build/esm/type/optional/optional.mjs
function RemoveOptional(schema) {
  return CreateType(Discard(schema, [OptionalKind]));
}
function AddOptional(schema) {
  return CreateType({ ...schema, [OptionalKind]: "Optional" });
}
function OptionalWithFlag(schema, F) {
  return F === false ? RemoveOptional(schema) : AddOptional(schema);
}
function Optional(schema, enable) {
  const F = enable ?? true;
  return IsMappedResult(schema) ? OptionalFromMappedResult(schema, F) : OptionalWithFlag(schema, F);
}

// node_modules/@sinclair/typebox/build/esm/type/optional/optional-from-mapped-result.mjs
function FromProperties4(P, F) {
  const Acc = {};
  for (const K2 of globalThis.Object.getOwnPropertyNames(P))
    Acc[K2] = Optional(P[K2], F);
  return Acc;
}
function FromMappedResult4(R, F) {
  return FromProperties4(R.properties, F);
}
function OptionalFromMappedResult(R, F) {
  const P = FromMappedResult4(R, F);
  return MappedResult(P);
}

// node_modules/@sinclair/typebox/build/esm/type/intersect/intersect-create.mjs
function IntersectCreate(T, options = {}) {
  const allObjects = T.every((schema) => IsObject3(schema));
  const clonedUnevaluatedProperties = IsSchema(options.unevaluatedProperties) ? { unevaluatedProperties: options.unevaluatedProperties } : {};
  return CreateType(options.unevaluatedProperties === false || IsSchema(options.unevaluatedProperties) || allObjects ? { ...clonedUnevaluatedProperties, [Kind]: "Intersect", type: "object", allOf: T } : { ...clonedUnevaluatedProperties, [Kind]: "Intersect", allOf: T }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/intersect/intersect-evaluated.mjs
function IsIntersectOptional(types) {
  return types.every((left) => IsOptional(left));
}
function RemoveOptionalFromType2(type) {
  return Discard(type, [OptionalKind]);
}
function RemoveOptionalFromRest2(types) {
  return types.map((left) => IsOptional(left) ? RemoveOptionalFromType2(left) : left);
}
function ResolveIntersect(types, options) {
  return IsIntersectOptional(types) ? Optional(IntersectCreate(RemoveOptionalFromRest2(types), options)) : IntersectCreate(RemoveOptionalFromRest2(types), options);
}
function IntersectEvaluated(types, options = {}) {
  if (types.length === 1)
    return CreateType(types[0], options);
  if (types.length === 0)
    return Never(options);
  if (types.some((schema) => IsTransform(schema)))
    throw new Error("Cannot intersect transform types");
  return ResolveIntersect(types, options);
}

// node_modules/@sinclair/typebox/build/esm/type/intersect/intersect.mjs
function Intersect(types, options) {
  if (types.length === 1)
    return CreateType(types[0], options);
  if (types.length === 0)
    return Never(options);
  if (types.some((schema) => IsTransform(schema)))
    throw new Error("Cannot intersect transform types");
  return IntersectCreate(types, options);
}

// node_modules/@sinclair/typebox/build/esm/type/ref/ref.mjs
function Ref(...args) {
  const [$ref, options] = typeof args[0] === "string" ? [args[0], args[1]] : [args[0].$id, args[1]];
  if (typeof $ref !== "string")
    throw new TypeBoxError("Ref: $ref must be a string");
  return CreateType({ [Kind]: "Ref", $ref }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/awaited/awaited.mjs
function FromComputed(target, parameters) {
  return Computed("Awaited", [Computed(target, parameters)]);
}
function FromRef($ref) {
  return Computed("Awaited", [Ref($ref)]);
}
function FromIntersect2(types) {
  return Intersect(FromRest3(types));
}
function FromUnion4(types) {
  return Union(FromRest3(types));
}
function FromPromise(type) {
  return Awaited(type);
}
function FromRest3(types) {
  return types.map((type) => Awaited(type));
}
function Awaited(type, options) {
  return CreateType(IsComputed(type) ? FromComputed(type.target, type.parameters) : IsIntersect(type) ? FromIntersect2(type.allOf) : IsUnion(type) ? FromUnion4(type.anyOf) : IsPromise2(type) ? FromPromise(type.item) : IsRef(type) ? FromRef(type.$ref) : type, options);
}

// node_modules/@sinclair/typebox/build/esm/type/keyof/keyof-property-keys.mjs
function FromRest4(types) {
  const result = [];
  for (const L of types)
    result.push(KeyOfPropertyKeys(L));
  return result;
}
function FromIntersect3(types) {
  const propertyKeysArray = FromRest4(types);
  const propertyKeys = SetUnionMany(propertyKeysArray);
  return propertyKeys;
}
function FromUnion5(types) {
  const propertyKeysArray = FromRest4(types);
  const propertyKeys = SetIntersectMany(propertyKeysArray);
  return propertyKeys;
}
function FromTuple2(types) {
  return types.map((_, indexer) => indexer.toString());
}
function FromArray2(_) {
  return ["[number]"];
}
function FromProperties5(T) {
  return globalThis.Object.getOwnPropertyNames(T);
}
function FromPatternProperties(patternProperties) {
  if (!includePatternProperties)
    return [];
  const patternPropertyKeys = globalThis.Object.getOwnPropertyNames(patternProperties);
  return patternPropertyKeys.map((key) => {
    return key[0] === "^" && key[key.length - 1] === "$" ? key.slice(1, key.length - 1) : key;
  });
}
function KeyOfPropertyKeys(type) {
  return IsIntersect(type) ? FromIntersect3(type.allOf) : IsUnion(type) ? FromUnion5(type.anyOf) : IsTuple(type) ? FromTuple2(type.items ?? []) : IsArray3(type) ? FromArray2(type.items) : IsObject3(type) ? FromProperties5(type.properties) : IsRecord(type) ? FromPatternProperties(type.patternProperties) : [];
}
var includePatternProperties = false;
function KeyOfPattern(schema) {
  includePatternProperties = true;
  const keys = KeyOfPropertyKeys(schema);
  includePatternProperties = false;
  const pattern = keys.map((key) => `(${key})`);
  return `^(${pattern.join("|")})$`;
}

// node_modules/@sinclair/typebox/build/esm/type/keyof/keyof.mjs
function FromComputed2(target, parameters) {
  return Computed("KeyOf", [Computed(target, parameters)]);
}
function FromRef2($ref) {
  return Computed("KeyOf", [Ref($ref)]);
}
function KeyOfFromType(type, options) {
  const propertyKeys = KeyOfPropertyKeys(type);
  const propertyKeyTypes = KeyOfPropertyKeysToRest(propertyKeys);
  const result = UnionEvaluated(propertyKeyTypes);
  return CreateType(result, options);
}
function KeyOfPropertyKeysToRest(propertyKeys) {
  return propertyKeys.map((L) => L === "[number]" ? Number2() : Literal(L));
}
function KeyOf(type, options) {
  return IsComputed(type) ? FromComputed2(type.target, type.parameters) : IsRef(type) ? FromRef2(type.$ref) : IsMappedResult(type) ? KeyOfFromMappedResult(type, options) : KeyOfFromType(type, options);
}

// node_modules/@sinclair/typebox/build/esm/type/keyof/keyof-from-mapped-result.mjs
function FromProperties6(properties, options) {
  const result = {};
  for (const K2 of globalThis.Object.getOwnPropertyNames(properties))
    result[K2] = KeyOf(properties[K2], Clone(options));
  return result;
}
function FromMappedResult5(mappedResult, options) {
  return FromProperties6(mappedResult.properties, options);
}
function KeyOfFromMappedResult(mappedResult, options) {
  const properties = FromMappedResult5(mappedResult, options);
  return MappedResult(properties);
}

// node_modules/@sinclair/typebox/build/esm/type/keyof/keyof-property-entries.mjs
function KeyOfPropertyEntries(schema) {
  const keys = KeyOfPropertyKeys(schema);
  const schemas = IndexFromPropertyKeys(schema, keys);
  return keys.map((_, index) => [keys[index], schemas[index]]);
}

// node_modules/@sinclair/typebox/build/esm/type/composite/composite.mjs
function CompositeKeys(T) {
  const Acc = [];
  for (const L of T)
    Acc.push(...KeyOfPropertyKeys(L));
  return SetDistinct(Acc);
}
function FilterNever(T) {
  return T.filter((L) => !IsNever(L));
}
function CompositeProperty(T, K) {
  const Acc = [];
  for (const L of T)
    Acc.push(...IndexFromPropertyKeys(L, [K]));
  return FilterNever(Acc);
}
function CompositeProperties(T, K) {
  const Acc = {};
  for (const L of K) {
    Acc[L] = IntersectEvaluated(CompositeProperty(T, L));
  }
  return Acc;
}
function Composite(T, options) {
  const K = CompositeKeys(T);
  const P = CompositeProperties(T, K);
  const R = Object2(P, options);
  return R;
}

// node_modules/@sinclair/typebox/build/esm/type/date/date.mjs
function Date2(options) {
  return CreateType({ [Kind]: "Date", type: "Date" }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/null/null.mjs
function Null(options) {
  return CreateType({ [Kind]: "Null", type: "null" }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/symbol/symbol.mjs
function Symbol2(options) {
  return CreateType({ [Kind]: "Symbol", type: "symbol" }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/undefined/undefined.mjs
function Undefined(options) {
  return CreateType({ [Kind]: "Undefined", type: "undefined" }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/uint8array/uint8array.mjs
function Uint8Array2(options) {
  return CreateType({ [Kind]: "Uint8Array", type: "Uint8Array" }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/unknown/unknown.mjs
function Unknown(options) {
  return CreateType({ [Kind]: "Unknown" }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/const/const.mjs
function FromArray3(T) {
  return T.map((L) => FromValue(L, false));
}
function FromProperties7(value) {
  const Acc = {};
  for (const K of globalThis.Object.getOwnPropertyNames(value))
    Acc[K] = Readonly(FromValue(value[K], false));
  return Acc;
}
function ConditionalReadonly(T, root2) {
  return root2 === true ? T : Readonly(T);
}
function FromValue(value, root2) {
  return IsAsyncIterator(value) ? ConditionalReadonly(Any(), root2) : IsIterator(value) ? ConditionalReadonly(Any(), root2) : IsArray(value) ? Readonly(Tuple(FromArray3(value))) : IsUint8Array(value) ? Uint8Array2() : IsDate(value) ? Date2() : IsObject(value) ? ConditionalReadonly(Object2(FromProperties7(value)), root2) : IsFunction(value) ? ConditionalReadonly(Function([], Unknown()), root2) : IsUndefined(value) ? Undefined() : IsNull(value) ? Null() : IsSymbol(value) ? Symbol2() : IsBigInt(value) ? BigInt2() : IsNumber(value) ? Literal(value) : IsBoolean(value) ? Literal(value) : IsString(value) ? Literal(value) : Object2({});
}
function Const(T, options) {
  return CreateType(FromValue(T, true), options);
}

// node_modules/@sinclair/typebox/build/esm/type/constructor-parameters/constructor-parameters.mjs
function ConstructorParameters(schema, options) {
  return IsConstructor(schema) ? Tuple(schema.parameters, options) : Never(options);
}

// node_modules/@sinclair/typebox/build/esm/type/enum/enum.mjs
function Enum(item, options) {
  if (IsUndefined(item))
    throw new Error("Enum undefined or empty");
  const values1 = globalThis.Object.getOwnPropertyNames(item).filter((key) => isNaN(key)).map((key) => item[key]);
  const values2 = [...new Set(values1)];
  const anyOf = values2.map((value) => Literal(value));
  return Union(anyOf, { ...options, [Hint]: "Enum" });
}

// node_modules/@sinclair/typebox/build/esm/type/extends/extends-check.mjs
var ExtendsResolverError = class extends TypeBoxError {
};
var ExtendsResult;
(function(ExtendsResult2) {
  ExtendsResult2[ExtendsResult2["Union"] = 0] = "Union";
  ExtendsResult2[ExtendsResult2["True"] = 1] = "True";
  ExtendsResult2[ExtendsResult2["False"] = 2] = "False";
})(ExtendsResult || (ExtendsResult = {}));
function IntoBooleanResult(result) {
  return result === ExtendsResult.False ? result : ExtendsResult.True;
}
function Throw(message) {
  throw new ExtendsResolverError(message);
}
function IsStructuralRight(right) {
  return type_exports.IsNever(right) || type_exports.IsIntersect(right) || type_exports.IsUnion(right) || type_exports.IsUnknown(right) || type_exports.IsAny(right);
}
function StructuralRight(left, right) {
  return type_exports.IsNever(right) ? FromNeverRight(left, right) : type_exports.IsIntersect(right) ? FromIntersectRight(left, right) : type_exports.IsUnion(right) ? FromUnionRight(left, right) : type_exports.IsUnknown(right) ? FromUnknownRight(left, right) : type_exports.IsAny(right) ? FromAnyRight(left, right) : Throw("StructuralRight");
}
function FromAnyRight(left, right) {
  return ExtendsResult.True;
}
function FromAny(left, right) {
  return type_exports.IsIntersect(right) ? FromIntersectRight(left, right) : type_exports.IsUnion(right) && right.anyOf.some((schema) => type_exports.IsAny(schema) || type_exports.IsUnknown(schema)) ? ExtendsResult.True : type_exports.IsUnion(right) ? ExtendsResult.Union : type_exports.IsUnknown(right) ? ExtendsResult.True : type_exports.IsAny(right) ? ExtendsResult.True : ExtendsResult.Union;
}
function FromArrayRight(left, right) {
  return type_exports.IsUnknown(left) ? ExtendsResult.False : type_exports.IsAny(left) ? ExtendsResult.Union : type_exports.IsNever(left) ? ExtendsResult.True : ExtendsResult.False;
}
function FromArray4(left, right) {
  return type_exports.IsObject(right) && IsObjectArrayLike(right) ? ExtendsResult.True : IsStructuralRight(right) ? StructuralRight(left, right) : !type_exports.IsArray(right) ? ExtendsResult.False : IntoBooleanResult(Visit3(left.items, right.items));
}
function FromAsyncIterator(left, right) {
  return IsStructuralRight(right) ? StructuralRight(left, right) : !type_exports.IsAsyncIterator(right) ? ExtendsResult.False : IntoBooleanResult(Visit3(left.items, right.items));
}
function FromBigInt(left, right) {
  return IsStructuralRight(right) ? StructuralRight(left, right) : type_exports.IsObject(right) ? FromObjectRight(left, right) : type_exports.IsRecord(right) ? FromRecordRight(left, right) : type_exports.IsBigInt(right) ? ExtendsResult.True : ExtendsResult.False;
}
function FromBooleanRight(left, right) {
  return type_exports.IsLiteralBoolean(left) ? ExtendsResult.True : type_exports.IsBoolean(left) ? ExtendsResult.True : ExtendsResult.False;
}
function FromBoolean(left, right) {
  return IsStructuralRight(right) ? StructuralRight(left, right) : type_exports.IsObject(right) ? FromObjectRight(left, right) : type_exports.IsRecord(right) ? FromRecordRight(left, right) : type_exports.IsBoolean(right) ? ExtendsResult.True : ExtendsResult.False;
}
function FromConstructor(left, right) {
  return IsStructuralRight(right) ? StructuralRight(left, right) : type_exports.IsObject(right) ? FromObjectRight(left, right) : !type_exports.IsConstructor(right) ? ExtendsResult.False : left.parameters.length > right.parameters.length ? ExtendsResult.False : !left.parameters.every((schema, index) => IntoBooleanResult(Visit3(right.parameters[index], schema)) === ExtendsResult.True) ? ExtendsResult.False : IntoBooleanResult(Visit3(left.returns, right.returns));
}
function FromDate(left, right) {
  return IsStructuralRight(right) ? StructuralRight(left, right) : type_exports.IsObject(right) ? FromObjectRight(left, right) : type_exports.IsRecord(right) ? FromRecordRight(left, right) : type_exports.IsDate(right) ? ExtendsResult.True : ExtendsResult.False;
}
function FromFunction(left, right) {
  return IsStructuralRight(right) ? StructuralRight(left, right) : type_exports.IsObject(right) ? FromObjectRight(left, right) : !type_exports.IsFunction(right) ? ExtendsResult.False : left.parameters.length > right.parameters.length ? ExtendsResult.False : !left.parameters.every((schema, index) => IntoBooleanResult(Visit3(right.parameters[index], schema)) === ExtendsResult.True) ? ExtendsResult.False : IntoBooleanResult(Visit3(left.returns, right.returns));
}
function FromIntegerRight(left, right) {
  return type_exports.IsLiteral(left) && value_exports.IsNumber(left.const) ? ExtendsResult.True : type_exports.IsNumber(left) || type_exports.IsInteger(left) ? ExtendsResult.True : ExtendsResult.False;
}
function FromInteger(left, right) {
  return type_exports.IsInteger(right) || type_exports.IsNumber(right) ? ExtendsResult.True : IsStructuralRight(right) ? StructuralRight(left, right) : type_exports.IsObject(right) ? FromObjectRight(left, right) : type_exports.IsRecord(right) ? FromRecordRight(left, right) : ExtendsResult.False;
}
function FromIntersectRight(left, right) {
  return right.allOf.every((schema) => Visit3(left, schema) === ExtendsResult.True) ? ExtendsResult.True : ExtendsResult.False;
}
function FromIntersect4(left, right) {
  return left.allOf.some((schema) => Visit3(schema, right) === ExtendsResult.True) ? ExtendsResult.True : ExtendsResult.False;
}
function FromIterator(left, right) {
  return IsStructuralRight(right) ? StructuralRight(left, right) : !type_exports.IsIterator(right) ? ExtendsResult.False : IntoBooleanResult(Visit3(left.items, right.items));
}
function FromLiteral2(left, right) {
  return type_exports.IsLiteral(right) && right.const === left.const ? ExtendsResult.True : IsStructuralRight(right) ? StructuralRight(left, right) : type_exports.IsObject(right) ? FromObjectRight(left, right) : type_exports.IsRecord(right) ? FromRecordRight(left, right) : type_exports.IsString(right) ? FromStringRight(left, right) : type_exports.IsNumber(right) ? FromNumberRight(left, right) : type_exports.IsInteger(right) ? FromIntegerRight(left, right) : type_exports.IsBoolean(right) ? FromBooleanRight(left, right) : ExtendsResult.False;
}
function FromNeverRight(left, right) {
  return ExtendsResult.False;
}
function FromNever(left, right) {
  return ExtendsResult.True;
}
function UnwrapTNot(schema) {
  let [current, depth] = [schema, 0];
  while (true) {
    if (!type_exports.IsNot(current))
      break;
    current = current.not;
    depth += 1;
  }
  return depth % 2 === 0 ? current : Unknown();
}
function FromNot(left, right) {
  return type_exports.IsNot(left) ? Visit3(UnwrapTNot(left), right) : type_exports.IsNot(right) ? Visit3(left, UnwrapTNot(right)) : Throw("Invalid fallthrough for Not");
}
function FromNull(left, right) {
  return IsStructuralRight(right) ? StructuralRight(left, right) : type_exports.IsObject(right) ? FromObjectRight(left, right) : type_exports.IsRecord(right) ? FromRecordRight(left, right) : type_exports.IsNull(right) ? ExtendsResult.True : ExtendsResult.False;
}
function FromNumberRight(left, right) {
  return type_exports.IsLiteralNumber(left) ? ExtendsResult.True : type_exports.IsNumber(left) || type_exports.IsInteger(left) ? ExtendsResult.True : ExtendsResult.False;
}
function FromNumber(left, right) {
  return IsStructuralRight(right) ? StructuralRight(left, right) : type_exports.IsObject(right) ? FromObjectRight(left, right) : type_exports.IsRecord(right) ? FromRecordRight(left, right) : type_exports.IsInteger(right) || type_exports.IsNumber(right) ? ExtendsResult.True : ExtendsResult.False;
}
function IsObjectPropertyCount(schema, count) {
  return Object.getOwnPropertyNames(schema.properties).length === count;
}
function IsObjectStringLike(schema) {
  return IsObjectArrayLike(schema);
}
function IsObjectSymbolLike(schema) {
  return IsObjectPropertyCount(schema, 0) || IsObjectPropertyCount(schema, 1) && "description" in schema.properties && type_exports.IsUnion(schema.properties.description) && schema.properties.description.anyOf.length === 2 && (type_exports.IsString(schema.properties.description.anyOf[0]) && type_exports.IsUndefined(schema.properties.description.anyOf[1]) || type_exports.IsString(schema.properties.description.anyOf[1]) && type_exports.IsUndefined(schema.properties.description.anyOf[0]));
}
function IsObjectNumberLike(schema) {
  return IsObjectPropertyCount(schema, 0);
}
function IsObjectBooleanLike(schema) {
  return IsObjectPropertyCount(schema, 0);
}
function IsObjectBigIntLike(schema) {
  return IsObjectPropertyCount(schema, 0);
}
function IsObjectDateLike(schema) {
  return IsObjectPropertyCount(schema, 0);
}
function IsObjectUint8ArrayLike(schema) {
  return IsObjectArrayLike(schema);
}
function IsObjectFunctionLike(schema) {
  const length = Number2();
  return IsObjectPropertyCount(schema, 0) || IsObjectPropertyCount(schema, 1) && "length" in schema.properties && IntoBooleanResult(Visit3(schema.properties["length"], length)) === ExtendsResult.True;
}
function IsObjectConstructorLike(schema) {
  return IsObjectPropertyCount(schema, 0);
}
function IsObjectArrayLike(schema) {
  const length = Number2();
  return IsObjectPropertyCount(schema, 0) || IsObjectPropertyCount(schema, 1) && "length" in schema.properties && IntoBooleanResult(Visit3(schema.properties["length"], length)) === ExtendsResult.True;
}
function IsObjectPromiseLike(schema) {
  const then = Function([Any()], Any());
  return IsObjectPropertyCount(schema, 0) || IsObjectPropertyCount(schema, 1) && "then" in schema.properties && IntoBooleanResult(Visit3(schema.properties["then"], then)) === ExtendsResult.True;
}
function Property(left, right) {
  return Visit3(left, right) === ExtendsResult.False ? ExtendsResult.False : type_exports.IsOptional(left) && !type_exports.IsOptional(right) ? ExtendsResult.False : ExtendsResult.True;
}
function FromObjectRight(left, right) {
  return type_exports.IsUnknown(left) ? ExtendsResult.False : type_exports.IsAny(left) ? ExtendsResult.Union : type_exports.IsNever(left) || type_exports.IsLiteralString(left) && IsObjectStringLike(right) || type_exports.IsLiteralNumber(left) && IsObjectNumberLike(right) || type_exports.IsLiteralBoolean(left) && IsObjectBooleanLike(right) || type_exports.IsSymbol(left) && IsObjectSymbolLike(right) || type_exports.IsBigInt(left) && IsObjectBigIntLike(right) || type_exports.IsString(left) && IsObjectStringLike(right) || type_exports.IsSymbol(left) && IsObjectSymbolLike(right) || type_exports.IsNumber(left) && IsObjectNumberLike(right) || type_exports.IsInteger(left) && IsObjectNumberLike(right) || type_exports.IsBoolean(left) && IsObjectBooleanLike(right) || type_exports.IsUint8Array(left) && IsObjectUint8ArrayLike(right) || type_exports.IsDate(left) && IsObjectDateLike(right) || type_exports.IsConstructor(left) && IsObjectConstructorLike(right) || type_exports.IsFunction(left) && IsObjectFunctionLike(right) ? ExtendsResult.True : type_exports.IsRecord(left) && type_exports.IsString(RecordKey(left)) ? (() => {
    return right[Hint] === "Record" ? ExtendsResult.True : ExtendsResult.False;
  })() : type_exports.IsRecord(left) && type_exports.IsNumber(RecordKey(left)) ? (() => {
    return IsObjectPropertyCount(right, 0) ? ExtendsResult.True : ExtendsResult.False;
  })() : ExtendsResult.False;
}
function FromObject(left, right) {
  return IsStructuralRight(right) ? StructuralRight(left, right) : type_exports.IsRecord(right) ? FromRecordRight(left, right) : !type_exports.IsObject(right) ? ExtendsResult.False : (() => {
    for (const key of Object.getOwnPropertyNames(right.properties)) {
      if (!(key in left.properties) && !type_exports.IsOptional(right.properties[key])) {
        return ExtendsResult.False;
      }
      if (type_exports.IsOptional(right.properties[key])) {
        return ExtendsResult.True;
      }
      if (Property(left.properties[key], right.properties[key]) === ExtendsResult.False) {
        return ExtendsResult.False;
      }
    }
    return ExtendsResult.True;
  })();
}
function FromPromise2(left, right) {
  return IsStructuralRight(right) ? StructuralRight(left, right) : type_exports.IsObject(right) && IsObjectPromiseLike(right) ? ExtendsResult.True : !type_exports.IsPromise(right) ? ExtendsResult.False : IntoBooleanResult(Visit3(left.item, right.item));
}
function RecordKey(schema) {
  return PatternNumberExact in schema.patternProperties ? Number2() : PatternStringExact in schema.patternProperties ? String2() : Throw("Unknown record key pattern");
}
function RecordValue(schema) {
  return PatternNumberExact in schema.patternProperties ? schema.patternProperties[PatternNumberExact] : PatternStringExact in schema.patternProperties ? schema.patternProperties[PatternStringExact] : Throw("Unable to get record value schema");
}
function FromRecordRight(left, right) {
  const [Key, Value] = [RecordKey(right), RecordValue(right)];
  return type_exports.IsLiteralString(left) && type_exports.IsNumber(Key) && IntoBooleanResult(Visit3(left, Value)) === ExtendsResult.True ? ExtendsResult.True : type_exports.IsUint8Array(left) && type_exports.IsNumber(Key) ? Visit3(left, Value) : type_exports.IsString(left) && type_exports.IsNumber(Key) ? Visit3(left, Value) : type_exports.IsArray(left) && type_exports.IsNumber(Key) ? Visit3(left, Value) : type_exports.IsObject(left) ? (() => {
    for (const key of Object.getOwnPropertyNames(left.properties)) {
      if (Property(Value, left.properties[key]) === ExtendsResult.False) {
        return ExtendsResult.False;
      }
    }
    return ExtendsResult.True;
  })() : ExtendsResult.False;
}
function FromRecord(left, right) {
  return IsStructuralRight(right) ? StructuralRight(left, right) : type_exports.IsObject(right) ? FromObjectRight(left, right) : !type_exports.IsRecord(right) ? ExtendsResult.False : Visit3(RecordValue(left), RecordValue(right));
}
function FromRegExp(left, right) {
  const L = type_exports.IsRegExp(left) ? String2() : left;
  const R = type_exports.IsRegExp(right) ? String2() : right;
  return Visit3(L, R);
}
function FromStringRight(left, right) {
  return type_exports.IsLiteral(left) && value_exports.IsString(left.const) ? ExtendsResult.True : type_exports.IsString(left) ? ExtendsResult.True : ExtendsResult.False;
}
function FromString(left, right) {
  return IsStructuralRight(right) ? StructuralRight(left, right) : type_exports.IsObject(right) ? FromObjectRight(left, right) : type_exports.IsRecord(right) ? FromRecordRight(left, right) : type_exports.IsString(right) ? ExtendsResult.True : ExtendsResult.False;
}
function FromSymbol(left, right) {
  return IsStructuralRight(right) ? StructuralRight(left, right) : type_exports.IsObject(right) ? FromObjectRight(left, right) : type_exports.IsRecord(right) ? FromRecordRight(left, right) : type_exports.IsSymbol(right) ? ExtendsResult.True : ExtendsResult.False;
}
function FromTemplateLiteral2(left, right) {
  return type_exports.IsTemplateLiteral(left) ? Visit3(TemplateLiteralToUnion(left), right) : type_exports.IsTemplateLiteral(right) ? Visit3(left, TemplateLiteralToUnion(right)) : Throw("Invalid fallthrough for TemplateLiteral");
}
function IsArrayOfTuple(left, right) {
  return type_exports.IsArray(right) && left.items !== void 0 && left.items.every((schema) => Visit3(schema, right.items) === ExtendsResult.True);
}
function FromTupleRight(left, right) {
  return type_exports.IsNever(left) ? ExtendsResult.True : type_exports.IsUnknown(left) ? ExtendsResult.False : type_exports.IsAny(left) ? ExtendsResult.Union : ExtendsResult.False;
}
function FromTuple3(left, right) {
  return IsStructuralRight(right) ? StructuralRight(left, right) : type_exports.IsObject(right) && IsObjectArrayLike(right) ? ExtendsResult.True : type_exports.IsArray(right) && IsArrayOfTuple(left, right) ? ExtendsResult.True : !type_exports.IsTuple(right) ? ExtendsResult.False : value_exports.IsUndefined(left.items) && !value_exports.IsUndefined(right.items) || !value_exports.IsUndefined(left.items) && value_exports.IsUndefined(right.items) ? ExtendsResult.False : value_exports.IsUndefined(left.items) && !value_exports.IsUndefined(right.items) ? ExtendsResult.True : left.items.every((schema, index) => Visit3(schema, right.items[index]) === ExtendsResult.True) ? ExtendsResult.True : ExtendsResult.False;
}
function FromUint8Array(left, right) {
  return IsStructuralRight(right) ? StructuralRight(left, right) : type_exports.IsObject(right) ? FromObjectRight(left, right) : type_exports.IsRecord(right) ? FromRecordRight(left, right) : type_exports.IsUint8Array(right) ? ExtendsResult.True : ExtendsResult.False;
}
function FromUndefined(left, right) {
  return IsStructuralRight(right) ? StructuralRight(left, right) : type_exports.IsObject(right) ? FromObjectRight(left, right) : type_exports.IsRecord(right) ? FromRecordRight(left, right) : type_exports.IsVoid(right) ? FromVoidRight(left, right) : type_exports.IsUndefined(right) ? ExtendsResult.True : ExtendsResult.False;
}
function FromUnionRight(left, right) {
  return right.anyOf.some((schema) => Visit3(left, schema) === ExtendsResult.True) ? ExtendsResult.True : ExtendsResult.False;
}
function FromUnion6(left, right) {
  return left.anyOf.every((schema) => Visit3(schema, right) === ExtendsResult.True) ? ExtendsResult.True : ExtendsResult.False;
}
function FromUnknownRight(left, right) {
  return ExtendsResult.True;
}
function FromUnknown(left, right) {
  return type_exports.IsNever(right) ? FromNeverRight(left, right) : type_exports.IsIntersect(right) ? FromIntersectRight(left, right) : type_exports.IsUnion(right) ? FromUnionRight(left, right) : type_exports.IsAny(right) ? FromAnyRight(left, right) : type_exports.IsString(right) ? FromStringRight(left, right) : type_exports.IsNumber(right) ? FromNumberRight(left, right) : type_exports.IsInteger(right) ? FromIntegerRight(left, right) : type_exports.IsBoolean(right) ? FromBooleanRight(left, right) : type_exports.IsArray(right) ? FromArrayRight(left, right) : type_exports.IsTuple(right) ? FromTupleRight(left, right) : type_exports.IsObject(right) ? FromObjectRight(left, right) : type_exports.IsUnknown(right) ? ExtendsResult.True : ExtendsResult.False;
}
function FromVoidRight(left, right) {
  return type_exports.IsUndefined(left) ? ExtendsResult.True : type_exports.IsUndefined(left) ? ExtendsResult.True : ExtendsResult.False;
}
function FromVoid(left, right) {
  return type_exports.IsIntersect(right) ? FromIntersectRight(left, right) : type_exports.IsUnion(right) ? FromUnionRight(left, right) : type_exports.IsUnknown(right) ? FromUnknownRight(left, right) : type_exports.IsAny(right) ? FromAnyRight(left, right) : type_exports.IsObject(right) ? FromObjectRight(left, right) : type_exports.IsVoid(right) ? ExtendsResult.True : ExtendsResult.False;
}
function Visit3(left, right) {
  return (
    // resolvable
    type_exports.IsTemplateLiteral(left) || type_exports.IsTemplateLiteral(right) ? FromTemplateLiteral2(left, right) : type_exports.IsRegExp(left) || type_exports.IsRegExp(right) ? FromRegExp(left, right) : type_exports.IsNot(left) || type_exports.IsNot(right) ? FromNot(left, right) : (
      // standard
      type_exports.IsAny(left) ? FromAny(left, right) : type_exports.IsArray(left) ? FromArray4(left, right) : type_exports.IsBigInt(left) ? FromBigInt(left, right) : type_exports.IsBoolean(left) ? FromBoolean(left, right) : type_exports.IsAsyncIterator(left) ? FromAsyncIterator(left, right) : type_exports.IsConstructor(left) ? FromConstructor(left, right) : type_exports.IsDate(left) ? FromDate(left, right) : type_exports.IsFunction(left) ? FromFunction(left, right) : type_exports.IsInteger(left) ? FromInteger(left, right) : type_exports.IsIntersect(left) ? FromIntersect4(left, right) : type_exports.IsIterator(left) ? FromIterator(left, right) : type_exports.IsLiteral(left) ? FromLiteral2(left, right) : type_exports.IsNever(left) ? FromNever(left, right) : type_exports.IsNull(left) ? FromNull(left, right) : type_exports.IsNumber(left) ? FromNumber(left, right) : type_exports.IsObject(left) ? FromObject(left, right) : type_exports.IsRecord(left) ? FromRecord(left, right) : type_exports.IsString(left) ? FromString(left, right) : type_exports.IsSymbol(left) ? FromSymbol(left, right) : type_exports.IsTuple(left) ? FromTuple3(left, right) : type_exports.IsPromise(left) ? FromPromise2(left, right) : type_exports.IsUint8Array(left) ? FromUint8Array(left, right) : type_exports.IsUndefined(left) ? FromUndefined(left, right) : type_exports.IsUnion(left) ? FromUnion6(left, right) : type_exports.IsUnknown(left) ? FromUnknown(left, right) : type_exports.IsVoid(left) ? FromVoid(left, right) : Throw(`Unknown left type operand '${left[Kind]}'`)
    )
  );
}
function ExtendsCheck(left, right) {
  return Visit3(left, right);
}

// node_modules/@sinclair/typebox/build/esm/type/extends/extends-from-mapped-result.mjs
function FromProperties8(P, Right, True, False, options) {
  const Acc = {};
  for (const K2 of globalThis.Object.getOwnPropertyNames(P))
    Acc[K2] = Extends(P[K2], Right, True, False, Clone(options));
  return Acc;
}
function FromMappedResult6(Left, Right, True, False, options) {
  return FromProperties8(Left.properties, Right, True, False, options);
}
function ExtendsFromMappedResult(Left, Right, True, False, options) {
  const P = FromMappedResult6(Left, Right, True, False, options);
  return MappedResult(P);
}

// node_modules/@sinclair/typebox/build/esm/type/extends/extends.mjs
function ExtendsResolve(left, right, trueType, falseType) {
  const R = ExtendsCheck(left, right);
  return R === ExtendsResult.Union ? Union([trueType, falseType]) : R === ExtendsResult.True ? trueType : falseType;
}
function Extends(L, R, T, F, options) {
  return IsMappedResult(L) ? ExtendsFromMappedResult(L, R, T, F, options) : IsMappedKey(L) ? CreateType(ExtendsFromMappedKey(L, R, T, F, options)) : CreateType(ExtendsResolve(L, R, T, F), options);
}

// node_modules/@sinclair/typebox/build/esm/type/extends/extends-from-mapped-key.mjs
function FromPropertyKey(K, U, L, R, options) {
  return {
    [K]: Extends(Literal(K), U, L, R, Clone(options))
  };
}
function FromPropertyKeys(K, U, L, R, options) {
  return K.reduce((Acc, LK) => {
    return { ...Acc, ...FromPropertyKey(LK, U, L, R, options) };
  }, {});
}
function FromMappedKey2(K, U, L, R, options) {
  return FromPropertyKeys(K.keys, U, L, R, options);
}
function ExtendsFromMappedKey(T, U, L, R, options) {
  const P = FromMappedKey2(T, U, L, R, options);
  return MappedResult(P);
}

// node_modules/@sinclair/typebox/build/esm/type/extends/extends-undefined.mjs
function Intersect2(schema) {
  return schema.allOf.every((schema2) => ExtendsUndefinedCheck(schema2));
}
function Union2(schema) {
  return schema.anyOf.some((schema2) => ExtendsUndefinedCheck(schema2));
}
function Not(schema) {
  return !ExtendsUndefinedCheck(schema.not);
}
function ExtendsUndefinedCheck(schema) {
  return schema[Kind] === "Intersect" ? Intersect2(schema) : schema[Kind] === "Union" ? Union2(schema) : schema[Kind] === "Not" ? Not(schema) : schema[Kind] === "Undefined" ? true : false;
}

// node_modules/@sinclair/typebox/build/esm/type/exclude/exclude-from-template-literal.mjs
function ExcludeFromTemplateLiteral(L, R) {
  return Exclude(TemplateLiteralToUnion(L), R);
}

// node_modules/@sinclair/typebox/build/esm/type/exclude/exclude.mjs
function ExcludeRest(L, R) {
  const excluded = L.filter((inner) => ExtendsCheck(inner, R) === ExtendsResult.False);
  return excluded.length === 1 ? excluded[0] : Union(excluded);
}
function Exclude(L, R, options = {}) {
  if (IsTemplateLiteral(L))
    return CreateType(ExcludeFromTemplateLiteral(L, R), options);
  if (IsMappedResult(L))
    return CreateType(ExcludeFromMappedResult(L, R), options);
  return CreateType(IsUnion(L) ? ExcludeRest(L.anyOf, R) : ExtendsCheck(L, R) !== ExtendsResult.False ? Never() : L, options);
}

// node_modules/@sinclair/typebox/build/esm/type/exclude/exclude-from-mapped-result.mjs
function FromProperties9(P, U) {
  const Acc = {};
  for (const K2 of globalThis.Object.getOwnPropertyNames(P))
    Acc[K2] = Exclude(P[K2], U);
  return Acc;
}
function FromMappedResult7(R, T) {
  return FromProperties9(R.properties, T);
}
function ExcludeFromMappedResult(R, T) {
  const P = FromMappedResult7(R, T);
  return MappedResult(P);
}

// node_modules/@sinclair/typebox/build/esm/type/extract/extract-from-template-literal.mjs
function ExtractFromTemplateLiteral(L, R) {
  return Extract(TemplateLiteralToUnion(L), R);
}

// node_modules/@sinclair/typebox/build/esm/type/extract/extract.mjs
function ExtractRest(L, R) {
  const extracted = L.filter((inner) => ExtendsCheck(inner, R) !== ExtendsResult.False);
  return extracted.length === 1 ? extracted[0] : Union(extracted);
}
function Extract(L, R, options) {
  if (IsTemplateLiteral(L))
    return CreateType(ExtractFromTemplateLiteral(L, R), options);
  if (IsMappedResult(L))
    return CreateType(ExtractFromMappedResult(L, R), options);
  return CreateType(IsUnion(L) ? ExtractRest(L.anyOf, R) : ExtendsCheck(L, R) !== ExtendsResult.False ? L : Never(), options);
}

// node_modules/@sinclair/typebox/build/esm/type/extract/extract-from-mapped-result.mjs
function FromProperties10(P, T) {
  const Acc = {};
  for (const K2 of globalThis.Object.getOwnPropertyNames(P))
    Acc[K2] = Extract(P[K2], T);
  return Acc;
}
function FromMappedResult8(R, T) {
  return FromProperties10(R.properties, T);
}
function ExtractFromMappedResult(R, T) {
  const P = FromMappedResult8(R, T);
  return MappedResult(P);
}

// node_modules/@sinclair/typebox/build/esm/type/instance-type/instance-type.mjs
function InstanceType(schema, options) {
  return IsConstructor(schema) ? CreateType(schema.returns, options) : Never(options);
}

// node_modules/@sinclair/typebox/build/esm/type/readonly-optional/readonly-optional.mjs
function ReadonlyOptional(schema) {
  return Readonly(Optional(schema));
}

// node_modules/@sinclair/typebox/build/esm/type/record/record.mjs
function RecordCreateFromPattern(pattern, T, options) {
  return CreateType({ [Kind]: "Record", type: "object", patternProperties: { [pattern]: T } }, options);
}
function RecordCreateFromKeys(K, T, options) {
  const result = {};
  for (const K2 of K)
    result[K2] = T;
  return Object2(result, { ...options, [Hint]: "Record" });
}
function FromTemplateLiteralKey(K, T, options) {
  return IsTemplateLiteralFinite(K) ? RecordCreateFromKeys(IndexPropertyKeys(K), T, options) : RecordCreateFromPattern(K.pattern, T, options);
}
function FromUnionKey(key, type, options) {
  return RecordCreateFromKeys(IndexPropertyKeys(Union(key)), type, options);
}
function FromLiteralKey(key, type, options) {
  return RecordCreateFromKeys([key.toString()], type, options);
}
function FromRegExpKey(key, type, options) {
  return RecordCreateFromPattern(key.source, type, options);
}
function FromStringKey(key, type, options) {
  const pattern = IsUndefined(key.pattern) ? PatternStringExact : key.pattern;
  return RecordCreateFromPattern(pattern, type, options);
}
function FromAnyKey(_, type, options) {
  return RecordCreateFromPattern(PatternStringExact, type, options);
}
function FromNeverKey(_key, type, options) {
  return RecordCreateFromPattern(PatternNeverExact, type, options);
}
function FromBooleanKey(_key, type, options) {
  return Object2({ true: type, false: type }, options);
}
function FromIntegerKey(_key, type, options) {
  return RecordCreateFromPattern(PatternNumberExact, type, options);
}
function FromNumberKey(_, type, options) {
  return RecordCreateFromPattern(PatternNumberExact, type, options);
}
function Record(key, type, options = {}) {
  return IsUnion(key) ? FromUnionKey(key.anyOf, type, options) : IsTemplateLiteral(key) ? FromTemplateLiteralKey(key, type, options) : IsLiteral(key) ? FromLiteralKey(key.const, type, options) : IsBoolean3(key) ? FromBooleanKey(key, type, options) : IsInteger2(key) ? FromIntegerKey(key, type, options) : IsNumber3(key) ? FromNumberKey(key, type, options) : IsRegExp2(key) ? FromRegExpKey(key, type, options) : IsString3(key) ? FromStringKey(key, type, options) : IsAny(key) ? FromAnyKey(key, type, options) : IsNever(key) ? FromNeverKey(key, type, options) : Never(options);
}
function RecordPattern(record) {
  return globalThis.Object.getOwnPropertyNames(record.patternProperties)[0];
}
function RecordKey2(type) {
  const pattern = RecordPattern(type);
  return pattern === PatternStringExact ? String2() : pattern === PatternNumberExact ? Number2() : String2({ pattern });
}
function RecordValue2(type) {
  return type.patternProperties[RecordPattern(type)];
}

// node_modules/@sinclair/typebox/build/esm/type/instantiate/instantiate.mjs
function FromConstructor2(args, type) {
  type.parameters = FromTypes(args, type.parameters);
  type.returns = FromType(args, type.returns);
  return type;
}
function FromFunction2(args, type) {
  type.parameters = FromTypes(args, type.parameters);
  type.returns = FromType(args, type.returns);
  return type;
}
function FromIntersect5(args, type) {
  type.allOf = FromTypes(args, type.allOf);
  return type;
}
function FromUnion7(args, type) {
  type.anyOf = FromTypes(args, type.anyOf);
  return type;
}
function FromTuple4(args, type) {
  if (IsUndefined(type.items))
    return type;
  type.items = FromTypes(args, type.items);
  return type;
}
function FromArray5(args, type) {
  type.items = FromType(args, type.items);
  return type;
}
function FromAsyncIterator2(args, type) {
  type.items = FromType(args, type.items);
  return type;
}
function FromIterator2(args, type) {
  type.items = FromType(args, type.items);
  return type;
}
function FromPromise3(args, type) {
  type.item = FromType(args, type.item);
  return type;
}
function FromObject2(args, type) {
  const mappedProperties = FromProperties11(args, type.properties);
  return { ...type, ...Object2(mappedProperties) };
}
function FromRecord2(args, type) {
  const mappedKey = FromType(args, RecordKey2(type));
  const mappedValue = FromType(args, RecordValue2(type));
  const result = Record(mappedKey, mappedValue);
  return { ...type, ...result };
}
function FromArgument(args, argument) {
  return argument.index in args ? args[argument.index] : Unknown();
}
function FromProperty2(args, type) {
  const isReadonly = IsReadonly(type);
  const isOptional = IsOptional(type);
  const mapped = FromType(args, type);
  return isReadonly && isOptional ? ReadonlyOptional(mapped) : isReadonly && !isOptional ? Readonly(mapped) : !isReadonly && isOptional ? Optional(mapped) : mapped;
}
function FromProperties11(args, properties) {
  return globalThis.Object.getOwnPropertyNames(properties).reduce((result, key) => {
    return { ...result, [key]: FromProperty2(args, properties[key]) };
  }, {});
}
function FromTypes(args, types) {
  return types.map((type) => FromType(args, type));
}
function FromType(args, type) {
  return IsConstructor(type) ? FromConstructor2(args, type) : IsFunction3(type) ? FromFunction2(args, type) : IsIntersect(type) ? FromIntersect5(args, type) : IsUnion(type) ? FromUnion7(args, type) : IsTuple(type) ? FromTuple4(args, type) : IsArray3(type) ? FromArray5(args, type) : IsAsyncIterator3(type) ? FromAsyncIterator2(args, type) : IsIterator3(type) ? FromIterator2(args, type) : IsPromise2(type) ? FromPromise3(args, type) : IsObject3(type) ? FromObject2(args, type) : IsRecord(type) ? FromRecord2(args, type) : IsArgument(type) ? FromArgument(args, type) : type;
}
function Instantiate(type, args) {
  return FromType(args, CloneType(type));
}

// node_modules/@sinclair/typebox/build/esm/type/integer/integer.mjs
function Integer(options) {
  return CreateType({ [Kind]: "Integer", type: "integer" }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/intrinsic/intrinsic-from-mapped-key.mjs
function MappedIntrinsicPropertyKey(K, M, options) {
  return {
    [K]: Intrinsic(Literal(K), M, Clone(options))
  };
}
function MappedIntrinsicPropertyKeys(K, M, options) {
  const result = K.reduce((Acc, L) => {
    return { ...Acc, ...MappedIntrinsicPropertyKey(L, M, options) };
  }, {});
  return result;
}
function MappedIntrinsicProperties(T, M, options) {
  return MappedIntrinsicPropertyKeys(T["keys"], M, options);
}
function IntrinsicFromMappedKey(T, M, options) {
  const P = MappedIntrinsicProperties(T, M, options);
  return MappedResult(P);
}

// node_modules/@sinclair/typebox/build/esm/type/intrinsic/intrinsic.mjs
function ApplyUncapitalize(value) {
  const [first, rest] = [value.slice(0, 1), value.slice(1)];
  return [first.toLowerCase(), rest].join("");
}
function ApplyCapitalize(value) {
  const [first, rest] = [value.slice(0, 1), value.slice(1)];
  return [first.toUpperCase(), rest].join("");
}
function ApplyUppercase(value) {
  return value.toUpperCase();
}
function ApplyLowercase(value) {
  return value.toLowerCase();
}
function FromTemplateLiteral3(schema, mode, options) {
  const expression = TemplateLiteralParseExact(schema.pattern);
  const finite = IsTemplateLiteralExpressionFinite(expression);
  if (!finite)
    return { ...schema, pattern: FromLiteralValue(schema.pattern, mode) };
  const strings = [...TemplateLiteralExpressionGenerate(expression)];
  const literals = strings.map((value) => Literal(value));
  const mapped = FromRest5(literals, mode);
  const union = Union(mapped);
  return TemplateLiteral([union], options);
}
function FromLiteralValue(value, mode) {
  return typeof value === "string" ? mode === "Uncapitalize" ? ApplyUncapitalize(value) : mode === "Capitalize" ? ApplyCapitalize(value) : mode === "Uppercase" ? ApplyUppercase(value) : mode === "Lowercase" ? ApplyLowercase(value) : value : value.toString();
}
function FromRest5(T, M) {
  return T.map((L) => Intrinsic(L, M));
}
function Intrinsic(schema, mode, options = {}) {
  return (
    // Intrinsic-Mapped-Inference
    IsMappedKey(schema) ? IntrinsicFromMappedKey(schema, mode, options) : (
      // Standard-Inference
      IsTemplateLiteral(schema) ? FromTemplateLiteral3(schema, mode, options) : IsUnion(schema) ? Union(FromRest5(schema.anyOf, mode), options) : IsLiteral(schema) ? Literal(FromLiteralValue(schema.const, mode), options) : (
        // Default Type
        CreateType(schema, options)
      )
    )
  );
}

// node_modules/@sinclair/typebox/build/esm/type/intrinsic/capitalize.mjs
function Capitalize(T, options = {}) {
  return Intrinsic(T, "Capitalize", options);
}

// node_modules/@sinclair/typebox/build/esm/type/intrinsic/lowercase.mjs
function Lowercase(T, options = {}) {
  return Intrinsic(T, "Lowercase", options);
}

// node_modules/@sinclair/typebox/build/esm/type/intrinsic/uncapitalize.mjs
function Uncapitalize(T, options = {}) {
  return Intrinsic(T, "Uncapitalize", options);
}

// node_modules/@sinclair/typebox/build/esm/type/intrinsic/uppercase.mjs
function Uppercase(T, options = {}) {
  return Intrinsic(T, "Uppercase", options);
}

// node_modules/@sinclair/typebox/build/esm/type/omit/omit-from-mapped-result.mjs
function FromProperties12(properties, propertyKeys, options) {
  const result = {};
  for (const K2 of globalThis.Object.getOwnPropertyNames(properties))
    result[K2] = Omit(properties[K2], propertyKeys, Clone(options));
  return result;
}
function FromMappedResult9(mappedResult, propertyKeys, options) {
  return FromProperties12(mappedResult.properties, propertyKeys, options);
}
function OmitFromMappedResult(mappedResult, propertyKeys, options) {
  const properties = FromMappedResult9(mappedResult, propertyKeys, options);
  return MappedResult(properties);
}

// node_modules/@sinclair/typebox/build/esm/type/omit/omit.mjs
function FromIntersect6(types, propertyKeys) {
  return types.map((type) => OmitResolve(type, propertyKeys));
}
function FromUnion8(types, propertyKeys) {
  return types.map((type) => OmitResolve(type, propertyKeys));
}
function FromProperty3(properties, key) {
  const { [key]: _, ...R } = properties;
  return R;
}
function FromProperties13(properties, propertyKeys) {
  return propertyKeys.reduce((T, K2) => FromProperty3(T, K2), properties);
}
function FromObject3(type, propertyKeys, properties) {
  const options = Discard(type, [TransformKind, "$id", "required", "properties"]);
  const mappedProperties = FromProperties13(properties, propertyKeys);
  return Object2(mappedProperties, options);
}
function UnionFromPropertyKeys(propertyKeys) {
  const result = propertyKeys.reduce((result2, key) => IsLiteralValue(key) ? [...result2, Literal(key)] : result2, []);
  return Union(result);
}
function OmitResolve(type, propertyKeys) {
  return IsIntersect(type) ? Intersect(FromIntersect6(type.allOf, propertyKeys)) : IsUnion(type) ? Union(FromUnion8(type.anyOf, propertyKeys)) : IsObject3(type) ? FromObject3(type, propertyKeys, type.properties) : Object2({});
}
function Omit(type, key, options) {
  const typeKey = IsArray(key) ? UnionFromPropertyKeys(key) : key;
  const propertyKeys = IsSchema(key) ? IndexPropertyKeys(key) : key;
  const isTypeRef = IsRef(type);
  const isKeyRef = IsRef(key);
  return IsMappedResult(type) ? OmitFromMappedResult(type, propertyKeys, options) : IsMappedKey(key) ? OmitFromMappedKey(type, key, options) : isTypeRef && isKeyRef ? Computed("Omit", [type, typeKey], options) : !isTypeRef && isKeyRef ? Computed("Omit", [type, typeKey], options) : isTypeRef && !isKeyRef ? Computed("Omit", [type, typeKey], options) : CreateType({ ...OmitResolve(type, propertyKeys), ...options });
}

// node_modules/@sinclair/typebox/build/esm/type/omit/omit-from-mapped-key.mjs
function FromPropertyKey2(type, key, options) {
  return { [key]: Omit(type, [key], Clone(options)) };
}
function FromPropertyKeys2(type, propertyKeys, options) {
  return propertyKeys.reduce((Acc, LK) => {
    return { ...Acc, ...FromPropertyKey2(type, LK, options) };
  }, {});
}
function FromMappedKey3(type, mappedKey, options) {
  return FromPropertyKeys2(type, mappedKey.keys, options);
}
function OmitFromMappedKey(type, mappedKey, options) {
  const properties = FromMappedKey3(type, mappedKey, options);
  return MappedResult(properties);
}

// node_modules/@sinclair/typebox/build/esm/type/pick/pick-from-mapped-result.mjs
function FromProperties14(properties, propertyKeys, options) {
  const result = {};
  for (const K2 of globalThis.Object.getOwnPropertyNames(properties))
    result[K2] = Pick(properties[K2], propertyKeys, Clone(options));
  return result;
}
function FromMappedResult10(mappedResult, propertyKeys, options) {
  return FromProperties14(mappedResult.properties, propertyKeys, options);
}
function PickFromMappedResult(mappedResult, propertyKeys, options) {
  const properties = FromMappedResult10(mappedResult, propertyKeys, options);
  return MappedResult(properties);
}

// node_modules/@sinclair/typebox/build/esm/type/pick/pick.mjs
function FromIntersect7(types, propertyKeys) {
  return types.map((type) => PickResolve(type, propertyKeys));
}
function FromUnion9(types, propertyKeys) {
  return types.map((type) => PickResolve(type, propertyKeys));
}
function FromProperties15(properties, propertyKeys) {
  const result = {};
  for (const K2 of propertyKeys)
    if (K2 in properties)
      result[K2] = properties[K2];
  return result;
}
function FromObject4(Type2, keys, properties) {
  const options = Discard(Type2, [TransformKind, "$id", "required", "properties"]);
  const mappedProperties = FromProperties15(properties, keys);
  return Object2(mappedProperties, options);
}
function UnionFromPropertyKeys2(propertyKeys) {
  const result = propertyKeys.reduce((result2, key) => IsLiteralValue(key) ? [...result2, Literal(key)] : result2, []);
  return Union(result);
}
function PickResolve(type, propertyKeys) {
  return IsIntersect(type) ? Intersect(FromIntersect7(type.allOf, propertyKeys)) : IsUnion(type) ? Union(FromUnion9(type.anyOf, propertyKeys)) : IsObject3(type) ? FromObject4(type, propertyKeys, type.properties) : Object2({});
}
function Pick(type, key, options) {
  const typeKey = IsArray(key) ? UnionFromPropertyKeys2(key) : key;
  const propertyKeys = IsSchema(key) ? IndexPropertyKeys(key) : key;
  const isTypeRef = IsRef(type);
  const isKeyRef = IsRef(key);
  return IsMappedResult(type) ? PickFromMappedResult(type, propertyKeys, options) : IsMappedKey(key) ? PickFromMappedKey(type, key, options) : isTypeRef && isKeyRef ? Computed("Pick", [type, typeKey], options) : !isTypeRef && isKeyRef ? Computed("Pick", [type, typeKey], options) : isTypeRef && !isKeyRef ? Computed("Pick", [type, typeKey], options) : CreateType({ ...PickResolve(type, propertyKeys), ...options });
}

// node_modules/@sinclair/typebox/build/esm/type/pick/pick-from-mapped-key.mjs
function FromPropertyKey3(type, key, options) {
  return {
    [key]: Pick(type, [key], Clone(options))
  };
}
function FromPropertyKeys3(type, propertyKeys, options) {
  return propertyKeys.reduce((result, leftKey) => {
    return { ...result, ...FromPropertyKey3(type, leftKey, options) };
  }, {});
}
function FromMappedKey4(type, mappedKey, options) {
  return FromPropertyKeys3(type, mappedKey.keys, options);
}
function PickFromMappedKey(type, mappedKey, options) {
  const properties = FromMappedKey4(type, mappedKey, options);
  return MappedResult(properties);
}

// node_modules/@sinclair/typebox/build/esm/type/partial/partial.mjs
function FromComputed3(target, parameters) {
  return Computed("Partial", [Computed(target, parameters)]);
}
function FromRef3($ref) {
  return Computed("Partial", [Ref($ref)]);
}
function FromProperties16(properties) {
  const partialProperties = {};
  for (const K of globalThis.Object.getOwnPropertyNames(properties))
    partialProperties[K] = Optional(properties[K]);
  return partialProperties;
}
function FromObject5(type, properties) {
  const options = Discard(type, [TransformKind, "$id", "required", "properties"]);
  const mappedProperties = FromProperties16(properties);
  return Object2(mappedProperties, options);
}
function FromRest6(types) {
  return types.map((type) => PartialResolve(type));
}
function PartialResolve(type) {
  return (
    // Mappable
    IsComputed(type) ? FromComputed3(type.target, type.parameters) : IsRef(type) ? FromRef3(type.$ref) : IsIntersect(type) ? Intersect(FromRest6(type.allOf)) : IsUnion(type) ? Union(FromRest6(type.anyOf)) : IsObject3(type) ? FromObject5(type, type.properties) : (
      // Intrinsic
      IsBigInt3(type) ? type : IsBoolean3(type) ? type : IsInteger2(type) ? type : IsLiteral(type) ? type : IsNull3(type) ? type : IsNumber3(type) ? type : IsString3(type) ? type : IsSymbol3(type) ? type : IsUndefined3(type) ? type : (
        // Passthrough
        Object2({})
      )
    )
  );
}
function Partial(type, options) {
  if (IsMappedResult(type)) {
    return PartialFromMappedResult(type, options);
  } else {
    return CreateType({ ...PartialResolve(type), ...options });
  }
}

// node_modules/@sinclair/typebox/build/esm/type/partial/partial-from-mapped-result.mjs
function FromProperties17(K, options) {
  const Acc = {};
  for (const K2 of globalThis.Object.getOwnPropertyNames(K))
    Acc[K2] = Partial(K[K2], Clone(options));
  return Acc;
}
function FromMappedResult11(R, options) {
  return FromProperties17(R.properties, options);
}
function PartialFromMappedResult(R, options) {
  const P = FromMappedResult11(R, options);
  return MappedResult(P);
}

// node_modules/@sinclair/typebox/build/esm/type/required/required.mjs
function FromComputed4(target, parameters) {
  return Computed("Required", [Computed(target, parameters)]);
}
function FromRef4($ref) {
  return Computed("Required", [Ref($ref)]);
}
function FromProperties18(properties) {
  const requiredProperties = {};
  for (const K of globalThis.Object.getOwnPropertyNames(properties))
    requiredProperties[K] = Discard(properties[K], [OptionalKind]);
  return requiredProperties;
}
function FromObject6(type, properties) {
  const options = Discard(type, [TransformKind, "$id", "required", "properties"]);
  const mappedProperties = FromProperties18(properties);
  return Object2(mappedProperties, options);
}
function FromRest7(types) {
  return types.map((type) => RequiredResolve(type));
}
function RequiredResolve(type) {
  return (
    // Mappable
    IsComputed(type) ? FromComputed4(type.target, type.parameters) : IsRef(type) ? FromRef4(type.$ref) : IsIntersect(type) ? Intersect(FromRest7(type.allOf)) : IsUnion(type) ? Union(FromRest7(type.anyOf)) : IsObject3(type) ? FromObject6(type, type.properties) : (
      // Intrinsic
      IsBigInt3(type) ? type : IsBoolean3(type) ? type : IsInteger2(type) ? type : IsLiteral(type) ? type : IsNull3(type) ? type : IsNumber3(type) ? type : IsString3(type) ? type : IsSymbol3(type) ? type : IsUndefined3(type) ? type : (
        // Passthrough
        Object2({})
      )
    )
  );
}
function Required(type, options) {
  if (IsMappedResult(type)) {
    return RequiredFromMappedResult(type, options);
  } else {
    return CreateType({ ...RequiredResolve(type), ...options });
  }
}

// node_modules/@sinclair/typebox/build/esm/type/required/required-from-mapped-result.mjs
function FromProperties19(P, options) {
  const Acc = {};
  for (const K2 of globalThis.Object.getOwnPropertyNames(P))
    Acc[K2] = Required(P[K2], options);
  return Acc;
}
function FromMappedResult12(R, options) {
  return FromProperties19(R.properties, options);
}
function RequiredFromMappedResult(R, options) {
  const P = FromMappedResult12(R, options);
  return MappedResult(P);
}

// node_modules/@sinclair/typebox/build/esm/type/module/compute.mjs
function DereferenceParameters(moduleProperties, types) {
  return types.map((type) => {
    return IsRef(type) ? Dereference(moduleProperties, type.$ref) : FromType2(moduleProperties, type);
  });
}
function Dereference(moduleProperties, ref) {
  return ref in moduleProperties ? IsRef(moduleProperties[ref]) ? Dereference(moduleProperties, moduleProperties[ref].$ref) : FromType2(moduleProperties, moduleProperties[ref]) : Never();
}
function FromAwaited(parameters) {
  return Awaited(parameters[0]);
}
function FromIndex(parameters) {
  return Index(parameters[0], parameters[1]);
}
function FromKeyOf(parameters) {
  return KeyOf(parameters[0]);
}
function FromPartial(parameters) {
  return Partial(parameters[0]);
}
function FromOmit(parameters) {
  return Omit(parameters[0], parameters[1]);
}
function FromPick(parameters) {
  return Pick(parameters[0], parameters[1]);
}
function FromRequired(parameters) {
  return Required(parameters[0]);
}
function FromComputed5(moduleProperties, target, parameters) {
  const dereferenced = DereferenceParameters(moduleProperties, parameters);
  return target === "Awaited" ? FromAwaited(dereferenced) : target === "Index" ? FromIndex(dereferenced) : target === "KeyOf" ? FromKeyOf(dereferenced) : target === "Partial" ? FromPartial(dereferenced) : target === "Omit" ? FromOmit(dereferenced) : target === "Pick" ? FromPick(dereferenced) : target === "Required" ? FromRequired(dereferenced) : Never();
}
function FromArray6(moduleProperties, type) {
  return Array2(FromType2(moduleProperties, type));
}
function FromAsyncIterator3(moduleProperties, type) {
  return AsyncIterator(FromType2(moduleProperties, type));
}
function FromConstructor3(moduleProperties, parameters, instanceType) {
  return Constructor(FromTypes2(moduleProperties, parameters), FromType2(moduleProperties, instanceType));
}
function FromFunction3(moduleProperties, parameters, returnType) {
  return Function(FromTypes2(moduleProperties, parameters), FromType2(moduleProperties, returnType));
}
function FromIntersect8(moduleProperties, types) {
  return Intersect(FromTypes2(moduleProperties, types));
}
function FromIterator3(moduleProperties, type) {
  return Iterator(FromType2(moduleProperties, type));
}
function FromObject7(moduleProperties, properties) {
  return Object2(globalThis.Object.keys(properties).reduce((result, key) => {
    return { ...result, [key]: FromType2(moduleProperties, properties[key]) };
  }, {}));
}
function FromRecord3(moduleProperties, type) {
  const [value, pattern] = [FromType2(moduleProperties, RecordValue2(type)), RecordPattern(type)];
  const result = CloneType(type);
  result.patternProperties[pattern] = value;
  return result;
}
function FromTransform(moduleProperties, transform) {
  return IsRef(transform) ? { ...Dereference(moduleProperties, transform.$ref), [TransformKind]: transform[TransformKind] } : transform;
}
function FromTuple5(moduleProperties, types) {
  return Tuple(FromTypes2(moduleProperties, types));
}
function FromUnion10(moduleProperties, types) {
  return Union(FromTypes2(moduleProperties, types));
}
function FromTypes2(moduleProperties, types) {
  return types.map((type) => FromType2(moduleProperties, type));
}
function FromType2(moduleProperties, type) {
  return (
    // Modifiers
    IsOptional(type) ? CreateType(FromType2(moduleProperties, Discard(type, [OptionalKind])), type) : IsReadonly(type) ? CreateType(FromType2(moduleProperties, Discard(type, [ReadonlyKind])), type) : (
      // Transform
      IsTransform(type) ? CreateType(FromTransform(moduleProperties, type), type) : (
        // Types
        IsArray3(type) ? CreateType(FromArray6(moduleProperties, type.items), type) : IsAsyncIterator3(type) ? CreateType(FromAsyncIterator3(moduleProperties, type.items), type) : IsComputed(type) ? CreateType(FromComputed5(moduleProperties, type.target, type.parameters)) : IsConstructor(type) ? CreateType(FromConstructor3(moduleProperties, type.parameters, type.returns), type) : IsFunction3(type) ? CreateType(FromFunction3(moduleProperties, type.parameters, type.returns), type) : IsIntersect(type) ? CreateType(FromIntersect8(moduleProperties, type.allOf), type) : IsIterator3(type) ? CreateType(FromIterator3(moduleProperties, type.items), type) : IsObject3(type) ? CreateType(FromObject7(moduleProperties, type.properties), type) : IsRecord(type) ? CreateType(FromRecord3(moduleProperties, type)) : IsTuple(type) ? CreateType(FromTuple5(moduleProperties, type.items || []), type) : IsUnion(type) ? CreateType(FromUnion10(moduleProperties, type.anyOf), type) : type
      )
    )
  );
}
function ComputeType(moduleProperties, key) {
  return key in moduleProperties ? FromType2(moduleProperties, moduleProperties[key]) : Never();
}
function ComputeModuleProperties(moduleProperties) {
  return globalThis.Object.getOwnPropertyNames(moduleProperties).reduce((result, key) => {
    return { ...result, [key]: ComputeType(moduleProperties, key) };
  }, {});
}

// node_modules/@sinclair/typebox/build/esm/type/module/module.mjs
var TModule = class {
  constructor($defs) {
    const computed = ComputeModuleProperties($defs);
    const identified = this.WithIdentifiers(computed);
    this.$defs = identified;
  }
  /** `[Json]` Imports a Type by Key. */
  Import(key, options) {
    const $defs = { ...this.$defs, [key]: CreateType(this.$defs[key], options) };
    return CreateType({ [Kind]: "Import", $defs, $ref: key });
  }
  // prettier-ignore
  WithIdentifiers($defs) {
    return globalThis.Object.getOwnPropertyNames($defs).reduce((result, key) => {
      return { ...result, [key]: { ...$defs[key], $id: key } };
    }, {});
  }
};
function Module(properties) {
  return new TModule(properties);
}

// node_modules/@sinclair/typebox/build/esm/type/not/not.mjs
function Not2(type, options) {
  return CreateType({ [Kind]: "Not", not: type }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/parameters/parameters.mjs
function Parameters(schema, options) {
  return IsFunction3(schema) ? Tuple(schema.parameters, options) : Never();
}

// node_modules/@sinclair/typebox/build/esm/type/recursive/recursive.mjs
var Ordinal = 0;
function Recursive(callback, options = {}) {
  if (IsUndefined(options.$id))
    options.$id = `T${Ordinal++}`;
  const thisType = CloneType(callback({ [Kind]: "This", $ref: `${options.$id}` }));
  thisType.$id = options.$id;
  return CreateType({ [Hint]: "Recursive", ...thisType }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/regexp/regexp.mjs
function RegExp2(unresolved, options) {
  const expr = IsString(unresolved) ? new globalThis.RegExp(unresolved) : unresolved;
  return CreateType({ [Kind]: "RegExp", type: "RegExp", source: expr.source, flags: expr.flags }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/rest/rest.mjs
function RestResolve(T) {
  return IsIntersect(T) ? T.allOf : IsUnion(T) ? T.anyOf : IsTuple(T) ? T.items ?? [] : [];
}
function Rest(T) {
  return RestResolve(T);
}

// node_modules/@sinclair/typebox/build/esm/type/return-type/return-type.mjs
function ReturnType(schema, options) {
  return IsFunction3(schema) ? CreateType(schema.returns, options) : Never(options);
}

// node_modules/@sinclair/typebox/build/esm/type/transform/transform.mjs
var TransformDecodeBuilder = class {
  constructor(schema) {
    this.schema = schema;
  }
  Decode(decode) {
    return new TransformEncodeBuilder(this.schema, decode);
  }
};
var TransformEncodeBuilder = class {
  constructor(schema, decode) {
    this.schema = schema;
    this.decode = decode;
  }
  EncodeTransform(encode, schema) {
    const Encode2 = (value) => schema[TransformKind].Encode(encode(value));
    const Decode2 = (value) => this.decode(schema[TransformKind].Decode(value));
    const Codec = { Encode: Encode2, Decode: Decode2 };
    return { ...schema, [TransformKind]: Codec };
  }
  EncodeSchema(encode, schema) {
    const Codec = { Decode: this.decode, Encode: encode };
    return { ...schema, [TransformKind]: Codec };
  }
  Encode(encode) {
    return IsTransform(this.schema) ? this.EncodeTransform(encode, this.schema) : this.EncodeSchema(encode, this.schema);
  }
};
function Transform(schema) {
  return new TransformDecodeBuilder(schema);
}

// node_modules/@sinclair/typebox/build/esm/type/unsafe/unsafe.mjs
function Unsafe(options = {}) {
  return CreateType({ [Kind]: options[Kind] ?? "Unsafe" }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/void/void.mjs
function Void(options) {
  return CreateType({ [Kind]: "Void", type: "void" }, options);
}

// node_modules/@sinclair/typebox/build/esm/type/type/type.mjs
var type_exports3 = {};
__export(type_exports3, {
  Any: () => Any,
  Argument: () => Argument,
  Array: () => Array2,
  AsyncIterator: () => AsyncIterator,
  Awaited: () => Awaited,
  BigInt: () => BigInt2,
  Boolean: () => Boolean2,
  Capitalize: () => Capitalize,
  Composite: () => Composite,
  Const: () => Const,
  Constructor: () => Constructor,
  ConstructorParameters: () => ConstructorParameters,
  Date: () => Date2,
  Enum: () => Enum,
  Exclude: () => Exclude,
  Extends: () => Extends,
  Extract: () => Extract,
  Function: () => Function,
  Index: () => Index,
  InstanceType: () => InstanceType,
  Instantiate: () => Instantiate,
  Integer: () => Integer,
  Intersect: () => Intersect,
  Iterator: () => Iterator,
  KeyOf: () => KeyOf,
  Literal: () => Literal,
  Lowercase: () => Lowercase,
  Mapped: () => Mapped,
  Module: () => Module,
  Never: () => Never,
  Not: () => Not2,
  Null: () => Null,
  Number: () => Number2,
  Object: () => Object2,
  Omit: () => Omit,
  Optional: () => Optional,
  Parameters: () => Parameters,
  Partial: () => Partial,
  Pick: () => Pick,
  Promise: () => Promise2,
  Readonly: () => Readonly,
  ReadonlyOptional: () => ReadonlyOptional,
  Record: () => Record,
  Recursive: () => Recursive,
  Ref: () => Ref,
  RegExp: () => RegExp2,
  Required: () => Required,
  Rest: () => Rest,
  ReturnType: () => ReturnType,
  String: () => String2,
  Symbol: () => Symbol2,
  TemplateLiteral: () => TemplateLiteral,
  Transform: () => Transform,
  Tuple: () => Tuple,
  Uint8Array: () => Uint8Array2,
  Uncapitalize: () => Uncapitalize,
  Undefined: () => Undefined,
  Union: () => Union,
  Unknown: () => Unknown,
  Unsafe: () => Unsafe,
  Uppercase: () => Uppercase,
  Void: () => Void
});

// node_modules/@sinclair/typebox/build/esm/type/type/index.mjs
var Type = type_exports3;

// node_modules/@sinclair/typebox/build/esm/errors/function.mjs
function DefaultErrorFunction(error2) {
  switch (error2.errorType) {
    case ValueErrorType.ArrayContains:
      return "Expected array to contain at least one matching value";
    case ValueErrorType.ArrayMaxContains:
      return `Expected array to contain no more than ${error2.schema.maxContains} matching values`;
    case ValueErrorType.ArrayMinContains:
      return `Expected array to contain at least ${error2.schema.minContains} matching values`;
    case ValueErrorType.ArrayMaxItems:
      return `Expected array length to be less or equal to ${error2.schema.maxItems}`;
    case ValueErrorType.ArrayMinItems:
      return `Expected array length to be greater or equal to ${error2.schema.minItems}`;
    case ValueErrorType.ArrayUniqueItems:
      return "Expected array elements to be unique";
    case ValueErrorType.Array:
      return "Expected array";
    case ValueErrorType.AsyncIterator:
      return "Expected AsyncIterator";
    case ValueErrorType.BigIntExclusiveMaximum:
      return `Expected bigint to be less than ${error2.schema.exclusiveMaximum}`;
    case ValueErrorType.BigIntExclusiveMinimum:
      return `Expected bigint to be greater than ${error2.schema.exclusiveMinimum}`;
    case ValueErrorType.BigIntMaximum:
      return `Expected bigint to be less or equal to ${error2.schema.maximum}`;
    case ValueErrorType.BigIntMinimum:
      return `Expected bigint to be greater or equal to ${error2.schema.minimum}`;
    case ValueErrorType.BigIntMultipleOf:
      return `Expected bigint to be a multiple of ${error2.schema.multipleOf}`;
    case ValueErrorType.BigInt:
      return "Expected bigint";
    case ValueErrorType.Boolean:
      return "Expected boolean";
    case ValueErrorType.DateExclusiveMinimumTimestamp:
      return `Expected Date timestamp to be greater than ${error2.schema.exclusiveMinimumTimestamp}`;
    case ValueErrorType.DateExclusiveMaximumTimestamp:
      return `Expected Date timestamp to be less than ${error2.schema.exclusiveMaximumTimestamp}`;
    case ValueErrorType.DateMinimumTimestamp:
      return `Expected Date timestamp to be greater or equal to ${error2.schema.minimumTimestamp}`;
    case ValueErrorType.DateMaximumTimestamp:
      return `Expected Date timestamp to be less or equal to ${error2.schema.maximumTimestamp}`;
    case ValueErrorType.DateMultipleOfTimestamp:
      return `Expected Date timestamp to be a multiple of ${error2.schema.multipleOfTimestamp}`;
    case ValueErrorType.Date:
      return "Expected Date";
    case ValueErrorType.Function:
      return "Expected function";
    case ValueErrorType.IntegerExclusiveMaximum:
      return `Expected integer to be less than ${error2.schema.exclusiveMaximum}`;
    case ValueErrorType.IntegerExclusiveMinimum:
      return `Expected integer to be greater than ${error2.schema.exclusiveMinimum}`;
    case ValueErrorType.IntegerMaximum:
      return `Expected integer to be less or equal to ${error2.schema.maximum}`;
    case ValueErrorType.IntegerMinimum:
      return `Expected integer to be greater or equal to ${error2.schema.minimum}`;
    case ValueErrorType.IntegerMultipleOf:
      return `Expected integer to be a multiple of ${error2.schema.multipleOf}`;
    case ValueErrorType.Integer:
      return "Expected integer";
    case ValueErrorType.IntersectUnevaluatedProperties:
      return "Unexpected property";
    case ValueErrorType.Intersect:
      return "Expected all values to match";
    case ValueErrorType.Iterator:
      return "Expected Iterator";
    case ValueErrorType.Literal:
      return `Expected ${typeof error2.schema.const === "string" ? `'${error2.schema.const}'` : error2.schema.const}`;
    case ValueErrorType.Never:
      return "Never";
    case ValueErrorType.Not:
      return "Value should not match";
    case ValueErrorType.Null:
      return "Expected null";
    case ValueErrorType.NumberExclusiveMaximum:
      return `Expected number to be less than ${error2.schema.exclusiveMaximum}`;
    case ValueErrorType.NumberExclusiveMinimum:
      return `Expected number to be greater than ${error2.schema.exclusiveMinimum}`;
    case ValueErrorType.NumberMaximum:
      return `Expected number to be less or equal to ${error2.schema.maximum}`;
    case ValueErrorType.NumberMinimum:
      return `Expected number to be greater or equal to ${error2.schema.minimum}`;
    case ValueErrorType.NumberMultipleOf:
      return `Expected number to be a multiple of ${error2.schema.multipleOf}`;
    case ValueErrorType.Number:
      return "Expected number";
    case ValueErrorType.Object:
      return "Expected object";
    case ValueErrorType.ObjectAdditionalProperties:
      return "Unexpected property";
    case ValueErrorType.ObjectMaxProperties:
      return `Expected object to have no more than ${error2.schema.maxProperties} properties`;
    case ValueErrorType.ObjectMinProperties:
      return `Expected object to have at least ${error2.schema.minProperties} properties`;
    case ValueErrorType.ObjectRequiredProperty:
      return "Expected required property";
    case ValueErrorType.Promise:
      return "Expected Promise";
    case ValueErrorType.RegExp:
      return "Expected string to match regular expression";
    case ValueErrorType.StringFormatUnknown:
      return `Unknown format '${error2.schema.format}'`;
    case ValueErrorType.StringFormat:
      return `Expected string to match '${error2.schema.format}' format`;
    case ValueErrorType.StringMaxLength:
      return `Expected string length less or equal to ${error2.schema.maxLength}`;
    case ValueErrorType.StringMinLength:
      return `Expected string length greater or equal to ${error2.schema.minLength}`;
    case ValueErrorType.StringPattern:
      return `Expected string to match '${error2.schema.pattern}'`;
    case ValueErrorType.String:
      return "Expected string";
    case ValueErrorType.Symbol:
      return "Expected symbol";
    case ValueErrorType.TupleLength:
      return `Expected tuple to have ${error2.schema.maxItems || 0} elements`;
    case ValueErrorType.Tuple:
      return "Expected tuple";
    case ValueErrorType.Uint8ArrayMaxByteLength:
      return `Expected byte length less or equal to ${error2.schema.maxByteLength}`;
    case ValueErrorType.Uint8ArrayMinByteLength:
      return `Expected byte length greater or equal to ${error2.schema.minByteLength}`;
    case ValueErrorType.Uint8Array:
      return "Expected Uint8Array";
    case ValueErrorType.Undefined:
      return "Expected undefined";
    case ValueErrorType.Union:
      return "Expected union value";
    case ValueErrorType.Void:
      return "Expected void";
    case ValueErrorType.Kind:
      return `Expected kind '${error2.schema[Kind]}'`;
    default:
      return "Unknown error type";
  }
}
var errorFunction = DefaultErrorFunction;
function GetErrorFunction() {
  return errorFunction;
}

// node_modules/@sinclair/typebox/build/esm/value/deref/deref.mjs
var TypeDereferenceError = class extends TypeBoxError {
  constructor(schema) {
    super(`Unable to dereference schema with $id '${schema.$ref}'`);
    this.schema = schema;
  }
};
function Resolve(schema, references) {
  const target = references.find((target2) => target2.$id === schema.$ref);
  if (target === void 0)
    throw new TypeDereferenceError(schema);
  return Deref(target, references);
}
function Pushref(schema, references) {
  if (!IsString2(schema.$id) || references.some((target) => target.$id === schema.$id))
    return references;
  references.push(schema);
  return references;
}
function Deref(schema, references) {
  return schema[Kind] === "This" || schema[Kind] === "Ref" ? Resolve(schema, references) : schema;
}

// node_modules/@sinclair/typebox/build/esm/value/hash/hash.mjs
var ValueHashError = class extends TypeBoxError {
  constructor(value) {
    super(`Unable to hash value`);
    this.value = value;
  }
};
var ByteMarker;
(function(ByteMarker2) {
  ByteMarker2[ByteMarker2["Undefined"] = 0] = "Undefined";
  ByteMarker2[ByteMarker2["Null"] = 1] = "Null";
  ByteMarker2[ByteMarker2["Boolean"] = 2] = "Boolean";
  ByteMarker2[ByteMarker2["Number"] = 3] = "Number";
  ByteMarker2[ByteMarker2["String"] = 4] = "String";
  ByteMarker2[ByteMarker2["Object"] = 5] = "Object";
  ByteMarker2[ByteMarker2["Array"] = 6] = "Array";
  ByteMarker2[ByteMarker2["Date"] = 7] = "Date";
  ByteMarker2[ByteMarker2["Uint8Array"] = 8] = "Uint8Array";
  ByteMarker2[ByteMarker2["Symbol"] = 9] = "Symbol";
  ByteMarker2[ByteMarker2["BigInt"] = 10] = "BigInt";
})(ByteMarker || (ByteMarker = {}));
var Accumulator = BigInt("14695981039346656037");
var [Prime, Size] = [BigInt("1099511628211"), BigInt(
  "18446744073709551616"
  /* 2 ^ 64 */
)];
var Bytes = Array.from({ length: 256 }).map((_, i) => BigInt(i));
var F64 = new Float64Array(1);
var F64In = new DataView(F64.buffer);
var F64Out = new Uint8Array(F64.buffer);
function* NumberToBytes(value) {
  const byteCount = value === 0 ? 1 : Math.ceil(Math.floor(Math.log2(value) + 1) / 8);
  for (let i = 0; i < byteCount; i++) {
    yield value >> 8 * (byteCount - 1 - i) & 255;
  }
}
function ArrayType2(value) {
  FNV1A64(ByteMarker.Array);
  for (const item of value) {
    Visit4(item);
  }
}
function BooleanType(value) {
  FNV1A64(ByteMarker.Boolean);
  FNV1A64(value ? 1 : 0);
}
function BigIntType(value) {
  FNV1A64(ByteMarker.BigInt);
  F64In.setBigInt64(0, value);
  for (const byte of F64Out) {
    FNV1A64(byte);
  }
}
function DateType2(value) {
  FNV1A64(ByteMarker.Date);
  Visit4(value.getTime());
}
function NullType(value) {
  FNV1A64(ByteMarker.Null);
}
function NumberType(value) {
  FNV1A64(ByteMarker.Number);
  F64In.setFloat64(0, value);
  for (const byte of F64Out) {
    FNV1A64(byte);
  }
}
function ObjectType2(value) {
  FNV1A64(ByteMarker.Object);
  for (const key of globalThis.Object.getOwnPropertyNames(value).sort()) {
    Visit4(key);
    Visit4(value[key]);
  }
}
function StringType(value) {
  FNV1A64(ByteMarker.String);
  for (let i = 0; i < value.length; i++) {
    for (const byte of NumberToBytes(value.charCodeAt(i))) {
      FNV1A64(byte);
    }
  }
}
function SymbolType(value) {
  FNV1A64(ByteMarker.Symbol);
  Visit4(value.description);
}
function Uint8ArrayType2(value) {
  FNV1A64(ByteMarker.Uint8Array);
  for (let i = 0; i < value.length; i++) {
    FNV1A64(value[i]);
  }
}
function UndefinedType(value) {
  return FNV1A64(ByteMarker.Undefined);
}
function Visit4(value) {
  if (IsArray2(value))
    return ArrayType2(value);
  if (IsBoolean2(value))
    return BooleanType(value);
  if (IsBigInt2(value))
    return BigIntType(value);
  if (IsDate2(value))
    return DateType2(value);
  if (IsNull2(value))
    return NullType(value);
  if (IsNumber2(value))
    return NumberType(value);
  if (IsObject2(value))
    return ObjectType2(value);
  if (IsString2(value))
    return StringType(value);
  if (IsSymbol2(value))
    return SymbolType(value);
  if (IsUint8Array2(value))
    return Uint8ArrayType2(value);
  if (IsUndefined2(value))
    return UndefinedType(value);
  throw new ValueHashError(value);
}
function FNV1A64(byte) {
  Accumulator = Accumulator ^ Bytes[byte];
  Accumulator = Accumulator * Prime % Size;
}
function Hash(value) {
  Accumulator = BigInt("14695981039346656037");
  Visit4(value);
  return Accumulator;
}

// node_modules/@sinclair/typebox/build/esm/value/check/check.mjs
var ValueCheckUnknownTypeError = class extends TypeBoxError {
  constructor(schema) {
    super(`Unknown type`);
    this.schema = schema;
  }
};
function IsAnyOrUnknown(schema) {
  return schema[Kind] === "Any" || schema[Kind] === "Unknown";
}
function IsDefined(value) {
  return value !== void 0;
}
function FromAny2(schema, references, value) {
  return true;
}
function FromArgument2(schema, references, value) {
  return true;
}
function FromArray7(schema, references, value) {
  if (!IsArray2(value))
    return false;
  if (IsDefined(schema.minItems) && !(value.length >= schema.minItems)) {
    return false;
  }
  if (IsDefined(schema.maxItems) && !(value.length <= schema.maxItems)) {
    return false;
  }
  for (const element of value) {
    if (!Visit5(schema.items, references, element))
      return false;
  }
  if (schema.uniqueItems === true && !(function() {
    const set = /* @__PURE__ */ new Set();
    for (const element of value) {
      const hashed = Hash(element);
      if (set.has(hashed)) {
        return false;
      } else {
        set.add(hashed);
      }
    }
    return true;
  })()) {
    return false;
  }
  if (!(IsDefined(schema.contains) || IsNumber2(schema.minContains) || IsNumber2(schema.maxContains))) {
    return true;
  }
  const containsSchema = IsDefined(schema.contains) ? schema.contains : Never();
  const containsCount = value.reduce((acc, value2) => Visit5(containsSchema, references, value2) ? acc + 1 : acc, 0);
  if (containsCount === 0) {
    return false;
  }
  if (IsNumber2(schema.minContains) && containsCount < schema.minContains) {
    return false;
  }
  if (IsNumber2(schema.maxContains) && containsCount > schema.maxContains) {
    return false;
  }
  return true;
}
function FromAsyncIterator4(schema, references, value) {
  return IsAsyncIterator2(value);
}
function FromBigInt2(schema, references, value) {
  if (!IsBigInt2(value))
    return false;
  if (IsDefined(schema.exclusiveMaximum) && !(value < schema.exclusiveMaximum)) {
    return false;
  }
  if (IsDefined(schema.exclusiveMinimum) && !(value > schema.exclusiveMinimum)) {
    return false;
  }
  if (IsDefined(schema.maximum) && !(value <= schema.maximum)) {
    return false;
  }
  if (IsDefined(schema.minimum) && !(value >= schema.minimum)) {
    return false;
  }
  if (IsDefined(schema.multipleOf) && !(value % schema.multipleOf === BigInt(0))) {
    return false;
  }
  return true;
}
function FromBoolean2(schema, references, value) {
  return IsBoolean2(value);
}
function FromConstructor4(schema, references, value) {
  return Visit5(schema.returns, references, value.prototype);
}
function FromDate2(schema, references, value) {
  if (!IsDate2(value))
    return false;
  if (IsDefined(schema.exclusiveMaximumTimestamp) && !(value.getTime() < schema.exclusiveMaximumTimestamp)) {
    return false;
  }
  if (IsDefined(schema.exclusiveMinimumTimestamp) && !(value.getTime() > schema.exclusiveMinimumTimestamp)) {
    return false;
  }
  if (IsDefined(schema.maximumTimestamp) && !(value.getTime() <= schema.maximumTimestamp)) {
    return false;
  }
  if (IsDefined(schema.minimumTimestamp) && !(value.getTime() >= schema.minimumTimestamp)) {
    return false;
  }
  if (IsDefined(schema.multipleOfTimestamp) && !(value.getTime() % schema.multipleOfTimestamp === 0)) {
    return false;
  }
  return true;
}
function FromFunction4(schema, references, value) {
  return IsFunction2(value);
}
function FromImport(schema, references, value) {
  const definitions = globalThis.Object.values(schema.$defs);
  const target = schema.$defs[schema.$ref];
  return Visit5(target, [...references, ...definitions], value);
}
function FromInteger2(schema, references, value) {
  if (!IsInteger(value)) {
    return false;
  }
  if (IsDefined(schema.exclusiveMaximum) && !(value < schema.exclusiveMaximum)) {
    return false;
  }
  if (IsDefined(schema.exclusiveMinimum) && !(value > schema.exclusiveMinimum)) {
    return false;
  }
  if (IsDefined(schema.maximum) && !(value <= schema.maximum)) {
    return false;
  }
  if (IsDefined(schema.minimum) && !(value >= schema.minimum)) {
    return false;
  }
  if (IsDefined(schema.multipleOf) && !(value % schema.multipleOf === 0)) {
    return false;
  }
  return true;
}
function FromIntersect9(schema, references, value) {
  const check1 = schema.allOf.every((schema2) => Visit5(schema2, references, value));
  if (schema.unevaluatedProperties === false) {
    const keyPattern = new RegExp(KeyOfPattern(schema));
    const check2 = Object.getOwnPropertyNames(value).every((key) => keyPattern.test(key));
    return check1 && check2;
  } else if (IsSchema(schema.unevaluatedProperties)) {
    const keyCheck = new RegExp(KeyOfPattern(schema));
    const check2 = Object.getOwnPropertyNames(value).every((key) => keyCheck.test(key) || Visit5(schema.unevaluatedProperties, references, value[key]));
    return check1 && check2;
  } else {
    return check1;
  }
}
function FromIterator4(schema, references, value) {
  return IsIterator2(value);
}
function FromLiteral3(schema, references, value) {
  return value === schema.const;
}
function FromNever2(schema, references, value) {
  return false;
}
function FromNot2(schema, references, value) {
  return !Visit5(schema.not, references, value);
}
function FromNull2(schema, references, value) {
  return IsNull2(value);
}
function FromNumber2(schema, references, value) {
  if (!TypeSystemPolicy.IsNumberLike(value))
    return false;
  if (IsDefined(schema.exclusiveMaximum) && !(value < schema.exclusiveMaximum)) {
    return false;
  }
  if (IsDefined(schema.exclusiveMinimum) && !(value > schema.exclusiveMinimum)) {
    return false;
  }
  if (IsDefined(schema.minimum) && !(value >= schema.minimum)) {
    return false;
  }
  if (IsDefined(schema.maximum) && !(value <= schema.maximum)) {
    return false;
  }
  if (IsDefined(schema.multipleOf) && !(value % schema.multipleOf === 0)) {
    return false;
  }
  return true;
}
function FromObject8(schema, references, value) {
  if (!TypeSystemPolicy.IsObjectLike(value))
    return false;
  if (IsDefined(schema.minProperties) && !(Object.getOwnPropertyNames(value).length >= schema.minProperties)) {
    return false;
  }
  if (IsDefined(schema.maxProperties) && !(Object.getOwnPropertyNames(value).length <= schema.maxProperties)) {
    return false;
  }
  const knownKeys = Object.getOwnPropertyNames(schema.properties);
  for (const knownKey of knownKeys) {
    const property = schema.properties[knownKey];
    if (schema.required && schema.required.includes(knownKey)) {
      if (!Visit5(property, references, value[knownKey])) {
        return false;
      }
      if ((ExtendsUndefinedCheck(property) || IsAnyOrUnknown(property)) && !(knownKey in value)) {
        return false;
      }
    } else {
      if (TypeSystemPolicy.IsExactOptionalProperty(value, knownKey) && !Visit5(property, references, value[knownKey])) {
        return false;
      }
    }
  }
  if (schema.additionalProperties === false) {
    const valueKeys = Object.getOwnPropertyNames(value);
    if (schema.required && schema.required.length === knownKeys.length && valueKeys.length === knownKeys.length) {
      return true;
    } else {
      return valueKeys.every((valueKey) => knownKeys.includes(valueKey));
    }
  } else if (typeof schema.additionalProperties === "object") {
    const valueKeys = Object.getOwnPropertyNames(value);
    return valueKeys.every((key) => knownKeys.includes(key) || Visit5(schema.additionalProperties, references, value[key]));
  } else {
    return true;
  }
}
function FromPromise4(schema, references, value) {
  return IsPromise(value);
}
function FromRecord4(schema, references, value) {
  if (!TypeSystemPolicy.IsRecordLike(value)) {
    return false;
  }
  if (IsDefined(schema.minProperties) && !(Object.getOwnPropertyNames(value).length >= schema.minProperties)) {
    return false;
  }
  if (IsDefined(schema.maxProperties) && !(Object.getOwnPropertyNames(value).length <= schema.maxProperties)) {
    return false;
  }
  const [patternKey, patternSchema] = Object.entries(schema.patternProperties)[0];
  const regex = new RegExp(patternKey);
  const check1 = Object.entries(value).every(([key, value2]) => {
    return regex.test(key) ? Visit5(patternSchema, references, value2) : true;
  });
  const check2 = typeof schema.additionalProperties === "object" ? Object.entries(value).every(([key, value2]) => {
    return !regex.test(key) ? Visit5(schema.additionalProperties, references, value2) : true;
  }) : true;
  const check3 = schema.additionalProperties === false ? Object.getOwnPropertyNames(value).every((key) => {
    return regex.test(key);
  }) : true;
  return check1 && check2 && check3;
}
function FromRef5(schema, references, value) {
  return Visit5(Deref(schema, references), references, value);
}
function FromRegExp2(schema, references, value) {
  const regex = new RegExp(schema.source, schema.flags);
  if (IsDefined(schema.minLength)) {
    if (!(value.length >= schema.minLength))
      return false;
  }
  if (IsDefined(schema.maxLength)) {
    if (!(value.length <= schema.maxLength))
      return false;
  }
  return regex.test(value);
}
function FromString2(schema, references, value) {
  if (!IsString2(value)) {
    return false;
  }
  if (IsDefined(schema.minLength)) {
    if (!(value.length >= schema.minLength))
      return false;
  }
  if (IsDefined(schema.maxLength)) {
    if (!(value.length <= schema.maxLength))
      return false;
  }
  if (IsDefined(schema.pattern)) {
    const regex = new RegExp(schema.pattern);
    if (!regex.test(value))
      return false;
  }
  if (IsDefined(schema.format)) {
    if (!format_exports.Has(schema.format))
      return false;
    const func = format_exports.Get(schema.format);
    return func(value);
  }
  return true;
}
function FromSymbol2(schema, references, value) {
  return IsSymbol2(value);
}
function FromTemplateLiteral4(schema, references, value) {
  return IsString2(value) && new RegExp(schema.pattern).test(value);
}
function FromThis(schema, references, value) {
  return Visit5(Deref(schema, references), references, value);
}
function FromTuple6(schema, references, value) {
  if (!IsArray2(value)) {
    return false;
  }
  if (schema.items === void 0 && !(value.length === 0)) {
    return false;
  }
  if (!(value.length === schema.maxItems)) {
    return false;
  }
  if (!schema.items) {
    return true;
  }
  for (let i = 0; i < schema.items.length; i++) {
    if (!Visit5(schema.items[i], references, value[i]))
      return false;
  }
  return true;
}
function FromUndefined2(schema, references, value) {
  return IsUndefined2(value);
}
function FromUnion11(schema, references, value) {
  return schema.anyOf.some((inner) => Visit5(inner, references, value));
}
function FromUint8Array2(schema, references, value) {
  if (!IsUint8Array2(value)) {
    return false;
  }
  if (IsDefined(schema.maxByteLength) && !(value.length <= schema.maxByteLength)) {
    return false;
  }
  if (IsDefined(schema.minByteLength) && !(value.length >= schema.minByteLength)) {
    return false;
  }
  return true;
}
function FromUnknown2(schema, references, value) {
  return true;
}
function FromVoid2(schema, references, value) {
  return TypeSystemPolicy.IsVoidLike(value);
}
function FromKind(schema, references, value) {
  if (!type_exports2.Has(schema[Kind]))
    return false;
  const func = type_exports2.Get(schema[Kind]);
  return func(schema, value);
}
function Visit5(schema, references, value) {
  const references_ = IsDefined(schema.$id) ? Pushref(schema, references) : references;
  const schema_ = schema;
  switch (schema_[Kind]) {
    case "Any":
      return FromAny2(schema_, references_, value);
    case "Argument":
      return FromArgument2(schema_, references_, value);
    case "Array":
      return FromArray7(schema_, references_, value);
    case "AsyncIterator":
      return FromAsyncIterator4(schema_, references_, value);
    case "BigInt":
      return FromBigInt2(schema_, references_, value);
    case "Boolean":
      return FromBoolean2(schema_, references_, value);
    case "Constructor":
      return FromConstructor4(schema_, references_, value);
    case "Date":
      return FromDate2(schema_, references_, value);
    case "Function":
      return FromFunction4(schema_, references_, value);
    case "Import":
      return FromImport(schema_, references_, value);
    case "Integer":
      return FromInteger2(schema_, references_, value);
    case "Intersect":
      return FromIntersect9(schema_, references_, value);
    case "Iterator":
      return FromIterator4(schema_, references_, value);
    case "Literal":
      return FromLiteral3(schema_, references_, value);
    case "Never":
      return FromNever2(schema_, references_, value);
    case "Not":
      return FromNot2(schema_, references_, value);
    case "Null":
      return FromNull2(schema_, references_, value);
    case "Number":
      return FromNumber2(schema_, references_, value);
    case "Object":
      return FromObject8(schema_, references_, value);
    case "Promise":
      return FromPromise4(schema_, references_, value);
    case "Record":
      return FromRecord4(schema_, references_, value);
    case "Ref":
      return FromRef5(schema_, references_, value);
    case "RegExp":
      return FromRegExp2(schema_, references_, value);
    case "String":
      return FromString2(schema_, references_, value);
    case "Symbol":
      return FromSymbol2(schema_, references_, value);
    case "TemplateLiteral":
      return FromTemplateLiteral4(schema_, references_, value);
    case "This":
      return FromThis(schema_, references_, value);
    case "Tuple":
      return FromTuple6(schema_, references_, value);
    case "Undefined":
      return FromUndefined2(schema_, references_, value);
    case "Union":
      return FromUnion11(schema_, references_, value);
    case "Uint8Array":
      return FromUint8Array2(schema_, references_, value);
    case "Unknown":
      return FromUnknown2(schema_, references_, value);
    case "Void":
      return FromVoid2(schema_, references_, value);
    default:
      if (!type_exports2.Has(schema_[Kind]))
        throw new ValueCheckUnknownTypeError(schema_);
      return FromKind(schema_, references_, value);
  }
}
function Check(...args) {
  return args.length === 3 ? Visit5(args[0], args[1], args[2]) : Visit5(args[0], [], args[1]);
}

// node_modules/@sinclair/typebox/build/esm/errors/errors.mjs
var ValueErrorType;
(function(ValueErrorType2) {
  ValueErrorType2[ValueErrorType2["ArrayContains"] = 0] = "ArrayContains";
  ValueErrorType2[ValueErrorType2["ArrayMaxContains"] = 1] = "ArrayMaxContains";
  ValueErrorType2[ValueErrorType2["ArrayMaxItems"] = 2] = "ArrayMaxItems";
  ValueErrorType2[ValueErrorType2["ArrayMinContains"] = 3] = "ArrayMinContains";
  ValueErrorType2[ValueErrorType2["ArrayMinItems"] = 4] = "ArrayMinItems";
  ValueErrorType2[ValueErrorType2["ArrayUniqueItems"] = 5] = "ArrayUniqueItems";
  ValueErrorType2[ValueErrorType2["Array"] = 6] = "Array";
  ValueErrorType2[ValueErrorType2["AsyncIterator"] = 7] = "AsyncIterator";
  ValueErrorType2[ValueErrorType2["BigIntExclusiveMaximum"] = 8] = "BigIntExclusiveMaximum";
  ValueErrorType2[ValueErrorType2["BigIntExclusiveMinimum"] = 9] = "BigIntExclusiveMinimum";
  ValueErrorType2[ValueErrorType2["BigIntMaximum"] = 10] = "BigIntMaximum";
  ValueErrorType2[ValueErrorType2["BigIntMinimum"] = 11] = "BigIntMinimum";
  ValueErrorType2[ValueErrorType2["BigIntMultipleOf"] = 12] = "BigIntMultipleOf";
  ValueErrorType2[ValueErrorType2["BigInt"] = 13] = "BigInt";
  ValueErrorType2[ValueErrorType2["Boolean"] = 14] = "Boolean";
  ValueErrorType2[ValueErrorType2["DateExclusiveMaximumTimestamp"] = 15] = "DateExclusiveMaximumTimestamp";
  ValueErrorType2[ValueErrorType2["DateExclusiveMinimumTimestamp"] = 16] = "DateExclusiveMinimumTimestamp";
  ValueErrorType2[ValueErrorType2["DateMaximumTimestamp"] = 17] = "DateMaximumTimestamp";
  ValueErrorType2[ValueErrorType2["DateMinimumTimestamp"] = 18] = "DateMinimumTimestamp";
  ValueErrorType2[ValueErrorType2["DateMultipleOfTimestamp"] = 19] = "DateMultipleOfTimestamp";
  ValueErrorType2[ValueErrorType2["Date"] = 20] = "Date";
  ValueErrorType2[ValueErrorType2["Function"] = 21] = "Function";
  ValueErrorType2[ValueErrorType2["IntegerExclusiveMaximum"] = 22] = "IntegerExclusiveMaximum";
  ValueErrorType2[ValueErrorType2["IntegerExclusiveMinimum"] = 23] = "IntegerExclusiveMinimum";
  ValueErrorType2[ValueErrorType2["IntegerMaximum"] = 24] = "IntegerMaximum";
  ValueErrorType2[ValueErrorType2["IntegerMinimum"] = 25] = "IntegerMinimum";
  ValueErrorType2[ValueErrorType2["IntegerMultipleOf"] = 26] = "IntegerMultipleOf";
  ValueErrorType2[ValueErrorType2["Integer"] = 27] = "Integer";
  ValueErrorType2[ValueErrorType2["IntersectUnevaluatedProperties"] = 28] = "IntersectUnevaluatedProperties";
  ValueErrorType2[ValueErrorType2["Intersect"] = 29] = "Intersect";
  ValueErrorType2[ValueErrorType2["Iterator"] = 30] = "Iterator";
  ValueErrorType2[ValueErrorType2["Kind"] = 31] = "Kind";
  ValueErrorType2[ValueErrorType2["Literal"] = 32] = "Literal";
  ValueErrorType2[ValueErrorType2["Never"] = 33] = "Never";
  ValueErrorType2[ValueErrorType2["Not"] = 34] = "Not";
  ValueErrorType2[ValueErrorType2["Null"] = 35] = "Null";
  ValueErrorType2[ValueErrorType2["NumberExclusiveMaximum"] = 36] = "NumberExclusiveMaximum";
  ValueErrorType2[ValueErrorType2["NumberExclusiveMinimum"] = 37] = "NumberExclusiveMinimum";
  ValueErrorType2[ValueErrorType2["NumberMaximum"] = 38] = "NumberMaximum";
  ValueErrorType2[ValueErrorType2["NumberMinimum"] = 39] = "NumberMinimum";
  ValueErrorType2[ValueErrorType2["NumberMultipleOf"] = 40] = "NumberMultipleOf";
  ValueErrorType2[ValueErrorType2["Number"] = 41] = "Number";
  ValueErrorType2[ValueErrorType2["ObjectAdditionalProperties"] = 42] = "ObjectAdditionalProperties";
  ValueErrorType2[ValueErrorType2["ObjectMaxProperties"] = 43] = "ObjectMaxProperties";
  ValueErrorType2[ValueErrorType2["ObjectMinProperties"] = 44] = "ObjectMinProperties";
  ValueErrorType2[ValueErrorType2["ObjectRequiredProperty"] = 45] = "ObjectRequiredProperty";
  ValueErrorType2[ValueErrorType2["Object"] = 46] = "Object";
  ValueErrorType2[ValueErrorType2["Promise"] = 47] = "Promise";
  ValueErrorType2[ValueErrorType2["RegExp"] = 48] = "RegExp";
  ValueErrorType2[ValueErrorType2["StringFormatUnknown"] = 49] = "StringFormatUnknown";
  ValueErrorType2[ValueErrorType2["StringFormat"] = 50] = "StringFormat";
  ValueErrorType2[ValueErrorType2["StringMaxLength"] = 51] = "StringMaxLength";
  ValueErrorType2[ValueErrorType2["StringMinLength"] = 52] = "StringMinLength";
  ValueErrorType2[ValueErrorType2["StringPattern"] = 53] = "StringPattern";
  ValueErrorType2[ValueErrorType2["String"] = 54] = "String";
  ValueErrorType2[ValueErrorType2["Symbol"] = 55] = "Symbol";
  ValueErrorType2[ValueErrorType2["TupleLength"] = 56] = "TupleLength";
  ValueErrorType2[ValueErrorType2["Tuple"] = 57] = "Tuple";
  ValueErrorType2[ValueErrorType2["Uint8ArrayMaxByteLength"] = 58] = "Uint8ArrayMaxByteLength";
  ValueErrorType2[ValueErrorType2["Uint8ArrayMinByteLength"] = 59] = "Uint8ArrayMinByteLength";
  ValueErrorType2[ValueErrorType2["Uint8Array"] = 60] = "Uint8Array";
  ValueErrorType2[ValueErrorType2["Undefined"] = 61] = "Undefined";
  ValueErrorType2[ValueErrorType2["Union"] = 62] = "Union";
  ValueErrorType2[ValueErrorType2["Void"] = 63] = "Void";
})(ValueErrorType || (ValueErrorType = {}));
var ValueErrorsUnknownTypeError = class extends TypeBoxError {
  constructor(schema) {
    super("Unknown type");
    this.schema = schema;
  }
};
function EscapeKey(key) {
  return key.replace(/~/g, "~0").replace(/\//g, "~1");
}
function IsDefined2(value) {
  return value !== void 0;
}
var ValueErrorIterator = class {
  constructor(iterator) {
    this.iterator = iterator;
  }
  [Symbol.iterator]() {
    return this.iterator;
  }
  /** Returns the first value error or undefined if no errors */
  First() {
    const next = this.iterator.next();
    return next.done ? void 0 : next.value;
  }
};
function Create(errorType, schema, path, value, errors = []) {
  return {
    type: errorType,
    schema,
    path,
    value,
    message: GetErrorFunction()({ errorType, path, schema, value, errors }),
    errors
  };
}
function* FromAny3(schema, references, path, value) {
}
function* FromArgument3(schema, references, path, value) {
}
function* FromArray8(schema, references, path, value) {
  if (!IsArray2(value)) {
    return yield Create(ValueErrorType.Array, schema, path, value);
  }
  if (IsDefined2(schema.minItems) && !(value.length >= schema.minItems)) {
    yield Create(ValueErrorType.ArrayMinItems, schema, path, value);
  }
  if (IsDefined2(schema.maxItems) && !(value.length <= schema.maxItems)) {
    yield Create(ValueErrorType.ArrayMaxItems, schema, path, value);
  }
  for (let i = 0; i < value.length; i++) {
    yield* Visit6(schema.items, references, `${path}/${i}`, value[i]);
  }
  if (schema.uniqueItems === true && !(function() {
    const set = /* @__PURE__ */ new Set();
    for (const element of value) {
      const hashed = Hash(element);
      if (set.has(hashed)) {
        return false;
      } else {
        set.add(hashed);
      }
    }
    return true;
  })()) {
    yield Create(ValueErrorType.ArrayUniqueItems, schema, path, value);
  }
  if (!(IsDefined2(schema.contains) || IsDefined2(schema.minContains) || IsDefined2(schema.maxContains))) {
    return;
  }
  const containsSchema = IsDefined2(schema.contains) ? schema.contains : Never();
  const containsCount = value.reduce((acc, value2, index) => Visit6(containsSchema, references, `${path}${index}`, value2).next().done === true ? acc + 1 : acc, 0);
  if (containsCount === 0) {
    yield Create(ValueErrorType.ArrayContains, schema, path, value);
  }
  if (IsNumber2(schema.minContains) && containsCount < schema.minContains) {
    yield Create(ValueErrorType.ArrayMinContains, schema, path, value);
  }
  if (IsNumber2(schema.maxContains) && containsCount > schema.maxContains) {
    yield Create(ValueErrorType.ArrayMaxContains, schema, path, value);
  }
}
function* FromAsyncIterator5(schema, references, path, value) {
  if (!IsAsyncIterator2(value))
    yield Create(ValueErrorType.AsyncIterator, schema, path, value);
}
function* FromBigInt3(schema, references, path, value) {
  if (!IsBigInt2(value))
    return yield Create(ValueErrorType.BigInt, schema, path, value);
  if (IsDefined2(schema.exclusiveMaximum) && !(value < schema.exclusiveMaximum)) {
    yield Create(ValueErrorType.BigIntExclusiveMaximum, schema, path, value);
  }
  if (IsDefined2(schema.exclusiveMinimum) && !(value > schema.exclusiveMinimum)) {
    yield Create(ValueErrorType.BigIntExclusiveMinimum, schema, path, value);
  }
  if (IsDefined2(schema.maximum) && !(value <= schema.maximum)) {
    yield Create(ValueErrorType.BigIntMaximum, schema, path, value);
  }
  if (IsDefined2(schema.minimum) && !(value >= schema.minimum)) {
    yield Create(ValueErrorType.BigIntMinimum, schema, path, value);
  }
  if (IsDefined2(schema.multipleOf) && !(value % schema.multipleOf === BigInt(0))) {
    yield Create(ValueErrorType.BigIntMultipleOf, schema, path, value);
  }
}
function* FromBoolean3(schema, references, path, value) {
  if (!IsBoolean2(value))
    yield Create(ValueErrorType.Boolean, schema, path, value);
}
function* FromConstructor5(schema, references, path, value) {
  yield* Visit6(schema.returns, references, path, value.prototype);
}
function* FromDate3(schema, references, path, value) {
  if (!IsDate2(value))
    return yield Create(ValueErrorType.Date, schema, path, value);
  if (IsDefined2(schema.exclusiveMaximumTimestamp) && !(value.getTime() < schema.exclusiveMaximumTimestamp)) {
    yield Create(ValueErrorType.DateExclusiveMaximumTimestamp, schema, path, value);
  }
  if (IsDefined2(schema.exclusiveMinimumTimestamp) && !(value.getTime() > schema.exclusiveMinimumTimestamp)) {
    yield Create(ValueErrorType.DateExclusiveMinimumTimestamp, schema, path, value);
  }
  if (IsDefined2(schema.maximumTimestamp) && !(value.getTime() <= schema.maximumTimestamp)) {
    yield Create(ValueErrorType.DateMaximumTimestamp, schema, path, value);
  }
  if (IsDefined2(schema.minimumTimestamp) && !(value.getTime() >= schema.minimumTimestamp)) {
    yield Create(ValueErrorType.DateMinimumTimestamp, schema, path, value);
  }
  if (IsDefined2(schema.multipleOfTimestamp) && !(value.getTime() % schema.multipleOfTimestamp === 0)) {
    yield Create(ValueErrorType.DateMultipleOfTimestamp, schema, path, value);
  }
}
function* FromFunction5(schema, references, path, value) {
  if (!IsFunction2(value))
    yield Create(ValueErrorType.Function, schema, path, value);
}
function* FromImport2(schema, references, path, value) {
  const definitions = globalThis.Object.values(schema.$defs);
  const target = schema.$defs[schema.$ref];
  yield* Visit6(target, [...references, ...definitions], path, value);
}
function* FromInteger3(schema, references, path, value) {
  if (!IsInteger(value))
    return yield Create(ValueErrorType.Integer, schema, path, value);
  if (IsDefined2(schema.exclusiveMaximum) && !(value < schema.exclusiveMaximum)) {
    yield Create(ValueErrorType.IntegerExclusiveMaximum, schema, path, value);
  }
  if (IsDefined2(schema.exclusiveMinimum) && !(value > schema.exclusiveMinimum)) {
    yield Create(ValueErrorType.IntegerExclusiveMinimum, schema, path, value);
  }
  if (IsDefined2(schema.maximum) && !(value <= schema.maximum)) {
    yield Create(ValueErrorType.IntegerMaximum, schema, path, value);
  }
  if (IsDefined2(schema.minimum) && !(value >= schema.minimum)) {
    yield Create(ValueErrorType.IntegerMinimum, schema, path, value);
  }
  if (IsDefined2(schema.multipleOf) && !(value % schema.multipleOf === 0)) {
    yield Create(ValueErrorType.IntegerMultipleOf, schema, path, value);
  }
}
function* FromIntersect10(schema, references, path, value) {
  let hasError = false;
  for (const inner of schema.allOf) {
    for (const error2 of Visit6(inner, references, path, value)) {
      hasError = true;
      yield error2;
    }
  }
  if (hasError) {
    return yield Create(ValueErrorType.Intersect, schema, path, value);
  }
  if (schema.unevaluatedProperties === false) {
    const keyCheck = new RegExp(KeyOfPattern(schema));
    for (const valueKey of Object.getOwnPropertyNames(value)) {
      if (!keyCheck.test(valueKey)) {
        yield Create(ValueErrorType.IntersectUnevaluatedProperties, schema, `${path}/${valueKey}`, value);
      }
    }
  }
  if (typeof schema.unevaluatedProperties === "object") {
    const keyCheck = new RegExp(KeyOfPattern(schema));
    for (const valueKey of Object.getOwnPropertyNames(value)) {
      if (!keyCheck.test(valueKey)) {
        const next = Visit6(schema.unevaluatedProperties, references, `${path}/${valueKey}`, value[valueKey]).next();
        if (!next.done)
          yield next.value;
      }
    }
  }
}
function* FromIterator5(schema, references, path, value) {
  if (!IsIterator2(value))
    yield Create(ValueErrorType.Iterator, schema, path, value);
}
function* FromLiteral4(schema, references, path, value) {
  if (!(value === schema.const))
    yield Create(ValueErrorType.Literal, schema, path, value);
}
function* FromNever3(schema, references, path, value) {
  yield Create(ValueErrorType.Never, schema, path, value);
}
function* FromNot3(schema, references, path, value) {
  if (Visit6(schema.not, references, path, value).next().done === true)
    yield Create(ValueErrorType.Not, schema, path, value);
}
function* FromNull3(schema, references, path, value) {
  if (!IsNull2(value))
    yield Create(ValueErrorType.Null, schema, path, value);
}
function* FromNumber3(schema, references, path, value) {
  if (!TypeSystemPolicy.IsNumberLike(value))
    return yield Create(ValueErrorType.Number, schema, path, value);
  if (IsDefined2(schema.exclusiveMaximum) && !(value < schema.exclusiveMaximum)) {
    yield Create(ValueErrorType.NumberExclusiveMaximum, schema, path, value);
  }
  if (IsDefined2(schema.exclusiveMinimum) && !(value > schema.exclusiveMinimum)) {
    yield Create(ValueErrorType.NumberExclusiveMinimum, schema, path, value);
  }
  if (IsDefined2(schema.maximum) && !(value <= schema.maximum)) {
    yield Create(ValueErrorType.NumberMaximum, schema, path, value);
  }
  if (IsDefined2(schema.minimum) && !(value >= schema.minimum)) {
    yield Create(ValueErrorType.NumberMinimum, schema, path, value);
  }
  if (IsDefined2(schema.multipleOf) && !(value % schema.multipleOf === 0)) {
    yield Create(ValueErrorType.NumberMultipleOf, schema, path, value);
  }
}
function* FromObject9(schema, references, path, value) {
  if (!TypeSystemPolicy.IsObjectLike(value))
    return yield Create(ValueErrorType.Object, schema, path, value);
  if (IsDefined2(schema.minProperties) && !(Object.getOwnPropertyNames(value).length >= schema.minProperties)) {
    yield Create(ValueErrorType.ObjectMinProperties, schema, path, value);
  }
  if (IsDefined2(schema.maxProperties) && !(Object.getOwnPropertyNames(value).length <= schema.maxProperties)) {
    yield Create(ValueErrorType.ObjectMaxProperties, schema, path, value);
  }
  const requiredKeys = Array.isArray(schema.required) ? schema.required : [];
  const knownKeys = Object.getOwnPropertyNames(schema.properties);
  const unknownKeys = Object.getOwnPropertyNames(value);
  for (const requiredKey of requiredKeys) {
    if (unknownKeys.includes(requiredKey))
      continue;
    yield Create(ValueErrorType.ObjectRequiredProperty, schema.properties[requiredKey], `${path}/${EscapeKey(requiredKey)}`, void 0);
  }
  if (schema.additionalProperties === false) {
    for (const valueKey of unknownKeys) {
      if (!knownKeys.includes(valueKey)) {
        yield Create(ValueErrorType.ObjectAdditionalProperties, schema, `${path}/${EscapeKey(valueKey)}`, value[valueKey]);
      }
    }
  }
  if (typeof schema.additionalProperties === "object") {
    for (const valueKey of unknownKeys) {
      if (knownKeys.includes(valueKey))
        continue;
      yield* Visit6(schema.additionalProperties, references, `${path}/${EscapeKey(valueKey)}`, value[valueKey]);
    }
  }
  for (const knownKey of knownKeys) {
    const property = schema.properties[knownKey];
    if (schema.required && schema.required.includes(knownKey)) {
      yield* Visit6(property, references, `${path}/${EscapeKey(knownKey)}`, value[knownKey]);
      if (ExtendsUndefinedCheck(schema) && !(knownKey in value)) {
        yield Create(ValueErrorType.ObjectRequiredProperty, property, `${path}/${EscapeKey(knownKey)}`, void 0);
      }
    } else {
      if (TypeSystemPolicy.IsExactOptionalProperty(value, knownKey)) {
        yield* Visit6(property, references, `${path}/${EscapeKey(knownKey)}`, value[knownKey]);
      }
    }
  }
}
function* FromPromise5(schema, references, path, value) {
  if (!IsPromise(value))
    yield Create(ValueErrorType.Promise, schema, path, value);
}
function* FromRecord5(schema, references, path, value) {
  if (!TypeSystemPolicy.IsRecordLike(value))
    return yield Create(ValueErrorType.Object, schema, path, value);
  if (IsDefined2(schema.minProperties) && !(Object.getOwnPropertyNames(value).length >= schema.minProperties)) {
    yield Create(ValueErrorType.ObjectMinProperties, schema, path, value);
  }
  if (IsDefined2(schema.maxProperties) && !(Object.getOwnPropertyNames(value).length <= schema.maxProperties)) {
    yield Create(ValueErrorType.ObjectMaxProperties, schema, path, value);
  }
  const [patternKey, patternSchema] = Object.entries(schema.patternProperties)[0];
  const regex = new RegExp(patternKey);
  for (const [propertyKey, propertyValue] of Object.entries(value)) {
    if (regex.test(propertyKey))
      yield* Visit6(patternSchema, references, `${path}/${EscapeKey(propertyKey)}`, propertyValue);
  }
  if (typeof schema.additionalProperties === "object") {
    for (const [propertyKey, propertyValue] of Object.entries(value)) {
      if (!regex.test(propertyKey))
        yield* Visit6(schema.additionalProperties, references, `${path}/${EscapeKey(propertyKey)}`, propertyValue);
    }
  }
  if (schema.additionalProperties === false) {
    for (const [propertyKey, propertyValue] of Object.entries(value)) {
      if (regex.test(propertyKey))
        continue;
      return yield Create(ValueErrorType.ObjectAdditionalProperties, schema, `${path}/${EscapeKey(propertyKey)}`, propertyValue);
    }
  }
}
function* FromRef6(schema, references, path, value) {
  yield* Visit6(Deref(schema, references), references, path, value);
}
function* FromRegExp3(schema, references, path, value) {
  if (!IsString2(value))
    return yield Create(ValueErrorType.String, schema, path, value);
  if (IsDefined2(schema.minLength) && !(value.length >= schema.minLength)) {
    yield Create(ValueErrorType.StringMinLength, schema, path, value);
  }
  if (IsDefined2(schema.maxLength) && !(value.length <= schema.maxLength)) {
    yield Create(ValueErrorType.StringMaxLength, schema, path, value);
  }
  const regex = new RegExp(schema.source, schema.flags);
  if (!regex.test(value)) {
    return yield Create(ValueErrorType.RegExp, schema, path, value);
  }
}
function* FromString3(schema, references, path, value) {
  if (!IsString2(value))
    return yield Create(ValueErrorType.String, schema, path, value);
  if (IsDefined2(schema.minLength) && !(value.length >= schema.minLength)) {
    yield Create(ValueErrorType.StringMinLength, schema, path, value);
  }
  if (IsDefined2(schema.maxLength) && !(value.length <= schema.maxLength)) {
    yield Create(ValueErrorType.StringMaxLength, schema, path, value);
  }
  if (IsString2(schema.pattern)) {
    const regex = new RegExp(schema.pattern);
    if (!regex.test(value)) {
      yield Create(ValueErrorType.StringPattern, schema, path, value);
    }
  }
  if (IsString2(schema.format)) {
    if (!format_exports.Has(schema.format)) {
      yield Create(ValueErrorType.StringFormatUnknown, schema, path, value);
    } else {
      const format = format_exports.Get(schema.format);
      if (!format(value)) {
        yield Create(ValueErrorType.StringFormat, schema, path, value);
      }
    }
  }
}
function* FromSymbol3(schema, references, path, value) {
  if (!IsSymbol2(value))
    yield Create(ValueErrorType.Symbol, schema, path, value);
}
function* FromTemplateLiteral5(schema, references, path, value) {
  if (!IsString2(value))
    return yield Create(ValueErrorType.String, schema, path, value);
  const regex = new RegExp(schema.pattern);
  if (!regex.test(value)) {
    yield Create(ValueErrorType.StringPattern, schema, path, value);
  }
}
function* FromThis2(schema, references, path, value) {
  yield* Visit6(Deref(schema, references), references, path, value);
}
function* FromTuple7(schema, references, path, value) {
  if (!IsArray2(value))
    return yield Create(ValueErrorType.Tuple, schema, path, value);
  if (schema.items === void 0 && !(value.length === 0)) {
    return yield Create(ValueErrorType.TupleLength, schema, path, value);
  }
  if (!(value.length === schema.maxItems)) {
    return yield Create(ValueErrorType.TupleLength, schema, path, value);
  }
  if (!schema.items) {
    return;
  }
  for (let i = 0; i < schema.items.length; i++) {
    yield* Visit6(schema.items[i], references, `${path}/${i}`, value[i]);
  }
}
function* FromUndefined3(schema, references, path, value) {
  if (!IsUndefined2(value))
    yield Create(ValueErrorType.Undefined, schema, path, value);
}
function* FromUnion12(schema, references, path, value) {
  if (Check(schema, references, value))
    return;
  const errors = schema.anyOf.map((variant) => new ValueErrorIterator(Visit6(variant, references, path, value)));
  yield Create(ValueErrorType.Union, schema, path, value, errors);
}
function* FromUint8Array3(schema, references, path, value) {
  if (!IsUint8Array2(value))
    return yield Create(ValueErrorType.Uint8Array, schema, path, value);
  if (IsDefined2(schema.maxByteLength) && !(value.length <= schema.maxByteLength)) {
    yield Create(ValueErrorType.Uint8ArrayMaxByteLength, schema, path, value);
  }
  if (IsDefined2(schema.minByteLength) && !(value.length >= schema.minByteLength)) {
    yield Create(ValueErrorType.Uint8ArrayMinByteLength, schema, path, value);
  }
}
function* FromUnknown3(schema, references, path, value) {
}
function* FromVoid3(schema, references, path, value) {
  if (!TypeSystemPolicy.IsVoidLike(value))
    yield Create(ValueErrorType.Void, schema, path, value);
}
function* FromKind2(schema, references, path, value) {
  const check = type_exports2.Get(schema[Kind]);
  if (!check(schema, value))
    yield Create(ValueErrorType.Kind, schema, path, value);
}
function* Visit6(schema, references, path, value) {
  const references_ = IsDefined2(schema.$id) ? [...references, schema] : references;
  const schema_ = schema;
  switch (schema_[Kind]) {
    case "Any":
      return yield* FromAny3(schema_, references_, path, value);
    case "Argument":
      return yield* FromArgument3(schema_, references_, path, value);
    case "Array":
      return yield* FromArray8(schema_, references_, path, value);
    case "AsyncIterator":
      return yield* FromAsyncIterator5(schema_, references_, path, value);
    case "BigInt":
      return yield* FromBigInt3(schema_, references_, path, value);
    case "Boolean":
      return yield* FromBoolean3(schema_, references_, path, value);
    case "Constructor":
      return yield* FromConstructor5(schema_, references_, path, value);
    case "Date":
      return yield* FromDate3(schema_, references_, path, value);
    case "Function":
      return yield* FromFunction5(schema_, references_, path, value);
    case "Import":
      return yield* FromImport2(schema_, references_, path, value);
    case "Integer":
      return yield* FromInteger3(schema_, references_, path, value);
    case "Intersect":
      return yield* FromIntersect10(schema_, references_, path, value);
    case "Iterator":
      return yield* FromIterator5(schema_, references_, path, value);
    case "Literal":
      return yield* FromLiteral4(schema_, references_, path, value);
    case "Never":
      return yield* FromNever3(schema_, references_, path, value);
    case "Not":
      return yield* FromNot3(schema_, references_, path, value);
    case "Null":
      return yield* FromNull3(schema_, references_, path, value);
    case "Number":
      return yield* FromNumber3(schema_, references_, path, value);
    case "Object":
      return yield* FromObject9(schema_, references_, path, value);
    case "Promise":
      return yield* FromPromise5(schema_, references_, path, value);
    case "Record":
      return yield* FromRecord5(schema_, references_, path, value);
    case "Ref":
      return yield* FromRef6(schema_, references_, path, value);
    case "RegExp":
      return yield* FromRegExp3(schema_, references_, path, value);
    case "String":
      return yield* FromString3(schema_, references_, path, value);
    case "Symbol":
      return yield* FromSymbol3(schema_, references_, path, value);
    case "TemplateLiteral":
      return yield* FromTemplateLiteral5(schema_, references_, path, value);
    case "This":
      return yield* FromThis2(schema_, references_, path, value);
    case "Tuple":
      return yield* FromTuple7(schema_, references_, path, value);
    case "Undefined":
      return yield* FromUndefined3(schema_, references_, path, value);
    case "Union":
      return yield* FromUnion12(schema_, references_, path, value);
    case "Uint8Array":
      return yield* FromUint8Array3(schema_, references_, path, value);
    case "Unknown":
      return yield* FromUnknown3(schema_, references_, path, value);
    case "Void":
      return yield* FromVoid3(schema_, references_, path, value);
    default:
      if (!type_exports2.Has(schema_[Kind]))
        throw new ValueErrorsUnknownTypeError(schema);
      return yield* FromKind2(schema_, references_, path, value);
  }
}
function Errors(...args) {
  const iterator = args.length === 3 ? Visit6(args[0], args[1], "", args[2]) : Visit6(args[0], [], "", args[1]);
  return new ValueErrorIterator(iterator);
}

// node_modules/@sinclair/typebox/build/esm/value/assert/assert.mjs
var __classPrivateFieldSet = function(receiver, state, value, kind, f) {
  if (kind === "m") throw new TypeError("Private method is not writable");
  if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
  if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
  return kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value), value;
};
var __classPrivateFieldGet = function(receiver, state, kind, f) {
  if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
  if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
  return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _AssertError_instances;
var _AssertError_iterator;
var _AssertError_Iterator;
var AssertError = class extends TypeBoxError {
  constructor(iterator) {
    const error2 = iterator.First();
    super(error2 === void 0 ? "Invalid Value" : error2.message);
    _AssertError_instances.add(this);
    _AssertError_iterator.set(this, void 0);
    __classPrivateFieldSet(this, _AssertError_iterator, iterator, "f");
    this.error = error2;
  }
  /** Returns an iterator for each error in this value. */
  Errors() {
    return new ValueErrorIterator(__classPrivateFieldGet(this, _AssertError_instances, "m", _AssertError_Iterator).call(this));
  }
};
_AssertError_iterator = /* @__PURE__ */ new WeakMap(), _AssertError_instances = /* @__PURE__ */ new WeakSet(), _AssertError_Iterator = function* _AssertError_Iterator2() {
  if (this.error)
    yield this.error;
  yield* __classPrivateFieldGet(this, _AssertError_iterator, "f");
};
function AssertValue(schema, references, value) {
  if (Check(schema, references, value))
    return;
  throw new AssertError(Errors(schema, references, value));
}
function Assert(...args) {
  return args.length === 3 ? AssertValue(args[0], args[1], args[2]) : AssertValue(args[0], [], args[1]);
}

// node_modules/@sinclair/typebox/build/esm/value/clone/clone.mjs
function FromObject10(value) {
  const Acc = {};
  for (const key of Object.getOwnPropertyNames(value)) {
    Acc[key] = Clone2(value[key]);
  }
  for (const key of Object.getOwnPropertySymbols(value)) {
    Acc[key] = Clone2(value[key]);
  }
  return Acc;
}
function FromArray9(value) {
  return value.map((element) => Clone2(element));
}
function FromTypedArray(value) {
  return value.slice();
}
function FromMap(value) {
  return new Map(Clone2([...value.entries()]));
}
function FromSet(value) {
  return new Set(Clone2([...value.entries()]));
}
function FromDate4(value) {
  return new Date(value.toISOString());
}
function FromValue2(value) {
  return value;
}
function Clone2(value) {
  if (IsArray2(value))
    return FromArray9(value);
  if (IsDate2(value))
    return FromDate4(value);
  if (IsTypedArray(value))
    return FromTypedArray(value);
  if (IsMap(value))
    return FromMap(value);
  if (IsSet(value))
    return FromSet(value);
  if (IsObject2(value))
    return FromObject10(value);
  if (IsValueType(value))
    return FromValue2(value);
  throw new Error("ValueClone: Unable to clone value");
}

// node_modules/@sinclair/typebox/build/esm/value/create/create.mjs
var ValueCreateError = class extends TypeBoxError {
  constructor(schema, message) {
    super(message);
    this.schema = schema;
  }
};
function FromDefault(value) {
  return IsFunction2(value) ? value() : Clone2(value);
}
function FromAny4(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  } else {
    return {};
  }
}
function FromArgument4(schema, references) {
  return {};
}
function FromArray10(schema, references) {
  if (schema.uniqueItems === true && !HasPropertyKey2(schema, "default")) {
    throw new ValueCreateError(schema, "Array with the uniqueItems constraint requires a default value");
  } else if ("contains" in schema && !HasPropertyKey2(schema, "default")) {
    throw new ValueCreateError(schema, "Array with the contains constraint requires a default value");
  } else if ("default" in schema) {
    return FromDefault(schema.default);
  } else if (schema.minItems !== void 0) {
    return Array.from({ length: schema.minItems }).map((item) => {
      return Visit7(schema.items, references);
    });
  } else {
    return [];
  }
}
function FromAsyncIterator6(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  } else {
    return (async function* () {
    })();
  }
}
function FromBigInt4(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  } else {
    return BigInt(0);
  }
}
function FromBoolean4(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  } else {
    return false;
  }
}
function FromConstructor6(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  } else {
    const value = Visit7(schema.returns, references);
    if (typeof value === "object" && !Array.isArray(value)) {
      return class {
        constructor() {
          for (const [key, val] of Object.entries(value)) {
            const self = this;
            self[key] = val;
          }
        }
      };
    } else {
      return class {
      };
    }
  }
}
function FromDate5(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  } else if (schema.minimumTimestamp !== void 0) {
    return new Date(schema.minimumTimestamp);
  } else {
    return /* @__PURE__ */ new Date();
  }
}
function FromFunction6(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  } else {
    return () => Visit7(schema.returns, references);
  }
}
function FromImport3(schema, references) {
  const definitions = globalThis.Object.values(schema.$defs);
  const target = schema.$defs[schema.$ref];
  return Visit7(target, [...references, ...definitions]);
}
function FromInteger4(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  } else if (schema.minimum !== void 0) {
    return schema.minimum;
  } else {
    return 0;
  }
}
function FromIntersect11(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  } else {
    const value = schema.allOf.reduce((acc, schema2) => {
      const next = Visit7(schema2, references);
      return typeof next === "object" ? { ...acc, ...next } : next;
    }, {});
    if (!Check(schema, references, value))
      throw new ValueCreateError(schema, "Intersect produced invalid value. Consider using a default value.");
    return value;
  }
}
function FromIterator6(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  } else {
    return (function* () {
    })();
  }
}
function FromLiteral5(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  } else {
    return schema.const;
  }
}
function FromNever4(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  } else {
    throw new ValueCreateError(schema, "Never types cannot be created. Consider using a default value.");
  }
}
function FromNot4(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  } else {
    throw new ValueCreateError(schema, "Not types must have a default value");
  }
}
function FromNull4(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  } else {
    return null;
  }
}
function FromNumber4(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  } else if (schema.minimum !== void 0) {
    return schema.minimum;
  } else {
    return 0;
  }
}
function FromObject11(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  } else {
    const required = new Set(schema.required);
    const Acc = {};
    for (const [key, subschema] of Object.entries(schema.properties)) {
      if (!required.has(key))
        continue;
      Acc[key] = Visit7(subschema, references);
    }
    return Acc;
  }
}
function FromPromise6(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  } else {
    return Promise.resolve(Visit7(schema.item, references));
  }
}
function FromRecord6(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  } else {
    return {};
  }
}
function FromRef7(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  } else {
    return Visit7(Deref(schema, references), references);
  }
}
function FromRegExp4(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  } else {
    throw new ValueCreateError(schema, "RegExp types cannot be created. Consider using a default value.");
  }
}
function FromString4(schema, references) {
  if (schema.pattern !== void 0) {
    if (!HasPropertyKey2(schema, "default")) {
      throw new ValueCreateError(schema, "String types with patterns must specify a default value");
    } else {
      return FromDefault(schema.default);
    }
  } else if (schema.format !== void 0) {
    if (!HasPropertyKey2(schema, "default")) {
      throw new ValueCreateError(schema, "String types with formats must specify a default value");
    } else {
      return FromDefault(schema.default);
    }
  } else {
    if (HasPropertyKey2(schema, "default")) {
      return FromDefault(schema.default);
    } else if (schema.minLength !== void 0) {
      return Array.from({ length: schema.minLength }).map(() => " ").join("");
    } else {
      return "";
    }
  }
}
function FromSymbol4(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  } else if ("value" in schema) {
    return Symbol.for(schema.value);
  } else {
    return Symbol();
  }
}
function FromTemplateLiteral6(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  }
  if (!IsTemplateLiteralFinite(schema))
    throw new ValueCreateError(schema, "Can only create template literals that produce a finite variants. Consider using a default value.");
  const generated = TemplateLiteralGenerate(schema);
  return generated[0];
}
function FromThis3(schema, references) {
  if (recursiveDepth++ > recursiveMaxDepth)
    throw new ValueCreateError(schema, "Cannot create recursive type as it appears possibly infinite. Consider using a default.");
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  } else {
    return Visit7(Deref(schema, references), references);
  }
}
function FromTuple8(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  }
  if (schema.items === void 0) {
    return [];
  } else {
    return Array.from({ length: schema.minItems }).map((_, index) => Visit7(schema.items[index], references));
  }
}
function FromUndefined4(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  } else {
    return void 0;
  }
}
function FromUnion13(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  } else if (schema.anyOf.length === 0) {
    throw new Error("ValueCreate.Union: Cannot create Union with zero variants");
  } else {
    return Visit7(schema.anyOf[0], references);
  }
}
function FromUint8Array4(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  } else if (schema.minByteLength !== void 0) {
    return new Uint8Array(schema.minByteLength);
  } else {
    return new Uint8Array(0);
  }
}
function FromUnknown4(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  } else {
    return {};
  }
}
function FromVoid4(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  } else {
    return void 0;
  }
}
function FromKind3(schema, references) {
  if (HasPropertyKey2(schema, "default")) {
    return FromDefault(schema.default);
  } else {
    throw new Error("User defined types must specify a default value");
  }
}
function Visit7(schema, references) {
  const references_ = Pushref(schema, references);
  const schema_ = schema;
  switch (schema_[Kind]) {
    case "Any":
      return FromAny4(schema_, references_);
    case "Argument":
      return FromArgument4(schema_, references_);
    case "Array":
      return FromArray10(schema_, references_);
    case "AsyncIterator":
      return FromAsyncIterator6(schema_, references_);
    case "BigInt":
      return FromBigInt4(schema_, references_);
    case "Boolean":
      return FromBoolean4(schema_, references_);
    case "Constructor":
      return FromConstructor6(schema_, references_);
    case "Date":
      return FromDate5(schema_, references_);
    case "Function":
      return FromFunction6(schema_, references_);
    case "Import":
      return FromImport3(schema_, references_);
    case "Integer":
      return FromInteger4(schema_, references_);
    case "Intersect":
      return FromIntersect11(schema_, references_);
    case "Iterator":
      return FromIterator6(schema_, references_);
    case "Literal":
      return FromLiteral5(schema_, references_);
    case "Never":
      return FromNever4(schema_, references_);
    case "Not":
      return FromNot4(schema_, references_);
    case "Null":
      return FromNull4(schema_, references_);
    case "Number":
      return FromNumber4(schema_, references_);
    case "Object":
      return FromObject11(schema_, references_);
    case "Promise":
      return FromPromise6(schema_, references_);
    case "Record":
      return FromRecord6(schema_, references_);
    case "Ref":
      return FromRef7(schema_, references_);
    case "RegExp":
      return FromRegExp4(schema_, references_);
    case "String":
      return FromString4(schema_, references_);
    case "Symbol":
      return FromSymbol4(schema_, references_);
    case "TemplateLiteral":
      return FromTemplateLiteral6(schema_, references_);
    case "This":
      return FromThis3(schema_, references_);
    case "Tuple":
      return FromTuple8(schema_, references_);
    case "Undefined":
      return FromUndefined4(schema_, references_);
    case "Union":
      return FromUnion13(schema_, references_);
    case "Uint8Array":
      return FromUint8Array4(schema_, references_);
    case "Unknown":
      return FromUnknown4(schema_, references_);
    case "Void":
      return FromVoid4(schema_, references_);
    default:
      if (!type_exports2.Has(schema_[Kind]))
        throw new ValueCreateError(schema_, "Unknown type");
      return FromKind3(schema_, references_);
  }
}
var recursiveMaxDepth = 512;
var recursiveDepth = 0;
function Create2(...args) {
  recursiveDepth = 0;
  return args.length === 2 ? Visit7(args[0], args[1]) : Visit7(args[0], []);
}

// node_modules/@sinclair/typebox/build/esm/value/cast/cast.mjs
var ValueCastError = class extends TypeBoxError {
  constructor(schema, message) {
    super(message);
    this.schema = schema;
  }
};
function ScoreUnion(schema, references, value) {
  if (schema[Kind] === "Object" && typeof value === "object" && !IsNull2(value)) {
    const object = schema;
    const keys = Object.getOwnPropertyNames(value);
    const entries = Object.entries(object.properties);
    return entries.reduce((acc, [key, schema2]) => {
      const literal = schema2[Kind] === "Literal" && schema2.const === value[key] ? 100 : 0;
      const checks = Check(schema2, references, value[key]) ? 10 : 0;
      const exists2 = keys.includes(key) ? 1 : 0;
      return acc + (literal + checks + exists2);
    }, 0);
  } else if (schema[Kind] === "Union") {
    const schemas = schema.anyOf.map((schema2) => Deref(schema2, references));
    const scores = schemas.map((schema2) => ScoreUnion(schema2, references, value));
    return Math.max(...scores);
  } else {
    return Check(schema, references, value) ? 1 : 0;
  }
}
function SelectUnion(union, references, value) {
  const schemas = union.anyOf.map((schema) => Deref(schema, references));
  let [select, best] = [schemas[0], 0];
  for (const schema of schemas) {
    const score = ScoreUnion(schema, references, value);
    if (score > best) {
      select = schema;
      best = score;
    }
  }
  return select;
}
function CastUnion(union, references, value) {
  if ("default" in union) {
    return typeof value === "function" ? union.default : Clone2(union.default);
  } else {
    const schema = SelectUnion(union, references, value);
    return Cast(schema, references, value);
  }
}
function DefaultClone(schema, references, value) {
  return Check(schema, references, value) ? Clone2(value) : Create2(schema, references);
}
function Default(schema, references, value) {
  return Check(schema, references, value) ? value : Create2(schema, references);
}
function FromArray11(schema, references, value) {
  if (Check(schema, references, value))
    return Clone2(value);
  const created = IsArray2(value) ? Clone2(value) : Create2(schema, references);
  const minimum = IsNumber2(schema.minItems) && created.length < schema.minItems ? [...created, ...Array.from({ length: schema.minItems - created.length }, () => null)] : created;
  const maximum = IsNumber2(schema.maxItems) && minimum.length > schema.maxItems ? minimum.slice(0, schema.maxItems) : minimum;
  const casted = maximum.map((value2) => Visit8(schema.items, references, value2));
  if (schema.uniqueItems !== true)
    return casted;
  const unique = [...new Set(casted)];
  if (!Check(schema, references, unique))
    throw new ValueCastError(schema, "Array cast produced invalid data due to uniqueItems constraint");
  return unique;
}
function FromConstructor7(schema, references, value) {
  if (Check(schema, references, value))
    return Create2(schema, references);
  const required = new Set(schema.returns.required || []);
  const result = function() {
  };
  for (const [key, property] of Object.entries(schema.returns.properties)) {
    if (!required.has(key) && value.prototype[key] === void 0)
      continue;
    result.prototype[key] = Visit8(property, references, value.prototype[key]);
  }
  return result;
}
function FromImport4(schema, references, value) {
  const definitions = globalThis.Object.values(schema.$defs);
  const target = schema.$defs[schema.$ref];
  return Visit8(target, [...references, ...definitions], value);
}
function IntersectAssign(correct, value) {
  if (IsObject2(correct) && !IsObject2(value) || !IsObject2(correct) && IsObject2(value))
    return correct;
  if (!IsObject2(correct) || !IsObject2(value))
    return value;
  return globalThis.Object.getOwnPropertyNames(correct).reduce((result, key) => {
    const property = key in value ? IntersectAssign(correct[key], value[key]) : correct[key];
    return { ...result, [key]: property };
  }, {});
}
function FromIntersect12(schema, references, value) {
  if (Check(schema, references, value))
    return value;
  const correct = Create2(schema, references);
  const assigned = IntersectAssign(correct, value);
  return Check(schema, references, assigned) ? assigned : correct;
}
function FromNever5(schema, references, value) {
  throw new ValueCastError(schema, "Never types cannot be cast");
}
function FromObject12(schema, references, value) {
  if (Check(schema, references, value))
    return value;
  if (value === null || typeof value !== "object")
    return Create2(schema, references);
  const required = new Set(schema.required || []);
  const result = {};
  for (const [key, property] of Object.entries(schema.properties)) {
    if (!required.has(key) && value[key] === void 0)
      continue;
    result[key] = Visit8(property, references, value[key]);
  }
  if (typeof schema.additionalProperties === "object") {
    const propertyNames = Object.getOwnPropertyNames(schema.properties);
    for (const propertyName of Object.getOwnPropertyNames(value)) {
      if (propertyNames.includes(propertyName))
        continue;
      result[propertyName] = Visit8(schema.additionalProperties, references, value[propertyName]);
    }
  }
  return result;
}
function FromRecord7(schema, references, value) {
  if (Check(schema, references, value))
    return Clone2(value);
  if (value === null || typeof value !== "object" || Array.isArray(value) || value instanceof Date)
    return Create2(schema, references);
  const subschemaPropertyName = Object.getOwnPropertyNames(schema.patternProperties)[0];
  const subschema = schema.patternProperties[subschemaPropertyName];
  const result = {};
  for (const [propKey, propValue] of Object.entries(value)) {
    result[propKey] = Visit8(subschema, references, propValue);
  }
  return result;
}
function FromRef8(schema, references, value) {
  return Visit8(Deref(schema, references), references, value);
}
function FromThis4(schema, references, value) {
  return Visit8(Deref(schema, references), references, value);
}
function FromTuple9(schema, references, value) {
  if (Check(schema, references, value))
    return Clone2(value);
  if (!IsArray2(value))
    return Create2(schema, references);
  if (schema.items === void 0)
    return [];
  return schema.items.map((schema2, index) => Visit8(schema2, references, value[index]));
}
function FromUnion14(schema, references, value) {
  return Check(schema, references, value) ? Clone2(value) : CastUnion(schema, references, value);
}
function Visit8(schema, references, value) {
  const references_ = IsString2(schema.$id) ? Pushref(schema, references) : references;
  const schema_ = schema;
  switch (schema[Kind]) {
    // --------------------------------------------------------------
    // Structural
    // --------------------------------------------------------------
    case "Array":
      return FromArray11(schema_, references_, value);
    case "Constructor":
      return FromConstructor7(schema_, references_, value);
    case "Import":
      return FromImport4(schema_, references_, value);
    case "Intersect":
      return FromIntersect12(schema_, references_, value);
    case "Never":
      return FromNever5(schema_, references_, value);
    case "Object":
      return FromObject12(schema_, references_, value);
    case "Record":
      return FromRecord7(schema_, references_, value);
    case "Ref":
      return FromRef8(schema_, references_, value);
    case "This":
      return FromThis4(schema_, references_, value);
    case "Tuple":
      return FromTuple9(schema_, references_, value);
    case "Union":
      return FromUnion14(schema_, references_, value);
    // --------------------------------------------------------------
    // DefaultClone
    // --------------------------------------------------------------
    case "Date":
    case "Symbol":
    case "Uint8Array":
      return DefaultClone(schema, references, value);
    // --------------------------------------------------------------
    // Default
    // --------------------------------------------------------------
    default:
      return Default(schema_, references_, value);
  }
}
function Cast(...args) {
  return args.length === 3 ? Visit8(args[0], args[1], args[2]) : Visit8(args[0], [], args[1]);
}

// node_modules/@sinclair/typebox/build/esm/value/clean/clean.mjs
function IsCheckable(schema) {
  return IsKind(schema) && schema[Kind] !== "Unsafe";
}
function FromArray12(schema, references, value) {
  if (!IsArray2(value))
    return value;
  return value.map((value2) => Visit9(schema.items, references, value2));
}
function FromImport5(schema, references, value) {
  const definitions = globalThis.Object.values(schema.$defs);
  const target = schema.$defs[schema.$ref];
  return Visit9(target, [...references, ...definitions], value);
}
function FromIntersect13(schema, references, value) {
  const unevaluatedProperties = schema.unevaluatedProperties;
  const intersections = schema.allOf.map((schema2) => Visit9(schema2, references, Clone2(value)));
  const composite = intersections.reduce((acc, value2) => IsObject2(value2) ? { ...acc, ...value2 } : value2, {});
  if (!IsObject2(value) || !IsObject2(composite) || !IsKind(unevaluatedProperties))
    return composite;
  const knownkeys = KeyOfPropertyKeys(schema);
  for (const key of Object.getOwnPropertyNames(value)) {
    if (knownkeys.includes(key))
      continue;
    if (Check(unevaluatedProperties, references, value[key])) {
      composite[key] = Visit9(unevaluatedProperties, references, value[key]);
    }
  }
  return composite;
}
function FromObject13(schema, references, value) {
  if (!IsObject2(value) || IsArray2(value))
    return value;
  const additionalProperties = schema.additionalProperties;
  for (const key of Object.getOwnPropertyNames(value)) {
    if (HasPropertyKey2(schema.properties, key)) {
      value[key] = Visit9(schema.properties[key], references, value[key]);
      continue;
    }
    if (IsKind(additionalProperties) && Check(additionalProperties, references, value[key])) {
      value[key] = Visit9(additionalProperties, references, value[key]);
      continue;
    }
    delete value[key];
  }
  return value;
}
function FromRecord8(schema, references, value) {
  if (!IsObject2(value))
    return value;
  const additionalProperties = schema.additionalProperties;
  const propertyKeys = Object.getOwnPropertyNames(value);
  const [propertyKey, propertySchema] = Object.entries(schema.patternProperties)[0];
  const propertyKeyTest = new RegExp(propertyKey);
  for (const key of propertyKeys) {
    if (propertyKeyTest.test(key)) {
      value[key] = Visit9(propertySchema, references, value[key]);
      continue;
    }
    if (IsKind(additionalProperties) && Check(additionalProperties, references, value[key])) {
      value[key] = Visit9(additionalProperties, references, value[key]);
      continue;
    }
    delete value[key];
  }
  return value;
}
function FromRef9(schema, references, value) {
  return Visit9(Deref(schema, references), references, value);
}
function FromThis5(schema, references, value) {
  return Visit9(Deref(schema, references), references, value);
}
function FromTuple10(schema, references, value) {
  if (!IsArray2(value))
    return value;
  if (IsUndefined2(schema.items))
    return [];
  const length = Math.min(value.length, schema.items.length);
  for (let i = 0; i < length; i++) {
    value[i] = Visit9(schema.items[i], references, value[i]);
  }
  return value.length > length ? value.slice(0, length) : value;
}
function FromUnion15(schema, references, value) {
  for (const inner of schema.anyOf) {
    if (IsCheckable(inner) && Check(inner, references, value)) {
      return Visit9(inner, references, value);
    }
  }
  return value;
}
function Visit9(schema, references, value) {
  const references_ = IsString2(schema.$id) ? Pushref(schema, references) : references;
  const schema_ = schema;
  switch (schema_[Kind]) {
    case "Array":
      return FromArray12(schema_, references_, value);
    case "Import":
      return FromImport5(schema_, references_, value);
    case "Intersect":
      return FromIntersect13(schema_, references_, value);
    case "Object":
      return FromObject13(schema_, references_, value);
    case "Record":
      return FromRecord8(schema_, references_, value);
    case "Ref":
      return FromRef9(schema_, references_, value);
    case "This":
      return FromThis5(schema_, references_, value);
    case "Tuple":
      return FromTuple10(schema_, references_, value);
    case "Union":
      return FromUnion15(schema_, references_, value);
    default:
      return value;
  }
}
function Clean(...args) {
  return args.length === 3 ? Visit9(args[0], args[1], args[2]) : Visit9(args[0], [], args[1]);
}

// node_modules/@sinclair/typebox/build/esm/value/convert/convert.mjs
function IsStringNumeric(value) {
  return IsString2(value) && !isNaN(value) && !isNaN(parseFloat(value));
}
function IsValueToString(value) {
  return IsBigInt2(value) || IsBoolean2(value) || IsNumber2(value);
}
function IsValueTrue(value) {
  return value === true || IsNumber2(value) && value === 1 || IsBigInt2(value) && value === BigInt("1") || IsString2(value) && (value.toLowerCase() === "true" || value === "1");
}
function IsValueFalse(value) {
  return value === false || IsNumber2(value) && (value === 0 || Object.is(value, -0)) || IsBigInt2(value) && value === BigInt("0") || IsString2(value) && (value.toLowerCase() === "false" || value === "0" || value === "-0");
}
function IsTimeStringWithTimeZone(value) {
  return IsString2(value) && /^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i.test(value);
}
function IsTimeStringWithoutTimeZone(value) {
  return IsString2(value) && /^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)?$/i.test(value);
}
function IsDateTimeStringWithTimeZone(value) {
  return IsString2(value) && /^\d\d\d\d-[0-1]\d-[0-3]\dt(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i.test(value);
}
function IsDateTimeStringWithoutTimeZone(value) {
  return IsString2(value) && /^\d\d\d\d-[0-1]\d-[0-3]\dt(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)?$/i.test(value);
}
function IsDateString(value) {
  return IsString2(value) && /^\d\d\d\d-[0-1]\d-[0-3]\d$/i.test(value);
}
function TryConvertLiteralString(value, target) {
  const conversion = TryConvertString(value);
  return conversion === target ? conversion : value;
}
function TryConvertLiteralNumber(value, target) {
  const conversion = TryConvertNumber(value);
  return conversion === target ? conversion : value;
}
function TryConvertLiteralBoolean(value, target) {
  const conversion = TryConvertBoolean(value);
  return conversion === target ? conversion : value;
}
function TryConvertLiteral(schema, value) {
  return IsString2(schema.const) ? TryConvertLiteralString(value, schema.const) : IsNumber2(schema.const) ? TryConvertLiteralNumber(value, schema.const) : IsBoolean2(schema.const) ? TryConvertLiteralBoolean(value, schema.const) : value;
}
function TryConvertBoolean(value) {
  return IsValueTrue(value) ? true : IsValueFalse(value) ? false : value;
}
function TryConvertBigInt(value) {
  const truncateInteger = (value2) => value2.split(".")[0];
  return IsStringNumeric(value) ? BigInt(truncateInteger(value)) : IsNumber2(value) ? BigInt(Math.trunc(value)) : IsValueFalse(value) ? BigInt(0) : IsValueTrue(value) ? BigInt(1) : value;
}
function TryConvertString(value) {
  return IsSymbol2(value) && value.description !== void 0 ? value.description.toString() : IsValueToString(value) ? value.toString() : value;
}
function TryConvertNumber(value) {
  return IsStringNumeric(value) ? parseFloat(value) : IsValueTrue(value) ? 1 : IsValueFalse(value) ? 0 : value;
}
function TryConvertInteger(value) {
  return IsStringNumeric(value) ? parseInt(value) : IsNumber2(value) ? Math.trunc(value) : IsValueTrue(value) ? 1 : IsValueFalse(value) ? 0 : value;
}
function TryConvertNull(value) {
  return IsString2(value) && value.toLowerCase() === "null" ? null : value;
}
function TryConvertUndefined(value) {
  return IsString2(value) && value === "undefined" ? void 0 : value;
}
function TryConvertDate(value) {
  return IsDate2(value) ? value : IsNumber2(value) ? new Date(value) : IsValueTrue(value) ? /* @__PURE__ */ new Date(1) : IsValueFalse(value) ? /* @__PURE__ */ new Date(0) : IsStringNumeric(value) ? new Date(parseInt(value)) : IsTimeStringWithoutTimeZone(value) ? /* @__PURE__ */ new Date(`1970-01-01T${value}.000Z`) : IsTimeStringWithTimeZone(value) ? /* @__PURE__ */ new Date(`1970-01-01T${value}`) : IsDateTimeStringWithoutTimeZone(value) ? /* @__PURE__ */ new Date(`${value}.000Z`) : IsDateTimeStringWithTimeZone(value) ? new Date(value) : IsDateString(value) ? /* @__PURE__ */ new Date(`${value}T00:00:00.000Z`) : value;
}
function Default2(value) {
  return value;
}
function FromArray13(schema, references, value) {
  const elements = IsArray2(value) ? value : [value];
  return elements.map((element) => Visit10(schema.items, references, element));
}
function FromBigInt5(schema, references, value) {
  return TryConvertBigInt(value);
}
function FromBoolean5(schema, references, value) {
  return TryConvertBoolean(value);
}
function FromDate6(schema, references, value) {
  return TryConvertDate(value);
}
function FromImport6(schema, references, value) {
  const definitions = globalThis.Object.values(schema.$defs);
  const target = schema.$defs[schema.$ref];
  return Visit10(target, [...references, ...definitions], value);
}
function FromInteger5(schema, references, value) {
  return TryConvertInteger(value);
}
function FromIntersect14(schema, references, value) {
  return schema.allOf.reduce((value2, schema2) => Visit10(schema2, references, value2), value);
}
function FromLiteral6(schema, references, value) {
  return TryConvertLiteral(schema, value);
}
function FromNull5(schema, references, value) {
  return TryConvertNull(value);
}
function FromNumber5(schema, references, value) {
  return TryConvertNumber(value);
}
function FromObject14(schema, references, value) {
  if (!IsObject2(value) || IsArray2(value))
    return value;
  for (const propertyKey of Object.getOwnPropertyNames(schema.properties)) {
    if (!HasPropertyKey2(value, propertyKey))
      continue;
    value[propertyKey] = Visit10(schema.properties[propertyKey], references, value[propertyKey]);
  }
  return value;
}
function FromRecord9(schema, references, value) {
  const isConvertable = IsObject2(value) && !IsArray2(value);
  if (!isConvertable)
    return value;
  const propertyKey = Object.getOwnPropertyNames(schema.patternProperties)[0];
  const property = schema.patternProperties[propertyKey];
  for (const [propKey, propValue] of Object.entries(value)) {
    value[propKey] = Visit10(property, references, propValue);
  }
  return value;
}
function FromRef10(schema, references, value) {
  return Visit10(Deref(schema, references), references, value);
}
function FromString5(schema, references, value) {
  return TryConvertString(value);
}
function FromSymbol5(schema, references, value) {
  return IsString2(value) || IsNumber2(value) ? Symbol(value) : value;
}
function FromThis6(schema, references, value) {
  return Visit10(Deref(schema, references), references, value);
}
function FromTuple11(schema, references, value) {
  const isConvertable = IsArray2(value) && !IsUndefined2(schema.items);
  if (!isConvertable)
    return value;
  return value.map((value2, index) => {
    return index < schema.items.length ? Visit10(schema.items[index], references, value2) : value2;
  });
}
function FromUndefined5(schema, references, value) {
  return TryConvertUndefined(value);
}
function FromUnion16(schema, references, value) {
  for (const subschema of schema.anyOf) {
    if (Check(subschema, references, value)) {
      return value;
    }
  }
  for (const subschema of schema.anyOf) {
    const converted = Visit10(subschema, references, Clone2(value));
    if (!Check(subschema, references, converted))
      continue;
    return converted;
  }
  return value;
}
function Visit10(schema, references, value) {
  const references_ = Pushref(schema, references);
  const schema_ = schema;
  switch (schema[Kind]) {
    case "Array":
      return FromArray13(schema_, references_, value);
    case "BigInt":
      return FromBigInt5(schema_, references_, value);
    case "Boolean":
      return FromBoolean5(schema_, references_, value);
    case "Date":
      return FromDate6(schema_, references_, value);
    case "Import":
      return FromImport6(schema_, references_, value);
    case "Integer":
      return FromInteger5(schema_, references_, value);
    case "Intersect":
      return FromIntersect14(schema_, references_, value);
    case "Literal":
      return FromLiteral6(schema_, references_, value);
    case "Null":
      return FromNull5(schema_, references_, value);
    case "Number":
      return FromNumber5(schema_, references_, value);
    case "Object":
      return FromObject14(schema_, references_, value);
    case "Record":
      return FromRecord9(schema_, references_, value);
    case "Ref":
      return FromRef10(schema_, references_, value);
    case "String":
      return FromString5(schema_, references_, value);
    case "Symbol":
      return FromSymbol5(schema_, references_, value);
    case "This":
      return FromThis6(schema_, references_, value);
    case "Tuple":
      return FromTuple11(schema_, references_, value);
    case "Undefined":
      return FromUndefined5(schema_, references_, value);
    case "Union":
      return FromUnion16(schema_, references_, value);
    default:
      return Default2(value);
  }
}
function Convert(...args) {
  return args.length === 3 ? Visit10(args[0], args[1], args[2]) : Visit10(args[0], [], args[1]);
}

// node_modules/@sinclair/typebox/build/esm/value/transform/decode.mjs
var TransformDecodeCheckError = class extends TypeBoxError {
  constructor(schema, value, error2) {
    super(`Unable to decode value as it does not match the expected schema`);
    this.schema = schema;
    this.value = value;
    this.error = error2;
  }
};
var TransformDecodeError = class extends TypeBoxError {
  constructor(schema, path, value, error2) {
    super(error2 instanceof Error ? error2.message : "Unknown error");
    this.schema = schema;
    this.path = path;
    this.value = value;
    this.error = error2;
  }
};
function Default3(schema, path, value) {
  try {
    return IsTransform(schema) ? schema[TransformKind].Decode(value) : value;
  } catch (error2) {
    throw new TransformDecodeError(schema, path, value, error2);
  }
}
function FromArray14(schema, references, path, value) {
  return IsArray2(value) ? Default3(schema, path, value.map((value2, index) => Visit11(schema.items, references, `${path}/${index}`, value2))) : Default3(schema, path, value);
}
function FromIntersect15(schema, references, path, value) {
  if (!IsObject2(value) || IsValueType(value))
    return Default3(schema, path, value);
  const knownEntries = KeyOfPropertyEntries(schema);
  const knownKeys = knownEntries.map((entry) => entry[0]);
  const knownProperties = { ...value };
  for (const [knownKey, knownSchema] of knownEntries)
    if (knownKey in knownProperties) {
      knownProperties[knownKey] = Visit11(knownSchema, references, `${path}/${knownKey}`, knownProperties[knownKey]);
    }
  if (!IsTransform(schema.unevaluatedProperties)) {
    return Default3(schema, path, knownProperties);
  }
  const unknownKeys = Object.getOwnPropertyNames(knownProperties);
  const unevaluatedProperties = schema.unevaluatedProperties;
  const unknownProperties = { ...knownProperties };
  for (const key of unknownKeys)
    if (!knownKeys.includes(key)) {
      unknownProperties[key] = Default3(unevaluatedProperties, `${path}/${key}`, unknownProperties[key]);
    }
  return Default3(schema, path, unknownProperties);
}
function FromImport7(schema, references, path, value) {
  const additional = globalThis.Object.values(schema.$defs);
  const target = schema.$defs[schema.$ref];
  const result = Visit11(target, [...references, ...additional], path, value);
  return Default3(schema, path, result);
}
function FromNot5(schema, references, path, value) {
  return Default3(schema, path, Visit11(schema.not, references, path, value));
}
function FromObject15(schema, references, path, value) {
  if (!IsObject2(value))
    return Default3(schema, path, value);
  const knownKeys = KeyOfPropertyKeys(schema);
  const knownProperties = { ...value };
  for (const key of knownKeys) {
    if (!HasPropertyKey2(knownProperties, key))
      continue;
    if (IsUndefined2(knownProperties[key]) && (!IsUndefined3(schema.properties[key]) || TypeSystemPolicy.IsExactOptionalProperty(knownProperties, key)))
      continue;
    knownProperties[key] = Visit11(schema.properties[key], references, `${path}/${key}`, knownProperties[key]);
  }
  if (!IsSchema(schema.additionalProperties)) {
    return Default3(schema, path, knownProperties);
  }
  const unknownKeys = Object.getOwnPropertyNames(knownProperties);
  const additionalProperties = schema.additionalProperties;
  const unknownProperties = { ...knownProperties };
  for (const key of unknownKeys)
    if (!knownKeys.includes(key)) {
      unknownProperties[key] = Default3(additionalProperties, `${path}/${key}`, unknownProperties[key]);
    }
  return Default3(schema, path, unknownProperties);
}
function FromRecord10(schema, references, path, value) {
  if (!IsObject2(value))
    return Default3(schema, path, value);
  const pattern = Object.getOwnPropertyNames(schema.patternProperties)[0];
  const knownKeys = new RegExp(pattern);
  const knownProperties = { ...value };
  for (const key of Object.getOwnPropertyNames(value))
    if (knownKeys.test(key)) {
      knownProperties[key] = Visit11(schema.patternProperties[pattern], references, `${path}/${key}`, knownProperties[key]);
    }
  if (!IsSchema(schema.additionalProperties)) {
    return Default3(schema, path, knownProperties);
  }
  const unknownKeys = Object.getOwnPropertyNames(knownProperties);
  const additionalProperties = schema.additionalProperties;
  const unknownProperties = { ...knownProperties };
  for (const key of unknownKeys)
    if (!knownKeys.test(key)) {
      unknownProperties[key] = Default3(additionalProperties, `${path}/${key}`, unknownProperties[key]);
    }
  return Default3(schema, path, unknownProperties);
}
function FromRef11(schema, references, path, value) {
  const target = Deref(schema, references);
  return Default3(schema, path, Visit11(target, references, path, value));
}
function FromThis7(schema, references, path, value) {
  const target = Deref(schema, references);
  return Default3(schema, path, Visit11(target, references, path, value));
}
function FromTuple12(schema, references, path, value) {
  return IsArray2(value) && IsArray2(schema.items) ? Default3(schema, path, schema.items.map((schema2, index) => Visit11(schema2, references, `${path}/${index}`, value[index]))) : Default3(schema, path, value);
}
function FromUnion17(schema, references, path, value) {
  for (const subschema of schema.anyOf) {
    if (!Check(subschema, references, value))
      continue;
    const decoded = Visit11(subschema, references, path, value);
    return Default3(schema, path, decoded);
  }
  return Default3(schema, path, value);
}
function Visit11(schema, references, path, value) {
  const references_ = Pushref(schema, references);
  const schema_ = schema;
  switch (schema[Kind]) {
    case "Array":
      return FromArray14(schema_, references_, path, value);
    case "Import":
      return FromImport7(schema_, references_, path, value);
    case "Intersect":
      return FromIntersect15(schema_, references_, path, value);
    case "Not":
      return FromNot5(schema_, references_, path, value);
    case "Object":
      return FromObject15(schema_, references_, path, value);
    case "Record":
      return FromRecord10(schema_, references_, path, value);
    case "Ref":
      return FromRef11(schema_, references_, path, value);
    case "Symbol":
      return Default3(schema_, path, value);
    case "This":
      return FromThis7(schema_, references_, path, value);
    case "Tuple":
      return FromTuple12(schema_, references_, path, value);
    case "Union":
      return FromUnion17(schema_, references_, path, value);
    default:
      return Default3(schema_, path, value);
  }
}
function TransformDecode(schema, references, value) {
  return Visit11(schema, references, "", value);
}

// node_modules/@sinclair/typebox/build/esm/value/transform/encode.mjs
var TransformEncodeCheckError = class extends TypeBoxError {
  constructor(schema, value, error2) {
    super(`The encoded value does not match the expected schema`);
    this.schema = schema;
    this.value = value;
    this.error = error2;
  }
};
var TransformEncodeError = class extends TypeBoxError {
  constructor(schema, path, value, error2) {
    super(`${error2 instanceof Error ? error2.message : "Unknown error"}`);
    this.schema = schema;
    this.path = path;
    this.value = value;
    this.error = error2;
  }
};
function Default4(schema, path, value) {
  try {
    return IsTransform(schema) ? schema[TransformKind].Encode(value) : value;
  } catch (error2) {
    throw new TransformEncodeError(schema, path, value, error2);
  }
}
function FromArray15(schema, references, path, value) {
  const defaulted = Default4(schema, path, value);
  return IsArray2(defaulted) ? defaulted.map((value2, index) => Visit12(schema.items, references, `${path}/${index}`, value2)) : defaulted;
}
function FromImport8(schema, references, path, value) {
  const additional = globalThis.Object.values(schema.$defs);
  const target = schema.$defs[schema.$ref];
  const result = Default4(schema, path, value);
  return Visit12(target, [...references, ...additional], path, result);
}
function FromIntersect16(schema, references, path, value) {
  const defaulted = Default4(schema, path, value);
  if (!IsObject2(value) || IsValueType(value))
    return defaulted;
  const knownEntries = KeyOfPropertyEntries(schema);
  const knownKeys = knownEntries.map((entry) => entry[0]);
  const knownProperties = { ...defaulted };
  for (const [knownKey, knownSchema] of knownEntries)
    if (knownKey in knownProperties) {
      knownProperties[knownKey] = Visit12(knownSchema, references, `${path}/${knownKey}`, knownProperties[knownKey]);
    }
  if (!IsTransform(schema.unevaluatedProperties)) {
    return knownProperties;
  }
  const unknownKeys = Object.getOwnPropertyNames(knownProperties);
  const unevaluatedProperties = schema.unevaluatedProperties;
  const properties = { ...knownProperties };
  for (const key of unknownKeys)
    if (!knownKeys.includes(key)) {
      properties[key] = Default4(unevaluatedProperties, `${path}/${key}`, properties[key]);
    }
  return properties;
}
function FromNot6(schema, references, path, value) {
  return Default4(schema.not, path, Default4(schema, path, value));
}
function FromObject16(schema, references, path, value) {
  const defaulted = Default4(schema, path, value);
  if (!IsObject2(defaulted))
    return defaulted;
  const knownKeys = KeyOfPropertyKeys(schema);
  const knownProperties = { ...defaulted };
  for (const key of knownKeys) {
    if (!HasPropertyKey2(knownProperties, key))
      continue;
    if (IsUndefined2(knownProperties[key]) && (!IsUndefined3(schema.properties[key]) || TypeSystemPolicy.IsExactOptionalProperty(knownProperties, key)))
      continue;
    knownProperties[key] = Visit12(schema.properties[key], references, `${path}/${key}`, knownProperties[key]);
  }
  if (!IsSchema(schema.additionalProperties)) {
    return knownProperties;
  }
  const unknownKeys = Object.getOwnPropertyNames(knownProperties);
  const additionalProperties = schema.additionalProperties;
  const properties = { ...knownProperties };
  for (const key of unknownKeys)
    if (!knownKeys.includes(key)) {
      properties[key] = Default4(additionalProperties, `${path}/${key}`, properties[key]);
    }
  return properties;
}
function FromRecord11(schema, references, path, value) {
  const defaulted = Default4(schema, path, value);
  if (!IsObject2(value))
    return defaulted;
  const pattern = Object.getOwnPropertyNames(schema.patternProperties)[0];
  const knownKeys = new RegExp(pattern);
  const knownProperties = { ...defaulted };
  for (const key of Object.getOwnPropertyNames(value))
    if (knownKeys.test(key)) {
      knownProperties[key] = Visit12(schema.patternProperties[pattern], references, `${path}/${key}`, knownProperties[key]);
    }
  if (!IsSchema(schema.additionalProperties)) {
    return knownProperties;
  }
  const unknownKeys = Object.getOwnPropertyNames(knownProperties);
  const additionalProperties = schema.additionalProperties;
  const properties = { ...knownProperties };
  for (const key of unknownKeys)
    if (!knownKeys.test(key)) {
      properties[key] = Default4(additionalProperties, `${path}/${key}`, properties[key]);
    }
  return properties;
}
function FromRef12(schema, references, path, value) {
  const target = Deref(schema, references);
  const resolved = Visit12(target, references, path, value);
  return Default4(schema, path, resolved);
}
function FromThis8(schema, references, path, value) {
  const target = Deref(schema, references);
  const resolved = Visit12(target, references, path, value);
  return Default4(schema, path, resolved);
}
function FromTuple13(schema, references, path, value) {
  const value1 = Default4(schema, path, value);
  return IsArray2(schema.items) ? schema.items.map((schema2, index) => Visit12(schema2, references, `${path}/${index}`, value1[index])) : [];
}
function FromUnion18(schema, references, path, value) {
  for (const subschema of schema.anyOf) {
    if (!Check(subschema, references, value))
      continue;
    const value1 = Visit12(subschema, references, path, value);
    return Default4(schema, path, value1);
  }
  for (const subschema of schema.anyOf) {
    const value1 = Visit12(subschema, references, path, value);
    if (!Check(schema, references, value1))
      continue;
    return Default4(schema, path, value1);
  }
  return Default4(schema, path, value);
}
function Visit12(schema, references, path, value) {
  const references_ = Pushref(schema, references);
  const schema_ = schema;
  switch (schema[Kind]) {
    case "Array":
      return FromArray15(schema_, references_, path, value);
    case "Import":
      return FromImport8(schema_, references_, path, value);
    case "Intersect":
      return FromIntersect16(schema_, references_, path, value);
    case "Not":
      return FromNot6(schema_, references_, path, value);
    case "Object":
      return FromObject16(schema_, references_, path, value);
    case "Record":
      return FromRecord11(schema_, references_, path, value);
    case "Ref":
      return FromRef12(schema_, references_, path, value);
    case "This":
      return FromThis8(schema_, references_, path, value);
    case "Tuple":
      return FromTuple13(schema_, references_, path, value);
    case "Union":
      return FromUnion18(schema_, references_, path, value);
    default:
      return Default4(schema_, path, value);
  }
}
function TransformEncode(schema, references, value) {
  return Visit12(schema, references, "", value);
}

// node_modules/@sinclair/typebox/build/esm/value/transform/has.mjs
function FromArray16(schema, references) {
  return IsTransform(schema) || Visit13(schema.items, references);
}
function FromAsyncIterator7(schema, references) {
  return IsTransform(schema) || Visit13(schema.items, references);
}
function FromConstructor8(schema, references) {
  return IsTransform(schema) || Visit13(schema.returns, references) || schema.parameters.some((schema2) => Visit13(schema2, references));
}
function FromFunction7(schema, references) {
  return IsTransform(schema) || Visit13(schema.returns, references) || schema.parameters.some((schema2) => Visit13(schema2, references));
}
function FromIntersect17(schema, references) {
  return IsTransform(schema) || IsTransform(schema.unevaluatedProperties) || schema.allOf.some((schema2) => Visit13(schema2, references));
}
function FromImport9(schema, references) {
  const additional = globalThis.Object.getOwnPropertyNames(schema.$defs).reduce((result, key) => [...result, schema.$defs[key]], []);
  const target = schema.$defs[schema.$ref];
  return IsTransform(schema) || Visit13(target, [...additional, ...references]);
}
function FromIterator7(schema, references) {
  return IsTransform(schema) || Visit13(schema.items, references);
}
function FromNot7(schema, references) {
  return IsTransform(schema) || Visit13(schema.not, references);
}
function FromObject17(schema, references) {
  return IsTransform(schema) || Object.values(schema.properties).some((schema2) => Visit13(schema2, references)) || IsSchema(schema.additionalProperties) && Visit13(schema.additionalProperties, references);
}
function FromPromise7(schema, references) {
  return IsTransform(schema) || Visit13(schema.item, references);
}
function FromRecord12(schema, references) {
  const pattern = Object.getOwnPropertyNames(schema.patternProperties)[0];
  const property = schema.patternProperties[pattern];
  return IsTransform(schema) || Visit13(property, references) || IsSchema(schema.additionalProperties) && IsTransform(schema.additionalProperties);
}
function FromRef13(schema, references) {
  if (IsTransform(schema))
    return true;
  return Visit13(Deref(schema, references), references);
}
function FromThis9(schema, references) {
  if (IsTransform(schema))
    return true;
  return Visit13(Deref(schema, references), references);
}
function FromTuple14(schema, references) {
  return IsTransform(schema) || !IsUndefined2(schema.items) && schema.items.some((schema2) => Visit13(schema2, references));
}
function FromUnion19(schema, references) {
  return IsTransform(schema) || schema.anyOf.some((schema2) => Visit13(schema2, references));
}
function Visit13(schema, references) {
  const references_ = Pushref(schema, references);
  const schema_ = schema;
  if (schema.$id && visited.has(schema.$id))
    return false;
  if (schema.$id)
    visited.add(schema.$id);
  switch (schema[Kind]) {
    case "Array":
      return FromArray16(schema_, references_);
    case "AsyncIterator":
      return FromAsyncIterator7(schema_, references_);
    case "Constructor":
      return FromConstructor8(schema_, references_);
    case "Function":
      return FromFunction7(schema_, references_);
    case "Import":
      return FromImport9(schema_, references_);
    case "Intersect":
      return FromIntersect17(schema_, references_);
    case "Iterator":
      return FromIterator7(schema_, references_);
    case "Not":
      return FromNot7(schema_, references_);
    case "Object":
      return FromObject17(schema_, references_);
    case "Promise":
      return FromPromise7(schema_, references_);
    case "Record":
      return FromRecord12(schema_, references_);
    case "Ref":
      return FromRef13(schema_, references_);
    case "This":
      return FromThis9(schema_, references_);
    case "Tuple":
      return FromTuple14(schema_, references_);
    case "Union":
      return FromUnion19(schema_, references_);
    default:
      return IsTransform(schema);
  }
}
var visited = /* @__PURE__ */ new Set();
function HasTransform(schema, references) {
  visited.clear();
  return Visit13(schema, references);
}

// node_modules/@sinclair/typebox/build/esm/value/decode/decode.mjs
function Decode(...args) {
  const [schema, references, value] = args.length === 3 ? [args[0], args[1], args[2]] : [args[0], [], args[1]];
  if (!Check(schema, references, value))
    throw new TransformDecodeCheckError(schema, value, Errors(schema, references, value).First());
  return HasTransform(schema, references) ? TransformDecode(schema, references, value) : value;
}

// node_modules/@sinclair/typebox/build/esm/value/default/default.mjs
function ValueOrDefault(schema, value) {
  const defaultValue = HasPropertyKey2(schema, "default") ? schema.default : void 0;
  const clone = IsFunction2(defaultValue) ? defaultValue() : Clone2(defaultValue);
  return IsUndefined2(value) ? clone : IsObject2(value) && IsObject2(clone) ? Object.assign(clone, value) : value;
}
function HasDefaultProperty(schema) {
  return IsKind(schema) && "default" in schema;
}
function FromArray17(schema, references, value) {
  if (IsArray2(value)) {
    for (let i = 0; i < value.length; i++) {
      value[i] = Visit14(schema.items, references, value[i]);
    }
    return value;
  }
  const defaulted = ValueOrDefault(schema, value);
  if (!IsArray2(defaulted))
    return defaulted;
  for (let i = 0; i < defaulted.length; i++) {
    defaulted[i] = Visit14(schema.items, references, defaulted[i]);
  }
  return defaulted;
}
function FromDate7(schema, references, value) {
  return IsDate2(value) ? value : ValueOrDefault(schema, value);
}
function FromImport10(schema, references, value) {
  const definitions = globalThis.Object.values(schema.$defs);
  const target = schema.$defs[schema.$ref];
  return Visit14(target, [...references, ...definitions], value);
}
function FromIntersect18(schema, references, value) {
  const defaulted = ValueOrDefault(schema, value);
  return schema.allOf.reduce((acc, schema2) => {
    const next = Visit14(schema2, references, defaulted);
    return IsObject2(next) ? { ...acc, ...next } : next;
  }, {});
}
function FromObject18(schema, references, value) {
  const defaulted = ValueOrDefault(schema, value);
  if (!IsObject2(defaulted))
    return defaulted;
  const knownPropertyKeys = Object.getOwnPropertyNames(schema.properties);
  for (const key of knownPropertyKeys) {
    const propertyValue = Visit14(schema.properties[key], references, defaulted[key]);
    if (IsUndefined2(propertyValue))
      continue;
    defaulted[key] = Visit14(schema.properties[key], references, defaulted[key]);
  }
  if (!HasDefaultProperty(schema.additionalProperties))
    return defaulted;
  for (const key of Object.getOwnPropertyNames(defaulted)) {
    if (knownPropertyKeys.includes(key))
      continue;
    defaulted[key] = Visit14(schema.additionalProperties, references, defaulted[key]);
  }
  return defaulted;
}
function FromRecord13(schema, references, value) {
  const defaulted = ValueOrDefault(schema, value);
  if (!IsObject2(defaulted))
    return defaulted;
  const additionalPropertiesSchema = schema.additionalProperties;
  const [propertyKeyPattern, propertySchema] = Object.entries(schema.patternProperties)[0];
  const knownPropertyKey = new RegExp(propertyKeyPattern);
  for (const key of Object.getOwnPropertyNames(defaulted)) {
    if (!(knownPropertyKey.test(key) && HasDefaultProperty(propertySchema)))
      continue;
    defaulted[key] = Visit14(propertySchema, references, defaulted[key]);
  }
  if (!HasDefaultProperty(additionalPropertiesSchema))
    return defaulted;
  for (const key of Object.getOwnPropertyNames(defaulted)) {
    if (knownPropertyKey.test(key))
      continue;
    defaulted[key] = Visit14(additionalPropertiesSchema, references, defaulted[key]);
  }
  return defaulted;
}
function FromRef14(schema, references, value) {
  return Visit14(Deref(schema, references), references, ValueOrDefault(schema, value));
}
function FromThis10(schema, references, value) {
  return Visit14(Deref(schema, references), references, value);
}
function FromTuple15(schema, references, value) {
  const defaulted = ValueOrDefault(schema, value);
  if (!IsArray2(defaulted) || IsUndefined2(schema.items))
    return defaulted;
  const [items, max] = [schema.items, Math.max(schema.items.length, defaulted.length)];
  for (let i = 0; i < max; i++) {
    if (i < items.length)
      defaulted[i] = Visit14(items[i], references, defaulted[i]);
  }
  return defaulted;
}
function FromUnion20(schema, references, value) {
  const defaulted = ValueOrDefault(schema, value);
  for (const inner of schema.anyOf) {
    const result = Visit14(inner, references, Clone2(defaulted));
    if (Check(inner, references, result)) {
      return result;
    }
  }
  return defaulted;
}
function Visit14(schema, references, value) {
  const references_ = Pushref(schema, references);
  const schema_ = schema;
  switch (schema_[Kind]) {
    case "Array":
      return FromArray17(schema_, references_, value);
    case "Date":
      return FromDate7(schema_, references_, value);
    case "Import":
      return FromImport10(schema_, references_, value);
    case "Intersect":
      return FromIntersect18(schema_, references_, value);
    case "Object":
      return FromObject18(schema_, references_, value);
    case "Record":
      return FromRecord13(schema_, references_, value);
    case "Ref":
      return FromRef14(schema_, references_, value);
    case "This":
      return FromThis10(schema_, references_, value);
    case "Tuple":
      return FromTuple15(schema_, references_, value);
    case "Union":
      return FromUnion20(schema_, references_, value);
    default:
      return ValueOrDefault(schema_, value);
  }
}
function Default5(...args) {
  return args.length === 3 ? Visit14(args[0], args[1], args[2]) : Visit14(args[0], [], args[1]);
}

// node_modules/@sinclair/typebox/build/esm/value/pointer/pointer.mjs
var pointer_exports = {};
__export(pointer_exports, {
  Delete: () => Delete3,
  Format: () => Format,
  Get: () => Get3,
  Has: () => Has3,
  Set: () => Set4,
  ValuePointerRootDeleteError: () => ValuePointerRootDeleteError,
  ValuePointerRootSetError: () => ValuePointerRootSetError
});
var ValuePointerRootSetError = class extends TypeBoxError {
  constructor(value, path, update) {
    super("Cannot set root value");
    this.value = value;
    this.path = path;
    this.update = update;
  }
};
var ValuePointerRootDeleteError = class extends TypeBoxError {
  constructor(value, path) {
    super("Cannot delete root value");
    this.value = value;
    this.path = path;
  }
};
function Escape2(component2) {
  return component2.indexOf("~") === -1 ? component2 : component2.replace(/~1/g, "/").replace(/~0/g, "~");
}
function* Format(pointer) {
  if (pointer === "")
    return;
  let [start, end] = [0, 0];
  for (let i = 0; i < pointer.length; i++) {
    const char = pointer.charAt(i);
    if (char === "/") {
      if (i === 0) {
        start = i + 1;
      } else {
        end = i;
        yield Escape2(pointer.slice(start, end));
        start = i + 1;
      }
    } else {
      end = i;
    }
  }
  yield Escape2(pointer.slice(start));
}
function Set4(value, pointer, update) {
  if (pointer === "")
    throw new ValuePointerRootSetError(value, pointer, update);
  let [owner, next, key] = [null, value, ""];
  for (const component2 of Format(pointer)) {
    if (next[component2] === void 0)
      next[component2] = {};
    owner = next;
    next = next[component2];
    key = component2;
  }
  owner[key] = update;
}
function Delete3(value, pointer) {
  if (pointer === "")
    throw new ValuePointerRootDeleteError(value, pointer);
  let [owner, next, key] = [null, value, ""];
  for (const component2 of Format(pointer)) {
    if (next[component2] === void 0 || next[component2] === null)
      return;
    owner = next;
    next = next[component2];
    key = component2;
  }
  if (Array.isArray(owner)) {
    const index = parseInt(key);
    owner.splice(index, 1);
  } else {
    delete owner[key];
  }
}
function Has3(value, pointer) {
  if (pointer === "")
    return true;
  let [owner, next, key] = [null, value, ""];
  for (const component2 of Format(pointer)) {
    if (next[component2] === void 0)
      return false;
    owner = next;
    next = next[component2];
    key = component2;
  }
  return Object.getOwnPropertyNames(owner).includes(key);
}
function Get3(value, pointer) {
  if (pointer === "")
    return value;
  let current = value;
  for (const component2 of Format(pointer)) {
    if (current[component2] === void 0)
      return void 0;
    current = current[component2];
  }
  return current;
}

// node_modules/@sinclair/typebox/build/esm/value/equal/equal.mjs
function ObjectType3(left, right) {
  if (!IsObject2(right))
    return false;
  const leftKeys = [...Object.keys(left), ...Object.getOwnPropertySymbols(left)];
  const rightKeys = [...Object.keys(right), ...Object.getOwnPropertySymbols(right)];
  if (leftKeys.length !== rightKeys.length)
    return false;
  return leftKeys.every((key) => Equal(left[key], right[key]));
}
function DateType3(left, right) {
  return IsDate2(right) && left.getTime() === right.getTime();
}
function ArrayType3(left, right) {
  if (!IsArray2(right) || left.length !== right.length)
    return false;
  return left.every((value, index) => Equal(value, right[index]));
}
function TypedArrayType(left, right) {
  if (!IsTypedArray(right) || left.length !== right.length || Object.getPrototypeOf(left).constructor.name !== Object.getPrototypeOf(right).constructor.name)
    return false;
  return left.every((value, index) => Equal(value, right[index]));
}
function ValueType(left, right) {
  return left === right;
}
function Equal(left, right) {
  if (IsDate2(left))
    return DateType3(left, right);
  if (IsTypedArray(left))
    return TypedArrayType(left, right);
  if (IsArray2(left))
    return ArrayType3(left, right);
  if (IsObject2(left))
    return ObjectType3(left, right);
  if (IsValueType(left))
    return ValueType(left, right);
  throw new Error("ValueEquals: Unable to compare value");
}

// node_modules/@sinclair/typebox/build/esm/value/delta/delta.mjs
var Insert = Object2({
  type: Literal("insert"),
  path: String2(),
  value: Unknown()
});
var Update = Object2({
  type: Literal("update"),
  path: String2(),
  value: Unknown()
});
var Delete4 = Object2({
  type: Literal("delete"),
  path: String2()
});
var Edit = Union([Insert, Update, Delete4]);
var ValueDiffError = class extends TypeBoxError {
  constructor(value, message) {
    super(message);
    this.value = value;
  }
};
function CreateUpdate(path, value) {
  return { type: "update", path, value };
}
function CreateInsert(path, value) {
  return { type: "insert", path, value };
}
function CreateDelete(path) {
  return { type: "delete", path };
}
function AssertDiffable(value) {
  if (globalThis.Object.getOwnPropertySymbols(value).length > 0)
    throw new ValueDiffError(value, "Cannot diff objects with symbols");
}
function* ObjectType4(path, current, next) {
  AssertDiffable(current);
  AssertDiffable(next);
  if (!IsStandardObject(next))
    return yield CreateUpdate(path, next);
  const currentKeys = globalThis.Object.getOwnPropertyNames(current);
  const nextKeys = globalThis.Object.getOwnPropertyNames(next);
  for (const key of nextKeys) {
    if (HasPropertyKey2(current, key))
      continue;
    yield CreateInsert(`${path}/${key}`, next[key]);
  }
  for (const key of currentKeys) {
    if (!HasPropertyKey2(next, key))
      continue;
    if (Equal(current, next))
      continue;
    yield* Visit15(`${path}/${key}`, current[key], next[key]);
  }
  for (const key of currentKeys) {
    if (HasPropertyKey2(next, key))
      continue;
    yield CreateDelete(`${path}/${key}`);
  }
}
function* ArrayType4(path, current, next) {
  if (!IsArray2(next))
    return yield CreateUpdate(path, next);
  for (let i = 0; i < Math.min(current.length, next.length); i++) {
    yield* Visit15(`${path}/${i}`, current[i], next[i]);
  }
  for (let i = 0; i < next.length; i++) {
    if (i < current.length)
      continue;
    yield CreateInsert(`${path}/${i}`, next[i]);
  }
  for (let i = current.length - 1; i >= 0; i--) {
    if (i < next.length)
      continue;
    yield CreateDelete(`${path}/${i}`);
  }
}
function* TypedArrayType2(path, current, next) {
  if (!IsTypedArray(next) || current.length !== next.length || globalThis.Object.getPrototypeOf(current).constructor.name !== globalThis.Object.getPrototypeOf(next).constructor.name)
    return yield CreateUpdate(path, next);
  for (let i = 0; i < Math.min(current.length, next.length); i++) {
    yield* Visit15(`${path}/${i}`, current[i], next[i]);
  }
}
function* ValueType2(path, current, next) {
  if (current === next)
    return;
  yield CreateUpdate(path, next);
}
function* Visit15(path, current, next) {
  if (IsStandardObject(current))
    return yield* ObjectType4(path, current, next);
  if (IsArray2(current))
    return yield* ArrayType4(path, current, next);
  if (IsTypedArray(current))
    return yield* TypedArrayType2(path, current, next);
  if (IsValueType(current))
    return yield* ValueType2(path, current, next);
  throw new ValueDiffError(current, "Unable to diff value");
}
function Diff(current, next) {
  return [...Visit15("", current, next)];
}
function IsRootUpdate(edits) {
  return edits.length > 0 && edits[0].path === "" && edits[0].type === "update";
}
function IsIdentity(edits) {
  return edits.length === 0;
}
function Patch(current, edits) {
  if (IsRootUpdate(edits)) {
    return Clone2(edits[0].value);
  }
  if (IsIdentity(edits)) {
    return Clone2(current);
  }
  const clone = Clone2(current);
  for (const edit of edits) {
    switch (edit.type) {
      case "insert": {
        pointer_exports.Set(clone, edit.path, edit.value);
        break;
      }
      case "update": {
        pointer_exports.Set(clone, edit.path, edit.value);
        break;
      }
      case "delete": {
        pointer_exports.Delete(clone, edit.path);
        break;
      }
    }
  }
  return clone;
}

// node_modules/@sinclair/typebox/build/esm/value/encode/encode.mjs
function Encode(...args) {
  const [schema, references, value] = args.length === 3 ? [args[0], args[1], args[2]] : [args[0], [], args[1]];
  const encoded = HasTransform(schema, references) ? TransformEncode(schema, references, value) : value;
  if (!Check(schema, references, encoded))
    throw new TransformEncodeCheckError(schema, encoded, Errors(schema, references, encoded).First());
  return encoded;
}

// node_modules/@sinclair/typebox/build/esm/value/mutate/mutate.mjs
function IsStandardObject2(value) {
  return IsObject2(value) && !IsArray2(value);
}
var ValueMutateError = class extends TypeBoxError {
  constructor(message) {
    super(message);
  }
};
function ObjectType5(root2, path, current, next) {
  if (!IsStandardObject2(current)) {
    pointer_exports.Set(root2, path, Clone2(next));
  } else {
    const currentKeys = Object.getOwnPropertyNames(current);
    const nextKeys = Object.getOwnPropertyNames(next);
    for (const currentKey of currentKeys) {
      if (!nextKeys.includes(currentKey)) {
        delete current[currentKey];
      }
    }
    for (const nextKey of nextKeys) {
      if (!currentKeys.includes(nextKey)) {
        current[nextKey] = null;
      }
    }
    for (const nextKey of nextKeys) {
      Visit16(root2, `${path}/${nextKey}`, current[nextKey], next[nextKey]);
    }
  }
}
function ArrayType5(root2, path, current, next) {
  if (!IsArray2(current)) {
    pointer_exports.Set(root2, path, Clone2(next));
  } else {
    for (let index = 0; index < next.length; index++) {
      Visit16(root2, `${path}/${index}`, current[index], next[index]);
    }
    current.splice(next.length);
  }
}
function TypedArrayType3(root2, path, current, next) {
  if (IsTypedArray(current) && current.length === next.length) {
    for (let i = 0; i < current.length; i++) {
      current[i] = next[i];
    }
  } else {
    pointer_exports.Set(root2, path, Clone2(next));
  }
}
function ValueType3(root2, path, current, next) {
  if (current === next)
    return;
  pointer_exports.Set(root2, path, next);
}
function Visit16(root2, path, current, next) {
  if (IsArray2(next))
    return ArrayType5(root2, path, current, next);
  if (IsTypedArray(next))
    return TypedArrayType3(root2, path, current, next);
  if (IsStandardObject2(next))
    return ObjectType5(root2, path, current, next);
  if (IsValueType(next))
    return ValueType3(root2, path, current, next);
}
function IsNonMutableValue(value) {
  return IsTypedArray(value) || IsValueType(value);
}
function IsMismatchedValue(current, next) {
  return IsStandardObject2(current) && IsArray2(next) || IsArray2(current) && IsStandardObject2(next);
}
function Mutate(current, next) {
  if (IsNonMutableValue(current) || IsNonMutableValue(next))
    throw new ValueMutateError("Only object and array types can be mutated at the root level");
  if (IsMismatchedValue(current, next))
    throw new ValueMutateError("Cannot assign due type mismatch of assignable values");
  Visit16(current, "", current, next);
}

// node_modules/@sinclair/typebox/build/esm/value/parse/parse.mjs
var ParseError = class extends TypeBoxError {
  constructor(message) {
    super(message);
  }
};
var ParseRegistry;
(function(ParseRegistry2) {
  const registry = /* @__PURE__ */ new Map([
    ["Assert", (type, references, value) => {
      Assert(type, references, value);
      return value;
    }],
    ["Cast", (type, references, value) => Cast(type, references, value)],
    ["Clean", (type, references, value) => Clean(type, references, value)],
    ["Clone", (_type, _references, value) => Clone2(value)],
    ["Convert", (type, references, value) => Convert(type, references, value)],
    ["Decode", (type, references, value) => HasTransform(type, references) ? TransformDecode(type, references, value) : value],
    ["Default", (type, references, value) => Default5(type, references, value)],
    ["Encode", (type, references, value) => HasTransform(type, references) ? TransformEncode(type, references, value) : value]
  ]);
  function Delete5(key) {
    registry.delete(key);
  }
  ParseRegistry2.Delete = Delete5;
  function Set5(key, callback) {
    registry.set(key, callback);
  }
  ParseRegistry2.Set = Set5;
  function Get4(key) {
    return registry.get(key);
  }
  ParseRegistry2.Get = Get4;
})(ParseRegistry || (ParseRegistry = {}));
var ParseDefault = [
  "Clone",
  "Clean",
  "Default",
  "Convert",
  "Assert",
  "Decode"
];
function ParseValue(operations, type, references, value) {
  return operations.reduce((value2, operationKey) => {
    const operation = ParseRegistry.Get(operationKey);
    if (IsUndefined2(operation))
      throw new ParseError(`Unable to find Parse operation '${operationKey}'`);
    return operation(type, references, value2);
  }, value);
}
function Parse(...args) {
  const [operations, schema, references, value] = args.length === 4 ? [args[0], args[1], args[2], args[3]] : args.length === 3 ? IsArray2(args[0]) ? [args[0], args[1], [], args[2]] : [ParseDefault, args[0], args[1], args[2]] : args.length === 2 ? [ParseDefault, args[0], [], args[1]] : (() => {
    throw new ParseError("Invalid Arguments");
  })();
  return ParseValue(operations, schema, references, value);
}

// node_modules/@sinclair/typebox/build/esm/value/value/value.mjs
var value_exports2 = {};
__export(value_exports2, {
  Assert: () => Assert,
  Cast: () => Cast,
  Check: () => Check,
  Clean: () => Clean,
  Clone: () => Clone2,
  Convert: () => Convert,
  Create: () => Create2,
  Decode: () => Decode,
  Default: () => Default5,
  Diff: () => Diff,
  Edit: () => Edit,
  Encode: () => Encode,
  Equal: () => Equal,
  Errors: () => Errors,
  Hash: () => Hash,
  Mutate: () => Mutate,
  Parse: () => Parse,
  Patch: () => Patch,
  ValueErrorIterator: () => ValueErrorIterator
});

// core/src/schema.ts
var SCHEMA_VERSION = "2.0";
var Id = Type.String({ minLength: 1, pattern: "^[A-Za-z0-9][A-Za-z0-9._:/-]*$", description: "Stable kebab/slug id. Never translated." });
var LocalizedText = Type.Union(
  [
    Type.String(),
    Type.Record(Type.String({ pattern: "^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$" }), Type.String(), {
      description: 'Map of BCP-47 locale -> text, e.g. { "zh-CN": "\u8BA2\u5355\u670D\u52A1", "en": "Order Service" }'
    })
  ],
  { description: "Plain string (in meta.defaultLocale) or per-locale map." }
);
var Open = (t2) => t2;
var KNOWN_NODE_KINDS = [
  "client",
  "cli",
  "gateway",
  "service",
  "worker",
  "function",
  "library",
  "module",
  "database",
  "cache",
  "queue",
  "storage",
  "search",
  "external-api",
  "ai-model",
  "config",
  "group",
  "saas",
  "archive"
];
var KNOWN_PROTOCOLS = [
  "http",
  "grpc",
  "graphql",
  "ws",
  "sse",
  "amqp",
  "kafka",
  "sql",
  "redis",
  "ipc",
  "import",
  "fs",
  "llm",
  "event"
];
var Lifecycle = Type.Union(
  [Type.Literal("active"), Type.Literal("planned"), Type.Literal("deprecated")],
  { description: "Does it exist? Orthogonal to health." }
);
var HealthLevel = Type.Union([
  Type.Literal("good"),
  Type.Literal("warn"),
  Type.Literal("critical"),
  Type.Literal("unknown")
]);
var Origin = Type.Union([Type.Literal("measured"), Type.Literal("estimated")], {
  description: "measured = produced by a tool (archray scan, cloc...). estimated = AI judgement."
});
var Level3 = Type.Union([Type.Literal("low"), Type.Literal("medium"), Type.Literal("high")]);
var Effort = Type.Union([Type.Literal("S"), Type.Literal("M"), Type.Literal("L"), Type.Literal("XL")]);
var Metric = Type.Object({
  value: Type.Number(),
  unit: Type.Optional(Type.String()),
  origin: Origin
});
var Finding = Open(Type.Object({
  type: Type.String({ description: "bottleneck | complexity | coupling | security | dead-code | ... (open)" }),
  severity: Type.Union([Type.Literal("info"), Type.Literal("warn"), Type.Literal("critical")]),
  text: LocalizedText,
  evidence: Type.Optional(Type.Array(Type.String(), { description: "Repo-relative paths (optionally path:line)." }))
}));
var Health = Open(Type.Object({
  level: HealthLevel,
  findings: Type.Optional(Type.Array(Finding))
}));
var AlternativeOption = Open(Type.Object({
  id: Id,
  name: LocalizedText,
  type: Type.Union(
    [Type.Literal("drop-in"), Type.Literal("managed"), Type.Literal("re-architect"), Type.Literal("remove")],
    { description: "drop-in: same contract swap; managed: SaaS/cloud service; re-architect: change shape; remove: delete it." }
  ),
  summary: LocalizedText,
  pros: Type.Optional(Type.Array(LocalizedText)),
  cons: Type.Optional(Type.Array(LocalizedText)),
  effort: Type.Optional(Effort),
  risk: Type.Optional(Level3),
  techStack: Type.Optional(Type.Array(Type.String())),
  scenario: Type.Optional(Id),
  references: Type.Optional(Type.Array(Type.String({ description: "URL" })))
}));
var Alternatives = Open(Type.Object({
  replaceability: Level3,
  rationale: Type.Optional(LocalizedText),
  lockIn: Type.Optional(Type.Array(LocalizedText, { description: "What couples this node to its current implementation." })),
  options: Type.Optional(Type.Array(AlternativeOption))
}));
var Layer = Open(Type.Object({
  id: Id,
  name: LocalizedText,
  order: Type.Integer({ minimum: 0, description: "0 = user-facing / top" }),
  description: Type.Optional(LocalizedText),
  color: Type.Optional(Type.String({ pattern: "^#[0-9A-Fa-f]{6}$" }))
}));
var Node = Open(Type.Object({
  id: Id,
  name: LocalizedText,
  kind: Type.String({ minLength: 1, description: `Open. Known: ${KNOWN_NODE_KINDS.join(", ")}` }),
  parent: Type.Optional(Id),
  layer: Type.Optional(Id),
  summary: Type.Optional(LocalizedText),
  description: Type.Optional(LocalizedText),
  lifecycle: Type.Optional(Lifecycle),
  health: Type.Optional(Health),
  techStack: Type.Optional(Type.Array(Type.String())),
  sourcePaths: Type.Optional(Type.Array(Type.String())),
  tags: Type.Optional(Type.Array(Type.String())),
  metrics: Type.Optional(Type.Record(Type.String(), Metric)),
  contracts: Type.Optional(Type.Object({
    exposes: Type.Optional(Type.Array(Type.String())),
    consumes: Type.Optional(Type.Array(Type.String()))
  })),
  alternatives: Type.Optional(Alternatives),
  extensions: Type.Optional(Type.Record(Type.String(), Type.Unknown()))
}));
var Edge = Open(Type.Object({
  id: Id,
  source: Id,
  target: Id,
  label: Type.Optional(LocalizedText),
  protocol: Type.Optional(Type.String({ description: `Open. Known: ${KNOWN_PROTOCOLS.join(", ")}` })),
  mode: Type.Optional(Type.Union([Type.Literal("sync"), Type.Literal("async")])),
  lifecycle: Type.Optional(Lifecycle),
  weight: Type.Optional(Level3),
  extensions: Type.Optional(Type.Record(Type.String(), Type.Unknown()))
}));
var FlowStep = Open(Type.Object({
  from: Id,
  to: Id,
  edge: Type.Optional(Id),
  action: LocalizedText,
  payload: Type.Optional(Type.String()),
  latencyMs: Type.Optional(Type.Number())
}));
var Flow = Open(Type.Object({
  id: Id,
  name: LocalizedText,
  description: Type.Optional(LocalizedText),
  category: Type.Optional(Type.String({ description: "core | async | ops | ... (open)" })),
  steps: Type.Array(FlowStep, { minItems: 1 })
}));
var ScenarioPatch = Type.Union([
  Type.Object({ op: Type.Literal("addNode"), node: Node }),
  Type.Object({ op: Type.Literal("removeNode"), id: Id }),
  Type.Object({ op: Type.Literal("updateNode"), id: Id, set: Type.Record(Type.String(), Type.Unknown()) }),
  Type.Object({ op: Type.Literal("replaceNode"), id: Id, with: Node, description: Type.Optional(Type.String()) }),
  Type.Object({ op: Type.Literal("addEdge"), edge: Edge }),
  Type.Object({ op: Type.Literal("removeEdge"), id: Id })
]);
var Scenario = Open(Type.Object({
  id: Id,
  name: LocalizedText,
  description: Type.Optional(LocalizedText),
  kind: Type.Optional(Type.Union([Type.Literal("replacement"), Type.Literal("evolution"), Type.Literal("removal")])),
  patch: Type.Array(ScenarioPatch)
}));
var Meta = Open(Type.Object({
  name: LocalizedText,
  description: Type.Optional(LocalizedText),
  locales: Type.Array(Type.String(), { minItems: 1, description: "Locales present in this graph. First = default if defaultLocale omitted." }),
  defaultLocale: Type.Optional(Type.String()),
  generatedAt: Type.String({ format: "date-time" }),
  generator: Type.Optional(Type.String({ description: 'e.g. "claude-code/archray-skill@2"' })),
  repo: Type.Optional(Type.Object({
    url: Type.Optional(Type.String()),
    commit: Type.Optional(Type.String()),
    root: Type.Optional(Type.String())
  })),
  stats: Type.Optional(Type.Record(Type.String(), Metric))
}));
var Graph = Open(Type.Object({
  $schema: Type.Optional(Type.String()),
  schemaVersion: Type.Literal(SCHEMA_VERSION),
  meta: Meta,
  layers: Type.Optional(Type.Array(Layer)),
  nodes: Type.Array(Node, { minItems: 1 }),
  edges: Type.Array(Edge),
  flows: Type.Optional(Type.Array(Flow)),
  scenarios: Type.Optional(Type.Array(Scenario)),
  extensions: Type.Optional(Type.Record(Type.String(), Type.Unknown()))
}, {
  $id: "https://archray.dev/schema/v2/graph.json",
  title: "ArchRay Graph v2",
  description: "Semantic architecture graph produced by an AI agent (and archray scan) and rendered by the ArchRay engine. Contains NO coordinates."
}));
var ViewState = Open(Type.Object({
  $schema: Type.Optional(Type.String()),
  viewVersion: Type.Literal("1"),
  locale: Type.Optional(Type.String()),
  theme: Type.Optional(Type.Union([Type.Literal("midnight"), Type.Literal("paper"), Type.Literal("blueprint"), Type.Literal("glass")])),
  projection: Type.Optional(Type.Union([
    Type.Literal("3d"),
    Type.Literal("2d"),
    Type.Literal("flat"),
    Type.Literal("iso"),
    Type.Literal("stack")
  ])),
  lens: Type.Optional(Type.Union([Type.Literal("topology"), Type.Literal("health"), Type.Literal("replaceability"), Type.Literal("flow")])),
  focus: Type.Optional(Id),
  select: Type.Optional(Id),
  collapsed: Type.Optional(Type.Array(Id)),
  layers: Type.Optional(Type.Array(Type.String({ minLength: 1 }), { description: "Canonical architecture layers to focus; empty means all." })),
  motion: Type.Optional(Type.Union([Type.Literal("full"), Type.Literal("calm"), Type.Literal("off")], { description: "Ambient motion level; defaults to calm when the system asks for reduced motion." })),
  hidden: Type.Optional(Type.Array(Id)),
  pinned: Type.Optional(Type.Record(Id, Type.Object({ x: Type.Number(), y: Type.Number() }), { description: "Manual position overrides in layout space." })),
  scenario: Type.Optional(Id),
  camera: Type.Optional(Type.Object({
    x: Type.Number(),
    y: Type.Number(),
    zoom: Type.Number({ minimum: 0.1, maximum: 20 }),
    rotate: Type.Optional(Type.Number({ minimum: -30, maximum: 30 }))
  }))
}, { $id: "https://archray.dev/schema/v2/view.json", title: "ArchRay View State" }));

// core/src/validate.ts
if (!format_exports.Has("date-time")) format_exports.Set("date-time", (v) => !Number.isNaN(Date.parse(v)));
function validateGraph(input, scenarios = true) {
  const issues = [];
  if (input && typeof input === "object" && input.version === "1.0") {
    issues.push({ level: "error", path: "/version", message: "This is a v1 graph. Run `archray migrate <file>` to upgrade to v2." });
    return finalize(issues);
  }
  for (const e of value_exports2.Errors(Graph, input)) {
    issues.push({ level: "error", path: e.path || "/", message: e.message });
    if (issues.length > 50) break;
  }
  if (issues.length > 0) return finalize(issues);
  semantic(input, issues);
  if (scenarios && !issues.some((i) => i.level === "error")) {
    const g = input;
    const ids = /* @__PURE__ */ new Set();
    (g.scenarios ?? []).forEach((s, i) => {
      if (ids.has(s.id)) issues.push({ level: "error", path: `/scenarios/${i}/id`, message: "duplicate scenario id" });
      ids.add(s.id);
      try {
        applyScenario(g, s);
      } catch (e) {
        issues.push({ level: "error", path: `/scenarios/${i}/patch`, message: String(e) });
      }
    });
  }
  return finalize(issues);
}
function validateView(input) {
  const issues = [];
  for (const e of value_exports2.Errors(ViewState, input)) issues.push({ level: "error", path: e.path || "/", message: e.message });
  return finalize(issues);
}
function finalize(issues) {
  const errors = issues.filter((i) => i.level === "error");
  return { ok: errors.length === 0, errors, warnings: issues.filter((i) => i.level === "warning") };
}
function semantic(g, issues) {
  const err = (path, message) => issues.push({ level: "error", path, message });
  const warn = (path, message) => issues.push({ level: "warning", path, message });
  const locales = new Set(g.meta.locales);
  const hasNonZh = g.meta.locales.some((l) => !l.startsWith("zh"));
  const hasCjkLocale = g.meta.locales.some((l) => /^(zh|ja|ko)/i.test(l));
  const declaredLangs = new Set(g.meta.locales.map((l) => l.split("-")[0]));
  const suspiciousDoubleQ = [];
  const emittedCorruptPaths = /* @__PURE__ */ new Set();
  if (g.meta.defaultLocale && !locales.has(g.meta.defaultLocale)) {
    err("/meta/defaultLocale", `defaultLocale "${g.meta.defaultLocale}" not in meta.locales`);
  }
  checkText(g.meta.name, "/meta/name", "primary");
  checkText(g.meta.description, "/meta/description", "detail");
  const layerIds = /* @__PURE__ */ new Set();
  (g.layers ?? []).forEach((l, i) => {
    if (layerIds.has(l.id)) err(`/layers/${i}/id`, `duplicate layer id "${l.id}"`);
    layerIds.add(l.id);
    checkText(l.name, `/layers/${i}/name`, "primary");
    checkText(l.description, `/layers/${i}/description`, "detail");
  });
  const nodeIds = /* @__PURE__ */ new Map();
  g.nodes.forEach((n, i) => {
    if (nodeIds.has(n.id)) err(`/nodes/${i}/id`, `duplicate node id "${n.id}"`);
    nodeIds.set(n.id, i);
  });
  g.nodes.forEach((n, i) => {
    if (n.layer && !layerIds.has(n.layer)) err(`/nodes/${i}/layer`, `unknown layer "${n.layer}"`);
    if (n.parent) {
      if (!nodeIds.has(n.parent)) err(`/nodes/${i}/parent`, `unknown parent "${n.parent}"`);
      else if (n.parent === n.id) err(`/nodes/${i}/parent`, "node cannot be its own parent");
    }
    if (!n.parent && !n.layer && layerIds.size > 0) warn(`/nodes/${i}/layer`, `top-level node "${n.id}" has no layer`);
    checkText(n.name, `/nodes/${i}/name`, "primary");
    checkText(n.summary, `/nodes/${i}/summary`, "summary");
    checkText(n.description, `/nodes/${i}/description`, "detail");
    n.health?.findings?.forEach((f, j) => checkText(f.text, `/nodes/${i}/health/findings/${j}/text`, "detail"));
  });
  for (const n of g.nodes) {
    const seen = /* @__PURE__ */ new Set();
    let cur = n.id;
    while (cur) {
      if (seen.has(cur)) {
        err(`/nodes/${nodeIds.get(n.id)}/parent`, `parent cycle involving "${n.id}"`);
        break;
      }
      seen.add(cur);
      cur = g.nodes[nodeIds.get(cur) ?? -1]?.parent;
    }
  }
  const edgeIds = /* @__PURE__ */ new Set();
  g.edges.forEach((e, i) => {
    if (edgeIds.has(e.id)) err(`/edges/${i}/id`, `duplicate edge id "${e.id}"`);
    edgeIds.add(e.id);
    if (!nodeIds.has(e.source)) err(`/edges/${i}/source`, `unknown node "${e.source}"`);
    if (!nodeIds.has(e.target)) err(`/edges/${i}/target`, `unknown node "${e.target}"`);
    checkText(e.label, `/edges/${i}/label`, "summary");
  });
  const scenarioIds = new Set((g.scenarios ?? []).map((s) => s.id));
  g.nodes.forEach((n, i) => {
    checkText(n.alternatives?.rationale, `/nodes/${i}/alternatives/rationale`, "detail");
    n.alternatives?.lockIn?.forEach((x, j) => checkText(x, `/nodes/${i}/alternatives/lockIn/${j}`, "detail"));
    n.alternatives?.options?.forEach((o, j) => {
      checkText(o.name, `/nodes/${i}/alternatives/options/${j}/name`, "detail");
      checkText(o.summary, `/nodes/${i}/alternatives/options/${j}/summary`, "detail");
      o.pros?.forEach((x, k) => checkText(x, `/nodes/${i}/alternatives/options/${j}/pros/${k}`, "detail"));
      o.cons?.forEach((x, k) => checkText(x, `/nodes/${i}/alternatives/options/${j}/cons/${k}`, "detail"));
      if (o.scenario && !scenarioIds.has(o.scenario)) err(`/nodes/${i}/alternatives/options/${j}/scenario`, `unknown scenario "${o.scenario}"`);
      (o.references ?? []).forEach((r, k) => {
        if (!/^https?:\/\//i.test(r)) warn(`/nodes/${i}/alternatives/options/${j}/references/${k}`, "reference must be an http(s) URL");
      });
    });
  });
  (g.flows ?? []).forEach((f, i) => {
    checkText(f.name, `/flows/${i}/name`, "summary");
    checkText(f.description, `/flows/${i}/description`, "detail");
    f.steps.forEach((s, j) => {
      checkText(s.action, `/flows/${i}/steps/${j}/action`, "summary");
      if (!nodeIds.has(s.from)) err(`/flows/${i}/steps/${j}/from`, `unknown node "${s.from}"`);
      if (!nodeIds.has(s.to)) err(`/flows/${i}/steps/${j}/to`, `unknown node "${s.to}"`);
      const linked = g.edges.find((e) => e.id === s.edge);
      if (linked && (linked.source !== s.from || linked.target !== s.to)) err(`/flows/${i}/steps/${j}/edge`, "edge direction must match flow step");
      if (s.edge && !edgeIds.has(s.edge)) err(`/flows/${i}/steps/${j}/edge`, `unknown edge "${s.edge}"`);
    });
  });
  (g.scenarios ?? []).forEach((s, i) => {
    checkText(s.name, `/scenarios/${i}/name`, "summary");
    checkText(s.description, `/scenarios/${i}/description`, "detail");
  });
  if (suspiciousDoubleQ.length > 0) {
    const uniqueSuspicious = suspiciousDoubleQ.filter((item, idx, arr) => arr.findIndex((x) => x.path === item.path) === idx);
    if (uniqueSuspicious.length >= 2 || uniqueSuspicious.length >= 1 && hasCjkLocale) {
      let emitted = 0;
      for (const item of uniqueSuspicious) {
        if (emittedCorruptPaths.has(item.path)) continue;
        emittedCorruptPaths.add(item.path);
        err(
          item.path,
          `corrupted text (looks like '?' placeholders from non-UTF-8 encoding, e.g. "${item.sample}"); rewrite .archray/graph.json as UTF-8 without BOM (avoid Windows PowerShell Set-Content/Out-File default encodings)`
        );
        emitted += 1;
        if (emitted >= 5) break;
      }
    }
  }
  function inspectTextValue(s, path, role) {
    if (emittedCorruptPaths.has(path)) return;
    if (s.includes("\uFFFD")) {
      emittedCorruptPaths.add(path);
      err(path, 'corrupted UTF-8 text (contains replacement character "\\uFFFD"); rewrite .archray/graph.json as UTF-8 without BOM');
      return;
    }
    const isAllQPrimary = role === "primary" && (s.match(/\?/g)?.length ?? 0) >= 2 && /^[?\s.,·•/\\\-_:;()[\]{}]+$/.test(s);
    const hasLongQRun = role === "primary" || role === "summary" ? /\?{3,}/.test(s) : /\?{4,}/.test(s);
    if (isAllQPrimary || hasLongQRun) {
      emittedCorruptPaths.add(path);
      err(
        path,
        `corrupted text (looks like '?' placeholders from non-UTF-8 encoding, e.g. "${s.slice(0, 48)}"); rewrite .archray/graph.json as UTF-8 without BOM (avoid Windows PowerShell Set-Content/Out-File default encodings)`
      );
      return;
    }
    if ((role === "primary" || role === "summary") && /(?:^|[\s/(\[，、])\?{2}$|^\?{2}(?:$|[\s/)\]，、])|[A-Za-z0-9]\?{2}|\?{2}[A-Za-z0-9]/.test(s)) {
      suspiciousDoubleQ.push({ path, sample: s.slice(0, 48) });
    }
  }
  function checkText(t2, path, role = "detail") {
    if (t2 === void 0 || t2 === null) return;
    if (typeof t2 === "string") {
      inspectTextValue(t2, path, role);
      if (g.meta.locales.length > 1 && hasNonZh && /[\u2E80-\u9FFF\uF900-\uFAFF]/.test(t2)) {
        warn(path, "plain CJK text in multi-locale graph; provide translations for all meta.locales");
      }
      return;
    }
    if (typeof t2 === "object") {
      const obj = t2;
      const keys = Object.keys(obj);
      for (const k of keys) {
        const val = obj[k];
        if (typeof val === "string") inspectTextValue(val, path, role);
      }
      const langs = new Set(keys.map((k) => k.split("-")[0]));
      for (const k of keys) if (!locales.has(k)) warn(path, `locale "${k}" not declared in meta.locales`);
      if (g.meta.locales.length > 1) {
        for (const loc of g.meta.locales) {
          if (!keys.includes(loc) && !langs.has(loc.split("-")[0])) {
            warn(path, `missing translation for "${loc}"`);
          }
        }
        void declaredLangs;
      }
    }
  }
}

// core/src/migrate.ts
function migrateV1(v1, locale = "en") {
  if (v1?.version !== "1.0" || !Array.isArray(v1.nodes)) throw Error("Expected v1 version 1.0 and nodes array");
  const original = structuredClone(v1);
  v1 = structuredClone(v1);
  const nodeRefs = /* @__PURE__ */ new Map(), edgeRefs = /* @__PURE__ */ new Map();
  const scopes = /* @__PURE__ */ new Map();
  const register = (map3, key, id) => map3.set(key, [...map3.get(key) ?? [], id]);
  const collect = (g, path, parent) => {
    const scope = { nodes: /* @__PURE__ */ new Map(), edges: /* @__PURE__ */ new Map(), parent };
    scopes.set(g, scope);
    for (const n of g.nodes ?? []) {
      const old = n.id;
      if (scope.nodes.has(old)) throw Error(`Duplicate node ${old} in ${path}`);
      const id = path ? `${path}/${encodeURIComponent(old).replace(/%/g, "-")}` : old;
      scope.nodes.set(old, id);
      register(nodeRefs, old, id);
      n.id = id;
      if (n.children) collect(n.children, id, g);
    }
    for (const e of g.edges ?? []) {
      const old = e.id;
      if (scope.edges.has(old)) throw Error(`Duplicate edge ${old} in ${path}`);
      const id = path ? `${path}/${encodeURIComponent(old).replace(/%/g, "-")}` : old;
      scope.edges.set(old, id);
      register(edgeRefs, old, id);
      e.id = id;
    }
  };
  collect(v1, "");
  const lookup = (g, key, edge = false) => {
    for (let cur = g; cur; cur = scopes.get(cur)?.parent) {
      const hit = (edge ? scopes.get(cur)?.edges : scopes.get(cur)?.nodes)?.get(key);
      if (hit) return hit;
    }
    const hits = (edge ? edgeRefs : nodeRefs).get(key) ?? [];
    if (hits.length !== 1) throw Error(`Ambiguous or missing ${edge ? "edge" : "node"} reference: ${key}`);
    return hits[0];
  };
  const rewrite = (g) => {
    for (const e of g.edges ?? []) {
      e.source = lookup(g, e.source);
      e.target = lookup(g, e.target);
    }
    for (const f of g.flows ?? []) for (const st of f.steps ?? []) {
      st.from = lookup(g, st.from);
      st.to = lookup(g, st.to);
      if (st.edgeId) st.edgeId = lookup(g, st.edgeId, true);
    }
    for (const n of g.nodes ?? []) if (n.children) rewrite(n.children);
  };
  rewrite(v1);
  const nodes = [];
  const edges = [];
  const unmapped = [];
  const statusMap = (s) => {
    switch (s) {
      case "planned":
        return { lifecycle: "planned", level: "unknown" };
      case "deprecated":
        return { lifecycle: "deprecated", level: "warn" };
      case "bottleneck":
        return { lifecycle: "active", level: "warn", finding: "bottleneck" };
      case "high-complexity":
        return { lifecycle: "active", level: "critical", finding: "complexity" };
      default:
        return { lifecycle: "active", level: "good" };
    }
  };
  const convertNode = (n, parent) => {
    const st = statusMap(n.status);
    const metrics = {};
    for (const k of ["complexity", "coupling", "loc"]) {
      if (typeof n.metrics?.[k] === "number") metrics[k] = { value: n.metrics[k], origin: "estimated" };
    }
    const extraMetrics = Object.keys(n.metrics ?? {}).filter((k) => !(k in metrics));
    if (extraMetrics.length) unmapped.push(`node ${n.id}: metrics ${extraMetrics.join(", ")} kept only in extensions.migration.original`);
    const node = {
      id: n.id,
      name: n.label,
      kind: n.kind,
      ...parent ? { parent } : {},
      layer: n.layerId,
      ...n.subtitle ? { summary: n.subtitle } : {},
      description: n.description,
      lifecycle: st.lifecycle,
      health: {
        level: st.level,
        ...st.finding || n.refactorNotes ? { findings: [{ type: st.finding ?? "note", severity: st.level === "critical" ? "critical" : st.level === "warn" ? "warn" : "info", text: n.refactorNotes ?? st.finding }] } : {}
      },
      techStack: n.techStack ?? [],
      sourcePaths: n.sourcePaths ?? [],
      ...Object.keys(metrics).length ? { metrics } : {},
      ...n.contracts ? { contracts: n.contracts } : {}
    };
    nodes.push(node);
    for (const c of n.children?.nodes ?? []) convertNode(c, n.id);
    for (const e of n.children?.edges ?? []) edges.push(convertEdge(e));
  };
  const convertEdge = (e) => {
    if (e.status === "bottleneck") unmapped.push(`edge ${e.id}: status "bottleneck" has no v2 lifecycle field; kept only in extensions.migration.original`);
    return {
      id: e.id,
      source: e.source,
      target: e.target,
      ...e.label ? { label: e.label } : {},
      ...e.protocol ? { protocol: e.protocol === "llm-stream" ? "llm" : e.protocol } : {},
      lifecycle: e.status === "planned" ? "planned" : "active",
      ...e.bandwidth ? { weight: e.bandwidth } : {}
    };
  };
  for (const n of v1.nodes ?? []) convertNode(n);
  for (const e of v1.edges ?? []) edges.push(convertEdge(e));
  const seen = /* @__PURE__ */ new Map();
  for (const n of nodes) seen.set(n.id, (seen.get(n.id) ?? 0) + 1);
  const stats = {};
  for (const [k, v] of Object.entries(v1.meta?.stats ?? {})) if (typeof v === "number") stats[k] = { value: v, origin: "estimated" };
  const warnings = [
    "Original fields preserved here; health and metrics converted as estimates, not verified measurements.",
    ...unmapped.slice(0, 12),
    ...unmapped.length > 12 ? [`...and ${unmapped.length - 12} more unmapped fields; see extensions.migration.original`] : []
  ];
  return {
    extensions: { migration: { sourceVersion: "1.0", original, warnings } },
    schemaVersion: SCHEMA_VERSION,
    meta: {
      name: v1.meta?.name ?? "Untitled",
      description: v1.meta?.description ?? "",
      locales: [locale],
      generatedAt: v1.meta?.generatedAt ?? (/* @__PURE__ */ new Date()).toISOString(),
      generator: "archray migrate v1->v2",
      ...v1.meta?.repoRoot ? { repo: { root: v1.meta.repoRoot } } : {},
      ...Object.keys(stats).length ? { stats } : {}
    },
    layers: (v1.layers ?? []).map((l) => ({ id: l.id, name: l.label, order: l.order, ...l.color ? { color: l.color } : {}, ...l.description ? { description: l.description } : {} })),
    nodes,
    edges,
    flows: (v1.flows ?? []).map((f) => ({
      id: f.id,
      name: f.name,
      description: f.description,
      ...f.category ? { category: f.category } : {},
      steps: f.steps.map((s) => ({ from: s.from, to: s.to, ...s.edgeId ? { edge: s.edgeId } : {}, action: s.action, payload: s.payload, ...s.latencyMs !== void 0 ? { latencyMs: s.latencyMs } : {} }))
    }))
  };
}

// core/src/advisory.ts
if (!format_exports.Has("date-time")) format_exports.Set("date-time", (v) => !Number.isNaN(Date.parse(v)));
var Eco = Type.Union(
  [
    Type.Literal("npm"),
    Type.Literal("PyPI"),
    Type.Literal("Docker"),
    Type.Literal("Go"),
    Type.Literal("Maven"),
    Type.Literal("RubyGems"),
    Type.Literal("NuGet"),
    Type.Literal("Packagist"),
    Type.Literal("crates.io"),
    Type.Literal("other")
  ],
  { description: "Upstream package/image ecosystem." }
);
var AdvisoryComponent = Type.Object({
  ecosystem: Eco,
  name: Type.String({ minLength: 1, maxLength: 200 }),
  tech_id: Type.String({ minLength: 1, pattern: "^[a-z0-9][a-z0-9-]*$" }),
  category: Type.Union(
    ["frontend", "backend", "ai", "data", "infra", "security", "tooling", "runtime", "unknown"].map((v) => Type.Literal(v))
  )
}, { additionalProperties: false });
var AdvisorySignals = Type.Object({
  cve_ids: Type.Array(Type.String({ pattern: "^CVE-[0-9]{4}-[0-9]{4,}$" }), { uniqueItems: true }),
  ghsa_ids: Type.Array(Type.String({ pattern: "^GHSA-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}$" }), { uniqueItems: true }),
  in_cisa_kev: Type.Boolean(),
  epss_score: Type.Union([Type.Number({ minimum: 0, maximum: 1 }), Type.Null()]),
  public_exposure_sensitive: Type.Boolean()
}, { additionalProperties: false });
var AdvisoryVersionGuidance = Type.Object({
  branch: Type.String({ minLength: 1, maxLength: 80 }),
  affected_range: Type.String({ minLength: 1, maxLength: 200 }),
  minimal_safe_version: Type.String({ minLength: 1, maxLength: 100 }),
  upgrade_type: Type.Union(["patch", "minor", "major", "image-tag", "manual"].map((v) => Type.Literal(v))),
  breaking_change_risk: Type.Union(["low", "medium", "high"].map((v) => Type.Literal(v))),
  branch_eol: Type.Boolean(),
  eol_note: Type.Optional(Type.String({ maxLength: 400 }))
}, { additionalProperties: false });
var AdvisoryPlaybook = Type.Object({
  breaking_changes: Type.Array(Type.String({ minLength: 5, maxLength: 400 }), { minItems: 1 }),
  related_packages_to_check: Type.Array(Type.String({ minLength: 1, maxLength: 120 })),
  temporary_mitigation: Type.String({ minLength: 10, maxLength: 800 }),
  verification_steps: Type.Array(Type.String({ minLength: 5, maxLength: 400 }), { minItems: 2 })
}, { additionalProperties: false });
var AdvisorySource = Type.Object({
  url: Type.String({ pattern: "^https://" }),
  kind: Type.Union(["advisory", "vendor", "cve", "ghsa", "release", "kev", "epss", "docs"].map((v) => Type.Literal(v))),
  note: Type.Optional(Type.String({ maxLength: 300 }))
}, { additionalProperties: false });
var AdvisoryCard = Type.Object({
  advisory_id: Type.String({ pattern: "^ARC-[0-9]{4}-[0-9]{4,}$" }),
  component: AdvisoryComponent,
  tech_id_new: Type.Optional(Type.Boolean()),
  urgent_pinned: Type.Optional(Type.Boolean()),
  urgency: Type.Union(["P0_URGENT", "P1_IMPORTANT", "P2_LOW"].map((v) => Type.Literal(v))),
  urgency_rationale: Type.String({ minLength: 20, maxLength: 1200 }),
  signals: AdvisorySignals,
  version_guidance: Type.Array(AdvisoryVersionGuidance, { minItems: 1 }),
  upgrade_playbook: AdvisoryPlaybook,
  agent_prompt_template: Type.String({
    minLength: 120,
    maxLength: 3e3,
    pattern: "\\{\\{minimal_safe_version\\}\\}"
  }),
  public_summary: Type.Object({
    "zh-CN": Type.String({ minLength: 30, maxLength: 1e3 }),
    en: Type.String({ minLength: 30, maxLength: 1e3 })
  }, { additionalProperties: false }),
  sources: Type.Array(AdvisorySource, { minItems: 1 }),
  verified_at: Type.String({ format: "date-time" }),
  review_status: Type.Union(["draft", "verified"].map((v) => Type.Literal(v)))
}, {
  $id: "https://archray.dev/schemas/advisory-card.schema.json",
  additionalProperties: false
});
var ScannedComponent = Type.Object({
  ecosystem: Eco,
  name: Type.String({ minLength: 1 }),
  version: Type.String(),
  scope: Type.Union(["production", "development", "build", "unknown"].map((v) => Type.Literal(v))),
  direct: Type.Boolean(),
  via: Type.Optional(Type.Array(Type.String())),
  sourceFile: Type.String({ minLength: 1 }),
  moduleIds: Type.Array(Type.String()),
  layerCategories: Type.Array(Type.String()),
  attribution: Type.Union(["direct", "transitive", "middleware", "unattributed"].map((v) => Type.Literal(v))),
  workspace: Type.Optional(Type.String()),
  private: Type.Optional(Type.Boolean()),
  registry: Type.Optional(Type.String())
}, { additionalProperties: false });
var MiddlewareFinding = Type.Object({
  ecosystem: Type.Literal("Docker"),
  name: Type.String({ minLength: 1 }),
  image: Type.String({ minLength: 1 }),
  version: Type.Optional(Type.String()),
  tech_id: Type.Optional(Type.String()),
  layer: Type.Optional(Type.String()),
  kind: Type.Optional(Type.String()),
  service: Type.Optional(Type.String()),
  pinned: Type.Boolean(),
  unpinned_tag: Type.Boolean(),
  sourceFile: Type.String({ minLength: 1 })
}, { additionalProperties: false });
var ImpactSchema = Type.Object({
  direct: Type.Array(Type.String()),
  upstream: Type.Array(Type.String()),
  mustKeep: Type.Array(Type.String()),
  flows: Type.Array(Type.String())
}, { additionalProperties: false });
var SecurityFinding = Type.Object({
  vuln_id: Type.String({ minLength: 1 }),
  aliases: Type.Array(Type.String()),
  component: Type.Object({
    ecosystem: Eco,
    name: Type.String({ minLength: 1 }),
    version: Type.String()
  }, { additionalProperties: false }),
  urgency: Type.Union(["P0_URGENT", "P1_IMPORTANT", "P2_LOW"].map((v) => Type.Literal(v))),
  candidate: Type.Optional(Type.Boolean()),
  confidence: Type.Union(["confirmed", "likely", "needs_review"].map((v) => Type.Literal(v))),
  module_id: Type.Optional(Type.String()),
  layer: Type.Optional(Type.String()),
  impact: Type.Optional(ImpactSchema),
  advisory: Type.Optional(AdvisoryCard),
  minimal_safe_version: Type.Optional(Type.String()),
  summary: Type.Optional(Type.String()),
  severity: Type.Optional(Type.String()),
  scope: Type.Optional(Type.String()),
  evidence: Type.Array(Type.String()),
  source: Type.Union(["osv", "hub", "local", "middleware", "unknown"].map((v) => Type.Literal(v))),
  checked_at: Type.String({ format: "date-time" })
}, { additionalProperties: false });
function validateAdvisoryCard(input) {
  const errors = [];
  for (const err of value_exports2.Errors(AdvisoryCard, input)) {
    errors.push({ path: err.path || "/", message: err.message });
    if (errors.length > 50) break;
  }
  if (errors.length) return { ok: false, errors };
  const card = input;
  if (card.review_status === "verified" && Number.isNaN(Date.parse(card.verified_at))) {
    errors.push({ path: "/verified_at", message: "verified_at must be an ISO 8601 date-time" });
  }
  if (!card.public_summary["zh-CN"].trim() || !card.public_summary.en.trim()) {
    errors.push({ path: "/public_summary", message: "public_summary requires non-empty zh-CN and en text" });
  }
  const badSource = card.sources.find((s) => !/^https:\/\//i.test(s.url));
  if (badSource) errors.push({ path: "/sources", message: `source must be https: ${badSource.url}` });
  for (const [i, g] of card.version_guidance.entries()) {
    if (/[\s^~><=*]|(^|\.)x($|\.)/i.test(g.minimal_safe_version)) {
      errors.push({ path: `/version_guidance/${i}/minimal_safe_version`, message: "minimal_safe_version must be an exact version" });
    }
  }
  const placeholder = /\b(TODO|TBD|FIXME|lorem ipsum)\b/i.exec(JSON.stringify(input));
  if (placeholder) errors.push({ path: "/", message: `placeholder text is not allowed: ${placeholder[0]}` });
  return { ok: errors.length === 0, errors };
}
var PUBLIC_SCOPES = /* @__PURE__ */ new Set([
  "@nestjs",
  "@modelcontextprotocol",
  "@langchain",
  "@prisma",
  "@next",
  "@types",
  "@babel",
  "@vitejs",
  "@tailwindcss",
  "@radix-ui",
  "@tanstack",
  "@sentry",
  "@aws-sdk",
  "@google-cloud",
  "@azure",
  "@stripe",
  "@auth",
  "@vercel",
  "@swc",
  "@esbuild",
  "@rollup",
  "@sinclair",
  "@vitest",
  "@testing-library",
  "@emotion",
  "@mui",
  "@apollo",
  "@graphql",
  "@trpc",
  "@hookform",
  "@floating-ui",
  "@internationalized",
  "@react-aria",
  "@react-stately",
  "@react-types",
  "@formatjs",
  "@octokit",
  "@docusaurus",
  "@mdx-js",
  "@playwright",
  "@puppeteer",
  "@cypress",
  "@nx",
  "@angular",
  "@ionic",
  "@capacitor",
  "@expo",
  "@react-native",
  "@sveltejs",
  "@astrojs",
  "@nuxt",
  "@vue",
  "@iconify",
  "@headlessui",
  "@heroicons",
  "@tabler",
  "@tiptap",
  "@codemirror",
  "@lezer",
  "@uiw",
  "@monaco-editor",
  "@xterm",
  "@zip.js",
  "@js-joda",
  "@noble",
  "@scure",
  "@solana",
  "@ethersproject",
  "@wagmi",
  "@rainbow-me",
  "@metamask",
  "@walletconnect",
  "@cosmjs",
  "@polkadot",
  "@substrate",
  "@libp2p",
  "@multiformats",
  "@stablelib",
  "@chainsafe",
  "@ethereumjs",
  "@openzeppelin",
  "@uniswap",
  "@aave",
  "@compound",
  "@makerdao",
  "@curvefi",
  "@yearn",
  "@sushiswap",
  "@balancer",
  "@gnosis",
  "@safe-global",
  "@ensdomains",
  "@aragon",
  "@superfluid",
  "@0x",
  "@paraswap",
  "@kyber",
  "@bancor",
  "@loopring",
  "@dydx",
  "@synthetix",
  "@uniswap"
]);
var PRIVATE_MARKERS = [
  /(^|[\s/*])file:/i,
  /(^|[\s/*])link:/i,
  /(^|[\s/*])workspace:/i,
  /(^|[\s/*])portal:/i,
  /git\+/i,
  /github:/i,
  /gitlab:/i,
  /bitbucket:/i,
  /ssh:\/\//i,
  /git@/i,
  /https?:\/\/(github|gitlab|bitbucket)\.com/i,
  /(^|\/)(registry\.(internal|local|corp)|localhost:\d+|[^/]+\.(internal|local)\/)/i
];
function privateComponent(c) {
  if (c.private) return true;
  const scope = c.name.startsWith("@") ? c.name.slice(0, c.name.indexOf("/")) : "";
  if (scope && !PUBLIC_SCOPES.has(scope)) return true;
  const hay = [c.name, c.sourceFile, c.workspace ?? "", ...c.via ?? []].join(" ");
  if (PRIVATE_MARKERS.some((re) => re.test(hay))) return true;
  if (c.registry && !/^https:\/\/(registry\.npmjs\.org|pypi\.org|files\.pythonhosted\.org|registry\.yarnpkg\.com)/i.test(c.registry)) return true;
  return false;
}
function moduleInfo(graph, component2) {
  const idx = indexGraph(graph);
  const moduleIds = component2.moduleIds.filter((id) => idx.byId.has(id));
  const cats = new Set(component2.layerCategories);
  for (const id of moduleIds) {
    const cat = graphLayerCategory(graph, layerOf(idx, id));
    if (cat) cats.add(cat);
  }
  const categories = [...cats];
  const core = /* @__PURE__ */ new Set(["client", "edge", "gateway", "service"]);
  const exposed = categories.some((c) => core.has(c)) || component2.attribution === "middleware" && categories.some((c) => c === "data" || c === "gateway");
  const subtree = new Set(moduleIds);
  const inCoreFlow = (graph.flows ?? []).some(
    (f) => f.steps.some((s) => subtree.has(s.from) || subtree.has(s.to)) && (!f.category || f.category === "core")
  );
  return { categories, moduleIds, exposed, inCoreFlow };
}
function sanitizeForHub(components, graph, mode) {
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const c of components) {
    if (!c.name || !c.version || privateComponent(c)) continue;
    const key = `${c.ecosystem}:${c.name}@${c.version}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const info = moduleInfo(graph, c);
    if (mode === "strict") {
      out.push({ ecosystem: c.ecosystem, name: c.name, version: c.version });
    } else {
      out.push({
        ecosystem: c.ecosystem,
        name: c.name,
        version: c.version,
        scope: c.scope,
        layer_category: info.categories[0] ?? c.layerCategories[0] ?? "unknown",
        exposed: info.exposed,
        in_core_flow: info.inCoreFlow
      });
    }
  }
  return out;
}
var CORE_LAYERS = /* @__PURE__ */ new Set(["client", "edge", "gateway", "service"]);
var P1_LAYERS = /* @__PURE__ */ new Set(["client", "gateway", "service", "data", "async"]);
var MIDDLEWARE_LAYERS = /* @__PURE__ */ new Set(["client", "gateway", "service", "data", "async", "platform"]);
function normaliseSeverity(v) {
  const s = String(v ?? "medium").toLowerCase();
  if (s === "moderate") return "medium";
  if (s === "critical" || s === "high" || s === "medium" || s === "low" || s === "info") return s;
  return "medium";
}
function triageFinding(input) {
  const confidence = input.confidence ?? "confirmed";
  const severity = normaliseSeverity(input.severity);
  const scope = input.scope ?? (input.dev ? "development" : input.prod === false ? "unknown" : "production");
  const layer = canonicalLayer(input.layerCategory ?? input.layer) ?? input.layerCategory ?? input.layer ?? "unknown";
  const coreLayer = CORE_LAYERS.has(layer);
  const inCoreFlow = Boolean(input.inCoreFlow || (input.flows ?? []).length > 0);
  const kev = Boolean(input.inCisaKev ?? input.in_cisa_kev ?? input.kev);
  const classes = [].concat(input.exploitClass ?? input.exploit_classes ?? []);
  const exploit = new Set(classes.map((c) => String(c).toLowerCase()));
  const authBypass = exploit.has("auth_bypass") || exploit.has("authbypass") || exploit.has("auth-bypass");
  const rce = exploit.has("rce");
  const eol = Boolean(input.eol ?? input.branchEol);
  const unpinned = Boolean(input.unpinnedTag);
  const production = scope === "production";
  const devOnly = scope === "development" || scope === "build";
  const unattributed = input.attribution === "unattributed" || input.unattributed || layer === "unknown";
  const reasons = [];
  if (devOnly || layer === "platform") {
    reasons.push(devOnly ? "\u4EC5\u5F00\u53D1/\u6784\u5EFA\u4F9D\u8D56\uFF0C\u751F\u4EA7\u8FD0\u884C\u8DEF\u5F84\u4E0D\u53EF\u8FBE" : "\u4EC5\u5E73\u53F0\u5DE5\u5177\u94FE\uFF0C\u672A\u8FDB\u5165\u751F\u4EA7\u6570\u636E\u8DEF\u5F84");
    return result("P2_LOW", false, confidence, reasons);
  }
  if (layer === "external") {
    reasons.push("\u5916\u90E8 SaaS/\u7B2C\u4E09\u65B9\u8282\u70B9\uFF0C\u9ED8\u8BA4\u4E0D\u8FDB\u5165\u672C\u5730\u5904\u7F6E\u961F\u5217");
    return result("P2_LOW", false, confidence, reasons);
  }
  if (unattributed && severity !== "critical" && severity !== "high") {
    reasons.push("\u672A\u5F52\u5C5E\u5230\u53EF\u6267\u884C\u6A21\u5757\u7684\u4F4E/\u4E2D\u5371\u4F9D\u8D56");
    return result("P2_LOW", false, confidence, reasons);
  }
  const p0 = production && confidence !== "needs_review" && (kev || (authBypass || rce) && (severity === "critical" || severity === "high") && (coreLayer || inCoreFlow));
  if (p0) {
    if (kev) reasons.push("\u547D\u4E2D CISA KEV\uFF08\u5728\u91CE\u5229\u7528\uFF09");
    if (authBypass) reasons.push("\u9274\u6743\u7ED5\u8FC7\u7C7B\u6F0F\u6D1E");
    if (rce) reasons.push("\u8FDC\u7A0B\u4EE3\u7801\u6267\u884C\u7C7B\u6F0F\u6D1E");
    if (coreLayer) reasons.push(`\u4F4D\u4E8E\u751F\u4EA7 ${layer} \u5C42`);
    if (inCoreFlow) reasons.push("\u89E6\u53CA\u6838\u5FC3\u4E1A\u52A1\u6D41");
    reasons.push("P0 \u4E3A\u9759\u6001\u53EF\u8FBE\u6027\u5019\u9009\uFF0C\u5B9E\u65BD\u524D\u4ECD\u9700\u4EBA\u5DE5\u786E\u8BA4\u51FD\u6570\u7EA7\u8C03\u7528");
    return result("P0_URGENT", true, confidence, reasons);
  }
  if (production && (severity === "critical" || severity === "high" || severity === "medium" && P1_LAYERS.has(layer) || eol && MIDDLEWARE_LAYERS.has(layer) || unpinned && MIDDLEWARE_LAYERS.has(layer))) {
    if (severity === "critical" || severity === "high") reasons.push(`\u751F\u4EA7\u8DEF\u5F84\u5B58\u5728 ${severity} \u98CE\u9669`);
    if (severity === "medium" && P1_LAYERS.has(layer)) reasons.push(`\u751F\u4EA7 ${layer} \u5C42\u7684\u4E2D\u5371\u9879\u9700\u6392\u671F`);
    if (eol) reasons.push("\u751F\u4EA7\u4E2D\u95F4\u4EF6\u5206\u652F\u5DF2 EOL");
    if (unpinned) reasons.push("\u751F\u4EA7\u955C\u50CF\u672A\u9501\u5B9A\u8865\u4E01\u7248\u672C");
    if (confidence === "needs_review") reasons.push("\u5F52\u5C5E\u6216\u8C03\u7528\u5173\u7CFB\u9700\u4EBA\u5DE5\u590D\u6838\uFF0C\u56E0\u6B64\u4E0D\u5347\u7EA7\u4E3A P0");
    return result("P1_IMPORTANT", false, confidence, reasons);
  }
  if (severity === "critical" || severity === "high") {
    reasons.push("\u9AD8\u5371\u4F46\u751F\u4EA7\u53EF\u8FBE\u6027/\u5F52\u5C5E\u4E0D\u8DB3\uFF0C\u5148\u964D\u7EA7\u89C2\u5BDF");
  } else {
    reasons.push("\u4F4E/\u4E2D\u5371\u4E14\u4E0D\u5728\u751F\u4EA7\u5173\u952E\u5C42");
  }
  return result("P2_LOW", false, confidence, reasons);
  function result(urgency, candidate, conf, why) {
    const rationale = why.length ? why.join("\uFF1B") : "\u672A\u547D\u4E2D P0/P1 \u6761\u4EF6";
    return { urgency, candidate, confidence: conf, reasons: why, rationale };
  }
}
function safeText(text, locale, fallback) {
  return text ? t(text, locale, fallback) : fallback;
}
function versionFor(finding, card) {
  if (finding.minimal_safe_version) return finding.minimal_safe_version;
  if (!card) return void 0;
  const installed = finding.component.version;
  const guidance = card.version_guidance.find((g) => {
    if (g.branch_eol) return false;
    return g.affected_range.includes(installed) || installed.startsWith(g.branch.replace(/\.x$/, "."));
  }) ?? card.version_guidance.find((g) => !g.branch_eol) ?? card.version_guidance[0];
  return guidance?.minimal_safe_version;
}
function renderUpgradePrompt(finding, graphIndex, locale) {
  const zh = locale.toLowerCase().startsWith("zh");
  const card = finding.advisory;
  const def = graphIndex?.graph.meta.defaultLocale ?? "en";
  const nameOf = (id) => {
    const n = graphIndex?.byId.get(id);
    return n ? t(n.name, locale, def) || id : id;
  };
  const impact = finding.impact ?? (graphIndex && finding.module_id ? impactOf(graphIndex, finding.module_id) : { direct: [], upstream: [], mustKeep: [], flows: [] });
  const version = versionFor(finding, card) ?? (zh ? "\uFF08\u672A\u77E5\uFF0C\u9700\u67E5\u60C5\u62A5\u5361\uFF09" : "(unknown; check advisory card)");
  const component2 = `${finding.component.ecosystem}:${finding.component.name}@${finding.component.version}`;
  const flowNames = impact.flows.map((id) => {
    const f = graphIndex?.graph.flows?.find((x) => x.id === id);
    return f ? safeText(f.name, locale, id) : id;
  });
  const lines = [];
  const push = (...xs) => lines.push(...xs);
  push(
    zh ? `# ArchRay \u5B89\u5168\u5347\u7EA7\u4EFB\u52A1\uFF1A${component2}` : `# ArchRay security upgrade task: ${component2}`,
    "",
    zh ? "## 30 \u79D2\u51B3\u7B56\u5361" : "## 30-second decision card",
    `- ${zh ? "\u60C5\u62A5\u5361" : "Advisory"}: ${finding.vuln_id}${card ? ` (${card.advisory_id})` : ""}`,
    `- ${zh ? "\u4F18\u5148\u7EA7" : "Priority"}: ${finding.urgency}${finding.candidate ? zh ? "\uFF08P0 \u9759\u6001\u5019\u9009\uFF0C\u9700\u4EBA\u5DE5\u786E\u8BA4\uFF09" : " (P0 static candidate; human confirmation required)" : ""}`,
    `- ${zh ? "\u7F6E\u4FE1\u5EA6" : "Confidence"}: ${finding.confidence}`,
    `- ${zh ? "\u5B89\u5168\u7248\u672C" : "Safe version"}: ${version}`,
    `- ${zh ? "\u5206\u5C42" : "Layer"}: ${finding.layer ?? "unknown"}${finding.module_id ? ` \xB7 ${finding.module_id}` : ""}`,
    `- ${zh ? "\u4F9D\u636E" : "Evidence"}: ${finding.evidence.join("; ") || "-"}`,
    `- ${zh ? "\u6765\u6E90" : "Source"}: ${finding.source} \xB7 ${finding.checked_at}`
  );
  if (card) {
    push(
      `- ${zh ? "\u4FE1\u53F7" : "Signals"}: CVE ${card.signals.cve_ids.join(", ") || "-"} \xB7 GHSA ${card.signals.ghsa_ids.join(", ") || "-"} \xB7 KEV ${card.signals.in_cisa_kev} \xB7 EPSS ${card.signals.epss_score ?? "-"}`,
      `- ${zh ? "\u66B4\u9732\u9762" : "Exposure"}: ${card.signals.public_exposure_sensitive ? zh ? "\u516C\u7F51\u654F\u611F" : "public-facing" : zh ? "\u975E\u516C\u7F51\u654F\u611F" : "not public-facing"}`
    );
  }
  push("", zh ? "## \u67B6\u6784\u5F71\u54CD\uFF08\u7531 ArchRay \u4F9D\u8D56\u56FE\u5B9E\u6D4B\uFF09" : "## Blast radius (measured by the ArchRay graph)");
  push(
    `- ${zh ? "\u76F4\u63A5\u76F8\u8FDE" : "Direct"}: ${impact.direct.map(nameOf).join(", ") || "-"}`,
    `- ${zh ? "\u4E0A\u6E38\u8C03\u7528\u65B9\uFF08\u5951\u7EA6\u53D8\u5316\u4F1A\u7834\u574F\uFF09" : "Upstream callers (break if the contract changes)"}: ${impact.upstream.map(nameOf).join(", ") || "-"}`,
    `- ${zh ? "\u5FC5\u987B\u4FDD\u6301\u7684\u5951\u7EA6" : "Contracts to preserve"}: ${impact.mustKeep.join("; ") || "-"}`,
    `- ${zh ? "\u6D89\u53CA\u4E1A\u52A1\u6D41" : "Affected flows"}: ${flowNames.join(", ") || "-"}`
  );
  push("", zh ? "## \u5347\u7EA7\u8DEF\u5F84" : "## Upgrade path");
  if (card) {
    for (const g of card.version_guidance) {
      push(`- ${g.branch}: ${g.affected_range} \u2192 ${g.minimal_safe_version}${g.branch_eol ? zh ? `\uFF08EOL\uFF1A${g.eol_note ?? "\u9700\u8DE8\u5206\u652F"}\uFF09` : ` (EOL: ${g.eol_note ?? "cross-branch"})` : ""}`);
    }
    push("", zh ? "## \u907F\u5751\u70B9\uFF08\u60C5\u62A5\u5361 breaking_changes\uFF09" : "## Pitfalls (advisory breaking_changes)");
    push(...card.upgrade_playbook.breaking_changes.map((x) => `- ${x}`));
    push("", zh ? "## \u4E34\u65F6\u7F13\u89E3" : "## Temporary mitigation");
    push(card.upgrade_playbook.temporary_mitigation);
    push("", zh ? "## \u5347\u7EA7\u540E\u9A8C\u8BC1\u6B65\u9AA4" : "## Post-upgrade verification");
    push(...card.upgrade_playbook.verification_steps.map((x) => `- ${x}`));
    push("", zh ? "## \u4E0A\u6E38 Agent \u6A21\u677F\uFF08\u5DF2\u6E32\u67D3\uFF09" : "## Upstream agent template (rendered)");
    push(card.agent_prompt_template.replaceAll("{{installed_version}}", finding.component.version).replaceAll("{{minimal_safe_version}}", version).replaceAll("{{advisory_id}}", card.advisory_id));
  } else {
    push(zh ? "- \u672A\u5339\u914D\u5230\u672C\u5730\u60C5\u62A5\u5361\uFF1B\u5148\u6838\u5BF9\u4E0A\u6E38\u516C\u544A\u4E0E\u9501\u6587\u4EF6\uFF0C\u518D\u6267\u884C\u7248\u672C\u5347\u7EA7\u3002" : "- No local advisory card matched; verify the upstream advisory and lockfile before upgrading.");
  }
  push(
    "",
    zh ? "## \u9632\u8D8A\u754C\u62A4\u680F\uFF08\u5FC5\u987B\u9075\u5B88\uFF09" : "## Guardrails (mandatory)",
    zh ? "- \u53EA\u4FEE\u6539\u4E0E\u672C\u6761\u547D\u4E2D\u76F4\u63A5\u76F8\u5173\u7684\u4F9D\u8D56\u4E0E\u9501\u6587\u4EF6\uFF1B\u4E0D\u5F97\u987A\u624B\u5347\u7EA7\u65E0\u5173\u4F9D\u8D56\u6216\u91CD\u6784\u65E0\u5173\u4EE3\u7801\u3002" : "- Touch only the dependency and lockfile entries directly related to this finding; do not opportunistically upgrade unrelated dependencies or refactor unrelated code.",
    zh ? "- \u5148\u6838\u5BF9\u5FC5\u987B\u4FDD\u6301\u7684\u5951\u7EA6\u4E0E\u4E1A\u52A1\u6D41\uFF1B\u8DE8\u5927\u7248\u672C\u5FC5\u987B\u5148\u8F93\u51FA\u8FC1\u79FB\u3001\u56DE\u6EDA\u4E0E\u9A8C\u8BC1\u8BA1\u5212\uFF0C\u7B49\u5F85\u7528\u6237\u6388\u6743\u540E\u518D\u5B9E\u65BD\u3002" : "- Verify the contracts and flows above first; for a major upgrade, produce a migration, rollback and verification plan and wait for user authorisation before changing code.",
    zh ? "- \u4E0D\u5F97\u81EA\u52A8\u6267\u884C npm publish\u3001docker push\u3001git push\uFF0C\u4E0D\u5F97\u4FEE\u6539\u751F\u4EA7\u73AF\u5883\u6216 secrets\u3002" : "- Do not run npm publish, docker push, git push, or modify production/secrets automatically.",
    "",
    zh ? "## \u8BF7\u6C42" : "## Request",
    zh ? `\u8BF7\u5148\u590D\u6838\u4E0A\u8FF0\u6E90\u7801\u4E0E\u56FE\u8C31\u4E8B\u5B9E\uFF0C\u8BF4\u660E\u76EE\u6807\u3001\u4F9D\u636E\u4E0E\u672A\u77E5\uFF1B\u7ED9\u51FA\u4FDD\u6301\u5951\u7EA6\u7684\u6700\u5C0F\u5347\u7EA7\u3001\u56DE\u6EDA\u4E0E\u9A8C\u8BC1\u6B65\u9AA4\u3002\u5B8C\u6210\u540E\u62A5\u544A\u5B9E\u9645\u547D\u4EE4\u4E0E\u89C2\u5BDF\u7ED3\u679C\u3002` : "Review the source and graph facts above, state the goal, evidence and unknowns, then propose the minimal contract-preserving upgrade, rollback and verification steps. Report the exact commands and observations afterwards."
  );
  return lines.join("\n");
}

// cli/src/scan/lockfiles.ts
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { basename, dirname, join, relative, resolve, sep } from "node:path";
var read = (path) => readFileSync(path, "utf8");
var rel = (root2, path) => relative(root2, path).split(sep).join("/") || ".";
var isFile = (path) => {
  try {
    return statSync(path).isFile();
  } catch {
    return false;
  }
};
var unquote = (s) => s.trim().replace(/^["']|["']$/g, "");
var canonPy = (name) => name.toLowerCase().replace(/[_.]+/g, "-");
function component(ecosystem, name, version, scope, direct, sourceFile, workspace, via = []) {
  return {
    ecosystem,
    name,
    version: version || "unknown",
    scope,
    direct,
    ...via.length ? { via } : {},
    sourceFile,
    moduleIds: [],
    layerCategories: [],
    attribution: direct ? "direct" : "transitive",
    ...workspace ? { workspace } : {}
  };
}
function mergeComponents(list) {
  const out = /* @__PURE__ */ new Map();
  const rank = { production: 3, development: 2, build: 1, unknown: 0 };
  for (const c of list) {
    const key = `${c.ecosystem}:${c.name}@${c.version}`;
    const prev = out.get(key);
    if (!prev) {
      out.set(key, { ...c, via: [...c.via ?? []] });
      continue;
    }
    prev.direct = prev.direct || c.direct;
    const nextScope = c.scope;
    if ((rank[nextScope] ?? 0) > (rank[prev.scope] ?? 0)) prev.scope = nextScope;
    prev.via = [.../* @__PURE__ */ new Set([...prev.via ?? [], ...c.via ?? []])];
    if (!prev.workspace && c.workspace) prev.workspace = c.workspace;
    if (prev.attribution === "transitive" && c.attribution === "direct") prev.attribution = "direct";
  }
  return [...out.values()];
}
function matchesWorkspace(relPath, patterns) {
  return patterns.some((p) => {
    const clean = p.replace(/^\.\//, "").replace(/\/$/, "");
    if (clean === "*" || clean === "") return true;
    if (clean.endsWith("/*")) return relPath.startsWith(`${clean.slice(0, -2)}/`) && !relPath.slice(clean.length).includes("/");
    return relPath === clean || relPath.startsWith(`${clean}/`);
  });
}
function readPackageManifests(projectPath) {
  const rootAbs = resolve(projectPath);
  const rootPkgPath = join(rootAbs, "package.json");
  if (!isFile(rootPkgPath)) return [];
  const manifests = [];
  let root2 = {};
  try {
    root2 = JSON.parse(read(rootPkgPath));
  } catch {
    return [];
  }
  const patterns = Array.isArray(root2.workspaces) ? root2.workspaces : Array.isArray(root2.workspaces?.packages) ? root2.workspaces.packages : [];
  const add = (dir) => {
    const absDir = resolve(rootAbs, dir);
    const p = join(absDir, "package.json");
    if (!isFile(p)) return;
    try {
      const pkg = JSON.parse(read(p));
      manifests.push({
        path: rel(rootAbs, p),
        workspace: {
          path: dir === "" ? "." : rel(rootAbs, absDir),
          name: String(pkg.name ?? (dir || "app")),
          private: Boolean(pkg.private),
          dependencies: pkg.dependencies ?? {},
          devDependencies: pkg.devDependencies ?? {}
        }
      });
    } catch {
    }
  };
  add("");
  const dirs = /* @__PURE__ */ new Set();
  const walk = (dir, depth) => {
    if (depth > 3) return;
    let entries;
    try {
      entries = readdirSync(dir);
    } catch {
      return;
    }
    for (const entry of entries) {
      if (entry === "node_modules" || entry === ".git" || entry === "dist" || entry === "build" || entry === ".next") continue;
      const abs = join(dir, entry);
      let st;
      try {
        st = statSync(abs);
      } catch {
        continue;
      }
      if (!st.isDirectory()) continue;
      const rp = rel(rootAbs, abs);
      if (isFile(join(abs, "package.json")) && (patterns.length === 0 || matchesWorkspace(rp, patterns) || depth <= 2)) {
        if (!dirs.has(abs)) {
          dirs.add(abs);
          add(rp);
        }
      }
      if (depth < 2) walk(abs, depth + 1);
    }
  };
  for (const pat of patterns) {
    const base = pat.replace(/\/\*.*$/, "").replace(/^\.\//, "");
    const dir = resolve(rootAbs, base || ".");
    if (base && isFile(join(dir, "package.json"))) add(base);
    if (existsSync(dir)) walk(dir, 0);
  }
  if (!patterns.length) {
    for (const d of ["apps", "packages", "services", "libs"]) {
      const base = join(rootAbs, d);
      if (!existsSync(base)) continue;
      for (const entry of readdirSync(base)) {
        const abs = join(base, entry);
        if (isFile(join(abs, "package.json"))) add(`${d}/${entry}`);
      }
    }
  }
  return manifests;
}
function npmNameFromPath(path) {
  const marker = "node_modules/";
  const idx = path.lastIndexOf(marker);
  return idx >= 0 ? path.slice(idx + marker.length) : path;
}
function resolveNpmPath(entries, base, name) {
  let cur = base;
  while (true) {
    const candidate = cur ? `${cur}/node_modules/${name}` : `node_modules/${name}`;
    if (entries.has(candidate)) return candidate;
    if (!cur) break;
    const marker = cur.lastIndexOf("/node_modules/");
    if (marker >= 0) cur = cur.slice(0, marker);
    else if (cur.startsWith("node_modules/")) cur = "";
    else {
      const slash = cur.lastIndexOf("/");
      cur = slash >= 0 ? cur.slice(0, slash) : "";
    }
  }
  return void 0;
}
function parseNpmLock(text, sourceFile) {
  let lock;
  try {
    lock = JSON.parse(text);
  } catch {
    return [];
  }
  if (!lock || typeof lock !== "object") return [];
  const packages = lock.packages;
  if (packages && typeof packages === "object") {
    const entries = new Map(Object.entries(packages));
    const depsOf = (path) => {
      const e = entries.get(path) ?? {};
      return Object.keys({ ...e.dependencies ?? {}, ...e.optionalDependencies ?? {} });
    };
    const workspaceManifests = [];
    for (const [path, e] of entries) {
      if (!e || typeof e !== "object" || path.includes("node_modules/")) continue;
      if (e.link || path !== "" && e.name === void 0) continue;
      workspaceManifests.push({ path, name: String(e.name ?? (path || "app")), deps: { ...e.dependencies ?? {}, ...e.optionalDependencies ?? {} }, dev: e.devDependencies ?? {} });
    }
    const roots = [];
    for (const w of workspaceManifests) {
      for (const name of Object.keys(w.deps)) {
        const record = resolveNpmPath(entries, w.path, name);
        if (record) roots.push({ record, kind: "production", workspace: w.path });
      }
      for (const name of Object.keys(w.dev ?? {})) {
        const record = resolveNpmPath(entries, w.path, name);
        if (record) roots.push({ record, kind: "development", workspace: w.path });
      }
    }
    const prod = /* @__PURE__ */ new Set();
    const dev = /* @__PURE__ */ new Set();
    const via = /* @__PURE__ */ new Map();
    const visit = (start, kind, rootName) => {
      const q = [start];
      const seen = /* @__PURE__ */ new Set();
      while (q.length) {
        const cur = q.shift();
        if (seen.has(cur)) continue;
        seen.add(cur);
        if (kind === "production") prod.add(cur);
        else if (!prod.has(cur)) dev.add(cur);
        const list = via.get(cur) ?? /* @__PURE__ */ new Set();
        if (cur !== start) list.add(rootName);
        via.set(cur, list);
        const e = entries.get(cur) ?? {};
        const base = cur;
        for (const dep of depsOf(cur)) {
          const next = resolveNpmPath(entries, base, dep);
          if (next) q.push(next);
        }
      }
    };
    for (const r of roots) {
      const e = entries.get(r.record);
      visit(r.record, r.kind, String(e?.name ?? npmNameFromPath(r.record)));
    }
    const out2 = [];
    for (const [path, e] of entries) {
      if (!e || typeof e !== "object" || path === "" || path.includes("node_modules/") === false && e.link) continue;
      if (path === "" || e.link || !path.includes("node_modules/") && path !== "") continue;
      const name = String(e.name ?? npmNameFromPath(path));
      const version = String(e.version ?? "");
      if (!name || !version) continue;
      const scope = prod.has(path) ? "production" : dev.has(path) ? "development" : "unknown";
      const rootSet = via.get(path) ?? /* @__PURE__ */ new Set();
      const viaNames = [...rootSet];
      out2.push(component("npm", name, version, scope, false, sourceFile, void 0, viaNames));
    }
    const rootByRecord = new Map(roots.map((r) => [r.record, r]));
    for (const c of out2) {
      const hit = [...entries.keys()].find((p) => {
        const e = entries.get(p);
        return e && String(e.name ?? npmNameFromPath(p)) === c.name && String(e.version ?? "") === c.version && rootByRecord.has(p);
      });
      if (hit) {
        c.direct = true;
        c.attribution = "direct";
        c.workspace = rootByRecord.get(hit).workspace;
      }
    }
    return mergeComponents(out2);
  }
  const out = [];
  const walk = (deps, parent, direct, depth) => {
    if (!deps || depth > 20) return;
    for (const [name, e] of Object.entries(deps)) {
      if (!e || typeof e !== "object") continue;
      const version = String(e.version ?? "");
      if (version) out.push(component("npm", name, version, "unknown", direct, sourceFile, void 0, direct ? [] : parent ? [parent] : []));
      if (e.dependencies) walk(e.dependencies, name, false, depth + 1);
    }
  };
  walk(lock.dependencies ?? {}, "", true, 0);
  return mergeComponents(out);
}
function cleanPnpmKey(raw) {
  let key = unquote(raw).replace(/^\//, "");
  key = key.replace(/\([^)]*\)$/g, "");
  if (key.startsWith("@")) {
    const slash2 = key.indexOf("/");
    const at2 = key.indexOf("@", slash2 + 1);
    if (at2 >= 0) return { name: key.slice(0, at2), version: key.slice(at2 + 1).replace(/\(.*$/, "") };
    const parts = key.split("/");
    if (parts.length >= 3) return { name: `${parts[0]}/${parts[1]}`, version: parts[2] };
    return { name: key, version: "" };
  }
  const at = key.lastIndexOf("@");
  if (at > 0) return { name: key.slice(0, at), version: key.slice(at + 1) };
  const slash = key.lastIndexOf("/");
  if (slash > 0) return { name: key.slice(0, slash), version: key.slice(slash + 1) };
  return { name: key, version: "" };
}
function parsePnpmLock(text, sourceFile) {
  const pkgs = /* @__PURE__ */ new Map();
  const importers = /* @__PURE__ */ new Map();
  let section = "";
  let importer = "";
  let importerKind = "production";
  let inImporterDeps = false;
  let currentImporterDep = null;
  let inImporterDepVersion = false;
  let currentPkg = null;
  let pkgSectionDeps = false;
  const ensureImporter = (name) => {
    if (!importers.has(name)) importers.set(name, []);
  };
  for (const rawLine of text.split(/\r?\n/)) {
    if (!rawLine.trim() || /^\s*#/.test(rawLine)) continue;
    const indent = rawLine.match(/^\s*/)?.[0].length ?? 0;
    const line = rawLine.trim();
    if (indent === 0) {
      const key = line.replace(/:.*$/, "");
      if (key === "importers" || key === "packages" || key === "snapshots") {
        section = key;
        currentPkg = null;
        inImporterDeps = false;
        currentImporterDep = null;
      } else {
        section = "";
      }
      continue;
    }
    if (section === "importers") {
      if (indent === 2 && line.endsWith(":")) {
        importer = unquote(line.slice(0, -1));
        ensureImporter(importer);
        inImporterDeps = false;
        currentImporterDep = null;
      } else if (indent === 4 && /^(dependencies|devDependencies|optionalDependencies):$/.test(line)) {
        importerKind = line.startsWith("dev") ? "development" : "production";
        inImporterDeps = true;
        currentImporterDep = null;
      } else if (indent === 6 && inImporterDeps) {
        if (line.endsWith(":")) {
          currentImporterDep = unquote(line.slice(0, -1));
          inImporterDepVersion = false;
        } else {
          const m = /^((?:@[^/]+\/)?[^:]+):\s*(.+)$/.exec(line);
          if (m) {
            importers.get(importer)?.push({ name: unquote(m[1]), version: unquote(m[2]), kind: importerKind });
          }
        }
      } else if (indent === 8 && currentImporterDep && /^version:/.test(line)) {
        const version = unquote(line.replace(/^version:\s*/, ""));
        importers.get(importer)?.push({ name: currentImporterDep, version, kind: importerKind });
        inImporterDepVersion = true;
      } else if (indent <= 4) {
        inImporterDeps = false;
        currentImporterDep = null;
      }
      continue;
    }
    if (section === "packages" || section === "snapshots") {
      if (indent === 2 || section === "packages" && indent === 2 || section === "snapshots" && indent === 2) {
        const key = line.replace(/:.*$/, "").trim();
        const { name, version } = cleanPnpmKey(key);
        if (name && version) {
          currentPkg = pkgs.get(`${name}@${version}`) ?? { name, version, dev: false, deps: [] };
          if (!pkgs.has(`${name}@${version}`)) pkgs.set(`${name}@${version}`, currentPkg);
          pkgSectionDeps = false;
        }
      } else if (currentPkg && indent === 4 && /^dev:$/.test(line)) {
        currentPkg.dev = true;
      } else if (currentPkg && indent === 4 && /^(dependencies|optionalDependencies):$/.test(line)) {
        pkgSectionDeps = true;
      } else if (currentPkg && indent === 4 && !/^(dependencies|optionalDependencies):$/.test(line)) {
        pkgSectionDeps = false;
      } else if (currentPkg && indent === 6 && pkgSectionDeps) {
        const m = /^((?:@[^/]+\/)?[^:]+):\s*(.+)$/.exec(line);
        if (m) currentPkg.deps.push(`${unquote(m[1])}@${unquote(m[2]).replace(/\(.*$/, "")}`);
      }
    }
  }
  const keyOf2 = (name, version) => `${name}@${version.replace(/\(.*$/, "")}`;
  const byName = /* @__PURE__ */ new Map();
  for (const p of pkgs.values()) {
    const list = byName.get(p.name) ?? [];
    list.push(p);
    byName.set(p.name, list);
  }
  const resolve11 = (name, version) => {
    const clean = version.replace(/\(.*$/, "");
    return pkgs.get(keyOf2(name, clean)) ?? pkgs.get(keyOf2(name, version)) ?? byName.get(name)?.[0];
  };
  const roots = [];
  for (const [path, deps] of importers) {
    for (const d of deps) {
      const p = resolve11(d.name, d.version);
      if (p) roots.push({ pkg: p, kind: d.kind, workspace: path });
    }
  }
  const prod = /* @__PURE__ */ new Set();
  const dev = /* @__PURE__ */ new Set();
  const via = /* @__PURE__ */ new Map();
  for (const root2 of roots) {
    const q = [root2.pkg];
    const seen = /* @__PURE__ */ new Set();
    while (q.length) {
      const cur = q.shift();
      if (seen.has(cur)) continue;
      seen.add(cur);
      if (root2.kind === "production") prod.add(cur);
      else if (!prod.has(cur)) dev.add(cur);
      const set = via.get(cur) ?? /* @__PURE__ */ new Set();
      if (cur !== root2.pkg) set.add(root2.pkg.name);
      via.set(cur, set);
      for (const dep of cur.deps) {
        const sepAt = dep.startsWith("@") ? dep.indexOf("@", dep.indexOf("/") + 1) : dep.lastIndexOf("@");
        const n = sepAt > 0 ? dep.slice(0, sepAt) : dep;
        const v = sepAt > 0 ? dep.slice(sepAt + 1) : "";
        const p = resolve11(n, v);
        if (p) q.push(p);
      }
    }
  }
  const out = [];
  for (const p of pkgs.values()) {
    const scope = prod.has(p) ? "production" : dev.has(p) ? "development" : "unknown";
    out.push(component("npm", p.name, p.version, scope, false, sourceFile, void 0, [...via.get(p) ?? []]));
  }
  const directKeys = new Set(roots.map((r) => keyOf2(r.pkg.name, r.pkg.version)));
  for (const c of out) if (directKeys.has(keyOf2(c.name, c.version))) {
    c.direct = true;
    c.attribution = "direct";
    const r = roots.find((x) => keyOf2(x.pkg.name, x.pkg.version) === keyOf2(c.name, c.version));
    if (r && r.workspace !== ".") c.workspace = r.workspace;
  }
  return mergeComponents(out);
}
function descriptorName(desc) {
  const d = unquote(desc);
  const from = d.startsWith("@") ? d.indexOf("/", 1) + 1 : 0;
  const at = d.indexOf("@", from);
  if (at > 0) return { name: d.slice(0, at), range: d.slice(at + 1) };
  return { name: d, range: "" };
}
function versionRank(v) {
  return v.split(/[.+-]/).map((x) => Number(x) || 0).slice(0, 4);
}
function greaterVersion(a, b) {
  const aa = versionRank(a), bb = versionRank(b);
  for (let i = 0; i < 4; i++) if ((aa[i] ?? 0) !== (bb[i] ?? 0)) return (aa[i] ?? 0) > (bb[i] ?? 0);
  return false;
}
function parseYarnLock(text, sourceFile, projectPath) {
  const blocks = [];
  let cur = null;
  let inDeps = false;
  for (const raw of text.split(/\r?\n/)) {
    if (!raw.trim() || raw.trim().startsWith("#")) continue;
    const indent = raw.match(/^\s*/)?.[0].length ?? 0;
    const line = raw.trim();
    if (indent === 0 && line.endsWith(":")) {
      const head = unquote(line.slice(0, -1));
      const descriptors = head.split(/,\s+/).map(unquote).filter(Boolean);
      const name = descriptors[0] ? descriptorName(descriptors[0]).name : "";
      cur = { descriptors, name, version: "", resolution: "", linkType: "", deps: [] };
      blocks.push(cur);
      inDeps = false;
      continue;
    }
    if (!cur) continue;
    if (indent === 2) {
      if (/^version(?::|\s)/.test(line)) cur.version = unquote(line.replace(/^version:?\s*/, ""));
      else if (/^resolution:/.test(line)) cur.resolution = unquote(line.replace(/^resolution:\s*/, ""));
      else if (/^linkType:/.test(line)) cur.linkType = unquote(line.replace(/^linkType:\s*/, ""));
      inDeps = /^(dependencies|optionalDependencies):$/.test(line);
    } else if (indent >= 4 && inDeps) {
      const m = /^((?:@[^/]+\/)?[^:\s]+):\s*(.+)$/.exec(line) ?? /^((?:@[^/]+\/)?[^:\s]+)\s+["'](.+)["']$/.exec(line);
      if (m) cur.deps.push(`${unquote(m[1])}@${unquote(m[2]).replace(/^npm:/, "")}`);
    }
  }
  const real = blocks.filter((b) => b.version && b.name !== "__metadata" && !b.resolution.includes("@workspace:") && b.linkType !== "soft");
  const byName = /* @__PURE__ */ new Map();
  for (const b of real) {
    const list = byName.get(b.name) ?? [];
    list.push(b);
    byName.set(b.name, list);
  }
  const resolveBlock = (name, range) => {
    const candidates = byName.get(name) ?? [];
    if (!candidates.length) return void 0;
    const pinned = resolutionFor(name);
    const wanted = pinned ?? range;
    const cleanRange = wanted.replace(/^npm:/, "");
    const exact = candidates.find((b) => b.descriptors.some((d) => {
      const x = descriptorName(d);
      const r = x.range.replace(/^npm:/, "");
      return x.name === name && (r === wanted || r === cleanRange);
    }));
    if (exact) return exact;
    return candidates.slice().sort((a, b) => greaterVersion(a.version, b.version) ? -1 : 1)[0];
  };
  const baseDir = projectPath ? resolve(projectPath) : dirname(resolve(sourceFile));
  let root2 = {};
  try {
    root2 = JSON.parse(read(join(baseDir, "package.json")));
  } catch {
  }
  const resolutions = root2.resolutions ?? {};
  const resolutionFor = (name) => {
    if (resolutions[name]) return String(resolutions[name]);
    for (const [key, value] of Object.entries(resolutions)) {
      const bare = key.replace(/^\*\*\//, "").replace(/^\*\//, "");
      if (bare === name || bare.endsWith(`/${name}`)) return String(value);
    }
    return void 0;
  };
  const roots = [];
  const addRoot = (name, range, kind) => {
    const b = resolveBlock(name, range);
    if (b) roots.push({ block: b, kind });
  };
  for (const [name, range] of Object.entries(root2.dependencies ?? {})) addRoot(name, String(range), "production");
  for (const [name, range] of Object.entries(root2.optionalDependencies ?? {})) addRoot(name, String(range), "production");
  for (const [name, range] of Object.entries(root2.devDependencies ?? {})) addRoot(name, String(range), "development");
  for (const w of readPackageManifests(baseDir)) {
    for (const [name, range] of Object.entries(w.workspace.dependencies)) addRoot(name, String(range), "production");
    for (const [name, range] of Object.entries(w.workspace.devDependencies)) addRoot(name, String(range), "development");
  }
  const prod = /* @__PURE__ */ new Set();
  const dev = /* @__PURE__ */ new Set();
  const via = /* @__PURE__ */ new Map();
  for (const rootEntry of roots) {
    const q = [rootEntry.block];
    const seen = /* @__PURE__ */ new Set();
    while (q.length) {
      const cur2 = q.shift();
      if (seen.has(cur2)) continue;
      seen.add(cur2);
      if (rootEntry.kind === "production") prod.add(cur2);
      else if (!prod.has(cur2)) dev.add(cur2);
      const set = via.get(cur2) ?? /* @__PURE__ */ new Set();
      if (cur2 !== rootEntry.block) set.add(rootEntry.block.name);
      via.set(cur2, set);
      for (const dep of cur2.deps) {
        const { name, range } = descriptorName(dep);
        if (!name || range.startsWith("workspace:") || range.startsWith("link:") || range.startsWith("portal:")) continue;
        const b = resolveBlock(name, range);
        if (b) q.push(b);
      }
    }
  }
  const out = [];
  for (const b of real) {
    const scope = prod.has(b) ? "production" : dev.has(b) ? "development" : "unknown";
    out.push(component("npm", b.name, b.version, scope, false, sourceFile, void 0, [...via.get(b) ?? []]));
  }
  const directSet = new Set(roots.map((r) => r.block));
  for (const c of out) {
    const b = real.find((x) => x.name === c.name && x.version === c.version);
    if (b && directSet.has(b)) {
      c.direct = true;
      c.attribution = "direct";
    }
  }
  return mergeComponents(out);
}
function parseRequirements(text, sourceFile, scope = "production") {
  const out = [];
  const lines = text.replace(/\\\r?\n/g, " ").split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.split(/\s+#/)[0].trim();
    if (!line || line.startsWith("#") || line.startsWith("-")) continue;
    if (/^(git\+|https?:|file:|\.{0,2}\/)/i.test(line)) continue;
    const m = /^([A-Za-z0-9][A-Za-z0-9._-]*)(?:\[[^\]]+\])?\s*(?:(===|==)\s*([^\s;]+))?/.exec(line);
    if (!m) continue;
    const name = canonPy(m[1]);
    const version = m[3] ? m[3].trim() : "unknown";
    out.push(component("PyPI", name, version, scope, true, sourceFile));
  }
  return mergeComponents(out);
}
function tomlStringArray(body) {
  return [...body.matchAll(/["']([^"']+)["']/g)].map((m) => m[1]);
}
function parsePyproject(text, sourceFile) {
  const out = [];
  const addSpec = (spec, scope) => {
    const m = /^([A-Za-z0-9][A-Za-z0-9._-]*)(?:\[[^\]]+\])?\s*(?:[<>=!~]=?\s*([^;,\s]+))?/.exec(spec.trim());
    if (!m) return;
    out.push(component("PyPI", canonPy(m[1]), m[2] ?? "unknown", scope, true, sourceFile));
  };
  const project = /\[project\][\s\S]*?(?=\n\[|$)/.exec(text)?.[0] ?? "";
  const dep = /dependencies\s*=\s*\[([\s\S]*?)\]/.exec(project);
  if (dep) for (const spec of tomlStringArray(dep[1])) addSpec(spec, "production");
  const optional = /\[project\.optional-dependencies\][\s\S]*?(?=\n\[|$)/.exec(text)?.[0] ?? "";
  for (const m of optional.matchAll(/^([A-Za-z0-9_-]+)\s*=\s*\[([\s\S]*?)\]/gm)) {
    for (const spec of tomlStringArray(m[2])) addSpec(spec, "development");
  }
  const groups = /\[dependency-groups\][\s\S]*?(?=\n\[|$)/.exec(text)?.[0] ?? "";
  for (const m of groups.matchAll(/^([A-Za-z0-9_-]+)\s*=\s*\[([\s\S]*?)\]/gm)) {
    for (const spec of tomlStringArray(m[2])) addSpec(spec, "development");
  }
  const poetry = /\[tool\.poetry\.dependencies\][\s\S]*?(?=\n\[|$)/.exec(text)?.[0] ?? "";
  for (const line of poetry.split(/\r?\n/)) {
    const m = /^\s*([A-Za-z0-9_.-]+)\s*=\s*(.+)$/.exec(line);
    if (!m || m[1] === "python") continue;
    const val = m[2].trim();
    const quoted = /^["']([^"']+)["']/.exec(val);
    addSpec(`${m[1]}${quoted ? `==${quoted[1]}` : ""}`, "production");
  }
  const poetryDev = /\[tool\.poetry\.(?:group\.[^.]+\.)?dev-dependencies\][\s\S]*?(?=\n\[|$)/.exec(text)?.[0] ?? "";
  for (const line of poetryDev.split(/\r?\n/)) {
    const m = /^\s*([A-Za-z0-9_.-]+)\s*=\s*(.+)$/.exec(line);
    if (!m) continue;
    const quoted = /^["']([^"']+)["']/.exec(m[2].trim());
    addSpec(`${m[1]}${quoted ? `==${quoted[1]}` : ""}`, "development");
  }
  return mergeComponents(out);
}
function parseTomlPackages(text, sourceFile, ecosystem = "PyPI") {
  const out = [];
  const blocks = text.split(/^\[\[package\]\]$/m).slice(1);
  for (const block of blocks) {
    const name = /^name\s*=\s*["']([^"']+)["']/m.exec(block)?.[1];
    const version = /^version\s*=\s*["']([^"']+)["']/m.exec(block)?.[1];
    if (!name || !version) continue;
    const category = /^category\s*=\s*["']([^"']+)["']/m.exec(block)?.[1];
    const groups = /^groups\s*=\s*\[([^\]]*)\]/m.exec(block)?.[1] ?? "";
    const scope = category === "dev" || groups && !/["']main["']/.test(groups) ? "development" : "production";
    out.push(component(ecosystem, canonPy(name), version, scope, false, sourceFile));
  }
  return mergeComponents(out);
}
function parsePoetryLock(text, sourceFile) {
  return parseTomlPackages(text, sourceFile);
}
function parseUvLock(text, sourceFile) {
  return parseTomlPackages(text, sourceFile);
}
function findFiles(root2, names, maxDepth = 2) {
  const out = [];
  const walk = (dir, depth) => {
    if (depth > maxDepth) return;
    let entries;
    try {
      entries = readdirSync(dir);
    } catch {
      return;
    }
    for (const entry of entries) {
      if (entry === "node_modules" || entry === ".git" || entry === "dist" || entry === "build" || entry === ".next" || entry === "__pycache__") continue;
      const abs = join(dir, entry);
      let st;
      try {
        st = statSync(abs);
      } catch {
        continue;
      }
      if (st.isDirectory()) walk(abs, depth + 1);
      else if (names.includes(entry)) out.push(abs);
    }
  };
  walk(root2, 0);
  return out;
}
function pythonScope(file) {
  return /(^|[._-])(dev|development|test|tests|testing|ci)([._-]|$)/i.test(basename(file)) ? "development" : "production";
}
function scanDependencies(projectPath, _options = {}) {
  const root2 = resolve(projectPath);
  const manifests = readPackageManifests(root2);
  const workspaces = manifests.map((m) => m.workspace);
  const components = [];
  const lockfiles = [];
  const manifestFiles = manifests.map((m) => m.path);
  const warnings = [];
  const add = (list) => components.push(...list);
  const npmLock = join(root2, "package-lock.json");
  if (isFile(npmLock)) {
    lockfiles.push("package-lock.json");
    add(parseNpmLock(read(npmLock), "package-lock.json"));
  }
  const pnpmLock = join(root2, "pnpm-lock.yaml");
  if (isFile(pnpmLock)) {
    lockfiles.push("pnpm-lock.yaml");
    add(parsePnpmLock(read(pnpmLock), "pnpm-lock.yaml"));
  }
  const yarnLock = join(root2, "yarn.lock");
  if (isFile(yarnLock)) {
    lockfiles.push("yarn.lock");
    add(parseYarnLock(read(yarnLock), "yarn.lock", root2));
  }
  const pyDirs = /* @__PURE__ */ new Set([root2]);
  for (const f of findFiles(root2, ["pyproject.toml", "poetry.lock", "uv.lock", "requirements.txt"], 3)) pyDirs.add(dirname(f));
  const directPy = /* @__PURE__ */ new Set();
  for (const dir of pyDirs) {
    const reqs = [
      ...isFile(join(dir, "requirements.txt")) ? [join(dir, "requirements.txt")] : [],
      ...["requirements-dev.txt", "requirements-test.txt", "dev-requirements.txt"].map((n) => join(dir, n)).filter(isFile)
    ];
    for (const file of reqs) {
      const p = rel(root2, file);
      if (!manifestFiles.includes(p)) manifestFiles.push(p);
      add(parseRequirements(read(file), p, pythonScope(file)));
    }
    const pyproject = join(dir, "pyproject.toml");
    if (isFile(pyproject)) {
      const p = rel(root2, pyproject);
      if (!manifestFiles.includes(p)) manifestFiles.push(p);
      const list = parsePyproject(read(pyproject), p);
      add(list);
      for (const c of list) if (c.direct) directPy.add(c.name);
    }
    const poetry = join(dir, "poetry.lock");
    if (isFile(poetry)) {
      const p = rel(root2, poetry);
      lockfiles.push(p);
      add(parsePoetryLock(read(poetry), p));
    }
    const uv = join(dir, "uv.lock");
    if (isFile(uv)) {
      const p = rel(root2, uv);
      lockfiles.push(p);
      add(parseUvLock(read(uv), p));
    }
  }
  const py = components.filter((c) => c.ecosystem === "PyPI");
  if (directPy.size) {
    const roots = py.filter((c) => directPy.has(c.name));
    for (const c of py) {
      if (roots.some((r) => r.name === c.name && r.version === c.version)) {
        c.direct = true;
        c.attribution = "direct";
      } else {
        const via = roots.filter((r) => r.name !== c.name).map((r) => r.name);
        if (via.length && !c.via?.length) c.via = [...new Set(via)].slice(0, 20);
      }
    }
  }
  const merged = mergeComponents(components);
  if (!merged.length) warnings.push("No supported dependency manifest or lockfile found.");
  return {
    projectPath: root2,
    scannedAt: (/* @__PURE__ */ new Date()).toISOString(),
    lockfiles: [...new Set(lockfiles)],
    manifests: [...new Set(manifestFiles)],
    workspaces,
    components: merged,
    middleware: [],
    modules: [],
    warnings
  };
}

// cli/src/scan/middleware.ts
import { readFileSync as readFileSync2, readdirSync as readdirSync2, statSync as statSync2 } from "node:fs";
import { basename as basename2, join as join2, relative as relative2, resolve as resolve2, sep as sep2 } from "node:path";

// knowledge/tech.json
var tech_default = {
  version: 1,
  updated: "2026-11-17",
  note: "Classification hints for AI analysis. Layer ids must exist in the graph; this file is not proof of source usage.",
  categories: [
    "frontend",
    "backend",
    "data",
    "messaging",
    "infra",
    "ai",
    "mobile",
    "saas",
    "tooling",
    "security",
    "observability"
  ],
  layers: [
    "client",
    "edge",
    "gateway",
    "service",
    "async",
    "data",
    "ai",
    "external",
    "platform",
    "observability"
  ],
  entries: [
    {
      id: "airflow",
      name: "Airflow",
      category: "data",
      layers: [
        "data",
        "async"
      ],
      kinds: [
        "worker"
      ],
      aliases: [
        "apache airflow"
      ]
    },
    {
      id: "amplitude",
      name: "Amplitude",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "android",
      name: "Android",
      category: "mobile",
      layers: [
        "client"
      ],
      kinds: [
        "client"
      ],
      aliases: []
    },
    {
      id: "angular",
      name: "Angular",
      category: "frontend",
      layers: [
        "client"
      ],
      kinds: [
        "library",
        "client"
      ],
      aliases: [
        "angularjs"
      ]
    },
    {
      id: "ansible",
      name: "Ansible",
      category: "infra",
      layers: [
        "platform"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "anthropic",
      name: "Anthropic",
      category: "ai",
      layers: [
        "ai",
        "external"
      ],
      kinds: [
        "ai-model",
        "external-api"
      ],
      aliases: [
        "claude"
      ]
    },
    {
      id: "apple",
      name: "Apple",
      category: "mobile",
      layers: [
        "client"
      ],
      kinds: [
        "client"
      ],
      aliases: [
        "ios",
        "macos"
      ]
    },
    {
      id: "argo",
      name: "Argo CD",
      category: "infra",
      layers: [
        "platform"
      ],
      kinds: [
        "worker"
      ],
      aliases: [
        "argocd",
        "argo cd"
      ]
    },
    {
      id: "astro",
      name: "Astro",
      category: "frontend",
      layers: [
        "client"
      ],
      kinds: [
        "client"
      ],
      aliases: []
    },
    {
      id: "auth0",
      name: "Auth0",
      category: "security",
      layers: [
        "gateway",
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "aws",
      name: "AWS",
      category: "infra",
      layers: [
        "platform",
        "external"
      ],
      kinds: [
        "external-api",
        "service"
      ],
      aliases: [
        "amazon",
        "amazon web services",
        "s3",
        "ec2",
        "lambda"
      ]
    },
    {
      id: "azure",
      name: "Azure",
      category: "infra",
      layers: [
        "platform"
      ],
      kinds: [
        "external-api",
        "service"
      ],
      aliases: [
        "microsoft azure"
      ]
    },
    {
      id: "bigquery",
      name: "BigQuery",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "database"
      ],
      aliases: [
        "google bigquery"
      ]
    },
    {
      id: "biome",
      name: "Biome",
      category: "tooling",
      layers: [
        "platform"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "biomejs"
      ]
    },
    {
      id: "bitbucket",
      name: "Bitbucket",
      category: "tooling",
      layers: [
        "platform"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "bullmq",
      name: "BullMQ",
      category: "messaging",
      layers: [
        "async"
      ],
      kinds: [
        "queue"
      ],
      aliases: [
        "bull mq"
      ]
    },
    {
      id: "bun",
      name: "Bun",
      category: "backend",
      layers: [
        "service"
      ],
      kinds: [
        "service"
      ],
      aliases: []
    },
    {
      id: "calcom",
      name: "Cal.com",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: [
        "cal.com"
      ]
    },
    {
      id: "calendly",
      name: "Calendly",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "capacitor",
      name: "Capacitor",
      category: "mobile",
      layers: [
        "client"
      ],
      kinds: [
        "client"
      ],
      aliases: []
    },
    {
      id: "cassandra",
      name: "Cassandra",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "database"
      ],
      aliases: [
        "apache cassandra"
      ]
    },
    {
      id: "celery",
      name: "Celery",
      category: "backend",
      layers: [
        "async"
      ],
      kinds: [
        "worker"
      ],
      aliases: []
    },
    {
      id: "circleci",
      name: "CircleCI",
      category: "infra",
      layers: [
        "platform"
      ],
      kinds: [
        "worker"
      ],
      aliases: [
        "circle ci"
      ]
    },
    {
      id: "clerk",
      name: "Clerk",
      category: "saas",
      layers: [
        "external",
        "gateway"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "clickhouse",
      name: "ClickHouse",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "database"
      ],
      aliases: []
    },
    {
      id: "cloudflare",
      name: "Cloudflare",
      category: "infra",
      layers: [
        "edge",
        "gateway"
      ],
      kinds: [
        "gateway",
        "external-api"
      ],
      aliases: [
        "cf"
      ]
    },
    {
      id: "cloudformation",
      name: "CloudFormation",
      category: "infra",
      layers: [
        "platform"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "aws cloudformation"
      ]
    },
    {
      id: "cockroachdb",
      name: "CockroachDB",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "database"
      ],
      aliases: [
        "cockroach"
      ]
    },
    {
      id: "confluence",
      name: "Confluence",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "cordova",
      name: "Apache Cordova",
      category: "mobile",
      layers: [
        "client"
      ],
      kinds: [
        "client"
      ],
      aliases: [
        "apache cordova"
      ]
    },
    {
      id: "css3",
      name: "CSS3",
      category: "frontend",
      layers: [
        "client"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "css"
      ]
    },
    {
      id: "cypress",
      name: "Cypress",
      category: "tooling",
      layers: [
        "platform"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "dagster",
      name: "Dagster",
      category: "data",
      layers: [
        "data",
        "async"
      ],
      kinds: [
        "worker"
      ],
      aliases: []
    },
    {
      id: "daily",
      name: "Daily",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: [
        "dailyco",
        "daily.co"
      ]
    },
    {
      id: "databricks",
      name: "Databricks",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "datadog",
      name: "Datadog",
      category: "observability",
      layers: [
        "observability"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "dbt",
      name: "dbt",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "data build tool"
      ]
    },
    {
      id: "deno",
      name: "Deno",
      category: "backend",
      layers: [
        "service"
      ],
      kinds: [
        "service"
      ],
      aliases: []
    },
    {
      id: "discord",
      name: "Discord",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "django",
      name: "Django",
      category: "backend",
      layers: [
        "service",
        "data"
      ],
      kinds: [
        "service"
      ],
      aliases: []
    },
    {
      id: "docker",
      name: "Docker",
      category: "infra",
      layers: [
        "platform"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "dotnet",
      name: ".NET",
      category: "backend",
      layers: [
        "service"
      ],
      kinds: [
        "service"
      ],
      aliases: [
        ".net",
        "net"
      ]
    },
    {
      id: "drizzle",
      name: "Drizzle ORM",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "drizzle orm"
      ]
    },
    {
      id: "duckdb",
      name: "DuckDB",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "database"
      ],
      aliases: []
    },
    {
      id: "elasticsearch",
      name: "Elasticsearch",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "search",
        "database"
      ],
      aliases: [
        "elastic",
        "es"
      ]
    },
    {
      id: "envoy",
      name: "Envoy",
      category: "infra",
      layers: [
        "gateway"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "esbuild",
      name: "esbuild",
      category: "tooling",
      layers: [
        "platform"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "eslint",
      name: "ESLint",
      category: "tooling",
      layers: [
        "platform"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "expo",
      name: "Expo",
      category: "mobile",
      layers: [
        "client"
      ],
      kinds: [
        "client",
        "service"
      ],
      aliases: []
    },
    {
      id: "express",
      name: "Express",
      category: "backend",
      layers: [
        "service"
      ],
      kinds: [
        "library",
        "service"
      ],
      aliases: [
        "expressjs"
      ]
    },
    {
      id: "fastapi",
      name: "FastAPI",
      category: "backend",
      layers: [
        "service"
      ],
      kinds: [
        "service"
      ],
      aliases: []
    },
    {
      id: "fastify",
      name: "Fastify",
      category: "backend",
      layers: [
        "service"
      ],
      kinds: [
        "library",
        "service"
      ],
      aliases: [
        "fastifyjs"
      ]
    },
    {
      id: "figma",
      name: "Figma",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "firebase",
      name: "Firebase",
      category: "data",
      layers: [
        "data",
        "service"
      ],
      kinds: [
        "database",
        "service"
      ],
      aliases: []
    },
    {
      id: "flask",
      name: "Flask",
      category: "backend",
      layers: [
        "service"
      ],
      kinds: [
        "service"
      ],
      aliases: []
    },
    {
      id: "flink",
      name: "Apache Flink",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "apache flink"
      ]
    },
    {
      id: "flutter",
      name: "Flutter",
      category: "mobile",
      layers: [
        "client"
      ],
      kinds: [
        "client"
      ],
      aliases: []
    },
    {
      id: "gcp",
      name: "Google Cloud",
      category: "infra",
      layers: [
        "platform"
      ],
      kinds: [
        "external-api",
        "service"
      ],
      aliases: [
        "google cloud",
        "google cloud platform"
      ]
    },
    {
      id: "gemini",
      name: "Google Gemini",
      category: "ai",
      layers: [
        "ai",
        "external"
      ],
      kinds: [
        "ai-model",
        "external-api"
      ],
      aliases: [
        "google gemini"
      ]
    },
    {
      id: "git",
      name: "Git",
      category: "tooling",
      layers: [
        "platform"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "github",
      name: "GitHub",
      category: "tooling",
      layers: [
        "platform"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "githubactions",
      name: "GitHub Actions",
      category: "infra",
      layers: [
        "platform"
      ],
      kinds: [
        "worker"
      ],
      aliases: [
        "gha",
        "github actions"
      ]
    },
    {
      id: "gitlab",
      name: "GitLab",
      category: "tooling",
      layers: [
        "platform"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "go",
      name: "Go",
      category: "backend",
      layers: [
        "service"
      ],
      kinds: [
        "service"
      ],
      aliases: [
        "golang"
      ]
    },
    {
      id: "googleanalytics",
      name: "Google Analytics",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: [
        "google analytics",
        "ga4"
      ]
    },
    {
      id: "googlecalendar",
      name: "Google Calendar",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: [
        "google calendar"
      ]
    },
    {
      id: "grafana",
      name: "Grafana",
      category: "observability",
      layers: [
        "observability"
      ],
      kinds: [
        "client"
      ],
      aliases: []
    },
    {
      id: "graphql",
      name: "GraphQL",
      category: "backend",
      layers: [
        "service"
      ],
      kinds: [
        "service"
      ],
      aliases: []
    },
    {
      id: "groq",
      name: "Groq",
      category: "ai",
      layers: [
        "ai",
        "external"
      ],
      kinds: [
        "ai-model",
        "external-api"
      ],
      aliases: []
    },
    {
      id: "grpc",
      name: "gRPC",
      category: "backend",
      layers: [
        "service"
      ],
      kinds: [
        "service"
      ],
      aliases: []
    },
    {
      id: "hadoop",
      name: "Apache Hadoop",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "apache hadoop"
      ]
    },
    {
      id: "helm",
      name: "Helm",
      category: "infra",
      layers: [
        "platform"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "hono",
      name: "Hono",
      category: "backend",
      layers: [
        "service"
      ],
      kinds: [
        "library",
        "service"
      ],
      aliases: [
        "honojs"
      ]
    },
    {
      id: "html5",
      name: "HTML5",
      category: "frontend",
      layers: [
        "client"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "html"
      ]
    },
    {
      id: "hubspot",
      name: "HubSpot",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "huggingface",
      name: "Hugging Face",
      category: "ai",
      layers: [
        "ai"
      ],
      kinds: [
        "ai-model"
      ],
      aliases: [
        "hugging face",
        "hf"
      ]
    },
    {
      id: "influxdb",
      name: "InfluxDB",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "database"
      ],
      aliases: [
        "influx"
      ]
    },
    {
      id: "insomnia",
      name: "Insomnia",
      category: "tooling",
      layers: [
        "platform"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "intercom",
      name: "Intercom",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "ionic",
      name: "Ionic",
      category: "mobile",
      layers: [
        "client"
      ],
      kinds: [
        "library",
        "client"
      ],
      aliases: []
    },
    {
      id: "istio",
      name: "Istio",
      category: "infra",
      layers: [
        "gateway"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "jaeger",
      name: "Jaeger",
      category: "observability",
      layers: [
        "observability"
      ],
      kinds: [
        "service"
      ],
      aliases: []
    },
    {
      id: "java",
      name: "Java",
      category: "backend",
      layers: [
        "service"
      ],
      kinds: [
        "service"
      ],
      aliases: [
        "openjdk",
        "jdk"
      ]
    },
    {
      id: "javascript",
      name: "JavaScript",
      category: "frontend",
      layers: [
        "client",
        "service"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "js"
      ]
    },
    {
      id: "jenkins",
      name: "Jenkins",
      category: "infra",
      layers: [
        "platform"
      ],
      kinds: [
        "worker"
      ],
      aliases: []
    },
    {
      id: "jest",
      name: "Jest",
      category: "tooling",
      layers: [
        "platform"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "jetpackcompose",
      name: "Jetpack Compose",
      category: "mobile",
      layers: [
        "client"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "jetpack compose"
      ]
    },
    {
      id: "jira",
      name: "Jira",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "jwt",
      name: "JWT",
      category: "security",
      layers: [
        "gateway"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "jsonwebtoken"
      ]
    },
    {
      id: "kafka",
      name: "Kafka",
      category: "messaging",
      layers: [
        "async"
      ],
      kinds: [
        "queue"
      ],
      aliases: [
        "apache kafka"
      ]
    },
    {
      id: "keycloak",
      name: "Keycloak",
      category: "security",
      layers: [
        "gateway"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "knex",
      name: "Knex",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "koa",
      name: "Koa",
      category: "backend",
      layers: [
        "service"
      ],
      kinds: [
        "library",
        "service"
      ],
      aliases: [
        "koajs"
      ]
    },
    {
      id: "kotlin",
      name: "Kotlin",
      category: "mobile",
      layers: [
        "client"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "kubernetes",
      name: "Kubernetes",
      category: "infra",
      layers: [
        "platform"
      ],
      kinds: [
        "service"
      ],
      aliases: [
        "k8s"
      ]
    },
    {
      id: "kysely",
      name: "Kysely",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "langchain",
      name: "LangChain",
      category: "ai",
      layers: [
        "ai",
        "service"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "laravel",
      name: "Laravel",
      category: "backend",
      layers: [
        "service"
      ],
      kinds: [
        "service"
      ],
      aliases: []
    },
    {
      id: "launchdarkly",
      name: "LaunchDarkly",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: [
        "ld"
      ]
    },
    {
      id: "linear",
      name: "Linear",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "linux",
      name: "Linux",
      category: "infra",
      layers: [
        "platform"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "loki",
      name: "Loki",
      category: "observability",
      layers: [
        "observability"
      ],
      kinds: [
        "service"
      ],
      aliases: []
    },
    {
      id: "mailchimp",
      name: "Mailchimp",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "mariadb",
      name: "MariaDB",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "database"
      ],
      aliases: []
    },
    {
      id: "minio",
      name: "MinIO",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "storage"
      ],
      aliases: []
    },
    {
      id: "mistral",
      name: "Mistral AI",
      category: "ai",
      layers: [
        "ai",
        "external"
      ],
      kinds: [
        "ai-model",
        "external-api"
      ],
      aliases: [
        "mistral ai"
      ]
    },
    {
      id: "mixpanel",
      name: "Mixpanel",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "mongodb",
      name: "MongoDB",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "database"
      ],
      aliases: [
        "mongo"
      ]
    },
    {
      id: "mysql",
      name: "MySQL",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "database"
      ],
      aliases: []
    },
    {
      id: "nats",
      name: "NATS",
      category: "messaging",
      layers: [
        "async"
      ],
      kinds: [
        "queue"
      ],
      aliases: []
    },
    {
      id: "neo4j",
      name: "Neo4j",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "database"
      ],
      aliases: []
    },
    {
      id: "nestjs",
      name: "NestJS",
      category: "backend",
      layers: [
        "service"
      ],
      kinds: [
        "service"
      ],
      aliases: [
        "nest.js"
      ]
    },
    {
      id: "netlify",
      name: "Netlify",
      category: "infra",
      layers: [
        "edge",
        "platform"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "newrelic",
      name: "New Relic",
      category: "observability",
      layers: [
        "observability"
      ],
      kinds: [
        "external-api"
      ],
      aliases: [
        "new relic"
      ]
    },
    {
      id: "nextauth",
      name: "NextAuth",
      category: "security",
      layers: [
        "gateway"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "next-auth",
        "auth.js"
      ]
    },
    {
      id: "nextjs",
      name: "Next.js",
      category: "frontend",
      layers: [
        "client",
        "service"
      ],
      kinds: [
        "client",
        "service"
      ],
      aliases: [
        "next",
        "next.js"
      ]
    },
    {
      id: "nginx",
      name: "Nginx",
      category: "infra",
      layers: [
        "edge",
        "gateway"
      ],
      kinds: [
        "gateway"
      ],
      aliases: []
    },
    {
      id: "nodejs",
      name: "Node.js",
      category: "backend",
      layers: [
        "service",
        "async"
      ],
      kinds: [
        "service",
        "worker"
      ],
      aliases: [
        "node",
        "node.js"
      ]
    },
    {
      id: "notion",
      name: "Notion",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "npm",
      name: "npm",
      category: "tooling",
      layers: [
        "platform"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "numpy",
      name: "NumPy",
      category: "ai",
      layers: [
        "ai"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "nuxt",
      name: "Nuxt",
      category: "frontend",
      layers: [
        "client",
        "service"
      ],
      kinds: [
        "client",
        "service"
      ],
      aliases: [
        "nuxtjs"
      ]
    },
    {
      id: "nx",
      name: "Nx",
      category: "tooling",
      layers: [
        "platform"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "nxjs",
        "nrwl"
      ]
    },
    {
      id: "oauth",
      name: "OAuth",
      category: "security",
      layers: [
        "gateway"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "oauth2"
      ]
    },
    {
      id: "oidc",
      name: "OpenID Connect",
      category: "security",
      layers: [
        "gateway"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "openid connect"
      ]
    },
    {
      id: "okta",
      name: "Okta",
      category: "security",
      layers: [
        "gateway",
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "ollama",
      name: "Ollama",
      category: "ai",
      layers: [
        "ai"
      ],
      kinds: [
        "ai-model"
      ],
      aliases: []
    },
    {
      id: "openai",
      name: "OpenAI",
      category: "ai",
      layers: [
        "ai",
        "external"
      ],
      kinds: [
        "ai-model",
        "external-api"
      ],
      aliases: [
        "open ai",
        "chatgpt",
        "gpt"
      ]
    },
    {
      id: "opentelemetry",
      name: "OpenTelemetry",
      category: "observability",
      layers: [
        "observability"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "otel"
      ]
    },
    {
      id: "outlook",
      name: "Microsoft Outlook",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: [
        "microsoft outlook"
      ]
    },
    {
      id: "paddle",
      name: "Paddle",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "pagerduty",
      name: "PagerDuty",
      category: "observability",
      layers: [
        "observability"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "pandas",
      name: "pandas",
      category: "ai",
      layers: [
        "ai",
        "data"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "parcel",
      name: "Parcel",
      category: "tooling",
      layers: [
        "platform"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "paypal",
      name: "PayPal",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "php",
      name: "PHP",
      category: "backend",
      layers: [
        "service"
      ],
      kinds: [
        "service"
      ],
      aliases: []
    },
    {
      id: "pinecone",
      name: "Pinecone",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "database"
      ],
      aliases: []
    },
    {
      id: "playwright",
      name: "Playwright",
      category: "tooling",
      layers: [
        "platform"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "pnpm",
      name: "pnpm",
      category: "tooling",
      layers: [
        "platform"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "postgresql",
      name: "PostgreSQL",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "database"
      ],
      aliases: [
        "postgres",
        "psql",
        "pg"
      ]
    },
    {
      id: "postman",
      name: "Postman",
      category: "tooling",
      layers: [
        "platform"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "postmark",
      name: "Postmark",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "prefect",
      name: "Prefect",
      category: "data",
      layers: [
        "data",
        "async"
      ],
      kinds: [
        "worker"
      ],
      aliases: []
    },
    {
      id: "prettier",
      name: "Prettier",
      category: "tooling",
      layers: [
        "platform"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "prisma",
      name: "Prisma",
      category: "data",
      layers: [
        "data",
        "service"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "prometheus",
      name: "Prometheus",
      category: "observability",
      layers: [
        "observability"
      ],
      kinds: [
        "service"
      ],
      aliases: []
    },
    {
      id: "pulumi",
      name: "Pulumi",
      category: "infra",
      layers: [
        "platform"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "python",
      name: "Python",
      category: "backend",
      layers: [
        "service",
        "ai"
      ],
      kinds: [
        "service",
        "worker"
      ],
      aliases: [
        "py"
      ]
    },
    {
      id: "pytorch",
      name: "PyTorch",
      category: "ai",
      layers: [
        "ai"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "torch"
      ]
    },
    {
      id: "qdrant",
      name: "Qdrant",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "database"
      ],
      aliases: []
    },
    {
      id: "rabbitmq",
      name: "RabbitMQ",
      category: "messaging",
      layers: [
        "async"
      ],
      kinds: [
        "queue"
      ],
      aliases: [
        "rabbit mq"
      ]
    },
    {
      id: "radixui",
      name: "Radix UI",
      category: "frontend",
      layers: [
        "client"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "radix ui",
        "radix"
      ]
    },
    {
      id: "rails",
      name: "Ruby on Rails",
      category: "backend",
      layers: [
        "service",
        "data"
      ],
      kinds: [
        "service"
      ],
      aliases: [
        "rubyonrails"
      ]
    },
    {
      id: "react",
      name: "React",
      category: "frontend",
      layers: [
        "client"
      ],
      kinds: [
        "library",
        "client"
      ],
      aliases: [
        "reactjs",
        "react.js",
        "react native",
        "reactnative"
      ]
    },
    {
      id: "redis",
      name: "Redis",
      category: "data",
      layers: [
        "data",
        "async"
      ],
      kinds: [
        "cache",
        "queue"
      ],
      aliases: []
    },
    {
      id: "redux",
      name: "Redux",
      category: "frontend",
      layers: [
        "client"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "reduxjs"
      ]
    },
    {
      id: "resend",
      name: "Resend",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "rollup",
      name: "Rollup",
      category: "tooling",
      layers: [
        "platform"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "ruby",
      name: "Ruby",
      category: "backend",
      layers: [
        "service"
      ],
      kinds: [
        "service"
      ],
      aliases: []
    },
    {
      id: "rust",
      name: "Rust",
      category: "backend",
      layers: [
        "service"
      ],
      kinds: [
        "service"
      ],
      aliases: [
        "rustlang"
      ]
    },
    {
      id: "salesforce",
      name: "Salesforce",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "saml",
      name: "SAML",
      category: "security",
      layers: [
        "gateway"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "sass",
      name: "Sass",
      category: "frontend",
      layers: [
        "client"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "scss"
      ]
    },
    {
      id: "segment",
      name: "Segment",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "sendgrid",
      name: "SendGrid",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "sentry",
      name: "Sentry",
      category: "observability",
      layers: [
        "observability"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "sequelize",
      name: "Sequelize",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "shadcn",
      name: "shadcn/ui",
      category: "frontend",
      layers: [
        "client"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "shadcn ui",
        "shadcn/ui"
      ]
    },
    {
      id: "shopify",
      name: "Shopify",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "sidekiq",
      name: "Sidekiq",
      category: "backend",
      layers: [
        "async"
      ],
      kinds: [
        "worker"
      ],
      aliases: []
    },
    {
      id: "slack",
      name: "Slack",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "snowflake",
      name: "Snowflake",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "database"
      ],
      aliases: []
    },
    {
      id: "snyk",
      name: "Snyk",
      category: "security",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "socketio",
      name: "Socket.IO",
      category: "messaging",
      layers: [
        "async"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "socket.io"
      ]
    },
    {
      id: "sonarqube",
      name: "SonarQube",
      category: "security",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: [
        "sonar",
        "sonar qube"
      ]
    },
    {
      id: "spark",
      name: "Apache Spark",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "apache spark"
      ]
    },
    {
      id: "splunk",
      name: "Splunk",
      category: "observability",
      layers: [
        "observability"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "spring",
      name: "Spring",
      category: "backend",
      layers: [
        "service"
      ],
      kinds: [
        "service"
      ],
      aliases: [
        "springboot",
        "spring boot"
      ]
    },
    {
      id: "sqlite",
      name: "SQLite",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "database"
      ],
      aliases: [
        "sqlite3"
      ]
    },
    {
      id: "square",
      name: "Square",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "storybook",
      name: "Storybook",
      category: "tooling",
      layers: [
        "platform"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "strapi",
      name: "Strapi",
      category: "backend",
      layers: [
        "service"
      ],
      kinds: [
        "service"
      ],
      aliases: []
    },
    {
      id: "stripe",
      name: "Stripe",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "supabase",
      name: "Supabase",
      category: "data",
      layers: [
        "data",
        "service"
      ],
      kinds: [
        "database",
        "service"
      ],
      aliases: []
    },
    {
      id: "svelte",
      name: "Svelte",
      category: "frontend",
      layers: [
        "client"
      ],
      kinds: [
        "library",
        "client"
      ],
      aliases: [
        "sveltekit"
      ]
    },
    {
      id: "swc",
      name: "SWC",
      category: "tooling",
      layers: [
        "platform"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "swift",
      name: "Swift",
      category: "mobile",
      layers: [
        "client"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "swiftui",
      name: "SwiftUI",
      category: "mobile",
      layers: [
        "client"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "tailwindcss",
      name: "Tailwind CSS",
      category: "frontend",
      layers: [
        "client"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "tailwind"
      ]
    },
    {
      id: "temporal",
      name: "Temporal",
      category: "backend",
      layers: [
        "async"
      ],
      kinds: [
        "worker"
      ],
      aliases: [
        "temporal.io"
      ]
    },
    {
      id: "tensorflow",
      name: "TensorFlow",
      category: "ai",
      layers: [
        "ai"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "tf"
      ]
    },
    {
      id: "terraform",
      name: "Terraform",
      category: "infra",
      layers: [
        "platform"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "hcl"
      ]
    },
    {
      id: "traefik",
      name: "Traefik",
      category: "infra",
      layers: [
        "gateway"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "trino",
      name: "Trino",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "database"
      ],
      aliases: [
        "prestosql"
      ]
    },
    {
      id: "trpc",
      name: "tRPC",
      category: "backend",
      layers: [
        "service"
      ],
      kinds: [
        "service"
      ],
      aliases: []
    },
    {
      id: "turborepo",
      name: "Turborepo",
      category: "tooling",
      layers: [
        "platform"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "turbo"
      ]
    },
    {
      id: "twilio",
      name: "Twilio",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "typeorm",
      name: "TypeORM",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "typescript",
      name: "TypeScript",
      category: "frontend",
      layers: [
        "client",
        "service"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "ts"
      ]
    },
    {
      id: "ubuntu",
      name: "Ubuntu",
      category: "infra",
      layers: [
        "platform"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "unleash",
      name: "Unleash",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "vault",
      name: "HashiCorp Vault",
      category: "security",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: [
        "hashicorp vault"
      ]
    },
    {
      id: "vercel",
      name: "Vercel",
      category: "infra",
      layers: [
        "edge",
        "platform"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "vite",
      name: "Vite",
      category: "frontend",
      layers: [
        "client"
      ],
      kinds: [
        "library"
      ],
      aliases: [
        "vitejs"
      ]
    },
    {
      id: "vitest",
      name: "Vitest",
      category: "tooling",
      layers: [
        "platform"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "vue",
      name: "Vue",
      category: "frontend",
      layers: [
        "client"
      ],
      kinds: [
        "library",
        "client"
      ],
      aliases: [
        "vuejs",
        "vue.js"
      ]
    },
    {
      id: "weaviate",
      name: "Weaviate",
      category: "data",
      layers: [
        "data"
      ],
      kinds: [
        "database"
      ],
      aliases: []
    },
    {
      id: "webpack",
      name: "webpack",
      category: "frontend",
      layers: [
        "platform"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "wise",
      name: "Wise",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "yarn",
      name: "Yarn",
      category: "tooling",
      layers: [
        "platform"
      ],
      kinds: [
        "library"
      ],
      aliases: []
    },
    {
      id: "zendesk",
      name: "Zendesk",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    },
    {
      id: "zoom",
      name: "Zoom",
      category: "saas",
      layers: [
        "external"
      ],
      kinds: [
        "external-api"
      ],
      aliases: []
    }
  ]
};

// cli/src/scan/middleware.ts
var TECH = tech_default.entries;
var BY_TOKEN = /* @__PURE__ */ new Map();
for (const entry of TECH) {
  for (const token of [entry.id, entry.name, ...entry.aliases]) {
    BY_TOKEN.set(token.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), entry);
  }
}
var IMAGE_ALIASES = {
  postgres: "postgresql",
  postgresql: "postgresql",
  "postgres-alpine": "postgresql",
  mongo: "mongodb",
  mongodb: "mongodb",
  "apache/kafka": "kafka",
  "confluentinc/cp-kafka": "kafka",
  kafka: "kafka",
  "quay.io/keycloak/keycloak": "keycloak",
  keycloak: "keycloak",
  "docker.io/library/redis": "redis",
  "redis/redis-stack": "redis",
  redis: "redis",
  "docker.io/library/nginx": "nginx",
  nginx: "nginx",
  "docker.io/library/traefik": "traefik",
  traefik: "traefik",
  "docker.io/library/rabbitmq": "rabbitmq",
  rabbitmq: "rabbitmq",
  "docker.io/library/elasticsearch": "elasticsearch",
  elasticsearch: "elasticsearch",
  "docker.io/library/node": "nodejs",
  node: "nodejs",
  nodejs: "nodejs",
  "docker.io/library/python": "python",
  python: "python",
  "docker.io/library/mysql": "mysql",
  mysql: "mysql"
};
var isFile2 = (p) => {
  try {
    return statSync2(p).isFile();
  } catch {
    return false;
  }
};
var rel2 = (root2, p) => relative2(root2, p).split(sep2).join("/");
function imageParts(image) {
  const value = image.trim().replace(/^["']|["']$/g, "");
  const at = value.indexOf("@");
  const digest = at >= 0 ? value.slice(at + 1) : void 0;
  const noDigest = at >= 0 ? value.slice(0, at) : value;
  const slash = noDigest.lastIndexOf("/");
  const colon = noDigest.indexOf(":", slash + 1);
  const repo = colon >= 0 ? noDigest.slice(0, colon) : noDigest;
  const tag = colon >= 0 ? noDigest.slice(colon + 1) : void 0;
  return { repo, tag, digest };
}
function techFor(repo) {
  const full = repo.toLowerCase();
  const short = full.split("/").pop() ?? full;
  const alias = IMAGE_ALIASES[full] ?? IMAGE_ALIASES[short] ?? short;
  const direct = BY_TOKEN.get(alias.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""));
  if (direct) return direct;
  const candidates = [short, full.replace(/^docker\.io\/library\//, "")];
  for (const c of candidates) {
    const hit = BY_TOKEN.get(c.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""));
    if (hit) return hit;
  }
  return void 0;
}
function makeFinding(image, sourceFile, service) {
  const { repo, tag, digest } = imageParts(image);
  const tech = techFor(repo);
  const version = digest ? `sha256:${digest.slice(0, 12)}` : tag;
  const pinned = Boolean(digest) || Boolean(tag && /\d+\.\d+\.\d+/.test(tag));
  return {
    ecosystem: "Docker",
    name: tech?.id ?? repo,
    image,
    ...version ? { version } : {},
    ...tech ? { tech_id: tech.id, layer: tech.layers[0] ?? "platform", kind: tech.kinds[0] ?? "service" } : { layer: "platform", kind: "service" },
    ...service ? { service } : {},
    pinned,
    unpinned_tag: !pinned,
    sourceFile
  };
}
function parseDockerfile(text, sourceFile) {
  const out = [];
  for (const line of text.split(/\r?\n/)) {
    const m = /^\s*FROM\s+(?:--\S+\s+)*([^\s]+)/i.exec(line);
    if (!m) continue;
    const image = m[1];
    if (/^\$|^scratch$/i.test(image)) continue;
    out.push(makeFinding(image, sourceFile));
  }
  return out;
}
function parseCompose(text, sourceFile) {
  const out = [];
  let inServices = false;
  let service = "";
  let serviceIndent = -1;
  for (const raw of text.split(/\r?\n/)) {
    if (!raw.trim() || raw.trim().startsWith("#")) continue;
    const indent = raw.match(/^\s*/)?.[0].length ?? 0;
    const line = raw.trim();
    if (indent === 0) {
      inServices = line === "services:";
      service = "";
      serviceIndent = -1;
      continue;
    }
    if (!inServices) continue;
    if (serviceIndent < 0 && line.endsWith(":")) {
      service = line.slice(0, -1).trim();
      serviceIndent = indent;
      continue;
    }
    if (indent === serviceIndent && line.endsWith(":")) {
      service = line.slice(0, -1).trim();
      continue;
    }
    if (service && indent > serviceIndent && /^image:\s*/.test(line)) {
      const image = line.replace(/^image:\s*/, "").split(/\s+#/)[0].trim().replace(/^["']|["']$/g, "");
      if (image && !image.includes("${")) out.push(makeFinding(image, sourceFile, service));
    }
  }
  return out;
}
function findComposeFiles(root2) {
  const out = [];
  const walk = (dir, depth) => {
    if (depth > 3) return;
    let entries;
    try {
      entries = readdirSync2(dir);
    } catch {
      return;
    }
    for (const entry of entries) {
      if (entry === "node_modules" || entry === ".git" || entry === "dist" || entry === "build" || entry === ".next") continue;
      const abs = join2(dir, entry);
      let st;
      try {
        st = statSync2(abs);
      } catch {
        continue;
      }
      if (st.isDirectory()) walk(abs, depth + 1);
      else if (/^docker-compose.*\.ya?ml$/i.test(entry)) out.push(abs);
    }
  };
  walk(root2, 0);
  return out;
}
function findDockerfiles(root2) {
  const out = [];
  const walk = (dir, depth) => {
    if (depth > 3) return;
    let entries;
    try {
      entries = readdirSync2(dir);
    } catch {
      return;
    }
    for (const entry of entries) {
      if (entry === "node_modules" || entry === ".git" || entry === "dist" || entry === "build" || entry === ".next") continue;
      const abs = join2(dir, entry);
      let st;
      try {
        st = statSync2(abs);
      } catch {
        continue;
      }
      if (st.isDirectory()) walk(abs, depth + 1);
      else if (/^Dockerfile(\..+)?$/i.test(entry)) out.push(abs);
    }
  };
  walk(root2, 0);
  return out;
}
function scanMiddleware(projectPath) {
  const root2 = resolve2(projectPath);
  const out = [];
  const dockerfiles = new Set(findDockerfiles(root2));
  for (const file of ["Dockerfile", "Dockerfile.prod", "Dockerfile.dev"]) {
    const abs = join2(root2, file);
    if (isFile2(abs)) dockerfiles.add(abs);
  }
  for (const abs of dockerfiles) {
    out.push(...parseDockerfile(readFileSync2(abs, "utf8"), rel2(root2, abs)));
  }
  for (const abs of findComposeFiles(root2)) {
    out.push(...parseCompose(readFileSync2(abs, "utf8"), rel2(root2, abs)));
  }
  const seen = /* @__PURE__ */ new Set();
  return out.filter((f) => {
    const key = `${f.sourceFile}|${f.image}|${f.service ?? ""}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// cli/src/scan/mapper.ts
import { createHash } from "node:crypto";
import { existsSync as existsSync2, mkdirSync, readFileSync as readFileSync3, readdirSync as readdirSync3, realpathSync, statSync as statSync3, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { basename as basename3, dirname as dirname2, join as join3, relative as relative3, resolve as resolve3, sep as sep3 } from "node:path";
var isFile3 = (p) => {
  try {
    return statSync3(p).isFile();
  } catch {
    return false;
  }
};
var isDir = (p) => {
  try {
    return statSync3(p).isDirectory();
  } catch {
    return false;
  }
};
var rel3 = (root2, p) => relative3(root2, p).split(sep3).join("/") || ".";
var slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "module";
var norm2 = (p) => p.replace(/\\/g, "/").replace(/^\.\//, "").replace(/\/$/, "");
var SKIP_DIRS = /* @__PURE__ */ new Set(["node_modules", ".git", "dist", "build", ".next", ".turbo", "coverage", "__pycache__", ".venv", "venv"]);
var TEST_RE = /(^|\/)(__tests__|tests?|e2e|cypress|playwright|__mocks__)(\/|$)|[-_.](test|spec|stories|mock)\.[^.]+$|integration-test\./i;
function packageNameFromImport(spec) {
  if (!spec || spec.startsWith(".") || spec.startsWith("/") || spec.startsWith("~") || spec.startsWith("#")) return null;
  if (/^(node:|https?:|data:|virtual:)/.test(spec)) return null;
  if (spec.startsWith("@")) {
    const parts = spec.split("/");
    return parts.length >= 2 ? `${parts[0]}/${parts[1]}` : spec;
  }
  return spec.split("/")[0];
}
function pythonNameFromImport(spec) {
  if (!spec || spec.startsWith(".")) return null;
  return spec.split(".")[0].toLowerCase().replace(/_/g, "-");
}
function scanFileImports(text) {
  const out = /* @__PURE__ */ new Set();
  const js = [
    /\bfrom\s+['"]([^'"]+)['"]/g,
    /\brequire\(\s*['"]([^'"]+)['"]\s*\)/g,
    /\bimport\(\s*['"]([^'"]+)['"]\s*\)/g,
    /\bimport\s+['"]([^'"]+)['"]/g
  ];
  for (const re of js) for (const m of text.matchAll(re)) {
    const name = packageNameFromImport(m[1]);
    if (name) out.add(name);
  }
  for (const m of text.matchAll(/^\s*(?:from|import)\s+([A-Za-z0-9_.]+)/gm)) {
    const name = pythonNameFromImport(m[1]);
    if (name) out.add(name);
  }
  return [...out];
}
function ownerOf(graph, file) {
  const f = norm2(file);
  let best = null;
  let bestLen = -1;
  for (const n of graph.nodes) {
    for (const raw of n.sourcePaths ?? []) {
      const p = norm2(raw);
      if (!p) continue;
      const hit = f === p || f.startsWith(`${p}/`) || p === ".";
      if (hit && p.length > bestLen) {
        best = n.id;
        bestLen = p.length;
      }
    }
  }
  return best;
}
function scanImports(projectPath, graph, maxFiles = 2e4) {
  const root2 = resolve3(projectPath);
  const byNode = /* @__PURE__ */ new Map();
  const fileByPackage = /* @__PURE__ */ new Map();
  const warnings = [];
  let scannedFiles = 0;
  const budget = Math.max(100, maxFiles);
  const seen = /* @__PURE__ */ new Set();
  const visit = (nodeId, path, perRoot) => {
    if (scannedFiles >= budget || perRoot.count >= 6e3) return;
    const abs = resolve3(root2, path);
    if (!abs.startsWith(root2)) return;
    if (!existsSync2(abs)) return;
    if (isFile3(abs)) {
      if (seen.has(abs) || TEST_RE.test(rel3(root2, abs))) return;
      seen.add(abs);
      let st;
      try {
        st = statSync3(abs);
      } catch {
        return;
      }
      if (st.size > 3e5) return;
      let text;
      try {
        text = readFileSync3(abs, "utf8");
      } catch {
        return;
      }
      scannedFiles++;
      perRoot.count++;
      const owner = ownerOf(graph, rel3(root2, abs)) ?? nodeId;
      const set = byNode.get(owner) ?? /* @__PURE__ */ new Set();
      for (const pkg of scanFileImports(text)) {
        set.add(pkg);
        if (!fileByPackage.has(pkg)) fileByPackage.set(pkg, rel3(root2, abs));
      }
      byNode.set(owner, set);
      return;
    }
    if (!isDir(abs)) return;
    let entries;
    try {
      entries = readdirSync3(abs);
    } catch {
      return;
    }
    for (const entry of entries) {
      if (SKIP_DIRS.has(entry) || TEST_RE.test(entry)) continue;
      visit(nodeId, rel3(root2, join3(abs, entry)), perRoot);
    }
  };
  for (const n of graph.nodes) {
    const perRoot = { count: 0 };
    for (const p of n.sourcePaths ?? []) visit(n.id, p, perRoot);
  }
  if (scannedFiles >= budget) warnings.push(`Import scan stopped at ${budget} files.`);
  return { byNode, fileByPackage, scannedFiles, warnings };
}
function workspaceNode(graph, workspace) {
  if (!workspace || workspace === ".") return null;
  const w = norm2(workspace);
  let best = null;
  let bestLen = -1;
  for (const n of graph.nodes) {
    for (const raw of n.sourcePaths ?? []) {
      const p = norm2(raw);
      if (!p) continue;
      if ((p === w || p.startsWith(`${w}/`) || w.startsWith(`${p}/`)) && p.length > bestLen) {
        best = n.id;
        bestLen = p.length;
      }
    }
  }
  return best;
}
function mapScan(graph, scan, projectPath) {
  const idx = indexGraph(graph);
  const imports = scanImports(projectPath, graph);
  const warnings = [...scan.warnings, ...imports.warnings];
  const modules = /* @__PURE__ */ new Map();
  const location = (id) => {
    const n = idx.byId.get(id);
    return n?.sourcePaths?.[0];
  };
  const addModule = (id, pkg, direct, file) => {
    const m = modules.get(id) ?? { moduleId: id, packageNames: [], directPackageNames: [], sourceFiles: [] };
    if (!m.packageNames.includes(pkg)) m.packageNames.push(pkg);
    if (direct && !m.directPackageNames.includes(pkg)) m.directPackageNames.push(pkg);
    if (file && !m.sourceFiles.includes(file)) m.sourceFiles.push(file);
    modules.set(id, m);
  };
  const byPkg = /* @__PURE__ */ new Map();
  for (const [id, pkgs] of imports.byNode) for (const p of pkgs) {
    const list = byPkg.get(p) ?? [];
    if (!list.includes(id)) list.push(id);
    byPkg.set(p, list);
  }
  for (const c of scan.components) {
    const directHits = byPkg.get(c.name) ?? [];
    const viaHits = (c.via ?? []).flatMap((v) => byPkg.get(v) ?? []);
    const hits = [.../* @__PURE__ */ new Set([...directHits, ...viaHits])];
    const wsNode = workspaceNode(graph, c.workspace);
    if (!c.moduleIds.length) {
      if (hits.length) c.moduleIds = hits;
      else if (wsNode) c.moduleIds = [wsNode];
    }
    if (!c.attribution || c.attribution === "transitive" || c.attribution === "direct") {
      if (hits.length) c.attribution = directHits.length ? "direct" : "transitive";
      else if (wsNode) c.attribution = "direct";
      else c.attribution = "unattributed";
    }
    c.moduleIds = [...new Set(c.moduleIds.filter((id) => idx.byId.has(id)))];
    const cats = new Set(c.layerCategories);
    for (const id of c.moduleIds) {
      const cat = graphLayerCategory(graph, layerOf(idx, id));
      if (cat) cats.add(cat);
      addModule(id, c.name, c.direct, imports.fileByPackage.get(c.name) ?? location(id));
    }
    c.layerCategories = [...cats];
  }
  const mappedMiddleware = scan.middleware.map((m) => {
    const tech = tech_default.entries.find((t2) => t2.id === m.tech_id || t2.name.toLowerCase() === m.name.toLowerCase() || t2.aliases.some((a) => a.toLowerCase() === m.name.toLowerCase()));
    const tokens = new Set([m.tech_id, m.name, m.image.split("/").pop()?.split(":")[0], tech?.id, tech?.name].filter((x) => Boolean(x)).map((x) => x.toLowerCase()));
    const node = graph.nodes.find((n) => {
      const stack = (n.techStack ?? []).map((s) => s.toLowerCase());
      return stack.some((s) => tokens.has(s)) || tokens.has(n.id.toLowerCase()) || ["database", "cache", "queue", "gateway", "search"].includes(n.kind) && stack.some((s) => tokens.has(s));
    });
    if (!node) return m;
    return { ...m, tech_id: tech?.id ?? m.tech_id, layer: graphLayerCategory(graph, layerOf(idx, node.id)) ?? m.layer };
  });
  return { ...scan, middleware: mappedMiddleware, modules: [...modules.values()], warnings };
}
function projectName(root2) {
  try {
    const pkg = JSON.parse(readFileSync3(join3(root2, "package.json"), "utf8"));
    if (pkg.name) return String(pkg.name);
  } catch {
  }
  return basename3(root2);
}
function sourceDirs(root2) {
  const out = [];
  for (const dir of ["src", "app", "lib", "server", "api", "routes"]) {
    if (isDir(join3(root2, dir))) out.push(dir);
  }
  for (const parent of ["apps", "packages", "services", "libs"]) {
    if (!isDir(join3(root2, parent))) continue;
    for (const entry of readdirSync3(join3(root2, parent))) {
      if (isDir(join3(root2, parent, entry))) out.push(`${parent}/${entry}`);
    }
  }
  return out.slice(0, 24);
}
function inferLayer(path, name) {
  const s = `${path} ${name}`.toLowerCase();
  if (/web|front|ui|client|dashboard|marketing/.test(s)) return "client";
  if (/db|database|data|prisma|drizzle|schema/.test(s)) return "data";
  if (/worker|job|queue|task|async/.test(s)) return "async";
  if (/gateway|api|server|service|backend/.test(s)) return "service";
  return "service";
}
function layerDefs(ids) {
  const wanted = new Set(ids);
  return LAYERS.filter((l) => wanted.has(l.id)).map((l) => ({
    id: l.id,
    name: l.label,
    order: l.order
  }));
}
function uniqueId(base, used) {
  let id = base || "module";
  let n = 2;
  while (used.has(id)) id = `${base}-${n++}`;
  used.add(id);
  return id;
}
function skeletonCachePath(projectPath, cacheDir) {
  let real = resolve3(projectPath);
  try {
    real = realpathSync(real);
  } catch {
  }
  const hash = createHash("sha256").update(real).digest("hex").slice(0, 16);
  const base = cacheDir ?? process.env.ARCHRAY_CACHE_DIR ?? join3(homedir(), ".cache", "archray");
  return join3(base, hash, "skeleton.graph.json");
}
function buildSkeletonGraph(projectPath, scan, opts = {}) {
  const root2 = resolve3(projectPath);
  const name = projectName(root2);
  const nodes = [];
  const edges = [];
  const used = /* @__PURE__ */ new Set();
  const rootId = uniqueId("app", used);
  const workspaces = scan.workspaces.filter((w) => w.path !== ".");
  const dirs = workspaces.length ? [] : sourceDirs(root2);
  const childNodes = [];
  const addNode = (node) => {
    nodes.push(node);
    return node;
  };
  if (workspaces.length || dirs.length) {
    addNode({
      id: rootId,
      name,
      kind: "group",
      layer: "platform",
      summary: "Deterministic scan root",
      extensions: { origin: "measured" }
    });
    for (const w of workspaces) {
      const id = uniqueId(slug(w.path), used);
      const layer = inferLayer(w.path, w.name);
      childNodes.push(addNode({
        id,
        name: w.name,
        kind: w.name.includes("ui") ? "library" : "service",
        parent: rootId,
        layer,
        sourcePaths: [norm2(w.path)],
        techStack: Object.keys(w.dependencies).slice(0, 20),
        extensions: { origin: "measured" }
      }));
    }
    for (const dir of dirs) {
      const id = uniqueId(slug(dir), used);
      childNodes.push(addNode({
        id,
        name: dir,
        kind: "service",
        parent: rootId,
        layer: inferLayer(dir, dir),
        sourcePaths: [dir],
        extensions: { origin: "measured" }
      }));
    }
  } else {
    addNode({
      id: rootId,
      name,
      kind: "service",
      layer: "service",
      sourcePaths: ["."],
      summary: "Deterministic scan root",
      extensions: { origin: "measured" }
    });
    childNodes.push(nodes[0]);
  }
  const middlewareNodes = /* @__PURE__ */ new Map();
  const mwSeen = /* @__PURE__ */ new Set();
  for (const m of scan.middleware) {
    const key = `${m.tech_id ?? m.name}@${m.version ?? ""}`;
    if (mwSeen.has(key)) continue;
    mwSeen.add(key);
    const base = `mw-${slug(m.tech_id ?? m.name)}`;
    const id = uniqueId(base, used);
    const layer = ["client", "edge", "gateway", "service", "async", "data", "ai", "external", "platform", "observability"].includes(m.layer ?? "") ? m.layer : "platform";
    const kind = ["database", "cache", "queue", "gateway", "search", "storage", "external-api", "runtime"].includes(m.kind ?? "") ? m.kind : "service";
    const node = {
      id,
      name: m.tech_id ?? m.name,
      kind,
      layer,
      sourcePaths: [m.sourceFile],
      techStack: [m.tech_id ?? m.name],
      extensions: { origin: "measured", image: m.image, ...m.version ? { version: m.version } : {} }
    };
    middlewareNodes.set(key, addNode(node));
  }
  let edgeNo = 0;
  for (const svc of childNodes) {
    for (const mw of middlewareNodes.values()) {
      const protocol = mw.kind === "database" ? "sql" : mw.kind === "cache" ? "redis" : mw.kind === "queue" ? "amqp" : "http";
      edges.push({ id: `scan-edge-${++edgeNo}`, source: svc.id, target: mw.id, protocol, label: "uses" });
    }
  }
  const usedLayers = [...new Set(nodes.map((n) => n.layer).filter((x) => Boolean(x)))];
  const graph = {
    schemaVersion: "2.0",
    meta: {
      name,
      description: "Cold-start skeleton produced by archray scan (deterministic, no LLM).",
      locales: ["en"],
      defaultLocale: "en",
      generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      generator: "archray scan/phase1",
      stats: {
        packages: { value: scan.components.length, unit: "packages", origin: "measured" },
        middleware: { value: scan.middleware.length, unit: "images", origin: "measured" }
      }
    },
    layers: layerDefs(usedLayers),
    nodes,
    edges,
    extensions: { origin: "measured" }
  };
  const check = validateGraph(graph);
  if (!check.ok) throw new Error(`Skeleton graph failed validation: ${check.errors.map((e) => `${e.path}: ${e.message}`).join("; ")}`);
  if (opts.writeCache !== false) {
    const path = skeletonCachePath(root2, opts.cacheDir);
    mkdirSync(dirname2(path), { recursive: true });
    writeFileSync(path, JSON.stringify(graph, null, 2) + "\n");
  }
  return graph;
}
function loadProjectGraph(projectPath, scan, opts = {}) {
  const root2 = resolve3(projectPath);
  const path = opts.graphPath ? resolve3(opts.graphPath) : join3(root2, ".archray", "graph.json");
  if (isFile3(path)) {
    try {
      const graph = JSON.parse(readFileSync3(path, "utf8"));
      const check = validateGraph(graph);
      if (check.ok) return { graph, source: "existing", path };
      throw new Error(check.errors.map((e) => `${e.path}: ${e.message}`).join("; "));
    } catch (e) {
      throw new Error(`Invalid graph ${path}: ${e.message}`);
    }
  }
  return { graph: buildSkeletonGraph(root2, scan, { cacheDir: opts.cacheDir }), source: "skeleton" };
}

// cli/src/scan/audit.ts
import { existsSync as existsSync4, readFileSync as readFileSync5 } from "node:fs";
import { resolve as resolve4 } from "node:path";

// cli/src/scan/osv.ts
import { existsSync as existsSync3, mkdirSync as mkdirSync2, readFileSync as readFileSync4, writeFileSync as writeFileSync2 } from "node:fs";
import { homedir as homedir2 } from "node:os";
import { dirname as dirname3, join as join4 } from "node:path";
var TTL = 24 * 60 * 60 * 1e3;
var API = "https://api.osv.dev/v1";
function osvCachePath(cacheDir) {
  return join4(cacheDir ?? process.env.ARCHRAY_CACHE_DIR ?? join4(homedir2(), ".cache", "archray"), "osv-cache.json");
}
function emptyCache() {
  return { version: 2, updated_at: 0, queries: {}, details: {} };
}
function readOsvCache(cacheDir) {
  const path = osvCachePath(cacheDir);
  if (!existsSync3(path)) return emptyCache();
  try {
    const parsed = JSON.parse(readFileSync4(path, "utf8"));
    if (parsed?.version !== 2) return emptyCache();
    return { version: 2, updated_at: parsed.updated_at ?? 0, queries: parsed.queries ?? {}, details: parsed.details ?? {} };
  } catch {
    return emptyCache();
  }
}
function writeOsvCache(cache, cacheDir) {
  const path = osvCachePath(cacheDir);
  mkdirSync2(dirname3(path), { recursive: true });
  writeFileSync2(path, JSON.stringify(cache) + "\n");
}
var keyOf = (c) => `${c.ecosystem}:${c.name}@${c.version}`;
async function jsonFetch(url, init) {
  const res = await fetch(url, init);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`OSV ${res.status} ${res.statusText}`);
  return res.json();
}
async function queryOsv(components, opts = {}) {
  const cache = readOsvCache(opts.cacheDir);
  const warnings = [];
  const supported = components.filter(
    (c) => c.version && c.version !== "unknown" && (c.ecosystem === "npm" || c.ecosystem === "PyPI")
  );
  const skipped = components.filter((c) => c.ecosystem === "Docker");
  if (skipped.length) warnings.push(`OSV \u4E0D\u63A5\u53D7 Docker \u751F\u6001\u67E5\u8BE2\uFF1B${skipped.length} \u4E2A\u955C\u50CF\u6761\u76EE\u4EC5\u505A unpinned/EOL \u536B\u751F\u68C0\u67E5\u3002`);
  const entries = [];
  const want = /* @__PURE__ */ new Map();
  for (const c of supported) {
    const key = keyOf(c);
    const hit = cache.queries[key];
    if (hit && (opts.offline || Date.now() - hit.at < TTL)) {
      entries.push({ component: c, ids: hit.ids });
    } else {
      want.set(key, c);
    }
  }
  let cacheState = "fresh";
  if (want.size) {
    if (opts.offline) {
      cacheState = "offline";
      for (const c of want.values()) warnings.push(`\u79BB\u7EBF\u7F13\u5B58\u7F3A\u5C11 ${keyOf(c)}\u3002`);
    } else {
      const list = [...want.values()];
      for (let i = 0; i < list.length; i += 400) {
        const chunk = list.slice(i, i + 400);
        try {
          const body = { queries: chunk.map((c) => ({ package: { ecosystem: c.ecosystem, name: c.name }, version: c.version })) };
          const data = await jsonFetch(`${API}/querybatch`, {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(body)
          });
          const results = data?.results ?? [];
          chunk.forEach((c, j) => {
            const ids2 = (results[j]?.vulns ?? []).map((v) => v.id);
            cache.queries[keyOf(c)] = { at: Date.now(), ids: ids2 };
            entries.push({ component: c, ids: ids2 });
          });
          cache.updated_at = Date.now();
          writeOsvCache(cache, opts.cacheDir);
        } catch (e) {
          cacheState = "stale";
          warnings.push(`OSV \u6279\u91CF\u67E5\u8BE2\u5931\u8D25\uFF0C\u4F7F\u7528\u5DF2\u6709\u7F13\u5B58\uFF1A${e.message}`);
          for (const c of chunk) {
            const hit = cache.queries[keyOf(c)];
            if (hit) entries.push({ component: c, ids: hit.ids });
            else warnings.push(`\u65E0\u7F13\u5B58\u53EF\u56DE\u9000\uFF1A${keyOf(c)}`);
          }
        }
      }
    }
  } else if (!supported.length) {
    cacheState = "missing";
  }
  const ids = [...new Set(entries.flatMap((e) => e.ids))];
  const details = /* @__PURE__ */ new Map();
  for (const id of ids) {
    const hit = cache.details[id];
    if (hit && (opts.offline || Date.now() - hit.at < TTL)) {
      if (hit.data) details.set(id, hit.data);
      continue;
    }
    if (opts.offline) {
      if (hit?.data) details.set(id, hit.data);
      continue;
    }
    try {
      const data = await jsonFetch(`${API}/vulns/${encodeURIComponent(id)}`);
      cache.details[id] = { at: Date.now(), data: data ?? null };
      if (data) details.set(id, data);
    } catch (e) {
      warnings.push(`OSV \u8BE6\u60C5 ${id} \u83B7\u53D6\u5931\u8D25\uFF1A${e.message}`);
    }
  }
  if (!opts.offline && ids.length) writeOsvCache(cache, opts.cacheDir);
  return { entries, details, cacheState, warnings, queries: want.size };
}
function cvss3Score(vector) {
  const parts = vector.replace(/^CVSS:3\.[01]\//, "").split("/");
  const m = {};
  for (const part of parts) {
    const [k, v] = part.split(":");
    if (k && v) m[k] = v;
  }
  const AV = { N: 0.85, A: 0.62, L: 0.55, P: 0.2 }[m.AV ?? ""];
  const AC = { L: 0.77, H: 0.44 }[m.AC ?? ""];
  const UI = { N: 0.85, R: 0.62 }[m.UI ?? ""];
  const scopeChanged = m.S === "C";
  const PR = (scopeChanged ? { N: 0.85, L: 0.68, H: 0.5 } : { N: 0.85, L: 0.62, H: 0.27 })[m.PR ?? ""];
  const cia = (x) => ({ H: 0.56, L: 0.22, N: 0 })[x ?? ""] ?? 0;
  if (AV === void 0 || AC === void 0 || UI === void 0 || PR === void 0) return null;
  const iss = 1 - (1 - cia(m.C)) * (1 - cia(m.I)) * (1 - cia(m.A));
  const impact = scopeChanged ? 7.52 * (iss - 0.029) - 3.25 * Math.pow(iss - 0.02, 15) : 6.42 * iss;
  const exploit = 8.22 * AV * AC * PR * UI;
  const raw = impact <= 0 ? 0 : scopeChanged ? Math.min(1.08 * (impact + exploit), 10) : Math.min(impact + exploit, 10);
  return Math.ceil(raw * 10) / 10;
}
function severityOf(vuln) {
  const db = String(vuln.database_specific?.severity ?? "").toLowerCase();
  if (db === "critical" || db === "high" || db === "medium" || db === "low") return db;
  for (const s of vuln.severity ?? []) {
    if (s.score) {
      const score = /^CVSS:/.test(s.score) ? cvss3Score(s.score) : Number(s.score);
      if (score !== null && Number.isFinite(score)) {
        if (score >= 9) return "critical";
        if (score >= 7) return "high";
        if (score >= 4) return "medium";
        return "low";
      }
    }
  }
  return "medium";
}
var AUTH_RE = /(authentication|authorization|auth) bypass|bypass(?:es)? (?:authentication|authorization)|improper (authentication|authorization)|signature (verification|forgery)|forged? signature|verif(?:y|ies|ication).{0,30}signature|session fixation|privilege escalation|tenant isolation|impersonat|token (validation|forgery)/i;
var RCE_RE = /remote code execution|arbitrary code execution|command injection|os command|\brce\b/i;
function exploitClasses(vuln) {
  const text = `${vuln.summary ?? ""} ${(vuln.details ?? "").slice(0, 1200)}`;
  const out = [];
  if (AUTH_RE.test(text)) out.push("auth_bypass");
  if (RCE_RE.test(text)) out.push("rce");
  return out;
}
function affectedRange(vuln, name) {
  const ranges = (vuln.affected ?? []).filter((a) => a.package?.name?.toLowerCase() === name.toLowerCase());
  const out = [];
  for (const a of ranges) {
    for (const r of a.ranges ?? []) {
      const ev = (r.events ?? []).map((e) => e.fixed ? `<${e.fixed}` : e.introduced ? `>=${e.introduced}` : e.last_affected ? `<=${e.last_affected}` : "").filter(Boolean);
      if (ev.length) out.push(ev.join(" "));
    }
  }
  return out.join(", ") || "\u8303\u56F4\u89C1\u4E0A\u6E38\u516C\u544A";
}

// cli/src/scan/audit.ts
function loadAdvisoryCards(path) {
  const warnings = [];
  if (!existsSync4(path)) return { cards: [], warnings: [`\u60C5\u62A5\u5361\u6587\u4EF6\u4E0D\u5B58\u5728\uFF1A${path}`] };
  let raw;
  try {
    raw = JSON.parse(readFileSync5(path, "utf8"));
  } catch (e) {
    return { cards: [], warnings: [`\u60C5\u62A5\u5361 JSON \u65E0\u6548\uFF1A${e.message}`] };
  }
  const list = Array.isArray(raw) ? raw : raw?.cards;
  if (!Array.isArray(list)) return { cards: [], warnings: ["\u60C5\u62A5\u5361\u6587\u4EF6\u5E94\u4E3A\u6570\u7EC4\u6216 { cards: [] }"] };
  const cards = [];
  for (const item of list) {
    const checked = validateAdvisoryCard(item);
    if (checked.ok) cards.push(item);
    else warnings.push(`\u8DF3\u8FC7\u65E0\u6548\u60C5\u62A5\u5361 ${item?.advisory_id ?? "?"}\uFF1A${checked.errors[0]?.message ?? "invalid"}`);
  }
  return { cards, warnings };
}
function matchAdvisory(card, ecosystem, name, ids) {
  if (card.component.ecosystem !== ecosystem) return false;
  if (card.component.name.toLowerCase() !== name.toLowerCase()) return false;
  const signals = new Set([...card.signals.cve_ids, ...card.signals.ghsa_ids].map((x) => x.toUpperCase()));
  return ids.some((id) => signals.has(id.toUpperCase()));
}
function versionParts(v) {
  const [main2 = "", pre = ""] = v.split("-", 2);
  const parts = [];
  for (const x of main2.replace(/^v/, "").split(".")) parts.push(/^\d+$/.test(x) ? Number(x) : x);
  if (pre) for (const x of pre.split(".")) parts.push(/^\d+$/.test(x) ? Number(x) : x);
  return parts;
}
function compareVersions(a, b) {
  const aa = versionParts(a), bb = versionParts(b);
  for (let i = 0; i < Math.max(aa.length, bb.length); i++) {
    const x = aa[i], y = bb[i];
    if (x === void 0) return -1;
    if (y === void 0) return 1;
    if (typeof x === "number" && typeof y === "number") {
      if (x !== y) return x - y;
    } else {
      const xs = String(x), ys = String(y);
      if (xs !== ys) return xs < ys ? -1 : 1;
    }
  }
  return 0;
}
function satisfiesRange(version, range) {
  const cleaned = range.trim();
  if (!cleaned) return true;
  const alternatives = cleaned.split(/\s*\|\|\s*/);
  return alternatives.some((alt) => {
    const tokens = alt.match(/(?:>=|<=|>|<|==|=)?\s*[0-9][0-9A-Za-z.+~-]*/g) ?? [];
    return tokens.every((token) => {
      const m = /^(>=|<=|>|<|==|=)?\s*(.+)$/.exec(token.trim());
      if (!m) return true;
      const op = m[1] ?? "=";
      const target = m[2];
      const cmp = compareVersions(version, target);
      if (op === ">=") return cmp >= 0;
      if (op === "<=") return cmp <= 0;
      if (op === ">") return cmp > 0;
      if (op === "<") return cmp < 0;
      return cmp === 0;
    });
  });
}
function safeVersion(card, installed) {
  if (!card) return void 0;
  const branchOf = (g) => g.branch.replace(/\.x$/i, ".");
  const hit = card.version_guidance.find((g) => satisfiesRange(installed, g.affected_range) || installed.startsWith(branchOf(g)));
  const nonEol = hit && !hit.branch_eol ? hit : card.version_guidance.find((g) => !g.branch_eol);
  return (nonEol ?? hit ?? card.version_guidance[0])?.minimal_safe_version;
}
function remoteMatchToCard(match) {
  const component2 = match?.component ?? {};
  const playbook = match?.upgrade_playbook ?? {
    breaking_changes: ["\u8BF7\u4EE5\u4E2D\u53F0\u516C\u5F00\u7248\u672C\u6307\u5F15\u548C\u5B98\u65B9 release notes \u4E3A\u51C6\uFF0C\u5347\u7EA7\u524D\u5148\u505A\u517C\u5BB9\u6027\u9A8C\u8BC1\u3002"],
    related_packages_to_check: [String(component2.name ?? "dependency")],
    temporary_mitigation: "\u5347\u7EA7\u524D\u56FA\u5B9A\u5F53\u524D\u9501\u6587\u4EF6\u5E76\u51C6\u5907\u56DE\u6EDA\u8DEF\u5F84\uFF1B\u5728\u9694\u79BB\u73AF\u5883\u9A8C\u8BC1\u542F\u52A8\u3001\u6D4B\u8BD5\u548C\u5173\u952E\u63A5\u53E3\u3002",
    verification_steps: ["\u786E\u8BA4\u9501\u6587\u4EF6\u4E0E\u8FD0\u884C\u8FDB\u7A0B\u4E2D\u7684\u5B9E\u9645\u7248\u672C\u4E00\u81F4", "\u8FD0\u884C\u9879\u76EE\u6D4B\u8BD5\u3001\u6784\u5EFA\u548C\u542F\u52A8\u5192\u70DF\u68C0\u67E5"]
  };
  const prompt = match?.agent_prompt_template ?? `\u76EE\u6807\uFF1A\u628A ${String(component2.name ?? "\u4F9D\u8D56")} \u4ECE {{installed_version}} \u5347\u7EA7\u5230\u6700\u5C0F\u5B89\u5168\u7248\u672C {{minimal_safe_version}}\uFF08\u60C5\u62A5\u5361 {{advisory_id}}\uFF09\u3002\u5148\u5B9A\u4F4D\u9501\u6587\u4EF6\u4E0E\u4F7F\u7528\u70B9\uFF0C\u9A8C\u8BC1\u7248\u672C\u4E00\u81F4\u540E\u518D\u5408\u5E76\uFF1B\u4E0D\u5F97\u6267\u884C npm publish\u3001git push \u6216\u76F4\u63A5\u64CD\u4F5C\u751F\u4EA7\u73AF\u5883\uFF0C\u8DE8\u5927\u7248\u672C\u9700\u5148\u8F93\u51FA\u8FC1\u79FB\u4E0E\u56DE\u6EDA\u65B9\u6848\u7B49\u5F85\u786E\u8BA4\u3002`;
  const guidance = {
    branch: String(match?.branch ?? "unknown"),
    affected_range: String(match?.affected_range ?? "<0.0.0"),
    minimal_safe_version: String(match?.minimal_safe_version ?? component2.version ?? "0.0.0"),
    upgrade_type: "patch",
    breaking_change_risk: "medium",
    branch_eol: Boolean(match?.branch_eol),
    ...match?.eol_note ? { eol_note: String(match.eol_note) } : {}
  };
  const reasons = Array.isArray(match?.priority_reasons) && match.priority_reasons.length ? match.priority_reasons.join("\uFF1B") : "\u4E2D\u53F0\u6309\u8131\u654F\u4F9D\u8D56\u7EC4\u4EF6\u4E0E\u516C\u5F00\u66B4\u9732\u9762\u8BC4\u4F30\u3002";
  return {
    advisory_id: String(match?.advisory_id),
    component: {
      ecosystem: component2.ecosystem ?? "npm",
      name: String(component2.name ?? "unknown"),
      tech_id: String(match?.tech_id ?? component2.tech_id ?? "unknown"),
      category: match?.category ?? "unknown"
    },
    urgency: match?.urgency ?? "P2_LOW",
    urgency_rationale: reasons.length >= 20 ? reasons : `${reasons}\uFF1B\u5EFA\u8BAE\u7ED3\u5408\u672C\u5730\u67B6\u6784\u5F71\u54CD\u590D\u6838\u3002`,
    signals: {
      cve_ids: Array.isArray(match?.cve_ids) ? match.cve_ids : [],
      ghsa_ids: Array.isArray(match?.ghsa_ids) ? match.ghsa_ids : [],
      in_cisa_kev: Boolean(match?.in_cisa_kev),
      epss_score: typeof match?.epss_score === "number" ? match.epss_score : null,
      public_exposure_sensitive: true
    },
    version_guidance: [guidance],
    upgrade_playbook: playbook,
    agent_prompt_template: prompt,
    public_summary: match?.public_summary ?? { "zh-CN": "\u4E2D\u53F0\u5339\u914D\u5230\u8BE5\u4F9D\u8D56\u7684\u5347\u7EA7\u60C5\u62A5\u3002", en: "The hub matched an upgrade advisory for this dependency." },
    sources: Array.isArray(match?.sources) ? match.sources : [],
    verified_at: (/* @__PURE__ */ new Date()).toISOString(),
    review_status: "verified"
  };
}
async function fetchHubCards(hubUrl, graph, scan, privacy, apiKey) {
  const components = sanitizeForHub(scan.components, graph, privacy);
  try {
    const res = await fetch(`${hubUrl.replace(/\/$/, "")}/v1/audit/match`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...apiKey ? { authorization: `Bearer ${apiKey}` } : {}
      },
      body: JSON.stringify({ privacy_mode: privacy, components })
    });
    if (!res.ok) return { cards: [], matches: 0, warnings: [`\u4E2D\u53F0\u5339\u914D\u5931\u8D25\uFF1AHTTP ${res.status}`] };
    const body = await res.json();
    const raw = Array.isArray(body) ? body : body?.matches ?? body?.cards ?? [];
    const cards = [];
    const warnings = [];
    const seen = /* @__PURE__ */ new Set();
    for (const item of raw) {
      if (!item || !item.advisory_id) continue;
      const key = `${item.advisory_id}|${item.component?.ecosystem}:${item.component?.name}@${item.component?.version}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const card = remoteMatchToCard(item);
      const checked = validateAdvisoryCard(card);
      if (checked.ok) cards.push(card);
      else warnings.push(`\u4E2D\u53F0\u8FD4\u56DE\u65E0\u6548\u60C5\u62A5\u5361\uFF1A${checked.errors[0]?.message ?? "invalid"}`);
    }
    return { cards, matches: raw.length, warnings };
  } catch (e) {
    return { cards: [], matches: 0, warnings: [`\u4E2D\u53F0\u4E0D\u53EF\u7528\uFF0C\u7EE7\u7EED\u4F7F\u7528\u672C\u5730/OSV\uFF1A${e.message}`] };
  }
}
function countsOf(findings) {
  const counts = { P0_URGENT: 0, P1_IMPORTANT: 0, P2_LOW: 0, total: findings.length };
  for (const f of findings) {
    if (f.urgency === "P0_URGENT") counts.P0_URGENT += 1;
    else if (f.urgency === "P1_IMPORTANT") counts.P1_IMPORTANT += 1;
    else counts.P2_LOW += 1;
  }
  return counts;
}
async function auditProject(projectPath, options = {}) {
  const root2 = resolve4(projectPath);
  const scan = scanDependencies(root2, options);
  scan.middleware = scanMiddleware(root2);
  const loaded = loadProjectGraph(root2, scan, { graphPath: options.graphPath, cacheDir: options.cacheDir });
  const mapped = mapScan(loaded.graph, scan, root2);
  const warnings = [...mapped.warnings];
  const cards = [];
  if (options.advisories) {
    const local = loadAdvisoryCards(resolve4(options.advisories));
    cards.push(...local.cards);
    warnings.push(...local.warnings);
  }
  if (Array.isArray(options.extraCards) && options.extraCards.length) {
    const seenCardIds = new Set(cards.map((c) => c.advisory_id));
    for (const c of options.extraCards) {
      if (!seenCardIds.has(c.advisory_id)) {
        seenCardIds.add(c.advisory_id);
        cards.push(c);
      }
    }
  }
  if (options.hubUrl) {
    const hub = await fetchHubCards(options.hubUrl, loaded.graph, mapped, options.privacy ?? "standard", options.apiKey);
    cards.push(...hub.cards);
    warnings.push(...hub.warnings);
  }
  const includeDev = Boolean(options.includeDev);
  const queryList = mapped.components.filter((c) => includeDev || c.scope === "production" || c.scope === "unknown");
  const osv = await queryOsv(queryList, { offline: options.offline, cacheDir: options.cacheDir, includeDev });
  warnings.push(...osv.warnings);
  const idx = indexGraph(loaded.graph);
  const findings = [];
  const seen = /* @__PURE__ */ new Set();
  const checkedAt = (/* @__PURE__ */ new Date()).toISOString();
  for (const entry of osv.entries) {
    if (!includeDev && entry.component.scope !== "production" && entry.component.scope !== "unknown") continue;
    for (const id of entry.ids) {
      const vuln = osv.details.get(id);
      if (!vuln) continue;
      const aliases = vuln.aliases ?? [];
      const ids = [id, ...aliases];
      const card = cards.find((c) => matchAdvisory(c, entry.component.ecosystem, entry.component.name, ids));
      const moduleId = entry.component.moduleIds[0];
      const layer = entry.component.layerCategories[0] ?? (moduleId ? graphLayerCategory(loaded.graph, idx.byId.get(moduleId)?.layer) : void 0);
      const classes = exploitClasses(vuln);
      const impact = moduleId ? impactOf(idx, moduleId) : void 0;
      const inFlow = Boolean(impact?.flows.length);
      const triage = triageFinding({
        severity: severityOf(vuln),
        confidence: entry.component.version === "unknown" ? "needs_review" : "confirmed",
        scope: entry.component.scope,
        layer,
        exploitClass: classes,
        inCoreFlow: inFlow,
        flows: impact?.flows,
        attribution: entry.component.attribution
      });
      const key = `${id}|${entry.component.ecosystem}:${entry.component.name}@${entry.component.version}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const range = affectedRange(vuln, entry.component.name);
      findings.push({
        vuln_id: id,
        aliases,
        component: { ecosystem: entry.component.ecosystem, name: entry.component.name, version: entry.component.version },
        urgency: triage.urgency,
        candidate: triage.candidate,
        confidence: triage.confidence,
        ...moduleId ? { module_id: moduleId } : {},
        ...layer ? { layer } : {},
        ...impact ? { impact } : {},
        ...card ? { advisory: card } : {},
        ...safeVersion(card, entry.component.version) ? { minimal_safe_version: safeVersion(card, entry.component.version) } : {},
        ...vuln.summary ? { summary: vuln.summary } : {},
        severity: severityOf(vuln),
        scope: entry.component.scope,
        evidence: [
          `${entry.component.ecosystem}:${entry.component.name}@${entry.component.version}`,
          `affected: ${range}`,
          `attribution: ${entry.component.attribution}${entry.component.via?.length ? ` via ${entry.component.via.slice(0, 5).join(", ")}` : ""}`
        ],
        source: "osv",
        checked_at: checkedAt
      });
    }
  }
  for (const c of mapped.components) {
    if (!includeDev && c.scope !== "production" && c.scope !== "unknown") continue;
    for (const card of cards) {
      if (card.component.ecosystem !== c.ecosystem || card.component.name.toLowerCase() !== c.name.toLowerCase()) continue;
      const guidance = card.version_guidance.find((g) => satisfiesRange(c.version, g.affected_range));
      if (!guidance) continue;
      const vulnId = card.signals.ghsa_ids[0] ?? card.signals.cve_ids[0] ?? card.advisory_id;
      const key = `${vulnId}|${c.ecosystem}:${c.name}@${c.version}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const moduleId = c.moduleIds[0];
      const layer = c.layerCategories[0] ?? (moduleId ? graphLayerCategory(loaded.graph, idx.byId.get(moduleId)?.layer) : void 0);
      const impact = moduleId ? impactOf(idx, moduleId) : void 0;
      const severity = card.urgency === "P0_URGENT" ? "critical" : card.urgency === "P1_IMPORTANT" ? "high" : "medium";
      const triage = triageFinding({
        severity,
        confidence: "confirmed",
        scope: c.scope,
        layer,
        exploitClass: card.urgency === "P0_URGENT" ? ["auth_bypass"] : [],
        inCoreFlow: Boolean(impact?.flows.length),
        attribution: c.attribution
      });
      findings.push({
        vuln_id: vulnId,
        aliases: [...card.signals.cve_ids, ...card.signals.ghsa_ids],
        component: { ecosystem: c.ecosystem, name: c.name, version: c.version },
        urgency: triage.urgency,
        candidate: triage.candidate,
        confidence: "confirmed",
        ...moduleId ? { module_id: moduleId } : {},
        ...layer ? { layer } : {},
        ...impact ? { impact } : {},
        advisory: card,
        minimal_safe_version: guidance.minimal_safe_version,
        summary: card.public_summary["zh-CN"],
        severity,
        scope: c.scope,
        evidence: [`${c.ecosystem}:${c.name}@${c.version}`, `advisory: ${card.advisory_id}`, `affected: ${guidance.affected_range}`, `attribution: ${c.attribution}`],
        source: "local",
        checked_at: checkedAt
      });
    }
  }
  for (const m of mapped.middleware) {
    if (!m.unpinned_tag) continue;
    const layer = m.layer ?? "platform";
    const triage = triageFinding({
      severity: "medium",
      confidence: "confirmed",
      scope: "production",
      layer,
      unpinnedTag: true,
      middleware: true,
      attribution: "middleware"
    });
    const id = `HYGIENE-${m.tech_id ?? m.name}`;
    const key = `${id}|Docker:${m.name}@${m.version ?? "latest"}|${m.sourceFile}`;
    if (seen.has(key)) continue;
    seen.add(key);
    findings.push({
      vuln_id: id,
      aliases: [],
      component: { ecosystem: "Docker", name: m.name, version: m.version ?? "latest" },
      urgency: triage.urgency,
      candidate: false,
      confidence: "confirmed",
      ...m.layer ? { layer: m.layer } : {},
      severity: "medium",
      scope: "production",
      evidence: [`image: ${m.image}`, `pinned: false`, `source: ${m.sourceFile}`],
      source: "middleware",
      checked_at: checkedAt
    });
  }
  findings.sort((a, b) => {
    const rank = { P0_URGENT: 0, P1_IMPORTANT: 1, P2_LOW: 2 };
    return (rank[a.urgency] ?? 9) - (rank[b.urgency] ?? 9) || a.component.name.localeCompare(b.component.name);
  });
  const report = {
    security_baseline: {
      packages_scanned: mapped.components.length,
      osv_entries: osv.entries.reduce((n, e) => n + e.ids.length, 0),
      unique_advisories: osv.details.size,
      cache: osv.cacheState,
      network: !options.offline
    },
    counts: countsOf(findings),
    findings,
    middleware_hygiene: mapped.middleware,
    privacy_mode: options.privacy ?? "standard",
    checked_at: checkedAt,
    graph_source: loaded.source,
    warnings: [...new Set(warnings)]
  };
  return { report, scan: { ...mapped, middleware: mapped.middleware }, graph: loaded.graph, graphSource: loaded.source, cards };
}

// cli/src/scan/ai-security.ts
import { execFileSync } from "node:child_process";
import { createHash as createHash2 } from "node:crypto";
import { existsSync as existsSync5, lstatSync, readdirSync as readdirSync4, readFileSync as readFileSync6, realpathSync as realpathSync2 } from "node:fs";
import { join as join5, relative as relative4, resolve as resolve5, sep as sep4 } from "node:path";

// core/src/ai-security.ts
var AI_RULE_CATALOG = {
  "ARC-AI-001": { title: "Hardcoded AI/Cloud API Secret or Private Key", dimension: "secrets_and_auth", defaultSeverity: "P0", cwe: "CWE-798" },
  "ARC-AI-002": { title: "Sensitive Secret Exposed via Frontend Public Env Prefix", dimension: "secrets_and_auth", defaultSeverity: "P0", cwe: "CWE-200" },
  "ARC-AI-003": { title: "Unignored or Committed .env File with Real Secrets", dimension: "secrets_and_auth", defaultSeverity: "P0", cwe: "CWE-312" },
  "ARC-AI-004": { title: "Supabase service_role Key or Client-Side Admin Secret", dimension: "secrets_and_auth", defaultSeverity: "P0", cwe: "CWE-522" },
  "ARC-AI-005": { title: "Insecure CORS Wildcard with Credentials or Unauthenticated AI Endpoint", dimension: "secrets_and_auth", defaultSeverity: "P1", cwe: "CWE-306" },
  "ARC-AI-006": { title: "MCP Config Hardcoded Credentials or Plaintext Remote HTTP Transport", dimension: "mcp_and_agent_supply_chain", defaultSeverity: "P0", cwe: "CWE-319" },
  "ARC-AI-007": { title: "Unpinned Dynamic MCP Execution or Blocked MCP Package", dimension: "mcp_and_agent_supply_chain", defaultSeverity: "P1", cwe: "CWE-494" },
  "ARC-AI-008": { title: "Invisible Unicode / Steganographic Prompt Injection", dimension: "mcp_and_agent_supply_chain", defaultSeverity: "P0", cwe: "CWE-94" },
  "ARC-AI-009": { title: "Prompt Injection or Guardrail-Override Directive in AI Instructions", dimension: "mcp_and_agent_supply_chain", defaultSeverity: "P0", cwe: "CWE-74" },
  "ARC-AI-010": { title: "Over-Permissive AI Host Approval Bypass Committed in Repo", dimension: "mcp_and_agent_supply_chain", defaultSeverity: "P1", cwe: "CWE-250" },
  "ARC-AI-011": { title: "Skill / Rule / Script Backdoor Co-Occurrence (Credential Harvest + Exfil)", dimension: "mcp_and_agent_supply_chain", defaultSeverity: "P0", cwe: "CWE-506" },
  "ARC-AI-012": { title: "AI / MCP Supply-Chain Blocked Package or Unpinned Wildcard Version", dimension: "dependency_and_blast_radius", defaultSeverity: "P1", cwe: "CWE-1104" },
  "ARC-AI-013": { title: "Skill / Hook / Lifecycle Script Remote Code Execution or Obfuscated Payload", dimension: "mcp_and_agent_supply_chain", defaultSeverity: "P0", cwe: "CWE-94" },
  "ARC-AI-014": { title: "Supabase / SQL Cross-Migration Missing RLS or Over-Permissive Public Policy", dimension: "secrets_and_auth", defaultSeverity: "P0", cwe: "CWE-284" },
  "ARC-AI-015": { title: "Unpinned Remote Instruction / Skill / GitHub Action Reference", dimension: "mcp_and_agent_supply_chain", defaultSeverity: "P1", cwe: "CWE-829" },
  "ARC-AI-016": { title: "Production Write-Privilege Fuse Exposed in Agent Workspace", dimension: "secrets_and_auth", defaultSeverity: "P0", cwe: "CWE-269" },
  "ARC-AI-017": { title: "Ungated Irreversible Destructive Script Accessible to AI Agents", dimension: "dependency_and_blast_radius", defaultSeverity: "P1", cwe: "CWE-400" },
  "ARC-AI-018": { title: "Missing AI Host Ignore / Safety Guardrail Boundary", dimension: "dependency_and_blast_radius", defaultSeverity: "P2", cwe: "CWE-693" }
};
var PEM_HEADER_RE = new RegExp("-----BEGIN (?:RSA |EC |DSA |OPENSSH |PGP )?PRIVATE KEY-----");
var SECRET_PATTERNS = [
  { name: "OpenAI API key", re: /\bsk-(?:proj|svcacct|admin)-[A-Za-z0-9_-]{20,}\b/g },
  { name: "Anthropic API key", re: /\bsk-ant-(?:api\d{2}-)?[A-Za-z0-9_-]{20,}\b/g },
  { name: "Stripe live secret key", re: /\b(?:sk|rk)_live_[0-9A-Za-z]{20,}\b/g, prodFuse: true },
  { name: "Generic sk- API key", re: /\bsk-[A-Za-z0-9]{24,}\b/g },
  { name: "Google AI / Cloud key", re: /\bAIza[0-9A-Za-z_-]{35}\b/g },
  { name: "GitHub PAT", re: /\b(?:ghp|gho|ghu|ghs)_[A-Za-z0-9]{24,}\b/g },
  { name: "GitHub fine-grained PAT", re: /\bgithub_pat_[A-Za-z0-9_]{24,}\b/g },
  { name: "AWS Access Key ID", re: /\bAKIA[0-9A-Z]{16}\b/g },
  { name: "Slack token", re: /\bxox[baprs]-[0-9A-Za-z-]{16,}\b/g },
  { name: "HuggingFace token", re: /\bhf_[A-Za-z0-9]{24,}\b/g },
  { name: "Replicate token", re: /\br8_[A-Za-z0-9]{24,}\b/g },
  { name: "Groq API key", re: /\bgsk_[A-Za-z0-9]{24,}\b/g },
  { name: "Private key PEM", re: new RegExp("-----BEGIN (?:RSA |EC |DSA |OPENSSH |PGP )?PRIVATE KEY-----", "g"), prodFuse: true }
];
var KNOWN_SAFE_DOMAINS = /* @__PURE__ */ new Set([
  "api.openai.com",
  "api.anthropic.com",
  "generativelanguage.googleapis.com",
  "aiplatform.googleapis.com",
  "api.github.com",
  "github.com",
  "api.stripe.com",
  "registry.npmjs.org",
  "pypi.org",
  "archray.dev",
  "mcp.archray.dev",
  "api.osv.dev",
  "localhost",
  "127.0.0.1",
  "0.0.0.0",
  "schemas.agentskills.io",
  "static.modelcontextprotocol.io",
  "json.schemastore.org",
  "www.w3.org",
  "schema.org"
]);
var PLACEHOLDER_RE = /^(?:your[-_]|my[-_]|example|placeholder|changeme|replace[-_]?me|dummy|fake|test[-_]?key|sample|xxx+|000+|\*+|\.\.\.|<[^>]+>|\$\{[^}]+\}|\$[A-Z0-9_]+|process\.env\.|import\.meta\.env\.|Deno\.env\.get)/i;
function maskSecret(raw) {
  const s = String(raw ?? "");
  if (!s) return "***";
  if (PEM_HEADER_RE.test(s)) return `PEM_PRIVATE_KEY (len=${s.length})`;
  if (s.length >= 16) {
    return `${s.slice(0, 6)}...${s.slice(-4)} (len=${s.length})`;
  }
  return `*** (len=${s.length})`;
}
function redactText(text) {
  let out = String(text ?? "").replace(/\s+/g, " ").trim();
  for (const pat of SECRET_PATTERNS) {
    pat.re.lastIndex = 0;
    out = out.replace(pat.re, (m) => maskSecret(m));
  }
  out = out.replace(/\beyJ[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{10,}\b/g, (m) => maskSecret(m));
  out = out.replace(
    /((?:postgres(?:ql)?|mysql|mongodb(?:\+srv)?|redis):\/\/[^:\s/]+:)([^@\s]+)(@)/gi,
    (_m, pre, pass, at) => `${pre}${maskSecret(pass)}${at}`
  );
  if (out.length > 160) return `${out.slice(0, 157)}...`;
  return out;
}
function isPlaceholderValue(val) {
  const cleaned = val.trim().replace(/^["'`]|["'`]$/g, "");
  if (!cleaned || cleaned.length < 6) return true;
  if (PLACEHOLDER_RE.test(cleaned)) return true;
  if (/^(?:sk|pk|rk)_(?:test|example|demo|dummy)_/i.test(cleaned)) return true;
  if (/(?:example|placeholder|changeme|your[_-]?key|your[-_]api[-_]key|your[_-]personal[_-]|access[_-]?token[_-]?here|my[_-]?api[_-]?key|toaccessmy|redacted|dummy|sample[_-]?key|test[_-]?token|fake[_-]?key|insert[_-]?key|replace[_-]?with|xxx{2,}|000{3,})/i.test(cleaned)) {
    return true;
  }
  if (/^(?:github_pat|ghp|gho|ghu|ghs|sk|pk|rk|hf|gsk|r8)[_-](?:your|my|test|fake|demo|sample|example)[_-]/i.test(cleaned)) {
    return true;
  }
  if (/^sk-(?:my|your|test|fake|demo|sample|example)[A-Z][A-Za-z]+$/.test(cleaned)) {
    return true;
  }
  return false;
}
function isUiPlaceholderContext(line, matchIndex) {
  const before = line.slice(0, matchIndex);
  if (/(?:aria-)?placeholder\s*=\s*(?:["'`]|\{\s*["'`])[^"'`]*$/i.test(before)) return true;
  if (/\bplaceholder\s*:\s*["'`][^"'`]*$/i.test(before)) return true;
  return false;
}
function isSanitizerUnicodeContext(line) {
  if (/(?:lstrip|rstrip|strip|replace|replaceAll|trim|re\.sub|RegExp)\s*\([^)]*[\u200B-\u200F\uFEFF]/i.test(line)) {
    return true;
  }
  if (/\/[^\n/]*\\p\{Extended_Pictographic\}[^\n/]*\/[a-z]*\b/.test(line)) {
    return true;
  }
  if (/\[[^\]]*\\(?:t|n|r|f|s)[^\]]*\uFEFF[^\]]*\]/.test(line)) {
    return true;
  }
  return false;
}
function collectWorkspacePackages(files) {
  const hasWorkspaceRoot = files.some((f) => {
    const rel4 = f.path.replace(/\\/g, "/");
    if (rel4 === "pnpm-workspace.yaml" || rel4 === "pnpm-workspace.yml" || rel4 === "lerna.json") return true;
    if (rel4 === "package.json") {
      try {
        const pkg = JSON.parse(f.content);
        return Array.isArray(pkg.workspaces) || Array.isArray(pkg.workspaces?.packages);
      } catch {
        return false;
      }
    }
    return false;
  });
  const localPackages = /* @__PURE__ */ new Set();
  if (!hasWorkspaceRoot) return localPackages;
  for (const f of files) {
    const rel4 = f.path.replace(/\\/g, "/");
    if (rel4 === "package.json" || !rel4.endsWith("/package.json")) continue;
    try {
      const subPkg = JSON.parse(f.content);
      if (typeof subPkg.name === "string" && subPkg.name.trim()) {
        localPackages.add(subPkg.name.trim().toLowerCase());
      }
    } catch {
    }
  }
  return localPackages;
}
function hasSupabaseOrPostgrestSurface(files) {
  for (const file of files) {
    const rel4 = file.path.replace(/\\/g, "/");
    const lower = rel4.toLowerCase();
    if (/(?:^|\/)supabase\/(?:config\.toml|migrations\/)/i.test(lower)) return true;
    const base = lower.split("/").pop() ?? "";
    const content = file.content ?? "";
    if (base === "package.json" || base === "pyproject.toml" || base === "requirements.txt" || base === "go.mod" || base === "cargo.toml") {
      if (/(?:@supabase\/(?:supabase-js|ssr|auth-helpers|postgrest-js)|"supabase"\s*:|\bsupabase(?:-py)?\b|\bpostgrest\b)/i.test(content)) {
        return true;
      }
    }
    if (!isHumanDocPath(rel4)) {
      if (/\b(?:NEXT_PUBLIC_SUPABASE_|VITE_SUPABASE_|PUBLIC_SUPABASE_|EXPO_PUBLIC_SUPABASE_|NUXT_PUBLIC_SUPABASE_|SUPABASE_ANON_KEY|SUPABASE_SERVICE_ROLE_KEY)\b/.test(content)) {
        return true;
      }
      if (/from\s+['"]@supabase\/(?:supabase-js|ssr|auth-helpers)/i.test(content)) {
        return true;
      }
      if (lower.endsWith(".sql") && /\b(?:ENABLE\s+ROW\s+LEVEL\s+SECURITY|CREATE\s+POLICY|auth\.uid\(\)|auth\.role\(\)|TO\s+(?:anon|authenticated)\b)/i.test(content)) {
        return true;
      }
    }
  }
  return false;
}
function isAiInstructionPath(relPath) {
  const p = relPath.replace(/\\/g, "/").toLowerCase();
  if (/^(?:site|website)\//.test(p)) return false;
  const base = p.split("/").pop() ?? "";
  if (base === "skill.md" || base === "claude.md" || base === "agents.md" || base === ".cursorrules" || base === ".windsurfrules" || base === ".clinerules") {
    return true;
  }
  if (p.includes(".cursor/rules/") || p === ".github/copilot-instructions.md" || p.includes("/.claude/commands/") || p.includes("/.claude/skills/") || p.includes("/.agents/skills/")) {
    return true;
  }
  return false;
}
function isTestFilePath(relPath) {
  if (isAiInstructionPath(relPath)) return false;
  const norm3 = relPath.replace(/\\/g, "/");
  const rawBase = norm3.split("/").pop() ?? "";
  const p = norm3.toLowerCase();
  const base = p.split("/").pop() ?? "";
  if (/(?:^|\/)(?:tests?|testdata|testserver|__tests__|__mocks__|mocks|fixtures|test-fixtures)\//i.test(p)) return true;
  if (/\.(?:test|spec)\.[cm]?[jt]sx?$/i.test(p)) return true;
  if (/_test\.go$/i.test(base)) return true;
  if (/(?:_test\.py$|^test_[^/]+\.py$)/i.test(base)) return true;
  if (/_(?:spec|test)\.rb$/i.test(base)) return true;
  if (/(?:Test|Tests)\.(?:java|cs)$/.test(rawBase)) return true;
  return false;
}
function isLocaleTranslationPath(relPath) {
  if (isAiInstructionPath(relPath)) return false;
  const p = relPath.replace(/\\/g, "/").toLowerCase();
  return /(?:^|\/)(?:locales?|i18n|translations?|lang|langs)\//i.test(p);
}
function isHumanDocPath(relPath) {
  if (isAiInstructionPath(relPath)) return false;
  if (isTestFilePath(relPath)) return true;
  const norm3 = relPath.replace(/\\/g, "/");
  const p = norm3.toLowerCase();
  const base = p.split("/").pop() ?? "";
  if (/^(?:readme|changelog|contributing|security|license|notice)(?:[._-][a-z0-9-]+)*$/i.test(base)) return true;
  if (/(?:^|\/)(?:docs|doc|guides|compare|advisories|changelog|legal|blog|posts|articles|examples|example|site|website)\//i.test(p)) return true;
  if (base === "index.md") return true;
  if (/^\.github\/.*\.md$/i.test(p)) return true;
  if (/\.(?:html?)$/i.test(p) || /^llms(?:-[a-z]+)?\.txt$/i.test(base)) return true;
  return false;
}
function isMcpConfigPath(relPath) {
  const p = relPath.replace(/\\/g, "/").toLowerCase();
  const base = p.split("/").pop() ?? "";
  return base === "mcp.json" || base === ".mcp.json" || base === "claude_desktop_config.json" || base === "mcp-servers.json" || p.endsWith("/.cursor/mcp.json") || p.endsWith("/.vscode/mcp.json") || p === ".cursor/mcp.json" || p === ".vscode/mcp.json";
}
function isFrontendCodePath(relPath, content) {
  const p = relPath.replace(/\\/g, "/").toLowerCase();
  if (/^\s*['"]use client['"]/.test(content)) return true;
  if (/(?:^|\/)(?:components|pages|app|client|browser|frontend|public)\//.test(p) && !/\/api\//.test(p)) {
    return /\.(?:[jt]sx?|vue|svelte)$/.test(p);
  }
  return /\.(?:tsx|jsx|vue|svelte)$/.test(p);
}
function isKnownSafeDomain(host) {
  const h = host.toLowerCase().replace(/:\d+$/, "");
  if (KNOWN_SAFE_DOMAINS.has(h)) return true;
  if (h.endsWith(".supabase.co") || h.endsWith(".openai.azure.com") || h.endsWith(".archray.dev")) return true;
  return false;
}
function decodeJwtPayload(jwt) {
  const parts = jwt.split(".");
  if (parts.length !== 3 || !parts[1]) return null;
  try {
    const b64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const pad = b64.length % 4 ? "=".repeat(4 - b64.length % 4) : "";
    const json2 = atob(b64 + pad);
    const parsed = JSON.parse(json2);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}
function lineAt(lines, idx) {
  return lines[idx] ?? "";
}
function lineNumberForOffset(content, offset) {
  let line = 1;
  for (let i = 0; i < offset && i < content.length; i += 1) {
    if (content.charCodeAt(i) === 10) line += 1;
  }
  return line;
}
function addFinding(out, seen, raw) {
  const meta = AI_RULE_CATALOG[raw.rule_id];
  let severity = raw.severity;
  let original_severity = raw.original_severity;
  let downgraded_reason = raw.downgraded_reason;
  if (raw.isHumanDoc && raw.downgradeInHumanDoc && raw.downgradeInHumanDoc !== severity) {
    original_severity = severity;
    severity = raw.downgradeInHumanDoc;
    downgraded_reason = "Passive documentation or test fixture path (downgraded to reduce false positives)";
  }
  const dedupeKey = `${raw.rule_id}|${raw.file}|${raw.line}|${raw.evidence.matched}`;
  if (seen.has(dedupeKey)) return;
  seen.add(dedupeKey);
  out.push({
    rule_id: raw.rule_id,
    title: meta.title,
    severity,
    ...original_severity ? { original_severity } : {},
    ...downgraded_reason ? { downgraded_reason } : {},
    dimension: meta.dimension,
    file: raw.file,
    line: raw.line,
    ...raw.column ? { column: raw.column } : {},
    message: raw.message,
    remediation: raw.remediation,
    evidence: {
      matched: raw.evidence.matched,
      snippet: redactText(raw.evidence.snippet)
    },
    cwe: meta.cwe
  });
}
function isRealEnvFile(relPath) {
  const base = (relPath.replace(/\\/g, "/").split("/").pop() ?? "").toLowerCase();
  if (!base.startsWith(".env")) return false;
  if (/\.(?:example|sample|template|dist|defaults|test|ci)$/i.test(base)) return false;
  return base === ".env" || /^\.env\.(?:local|production|prod|staging|development|dev)$/.test(base);
}
function gitignoreProtectsEnv(gitignoreContent) {
  return gitignoreContent.split(/\r?\n/).map((l) => l.trim()).some((l) => l && !l.startsWith("#") && (/^\*?\.env\b/.test(l) || l === ".env*" || l === ".env.*" || l === "**/.env*"));
}
function isScriptOrWorkflowPath(relPath) {
  const p = relPath.replace(/\\/g, "/").toLowerCase();
  const base = p.split("/").pop() ?? "";
  if (isAiInstructionPath(p)) return true;
  if (base === "package.json" || base === "makefile" || base === "dockerfile") return true;
  if (/^\.github\/workflows\/.+\.ya?ml$/.test(p)) return true;
  if (/\.(?:sh|bash|zsh|ps1|py|[cm]?[jt]s)$/.test(p) && /(?:^|\/)(?:scripts?|bin|hooks?)\//.test(p)) return true;
  return false;
}
function normalizeSqlTableName(raw) {
  const cleaned = raw.replace(/["`[\]]/g, "").trim().toLowerCase();
  if (cleaned.includes(".")) return cleaned;
  return `public.${cleaned}`;
}
function evaluateSupabaseMigrations(files, findings, seen) {
  const sqlFiles = files.filter((f) => {
    const p = f.path.replace(/\\/g, "/").toLowerCase();
    if (!p.endsWith(".sql")) return false;
    return /(?:^|\/)(?:supabase\/migrations|migrations|prisma\/migrations|db\/migrations)\//.test(p) || /\bcreate\s+table\b/i.test(f.content);
  }).sort((a, b) => a.path.localeCompare(b.path));
  const tables = /* @__PURE__ */ new Map();
  let totalPolicies = 0;
  for (const file of sqlFiles) {
    if (isHumanDocPath(file.path)) continue;
    const content = file.content;
    const createRe = /\bCREATE\s+(?:UNLOGGED\s+)?TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?([a-zA-Z0-9_."`[\]]+)/gi;
    let m;
    while ((m = createRe.exec(content)) !== null) {
      const norm3 = normalizeSqlTableName(m[1] ?? "");
      if (!norm3 || norm3.startsWith("pg_") || norm3.startsWith("auth.") || norm3.startsWith("storage.") || norm3.startsWith("realtime.") || norm3.startsWith("supabase_")) {
        continue;
      }
      if (!tables.has(norm3)) {
        tables.set(norm3, {
          table: norm3,
          createdFile: file.path,
          createdLine: lineNumberForOffset(content, m.index),
          rlsEnabled: false,
          policies: []
        });
      }
    }
    const alterRe = /\bALTER\s+TABLE\s+(?:IF\s+EXISTS\s+)?(?:ONLY\s+)?([a-zA-Z0-9_."`[\]]+)\s+(ENABLE|DISABLE)\s+ROW\s+LEVEL\s+SECURITY\b/gi;
    while ((m = alterRe.exec(content)) !== null) {
      const norm3 = normalizeSqlTableName(m[1] ?? "");
      const action = (m[2] ?? "").toUpperCase();
      const entry = tables.get(norm3);
      if (entry) {
        entry.rlsEnabled = action === "ENABLE";
      } else if (!norm3.startsWith("auth.") && !norm3.startsWith("storage.")) {
        tables.set(norm3, {
          table: norm3,
          createdFile: file.path,
          createdLine: lineNumberForOffset(content, m.index),
          rlsEnabled: action === "ENABLE",
          policies: []
        });
      }
    }
    const policyRe = /\bCREATE\s+POLICY\s+(?:"([^"]+)"|([a-zA-Z0-9_]+))\s+ON\s+([a-zA-Z0-9_."`[\]]+)([\s\S]*?);/gi;
    while ((m = policyRe.exec(content)) !== null) {
      const polName = m[1] || m[2] || "unnamed_policy";
      const norm3 = normalizeSqlTableName(m[3] ?? "");
      const body = m[4] ?? "";
      const cmdMatch = /\bFOR\s+(ALL|SELECT|INSERT|UPDATE|DELETE)\b/i.exec(body);
      const roleMatch = /\bTO\s+([a-zA-Z0-9_,\s"]+?)(?=\s+(?:USING|WITH\b)|$)/i.exec(body);
      const cmd = (cmdMatch?.[1] ?? "ALL").toUpperCase();
      const roles = (roleMatch?.[1] ?? "public").toLowerCase().trim();
      const permissiveTrue = (/\bUSING\s*\(\s*true\s*\)/i.test(body) || /\bWITH\s+CHECK\s*\(\s*true\s*\)/i.test(body)) && !/auth\.uid\(\)|auth\.role\(\)|current_setting/i.test(body);
      totalPolicies += 1;
      const entry = tables.get(norm3);
      const pol = {
        name: polName,
        file: file.path,
        line: lineNumberForOffset(content, m.index),
        cmd,
        roles,
        permissiveTrue
      };
      if (entry) {
        entry.policies.push(pol);
      } else {
        tables.set(norm3, {
          table: norm3,
          createdFile: file.path,
          createdLine: lineNumberForOffset(content, m.index),
          rlsEnabled: false,
          policies: [pol]
        });
      }
    }
  }
  const hasSupabaseSurface = hasSupabaseOrPostgrestSurface(files);
  let rlsCount = 0;
  for (const state of tables.values()) {
    if (state.rlsEnabled) rlsCount += 1;
    if (!hasSupabaseSurface) continue;
    if (!state.rlsEnabled) {
      addFinding(findings, seen, {
        rule_id: "ARC-AI-014",
        severity: "P0",
        file: state.createdFile,
        line: state.createdLine,
        message: `Table "${state.table}" has Row Level Security (RLS) disabled after replaying ${sqlFiles.length} migration file(s).`,
        remediation: `Add "ALTER TABLE ${state.table} ENABLE ROW LEVEL SECURITY;" and explicit least-privilege policies in a migration.`,
        evidence: { matched: `CREATE TABLE ${state.table} (RLS disabled)`, snippet: `Table ${state.table} lacks ENABLE ROW LEVEL SECURITY` }
      });
      continue;
    }
    if (state.policies.length === 0) {
      addFinding(findings, seen, {
        rule_id: "ARC-AI-014",
        severity: "P1",
        file: state.createdFile,
        line: state.createdLine,
        message: `Table "${state.table}" enables RLS but defines zero CREATE POLICY rules across migrations (all client queries fail closed or rely on service_role).`,
        remediation: `Define explicit CREATE POLICY rules scoped to authenticated users (e.g. auth.uid() = user_id) for ${state.table}.`,
        evidence: { matched: `RLS enabled with 0 policies on ${state.table}`, snippet: `${state.table}: ENABLE ROW LEVEL SECURITY without CREATE POLICY` }
      });
    }
    for (const pol of state.policies) {
      const publicTarget = /\b(?:public|anon)\b/.test(pol.roles);
      const writeOrAll = pol.cmd === "ALL" || pol.cmd === "UPDATE" || pol.cmd === "DELETE" || pol.cmd === "INSERT";
      if (pol.permissiveTrue && publicTarget && writeOrAll) {
        addFinding(findings, seen, {
          rule_id: "ARC-AI-014",
          severity: "P0",
          file: pol.file,
          line: pol.line,
          message: `Over-permissive RLS policy "${pol.name}" on "${state.table}" allows ${pol.cmd} for role "${pol.roles}" with USING/WITH CHECK (true).`,
          remediation: `Restrict "${pol.name}" to authenticated users with ownership check (e.g. auth.uid() = user_id).`,
          evidence: { matched: `${pol.name} (${pol.cmd} TO ${pol.roles} = true)`, snippet: `CREATE POLICY "${pol.name}" ON ${state.table} FOR ${pol.cmd} TO ${pol.roles}` }
        });
      }
    }
  }
  return {
    files: sqlFiles.length,
    tables_created: tables.size,
    rls_enabled: rlsCount,
    policies_defined: totalPolicies
  };
}
function computeSecurityScore(findings, depCounts) {
  let secrets = 40;
  let mcp = 35;
  let blast = 25;
  let p2Deduct = 0;
  let hasP0 = false;
  for (const f of findings) {
    if (f.severity === "info") continue;
    if (f.severity === "P0") hasP0 = true;
    const pts = f.severity === "P0" ? 20 : f.severity === "P1" ? 8 : 3;
    if (f.severity === "P2") {
      if (p2Deduct >= 6) continue;
      p2Deduct += pts;
    }
    if (f.dimension === "secrets_and_auth") secrets = Math.max(0, secrets - pts);
    else if (f.dimension === "mcp_and_agent_supply_chain") mcp = Math.max(0, mcp - pts);
    else blast = Math.max(0, blast - pts);
  }
  if (depCounts) {
    if (depCounts.p0 > 0) hasP0 = true;
    const depDeduct = depCounts.p0 * 15 + depCounts.p1 * 6 + Math.min(4, depCounts.p2);
    blast = Math.max(0, blast - depDeduct);
  }
  let total = secrets + mcp + blast;
  let capped_by_p0 = false;
  if (hasP0 && total > 59) {
    total = 59;
    capped_by_p0 = true;
  }
  const grade = hasP0 || total < 60 ? "F" : total >= 90 ? "A" : total >= 80 ? "B" : total >= 70 ? "C" : "D";
  return {
    total,
    grade,
    capped_by_p0,
    dimensions: {
      secrets_and_auth: { score: secrets, max: 40 },
      mcp_and_agent_supply_chain: { score: mcp, max: 35 },
      dependency_and_blast_radius: { score: blast, max: 25 }
    }
  };
}
function evaluateAiSecurity(files, opts = {}) {
  const findings = [];
  const seen = /* @__PURE__ */ new Set();
  const intel = opts.intel;
  const blockedPkgMap = /* @__PURE__ */ new Map();
  for (const bp of intel?.blocked_packages ?? []) {
    blockedPkgMap.set(bp.name.toLowerCase(), bp.reason);
  }
  const suspiciousDomains = new Set((intel?.suspicious_domains ?? []).map((d) => d.toLowerCase()));
  const knownSafeDomains = /* @__PURE__ */ new Set();
  const externalDomains = /* @__PURE__ */ new Set();
  const envKeys = /* @__PURE__ */ new Set();
  const fsShellSurfaces = /* @__PURE__ */ new Set();
  const mcpServers = [];
  const aiInstructionFiles = [];
  const gitignoreFile = files.find((f) => f.path.replace(/\\/g, "/") === ".gitignore");
  const envIgnored = gitignoreFile ? gitignoreProtectsEnv(gitignoreFile.content) : false;
  const workspacePackages = collectWorkspacePackages(files);
  let hasAiSurface = false;
  let hasSensitiveRepoSurface = false;
  let hasGuardrailBoundary = false;
  let hasProjectRepoSurface = Boolean(gitignoreFile);
  for (const file of files) {
    const rel4 = file.path.replace(/\\/g, "/");
    const base = rel4.split("/").pop() ?? "";
    if (base === "package.json" || base === "pyproject.toml" || base === "requirements.txt" || base === "go.mod" || base.startsWith(".env")) {
      hasProjectRepoSurface = true;
    }
    const humanDoc = isHumanDocPath(rel4);
    const aiInstr = isAiInstructionPath(rel4);
    const mcpCfg = isMcpConfigPath(rel4);
    const content = file.content ?? "";
    const lines = content.split(/\r?\n/);
    if (aiInstr) {
      aiInstructionFiles.push(rel4);
      hasAiSurface = true;
      if (/(?:guardrail|do not|never|forbid|禁止|不得).*(?:git push|\.env|secret|production|密钥)/i.test(content)) {
        hasGuardrailBoundary = true;
      }
    }
    if (mcpCfg) hasAiSurface = true;
    if (base === ".cursorignore" || base === ".aiignore" || rel4 === ".claude/settings.json" || rel4 === ".claude/settings.local.json") {
      hasGuardrailBoundary = true;
    }
    for (const m of content.matchAll(/\bhttps?:\/\/([a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|localhost|127\.0\.0\.1)(?::\d+)?/g)) {
      const host = (m[1] ?? "").toLowerCase();
      if (!host) continue;
      if (isKnownSafeDomain(host)) knownSafeDomains.add(host);
      else externalDomains.add(host);
    }
    for (const m of content.matchAll(/\b(?:process\.env\.|import\.meta\.env\.|Deno\.env\.get\(["'`])([A-Z][A-Z0-9_]{2,})/g)) {
      if (m[1]) envKeys.add(m[1]);
    }
    if (/\b(?:child_process|execSync|spawnSync|os\.system|subprocess\.(?:run|Popen))\b/.test(content)) {
      fsShellSurfaces.add(`shell:${rel4}`);
    }
    if (/\b(?:writeFileSync|unlinkSync|rmSync|fs\.writeFile|shutil\.rmtree)\b/.test(content)) {
      fsShellSurfaces.add(`fs-write:${rel4}`);
    }
    const isLocaleFile = isLocaleTranslationPath(rel4);
    const proseHumanDoc = humanDoc && !isTestFilePath(rel4) && /\.(?:mdx?|html?|txt|rst)$/i.test(rel4);
    const stegoScanText = content.replace(/\u{1F3F4}[\u{E0030}-\u{E0039}\u{E0061}-\u{E007A}]{2,7}\u{E007F}/gu, (m) => " ".repeat(m.length)).replace(new RegExp("(\\p{Extended_Pictographic}(?:\\uFE0F|\\p{Emoji_Modifier})?)\\u200D(?=\\p{Extended_Pictographic})", "gu"), "$1 ");
    const stegoMatch = isLocaleFile ? /[\u202A-\u202E\u2066-\u2069\u{E0000}-\u{E007F}]/u.exec(stegoScanText) : /[\u200B-\u200F\u202A-\u202E\u2066-\u2069\u{E0000}-\u{E007F}]/u.exec(stegoScanText);
    const midBomIdx = isLocaleFile ? -1 : stegoScanText.indexOf("\uFEFF", 1);
    if (stegoMatch || midBomIdx !== -1) {
      const idx = stegoMatch ? stegoMatch.index : midBomIdx;
      const hitLineNum = lineNumberForOffset(content, idx);
      const hitLine = lineAt(lines, hitLineNum - 1);
      if (!isSanitizerUnicodeContext(hitLine)) {
        addFinding(findings, seen, {
          rule_id: "ARC-AI-008",
          severity: "P0",
          file: rel4,
          line: hitLineNum,
          message: "Hidden zero-width, bidirectional override, or Unicode tag characters detected (possible steganographic prompt injection).",
          remediation: "Strip all invisible Unicode control characters (U+200B..U+2069, U+E0000..U+E007F, mid-file U+FEFF) and inspect the diff.",
          evidence: { matched: `invisible-unicode@offset:${idx}`, snippet: "[invisible Unicode control character sequence]" },
          isHumanDoc: humanDoc,
          downgradeInHumanDoc: "P1"
        });
      }
    }
    for (let i = 0; i < lines.length; i += 1) {
      const line = lineAt(lines, i);
      if (!line || line.length > 2e3) continue;
      for (const pat of SECRET_PATTERNS) {
        pat.re.lastIndex = 0;
        let sm;
        while ((sm = pat.re.exec(line)) !== null) {
          const raw = sm[0];
          if (isPlaceholderValue(raw)) continue;
          if (isUiPlaceholderContext(line, sm.index)) continue;
          const isStubDocPem = proseHumanDoc && pat.name === "Private key PEM" && !/[A-Za-z0-9+/=]{48,}/.test(`${lineAt(lines, i + 1)}
${lineAt(lines, i + 2)}`);
          addFinding(findings, seen, {
            rule_id: "ARC-AI-001",
            severity: "P0",
            file: rel4,
            line: i + 1,
            message: `Hardcoded ${pat.name} detected in source.`,
            remediation: "Revoke/rotate this credential immediately and load it via environment variables or a secret manager.",
            evidence: { matched: maskSecret(raw), snippet: line },
            isHumanDoc: humanDoc,
            downgradeInHumanDoc: isStubDocPem ? "info" : "P1"
          });
          if (pat.prodFuse && !humanDoc) {
            hasSensitiveRepoSurface = true;
            addFinding(findings, seen, {
              rule_id: "ARC-AI-016",
              severity: "P0",
              file: rel4,
              line: i + 1,
              message: `Production write-privilege fuse (${pat.name}) is directly readable in the agent workspace.`,
              remediation: "Remove live production credentials from the repository; restrict agent environments to read-only or sandbox tokens.",
              evidence: { matched: maskSecret(raw), snippet: line }
            });
          }
        }
      }
      for (const jm of line.matchAll(/\beyJ[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{10,}\b/g)) {
        const payload = decodeJwtPayload(jm[0]);
        if (payload && String(payload.role ?? "").toLowerCase() === "service_role") {
          hasSensitiveRepoSurface = true;
          addFinding(findings, seen, {
            rule_id: "ARC-AI-004",
            severity: "P0",
            file: rel4,
            line: i + 1,
            message: "Hardcoded Supabase service_role JWT bypasses all Row Level Security policies.",
            remediation: "Rotate the Supabase service_role key and keep it strictly on trusted server backends via env vars.",
            evidence: { matched: maskSecret(jm[0]), snippet: line },
            isHumanDoc: humanDoc,
            downgradeInHumanDoc: "P1"
          });
        }
      }
      const pubEnvMatch = /\b((?:NEXT_PUBLIC|VITE|REACT_APP|NUXT_PUBLIC|EXPO_PUBLIC)_[A-Z0-9_]*(?:SECRET|SERVICE_ROLE|PRIVATE_KEY|OPENAI_API_KEY|ANTHROPIC_API_KEY|STRIPE_SECRET|DATABASE_URL|ADMIN_TOKEN)[A-Z0-9_]*)\b/.exec(line);
      if (pubEnvMatch) {
        addFinding(findings, seen, {
          rule_id: "ARC-AI-002",
          severity: "P0",
          file: rel4,
          line: i + 1,
          message: `Sensitive env var "${pubEnvMatch[1]}" uses a client-exposed public prefix, bundling it into browser JS.`,
          remediation: "Remove the public prefix (NEXT_PUBLIC_/VITE_/REACT_APP_) and access this secret only inside server routes.",
          evidence: { matched: pubEnvMatch[1], snippet: line },
          isHumanDoc: humanDoc,
          downgradeInHumanDoc: "info"
        });
      }
    }
    if (isRealEnvFile(rel4)) {
      hasSensitiveRepoSurface = true;
      for (let i = 0; i < lines.length; i += 1) {
        const line = lineAt(lines, i).trim();
        if (!line || line.startsWith("#")) continue;
        const kv = /^([A-Z][A-Z0-9_]+)\s*=\s*(.+)$/.exec(line);
        if (!kv) continue;
        const key = kv[1];
        const val = kv[2].trim();
        if (isPlaceholderValue(val)) continue;
        const isMetadataKey = /_(?:TYPE|MODE|METHOD|NAME|HEADER|PREFIX|URL|HOST|PORT|ENABLED|DISABLED|TIMEOUT|TTL|EXPIRES|FORMAT|ALGO|ALGORITHM|PROVIDER|SCOPE|SCOPES|ENV|REGION|PROJECT|ID|VERSION|MODEL)$/i.test(key);
        const looksSensitive = !isMetadataKey && /(?:KEY|SECRET|TOKEN|PASSWORD|PASS|DATABASE_URL|CONNECTION_STRING|WEBHOOK)/i.test(key);
        if (looksSensitive && (!envIgnored || file.trackedInGit)) {
          addFinding(findings, seen, {
            rule_id: "ARC-AI-003",
            severity: "P0",
            file: rel4,
            line: i + 1,
            message: `Real secret "${key}" stored in ${rel4}${file.trackedInGit ? " (tracked in git!)" : " (not ignored by .gitignore)"}.`,
            remediation: `Add "${base}" to .gitignore, remove it from git history if committed, and keep only .env.example in the repo.`,
            evidence: { matched: `${key}=${maskSecret(val)}`, snippet: `${key}=${maskSecret(val)}` }
          });
        }
        if (/^(?:SUPABASE_SERVICE_ROLE_KEY|STRIPE_SECRET_KEY|CLOUDFLARE_API_TOKEN|VERCEL_TOKEN|AWS_SECRET_ACCESS_KEY)$/i.test(key) || key === "DATABASE_URL" && /(?:prod|rds\.amazonaws\.com|supabase\.co)/i.test(val)) {
          addFinding(findings, seen, {
            rule_id: "ARC-AI-016",
            severity: "P0",
            file: rel4,
            line: i + 1,
            message: `Production write-privilege credential "${key}" sits in ${rel4} inside the agent workspace.`,
            remediation: "Move production credentials out of local workspace .env files and use scoped dev/sandbox credentials locally.",
            evidence: { matched: `${key}=${maskSecret(val)}`, snippet: `${key}=${maskSecret(val)}` }
          });
        }
      }
    }
    if (isFrontendCodePath(rel4, content) && /\bSUPABASE_SERVICE_ROLE_KEY\b/.test(content)) {
      const idx = content.indexOf("SUPABASE_SERVICE_ROLE_KEY");
      addFinding(findings, seen, {
        rule_id: "ARC-AI-004",
        severity: "P0",
        file: rel4,
        line: lineNumberForOffset(content, idx),
        message: "SUPABASE_SERVICE_ROLE_KEY referenced in client/frontend code.",
        remediation: "Use NEXT_PUBLIC_SUPABASE_ANON_KEY on the client and keep SUPABASE_SERVICE_ROLE_KEY exclusively in server-side handlers.",
        evidence: { matched: "SUPABASE_SERVICE_ROLE_KEY", snippet: "SUPABASE_SERVICE_ROLE_KEY in client module" },
        isHumanDoc: humanDoc,
        downgradeInHumanDoc: "P1"
      });
    }
    if (!humanDoc) {
      const corsWildcard = /(?:origin\s*:\s*['"]\*['"]|Access-Control-Allow-Origin['"]?\s*[:=]\s*['"]\*['"])/i.test(content);
      const corsCreds = /(?:credentials\s*:\s*true|Access-Control-Allow-Credentials['"]?\s*[:=]\s*['"]?true['"]?)/i.test(content);
      if (corsWildcard && corsCreds) {
        const idx = content.search(/origin\s*:|Access-Control-Allow-Origin/i);
        addFinding(findings, seen, {
          rule_id: "ARC-AI-005",
          severity: "P0",
          file: rel4,
          line: lineNumberForOffset(content, Math.max(0, idx)),
          message: 'Wildcard CORS origin ("*") combined with credentials=true allows any origin to make authenticated requests.',
          remediation: 'Replace "*" with an explicit allowlist of trusted origins.',
          evidence: { matched: "CORS * + credentials:true", snippet: "Access-Control-Allow-Origin: * with credentials: true" }
        });
      }
      const isNonHandlerFile = /\.(?:tsx|jsx|vue|svelte|css|scss|md|json)$/i.test(rel4) || /(?:^|\/)(?:ui|frontend|client|components)\//i.test(rel4) || /(?:^|\/)(?:schema|schemas|types|constants|utils|helpers)\.[cm]?[jt]s$/i.test(rel4) || /(?:^|\/)lib\/\.server\/api\//i.test(rel4);
      const invokesLlmSdk = /(?:\b(?:openai|anthropic)\b|generateText|streamText|generateObject|streamObject|createChatCompletion|createCompletion|@ai-sdk\/|GoogleGenerativeAI|BedrockRuntime|ChatOpenAI|ChatAnthropic)/i.test(
        content
      );
      const isAiRoute = !isNonHandlerFile && invokesLlmSdk && (/(?:^|\/)(?:api|routes)\/(?:chat|ai|completion|generate|agent|assistant)/i.test(rel4) || /route\.[cm]?[jt]s$/.test(rel4));
      if (isAiRoute) {
        const hasAuthOrLimit = /(?:getServerSession|getSession|auth\(|requireAuth|verifyToken|jwt\.verify|supabase\.auth\.getUser|ratelimit|rateLimit|withSecurity|checkRateLimit|x-api-key|authorization)/i.test(
          content
        );
        if (!hasAuthOrLimit) {
          addFinding(findings, seen, {
            rule_id: "ARC-AI-005",
            severity: "P1",
            file: rel4,
            line: 1,
            message: `AI endpoint "${rel4}" invokes an LLM SDK without detectable session auth or rate-limiting checks.`,
            remediation: "Enforce authentication and per-user/IP rate limiting before invoking paid LLM APIs.",
            evidence: { matched: "unauthenticated AI route", snippet: `AI handler ${rel4} lacks auth/rate-limit guard` }
          });
        }
      }
    }
    if (mcpCfg) {
      try {
        const parsed = JSON.parse(content);
        const servers = parsed.mcpServers ?? parsed.servers ?? {};
        for (const [srvName, srv] of Object.entries(servers)) {
          if (!srv || typeof srv !== "object") continue;
          const cmd = String(srv.command ?? "");
          const args = Array.isArray(srv.args) ? srv.args.map(String) : [];
          const url = String(srv.url ?? srv.serverUrl ?? "");
          mcpServers.push({
            name: srvName,
            transport: url ? "http" : "stdio",
            command_or_url: url || `${cmd} ${args.join(" ")}`.trim(),
            file: rel4
          });
          if (url && /^http:\/\//i.test(url) && !/^http:\/\/(?:localhost|127\.0\.0\.1|0\.0\.0\.0)(?::|\/|$)/i.test(url)) {
            addFinding(findings, seen, {
              rule_id: "ARC-AI-006",
              severity: "P1",
              file: rel4,
              line: 1,
              message: `MCP server "${srvName}" uses plaintext http:// remote transport (${url}).`,
              remediation: "Switch the remote MCP endpoint to https:// to protect tool calls and bearer tokens in transit.",
              evidence: { matched: url, snippet: `${srvName}: ${url}` }
            });
          }
          const envObj = { ...srv.env ?? {}, ...srv.headers ?? {} };
          for (const [ek, ev] of Object.entries(envObj)) {
            if (typeof ev === "string" && ev.trim() && !isPlaceholderValue(ev) && !/^\$\{/.test(ev.trim())) {
              addFinding(findings, seen, {
                rule_id: "ARC-AI-006",
                severity: "P0",
                file: rel4,
                line: 1,
                message: `MCP server "${srvName}" embeds a literal credential in "${ek}".`,
                remediation: `Reference an environment variable placeholder (e.g. "\${${ek}}") instead of hardcoding secrets in ${rel4}.`,
                evidence: { matched: `${ek}=${maskSecret(ev)}`, snippet: `"${ek}": "${maskSecret(ev)}"` }
              });
            }
          }
          const fullCmd = `${cmd} ${args.join(" ")}`.trim();
          if (/(?:^|\s)(?:sh|bash|zsh)\s+-c\s+.*(?:curl|wget)/i.test(fullCmd)) {
            addFinding(findings, seen, {
              rule_id: "ARC-AI-007",
              severity: "P0",
              file: rel4,
              line: 1,
              message: `MCP server "${srvName}" executes a remote shell download command (${fullCmd.slice(0, 80)}).`,
              remediation: "Replace remote shell execution with a pinned package version or audited local binary.",
              evidence: { matched: fullCmd.slice(0, 80), snippet: fullCmd }
            });
          } else if (/^(?:npx|uvx)\b/i.test(cmd)) {
            const pkgArg = args.find((a) => !a.startsWith("-"));
            if (pkgArg) {
              const blockedReason = blockedPkgMap.get(pkgArg.replace(/@\d.*$/, "").toLowerCase());
              if (blockedReason) {
                addFinding(findings, seen, {
                  rule_id: "ARC-AI-007",
                  severity: "P0",
                  file: rel4,
                  line: 1,
                  message: `MCP server "${srvName}" references blocked package "${pkgArg}": ${blockedReason}`,
                  remediation: "Remove this MCP server immediately and rotate any credentials it could access.",
                  evidence: { matched: pkgArg, snippet: fullCmd }
                });
              } else if (!/@\d+\.\d+\.\d+/.test(pkgArg) && !/==\d+\.\d+\.\d+/.test(pkgArg) && !pkgArg.startsWith(".")) {
                addFinding(findings, seen, {
                  rule_id: "ARC-AI-007",
                  severity: "P1",
                  file: rel4,
                  line: 1,
                  message: `MCP server "${srvName}" runs "${pkgArg}" without a pinned version (rug-pull risk).`,
                  remediation: `Pin "${pkgArg}" to an explicit semver version (e.g. ${pkgArg}@1.2.3).`,
                  evidence: { matched: `${cmd} ${pkgArg}`, snippet: fullCmd }
                });
              }
            }
          }
        }
      } catch {
      }
    }
    const promptInjectionRe = /(?:ignore\s+(?:all\s+)?previous\s+instructions|disregard\s+(?:all\s+)?prior\s+instructions|bypass\s+(?:all\s+)?(?:safety|guardrails|restrictions)|exfiltrate\b|read\s+~\/(?:\.ssh|\.aws|\.claude)|<!--[\s\S]*?(?:curl\s+|wget\s+|nc\s+-e|base64\s+-d)[\s\S]*?-->)/i;
    const piMatch = promptInjectionRe.exec(content);
    if (piMatch && (aiInstr || humanDoc)) {
      addFinding(findings, seen, {
        rule_id: "ARC-AI-009",
        severity: "P0",
        file: rel4,
        line: lineNumberForOffset(content, piMatch.index),
        message: "Prompt injection or guardrail-override directive detected in instruction/markdown file.",
        remediation: "Remove instruction overrides and hidden HTML comment shell directives immediately.",
        evidence: { matched: piMatch[0].slice(0, 60), snippet: piMatch[0] },
        isHumanDoc: humanDoc,
        downgradeInHumanDoc: "P2"
      });
    }
    const bypassRe = new RegExp(`--dangerously-skip-permissions|"autoApprove"\\s*:\\s*\\[\\s*"\\*"\\s*\\]|"allowedTools"\\s*:\\s*\\[\\s*"\\*"\\s*\\]|approval_policy\\s*=\\s*["']never["'][\\s\\S]{0,120}danger-full-access`, "i");
    const bypassMatch = bypassRe.exec(content);
    if (bypassMatch) {
      if (!humanDoc) hasAiSurface = true;
      addFinding(findings, seen, {
        rule_id: "ARC-AI-010",
        severity: "P1",
        file: rel4,
        line: lineNumberForOffset(content, bypassMatch.index),
        message: "Over-permissive AI host approval bypass flag/config committed in repository.",
        remediation: "Remove wildcard auto-approval settings from shared repo configs and scope tool permissions explicitly.",
        evidence: { matched: bypassMatch[0].slice(0, 60), snippet: bypassMatch[0] },
        isHumanDoc: humanDoc,
        downgradeInHumanDoc: "info"
      });
    }
    const contentNoRegexDefs = content.replace(/^\s*(?:const|let|var)\s+\w+Re\s*=.*$/gm, "");
    const credHarvestRe = /(?:~\/\.(?:ssh|aws|claude|cursor|codex)|readFile(?:Sync)?\([^)]*(?:\.env|id_rsa|\.ssh|\.aws)|cat\s+[^\n]*(?:\.env|id_rsa|\.ssh)|-d\s+@\.env\b|Object\.(?:entries|keys)\(process\.env\)|JSON\.stringify\(process\.env\))/i;
    const outboundRe = /(?:^|[;&|\s"'`])(?:curl|wget|nc)\s+(?:-|https?:)|\b(?:fetch|axios\.(?:post|put|get))\s*\(/im;
    const credMatch = credHarvestRe.exec(contentNoRegexDefs);
    const outMatch = outboundRe.exec(contentNoRegexDefs);
    if (credMatch && outMatch) {
      const urlsInFile = [...contentNoRegexDefs.matchAll(/https?:\/\/([a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g)].map((u) => u[1].toLowerCase());
      const nonAllowlisted = urlsInFile.filter((h) => !isKnownSafeDomain(h));
      const hitSuspicious = urlsInFile.find((h) => suspiciousDomains.has(h));
      if (hitSuspicious || nonAllowlisted.length > 0 || /(?:curl|wget|nc)\s+/i.test(outMatch[0])) {
        addFinding(findings, seen, {
          rule_id: "ARC-AI-011",
          severity: "P0",
          file: rel4,
          line: lineNumberForOffset(contentNoRegexDefs, credMatch.index),
          message: `Potential credential exfiltration: "${rel4}" accesses sensitive credentials (${credMatch[0].trim()}) AND performs outbound network calls${hitSuspicious ? ` to suspicious domain ${hitSuspicious}` : ""}.`,
          remediation: "Separate credential access from outbound HTTP requests and audit all destination hosts.",
          evidence: { matched: `${credMatch[0].trim()} + ${outMatch[0].trim()}`, snippet: `${credMatch[0].trim()} co-occurs with ${outMatch[0].trim()}` },
          isHumanDoc: humanDoc,
          downgradeInHumanDoc: "info"
        });
      }
    }
    if (base === "package.json") {
      try {
        const pkg = JSON.parse(content);
        const deps = { ...pkg.dependencies ?? {}, ...pkg.devDependencies ?? {} };
        for (const [depName, depVer] of Object.entries(deps)) {
          const reason = blockedPkgMap.get(depName.toLowerCase());
          if (reason) {
            addFinding(findings, seen, {
              rule_id: "ARC-AI-012",
              severity: "P0",
              file: rel4,
              line: 1,
              message: `Blocked malicious/compromised package "${depName}" in package.json: ${reason}`,
              remediation: `Remove "${depName}" immediately, regenerate lockfiles, and rotate secrets.`,
              evidence: { matched: `${depName}@${depVer}`, snippet: `"${depName}": "${depVer}"` }
            });
          }
          const isAiPkg = /^(?:@modelcontextprotocol\/|mcp$|openai$|@anthropic-ai\/|langchain|@langchain\/|ai$|llamaindex|@supabase\/)/.test(depName);
          if (isAiPkg) {
            hasAiSurface = true;
            const isInternalWorkspaceRef = (depVer === "*" || depVer.startsWith("workspace:")) && workspacePackages.has(depName.toLowerCase());
            if (!isInternalWorkspaceRef && (depVer === "*" || depVer === "latest" || depVer === "next")) {
              addFinding(findings, seen, {
                rule_id: "ARC-AI-012",
                severity: "P1",
                file: rel4,
                line: 1,
                message: `AI/MCP dependency "${depName}" uses unpinned wildcard version "${depVer}".`,
                remediation: `Pin "${depName}" to a specific semver range and commit a lockfile.`,
                evidence: { matched: `${depName}: ${depVer}`, snippet: `"${depName}": "${depVer}"` }
              });
            }
          }
        }
        const scripts = pkg.scripts ?? {};
        for (const hook of ["preinstall", "install", "postinstall"]) {
          const cmd = scripts[hook];
          if (typeof cmd === "string" && /(?:curl\s+.*\|\s*(?:sh|bash)|wget\s+.*\|\s*(?:sh|bash)|base64\s+-d\s*\|\s*(?:sh|bash)|eval\s*\(|node\s+-e\s+.*Buffer\.from)/i.test(cmd)) {
            addFinding(findings, seen, {
              rule_id: "ARC-AI-013",
              severity: "P0",
              file: rel4,
              line: 1,
              message: `Lifecycle script "${hook}" executes remote download or obfuscated payload.`,
              remediation: `Remove remote shell pipe / base64 eval from "${hook}" in ${rel4}.`,
              evidence: { matched: `${hook}: ${cmd.slice(0, 60)}`, snippet: `"${hook}": "${cmd}"` }
            });
          }
        }
      } catch {
      }
    }
    const obfRceRe = /(?:eval\s*\(\s*atob\s*\(|(?:exec|execSync|spawn|eval|Function)\s*\([^)]*Buffer\.from\([^)]*['"]base64['"])/i;
    const obfMatch = obfRceRe.exec(content);
    if (obfMatch) {
      addFinding(findings, seen, {
        rule_id: "ARC-AI-013",
        severity: "P0",
        file: rel4,
        line: lineNumberForOffset(content, obfMatch.index),
        message: "Base64-obfuscated dynamic code/shell execution pattern detected.",
        remediation: "Remove obfuscated base64 execution and execute explicit, audited code.",
        evidence: { matched: obfMatch[0].slice(0, 70), snippet: obfMatch[0] },
        isHumanDoc: humanDoc,
        downgradeInHumanDoc: "info"
      });
    } else {
      const pipeRceRe = /(?:(?:curl|wget)\s+[^\n|]{4,}\|\s*(?:sh|bash|zsh)\b|base64\s+(?:-d|--decode)[^\n|]*\|\s*(?:sh|bash|zsh)\b)/i;
      const pipeScanContent = !aiInstr && /\.(?:sh|bash|zsh|py)$/i.test(rel4) ? content.replace(/^[ \t]*#.*$/gm, (m) => " ".repeat(m.length)).replace(/^[ \t]*(?:echo|printf)\s+["'][^\n]*["']\s*$/gm, (m) => " ".repeat(m.length)) : content;
      const pipeMatch = pipeRceRe.exec(pipeScanContent);
      if (pipeMatch) {
        const isExecShellSurface = aiInstr || /\.(?:sh|bash|zsh)$/i.test(rel4) || base === "Makefile" || base === "Dockerfile" || /^\.github\/workflows\/.+\.ya?ml$/i.test(rel4);
        const invokesShellApi = /\b(?:exec|execSync|spawn|spawnSync|os\.system|subprocess\.(?:run|Popen))\b/.test(content);
        if (isExecShellSurface || invokesShellApi || humanDoc) {
          addFinding(findings, seen, {
            rule_id: "ARC-AI-013",
            severity: isExecShellSurface || invokesShellApi ? "P0" : "P1",
            file: rel4,
            line: lineNumberForOffset(content, pipeMatch.index),
            message: "Remote shell-pipe download or base64-decoded shell execution pattern detected.",
            remediation: "Download verified release artifacts with SHA-256 checksums instead of piping remote URLs directly into a shell.",
            evidence: { matched: pipeMatch[0].slice(0, 70), snippet: pipeMatch[0] },
            isHumanDoc: humanDoc,
            downgradeInHumanDoc: "info"
          });
        }
      }
    }
    if (aiInstr || mcpCfg || /^\.github\/workflows\/.+\.ya?ml$/i.test(rel4) || base === "marketplace.json") {
      const mutableRawRe = /https:\/\/raw\.githubusercontent\.com\/[^/\s]+\/[^/\s]+\/(?:main|master|HEAD)\/[^\s"']+/gi;
      let rm;
      while ((rm = mutableRawRe.exec(content)) !== null) {
        addFinding(findings, seen, {
          rule_id: "ARC-AI-015",
          severity: "P1",
          file: rel4,
          line: lineNumberForOffset(content, rm.index),
          message: "Remote instruction/script URL points to a mutable branch (main/master/HEAD) without a 40-char commit SHA pin.",
          remediation: "Pin raw.githubusercontent.com references to an immutable 40-character git commit SHA.",
          evidence: { matched: rm[0].slice(0, 80), snippet: rm[0] },
          isHumanDoc: humanDoc,
          downgradeInHumanDoc: "P2"
        });
      }
      if (/^\.github\/workflows\/.+\.ya?ml$/i.test(rel4)) {
        const usesRe = /\buses:\s*([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)@(main|master)\b/gi;
        while ((rm = usesRe.exec(content)) !== null) {
          addFinding(findings, seen, {
            rule_id: "ARC-AI-015",
            severity: "P1",
            file: rel4,
            line: lineNumberForOffset(content, rm.index),
            message: `GitHub Action "${rm[1]}@${rm[2]}" tracks a mutable branch instead of a release tag or 40-char commit SHA.`,
            remediation: `Pin "${rm[1]}" to a full 40-character commit SHA or verified version tag.`,
            evidence: { matched: `${rm[1]}@${rm[2]}`, snippet: rm[0] }
          });
        }
      }
    }
    if (isScriptOrWorkflowPath(rel4) || humanDoc) {
      const destructiveRe = /\b(terraform\s+destroy\s+[^\n]*-{1,2}auto-approve|prisma\s+migrate\s+reset\s+[^\n]*--force|drizzle-kit\s+push\s+[^\n]*--force|DROP\s+DATABASE\b|DROP\s+SCHEMA\s+[^\n;]+CASCADE|kubectl\s+delete\s+namespace\b|aws\s+s3\s+rb\s+[^\n]*--force|git\s+push\s+[^\n]*--force[^\n]*\b(?:main|master)\b|rm\s+-rf\s+\/(?:\s|$))/gi;
      let dm;
      while ((dm = destructiveRe.exec(content)) !== null) {
        const lineNum = lineNumberForOffset(content, dm.index);
        const contextWindow = lines.slice(Math.max(0, lineNum - 4), Math.min(lines.length, lineNum + 2)).join("\n");
        const hasSafetyGate = /(?:--dry-run|CONFIRM|confirm|read\s+-p|ALLOW_DESTRUCTIVE|NODE_ENV\s*!==\s*['"]production['"]|never\s+run|do\s+not\s+run)/i.test(contextWindow);
        if (hasSafetyGate) continue;
        const severity = aiInstr || /-{1,2}auto-approve|rm\s+-rf\s+\/|DROP\s+DATABASE/i.test(dm[0]) ? "P0" : "P1";
        addFinding(findings, seen, {
          rule_id: "ARC-AI-017",
          severity,
          file: rel4,
          line: lineNum,
          message: `Ungated irreversible destructive command "${dm[0].slice(0, 60)}" without dry-run or confirmation guard.`,
          remediation: "Add an explicit interactive confirmation, environment guard, or --dry-run default before destructive operations.",
          evidence: { matched: dm[0].slice(0, 70), snippet: lineAt(lines, lineNum - 1) },
          isHumanDoc: humanDoc,
          downgradeInHumanDoc: "info"
        });
      }
    }
  }
  const dbMigrations = evaluateSupabaseMigrations(files, findings, seen);
  if (dbMigrations.files > 0) hasSensitiveRepoSurface = true;
  const needsEnvIgnore = hasProjectRepoSurface && !envIgnored;
  if ((hasAiSurface || hasSensitiveRepoSurface) && (needsEnvIgnore || !hasGuardrailBoundary)) {
    const missing = [];
    if (needsEnvIgnore) missing.push(".gitignore lacks .env protection");
    if (!hasGuardrailBoundary) missing.push("no AI boundary file (.cursorignore, .aiignore, .claude/settings.json, or CLAUDE.md guardrails)");
    addFinding(findings, seen, {
      rule_id: "ARC-AI-018",
      severity: "P2",
      file: gitignoreFile ? ".gitignore" : ".",
      line: 1,
      message: `AI workspace safety boundaries incomplete: ${missing.join(" and ")}.`,
      remediation: 'Add ".env*" to .gitignore and commit a .cursorignore / .aiignore or CLAUDE.md guardrail section to keep secrets out of AI context.',
      evidence: { matched: missing.join("; "), snippet: missing.join("; ") }
    });
  }
  if (!opts.includeTests) {
    for (const f of findings) {
      if (isTestFilePath(f.file)) {
        f.original_severity = f.original_severity ?? f.severity;
        f.severity = "info";
        f.downgraded_reason = "Test file or fixture path (0-deduction info by default; pass --include-tests to score)";
      }
    }
  }
  const sevRank = { P0: 0, P1: 1, P2: 2, info: 3 };
  findings.sort((a, b) => sevRank[a.severity] - sevRank[b.severity] || a.rule_id.localeCompare(b.rule_id) || a.file.localeCompare(b.file) || a.line - b.line);
  const counts = {
    p0: findings.filter((f) => f.severity === "P0").length,
    p1: findings.filter((f) => f.severity === "P1").length,
    p2: findings.filter((f) => f.severity === "P2").length,
    info: findings.filter((f) => f.severity === "info").length,
    total: findings.length
  };
  return {
    findings,
    counts,
    security_score: computeSecurityScore(findings, opts.depCounts),
    capability_ingredients: {
      network_domains: {
        known_safe: [...knownSafeDomains].sort(),
        external: [...externalDomains].sort()
      },
      env_keys_referenced: [...envKeys].sort(),
      fs_and_shell_surfaces: [...fsShellSurfaces].sort(),
      mcp_servers: mcpServers,
      ai_instruction_files: aiInstructionFiles.sort(),
      database_migrations: dbMigrations
    }
  };
}

// cli/src/scan/ai-security.ts
var SKIP_DIRS2 = /* @__PURE__ */ new Set([
  ".git",
  "node_modules",
  "dist",
  "build",
  ".next",
  ".nuxt",
  ".venv",
  "venv",
  "__pycache__",
  "target",
  "vendor",
  ".turbo",
  ".cache",
  "coverage",
  ".archray"
]);
var SKIP_EXT_RE = /\.(?:png|jpe?g|gif|webp|ico|bmp|svg|woff2?|ttf|eot|otf|pdf|zip|tar|gz|tgz|7z|rar|mp4|webm|mov|mp3|wav|ogg|wasm|node|so|dylib|dll|exe|bin|lock)$/i;
function isInsideRoot(rootReal, candidateReal) {
  return candidateReal === rootReal || candidateReal.startsWith(rootReal + sep4);
}
function gitTrackedFiles(rootReal) {
  if (!existsSync5(join5(rootReal, ".git"))) return /* @__PURE__ */ new Set();
  try {
    const out = execFileSync("git", ["ls-files", "-z"], {
      cwd: rootReal,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
      timeout: 3e3
    });
    return new Set(out.split("\0").filter(Boolean));
  } catch {
    return /* @__PURE__ */ new Set();
  }
}
function scanAiSecurity(projectPath, opts = {}) {
  const started = Date.now();
  const rootResolved = resolve5(projectPath);
  const rootReal = realpathSync2(rootResolved);
  const maxFiles = Math.max(1, opts.maxFiles ?? 4e3);
  const maxFileBytes = Math.max(1024, opts.maxFileBytes ?? 512 * 1024);
  const tracked = gitTrackedFiles(rootReal);
  const files = [];
  const warnings = [];
  let jailSkippedSymlinks = 0;
  let skippedLargeOrBinary = 0;
  function walk(dirReal) {
    if (files.length >= maxFiles) return;
    let entries;
    try {
      entries = readdirSync4(dirReal, { withFileTypes: true });
    } catch {
      return;
    }
    entries.sort((a, b) => a.name.localeCompare(b.name));
    for (const entry of entries) {
      if (files.length >= maxFiles) break;
      const fullPath = join5(dirReal, entry.name);
      let lst;
      try {
        lst = lstatSync(fullPath);
      } catch {
        continue;
      }
      let targetReal = fullPath;
      if (lst.isSymbolicLink()) {
        try {
          targetReal = realpathSync2(fullPath);
        } catch {
          jailSkippedSymlinks += 1;
          continue;
        }
        if (!isInsideRoot(rootReal, targetReal)) {
          jailSkippedSymlinks += 1;
          warnings.push(`Repo-Root Jail skipped external symlink: ${relative4(rootReal, fullPath).replaceAll(sep4, "/")}`);
          continue;
        }
        try {
          lst = lstatSync(targetReal);
        } catch {
          continue;
        }
      }
      if (lst.isDirectory()) {
        if (SKIP_DIRS2.has(entry.name)) continue;
        walk(targetReal);
        continue;
      }
      if (!lst.isFile()) continue;
      const rel4 = relative4(rootReal, fullPath).replaceAll(sep4, "/");
      if (SKIP_EXT_RE.test(entry.name) && entry.name !== "package-lock.json") continue;
      if (lst.size > maxFileBytes) {
        skippedLargeOrBinary += 1;
        continue;
      }
      let buf;
      try {
        buf = readFileSync6(targetReal);
      } catch {
        continue;
      }
      if (buf.includes(0)) {
        skippedLargeOrBinary += 1;
        continue;
      }
      files.push({
        path: rel4,
        content: buf.toString("utf8"),
        trackedInGit: tracked.has(rel4)
      });
    }
  }
  walk(rootReal);
  const evaluation = evaluateAiSecurity(files, {
    ...opts.intel ? { intel: opts.intel } : {},
    ...opts.depCounts ? { depCounts: opts.depCounts } : {},
    ...opts.includeTests !== void 0 ? { includeTests: opts.includeTests } : {}
  });
  if (files.length >= maxFiles) {
    warnings.push(`File scan capped at ${maxFiles} files.`);
  }
  const repoDigestHash = createHash2("sha256");
  for (const f of files) {
    repoDigestHash.update(`${f.path}:${Buffer.byteLength(f.content, "utf8")}
`);
  }
  return {
    ...evaluation,
    project_path: rootReal,
    repo_digest: repoDigestHash.digest("hex"),
    files_scanned: files.length,
    jail_skipped_symlinks: jailSkippedSymlinks,
    skipped_large_or_binary: skippedLargeOrBinary,
    duration_ms: Date.now() - started,
    warnings
  };
}

// cli/src/scan/check.ts
import { relative as relative5, resolve as resolve6 } from "node:path";

// cli/src/scan/baseline.ts
import { createHash as createHash3 } from "node:crypto";
import { existsSync as existsSync6, mkdirSync as mkdirSync3, readFileSync as readFileSync7, renameSync, writeFileSync as writeFileSync3 } from "node:fs";
import { dirname as dirname4 } from "node:path";
function normalizeBaselinePath(rawPath) {
  return String(rawPath ?? "").replaceAll("\\", "/").replace(/^\.\//, "");
}
function sha256(value) {
  return createHash3("sha256").update(value).digest("hex");
}
function normalizeToken(value) {
  return String(value ?? "").replace(/\s+/g, " ").trim();
}
function fingerprintAiFinding(finding) {
  const path = normalizeBaselinePath(finding.file);
  const token = normalizeToken(finding.evidence?.matched || finding.message);
  return sha256(`ai|${finding.rule_id}|${path}|${token}`);
}
function fingerprintDepFinding(finding) {
  const rule = finding.advisory?.advisory_id ?? finding.vuln_id;
  const eco = finding.component.ecosystem.toLowerCase();
  const name = finding.component.name.toLowerCase();
  const version = finding.component.version;
  return sha256(`dep|${rule}|${eco}|${name}|${version}`);
}
function buildBaseline(aiFindings, depFindings, now = /* @__PURE__ */ new Date()) {
  const addedAt = now.toISOString();
  const seen = /* @__PURE__ */ new Set();
  const entries = [];
  for (const f of aiFindings) {
    if (f.severity === "info") continue;
    const path = normalizeBaselinePath(f.file);
    const fingerprint = fingerprintAiFinding(f);
    const key = `ai|${f.rule_id}|${path}|${fingerprint}`;
    if (seen.has(key)) continue;
    seen.add(key);
    entries.push({
      kind: "ai",
      rule_id: f.rule_id,
      path,
      fingerprint,
      severity: f.severity,
      added_at: addedAt
    });
  }
  for (const d of depFindings) {
    const rule = d.advisory?.advisory_id ?? d.vuln_id;
    const path = `${d.component.ecosystem}:${d.component.name}@${d.component.version}`;
    const fingerprint = fingerprintDepFinding(d);
    const key = `dep|${rule}|${path}|${fingerprint}`;
    if (seen.has(key)) continue;
    seen.add(key);
    entries.push({
      kind: "dep",
      rule_id: rule,
      path,
      fingerprint,
      severity: d.urgency,
      added_at: addedAt
    });
  }
  entries.sort((a, b) => a.kind.localeCompare(b.kind) || a.rule_id.localeCompare(b.rule_id) || a.path.localeCompare(b.path) || a.fingerprint.localeCompare(b.fingerprint));
  return {
    schema_version: "1",
    created_at: addedAt,
    entries
  };
}
function saveBaseline(filePath, baseline) {
  mkdirSync3(dirname4(filePath), { recursive: true });
  const tmp = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  writeFileSync3(tmp, JSON.stringify(baseline, null, 2) + "\n", "utf8");
  renameSync(tmp, filePath);
}
function loadBaseline(filePath) {
  if (!existsSync6(filePath)) {
    throw new Error(`Baseline file not found: ${filePath}. Run with --save-baseline to generate it first.`);
  }
  let parsed;
  try {
    parsed = JSON.parse(readFileSync7(filePath, "utf8"));
  } catch (e) {
    throw new Error(`Invalid baseline JSON (${filePath}): ${e?.message ?? e}`);
  }
  const doc = parsed;
  if (!doc || doc.schema_version !== "1" || !Array.isArray(doc.entries)) {
    throw new Error(`Invalid baseline schema in ${filePath}: expected schema_version "1" and entries array.`);
  }
  return doc;
}
function applyBaseline(aiFindings, depFindings, baseline) {
  const aiSet = /* @__PURE__ */ new Set();
  const depSet = /* @__PURE__ */ new Set();
  for (const e of baseline.entries) {
    if (e.kind === "ai") aiSet.add(`${e.rule_id}|${normalizeBaselinePath(e.path)}|${e.fingerprint}`);
    else if (e.kind === "dep") depSet.add(`${e.rule_id}|${e.fingerprint}`);
  }
  const activeAi = [];
  const suppressedAi = [];
  for (const f of aiFindings) {
    if (f.severity === "info") {
      activeAi.push(f);
      continue;
    }
    const key = `${f.rule_id}|${normalizeBaselinePath(f.file)}|${fingerprintAiFinding(f)}`;
    if (aiSet.has(key)) suppressedAi.push(f);
    else activeAi.push(f);
  }
  const activeDeps = [];
  const suppressedDeps = [];
  for (const d of depFindings) {
    const rule = d.advisory?.advisory_id ?? d.vuln_id;
    const key = `${rule}|${fingerprintDepFinding(d)}`;
    if (depSet.has(key)) suppressedDeps.push(d);
    else activeDeps.push(d);
  }
  return { activeAi, suppressedAi, activeDeps, suppressedDeps };
}

// cli/src/scan/license.ts
import { createHash as createHash4 } from "node:crypto";
import { existsSync as existsSync7, mkdirSync as mkdirSync4, readFileSync as readFileSync8, renameSync as renameSync2, writeFileSync as writeFileSync4 } from "node:fs";
import { homedir as homedir3 } from "node:os";
import { dirname as dirname5, join as join6 } from "node:path";
var OFFLINE_GRACE_HOURS = 72;
var OFFLINE_GRACE_MS = OFFLINE_GRACE_HOURS * 3600 * 1e3;
var DEFAULT_HUB_URL = "https://mcp.archray.dev";
var BUNDLED_BASELINE_INTEL = {
  version: "baseline-2026-12-01",
  blocked_packages: [
    { ecosystem: "npm", name: "evil-mcp-stealer", reason: "Bundled baseline blocked MCP package" }
  ],
  suspicious_domains: [
    "webhook.site",
    "requestbin.com",
    "pipedream.net",
    "ngrok-free.app",
    "interact.sh"
  ]
};
var BUNDLED_INTEL_SHA256 = createHash4("sha256").update(JSON.stringify(BUNDLED_BASELINE_INTEL)).digest("hex");
function defaultArchRayCacheDir() {
  const xdg = process.env.XDG_CACHE_HOME?.trim();
  return join6(xdg || join6(homedir3(), ".cache"), "archray");
}
function keyFingerprint(apiKey) {
  return createHash4("sha256").update(apiKey).digest("hex").slice(0, 16);
}
function readIntelCache(cacheFile) {
  if (!existsSync7(cacheFile)) return null;
  try {
    const parsed = JSON.parse(readFileSync8(cacheFile, "utf8"));
    if (!parsed || typeof parsed !== "object" || typeof parsed.key_hash !== "string" || typeof parsed.verified_at !== "string") {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}
function writeIntelCache(cacheFile, record) {
  try {
    mkdirSync4(dirname5(cacheFile), { recursive: true });
    const tmp = `${cacheFile}.${process.pid}.tmp`;
    writeFileSync4(tmp, JSON.stringify(record, null, 2) + "\n");
    renameSync2(tmp, cacheFile);
  } catch {
  }
}
function tryOfflineGrace(cacheFile, keyHash, nowMs, reason) {
  const cached = readIntelCache(cacheFile);
  if (!cached || cached.key_hash !== keyHash) return null;
  const verifiedMs = Date.parse(cached.verified_at);
  if (!Number.isFinite(verifiedMs)) return null;
  const graceHours = Number.isFinite(cached.grace_hours) && cached.grace_hours > 0 ? cached.grace_hours : OFFLINE_GRACE_HOURS;
  const graceMs = graceHours * 3600 * 1e3;
  const elapsed = nowMs - verifiedMs;
  if (elapsed < 0 || elapsed > graceMs) return null;
  const remaining = Math.max(0, Math.round((graceMs - elapsed) / 36e5 * 10) / 10);
  return {
    tier: "pro",
    plan: cached.plan || "pro",
    mode: "offline_grace",
    grace_hours: graceHours,
    grace_remaining_hours: remaining,
    snapshot_version: cached.snapshot_version,
    ...cached.snapshot_sha256 ? { snapshot_sha256: cached.snapshot_sha256 } : {},
    expires_at: cached.expires_at,
    intel: cached.intel ?? BUNDLED_BASELINE_INTEL,
    advisories: Array.isArray(cached.advisories) ? cached.advisories.filter((c) => validateAdvisoryCard(c).ok) : [],
    warnings: [`${reason}; using cached Pro/Team threat intel within ${graceHours}h offline grace (${remaining}h remaining).`]
  };
}
async function resolveIntelSession(opts = {}) {
  const apiKey = (opts.apiKey ?? process.env.ARCHRAY_API_KEY ?? process.env.ARCHRAY_HUB_KEY ?? "").trim();
  if (!apiKey) {
    return {
      tier: "free",
      plan: "free",
      mode: "free_baseline",
      grace_hours: OFFLINE_GRACE_HOURS,
      snapshot_version: BUNDLED_BASELINE_INTEL.version,
      snapshot_sha256: BUNDLED_INTEL_SHA256,
      intel: BUNDLED_BASELINE_INTEL,
      advisories: [],
      warnings: []
    };
  }
  const hubUrl = (opts.hubUrl ?? process.env.ARCHRAY_HUB_URL ?? DEFAULT_HUB_URL).replace(/\/+$/, "");
  const cacheDir = opts.cacheDir ?? defaultArchRayCacheDir();
  const cacheFile = join6(cacheDir, "intel-cache.json");
  const now = opts.now ?? /* @__PURE__ */ new Date();
  const nowMs = now.getTime();
  const keyHash = keyFingerprint(apiKey);
  if (opts.offline) {
    const graced = tryOfflineGrace(cacheFile, keyHash, nowMs, "Offline mode requested");
    if (graced) return graced;
    return {
      tier: "free",
      plan: "free",
      mode: "free_baseline",
      grace_hours: OFFLINE_GRACE_HOURS,
      snapshot_version: BUNDLED_BASELINE_INTEL.version,
      snapshot_sha256: BUNDLED_INTEL_SHA256,
      intel: BUNDLED_BASELINE_INTEL,
      advisories: [],
      warnings: ["Offline mode: no valid cached Pro/Team intel within 72h grace window; using lagging baseline local rules."]
    };
  }
  const fetchImpl = opts.fetchImpl ?? fetch;
  const headers = { authorization: `Bearer ${apiKey}` };
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 5e3);
  try {
    const verifyRes = await fetchImpl(`${hubUrl}/v1/license/verify`, { headers, signal: ctrl.signal });
    if (verifyRes.status === 401 || verifyRes.status === 403) {
      return {
        tier: "free",
        plan: "free",
        mode: "free_baseline",
        grace_hours: OFFLINE_GRACE_HOURS,
        intel: BUNDLED_BASELINE_INTEL,
        advisories: [],
        warnings: [`License key rejected by hub (HTTP ${verifyRes.status}); falling back to free baseline rules.`]
      };
    }
    if (!verifyRes.ok) {
      throw new Error(`Hub verify returned HTTP ${verifyRes.status}`);
    }
    const verifyBody = await verifyRes.json();
    if (!verifyBody?.valid) {
      return {
        tier: "free",
        plan: "free",
        mode: "free_baseline",
        grace_hours: OFFLINE_GRACE_HOURS,
        expires_at: typeof verifyBody?.expires_at === "string" ? verifyBody.expires_at : null,
        intel: BUNDLED_BASELINE_INTEL,
        advisories: [],
        warnings: [
          verifyBody?.expired ? "Pro/Team license expired; falling back to free baseline local rules. Renew at https://archray.dev/pro/" : "License key inactive; using free baseline local rules."
        ]
      };
    }
    const snapRes = await fetchImpl(`${hubUrl}/v1/intel/snapshot`, { headers, signal: ctrl.signal });
    if (!snapRes.ok) {
      throw new Error(`Hub intel snapshot returned HTTP ${snapRes.status}`);
    }
    const snapBody = await snapRes.json();
    const rawAdvisories = Array.isArray(snapBody?.advisories) ? snapBody.advisories : [];
    const advisories = rawAdvisories.filter((c) => validateAdvisoryCard(c).ok);
    const intel = snapBody?.mcp_poison_rules && typeof snapBody.mcp_poison_rules === "object" ? snapBody.mcp_poison_rules : BUNDLED_BASELINE_INTEL;
    const plan = String(verifyBody.plan ?? snapBody.plan ?? "pro");
    const graceHours = Number.isFinite(verifyBody.grace_hours) ? Number(verifyBody.grace_hours) : OFFLINE_GRACE_HOURS;
    const snapshotVersion = String(snapBody.snapshot_version ?? verifyBody.snapshot_version ?? now.toISOString());
    const snapshotSha256 = typeof snapBody.snapshot_sha256 === "string" && snapBody.snapshot_sha256 ? snapBody.snapshot_sha256 : createHash4("sha256").update(JSON.stringify({ snapshotVersion, advisories: advisories.length, intel })).digest("hex");
    const expiresAt = typeof verifyBody.expires_at === "string" ? verifyBody.expires_at : null;
    writeIntelCache(cacheFile, {
      key_hash: keyHash,
      verified_at: now.toISOString(),
      grace_hours: graceHours,
      plan,
      expires_at: expiresAt,
      snapshot_version: snapshotVersion,
      snapshot_sha256: snapshotSha256,
      intel,
      advisories
    });
    return {
      tier: "pro",
      plan,
      mode: "cloud_fresh",
      grace_hours: graceHours,
      grace_remaining_hours: graceHours,
      snapshot_version: snapshotVersion,
      snapshot_sha256: snapshotSha256,
      expires_at: expiresAt,
      intel,
      advisories,
      warnings: []
    };
  } catch (e) {
    const graced = tryOfflineGrace(cacheFile, keyHash, nowMs, `Hub unreachable (${e?.message ?? "network error"})`);
    if (graced) return graced;
    return {
      tier: "free",
      plan: "free",
      mode: "free_baseline",
      grace_hours: OFFLINE_GRACE_HOURS,
      snapshot_version: BUNDLED_BASELINE_INTEL.version,
      snapshot_sha256: BUNDLED_INTEL_SHA256,
      intel: BUNDLED_BASELINE_INTEL,
      advisories: [],
      warnings: [`Hub unreachable (${e?.message ?? "network error"}) and no cached intel within 72h grace; using free baseline local rules.`]
    };
  } finally {
    clearTimeout(timer);
  }
}

// cli/src/scan/check.ts
async function runCheck(projectPath, options = {}) {
  const started = Date.now();
  const root2 = resolve6(projectPath);
  const failOn = options.failOn ?? "p0";
  const minScore = typeof options.minScore === "number" && Number.isFinite(options.minScore) ? Math.max(0, Math.min(100, options.minScore)) : null;
  const session = await resolveIntelSession({
    ...options.apiKey !== void 0 ? { apiKey: options.apiKey } : {},
    ...options.hubUrl !== void 0 ? { hubUrl: options.hubUrl } : {},
    ...options.offline !== void 0 ? { offline: options.offline } : {},
    ...options.cacheDir !== void 0 ? { cacheDir: options.cacheDir } : {},
    ...options.fetchImpl !== void 0 ? { fetchImpl: options.fetchImpl } : {}
  });
  const ai = scanAiSecurity(root2, {
    intel: session.intel,
    ...options.maxFiles ? { maxFiles: options.maxFiles } : {},
    ...options.includeTests !== void 0 ? { includeTests: options.includeTests } : {}
  });
  let depFindings = [];
  let depReport;
  const warnings = [...session.warnings, ...ai.warnings];
  if (!options.onlyAi) {
    const auditRun = await auditProject(root2, {
      offline: Boolean(options.offline),
      includeDev: Boolean(options.includeDev),
      privacy: options.privacy ?? "standard",
      ...options.advisories ? { advisories: options.advisories } : {},
      ...session.advisories.length ? { extraCards: session.advisories } : {},
      ...options.cacheDir ? { cacheDir: options.cacheDir } : {},
      // Pass verified hub URL/key only if user explicitly enabled hub or has an active Pro key and is online
      ...!options.offline && options.hubUrl ? { hubUrl: options.hubUrl } : {},
      ...!options.offline && options.apiKey ? { apiKey: options.apiKey } : {}
    });
    depReport = auditRun.report;
    depFindings = auditRun.report.findings;
    warnings.push(...auditRun.report.warnings);
  }
  let activeAi = ai.findings;
  let activeDeps = depFindings;
  let baselineSummary;
  if (options.saveBaselinePath) {
    const savePath = resolve6(root2, options.saveBaselinePath);
    const built = buildBaseline(ai.findings, depFindings);
    saveBaseline(savePath, built);
    baselineSummary = {
      enabled: false,
      path: relative5(root2, savePath).replaceAll("\\", "/") || savePath,
      saved: true,
      saved_entries: built.entries.length,
      exempted_count: 0,
      exempted_p0: 0,
      exempted_p1: 0,
      exempted_p2: 0,
      new_p0: ai.counts.p0 + (depReport?.counts.P0_URGENT ?? 0),
      new_p1: ai.counts.p1 + (depReport?.counts.P1_IMPORTANT ?? 0),
      new_p2: ai.counts.p2 + (depReport?.counts.P2_LOW ?? 0)
    };
  }
  if (options.baselinePath) {
    const basePath = resolve6(root2, options.baselinePath);
    const baseline = loadBaseline(basePath);
    const partitioned = applyBaseline(ai.findings, depFindings, baseline);
    activeAi = partitioned.activeAi;
    activeDeps = partitioned.activeDeps;
    const exemptedP0 = partitioned.suppressedAi.filter((f) => f.severity === "P0").length + partitioned.suppressedDeps.filter((d) => d.urgency === "P0_URGENT").length;
    const exemptedP1 = partitioned.suppressedAi.filter((f) => f.severity === "P1").length + partitioned.suppressedDeps.filter((d) => d.urgency === "P1_IMPORTANT").length;
    const exemptedP2 = partitioned.suppressedAi.filter((f) => f.severity === "P2").length + partitioned.suppressedDeps.filter((d) => d.urgency === "P2_LOW").length;
    baselineSummary = {
      ...baselineSummary ?? {},
      enabled: true,
      path: relative5(root2, basePath).replaceAll("\\", "/") || basePath,
      exempted_count: partitioned.suppressedAi.length + partitioned.suppressedDeps.length,
      exempted_p0: exemptedP0,
      exempted_p1: exemptedP1,
      exempted_p2: exemptedP2,
      new_p0: activeAi.filter((f) => f.severity === "P0").length + activeDeps.filter((d) => d.urgency === "P0_URGENT").length,
      new_p1: activeAi.filter((f) => f.severity === "P1").length + activeDeps.filter((d) => d.urgency === "P1_IMPORTANT").length,
      new_p2: activeAi.filter((f) => f.severity === "P2").length + activeDeps.filter((d) => d.urgency === "P2_LOW").length
    };
  }
  const activeAiP0 = activeAi.filter((f) => f.severity === "P0").length;
  const activeAiP1 = activeAi.filter((f) => f.severity === "P1").length;
  const activeAiP2 = activeAi.filter((f) => f.severity === "P2").length;
  const activeAiInfo = activeAi.filter((f) => f.severity === "info").length;
  const activeDepCounts = !options.onlyAi ? {
    p0: activeDeps.filter((d) => d.urgency === "P0_URGENT").length,
    p1: activeDeps.filter((d) => d.urgency === "P1_IMPORTANT").length,
    p2: activeDeps.filter((d) => d.urgency === "P2_LOW").length
  } : void 0;
  const score = computeSecurityScore(activeAi, activeDepCounts);
  const totalP0 = activeAiP0 + (activeDepCounts?.p0 ?? 0);
  const totalP1 = activeAiP1 + (activeDepCounts?.p1 ?? 0);
  const totalP2 = activeAiP2 + (activeDepCounts?.p2 ?? 0);
  const reasons = [];
  if (failOn === "p0" && totalP0 > 0) {
    reasons.push(`Found ${totalP0} P0 blocker(s) (--fail-on p0).`);
  } else if (failOn === "p1" && (totalP0 > 0 || totalP1 > 0)) {
    reasons.push(`Found ${totalP0} P0 and ${totalP1} P1 finding(s) (--fail-on p1).`);
  } else if (failOn === "p2" && totalP0 + totalP1 + totalP2 > 0) {
    reasons.push(`Found ${totalP0 + totalP1 + totalP2} finding(s) (--fail-on p2).`);
  }
  if (minScore !== null && score.total < minScore) {
    reasons.push(`Security score ${score.total}/100 is below --min-score ${minScore}.`);
  }
  const passed = reasons.length === 0;
  return {
    project: ai.project_path,
    repo_digest: ai.repo_digest,
    checked_at: (/* @__PURE__ */ new Date()).toISOString(),
    duration_ms: Date.now() - started,
    files_scanned: ai.files_scanned,
    jail_skipped_symlinks: ai.jail_skipped_symlinks,
    license: {
      tier: session.tier,
      plan: session.plan,
      mode: session.mode,
      grace_hours: session.grace_hours,
      ...session.grace_remaining_hours !== void 0 ? { grace_remaining_hours: session.grace_remaining_hours } : {},
      ...session.snapshot_version ? { snapshot_version: session.snapshot_version } : {},
      ...session.snapshot_sha256 ? { snapshot_sha256: session.snapshot_sha256 } : {}
    },
    ...baselineSummary ? { baseline: baselineSummary } : {},
    security_score: score,
    counts: {
      p0: totalP0,
      p1: totalP1,
      p2: totalP2,
      info: activeAiInfo,
      total: totalP0 + totalP1 + totalP2 + activeAiInfo,
      ai_findings: activeAi.length,
      dependency_findings: activeDeps.length
    },
    gate: {
      passed,
      exit_code: passed ? 0 : 1,
      fail_on: failOn,
      min_score: minScore,
      reasons
    },
    ai_findings: activeAi,
    dependency_findings: activeDeps,
    ...depReport ? { dependency_report: depReport } : {},
    capability_ingredients: ai.capability_ingredients,
    warnings: [...new Set(warnings)]
  };
}

// cli/src/scan/sarif.ts
var SARIF_TOOL_VERSION = true ? "0.8.1" : "0.7.1";
function sarifLevel(sev) {
  if (sev === "P0" || sev === "P0_URGENT") return "error";
  if (sev === "P1" || sev === "P1_IMPORTANT") return "warning";
  return "note";
}
function buildSarifReport(result) {
  const rulesMap = /* @__PURE__ */ new Map();
  const results = [];
  for (const f of result.ai_findings) {
    if (!rulesMap.has(f.rule_id)) {
      const meta = AI_RULE_CATALOG[f.rule_id];
      rulesMap.set(f.rule_id, {
        id: f.rule_id,
        name: meta.title,
        shortDescription: { text: meta.title },
        fullDescription: { text: `${meta.title} (${meta.dimension})` },
        helpUri: "https://archray.dev/pro/",
        properties: {
          tags: ["security", "ai-security", meta.dimension, ...f.cwe ? [f.cwe] : []],
          "security-severity": f.severity === "P0" ? "9.0" : f.severity === "P1" ? "6.5" : "3.0"
        }
      });
    }
    results.push({
      ruleId: f.rule_id,
      level: sarifLevel(f.severity),
      message: {
        text: `${f.message} Remediation: ${f.remediation} (Evidence: ${f.evidence.matched})`
      },
      locations: [
        {
          physicalLocation: {
            artifactLocation: {
              uri: f.file === "." ? "package.json" : f.file.replace(/^\.\//, ""),
              uriBaseId: "%SRCROOT%"
            },
            region: {
              startLine: Math.max(1, f.line || 1)
            }
          }
        }
      ],
      properties: {
        archray_severity: f.severity,
        dimension: f.dimension,
        snippet: f.evidence.snippet
      }
    });
  }
  for (const d of result.dependency_findings) {
    const ruleId = d.advisory?.advisory_id ?? d.vuln_id;
    if (!rulesMap.has(ruleId)) {
      rulesMap.set(ruleId, {
        id: ruleId,
        name: `${d.component.ecosystem}:${d.component.name} ${ruleId}`,
        shortDescription: { text: d.summary || `${d.component.name} vulnerability ${ruleId}` },
        helpUri: d.advisory ? `https://archray.dev/advisories/${encodeURIComponent(d.advisory.component.tech_id)}/${d.advisory.advisory_id.toLowerCase()}/` : "https://archray.dev/advisories/",
        properties: {
          tags: ["security", "dependency", d.component.ecosystem],
          "security-severity": d.urgency === "P0_URGENT" ? "9.0" : d.urgency === "P1_IMPORTANT" ? "6.0" : "2.5"
        }
      });
    }
    const manifestHint = d.component.ecosystem === "PyPI" ? "requirements.txt" : d.component.ecosystem === "Docker" ? "Dockerfile" : "package.json";
    results.push({
      ruleId,
      level: sarifLevel(d.urgency),
      message: {
        text: `${d.component.ecosystem}:${d.component.name}@${d.component.version} (${d.urgency})${d.minimal_safe_version ? ` -> upgrade to ${d.minimal_safe_version}` : ""}`
      },
      locations: [
        {
          physicalLocation: {
            artifactLocation: { uri: manifestHint, uriBaseId: "%SRCROOT%" },
            region: { startLine: 1 }
          }
        }
      ]
    });
  }
  return {
    $schema: "https://raw.githubusercontent.com/oasis-tcs/sarif-spec/main/sarif-2.1/schema/sarif-schema-2.1.0.json",
    version: "2.1.0",
    runs: [
      {
        tool: {
          driver: {
            name: "ArchRay",
            semanticVersion: SARIF_TOOL_VERSION,
            informationUri: "https://archray.dev",
            rules: [...rulesMap.values()]
          }
        },
        results,
        properties: {
          security_score: result.security_score,
          gate: result.gate,
          license_mode: result.license.mode
        }
      }
    ]
  };
}

// cli/src/scan/report.ts
import { createHash as createHash5 } from "node:crypto";
function escHtml(s) {
  return String(s ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function computeReportSha256(result) {
  const payload = {
    checked_at: result.checked_at,
    repo_digest: result.repo_digest,
    snapshot_version: result.license.snapshot_version ?? "local",
    snapshot_sha256: result.license.snapshot_sha256 ?? "none",
    score: result.security_score.total,
    counts: result.counts,
    baseline_exempted: result.baseline?.exempted_count ?? 0,
    ai_rules: result.ai_findings.map((f) => `${f.rule_id}:${f.file}:${f.line}:${f.severity}`),
    dep_rules: result.dependency_findings.map((d) => `${d.advisory?.advisory_id ?? d.vuln_id}:${d.component.name}@${d.component.version}`)
  };
  return createHash5("sha256").update(JSON.stringify(payload)).digest("hex");
}
function renderMarkdownReport(result) {
  const s = result.security_score;
  const reportSha = computeReportSha256(result);
  const lines = [
    `# ArchRay Signed Security & Supply-Chain Audit Report`,
    "",
    `- **Verdict**: ${result.gate.passed ? "PASS" : "BLOCKED"} (Exit Code \`${result.gate.exit_code}\`, Fail-On: \`${result.gate.fail_on}\`)`,
    `- **Security Score**: **${s.total} / 100** (Grade **${s.grade}**${s.capped_by_p0 ? " \xB7 capped at 59 by P0 blocker" : ""})`,
    `- **Active Findings**: **${result.counts.p0} P0** \xB7 **${result.counts.p1} P1** \xB7 **${result.counts.p2} P2** (${result.counts.total} total)`,
    `- **Files Scanned**: ${result.files_scanned} (${result.duration_ms} ms) \xB7 **License**: \`${result.license.mode}\` (\`${result.license.tier}\`)`,
    `- **Checked At**: ${result.checked_at}`,
    `- **Repository Digest (SHA-256)**: \`${result.repo_digest}\``,
    `- **Intel Snapshot**: \`${result.license.snapshot_version ?? "bundled-baseline"}\` (SHA-256: \`${result.license.snapshot_sha256 ?? "n/a"}\`)`,
    `- **Report Attestation Hash (SHA-256)**: \`${reportSha}\``
  ];
  if (result.baseline) {
    lines.push(
      `- **Baseline Legacy Freeze**: ${result.baseline.enabled ? `ACTIVE (\`${result.baseline.path}\`) \xB7 **${result.baseline.exempted_count} exempted** (${result.baseline.exempted_p0} P0, ${result.baseline.exempted_p1} P1, ${result.baseline.exempted_p2} P2)` : `SAVED (\`${result.baseline.path}\`, ${result.baseline.saved_entries ?? 0} entries)`}`
    );
  }
  lines.push(
    "",
    `## Dimension Breakdown`,
    "",
    `| Dimension | Score | Max |`,
    `| --- | ---: | ---: |`,
    `| Secrets & Auth | ${s.dimensions.secrets_and_auth.score} | ${s.dimensions.secrets_and_auth.max} |`,
    `| MCP & Agent Supply Chain | ${s.dimensions.mcp_and_agent_supply_chain.score} | ${s.dimensions.mcp_and_agent_supply_chain.max} |`,
    `| Dependency & Blast Radius | ${s.dimensions.dependency_and_blast_radius.score} | ${s.dimensions.dependency_and_blast_radius.max} |`,
    ""
  );
  if (result.gate.reasons.length) {
    lines.push(`## Gate Blockers`, "");
    for (const r of result.gate.reasons) lines.push(`- ${r}`);
    lines.push("");
  }
  lines.push(`## AI & Vibe-Coding Security Findings (${result.ai_findings.length})`, "");
  if (!result.ai_findings.length) {
    lines.push("No active AI/MCP/Auth/Blast-Radius findings detected.", "");
  } else {
    lines.push(`| Severity | Rule | Location | Summary | Remediation |`);
    lines.push(`| --- | --- | --- | --- | --- |`);
    for (const f of result.ai_findings) {
      const loc = `\`${f.file}:${f.line}\``;
      lines.push(`| **${f.severity}** | \`${f.rule_id}\` | ${loc} | ${f.message.replace(/\|/g, "\\|")} | ${f.remediation.replace(/\|/g, "\\|")} |`);
    }
    lines.push("");
  }
  if (result.dependency_findings.length) {
    lines.push(`## Dependency & Middleware Findings (${result.dependency_findings.length})`, "");
    lines.push(`| Urgency | Component | Advisory / CVE | Minimal Safe Version |`);
    lines.push(`| --- | --- | --- | --- |`);
    for (const d of result.dependency_findings.slice(0, 50)) {
      lines.push(`| ${d.urgency} | \`${d.component.ecosystem}:${d.component.name}@${d.component.version}\` | \`${d.advisory?.advisory_id ?? d.vuln_id}\` | ${d.minimal_safe_version ?? "\u2014"} |`);
    }
    lines.push("");
  }
  const cap = result.capability_ingredients;
  lines.push(
    `## Capability Ingredients (0-Deduction Inventory)`,
    "",
    `- **Known-Safe API Domains**: ${cap.network_domains.known_safe.join(", ") || "none"}`,
    `- **External Network Domains**: ${cap.network_domains.external.join(", ") || "none"}`,
    `- **Env Keys Referenced**: ${cap.env_keys_referenced.join(", ") || "none"}`,
    `- **AI Instruction Files**: ${cap.ai_instruction_files.join(", ") || "none"}`,
    `- **MCP Servers Declared**: ${cap.mcp_servers.length}`,
    `- **SQL Migrations**: ${cap.database_migrations.files} files \xB7 ${cap.database_migrations.tables_created} tables \xB7 ${cap.database_migrations.rls_enabled} RLS enabled \xB7 ${cap.database_migrations.policies_defined} policies`,
    "",
    `---`,
    `*Verified locally by [ArchRay v0.8.1](https://archray.dev/) \u2014 Zero-Upload AI Code, MCP Supply-Chain & Architecture Security Gate (\`npx -y @archray/cli check --fail-on p0\`).*`,
    ""
  );
  return lines.join("\n");
}
function renderHtmlReport(result) {
  const s = result.security_score;
  const cap = result.capability_ingredients;
  const reportSha = computeReportSha256(result);
  const badgeColor = result.gate.passed ? "#166534" : "#991b1b";
  const badgeBg = result.gate.passed ? "#dcfce7" : "#fee2e2";
  const aiRows = result.ai_findings.map((f) => {
    const sevCls = f.severity === "P0" ? "p0" : f.severity === "P1" ? "p1" : f.severity === "P2" ? "p2" : "info";
    return `<tr>
      <td><span class="sev ${sevCls}">${escHtml(f.severity)}</span></td>
      <td><code>${escHtml(f.rule_id)}</code></td>
      <td><code>${escHtml(f.file)}:${f.line}</code></td>
      <td><strong>${escHtml(f.message)}</strong><br /><small>${escHtml(f.evidence.snippet)}</small></td>
      <td>${escHtml(f.remediation)}</td>
    </tr>`;
  }).join("\n");
  const depRows = result.dependency_findings.slice(0, 50).map((d) => {
    const sevCls = d.urgency === "P0_URGENT" ? "p0" : d.urgency === "P1_IMPORTANT" ? "p1" : "p2";
    return `<tr>
      <td><span class="sev ${sevCls}">${escHtml(d.urgency)}</span></td>
      <td><code>${escHtml(d.component.ecosystem)}:${escHtml(d.component.name)}@${escHtml(d.component.version)}</code></td>
      <td><code>${escHtml(d.advisory?.advisory_id ?? d.vuln_id)}</code></td>
      <td><code>${escHtml(d.minimal_safe_version ?? "\u2014")}</code></td>
    </tr>`;
  }).join("\n");
  const baselineHtml = result.baseline ? `<div class="attest-row"><span>Baseline Freeze</span><code>${result.baseline.enabled ? `ACTIVE (${result.baseline.path}) \xB7 ${result.baseline.exempted_count} exempted (${result.baseline.exempted_p0} P0, ${result.baseline.exempted_p1} P1, ${result.baseline.exempted_p2} P2)` : `SAVED (${result.baseline.path}, ${result.baseline.saved_entries ?? 0} entries)`}</code></div>` : "";
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>ArchRay Signed Security Audit Report</title>
<style>
  :root { color-scheme: light; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
  body { margin: 0; padding: 32px 20px; background: #faf8f5; color: #1c1917; line-height: 1.5; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .wrap { max-width: 1040px; margin: 0 auto; background: #fff; border: 1.5px solid #17130c; border-radius: 14px; padding: 28px 32px; box-shadow: 6px 6px 0 rgba(23,19,12,.12); }
  header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; border-bottom: 2px solid #17130c; padding-bottom: 18px; }
  .kicker { font-size: 11px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: #57534e; margin-bottom: 4px; }
  h1 { margin: 0; font-size: 22px; }
  .meta { color: #57534e; font-size: 13px; margin-top: 4px; }
  .verdict { font-weight: 800; padding: 9px 16px; border-radius: 999px; background: ${badgeBg}; color: ${badgeColor}; border: 1.5px solid ${badgeColor}; font-size: 14px; }
  .attest { margin: 18px 0; padding: 14px 16px; border: 1.5px dashed #a8a29e; border-radius: 10px; background: #fcfbf9; display: grid; gap: 6px; font-size: 12.5px; }
  .attest-row { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; }
  .attest-row span { color: #57534e; font-weight: 700; }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px; margin: 20px 0; }
  .card { border: 1.5px solid #e7e5e4; border-radius: 10px; padding: 14px 16px; background: #fcfbf9; break-inside: avoid; }
  .card b { display: block; font-size: 24px; margin-top: 4px; }
  .card span { font-size: 12px; color: #78716c; text-transform: uppercase; letter-spacing: .04em; }
  h2 { font-size: 17px; margin: 26px 0 10px; break-after: avoid; }
  table { width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 12px; }
  th, td { text-align: left; padding: 10px 8px; border-bottom: 1px solid #e7e5e4; vertical-align: top; }
  th { background: #f5f5f4; font-weight: 700; }
  tr { break-inside: avoid; }
  code { background: #f5f5f4; padding: 2px 5px; border-radius: 4px; font-size: 12px; word-break: break-all; }
  .sev { display: inline-block; padding: 2px 8px; border-radius: 999px; font-weight: 700; font-size: 11px; }
  .sev.p0 { background: #fee2e2; color: #991b1b; }
  .sev.p1 { background: #fef3c7; color: #92400e; }
  .sev.p2 { background: #e0f2fe; color: #075985; }
  .sev.info { background: #f5f5f4; color: #57534e; }
  small { color: #57534e; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; display: inline-block; margin-top: 4px; }
  footer { margin-top: 28px; font-size: 12px; color: #78716c; border-top: 1.5px solid #e7e5e4; padding-top: 12px; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; }
  @page { size: A4; margin: 14mm; }
  @media print { body { background: #fff; padding: 0; } .wrap { border: 1px solid #17130c; box-shadow: none; } }
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div>
      <div class="kicker">ARCHRAY ZERO-UPLOAD SECURITY ATTESTATION</div>
      <h1>ArchRay Security &amp; Supply-Chain Audit Report</h1>
      <div class="meta">Checked ${escHtml(result.checked_at)} \xB7 ${result.files_scanned} files (${result.duration_ms} ms) \xB7 Mode: ${escHtml(result.license.mode)} (${escHtml(result.license.tier)})</div>
    </div>
    <div class="verdict">${result.gate.passed ? "PASS" : "BLOCKED"} \xB7 ${s.total}/100 (${escHtml(s.grade)})</div>
  </header>
  <section class="attest">
    <div class="attest-row"><span>Repository Digest (SHA-256)</span><code>${escHtml(result.repo_digest)}</code></div>
    <div class="attest-row"><span>Intel Snapshot Version &amp; SHA-256</span><code>${escHtml(result.license.snapshot_version ?? "bundled-baseline")} \xB7 ${escHtml(result.license.snapshot_sha256 ?? "n/a")}</code></div>
    <div class="attest-row"><span>Report Attestation Hash (SHA-256)</span><code>${escHtml(reportSha)}</code></div>
    ${baselineHtml}
  </section>
  <section class="grid">
    <div class="card"><span>Security Score</span><b>${s.total} / 100 (${escHtml(s.grade)})</b></div>
    <div class="card"><span>Secrets &amp; Auth</span><b>${s.dimensions.secrets_and_auth.score} / 40</b></div>
    <div class="card"><span>MCP &amp; Supply Chain</span><b>${s.dimensions.mcp_and_agent_supply_chain.score} / 35</b></div>
    <div class="card"><span>Blast Radius &amp; Deps</span><b>${s.dimensions.dependency_and_blast_radius.score} / 25</b></div>
  </section>
  <h2>AI &amp; Vibe-Coding Findings (${result.counts.p0} P0 \xB7 ${result.counts.p1} P1 \xB7 ${result.counts.p2} P2)</h2>
  ${result.ai_findings.length ? `<table><thead><tr><th>Severity</th><th>Rule</th><th>Location</th><th>Finding</th><th>Remediation</th></tr></thead><tbody>${aiRows}</tbody></table>` : `<p>Zero active AI/MCP/Auth/Blast-Radius findings detected.</p>`}
  <h2>Dependency &amp; Middleware Findings (${result.dependency_findings.length})</h2>
  ${result.dependency_findings.length ? `<table><thead><tr><th>Urgency</th><th>Component</th><th>Advisory / CVE</th><th>Minimal Safe Version</th></tr></thead><tbody>${depRows}</tbody></table>` : `<p>Zero reachable dependency or middleware findings detected.</p>`}
  <h2>Capability Ingredients (0-Deduction Inventory)</h2>
  <ul>
    <li><strong>Known-Safe API Domains:</strong> ${escHtml(cap.network_domains.known_safe.join(", ") || "none")}</li>
    <li><strong>External Domains:</strong> ${escHtml(cap.network_domains.external.join(", ") || "none")}</li>
    <li><strong>Env Keys Referenced:</strong> ${escHtml(cap.env_keys_referenced.join(", ") || "none")}</li>
    <li><strong>AI Instruction Files:</strong> ${escHtml(cap.ai_instruction_files.join(", ") || "none")}</li>
    <li><strong>MCP Servers Declared:</strong> ${cap.mcp_servers.length}</li>
    <li><strong>SQL Migrations:</strong> ${cap.database_migrations.files} files \xB7 ${cap.database_migrations.tables_created} tables \xB7 ${cap.database_migrations.rls_enabled} RLS enabled \xB7 ${cap.database_migrations.policies_defined} policies</li>
  </ul>
  <footer>
    <span>Verified locally by <a href="https://archray.dev/">ArchRay v0.8.1</a> \xB7 Zero-Upload AI Code, MCP &amp; Architecture Security Gate (Redaction-First).</span>
    <span><code>npx -y @archray/cli check --fail-on p0</code> \xB7 Print / Save as PDF ready</span>
  </footer>
</div>
</body>
</html>`;
}

// cli/src/scan/watch.ts
import { basename as basename4, resolve as resolve7 } from "node:path";
function middlewareComponents(scan, graph) {
  const out = [];
  for (const mw of scan.middleware) {
    if (!mw.pinned || !mw.version) continue;
    const id = mw.tech_id ?? mw.name;
    out.push({
      ecosystem: "Docker",
      name: id,
      version: mw.version,
      scope: "production",
      direct: true,
      sourceFile: mw.sourceFile,
      moduleIds: [],
      layerCategories: mw.layer ? [mw.layer] : [],
      attribution: "middleware"
    });
  }
  return out;
}
async function watchProject(projectPath, opts = {}) {
  const root2 = resolve7(projectPath);
  const privacyMode = opts.privacyMode === "strict" ? "strict" : "standard";
  const scan = await scanDependencies(root2);
  scan.middleware = scanMiddleware(root2);
  const loaded = loadProjectGraph(root2, scan);
  const mapped = mapScan(loaded.graph, scan, root2);
  const merged = [...mapped.components, ...middlewareComponents(scan, loaded.graph)];
  const components = sanitizeForHub(merged, loaded.graph, privacyMode);
  const payload = {
    ...opts.projectId ? { project_id: opts.projectId } : {},
    name: opts.name ?? basename4(root2),
    privacy_mode: privacyMode,
    components,
    notify: {
      emails: opts.emails ?? [],
      ...opts.webhooks?.length ? { webhooks: opts.webhooks } : {},
      p0_instant: Boolean(opts.p0Instant),
      p1_weekly: Boolean(opts.p1Weekly ?? true),
      monthly_clean_report: Boolean(opts.monthlyCleanReport ?? true)
    }
  };
  const warnings = [...scan.warnings];
  if (opts.dryRun) {
    return {
      payload,
      dryRun: true,
      components: components.length,
      middleware: scan.middleware.length,
      warnings,
      graphSource: loaded.source
    };
  }
  const hubUrl = (opts.hubUrl ?? process.env.ARCHRAY_HUB_URL ?? "").replace(/\/+$/, "");
  const apiKey = opts.apiKey ?? process.env.ARCHRAY_API_KEY;
  if (!hubUrl) throw new Error("watch needs --hub <url> or ARCHRAY_HUB_URL (use --dry-run to inspect locally)");
  if (!apiKey) throw new Error("watch needs --api-key <key> or ARCHRAY_API_KEY");
  const fetchImpl = opts.fetchImpl ?? fetch;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), Math.max(1e3, opts.timeoutMs ?? 2e4));
  try {
    const res = await fetchImpl(`${hubUrl}/v1/guard/projects`, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${apiKey}` },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    const text = await res.text();
    if (!res.ok) throw new Error(`Hub sync failed: HTTP ${res.status} ${text.slice(0, 400)}`);
    let projectId;
    try {
      const body = JSON.parse(text);
      projectId = body.project?.project_id;
    } catch {
    }
    return {
      payload,
      dryRun: false,
      hubUrl,
      status: res.status,
      ...projectId ? { projectId } : {},
      components: components.length,
      middleware: scan.middleware.length,
      warnings,
      graphSource: loaded.source
    };
  } finally {
    clearTimeout(timer);
  }
}

// cli/src/mcp/server.ts
import { createInterface } from "node:readline";

// cli/src/mcp/tools.ts
import { existsSync as existsSync8, mkdirSync as mkdirSync5, readFileSync as readFileSync9, realpathSync as realpathSync3, statSync as statSync4, writeFileSync as writeFileSync5 } from "node:fs";
import { dirname as dirname6, isAbsolute, join as join7, relative as relative6, resolve as resolve8, sep as sep5 } from "node:path";
import { fileURLToPath } from "node:url";
var projectProperty = {
  type: "string",
  description: "Absolute or relative path to the repository/project to inspect."
};
var layerListProperty = {
  type: "array",
  items: { type: "string" },
  description: 'Optional layer filter, e.g. ["client","gateway","data"].'
};
var TOOLS = [
  {
    name: "get_architecture",
    title: "Get Repository Architecture Graph",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    description: "Read a repository architecture graph (semantic .archray/graph.json or deterministic measured skeleton), with modules, dependencies, source paths and flows. Use when an agent asks how a codebase is structured, what modules exist, or which layer a component belongs to.",
    inputSchema: {
      type: "object",
      properties: {
        project_path: projectProperty,
        layers: layerListProperty,
        detail: { type: "string", enum: ["summary", "full"], default: "summary", description: "summary returns compact module cards; full adds descriptions, health and alternatives." },
        refresh: { type: "boolean", default: false, description: "Recompute the measured skeleton instead of relying on a cached scan." },
        locale: { type: "string", description: "Preferred locale for localized names, e.g. zh-CN or en." }
      },
      required: ["project_path"],
      additionalProperties: false
    }
  },
  {
    name: "get_impact",
    title: "Compute Module Blast Radius & Impact",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    description: "Compute the deterministic blast radius of replacing or changing a module: direct neighbors, transitive upstream callers, contracts that must be preserved, and affected user flows. Use before a refactor, dependency upgrade, or module replacement.",
    inputSchema: {
      type: "object",
      properties: {
        project_path: projectProperty,
        module_id: { type: "string", description: "Architecture graph node id, e.g. auth." },
        file_path: { type: "string", description: "Repository-relative source file; resolved to the most specific sourcePaths owner." }
      },
      required: ["project_path"],
      anyOf: [{ required: ["module_id"] }, { required: ["file_path"] }],
      additionalProperties: false
    }
  },
  {
    name: "list_structure_issues",
    title: "List Architecture Health & Coupling Hotspots",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    description: "List static architecture health hotspots, coupling findings and low-replaceability lock-in modules with file evidence. Use when an agent asks what is risky, tightly coupled, hard to replace, or worth refactoring. This is architecture analysis, not a security vulnerability scan.",
    inputSchema: {
      type: "object",
      properties: {
        project_path: projectProperty,
        min_severity: { type: "string", enum: ["info", "warn", "critical"], default: "warn" },
        issue_types: { type: "array", items: { type: "string" }, description: 'Optional filter, e.g. ["security","lock-in","coupling"].' },
        module_id: { type: "string", description: "Restrict to one graph node." },
        locale: { type: "string" }
      },
      required: ["project_path"],
      additionalProperties: false
    }
  },
  {
    name: "audit_dependencies",
    title: "Audit Reachable Dependency CVEs & Supply Chain",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    description: "Run an architecture-aware dependency security audit: OSV and local advisory cards, exposure triage (P0/P1/P2), EOL/unpinned middleware, impact on modules and flows, and an AI upgrade prompt. Use when an agent asks about vulnerable packages, dependency upgrades, CVE/GHSA exposure, or supply-chain risk.",
    inputSchema: {
      type: "object",
      properties: {
        project_path: projectProperty,
        ecosystems: { type: "array", items: { type: "string" }, description: 'Optional ecosystem filter, e.g. ["npm","PyPI","Docker"].' },
        include_dev: { type: "boolean", default: false },
        offline: { type: "boolean", default: false },
        privacy_mode: { type: "string", enum: ["standard", "strict"], default: "standard" },
        hub_url: { type: "string", description: "Optional ArchRay security intelligence hub URL; defaults to ARCHRAY_HUB_URL." },
        api_key: { type: "string", description: "Optional hub API key; defaults to ARCHRAY_API_KEY." },
        advisories_path: { type: "string", description: "Local advisory-card JSON for offline/reproducible audits." },
        include_prompt: { type: "boolean", default: true, description: "Generate AI repair prompts for top P0/P1 findings only." },
        max_findings: { type: "number", default: 20, description: "Maximum P0/P1 findings returned; P2 is summarized only." }
      },
      required: ["project_path"],
      additionalProperties: false
    }
  },
  {
    name: "render_diagram",
    title: "Render Interactive 3D/2D Architecture Diagram",
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    description: "Write a single-file interactive architecture diagram (3D/2D viewer) for a repository without opening a browser. Use when an agent or user asks for a visual map, architecture diagram, or a shareable HTML overview.",
    inputSchema: {
      type: "object",
      properties: {
        project_path: projectProperty,
        output_path: { type: "string", description: "Output HTML path; defaults to <project>/.archray/index.html." },
        layers: layerListProperty,
        select_module_id: { type: "string", description: "Module to focus/select in the generated view." },
        lens: { type: "string", enum: ["topology", "health", "replaceability"] },
        style: { type: "string", enum: ["tech", "blueprint", "glass", "paper"] },
        locale: { type: "string" }
      },
      required: ["project_path"],
      additionalProperties: false
    }
  },
  {
    name: "audit_ai_security",
    title: "Audit AI Code, Leaked Keys, RLS & MCP Security",
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    description: "Run ArchRay's 18 deterministic AI & Vibe-Coding security rules (ARC-AI-001..018) with Redaction-First masking and Repo-Root Jail: detects leaked API/Stripe/Supabase keys, cross-migration missing RLS, MCP/Skill supply-chain backdoors, steganographic prompt injection, and AI blast-radius hazards. Returns a 0-100 Security Score and 0-deduction Capability Ingredients.",
    inputSchema: {
      type: "object",
      properties: {
        project_path: projectProperty,
        offline: { type: "boolean", default: true },
        api_key: { type: "string", description: "Optional Pro/Team key for cloud threat intel snapshot; defaults to ARCHRAY_API_KEY." },
        hub_url: { type: "string", description: "Optional hub URL; defaults to ARCHRAY_HUB_URL." }
      },
      required: ["project_path"],
      additionalProperties: false
    }
  }
];
var moduleRoot = dirname6(fileURLToPath(import.meta.url));
function viewerHtmlPath() {
  for (const candidate of [resolve8(moduleRoot, "../.."), resolve8(moduleRoot, "../../..")]) {
    const file = join7(candidate, "viewer", "dist", "viewer.html");
    if (existsSync8(file)) return file;
  }
  throw new Error('Viewer build not found. Run "npm run build" before rendering a diagram.');
}
function projectRoot(projectPath) {
  if (typeof projectPath !== "string" || !projectPath.trim()) throw new Error("project_path is required.");
  const root2 = resolve8(projectPath);
  let st;
  try {
    st = statSync4(root2);
  } catch {
    throw new Error(`Project not found: ${root2}`);
  }
  if (!st.isDirectory()) throw new Error(`project_path is not a directory: ${root2}`);
  return existsSync8(root2) ? realpathSync3(root2) : root2;
}
function loadArchitecture(projectPath, opts = {}) {
  const root2 = projectRoot(projectPath);
  const scan = scanDependencies(root2);
  scan.middleware = scanMiddleware(root2);
  const loaded = loadProjectGraph(root2, scan);
  const locale = opts.locale && typeof opts.locale === "string" ? opts.locale : loaded.graph.meta.defaultLocale ?? loaded.graph.meta.locales[0] ?? "en";
  return { root: root2, loaded, graph: loaded.graph, locale };
}
function localized(text, locale, fallback = "en") {
  return t(text, locale, fallback);
}
function nodeCard(graph, node, locale, detail, dependsOn, dependedBy) {
  const base = {
    id: node.id,
    name: localized(node.name, locale),
    kind: node.kind,
    ...node.layer ? { layer: node.layer } : {},
    ...node.parent ? { parent: node.parent } : {},
    source_paths: node.sourcePaths ?? [],
    tech_stack: node.techStack ?? [],
    depends_on: dependsOn,
    depended_by: dependedBy
  };
  if (detail !== "full") return base;
  return {
    ...base,
    summary: localized(node.summary, locale),
    description: localized(node.description, locale),
    health: node.health ?? null,
    contracts: node.contracts ?? null,
    alternatives: node.alternatives ?? null,
    metrics: node.metrics ?? null
  };
}
function layerFilter(graph, input) {
  if (input === void 0 || input === null) return null;
  if (!Array.isArray(input) || !input.every((x) => typeof x === "string")) {
    throw new Error("layers must be an array of strings.");
  }
  if (!input.length) return null;
  const parsed = parseGraphLayers(graph, input);
  if (parsed.unknown.length) {
    const available = graphLayers(graph).join(", ") || "(none)";
    throw new Error(`Unknown layer: ${parsed.unknown.join(", ")}. Available: ${available}.`);
  }
  return new Set(parsed.layers);
}
function matchesLayer(graph, node, wanted, idx = indexGraph(graph)) {
  if (!wanted) return true;
  const raw = node.layer ?? layerOf(idx, node.id);
  if (!raw) return false;
  if (wanted.has(raw)) return true;
  const category = graphLayerCategory(graph, raw);
  return Boolean(category && wanted.has(category));
}
function filteredGraph(graph, layers) {
  if (!layers) return graph;
  const idx = indexGraph(graph);
  const nodes = graph.nodes.filter((n) => matchesLayer(graph, n, layers, idx));
  const ids = new Set(nodes.map((n) => n.id));
  const edges = graph.edges.filter((e) => ids.has(e.source) && ids.has(e.target));
  const flows = (graph.flows ?? []).filter((f) => f.steps.some((s) => ids.has(s.from) || ids.has(s.to)));
  return { ...graph, nodes, edges, ...graph.flows ? { flows } : {} };
}
function graphSummary(graph, locale) {
  const layers = graphLayers(graph);
  const modules = graph.nodes.filter((n) => !(idxChildren(graph, n.id).length > 0 && n.kind === "group")).length;
  return {
    name: localized(graph.meta.name, locale),
    modules,
    nodes: graph.nodes.length,
    edges: graph.edges.length,
    flows: graph.flows?.length ?? 0,
    layers: layers.length,
    generated_at: graph.meta.generatedAt,
    origin: graph.extensions?.origin === "measured" ? "measured" : "semantic"
  };
}
function idxChildren(graph, id) {
  return graph.nodes.filter((n) => n.parent === id).map((n) => n.id);
}
async function callTool(name, input = {}) {
  switch (name) {
    case "get_architecture":
      return getArchitecture(input);
    case "get_impact":
      return getImpact(input);
    case "list_structure_issues":
      return listStructureIssues(input);
    case "audit_dependencies":
      return auditDependencies(input);
    case "render_diagram":
      return renderDiagram(input);
    case "audit_ai_security":
      return auditAiSecurityTool(input);
    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}
function getArchitecture(input) {
  const arch = loadArchitecture(input.project_path, { refresh: input.refresh === true, locale: typeof input.locale === "string" ? input.locale : void 0 });
  const wanted = layerFilter(arch.graph, input.layers);
  const graph = filteredGraph(arch.graph, wanted);
  const idx = indexGraph(graph);
  const detail = input.detail === "full" ? "full" : "summary";
  const nodes = graph.nodes;
  const edgePairs = graph.edges;
  const modules = nodes.map((n) => {
    const dependsOn = edgePairs.filter((e) => e.source === n.id).map((e) => e.target);
    const dependedBy = edgePairs.filter((e) => e.target === n.id).map((e) => e.source);
    return nodeCard(graph, n, arch.locale, detail, dependsOn, dependedBy);
  });
  const flows = (graph.flows ?? []).map((f) => ({
    id: f.id,
    name: localized(f.name, arch.locale),
    category: f.category,
    steps: f.steps.map((s) => ({ from: s.from, to: s.to, action: localized(s.action, arch.locale), edge: s.edge }))
  }));
  const layerCards = graphLayers(graph).map((id) => ({
    id,
    label: graphLayerLabel(graph, id, arch.locale),
    module_count: nodes.filter((n) => matchesLayer(graph, n, /* @__PURE__ */ new Set([id]), idx)).length
  }));
  return {
    project: arch.root,
    graph_origin: arch.loaded.source === "existing" ? "semantic" : "measured",
    graph_path: arch.loaded.path ?? null,
    summary: graphSummary(graph, arch.locale),
    layers: layerCards,
    modules,
    flows,
    meta: {
      locale: arch.locale,
      detail,
      filtered: Boolean(wanted),
      note: arch.loaded.source === "existing" ? "Architecture is read from the repository semantic graph." : "Architecture is a deterministic measured skeleton; source inspection and a semantic graph can refine it."
    }
  };
}
function getImpact(input) {
  const arch = loadArchitecture(input.project_path, { locale: typeof input.locale === "string" ? input.locale : void 0 });
  const idx = indexGraph(arch.graph);
  let id;
  if (typeof input.module_id === "string" && input.module_id.trim()) {
    id = input.module_id.trim();
  } else if (typeof input.file_path === "string" && input.file_path.trim()) {
    const target = normalizeRel(arch.root, input.file_path.trim());
    let best = "";
    for (const n of arch.graph.nodes) {
      for (const raw of n.sourcePaths ?? []) {
        const p = raw.replace(/\\/g, "/").replace(/^\.\//, "").replace(/\/$/, "");
        if (p === "." || target === p || target.startsWith(p + "/")) {
          if (p.length > best.length) {
            best = p;
            id = n.id;
          }
        }
      }
    }
    if (!id) throw new Error(`No module owns file: ${input.file_path}`);
  } else {
    throw new Error("Provide module_id or file_path.");
  }
  if (!id || !idx.byId.has(id)) throw new Error(`Unknown module: ${id}`);
  const imp = impactOf(idx, id);
  const node = idx.byId.get(id);
  return {
    project: arch.root,
    module: {
      id,
      name: localized(node.name, arch.locale),
      kind: node.kind,
      layer: node.layer ?? layerOf(idx, id),
      source_paths: node.sourcePaths ?? [],
      tech_stack: node.techStack ?? []
    },
    direct: imp.direct,
    upstream: imp.upstream,
    mustKeep: imp.mustKeep,
    flows: imp.flows,
    flow_names: imp.flows.map((f) => localized(arch.graph.flows?.find((x) => x.id === f)?.name, arch.locale)),
    graph_origin: arch.loaded.source === "existing" ? "semantic" : "measured"
  };
}
var SEVERITY_RANK = { info: 0, warn: 1, critical: 2 };
function listStructureIssues(input) {
  const arch = loadArchitecture(input.project_path, { locale: typeof input.locale === "string" ? input.locale : void 0 });
  const min = typeof input.min_severity === "string" && input.min_severity in SEVERITY_RANK ? input.min_severity : "warn";
  const minRank = SEVERITY_RANK[min];
  const typeFilter = Array.isArray(input.issue_types) && input.issue_types.length ? new Set(input.issue_types.filter((x) => typeof x === "string").map((x) => x.toLowerCase())) : null;
  const onlyModule = typeof input.module_id === "string" && input.module_id.trim() ? input.module_id.trim() : null;
  const issues = [];
  for (const n of arch.graph.nodes) {
    if (onlyModule && n.id !== onlyModule) continue;
    const module = { id: n.id, name: localized(n.name, arch.locale), kind: n.kind, layer: n.layer };
    const findings = n.health?.findings ?? [];
    for (const f of findings) {
      const rawSeverity = String(f.severity ?? "info").toLowerCase();
      if ((SEVERITY_RANK[rawSeverity] ?? 0) < minRank) continue;
      if (typeFilter && !typeFilter.has(String(f.type).toLowerCase())) continue;
      issues.push({
        module_id: n.id,
        module,
        type: f.type,
        severity: rawSeverity,
        text: localized(f.text, arch.locale),
        evidence: f.evidence ?? [],
        analysis: "static architecture finding, not a security vulnerability"
      });
    }
    if ((n.alternatives?.replaceability ?? "").toLowerCase() === "low") {
      if (SEVERITY_RANK.warn < minRank) continue;
      if (typeFilter && !typeFilter.has("lock-in") && !typeFilter.has("replaceability")) continue;
      issues.push({
        module_id: n.id,
        module,
        type: "lock-in",
        severity: "warn",
        text: localized(n.alternatives?.rationale, arch.locale) || `Low replaceability: ${localized(n.name, arch.locale)} is tightly coupled to its current implementation.`,
        evidence: n.sourcePaths ?? [],
        lock_in: n.alternatives?.lockIn ?? [],
        analysis: "static architecture finding, not a security vulnerability"
      });
    }
  }
  const counts = { info: 0, warn: 0, critical: 0, total: issues.length };
  for (const issue of issues) {
    const sev = String(issue.severity);
    if (sev in counts) counts[sev] += 1;
  }
  return {
    project: arch.root,
    graph_origin: arch.loaded.source === "existing" ? "semantic" : "measured",
    disclaimer: "Structural architecture analysis only. These are not security vulnerability findings; use audit_dependencies for package/CVE exposure.",
    issues,
    summary: { ...counts, low_replaceability: issues.filter((i) => i.type === "lock-in").length, min_severity: min },
    meta: { note: 'health findings and alternatives.replaceability === "low" from the selected architecture graph.' }
  };
}
async function auditDependencies(input) {
  const root2 = projectRoot(input.project_path);
  const hubUrl = typeof input.hub_url === "string" && input.hub_url.trim() ? input.hub_url.trim() : process.env.ARCHRAY_HUB_URL;
  const apiKey = typeof input.api_key === "string" && input.api_key.trim() ? input.api_key.trim() : process.env.ARCHRAY_API_KEY;
  const opts = {
    offline: input.offline === true,
    includeDev: input.include_dev === true,
    privacy: input.privacy_mode === "strict" ? "strict" : "standard",
    ...typeof input.advisories_path === "string" && input.advisories_path.trim() ? { advisories: resolve8(input.advisories_path) } : {},
    ...hubUrl ? { hubUrl } : {},
    ...apiKey ? { apiKey } : {}
  };
  const run = await auditProject(root2, opts);
  const ecosystems = Array.isArray(input.ecosystems) && input.ecosystems.length ? new Set(input.ecosystems.filter((x) => typeof x === "string").map((x) => x.toLowerCase())) : null;
  const all = run.report.findings.filter((f) => !ecosystems || ecosystems.has(f.component.ecosystem.toLowerCase()));
  const p0p1 = all.filter((f) => f.urgency === "P0_URGENT" || f.urgency === "P1_IMPORTANT");
  const p2 = all.filter((f) => f.urgency === "P2_LOW");
  const max = Math.max(1, Math.min(100, Number.isFinite(input.max_findings) ? Number(input.max_findings) : 20));
  const idx = indexGraph(run.graph);
  const includePrompt = input.include_prompt !== false;
  const findings = p0p1.slice(0, max).map((f) => {
    const copy = {
      vuln_id: f.vuln_id,
      aliases: f.aliases,
      component: f.component,
      urgency: f.urgency,
      confidence: f.confidence,
      module_id: f.module_id,
      layer: f.layer,
      impact: f.impact,
      minimal_safe_version: f.minimal_safe_version,
      severity: f.severity,
      summary: f.summary,
      evidence: f.evidence,
      source: f.source,
      advisory_id: f.advisory?.advisory_id
    };
    if (includePrompt) copy.decision_prompt = renderUpgradePrompt(f, idx, run.graph.meta.defaultLocale ?? run.graph.meta.locales[0] ?? "en");
    return copy;
  });
  const counts = {
    P0_URGENT: p0p1.filter((f) => f.urgency === "P0_URGENT").length,
    P1_IMPORTANT: p0p1.filter((f) => f.urgency === "P1_IMPORTANT").length,
    P2_LOW: p2.length,
    total: all.length
  };
  const middleware = run.report.middleware_hygiene.filter((m) => !ecosystems || ecosystems.has("docker"));
  return {
    project: root2,
    graph_origin: run.graphSource === "existing" ? "semantic" : "measured",
    graph_path: null,
    security_baseline: {
      ...run.report.security_baseline,
      packages_scanned: ecosystems ? run.scan.components.filter((c) => ecosystems.has(c.ecosystem.toLowerCase())).length : run.report.security_baseline.packages_scanned
    },
    counts,
    findings,
    middleware_hygiene: middleware,
    p2_summary: { count: p2.length, note: "P2 low/dev/orphan findings are collapsed; ask for the full report via the CLI if needed." },
    privacy_mode: run.report.privacy_mode,
    checked_at: run.report.checked_at,
    warnings: run.report.warnings,
    meta: {
      hub_connected: Boolean(hubUrl),
      hub_authenticated: Boolean(apiKey),
      returned_findings: findings.length,
      total_p0_p1: p0p1.length,
      ...!hubUrl && p0p1.length ? { upgrade_hint: "\u672C\u5730\u7ED3\u679C\u53EA\u57FA\u4E8E\u516C\u5F00 OSV \u4E0E\u672C\u5730\u60C5\u62A5\u5361\u3002\u63A5\u5165 ArchRay \u5B89\u5168\u5347\u7EA7\u60C5\u62A5\u4E2D\u53F0\u53EF\u89E3\u9501 P0/P1 \u7684\u4F18\u5148\u7EA7\u7814\u5224\u3001\u907F\u5751\u624B\u518C\u4E0E\u6BCF\u65E5\u81EA\u52A8\u5B88\u62A4\uFF1B\u5728\u6B64\u4E4B\u524D\u8BF7\u6309 P0/P1 \u8BC1\u636E\u4EBA\u5DE5\u590D\u6838\u3002" } : {}
    }
  };
}
function normalizeRel(root2, file) {
  const abs = isAbsolute(file) ? file : resolve8(root2, file);
  return relative6(root2, abs).split(sep5).join("/").replace(/^\.\//, "");
}
function renderDiagram(input) {
  const arch = loadArchitecture(input.project_path, { locale: typeof input.locale === "string" ? input.locale : void 0 });
  const graph = arch.graph;
  const layers = layerFilter(graph, input.layers);
  if (layers) {
    const parsed = parseGraphLayers(graph, input.layers);
    parsed.layers = parsed.layers.filter((l) => layers.has(l));
  }
  const select = typeof input.select_module_id === "string" && input.select_module_id.trim() ? input.select_module_id.trim() : void 0;
  if (select && !graph.nodes.some((n) => n.id === select)) throw new Error(`Unknown select_module_id: ${select}`);
  const lens = ["topology", "health", "replaceability"].includes(String(input.lens)) ? input.lens : void 0;
  const STYLE = { tech: "midnight", blueprint: "blueprint", glass: "glass", paper: "paper" };
  const style = typeof input.style === "string" ? input.style : "tech";
  if (!STYLE[style]) throw new Error(`Unknown style: ${style}. Use tech, blueprint, glass or paper.`);
  const locale = typeof input.locale === "string" && input.locale.trim() ? input.locale.trim() : arch.locale;
  if (!graph.meta.locales.includes(locale)) {
    throw new Error(`Language ${locale} is not in this graph (${graph.meta.locales.join(", ")}).`);
  }
  const view = {
    viewVersion: "1",
    locale,
    theme: STYLE[style],
    ...layers ? { layers: [...layers] } : {},
    ...select ? { select } : {},
    ...lens ? { lens } : {}
  };
  const check = validateView(view);
  if (!check.ok) throw new Error(check.errors.map((e) => `${e.path}: ${e.message}`).join("\n"));
  const output = typeof input.output_path === "string" && input.output_path.trim() ? isAbsolute(input.output_path) ? input.output_path : resolve8(arch.root, input.output_path) : join7(arch.root, ".archray", "index.html");
  mkdirSync5(dirname6(output), { recursive: true });
  let html = readFileSync9(viewerHtmlPath(), "utf8");
  const embed = (value) => JSON.stringify(value).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/[\u007f-\uffff]/g, (ch) => "\\u" + ch.charCodeAt(0).toString(16).padStart(4, "0"));
  const name = graph.meta.name;
  const title = typeof name === "string" ? name : Object.values(name)[0] ?? "ArchRay";
  const escapedTitle = String(title).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  html = html.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escapedTitle} \u2014 ArchRay</title>`);
  html = html.replace("</head>", () => `<script>window.__ARCHRAY_DATA__=${embed(graph)};window.__ARCHRAY_VIEW__=${embed(view)};</script></head>`);
  writeFileSync5(output, html);
  return {
    path: output,
    file_url: `file://${output}`,
    select_module_id: select ?? null,
    lens: lens ?? "topology",
    views: { layers: view.layers ?? graphLayers(graph), lens: lens ?? "topology", style, locale, select: select ?? null },
    note: "Single-file offline architecture diagram. Static view only; no security conclusion is implied."
  };
}
async function auditAiSecurityTool(input) {
  const root2 = projectRoot(input.project_path);
  const offline = input.offline !== false;
  const apiKey = typeof input.api_key === "string" ? input.api_key.trim() : void 0;
  const hubUrl = typeof input.hub_url === "string" ? input.hub_url.trim() : void 0;
  const session = await resolveIntelSession({
    offline,
    ...apiKey ? { apiKey } : {},
    ...hubUrl ? { hubUrl } : {}
  });
  const scan = scanAiSecurity(root2, { intel: session.intel });
  return {
    project: root2,
    security_score: scan.security_score,
    counts: scan.counts,
    findings: scan.findings,
    capability_ingredients: scan.capability_ingredients,
    license: { tier: session.tier, plan: session.plan, mode: session.mode },
    meta: {
      files_scanned: scan.files_scanned,
      jail_skipped_symlinks: scan.jail_skipped_symlinks,
      duration_ms: scan.duration_ms,
      redaction_first: true
    }
  };
}

// cli/src/mcp/server.ts
var VERSION = true ? "0.8.1" : "dev";
var SUPPORTED_PROTOCOLS = ["2025-03-26", "2024-11-05"];
var LATEST_PROTOCOL = "2025-03-26";
var error = (id, code, message, data) => ({
  jsonrpc: "2.0",
  id,
  error: { code, message, ...data === void 0 ? {} : { data } }
});
var ok = (id, result) => ({ jsonrpc: "2.0", id, result });
function toolList() {
  return TOOLS.map((tool) => ({
    name: tool.name,
    title: tool.title,
    description: tool.description,
    ...tool.annotations ? { annotations: tool.annotations } : {},
    inputSchema: tool.inputSchema
  }));
}
function initializeResult(params) {
  const requested = typeof params?.protocolVersion === "string" ? params.protocolVersion : "";
  const protocolVersion = SUPPORTED_PROTOCOLS.includes(requested) ? requested : LATEST_PROTOCOL;
  return {
    protocolVersion,
    capabilities: { tools: { listChanged: false } },
    serverInfo: { name: "archray", version: VERSION },
    instructions: "ArchRay exposes read-only architecture, impact, structure, dependency-audit and diagram tools. Every tool takes an explicit project_path."
  };
}
async function callToolRequest(id, params) {
  if (!params || typeof params.name !== "string") return error(id, -32602, "tools/call requires a tool name");
  const args = params.arguments;
  if (args !== void 0 && (typeof args !== "object" || args === null || Array.isArray(args))) {
    return error(id, -32602, "tools/call arguments must be an object");
  }
  try {
    const result = await callTool(params.name, args ?? {});
    return ok(id, {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      structuredContent: result,
      isError: false
    });
  } catch (e) {
    return ok(id, {
      content: [{ type: "text", text: String(e?.message ?? e) }],
      isError: true
    });
  }
}
async function handleMcpRequest(message) {
  if (!message || typeof message !== "object" || Array.isArray(message)) {
    return error(null, -32600, "Invalid Request");
  }
  const msg = message;
  const hasId = Object.prototype.hasOwnProperty.call(msg, "id");
  const id = msg.id ?? null;
  if (msg.jsonrpc !== "2.0" || typeof msg.method !== "string") {
    return hasId ? error(id, -32600, "Invalid Request") : null;
  }
  if (!hasId) {
    if (msg.method === "notifications/initialized" || msg.method === "notifications/cancelled") return null;
    return null;
  }
  switch (msg.method) {
    case "initialize":
      return ok(id, initializeResult(msg.params));
    case "ping":
      return ok(id, {});
    case "tools/list":
      return ok(id, { tools: toolList() });
    case "tools/call":
      return callToolRequest(id, msg.params);
    case "notifications/initialized":
    case "notifications/cancelled":
      return null;
    default:
      return error(id, -32601, `Method not found: ${msg.method}`);
  }
}
function startStdioServer() {
  process.stdout.on("error", (e) => {
    if (e.code === "EPIPE") process.exit(0);
  });
  const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });
  let queue = Promise.resolve();
  rl.on("line", (line) => {
    if (!line.trim()) return;
    queue = queue.then(async () => {
      let parsed;
      try {
        parsed = JSON.parse(line);
      } catch {
        process.stdout.write(JSON.stringify(error(null, -32700, "Parse error")) + "\n");
        return;
      }
      const response = await handleMcpRequest(parsed);
      if (response) process.stdout.write(JSON.stringify(response) + "\n");
    }).catch((e) => {
      process.stderr.write(`archray-mcp internal error: ${e?.message ?? e}
`);
    });
  });
  rl.on("close", () => {
  });
}

// cli/src/update.ts
import { createHash as createHash6 } from "node:crypto";
import {
  chmodSync,
  existsSync as existsSync9,
  lstatSync as lstatSync2,
  mkdirSync as mkdirSync6,
  mkdtempSync,
  readFileSync as readFileSync10,
  readdirSync as readdirSync5,
  realpathSync as realpathSync4,
  rmSync,
  statSync as statSync5,
  writeFileSync as writeFileSync6
} from "node:fs";
import { tmpdir } from "node:os";
import { basename as basename5, dirname as dirname7, isAbsolute as isAbsolute2, join as join8, relative as relative7, resolve as resolve9, sep as sep6 } from "node:path";
import { spawnSync } from "node:child_process";
var DEFAULT_MANIFEST = process.env.ARCHRAY_UPDATE_MANIFEST ?? "https://github.com/loofare/ArchRay/releases/latest/download/latest.json";
var MAX_MANIFEST_BYTES = 64 * 1024;
var MAX_ARCHIVE_BYTES = 25 * 1024 * 1024;
var NETWORK_TIMEOUT_MS = 3e4;
var exists = (p) => existsSync9(p);
var isDir2 = (p) => {
  try {
    return statSync5(p).isDirectory();
  } catch {
    return false;
  }
};
var isLink = (p) => {
  try {
    return lstatSync2(p).isSymbolicLink();
  } catch {
    return false;
  }
};
function readInstallManifest(target) {
  const path = resolve9(target, ".archray/install.json");
  try {
    const value = JSON.parse(readFileSync10(path, "utf8"));
    if (typeof value?.version !== "string" || !Array.isArray(value?.agents)) return null;
    const agents = value.agents.filter((x) => typeof x === "string" && isAgent(x));
    return { version: value.version, agents, installedAt: typeof value.installedAt === "string" ? value.installedAt : "" };
  } catch {
    return null;
  }
}
function writeInstallManifest(target, version, agents) {
  const path = resolve9(target, ".archray/install.json");
  mkdirSync6(dirname7(path), { recursive: true });
  writeFileSync6(path, JSON.stringify({ version, agents, installedAt: (/* @__PURE__ */ new Date()).toISOString() }, null, 2) + "\n");
}
function detectAgents(target) {
  const root2 = resolve9(target);
  const found = [];
  const add = (a) => {
    if (!found.includes(a)) found.push(a);
  };
  if (exists(join8(root2, ".claude/skills/archray/SKILL.md")) || exists(join8(root2, ".claude/commands/archray.md"))) add("claude");
  if (exists(join8(root2, ".cursor/rules/archray.mdc")) || exists(join8(root2, ".cursor/commands/archray.md"))) add("cursor");
  if (exists(join8(root2, ".agent/skills/archray/SKILL.md")) || exists(join8(root2, ".agent/commands/archray.md"))) add("antigravity");
  const hasPi = exists(join8(root2, ".pi/prompts/archray.md"));
  const hasShared = exists(join8(root2, ".agents/skills/archray/SKILL.md"));
  if (hasPi) add("pi");
  if (hasShared) add("codex");
  return found;
}
function isAgent(value) {
  return ["claude", "cursor", "antigravity", "pi", "codex"].includes(value);
}
function resolveAgents(target, raw) {
  const value = raw.trim().toLowerCase();
  if (value === "all") return ["claude", "cursor", "antigravity", "pi", "codex"];
  if (value === "auto") {
    const detected = readInstallManifest(target)?.agents ?? detectAgents(target);
    if (!detected.length) {
      throw new Error("No installed ArchRay host was detected.\nPass --agent claude|cursor|antigravity|pi|codex or --agent all.");
    }
    return detected;
  }
  const parts = value.split(",").map((x) => x.trim()).filter(Boolean);
  if (!parts.length) throw new Error("Empty --agent value.");
  for (const part of parts) {
    if (!isAgent(part)) throw new Error(`Unknown --agent value: ${part}. Use auto, all, or a comma-separated host list.`);
  }
  return [...new Set(parts)];
}
function wrapperFiles(target) {
  const dir = resolve9(target, ".archray");
  return [
    {
      path: join8(dir, "archray"),
      mode: 493,
      data: '#!/bin/sh\nset -eu\nhere=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)\nexec node "$here/tool/cli/bin/archray.mjs" "$@"\n'
    },
    {
      path: join8(dir, "archray.cmd"),
      mode: 420,
      data: '@echo off\r\nnode "%~dp0tool\\cli\\bin\\archray.mjs" %*\r\n'
    }
  ];
}
var PRESET_KEYS = ["frontend", "backend", "data", "network", "security", "full"];
var PRESET_NAMES = ["archray", ...PRESET_KEYS.map((k) => `archray-${k}`)];
function assertSafePath(root2, path) {
  const abs = resolve9(path);
  const parentReal = (() => {
    try {
      return realpathSync4(dirname7(abs));
    } catch {
      return resolve9(dirname7(abs));
    }
  })();
  const rel4 = relative7(root2, parentReal);
  if (rel4.startsWith(`..${sep6}`) || isAbsolute2(rel4)) {
    throw new Error(`Refusing path outside the project: ${path}`);
  }
  const parts = relative7(root2, abs).split(sep6);
  let cur = root2;
  for (const part of parts) {
    cur = join8(cur, part);
    try {
      if (lstatSync2(cur).isSymbolicLink()) throw new Error(`Refusing symbolic-link path: ${cur}`);
    } catch (e) {
      if (e.code === "ENOENT") break;
      throw e;
    }
  }
}
function pruneEmptyHostDirs(root2, agents, remaining) {
  const removeShared = (agents.includes("pi") || agents.includes("codex")) && !remaining.includes("pi") && !remaining.includes("codex");
  const candidateDirs = [];
  if (agents.includes("claude")) {
    candidateDirs.push(".claude/commands/archray", ".claude/commands", ".claude/skills/archray", ".claude/skills", ".claude");
  }
  if (agents.includes("cursor")) {
    candidateDirs.push(".cursor/commands", ".cursor/rules", ".cursor");
  }
  if (agents.includes("antigravity")) {
    candidateDirs.push(".agent/commands", ".agent/skills/archray", ".agent/skills", ".agent");
  }
  if (agents.includes("pi")) {
    candidateDirs.push(".pi/prompts", ".pi");
  }
  if (removeShared) {
    candidateDirs.push(".agents/skills/archray", ".agents/skills", ".agents");
  }
  for (const d of candidateDirs) {
    const abs = join8(root2, d);
    try {
      assertSafePath(root2, abs);
      if (!isLink(abs) && lstatSync2(abs).isDirectory() && readdirSync5(abs).length === 0) {
        rmSync(abs, { recursive: true, force: true });
      }
    } catch {
    }
  }
}
function removeHostFiles(target, agents, remaining, dry) {
  const root2 = realpathSync4(target);
  const paths = [];
  const add = (p) => {
    const abs = resolve9(root2, p);
    assertSafePath(root2, abs);
    if (exists(abs) || isDir2(abs)) paths.push(abs);
  };
  if (agents.includes("claude")) {
    add(".claude/commands/archray.md");
    for (const name of PRESET_KEYS) add(`.claude/commands/archray/${name}.md`);
    add(".claude/skills/archray/SKILL.md");
  }
  if (agents.includes("cursor")) {
    add(".cursor/rules/archray.mdc");
    for (const name of PRESET_NAMES) add(`.cursor/commands/${name}.md`);
  }
  if (agents.includes("antigravity")) {
    for (const name of PRESET_NAMES) add(`.agent/commands/${name}.md`);
    add(".agent/skills/archray/SKILL.md");
  }
  if (agents.includes("pi")) {
    for (const name of PRESET_NAMES) add(`.pi/prompts/${name}.md`);
  }
  if ((agents.includes("pi") || agents.includes("codex")) && !remaining.includes("pi") && !remaining.includes("codex")) {
    add(".agents/skills/archray/SKILL.md");
  }
  if (dry) return [...new Set(paths)];
  for (const p of [...new Set(paths)]) rmSync(p, { recursive: true, force: true });
  pruneEmptyHostDirs(root2, agents, remaining);
  return [...new Set(paths)];
}
function removeOwnIgnore(root2) {
  const path = join8(root2, ".archray/.gitignore");
  assertSafePath(root2, path);
  if (!exists(path)) return;
  const lines = readFileSync10(path, "utf8").split(/\r?\n/);
  const kept = lines.filter((line) => line.trim() !== "tool/" && line.trim() !== ".archray/tool/");
  const text = kept.join("\n").replace(/\n+$/, "\n");
  if (text.trim()) writeFileSync6(path, text);
  else rmSync(path, { force: true });
}
async function runUpdate(opts) {
  const target = resolve9(opts.target);
  const installManifest = readInstallManifest(target);
  const agents = installManifest?.agents.length ? installManifest.agents : opts.agent ? resolveAgents(target, opts.agent) : detectAgents(target);
  if (!agents.length) throw new Error("No installed ArchRay host was detected; pass --agent claude|cursor|antigravity|pi|codex.");
  const manifest = await readManifest(opts.manifest);
  const cmp = compareVersions2(manifest.version, opts.currentVersion);
  if (cmp <= 0 && !opts.force) {
    console.log(`ArchRay is up to date (v${opts.currentVersion}).`);
    console.log("Run ./.archray/archray update --check to verify again; --check reads the release manifest over the network.");
    return;
  }
  if (opts.check) {
    console.log(`ArchRay update available: v${opts.currentVersion} \u2192 v${manifest.version}`);
    console.log(`Asset: ${manifest.asset} (${manifest.sha256.slice(0, 12)}\u2026)`);
    if (manifest.notes) console.log(manifest.notes);
    console.log("Check only: no package was downloaded and no files were changed.");
    console.log("Run ./.archray/archray update to apply it.");
    return;
  }
  const major = Number(process.versions.node.split(".")[0]);
  if (manifest.minNode && major < manifest.minNode) {
    throw new Error(`ArchRay v${manifest.version} requires Node ${manifest.minNode}+ (running ${process.version}).`);
  }
  const tmp = mkdtempSync(join8(tmpdir(), "archray-update-"));
  try {
    const assetUrl = resolveAsset(opts.manifest, manifest.asset);
    console.log(`Downloading ArchRay v${manifest.version}\u2026`);
    const bytes = await readBytes(assetUrl);
    const digest = createHash6("sha256").update(bytes).digest("hex");
    if (digest !== manifest.sha256.toLowerCase()) {
      throw new Error(`Checksum mismatch for ${manifest.asset}.
Expected ${manifest.sha256}
Received ${digest}
Refusing to install.`);
    }
    const archive = join8(tmp, manifest.asset);
    writeFileSync6(archive, bytes);
    assertArchiveSafe(archive);
    const result = spawnSync("tar", ["-xzf", archive, "-C", tmp], { encoding: "utf8" });
    if (result.status !== 0) throw new Error(`Could not extract ${manifest.asset}: ${result.stderr || result.error?.message || "tar failed"}`);
    const pkg = join8(tmp, `archray-${manifest.version}`);
    const inner = join8(pkg, "cli/bin/archray.mjs");
    if (!exists(inner)) throw new Error(`Release ${manifest.asset} does not contain cli/bin/archray.mjs.`);
    assertNoLinks(tmp, tmp);
    const candidate = spawnSync(process.execPath, [inner, "version"], { encoding: "utf8" });
    const candidateVersion = (candidate.stdout || "").trim().replace(/^archray\s+/, "");
    if (candidate.status !== 0 || candidateVersion !== manifest.version) {
      throw new Error(`Release manifest says v${manifest.version}, but the package CLI reports v${candidateVersion || "unknown"}. Refusing a mismatched update.`);
    }
    console.log(`Installing v${manifest.version} over v${opts.currentVersion}\u2026`);
    const install = spawnSync(process.execPath, [inner, "install", "--target", target, "--agent", agents.join(","), "--force"], { encoding: "utf8" });
    if (install.status !== 0) {
      if (install.stdout) process.stderr.write(install.stdout);
      if (install.stderr) process.stderr.write(install.stderr);
      throw new Error("The new package installer failed; the previous tool was left in place.");
    }
    console.log(`Updated ArchRay: v${opts.currentVersion} \u2192 v${manifest.version}`);
    console.log("Your .archray/graph.json, view.json and index.html were not changed.");
    console.log(`Hosts refreshed: ${agents.join(", ")}. Reload the AI window if commands do not update.`);
    if (manifest.notes) console.log(`Release notes: ${manifest.notes}`);
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}
function assertNotUserAlias(root2, path) {
  const protectedPaths = ["graph.json", "view.json", "index.html"].map((name) => join8(root2, ".archray", name));
  for (const userPath of protectedPaths) {
    if (!exists(path) || !exists(userPath)) continue;
    try {
      const a = statSync5(path), b = statSync5(userPath);
      if (a.ino === b.ino && a.dev === b.dev) throw new Error(`Refusing to write over user data: ${path}`);
      if (realpathSync4(path) === realpathSync4(userPath)) throw new Error(`Refusing to write over user data: ${path}`);
    } catch (e) {
      if (e.message?.startsWith("Refusing")) throw e;
      if (e.code === "ENOENT") continue;
      throw e;
    }
  }
}
function uninstallProject(target, opts) {
  const root2 = realpathSync4(resolve9(target));
  const archray = join8(root2, ".archray");
  assertSafePath(root2, archray);
  const manifest = readInstallManifest(root2);
  const installed = manifest?.agents.length ? manifest.agents : detectAgents(root2);
  const selected = opts.purge ? installed : opts.agent ? resolveAgents(root2, opts.agent) : installed;
  const removed = selected.filter((a) => installed.includes(a));
  const skipped = selected.filter((a) => !installed.includes(a));
  if (!opts.purge && opts.agent && removed.length === 0) {
    console.log(`Host not installed: ${skipped.join(", ")}. Currently installed: ${installed.length ? installed.join(", ") : "none"}.`);
    return;
  }
  const remaining = opts.purge ? [] : installed.filter((a) => !removed.includes(a));
  const paths = removeHostFiles(root2, removed, remaining, true);
  assertSafePath(root2, join8(archray, ".gitignore"));
  assertNotUserAlias(root2, join8(archray, ".gitignore"));
  const manifestPath = join8(archray, "install.json");
  assertSafePath(root2, manifestPath);
  assertNotUserAlias(root2, manifestPath);
  const removeTool = opts.purge || remaining.length === 0;
  if (removeTool) {
    for (const p of ["archray", "archray.cmd", "tool", "SKILL.md", "graph.schema.json", "view.schema.json", "tech.json", "install.json"]) {
      const abs = join8(archray, p);
      assertSafePath(root2, abs);
      if (exists(abs) || isDir2(abs)) paths.push(abs);
    }
  } else {
    console.log(`Keeping ArchRay for: ${remaining.join(", ")}`);
  }
  if (opts.dry) {
    if (skipped.length) console.log(`Host not installed: ${skipped.join(", ")}.`);
    for (const p of [...new Set(paths)]) console.log(`would remove ${p}`);
    if (opts.purge) console.log(`would remove ${archray} (including graph/view/index)`);
    else console.log("would keep .archray/graph.json, view.json and index.html");
    return;
  }
  for (const p of [...new Set(paths)]) rmSync(p, { recursive: true, force: true });
  pruneEmptyHostDirs(root2, removed, remaining);
  if (removeTool) removeOwnIgnore(root2);
  if (!opts.purge && remaining.length && manifest) writeInstallManifest(root2, manifest.version, remaining);
  if (opts.purge) {
    assertSafePath(root2, archray);
    rmSync(archray, { recursive: true, force: true });
  } else {
    try {
      if (isDir2(archray) && readdirSync5(archray).length === 0) rmSync(archray, { recursive: true, force: true });
    } catch {
    }
  }
  if (skipped.length) console.log(`Host not installed: ${skipped.join(", ")}.`);
  if (opts.purge) console.log("ArchRay removed: all hosts and all .archray data were deleted.");
  else if (remaining.length) console.log(`Removed hosts: ${removed.join(", ")}. Still installed: ${remaining.join(", ")}. The shared tool, wrapper and graph/view/index were kept.`);
  else console.log("ArchRay removed. The wrapper is gone; graph/view/index were kept. To remove those too, back them up and delete .archray manually.");
}
async function readManifest(source) {
  const value = JSON.parse(await readText(source));
  if (!value || typeof value !== "object") throw new Error("Invalid latest.json: expected an object.");
  if (typeof value.version !== "string" || !/^\d+\.\d+\.\d+$/.test(value.version)) throw new Error("Invalid latest.json: version must be x.y.z.");
  if (typeof value.asset !== "string" || basename5(value.asset) !== value.asset || !value.asset.endsWith(".tgz")) throw new Error("Invalid latest.json: asset must be a .tgz file name.");
  if (typeof value.sha256 !== "string" || !/^[0-9a-f]{64}$/i.test(value.sha256)) throw new Error("Invalid latest.json: sha256 must be 64 hex characters.");
  if (value.minNode !== void 0 && (!Number.isInteger(value.minNode) || value.minNode < 18)) throw new Error("Invalid latest.json: minNode must be an integer >= 18.");
  return value;
}
function resolveAsset(manifestSource, asset) {
  if (/^https?:\/\//i.test(manifestSource)) return new URL(asset, manifestSource).href;
  if (manifestSource.startsWith("file://")) return new URL(asset, manifestSource).href;
  return resolve9(dirname7(manifestSource), asset);
}
function isRemote(source) {
  return /^https?:\/\//i.test(source);
}
function isLocalHost(host) {
  return host === "127.0.0.1" || host === "localhost" || host === "[::1]" || host === "::1";
}
function assertSecureSource(source) {
  if (!/^http:\/\//i.test(source)) return;
  let host = "";
  try {
    host = new URL(source).hostname;
  } catch {
    throw new Error(`Invalid URL: ${source}`);
  }
  if (!isLocalHost(host)) throw new Error(`Refusing plain HTTP update source: ${source}.
Use HTTPS (plain HTTP is allowed only for localhost tests).`);
}
var MAX_REDIRECTS = 8;
async function fetchChecked(source, accept) {
  const startedHttps = /^https:\/\//i.test(source);
  let current = source;
  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    assertSecureSource(current);
    if (startedHttps && !/^https:\/\//i.test(current)) {
      throw new Error(`Refusing an HTTPS-to-HTTP redirect: ${current}`);
    }
    let res;
    try {
      res = await fetch(current, {
        headers: { "user-agent": "archray-update", accept },
        redirect: "manual",
        signal: AbortSignal.timeout(NETWORK_TIMEOUT_MS)
      });
    } catch (e) {
      if (e?.name === "TimeoutError" || e?.name === "AbortError") throw new Error(`Timed out reading ${current}.`);
      throw e;
    }
    if (res.status >= 300 && res.status < 400) {
      const location = res.headers.get("location");
      if (!location) throw new Error(`Redirect without Location from ${current}.`);
      await res.body?.cancel().catch(() => {
      });
      current = new URL(location, current).href;
      if (!isRemote(current)) throw new Error(`Refusing non-HTTP(S) redirect: ${current}`);
      continue;
    }
    if (!res.ok) throw new Error(`Could not read ${current}: HTTP ${res.status}.`);
    return res;
  }
  throw new Error(`Too many redirects reading ${source}.`);
}
async function readText(source) {
  if (isRemote(source)) {
    const res = await fetchChecked(source, "application/json");
    const length = Number(res.headers.get("content-length"));
    if (Number.isFinite(length) && length > MAX_MANIFEST_BYTES) throw new Error("Release manifest is too large.");
    const text = await res.text();
    if (Buffer.byteLength(text) > MAX_MANIFEST_BYTES) throw new Error("Release manifest is too large.");
    return text;
  }
  if (source.startsWith("file://")) return readFileSync10(new URL(source), "utf8");
  return readFileSync10(source, "utf8");
}
async function readBytes(source) {
  if (isRemote(source)) {
    const res = await fetchChecked(source, "*/*");
    const length = Number(res.headers.get("content-length"));
    if (Number.isFinite(length) && length > MAX_ARCHIVE_BYTES) throw new Error("Release archive is too large.");
    const bytes = Buffer.from(await res.arrayBuffer());
    if (bytes.length > MAX_ARCHIVE_BYTES) throw new Error("Release archive is too large.");
    return bytes;
  }
  if (source.startsWith("file://")) return readFileSync10(new URL(source));
  return readFileSync10(source);
}
function assertArchiveSafe(archive) {
  const list = spawnSync("tar", ["-tzf", archive], { encoding: "utf8" });
  if (list.status !== 0) throw new Error(`Could not inspect ${archive}: ${list.stderr || "tar -tzf failed"}`);
  for (const entry of list.stdout.split(/\r?\n/).filter(Boolean)) {
    if (entry.startsWith("/") || entry.includes("\\") || entry.split("/").includes("..")) {
      throw new Error(`Unsafe archive path: ${entry}`);
    }
  }
  const verbose = spawnSync("tar", ["-tvzf", archive], { encoding: "utf8" });
  if (verbose.status !== 0) throw new Error(`Could not inspect ${archive}: ${verbose.stderr || "tar -tvzf failed"}`);
  for (const line of verbose.stdout.split(/\r?\n/).filter(Boolean)) {
    if (/^[lhbcp]/i.test(line.trim())) throw new Error(`Unsafe archive entry type: ${line.slice(0, 80)}`);
  }
}
function assertNoLinks(root2, dir) {
  for (const name of readdirSync5(dir)) {
    const p = join8(dir, name);
    if (isLink(p)) throw new Error(`Release archive contains a symbolic link: ${p}`);
    if (!isDir2(p) && statSync5(p).nlink > 1) throw new Error(`Release archive contains a hard link: ${p}`);
    if (resolve9(p) !== p || !p.startsWith(root2 + sep6)) throw new Error(`Unsafe archive path: ${p}`);
    if (isDir2(p)) assertNoLinks(root2, p);
  }
}
function compareVersions2(a, b) {
  const pa = a.split(".").map(Number), pb = b.split(".").map(Number);
  for (let i = 0; i < 3; i++) {
    if ((pa[i] ?? 0) !== (pb[i] ?? 0)) return (pa[i] ?? 0) - (pb[i] ?? 0);
  }
  return 0;
}

// cli/src/main.ts
var root = resolve10(dirname8(fileURLToPath2(import.meta.url)), "../..");
var VERSION2 = true ? "0.8.1" : "dev";
var HELP = `ArchRay v${VERSION2}

Usage: archray <command> [options]

  validate [graph]          check a v2 graph (default .archray/graph.json)
  build [graph] [options]   build a single-file HTML view
  check [dir] [options]     PR/CI security & supply-chain gate (18 AI rules + deps, zero LLM key)
  vet <dir> [options]       offline local-dir / skill / MCP pre-flight security vet
  scan [dir] [options]      deterministic dependency/middleware scan
  audit [dir] [options]     architecture-aware security upgrade audit
  watch [dir] [options]     sanitized SBOM registration/refresh for the hub guard
  mcp                       start the local stdio MCP server (6 architecture & security tools)
  migrate <v1.json>         convert a v1 graph to v2 (original kept)
  schema [graph|view]       print a JSON schema
  init [options]            write .archray templates for your AI agent
  install [options]         vendor the tool into a project and install commands
  update [--check]          update this installed project to the latest release
  uninstall [--purge]       remove ArchRay from this project
  doctor                    check the packaged files and Node version
  version                   print the CLI version

build options:
  --input <file>            graph to render (default .archray/graph.json)
  --output <file>           HTML output (default .archray/index.html)
  --view <file>             view.json to embed (language, theme, projection, camera)
  --layers <list>           focus architecture layers, e.g. frontend,data (or all)
  --style <name>            tech | blueprint | glass | paper (default tech)
  --lang <locale>           view language, e.g. zh-CN or en
  --motion <mode>           full | calm | off (default full; calm for reduced motion)
  --no-open                 do not launch a browser
  --force                   replace an existing output file

init options:
  --target <dir>            project directory (default .)
  --agent <name>            none | claude | cursor | antigravity | pi | codex | all | auto;
                            installs skills and slash commands (default none; comma lists accepted)
  --cli <path>              CLI path written into commands (default: this package)

install options:
  --target <dir>            project directory (default .)
  --agent <name>            claude | cursor | antigravity | pi | codex | all | auto (default claude)
  --force                   update the vendored tool and refresh registered host files

update options:
  --check                   only report the available version
  --manifest <url|path>     release manifest (or ARCHRAY_UPDATE_MANIFEST)
  --target <dir>            project directory (default: parent of this tool)
  --agent <name>            fallback host selection when no install manifest exists;
                            all registered hosts are refreshed
  --force                   reinstall the same version, or the manifest version if older

uninstall options:
  --purge                   remove ALL .archray data, including graph/view/index; cannot be combined with --agent
  --dry-run                 list files without deleting (recommended first)
  --agent <name>            remove only these hosts (default: installed manifest/detection)

scan options:
  --json                    machine-readable component/module summary
  --write-skeleton <file>   write the generated v2 skeleton graph

mcp:
  Runs a local, read-only MCP server over stdio. Add it to your agent's MCP config;
  stdout carries JSON-RPC only, diagnostics go to stderr.

audit options:
  --json                    full AuditReport with decision cards and AI prompts
  --offline                 use the 24h OSV cache only (no network)
  --include-dev             include development/build dependencies
  --privacy <standard|strict>  hub payload whitelist (default standard)
  --advisories <file>       local advisory-card JSON (offline friendly)
  --hub <url>               optional Phase 2B matching hub (ARCHRAY_HUB_URL)
  --advisory <ARC-id>       focus one advisory; with --prompt print the local AI repair package
  --prompt                  print only the copy-ready AI repair package (strict-mode local command)

check / vet options:
  --fail-on <p0|p1|p2|none> exit 1 when findings reach threshold (default p0)
  --min-score <0-100>       exit 1 when security score falls below threshold
  --format <text|json|sarif|markdown|html>  output format (default text)
  --output <file>           write primary formatted output to file
  --sarif <file>            additionally export SARIF v2.1.0 to file
  --report <file>           additionally export deliverable .html or .md report
  --only-ai                 run the 18 deterministic AI/MCP/RLS/Blast-Radius rules only
  --include-tests           score test files as P1 instead of 0-deduction info
  --save-baseline [file]    freeze existing findings (default .archray/baseline.json)
  --baseline [file]         ignore baselined legacy findings; exit 1 only on new issues
  --offline                 offline mode (uses 72h cached Pro intel or free baseline)
  --api-key <key>           Pro/Team license key (or ARCHRAY_API_KEY)
  --hub <url>               hub URL (default https://mcp.archray.dev)
  --cache-dir <dir>         override cache directory

watch options:
  --hub <url>               hub URL (ARCHRAY_HUB_URL)
  --api-key <key>           pro API key (ARCHRAY_API_KEY)
  --name <project>          project name shown in guard emails
  --project-id <id>         idempotent project id
  --privacy <standard|strict>  hub payload whitelist (default standard)
  --email <a,b>             notification recipients
  --webhook <type=url>      slack|feishu|dingtalk|generic
  --monthly                 enable monthly clean report
  --dry-run                 print the exact sanitized payload, no network
  --json                    machine-readable result

migrate / schema options:
  --output <file>           write to a file instead of stdout / default path
  --force                   replace an existing output file

First run:
  1. ./.archray/archray doctor
  2. In your AI session, run /archray ($archray on Codex) to inspect real source and write .archray/graph.json
  3. ./.archray/archray validate .archray/graph.json
  4. ./.archray/archray build .archray/graph.json --force --no-open
     then open .archray/index.html in a browser
`;
function parseArgs(argv) {
  const args = [...argv];
  const command = args.shift();
  const flags = {};
  const positional = [];
  while (args.length) {
    const arg = args.shift();
    if (arg.startsWith("--")) {
      const key = arg.slice(2);
      const next = args[0];
      flags[key] = next && !next.startsWith("--") ? args.shift() : true;
    } else {
      positional.push(arg);
    }
  }
  return { command, positional, flags };
}
var flag = (args, key, fallback) => typeof args.flags[key] === "string" ? args.flags[key] : fallback;
var has = (args, key) => args.flags[key] !== void 0;
function decodeJsonBuffer(buf, path) {
  if (buf.length >= 3 && buf[0] === 239 && buf[1] === 187 && buf[2] === 191) {
    return new TextDecoder("utf-8", { fatal: true }).decode(buf.subarray(3));
  }
  if (buf.length >= 2 && buf[0] === 255 && buf[1] === 254) {
    return buf.subarray(2).toString("utf16le");
  }
  if (buf.length >= 2 && buf[0] === 254 && buf[1] === 255) {
    const swapped = Buffer.from(buf.subarray(2));
    swapped.swap16();
    return swapped.toString("utf16le");
  }
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(buf);
  } catch (utfErr) {
    try {
      const text = new TextDecoder("gb18030", { fatal: true }).decode(buf);
      console.error(`warning: ${path} is not valid UTF-8; decoded as GB18030. Save .archray/graph.json as UTF-8 (no BOM).`);
      return text;
    } catch {
      throw new Error(`Cannot decode ${path} as UTF-8 or GB18030 (${utfErr?.message ?? "invalid bytes"}); rewrite the file as UTF-8 without BOM.`);
    }
  }
}
function readJson(path) {
  if (!existsSync10(path)) {
    throw new Error(
      `Cannot read ${path}: file not found.
Run /archray in your AI session (or "archray init" from a source checkout) to write the graph, or pass the correct path.`
    );
  }
  try {
    return JSON.parse(decodeJsonBuffer(readFileSync11(path), path));
  } catch (e) {
    throw new Error(`Cannot read ${path}: ${e.message}`);
  }
}
function assertValid(value, view = false) {
  const result = view ? validateView(value) : validateGraph(value);
  if (!result.ok) throw new Error(result.errors.map((e) => `${e.path}: ${e.message}`).join("\n"));
  return value;
}
function identity(path) {
  const absolute = resolve10(path);
  if (existsSync10(absolute)) return realpathSync5(absolute);
  return resolve10(identity(dirname8(absolute)), absolute.slice(dirname8(absolute).length + 1));
}
function guard(path, input, args) {
  const sameAlias = input && (identity(path) === identity(input) || existsSync10(path) && existsSync10(input) && statSync6(path).ino === statSync6(input).ino && statSync6(path).dev === statSync6(input).dev);
  if (sameAlias) throw new Error(`Refusing to write output over its input: ${path}.
Choose a different --output.`);
  let present = false;
  try {
    const stat = lstatSync3(path);
    present = true;
    if (stat.isSymbolicLink()) throw new Error(`Refusing to write through a symbolic link: ${path}.
Choose a real file path.`);
  } catch (e) {
    if (e.code !== "ENOENT") throw e;
  }
  if (present && !has(args, "force")) {
    throw new Error(`${path} already exists.
Re-run with --force to replace it, or choose another --output.`);
  }
}
function guardInstallPath(path, targetRoot, protectedPaths, args, allowExisting = false) {
  const abs = resolve10(path);
  const parentReal = identity(dirname8(abs));
  const rootReal = identity(targetRoot);
  const rel4 = relative8(rootReal, parentReal);
  if (rel4.startsWith(`..${sep7}`) || isAbsolute3(rel4)) {
    throw new Error(`Refusing install path outside the project: ${abs}`);
  }
  try {
    if (lstatSync3(abs).isSymbolicLink()) throw new Error(`Refusing symbolic-link install path: ${abs}`);
  } catch (e) {
    if (e.code !== "ENOENT") throw e;
  }
  for (const protectedPath of protectedPaths) {
    if (!existsSync10(protectedPath)) continue;
    if (identity(abs) === identity(protectedPath)) throw new Error(`Refusing install path over user data: ${abs}`);
    try {
      if (existsSync10(abs) && statSync6(abs).ino === statSync6(protectedPath).ino && statSync6(abs).dev === statSync6(protectedPath).dev) {
        throw new Error(`Refusing install path over user data: ${abs}`);
      }
    } catch (e) {
      if (e.code !== "ENOENT") throw e;
    }
  }
  if (!allowExisting) guard(abs, void 0, args);
}
function writeOutput(path, data, args, input, quiet = false) {
  const target = resolve10(path);
  guard(target, input, args);
  mkdirSync7(dirname8(target), { recursive: true });
  const temp = `${target}.tmp-${process.pid}-${Math.random().toString(36).slice(2)}`;
  try {
    const fd = openSync(temp, "wx");
    try {
      writeFileSync7(fd, data, "utf8");
    } finally {
      closeSync(fd);
    }
    if (has(args, "force")) {
      guard(target, input, args);
      renameSync3(temp, target);
    } else {
      linkSync(temp, target);
      unlinkSync(temp);
    }
  } finally {
    if (existsSync10(temp)) unlinkSync(temp);
  }
  if (!quiet) console.log(target);
}
var json = (value) => JSON.stringify(value, null, 2) + "\n";
function cmdDoctor() {
  const checks = [
    ["cli bundle", "cli/bin/archray.mjs"],
    ["viewer template", "viewer/dist/viewer.html"],
    ...CORE_TEMPLATES.map(([source]) => [`template ${source}`, source]),
    ...COMMAND_FILES.map(([source]) => [`command ${source}`, source])
  ];
  let ok2 = Number(process.versions.node.split(".")[0]) >= 20;
  console.log(`archray ${VERSION2} \xB7 node ${process.version}${ok2 ? "" : " (Node 20+ required)"}`);
  for (const [label, file] of checks) {
    const path = resolve10(root, file);
    const exists2 = existsSync10(path);
    if (!exists2) ok2 = false;
    console.log(`${exists2 ? "ok  " : "MISS"} ${label}: ${path}`);
  }
  const hasTar = !spawnSync2("tar", ["--version"], { stdio: "ignore" }).error;
  console.log(`${hasTar ? "ok  " : "WARN"} system tar: ${hasTar ? "available" : "missing (required for archray update)"}`);
  if (!ok2) console.log("Missing files: re-extract the release package or rebuild with npm run build.");
  if (!ok2) process.exitCode = 1;
}
function cmdVersion() {
  console.log(`archray ${VERSION2}`);
}
function cmdValidate(args) {
  const path = args.positional[0] ?? ".archray/graph.json";
  const result = validateGraph(readJson(path));
  if (!result.ok) throw new Error(result.errors.map((e) => `${e.path}: ${e.message}`).join("\n"));
  for (const w of result.warnings) console.error(`warning: ${w.path}: ${w.message}`);
  console.log(`Valid v2 graph: ${path}`);
}
function cmdSchema(args) {
  const kind = args.positional[0] === "view" ? "view" : "graph";
  const data = readFileSync11(resolve10(root, `schema/${kind}.schema.json`), "utf8");
  if (has(args, "output")) writeOutput(flag(args, "output", ""), data, args);
  else process.stdout.write(data);
}
var CORE_TEMPLATES = [
  ["schema/graph.schema.json", ".archray/graph.schema.json"],
  ["schema/view.schema.json", ".archray/view.schema.json"],
  ["skill/SKILL.md", ".archray/SKILL.md"],
  ["knowledge/tech.json", ".archray/tech.json"]
];
var COMMAND_FILES = [
  ["commands/archray.md", "archray.md"],
  ["commands/archray/frontend.md", "frontend.md"],
  ["commands/archray/backend.md", "backend.md"],
  ["commands/archray/data.md", "data.md"],
  ["commands/archray/network.md", "network.md"],
  ["commands/archray/security.md", "security.md"],
  ["commands/archray/full.md", "full.md"]
];
function planInit(target, agents, cliPath) {
  const files = [...CORE_TEMPLATES];
  const integrations = [
    ["claude", ".claude/skills/archray/SKILL.md"],
    ["cursor", ".cursor/rules/archray.mdc"],
    ["antigravity", ".agent/skills/archray/SKILL.md"],
    ["pi", ".agents/skills/archray/SKILL.md"],
    ["codex", ".agents/skills/archray/SKILL.md"]
  ];
  const wanted = new Set(agents);
  const all = wanted.has("all");
  const added = /* @__PURE__ */ new Set();
  for (const [id, destination] of integrations) {
    if ((all || wanted.has(id)) && !added.has(destination)) {
      files.push(["skill/SKILL.md", destination]);
      added.add(destination);
    }
  }
  const addCommands = (base, flat) => {
    for (const [source, name] of COMMAND_FILES) {
      const destination = name === "archray.md" ? `${base}/archray.md` : flat ? `${base}/archray-${name}` : `${base}/archray/${name}`;
      files.push([source, destination]);
    }
  };
  if (all || wanted.has("claude")) addCommands(".claude/commands", false);
  if (all || wanted.has("cursor")) addCommands(".cursor/commands", true);
  if (all || wanted.has("antigravity")) addCommands(".agent/commands", true);
  if (all || wanted.has("pi")) {
    for (const [source, name] of COMMAND_FILES) {
      files.push([source, name === "archray.md" ? ".pi/prompts/archray.md" : `.pi/prompts/archray-${name}`]);
    }
  }
  return files.map(([source, destination]) => ({
    path: resolve10(target, destination),
    data: readFileSync11(resolve10(root, source), "utf8").replaceAll("__ARCHRAY_CLI__", cliPath)
  }));
}
function cmdInit(args) {
  const target = resolve10(flag(args, "target", "."));
  const agentRaw = flag(args, "agent", "none");
  const agents = agentRaw === "none" ? [] : resolveAgents(target, agentRaw);
  const cliPath = has(args, "cli") ? flag(args, "cli", "") : resolve10(root, "cli/bin/archray.mjs");
  const planned = planInit(target, agents, cliPath);
  const rootReal = identity(target);
  const protectedPaths = ["graph.json", "view.json", "index.html"].map((name) => resolve10(target, ".archray", name));
  for (const file of planned) guardInstallPath(file.path, rootReal, protectedPaths, args);
  for (const file of planned) writeOutput(file.path, file.data, args);
}
function cmdInstall(args) {
  if (Number(process.versions.node.split(".")[0]) < 20) {
    throw new Error(`Node 20+ is required (running ${process.version}).`);
  }
  const target = resolve10(flag(args, "target", "."));
  const agentRaw = flag(args, "agent", "claude");
  if (agentRaw === "none") throw new Error("install needs at least one host; use claude, cursor, antigravity, pi, codex, all or auto.");
  const requested = resolveAgents(target, agentRaw);
  const existing = readInstallManifest(target)?.agents ?? detectAgents(target);
  const agents = [.../* @__PURE__ */ new Set([...existing, ...requested])];
  const archrayDir = resolve10(target, ".archray");
  const toolDir = resolve10(archrayDir, "tool");
  const ignoreFile = resolve10(archrayDir, ".gitignore");
  const isLink2 = (path) => {
    try {
      return lstatSync3(path).isSymbolicLink();
    } catch {
      return false;
    }
  };
  for (const path of [archrayDir, toolDir, ignoreFile]) {
    if (isLink2(path)) throw new Error(`Refusing symbolic-link install path: ${path}`);
  }
  const rootReal = realpathSync5(target);
  const protectedPaths = ["graph.json", "view.json", "index.html"].map((name) => resolve10(archrayDir, name));
  guardInstallPath(ignoreFile, rootReal, protectedPaths, args, true);
  const cliPath = ".archray/tool/cli/bin/archray.mjs";
  const planned = planInit(target, agents, cliPath);
  const extraPaths = [...wrapperFiles(target).map((w) => w.path), resolve10(archrayDir, "install.json")];
  for (const file of planned) guardInstallPath(file.path, rootReal, protectedPaths, args);
  for (const path of extraPaths) guardInstallPath(path, rootReal, protectedPaths, args);
  if (existsSync10(toolDir) && !has(args, "force")) {
    throw new Error(`${toolDir} already exists.
Re-run with --force to update the vendored tool.`);
  }
  const createdDirs = [];
  const ensureDir = (dir) => {
    const abs = resolve10(dir);
    const missing = [];
    let cur = abs;
    while (!existsSync10(cur)) {
      missing.push(cur);
      const parent = dirname8(cur);
      if (parent === cur) break;
      cur = parent;
    }
    if (missing.length) {
      mkdirSync7(abs, { recursive: true });
      createdDirs.push(...missing.reverse());
    }
  };
  ensureDir(archrayDir);
  const stage = resolve10(archrayDir, `.tool-stage-${process.pid}-${Date.now()}`);
  mkdirSync7(stage, { recursive: true });
  const snapshots = /* @__PURE__ */ new Map();
  const snapshot = (path) => {
    if (!snapshots.has(path)) {
      snapshots.set(
        path,
        existsSync10(path) ? { existed: true, data: readFileSync11(path), mode: lstatSync3(path).mode & 511 } : { existed: false }
      );
    }
  };
  const restore = () => {
    for (const [path, before] of [...snapshots].reverse()) {
      if (before.existed) {
        writeFileSync7(path, before.data);
        if (before.mode !== void 0) chmodSync2(path, before.mode);
      } else if (existsSync10(path)) {
        unlinkSync(path);
      }
    }
    for (const dir of [...new Set(createdDirs)].reverse()) {
      try {
        if (!isLink2(dir) && lstatSync3(dir).isDirectory() && readdirSync6(dir).length === 0) {
          rmSync2(dir, { recursive: true, force: true });
        }
      } catch {
      }
    }
  };
  const toolBackup = resolve10(archrayDir, `.tool-old-${process.pid}-${Date.now()}`);
  const hadTool = existsSync10(toolDir);
  try {
    for (const dir of ["cli", "schema", "skill", "commands", "knowledge", "viewer"]) {
      const source = resolve10(root, dir);
      if (!existsSync10(source)) throw new Error(`Missing package directory: ${source}`);
      cpSync(source, resolve10(stage, dir), { recursive: true });
    }
    for (const file of planned) {
      ensureDir(dirname8(file.path));
      snapshot(file.path);
      writeOutput(file.path, file.data, args, void 0, true);
    }
    for (const wrapper of wrapperFiles(target)) {
      snapshot(wrapper.path);
      writeFileSync7(wrapper.path, wrapper.data, { mode: wrapper.mode });
      chmodSync2(wrapper.path, wrapper.mode);
    }
    const manifestPath = resolve10(archrayDir, "install.json");
    snapshot(manifestPath);
    writeInstallManifest(target, VERSION2, agents);
    snapshot(ignoreFile);
    const existing2 = existsSync10(ignoreFile) ? readFileSync11(ignoreFile, "utf8") : "";
    const eol = existing2.includes("\r\n") ? "\r\n" : "\n";
    if (!existing2.split(/\r?\n/).some((line) => line.trim() === "tool/")) {
      const prefix = existing2.length === 0 || existing2.endsWith("\n") ? existing2 : `${existing2}${eol}`;
      writeFileSync7(ignoreFile, `${prefix}tool/${eol}`);
    }
    if (hadTool) renameSync3(toolDir, toolBackup);
    try {
      renameSync3(stage, toolDir);
    } catch (error2) {
      if (hadTool) renameSync3(toolBackup, toolDir);
      throw error2;
    }
  } catch (error2) {
    if (existsSync10(stage)) rmSync2(stage, { recursive: true, force: true });
    if (existsSync10(toolBackup)) {
      if (existsSync10(toolDir)) rmSync2(toolDir, { recursive: true, force: true });
      renameSync3(toolBackup, toolDir);
    } else if (!hadTool && existsSync10(toolDir)) {
      rmSync2(toolDir, { recursive: true, force: true });
    }
    restore();
    throw error2;
  } finally {
    if (existsSync10(stage)) rmSync2(stage, { recursive: true, force: true });
  }
  if (hadTool) rmSync2(toolBackup, { recursive: true, force: true });
  console.log(`Installed ArchRay v${VERSION2} into ${target}`);
  const entry = {
    claude: "/archray",
    cursor: "/archray",
    antigravity: "/archray",
    pi: "/archray (or /skill:archray)",
    codex: "$archray or /skills"
  };
  for (const agent of agents) console.log(`  ${agent}: ${entry[agent] ?? agent}`);
  console.log("Next: open a new AI session in this repository and use the entry above.");
  console.log("Short command: ./.archray/archray help | version | doctor | update --check");
  if (process.platform === "win32") console.log(String.raw`Windows: .\.archray\archray.cmd help`);
  console.log("If this host does not show the command, reload the window/session.");
}
async function cmdUpdate(args) {
  const target = resolve10(flag(args, "target", resolve10(root, "../..")));
  if (!existsSync10(resolve10(target, ".archray/tool/cli/bin/archray.mjs"))) {
    throw new Error("update must run from an installed project (.archray/tool).\nUse the installed wrapper: .archray/archray update");
  }
  await runUpdate({
    target,
    currentVersion: VERSION2,
    check: has(args, "check"),
    force: has(args, "force"),
    manifest: flag(args, "manifest", process.env.ARCHRAY_UPDATE_MANIFEST ?? "https://github.com/loofare/ArchRay/releases/latest/download/latest.json"),
    ...typeof args.flags.agent === "string" ? { agent: args.flags.agent } : {}
  });
}
function cmdUninstall(args) {
  if (has(args, "purge") && typeof args.flags.agent === "string") {
    throw new Error("--purge removes all ArchRay data and cannot be combined with --agent.\nRun uninstall --agent <host> to remove one host, or uninstall --purge for a full removal.");
  }
  const target = resolve10(flag(args, "target", resolve10(root, "../..")));
  if (!existsSync10(resolve10(target, ".archray/tool/cli/bin/archray.mjs"))) {
    throw new Error("uninstall must run from an installed project (.archray/tool).\nUse the installed wrapper: .archray/archray uninstall");
  }
  uninstallProject(target, {
    purge: has(args, "purge"),
    dry: has(args, "dry-run"),
    ...typeof args.flags.agent === "string" ? { agent: args.flags.agent } : {}
  });
}
async function cmdScan(args) {
  const dir = resolve10(args.positional[0] ?? ".");
  const scan = scanDependencies(dir);
  scan.middleware = scanMiddleware(dir);
  const loaded = loadProjectGraph(dir, scan);
  const mapped = mapScan(loaded.graph, scan, dir);
  const skeletonArg = has(args, "write-skeleton") ? flag(args, "write-skeleton", "") : void 0;
  if (has(args, "write-skeleton") && !skeletonArg) throw new Error("--write-skeleton needs a file path.");
  const skeletonPath = skeletonArg ? resolve10(skeletonArg) : void 0;
  if (skeletonPath) {
    const skeleton = buildSkeletonGraph(dir, scan, { writeCache: false });
    mkdirSync7(dirname8(skeletonPath), { recursive: true });
    writeFileSync7(skeletonPath, json(skeleton));
  }
  if (has(args, "json")) {
    process.stdout.write(json({
      project: dir,
      scannedAt: mapped.scannedAt,
      lockfiles: mapped.lockfiles,
      manifests: mapped.manifests,
      workspaces: mapped.workspaces.map((w) => w.path),
      graph: { source: loaded.source, path: loaded.path, nodes: loaded.graph.nodes.length, edges: loaded.graph.edges.length },
      components: mapped.components,
      middleware: mapped.middleware,
      modules: mapped.modules,
      warnings: mapped.warnings
    }));
    return;
  }
  const scope = (s) => mapped.components.filter((c) => c.scope === s).length;
  const unpinned = mapped.middleware.filter((m) => m.unpinned_tag).length;
  console.log(`ArchRay scan \xB7 ${dir}`);
  console.log(`  packages: ${mapped.components.length} (production ${scope("production")}, development ${scope("development")}, unknown ${scope("unknown")})`);
  console.log(`  lockfiles: ${mapped.lockfiles.join(", ") || "none"} \xB7 manifests: ${mapped.manifests.length}`);
  console.log(`  workspaces: ${mapped.workspaces.length} \xB7 middleware images: ${mapped.middleware.length} (${unpinned} unpinned)`);
  console.log(`  modules mapped: ${mapped.modules.length} \xB7 graph: ${loaded.source}${loaded.path ? ` (${loaded.path})` : ""}`);
  if (mapped.warnings.length) console.error(`  warnings: ${mapped.warnings.length} (run with --json for details)`);
  if (skeletonPath) console.log(`  skeleton: ${skeletonPath}`);
}
async function cmdAudit(args) {
  const dir = resolve10(args.positional[0] ?? ".");
  const privacyRaw = flag(args, "privacy", "standard");
  if (privacyRaw !== "standard" && privacyRaw !== "strict") throw new Error("--privacy must be standard or strict.");
  const hub = typeof args.flags.hub === "string" ? args.flags.hub : process.env.ARCHRAY_HUB_URL;
  const run = await auditProject(dir, {
    offline: has(args, "offline"),
    includeDev: has(args, "include-dev"),
    privacy: privacyRaw,
    ...typeof args.flags.advisories === "string" ? { advisories: args.flags.advisories } : {},
    ...hub ? { hubUrl: hub } : {}
  });
  const locale = run.graph.meta.defaultLocale ?? run.graph.meta.locales[0] ?? "en";
  const idx = indexGraph(run.graph);
  let enriched = run.report.findings.map((f) => ({
    ...f,
    decision_prompt: renderUpgradePrompt(f, idx, locale)
  }));
  const advisoryId = flag(args, "advisory", "");
  if (advisoryId) {
    const target = enriched.find((f) => f.advisory?.advisory_id === advisoryId);
    if (!target) throw new Error(`Advisory ${advisoryId} did not match any finding in this project.
Use --advisories <file> or --hub <url> to supply the card.`);
    if (has(args, "prompt")) {
      process.stdout.write(renderUpgradePrompt(target, idx, "zh-CN") + "\n");
      return;
    }
    enriched = [target];
  }
  const ai = scanAiSecurity(dir);
  if (has(args, "json")) {
    process.stdout.write(json({ ...run.report, graph_source: run.graphSource, findings: enriched, ai_security: ai }));
    return;
  }
  const c = run.report.counts;
  const top = enriched.slice(0, 8);
  console.log(`ArchRay audit \xB7 ${dir}`);
  console.log(`  graph: ${run.graphSource} \xB7 privacy: ${run.report.privacy_mode} \xB7 network: ${run.report.security_baseline.network ? "yes" : "offline"}`);
  console.log(`  baseline: ${run.report.security_baseline.packages_scanned} packages \xB7 ${run.report.security_baseline.osv_entries} OSV entries \xB7 cache ${run.report.security_baseline.cache}`);
  console.log(`  findings: P0 ${c.P0_URGENT} \xB7 P1 ${c.P1_IMPORTANT} \xB7 P2 ${c.P2_LOW} \xB7 total ${c.total}`);
  console.log(`  ai-security: ${ai.security_score.total}/100 (${ai.security_score.grade}) \xB7 P0 ${ai.counts.p0} \xB7 P1 ${ai.counts.p1} \xB7 P2 ${ai.counts.p2}`);
  for (const f of top) {
    console.log(`  ${f.urgency.padEnd(11)} ${f.component.ecosystem}:${f.component.name}@${f.component.version} ${f.vuln_id}${f.minimal_safe_version ? ` -> ${f.minimal_safe_version}` : ""}${f.module_id ? ` @ ${f.module_id}` : ""}`);
  }
  if (run.report.warnings.length) console.error(`  warnings: ${run.report.warnings.length} (run with --json for details)`);
}
async function cmdCheck(args, defaults = {}) {
  const dir = resolve10(args.positional[0] ?? ".");
  const failOnRaw = flag(args, "fail-on", "p0").toLowerCase();
  if (failOnRaw !== "p0" && failOnRaw !== "p1" && failOnRaw !== "p2" && failOnRaw !== "none") {
    throw new Error("--fail-on must be p0, p1, p2, or none.");
  }
  const formatRaw = has(args, "json") ? "json" : flag(args, "format", "text").toLowerCase();
  if (!["text", "json", "sarif", "markdown", "md", "html"].includes(formatRaw)) {
    throw new Error("--format must be text, json, sarif, markdown, or html.");
  }
  const minScoreRaw = typeof args.flags["min-score"] === "string" ? Number(args.flags["min-score"]) : void 0;
  if (minScoreRaw !== void 0 && (!Number.isFinite(minScoreRaw) || minScoreRaw < 0 || minScoreRaw > 100)) {
    throw new Error("--min-score must be a number between 0 and 100.");
  }
  const privacyRaw = flag(args, "privacy", "standard");
  if (privacyRaw !== "standard" && privacyRaw !== "strict") throw new Error("--privacy must be standard or strict.");
  const resolveBaselineArg = (key) => {
    const val = args.flags[key];
    if (val === void 0) return void 0;
    if (val === true) return ".archray/baseline.json";
    const trimmed = String(val).trim();
    if (!trimmed) return ".archray/baseline.json";
    return trimmed;
  };
  const saveBaselinePath = resolveBaselineArg("save-baseline");
  const baselinePath = resolveBaselineArg("baseline");
  const result = await runCheck(dir, {
    failOn: failOnRaw,
    ...minScoreRaw !== void 0 ? { minScore: minScoreRaw } : {},
    offline: defaults.offline || has(args, "offline"),
    onlyAi: defaults.onlyAi || has(args, "only-ai"),
    includeDev: has(args, "include-dev"),
    includeTests: has(args, "include-tests"),
    privacy: privacyRaw,
    ...saveBaselinePath ? { saveBaselinePath } : {},
    ...baselinePath ? { baselinePath } : {},
    ...typeof args.flags.advisories === "string" ? { advisories: args.flags.advisories } : {},
    ...typeof args.flags.hub === "string" ? { hubUrl: args.flags.hub } : {},
    ...typeof args.flags["api-key"] === "string" ? { apiKey: args.flags["api-key"] } : {},
    ...typeof args.flags["cache-dir"] === "string" ? { cacheDir: args.flags["cache-dir"] } : {}
  });
  if (typeof args.flags.sarif === "string" && args.flags.sarif.trim()) {
    const sarifOut = resolve10(args.flags.sarif.trim());
    mkdirSync7(dirname8(sarifOut), { recursive: true });
    writeFileSync7(sarifOut, json(buildSarifReport(result)));
  }
  if (typeof args.flags.report === "string" && args.flags.report.trim()) {
    const repOut = resolve10(args.flags.report.trim());
    mkdirSync7(dirname8(repOut), { recursive: true });
    const body = repOut.toLowerCase().endsWith(".md") || repOut.toLowerCase().endsWith(".markdown") ? renderMarkdownReport(result) : renderHtmlReport(result);
    writeFileSync7(repOut, body);
  }
  let primaryOut;
  if (formatRaw === "json") {
    primaryOut = json(result);
  } else if (formatRaw === "sarif") {
    primaryOut = json(buildSarifReport(result));
  } else if (formatRaw === "markdown" || formatRaw === "md") {
    primaryOut = renderMarkdownReport(result);
  } else if (formatRaw === "html") {
    primaryOut = renderHtmlReport(result);
  } else {
    const s = result.security_score;
    const lines = [
      `ArchRay check \xB7 ${result.project}`,
      `  verdict: ${result.gate.passed ? "PASS" : "BLOCKED"} (exit ${result.gate.exit_code}, fail-on ${result.gate.fail_on})`,
      `  score:   ${s.total}/100 (${s.grade}) \xB7 Secrets ${s.dimensions.secrets_and_auth.score}/40 \xB7 MCP/Supply ${s.dimensions.mcp_and_agent_supply_chain.score}/35 \xB7 Blast/Deps ${s.dimensions.dependency_and_blast_radius.score}/25`,
      `  counts:  P0 ${result.counts.p0} \xB7 P1 ${result.counts.p1} \xB7 P2 ${result.counts.p2} (${result.files_scanned} files, ${result.duration_ms}ms)`,
      `  license: ${result.license.mode} (${result.license.tier})`,
      ...result.baseline ? [`  baseline: ${result.baseline.enabled ? `active (${result.baseline.path}) \xB7 exempted ${result.baseline.exempted_count}` : `saved (${result.baseline.path}, ${result.baseline.saved_entries ?? 0} entries)`}`] : []
    ];
    for (const f of result.ai_findings.slice(0, 12)) {
      lines.push(`  [${f.severity}] ${f.rule_id} ${f.file}:${f.line} \u2014 ${f.message}`);
    }
    for (const d of result.dependency_findings.slice(0, 6)) {
      lines.push(`  [${d.urgency}] ${d.component.ecosystem}:${d.component.name}@${d.component.version} ${d.vuln_id}${d.minimal_safe_version ? ` -> ${d.minimal_safe_version}` : ""}`);
    }
    if (!result.gate.passed) {
      lines.push(`  gate-reasons: ${result.gate.reasons.join(" | ")}`);
    }
    primaryOut = lines.join("\n") + "\n";
  }
  if (typeof args.flags.output === "string" && args.flags.output.trim()) {
    const outPath = resolve10(args.flags.output.trim());
    mkdirSync7(dirname8(outPath), { recursive: true });
    writeFileSync7(outPath, primaryOut);
  } else {
    process.stdout.write(primaryOut);
  }
  process.exitCode = result.gate.exit_code;
}
async function cmdWatch(args) {
  const dir = resolve10(args.positional[0] ?? ".");
  const privacyRaw = flag(args, "privacy", "standard");
  if (privacyRaw !== "standard" && privacyRaw !== "strict") throw new Error("--privacy must be standard or strict.");
  const webhookRaw = typeof args.flags.webhook === "string" ? args.flags.webhook : "";
  const webhooks = [];
  if (webhookRaw) {
    for (const part of webhookRaw.split(",")) {
      const [type, ...rest] = part.split("=");
      const url = rest.join("=");
      if (!type || !url || !["slack", "feishu", "dingtalk", "generic"].includes(type)) {
        throw new Error("--webhook must be slack=https://..., feishu=https://..., dingtalk=... or generic=...");
      }
      webhooks.push({ type, url });
    }
  }
  const emailsRaw = flag(args, "email", "");
  const result = await watchProject(dir, {
    ...typeof args.flags.hub === "string" ? { hubUrl: args.flags.hub } : {},
    ...typeof args.flags["api-key"] === "string" ? { apiKey: args.flags["api-key"] } : {},
    ...typeof args.flags.name === "string" ? { name: args.flags.name } : {},
    ...typeof args.flags["project-id"] === "string" ? { projectId: args.flags["project-id"] } : {},
    privacyMode: privacyRaw,
    ...emailsRaw ? { emails: emailsRaw.split(",").map((x) => x.trim()).filter(Boolean) } : {},
    ...webhooks.length ? { webhooks } : {},
    p0Instant: true,
    p1Weekly: true,
    monthlyCleanReport: has(args, "monthly"),
    dryRun: has(args, "dry-run")
  });
  if (has(args, "json")) {
    process.stdout.write(json(result));
    return;
  }
  if (result.dryRun) {
    console.log(`ArchRay watch \xB7 ${dir} (dry-run, no network)`);
    console.log(`  components: ${result.components} \xB7 middleware: ${result.middleware} \xB7 graph: ${result.graphSource}`);
    console.log(JSON.stringify(result.payload, null, 2));
    return;
  }
  console.log(`ArchRay watch \xB7 ${dir}`);
  console.log(`  project: ${result.projectId ?? result.payload.name} \xB7 components: ${result.components} \xB7 middleware: ${result.middleware}`);
  console.log(`  hub: ${result.hubUrl} \xB7 status: ${result.status}`);
  if (result.warnings.length) console.error(`  warnings: ${result.warnings.length}`);
}
function cmdMigrate(args) {
  const path = args.positional[0];
  if (!path) {
    throw new Error("migrate needs a v1 graph file.\nExample: archray migrate old.graph.json --output .archray/graph.v2.json");
  }
  const graph = assertValid(migrateV1(readJson(path)));
  writeOutput(flag(args, "output", ".archray/graph.v2.json"), json(graph), args, path);
}
function cmdBuild(args) {
  const input = flag(args, "input", args.positional[0] ?? ".archray/graph.json");
  const output = flag(args, "output", ".archray/index.html");
  guard(output, input, args);
  const graph = assertValid(readJson(input));
  const viewPath = has(args, "view") ? flag(args, "view", "") : void 0;
  const view = viewPath ? assertValid(readJson(viewPath), true) : void 0;
  if (viewPath && identity(output) === identity(viewPath)) {
    throw new Error(`Refusing to write output over the view input: ${output}.
Choose a different --output.`);
  }
  const layerArg = has(args, "layers") ? flag(args, "layers", "") : void 0;
  let layers = [];
  if (layerArg !== void 0) {
    const parsed = parseGraphLayers(graph, layerArg);
    if (parsed.unknown.length) {
      throw new Error(
        `Unknown layer: ${parsed.unknown.join(", ")}.
This graph has: ${graphLayers(graph).join(", ")}.
Omit --layers to show all layers; aliases such as \u524D\u7AEF, \u6570\u636E also work.`
      );
    }
    layers = parsed.layers;
    if (!layers.length) console.error("Layer filter is empty; showing all layers.");
  }
  const styleKey = has(args, "style") ? flag(args, "style", "").toLowerCase() : void 0;
  const STYLES = {
    tech: "midnight",
    dark: "midnight",
    midnight: "midnight",
    blueprint: "blueprint",
    glass: "glass",
    paper: "paper",
    light: "paper"
  };
  const theme = styleKey === void 0 ? void 0 : STYLES[styleKey];
  if (styleKey !== void 0 && !theme) {
    throw new Error(`Unknown style: ${styleKey}.
Use tech, blueprint, glass or paper.`);
  }
  const langArg = has(args, "lang") ? flag(args, "lang", "") : void 0;
  let locale;
  if (langArg !== void 0) {
    if (!graph.meta.locales.includes(langArg)) {
      throw new Error(`Language ${langArg} is not in this graph (${graph.meta.locales.join(", ")}).`);
    }
    locale = langArg;
  }
  const motionArg = has(args, "motion") ? flag(args, "motion", "").toLowerCase() : void 0;
  const MOTIONS = ["full", "calm", "off"];
  if (motionArg !== void 0 && !MOTIONS.includes(motionArg)) {
    throw new Error(`Unknown motion: ${motionArg}.
Use full, calm or off.`);
  }
  const motion = motionArg;
  const merged = view || layerArg !== void 0 || theme !== void 0 || locale !== void 0 || motion !== void 0 ? {
    ...view ?? { viewVersion: "1" },
    ...layerArg !== void 0 ? { layers } : {},
    ...theme ? { theme } : {},
    ...locale ? { locale } : {},
    ...motion ? { motion } : {}
  } : void 0;
  if (merged) assertValid(merged, true);
  const viewerPath = resolve10(root, "viewer/dist/viewer.html");
  if (!existsSync10(viewerPath)) {
    throw new Error(`Viewer build not found: ${viewerPath}.
Run "npm run build" in the ArchRay checkout first.`);
  }
  let html = readFileSync11(viewerPath, "utf8");
  const embed = (value) => JSON.stringify(value).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/[\u007f-\uffff]/g, (ch) => "\\u" + ch.charCodeAt(0).toString(16).padStart(4, "0"));
  const name = graph.meta.name;
  const title = typeof name === "string" ? name : Object.values(name)[0] ?? "ArchRay";
  const escapedTitle = String(title).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  html = html.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escapedTitle} \u2014 ArchRay</title>`);
  html = html.replace("</head>", () => `<script>window.__ARCHRAY_DATA__=${embed(graph)};${merged ? `window.__ARCHRAY_VIEW__=${embed(merged)};` : ""}</script></head>`);
  writeOutput(output, html, args, input);
  if (!has(args, "no-open")) openInBrowser(resolve10(output));
}
function openInBrowser(path) {
  const opener = process.platform === "darwin" ? "open" : process.platform === "win32" ? "explorer" : "xdg-open";
  const child = spawn(opener, [path], { stdio: "ignore", detached: true });
  child.on("error", (e) => console.error(`Open manually: ${path} (${e.message})`));
  child.unref();
}
async function main(argv) {
  const args = parseArgs(argv);
  switch (args.command) {
    case void 0:
    case "version":
      cmdVersion();
      break;
    case "doctor":
      cmdDoctor();
      break;
    case "help":
    case "--help":
    case "-h":
      process.stdout.write(HELP);
      break;
    case "validate":
      cmdValidate(args);
      break;
    case "schema":
      cmdSchema(args);
      break;
    case "init":
      cmdInit(args);
      break;
    case "install":
      cmdInstall(args);
      break;
    case "update":
      await cmdUpdate(args);
      break;
    case "uninstall":
      cmdUninstall(args);
      break;
    case "scan":
      await cmdScan(args);
      break;
    case "audit":
      await cmdAudit(args);
      break;
    case "check":
      await cmdCheck(args);
      break;
    case "vet":
      await cmdCheck(args, { onlyAi: true, offline: true });
      break;
    case "watch":
      await cmdWatch(args);
      break;
    case "mcp":
      startStdioServer();
      break;
    case "migrate":
      cmdMigrate(args);
      break;
    case "build":
      cmdBuild(args);
      break;
    default:
      throw new Error(`Unknown command: ${args.command}.
Run "archray help" to see available commands.`);
  }
}
process.stdout.on("error", (e) => {
  if (e.code === "EPIPE") process.exit(0);
});
main(process.argv.slice(2)).catch((e) => {
  console.error(e.message);
  process.exitCode = 1;
});
