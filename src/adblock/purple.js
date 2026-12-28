/*! Purple AdBlock 2.11.0 — https://github.com/arthurbolsoni/Purple-adblock (commit dcbf6a4c6fdd3c89624b066e419040b7e323c2eb)
 * Copyright 2021-present Arthur Bolsoni. Apache License 2.0: ver LICENSE-Purple, NOTICE-Purple y THIRD-PARTY-Purple.md.
 * Incluye m3u8-parser (Brightcove, Apache-2.0) y código MIT de TwitchAdSolutions y otros, citados en THIRD-PARTY-Purple.md.
 * Compilado sin cambios en su código por tools/update-adblock.mjs. NO editar a mano.
 */
(() => {
  // raw:worker
  var worker_default = '(() => {\n  var __create = Object.create;\n  var __defProp = Object.defineProperty;\n  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;\n  var __getOwnPropNames = Object.getOwnPropertyNames;\n  var __getProtoOf = Object.getPrototypeOf;\n  var __hasOwnProp = Object.prototype.hasOwnProperty;\n  var __commonJS = (cb, mod) => function __require() {\n    try {\n      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;\n    } catch (e) {\n      throw mod = 0, e;\n    }\n  };\n  var __copyProps = (to, from, except, desc) => {\n    if (from && typeof from === "object" || typeof from === "function") {\n      for (let key of __getOwnPropNames(from))\n        if (!__hasOwnProp.call(to, key) && key !== except)\n          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n    }\n    return to;\n  };\n  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(\n    // If the importer is in node compatibility mode or this is not an ESM\n    // file that has been converted to a CommonJS file using a Babel-\n    // compatible transform (i.e. "__esModule" has not been set), then set\n    // "default" to the CommonJS "module.exports" for node compatibility.\n    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,\n    mod\n  ));\n  var __decorateClass = (decorators, target, key, kind) => {\n    var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;\n    for (var i = decorators.length - 1, decorator; i >= 0; i--)\n      if (decorator = decorators[i])\n        result = (kind ? decorator(target, key, result) : decorator(result)) || result;\n    if (kind && result) __defProp(target, key, result);\n    return result;\n  };\n\n  // node_modules/global/window.js\n  var require_window = __commonJS({\n    "../../build/node_modules/global/window.js"(exports, module) {\n      var win;\n      if (typeof window !== "undefined") {\n        win = window;\n      } else if (typeof self !== "undefined") {\n        win = self;\n      } else if (typeof self !== "undefined") {\n        win = self;\n      } else {\n        win = {};\n      }\n      module.exports = win;\n    }\n  });\n\n  // serviceWorker/src/decorator/controller.decorator.ts\n  var Controller = () => {\n    return (target) => {\n    };\n  };\n\n  // serviceWorker/src/decorator/handler.decorator.ts\n  var FETCH_ROUTES = /* @__PURE__ */ Symbol("purple:fetch-routes");\n  var MESSAGE_ROUTES = /* @__PURE__ */ Symbol("purple:message-routes");\n  function ownList(target, key) {\n    const ctor = target.constructor;\n    if (!Object.prototype.hasOwnProperty.call(ctor, key)) {\n      Object.defineProperty(ctor, key, { value: [...ctor[key] ?? []], enumerable: false });\n    }\n    return ctor[key];\n  }\n  var Fetch = (match, ignore = null) => {\n    return (target, propertyKey) => {\n      ownList(target, FETCH_ROUTES).push({ propertyKey, match, ignore });\n    };\n  };\n  var Message = (match) => {\n    return (target, propertyKey) => {\n      ownList(target, MESSAGE_ROUTES).push({ propertyKey, match });\n    };\n  };\n  var getFetchRoutes = (controller) => [...controller.constructor[FETCH_ROUTES] ?? []];\n  var getMessageRoutes = (controller) => [...controller.constructor[MESSAGE_ROUTES] ?? []];\n  function createRouter(controller) {\n    const routes = getFetchRoutes(controller);\n    const matches = (route, url) => typeof route.match === "function" ? route.match.call(controller, url) : url.includes(route.match);\n    const routeFor = (url) => routes.find((route) => matches(route, url) && (route.ignore == null || !url.includes(route.ignore)));\n    return {\n      routes,\n      routeFor,\n      resolve(url) {\n        const route = routeFor(url);\n        return route && ((input, options) => controller[route.propertyKey](input, options));\n      }\n    };\n  }\n  function bindMessages(scope, controller) {\n    const routes = getMessageRoutes(controller);\n    scope.addEventListener("message", (e) => {\n      for (const route of routes) {\n        if (e?.data?.funcName == route.match) {\n          controller[route.propertyKey](e.data);\n        }\n      }\n    });\n  }\n\n  // serviceWorker/src/modules/player/blank-segment.ts\n  var BLANK_MP4 = "AAAAKGZ0eXBtcDQyAAAAAWlzb21tcDQyZGFzaGF2YzFpc282aGxzZgAABEltb292AAAAbG12aGQAAAAAAAAAAAAAAAAAAYagAAAAAAABAAABAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAABqHRyYWsAAABcdGtoZAAAAAMAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAQAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAURtZGlhAAAAIG1kaGQAAAAAAAAAAAAAAAAAALuAAAAAAFXEAAAAAAAtaGRscgAAAAAAAAAAc291bgAAAAAAAAAAAAAAAFNvdW5kSGFuZGxlcgAAAADvbWluZgAAABBzbWhkAAAAAAAAAAAAAAAkZGluZgAAABxkcmVmAAAAAAAAAAEAAAAMdXJsIAAAAAEAAACzc3RibAAAAGdzdHNkAAAAAAAAAAEAAABXbXA0YQAAAAAAAAABAAAAAAAAAAAAAgAQAAAAALuAAAAAAAAzZXNkcwAAAAADgICAIgABAASAgIAUQBUAAAAAAAAAAAAAAAWAgIACEZAGgICAAQIAAAAQc3R0cwAAAAAAAAAAAAAAEHN0c2MAAAAAAAAAAAAAABRzdHN6AAAAAAAAAAAAAAAAAAAAEHN0Y28AAAAAAAAAAAAAAeV0cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAoAAAAFoAAAAAAGBbWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAA9CQAAAAABVxAAAAAAALWhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABWaWRlb0hhbmRsZXIAAAABLG1pbmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAAOxzdGJsAAAAoHN0c2QAAAAAAAAAAQAAAJBhdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAoABaABIAAAASAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGP//AAAAOmF2Y0MBTUAe/+EAI2dNQB6WUoFAX/LgLUBAQFAAAD6AAA6mDgAAHoQAA9CW7y4KAQAEaOuPIAAAABBzdHRzAAAAAAAAAAAAAAAQc3RzYwAAAAAAAAAAAAAAFHN0c3oAAAAAAAAAAAAAAAAAAAAQc3RjbwAAAAAAAAAAAAAASG12ZXgAAAAgdHJleAAAAAAAAAABAAAAAQAAAC4AAAAAAoAAAAAAACB0cmV4AAAAAAAAAAIAAAABAACCNQAAAAACQAAA";\n  var bytes = null;\n  function blankSegment() {\n    bytes ??= Uint8Array.from(atob(BLANK_MP4), (c) => c.charCodeAt(0));\n    return new Response(bytes.slice(), { headers: { "Content-Type": "video/mp4" } });\n  }\n\n  // serviceWorker/src/url.ts\n  var urlOf = (input) => typeof input === "string" ? input : input instanceof URL ? input.href : input.url;\n\n  // serviceWorker/src/app.controller.ts\n  var channelFromUsher = (url) => decodeURIComponent(new URL(url).pathname.split("/").pop().replace(/\\.m3u8$/, ""));\n  var withoutParentDomains = (url) => {\n    const at = url.indexOf("?");\n    if (at < 0) return url;\n    const params = url.slice(at + 1).split("&").filter((pair) => pair && decodeURIComponent(pair.split("=")[0]) !== "parent_domains");\n    return url.slice(0, at) + (params.length ? "?" + params.join("&") : "");\n  };\n  var AppController = class {\n    constructor(appService, scope) {\n      this.appService = appService;\n      this.scope = scope;\n      this.getSettings = () => this.scope.postMessage({ type: "getSettings" });\n      this.getSettings();\n    }\n    async setIntegrity(data) {\n      this.appService.setIntegrityToken(JSON.parse(data.value).token);\n    }\n    async setGqlBridge() {\n      this.scope.pageGql?.enable();\n    }\n    async gqlResponse(data) {\n      this.scope.pageGql?.answer(data?.value);\n    }\n    async setGqlHeaders(data) {\n      const headers = data?.value ?? {};\n      this.scope.gqlHeaders = headers;\n      if (headers["Client-Integrity"]) this.appService.setIntegrityToken(headers["Client-Integrity"]);\n    }\n    // F-65 (T-881): every request of the player, noted by URL; it goes on to its route or to Twitch as it is\n    asked(url) {\n      this.appService.asked(url);\n    }\n    async onBlankSegment() {\n      this.appService.blankAnswered();\n      return blankSegment();\n    }\n    async onChannel(input, options) {\n      const original = urlOf(input);\n      const url = this.appService.setting?.forcePopoutToken === false ? original : withoutParentDomains(original);\n      const target = url === original ? input : input instanceof Request ? new Request(url, input) : url;\n      const response = await this.scope.request(target, options);\n      if (!response.ok) {\n        this.scope.logger("Error on channel load", response.status);\n        return response;\n      }\n      const text2 = await response.text();\n      try {\n        await this.appService.setChannel(channelFromUsher(url));\n        this.appService.noteToken(url);\n        this.appService.setUsherUrl(url);\n        this.appService.setPlayerMaster(text2);\n        this.appService.prewarmAtLoad();\n        this.appService.lookUpArchive();\n      } catch (e) {\n        this.scope.logger(e);\n        this.appService.noteFailure(e, "usher");\n      }\n      return new Response(text2);\n    }\n    async onFetch(input, options) {\n      const body = await (await this.scope.request(input, options)).text();\n      try {\n        return new Response(await this.appService.onFetch(body, urlOf(input)));\n      } catch (e) {\n        this.scope.logger(e);\n        this.appService.noteFailure(e, "playlist", body, urlOf(input));\n        return new Response(body);\n      }\n    }\n    async onChannelPicture(input, options) {\n      const response = await this.scope.request(input, options);\n      if (!response.ok) {\n        this.scope.logger("Error on picture-by-picture load", response.status);\n        return response;\n      }\n      const text2 = await response.text();\n      await this.appService.currentStream().setStreamAccess(text2, "picture-by-picture" /* PICTURE */);\n      this.scope.logger("picture-by-picture master stored");\n      this.appService.prewarmBackups();\n      return new Response();\n    }\n    async setSettings(data) {\n      this.scope.debug = data?.value?.debug === true;\n      this.scope.diagnostics = data?.value?.diagnostics !== false;\n      this.appService.setSettings(data?.value ?? {});\n    }\n    async setKeptSessions(data) {\n      this.appService.setKeptSessions(data?.value);\n    }\n    async reloadResult(data) {\n      this.appService.onReloadResult(data?.value?.ok === true);\n    }\n    async setQuality(data) {\n      this.appService.quality = data.value;\n    }\n  };\n  __decorateClass([\n    Message("setIntegrity")\n  ], AppController.prototype, "setIntegrity", 1);\n  __decorateClass([\n    Message("setGqlBridge")\n  ], AppController.prototype, "setGqlBridge", 1);\n  __decorateClass([\n    Message("gqlResponse")\n  ], AppController.prototype, "gqlResponse", 1);\n  __decorateClass([\n    Message("setGqlHeaders")\n  ], AppController.prototype, "setGqlHeaders", 1);\n  __decorateClass([\n    Fetch(function(url) {\n      return this.appService.isBlankSegment(url);\n    })\n  ], AppController.prototype, "onBlankSegment", 1);\n  __decorateClass([\n    Fetch("usher.ttvnw.net/api/channel/hls/", "picture-by-picture"),\n    Fetch("usher.ttvnw.net/api/v2/channel/hls/", "picture-by-picture")\n  ], AppController.prototype, "onChannel", 1);\n  __decorateClass([\n    Fetch("ttvnw.net/v1/playlist/"),\n    Fetch(function(url) {\n      return this.appService.isPlayerPlaylist(url);\n    })\n  ], AppController.prototype, "onFetch", 1);\n  __decorateClass([\n    Fetch("picture-by-picture")\n  ], AppController.prototype, "onChannelPicture", 1);\n  __decorateClass([\n    Message("setSettings")\n  ], AppController.prototype, "setSettings", 1);\n  __decorateClass([\n    Message("setKeptSessions")\n  ], AppController.prototype, "setKeptSessions", 1);\n  __decorateClass([\n    Message("reloadResult")\n  ], AppController.prototype, "reloadResult", 1);\n  __decorateClass([\n    Message("setQuality")\n  ], AppController.prototype, "setQuality", 1);\n  AppController = __decorateClass([\n    Controller()\n  ], AppController);\n\n  // serviceWorker/src/login.ts\n  var NO_TOKEN = /* @__PURE__ */ new Set(["", "undefined", "null"]);\n  function isLogin(value) {\n    if (typeof value !== "string") return false;\n    const [, ...token] = value.trim().split(/\\s+/);\n    return token.length > 0 && !NO_TOKEN.has(token.join(" ").toLowerCase());\n  }\n\n  // serviceWorker/src/modules/twitch/page-gql.ts\n  var GQL_URL = "https://gql.twitch.tv/gql#origin=twilight";\n  var PAGE_GQL_TIMEOUT_MS = 5e3;\n  var PageGql = class {\n    constructor(scope) {\n      this.scope = scope;\n      this.enabled = false;\n      this.next = 1;\n      this.pending = /* @__PURE__ */ new Map();\n    }\n    // the page\'s setGqlBridge\n    enable() {\n      this.enabled = true;\n    }\n    request(body, headers) {\n      if (!this.enabled) return this.direct(body, headers);\n      const id = this.next++;\n      return new Promise((resolve) => {\n        const timer = setTimeout(() => {\n          if (!this.pending.delete(id)) return;\n          this.scope.logger("GQL request", id, "not answered by the page; sent from the worker");\n          resolve(this.direct(body, headers));\n        }, PAGE_GQL_TIMEOUT_MS);\n        this.pending.set(id, (answer) => {\n          clearTimeout(timer);\n          resolve(answer.status ? new Response(answer.body ?? "", { status: answer.status }) : this.direct(body, headers));\n        });\n        this.scope.postMessage({ type: "gqlRequest", id, body, headers });\n      });\n    }\n    // the page\'s gqlResponse\n    answer(value) {\n      const done = value && this.pending.get(value.id);\n      if (!done) return;\n      this.pending.delete(value.id);\n      done(value);\n    }\n    direct(body, headers) {\n      return this.scope.request(GQL_URL, { method: "POST", headers, body });\n    }\n  };\n\n  // serviceWorker/src/modules/twitch/twitch.service.ts\n  var PLAYBACK_ACCESS_TOKEN_HASH = "ed230aa1e33e07eebb8928504583da78a5173989fadfb1ac94be06a04f3cdbe9";\n  var PLAYBACK_ACCESS_TOKEN_QUERY = \'query PlaybackAccessToken_Template($login: String!, $isLive: Boolean!, $vodID: ID!, $isVod: Boolean!, $playerType: String!, $platform: String!) { streamPlaybackAccessToken(channelName: $login, params: {platform: $platform, playerBackend: "mediaplayer", playerType: $playerType}) @include(if: $isLive) { value signature __typename } videoPlaybackAccessToken(id: $vodID, params: {platform: $platform, playerBackend: "mediaplayer", playerType: $playerType}) @include(if: $isVod) { value signature __typename }}\';\n  function usherUrl(channelName, access, original) {\n    const replaced = {\n      token: encodeURIComponent(access.token),\n      sig: encodeURIComponent(access.signature),\n      p: String(Math.floor(Math.random() * 1e7))\n    };\n    if (original) {\n      try {\n        const url = new URL(original);\n        const path = url.pathname.startsWith("/api/v2/") ? "/api/v2/channel/hls/" : "/api/channel/hls/";\n        const seen = /* @__PURE__ */ new Set();\n        const params = url.search.slice(1).split("&").filter(Boolean).map((pair) => {\n          const name = decodeURIComponent(pair.split("=")[0]);\n          if (!(name in replaced)) return pair;\n          seen.add(name);\n          return `${name}=${replaced[name]}`;\n        });\n        for (const name of Object.keys(replaced)) if (!seen.has(name)) params.push(`${name}=${replaced[name]}`);\n        return `https://usher.ttvnw.net${path}${encodeURIComponent(channelName)}.m3u8?${params.join("&")}`;\n      } catch {\n      }\n    }\n    return "https://usher.ttvnw.net/api/channel/hls/" + channelName + ".m3u8?allow_source=true&fast_bread=true&p=" + replaced.p + "&player_backend=mediaplayer&playlist_include_framerate=true&reassignments_supported=false&sig=" + replaced.sig + "&supported_codecs=avc1&token=" + replaced.token;\n  }\n  function vodUsherUrl(vodID, access, original) {\n    let codecs = "avc1";\n    try {\n      if (original) codecs = new URL(original).searchParams.get("supported_codecs") || codecs;\n    } catch {\n    }\n    const params = [\n      "allow_source=true",\n      "allow_audio_only=true",\n      `p=${Math.floor(Math.random() * 1e7)}`,\n      "platform=web",\n      "player_backend=mediaplayer",\n      "playlist_include_framerate=true",\n      `supported_codecs=${encodeURIComponent(codecs)}`,\n      `sig=${encodeURIComponent(access.signature)}`,\n      `token=${encodeURIComponent(access.token)}`\n    ];\n    return `https://usher.ttvnw.net/vod/${encodeURIComponent(vodID)}.m3u8?${params.join("&")}`;\n  }\n  var TwitchService = class {\n    constructor(scope) {\n      this.scope = scope;\n    }\n    // PlaybackAccessToken (F-07): the persisted query first; PersistedQueryNotFound or no token in the answer\n    // retries once with the full query. `platform` is "android" for autoplay (F-09).\n    // F-31 (T-606): a request without an integrity token, and one that gives no token (with the HTTP status of the last\n    // answer, 0 when none came), are told to the page\'s diagnostic log\n    // `named` (F-35): the backup type the request is for in the diagnostic log, when it is not the playerType alone\n    // (site@android asks for site with platform android). `anonymous` (F-41): without the page\'s Authorization header\n    async playbackAccessToken(channelName, playerType, integrityToken, platform = "web", named = playerType, anonymous = false) {\n      if (!(integrityToken || this.scope.gqlHeaders?.["Client-Integrity"])) this.failed(channelName, "integrity", 0, named);\n      const variables = { isLive: true, login: channelName, isVod: false, vodID: "", playerType, platform };\n      const seen = { status: 0 };\n      try {\n        const persisted = await this.gql({\n          operationName: "PlaybackAccessToken",\n          variables,\n          extensions: { persistedQuery: { version: 1, sha256Hash: PLAYBACK_ACCESS_TOKEN_HASH } }\n        }, integrityToken, seen, anonymous);\n        if (persisted) return persisted;\n        const full = await this.gql({ operationName: "PlaybackAccessToken_Template", query: PLAYBACK_ACCESS_TOKEN_QUERY, variables }, integrityToken, seen, anonymous);\n        if (full) return full;\n      } catch (e) {\n        this.failed(channelName, "token", seen.status, named);\n        throw e;\n      }\n      this.failed(channelName, "token", seen.status, named);\n      throw new Error(`PlaybackAccessToken: no token for ${named}`);\n    }\n    // the token from either answer shape: { data: { streamPlaybackAccessToken } } or { streamPlaybackAccessToken } (embed).\n    // T-401 (F-05): with the headers of the page\'s GQL requests (device id, Authorization, client version and session)\n    // `seen.status`: the answer\'s HTTP status (F-31)\n    // `anonymous` (F-41): the page\'s headers but Authorization\n    // F-62: the archive\'s token comes as videoPlaybackAccessToken\n    async gql(body, integrityToken, seen = { status: 0 }, anonymous = false) {\n      const answer = await this.gqlAnswer(body, integrityToken, seen, anonymous);\n      const access = answer?.data?.streamPlaybackAccessToken ?? answer?.streamPlaybackAccessToken ?? answer?.data?.videoPlaybackAccessToken;\n      return access?.value && access?.signature ? { token: access.value, signature: access.signature } : null;\n    }\n    async gqlAnswer(body, integrityToken, seen = { status: 0 }, anonymous = false) {\n      const page = this.scope.gqlHeaders ?? {};\n      const headers = { ...page, "Host": "gql.twitch.tv", "Client-ID": "kimne78kx3ncx6brgo4mv6wki5h1ko", "Client-Integrity": integrityToken || page["Client-Integrity"] || "" };\n      if (anonymous) {\n        for (const name of Object.keys(headers)) if (name.toLowerCase() === "authorization") delete headers[name];\n      }\n      seen.status = 0;\n      const response = this.scope.pageGql ? await this.scope.pageGql.request(JSON.stringify(body), headers) : await this.scope.request(GQL_URL, { method: "POST", headers, body: JSON.stringify(body) });\n      seen.status = typeof response?.status === "number" ? response.status : 0;\n      return response.json();\n    }\n    // F-62 (T-869): the id of the channel\'s newest archive while Twitch records it (status RECORDING); null otherwise\n    // (the channel keeps no VODs, or its newest archive is a past broadcast\'s)\n    async liveArchive(channelName, integrityToken) {\n      const query = `query { user(login: ${JSON.stringify(channelName)}) { videos(first: 1, type: ARCHIVE, sort: TIME) { edges { node { id status } } } } }`;\n      const answer = await this.gqlAnswer({ query }, integrityToken);\n      const node = answer?.data?.user?.videos?.edges?.[0]?.node;\n      return node?.status === "RECORDING" && node?.id ? String(node.id) : null;\n    }\n    // F-62: the archive\'s access token: PlaybackAccessToken with isVod (the persisted query first, then the full one)\n    async vodAccessToken(vodID, integrityToken) {\n      const variables = { isLive: false, login: "", isVod: true, vodID, playerType: "site", platform: "web" };\n      const persisted = await this.gql({ operationName: "PlaybackAccessToken", variables, extensions: { persistedQuery: { version: 1, sha256Hash: PLAYBACK_ACCESS_TOKEN_HASH } } }, integrityToken);\n      if (persisted) return persisted;\n      const full = await this.gql({ operationName: "PlaybackAccessToken_Template", query: PLAYBACK_ACCESS_TOKEN_QUERY, variables }, integrityToken);\n      if (full) return full;\n      throw new Error("PlaybackAccessToken: no token for the archive");\n    }\n    // F-62: the archive\'s master; `original`: the page\'s usher request (its codecs)\n    async getVodM3U8(vodID, access, original) {\n      const response = await this.scope.request(vodUsherUrl(vodID, access, original));\n      if (!response.ok) throw new Error(`archive master: status ${response.status}`);\n      return response.text();\n    }\n    // `original`: the page\'s usher request for the channel (F-08). F-31: a failed one (its HTTP status, 0 for a network\n    // error) is told to the page\'s diagnostic log, with the backup type it was for\n    async getM3U8(channelName, playbackAccessToken, original, playerType) {\n      let response;\n      try {\n        response = await this.scope.request(usherUrl(channelName, playbackAccessToken, original));\n      } catch (e) {\n        this.failed(channelName, "usher", 0, playerType);\n        throw e;\n      }\n      if (!response.ok) this.failed(channelName, "usher", response.status, playerType);\n      return response.text();\n    }\n    failed(channel, what, status, playerType) {\n      try {\n        this.scope.emit?.({ type: "requestFailed", channel, what, status, ...playerType ? { playerType } : {} });\n      } catch {\n      }\n    }\n  };\n\n  // serviceWorker/src/modules/stream/interface/stream.types.ts\n  var StreamUrl = class {\n    constructor(partial = {}) {\n      this.quality = "";\n      this.resolution = "";\n      this.codecs = "";\n      this.bandwidth = 0;\n      this.url = "";\n      Object.assign(this, partial);\n    }\n  };\n  function codecFamily(codecs) {\n    for (const codec of codecs.split(",").map((c) => c.trim().toLowerCase())) {\n      if (codec.startsWith("avc1") || codec.startsWith("avc3")) return "avc";\n      if (codec.startsWith("hvc1") || codec.startsWith("hev1")) return "hevc";\n      if (codec.startsWith("av01")) return "av1";\n    }\n    return "";\n  }\n  var qualityName = (quality) => quality.replace(/\\s*\\(source\\)\\s*$/i, "").trim();\n  var highest = (list) => list.reduce((best, x) => !best || x.bandwidth > best.bandwidth ? x : best, void 0);\n  var Server = class {\n    constructor(partial) {\n      // F-60: when its master came (a kept session: when the page it came from had it)\n      this.createdAt = Date.now();\n      // F-60: a kept session not read yet; a new master for its type does not replace it (the extension\'s storage can answer\n      // after the usher request, when F-22\'s tokens are already asked)\n      this.keptUnread = false;\n      // highest bandwidth; masters are not sorted by quality (the first variant of a captured backup master is 360p30)\n      this.bestQuality = () => this.urlList.reduce((best, x) => !best || x.bandwidth > best.bandwidth ? x : best, void 0);\n      this.findByQuality = (quality) => this.urlList.find((x) => x.quality == quality);\n      // T-407 (F-11): same quality and codec family; else the same resolution, same family first; else the best variant of\n      // the same family; else bestQuality(). Without codecs (a quality name only), the variant with that name. Switching\n      // codec family in the middle of a stream is what F-11 avoids (issue #105).\n      this.pick = (target) => {\n        const family = codecFamily(target.codecs ?? "");\n        const quality = qualityName(target.quality ?? "");\n        const sameFamily = (x) => family !== "" && codecFamily(x.codecs) === family;\n        if (family) {\n          const same = highest(this.urlList.filter((x) => sameFamily(x) && quality !== "" && qualityName(x.quality) === quality));\n          if (same) return same;\n        } else if (quality) {\n          const named = this.urlList.find((x) => qualityName(x.quality) === quality);\n          if (named) return named;\n        }\n        if (target.resolution) {\n          const sameResolution = this.urlList.filter((x) => x.resolution === target.resolution);\n          const found = highest(sameResolution.filter(sameFamily)) ?? highest(sameResolution);\n          if (found) return found;\n        }\n        return highest(this.urlList.filter(sameFamily)) ?? this.bestQuality();\n      };\n      Object.assign(this, partial);\n    }\n  };\n\n  // node_modules/@videojs/vhs-utils/es/stream.js\n  var Stream = /* @__PURE__ */ (function() {\n    function Stream3() {\n      this.listeners = {};\n    }\n    var _proto = Stream3.prototype;\n    _proto.on = function on(type, listener) {\n      if (!this.listeners[type]) {\n        this.listeners[type] = [];\n      }\n      this.listeners[type].push(listener);\n    };\n    _proto.off = function off(type, listener) {\n      if (!this.listeners[type]) {\n        return false;\n      }\n      var index = this.listeners[type].indexOf(listener);\n      this.listeners[type] = this.listeners[type].slice(0);\n      this.listeners[type].splice(index, 1);\n      return index > -1;\n    };\n    _proto.trigger = function trigger(type) {\n      var callbacks = this.listeners[type];\n      if (!callbacks) {\n        return;\n      }\n      if (arguments.length === 2) {\n        var length = callbacks.length;\n        for (var i = 0; i < length; ++i) {\n          callbacks[i].call(this, arguments[1]);\n        }\n      } else {\n        var args = Array.prototype.slice.call(arguments, 1);\n        var _length = callbacks.length;\n        for (var _i = 0; _i < _length; ++_i) {\n          callbacks[_i].apply(this, args);\n        }\n      }\n    };\n    _proto.dispose = function dispose() {\n      this.listeners = {};\n    };\n    _proto.pipe = function pipe(destination) {\n      this.on("data", function(data) {\n        destination.push(data);\n      });\n    };\n    return Stream3;\n  })();\n\n  // node_modules/@babel/runtime/helpers/esm/extends.js\n  function _extends() {\n    return _extends = Object.assign ? Object.assign.bind() : function(n) {\n      for (var e = 1; e < arguments.length; e++) {\n        var t = arguments[e];\n        for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);\n      }\n      return n;\n    }, _extends.apply(null, arguments);\n  }\n\n  // node_modules/@videojs/vhs-utils/es/decode-b64-to-uint8-array.js\n  var import_window = __toESM(require_window());\n  var atob2 = function atob3(s) {\n    return import_window.default.atob ? import_window.default.atob(s) : Buffer.from(s, "base64").toString("binary");\n  };\n  function decodeB64ToUint8Array(b64Text) {\n    var decodedString = atob2(b64Text);\n    var array = new Uint8Array(decodedString.length);\n    for (var i = 0; i < decodedString.length; i++) {\n      array[i] = decodedString.charCodeAt(i);\n    }\n    return array;\n  }\n\n  // node_modules/m3u8-parser/dist/m3u8-parser.es.js\n  /*! @name m3u8-parser @version 7.1.0 @license Apache-2.0 */\n  var LineStream = class extends Stream {\n    constructor() {\n      super();\n      this.buffer = "";\n    }\n    /**\n     * Add new data to be parsed.\n     *\n     * @param {string} data the text to process\n     */\n    push(data) {\n      let nextNewline;\n      this.buffer += data;\n      nextNewline = this.buffer.indexOf("\\n");\n      for (; nextNewline > -1; nextNewline = this.buffer.indexOf("\\n")) {\n        this.trigger("data", this.buffer.substring(0, nextNewline));\n        this.buffer = this.buffer.substring(nextNewline + 1);\n      }\n    }\n  };\n  var TAB = String.fromCharCode(9);\n  var parseByterange = function(byterangeString) {\n    const match = /([0-9.]*)?@?([0-9.]*)?/.exec(byterangeString || "");\n    const result = {};\n    if (match[1]) {\n      result.length = parseInt(match[1], 10);\n    }\n    if (match[2]) {\n      result.offset = parseInt(match[2], 10);\n    }\n    return result;\n  };\n  var attributeSeparator = function() {\n    const key = "[^=]*";\n    const value = \'"[^"]*"|[^,]*\';\n    const keyvalue = "(?:" + key + ")=(?:" + value + ")";\n    return new RegExp("(?:^|,)(" + keyvalue + ")");\n  };\n  var parseAttributes = function(attributes) {\n    const result = {};\n    if (!attributes) {\n      return result;\n    }\n    const attrs = attributes.split(attributeSeparator());\n    let i = attrs.length;\n    let attr3;\n    while (i--) {\n      if (attrs[i] === "") {\n        continue;\n      }\n      attr3 = /([^=]*)=(.*)/.exec(attrs[i]).slice(1);\n      attr3[0] = attr3[0].replace(/^\\s+|\\s+$/g, "");\n      attr3[1] = attr3[1].replace(/^\\s+|\\s+$/g, "");\n      attr3[1] = attr3[1].replace(/^[\'"](.*)[\'"]$/g, "$1");\n      result[attr3[0]] = attr3[1];\n    }\n    return result;\n  };\n  var ParseStream = class extends Stream {\n    constructor() {\n      super();\n      this.customParsers = [];\n      this.tagMappers = [];\n    }\n    /**\n     * Parses an additional line of input.\n     *\n     * @param {string} line a single line of an M3U8 file to parse\n     */\n    push(line) {\n      let match;\n      let event;\n      line = line.trim();\n      if (line.length === 0) {\n        return;\n      }\n      if (line[0] !== "#") {\n        this.trigger("data", {\n          type: "uri",\n          uri: line\n        });\n        return;\n      }\n      const newLines = this.tagMappers.reduce((acc, mapper) => {\n        const mappedLine = mapper(line);\n        if (mappedLine === line) {\n          return acc;\n        }\n        return acc.concat([mappedLine]);\n      }, [line]);\n      newLines.forEach((newLine) => {\n        for (let i = 0; i < this.customParsers.length; i++) {\n          if (this.customParsers[i].call(this, newLine)) {\n            return;\n          }\n        }\n        if (newLine.indexOf("#EXT") !== 0) {\n          this.trigger("data", {\n            type: "comment",\n            text: newLine.slice(1)\n          });\n          return;\n        }\n        newLine = newLine.replace("\\r", "");\n        match = /^#EXTM3U/.exec(newLine);\n        if (match) {\n          this.trigger("data", {\n            type: "tag",\n            tagType: "m3u"\n          });\n          return;\n        }\n        match = /^#EXTINF:([0-9\\.]*)?,?(.*)?$/.exec(newLine);\n        if (match) {\n          event = {\n            type: "tag",\n            tagType: "inf"\n          };\n          if (match[1]) {\n            event.duration = parseFloat(match[1]);\n          }\n          if (match[2]) {\n            event.title = match[2];\n          }\n          this.trigger("data", event);\n          return;\n        }\n        match = /^#EXT-X-TARGETDURATION:([0-9.]*)?/.exec(newLine);\n        if (match) {\n          event = {\n            type: "tag",\n            tagType: "targetduration"\n          };\n          if (match[1]) {\n            event.duration = parseInt(match[1], 10);\n          }\n          this.trigger("data", event);\n          return;\n        }\n        match = /^#EXT-X-VERSION:([0-9.]*)?/.exec(newLine);\n        if (match) {\n          event = {\n            type: "tag",\n            tagType: "version"\n          };\n          if (match[1]) {\n            event.version = parseInt(match[1], 10);\n          }\n          this.trigger("data", event);\n          return;\n        }\n        match = /^#EXT-X-MEDIA-SEQUENCE:(\\-?[0-9.]*)?/.exec(newLine);\n        if (match) {\n          event = {\n            type: "tag",\n            tagType: "media-sequence"\n          };\n          if (match[1]) {\n            event.number = parseInt(match[1], 10);\n          }\n          this.trigger("data", event);\n          return;\n        }\n        match = /^#EXT-X-DISCONTINUITY-SEQUENCE:(\\-?[0-9.]*)?/.exec(newLine);\n        if (match) {\n          event = {\n            type: "tag",\n            tagType: "discontinuity-sequence"\n          };\n          if (match[1]) {\n            event.number = parseInt(match[1], 10);\n          }\n          this.trigger("data", event);\n          return;\n        }\n        match = /^#EXT-X-PLAYLIST-TYPE:(.*)?$/.exec(newLine);\n        if (match) {\n          event = {\n            type: "tag",\n            tagType: "playlist-type"\n          };\n          if (match[1]) {\n            event.playlistType = match[1];\n          }\n          this.trigger("data", event);\n          return;\n        }\n        match = /^#EXT-X-BYTERANGE:(.*)?$/.exec(newLine);\n        if (match) {\n          event = _extends(parseByterange(match[1]), {\n            type: "tag",\n            tagType: "byterange"\n          });\n          this.trigger("data", event);\n          return;\n        }\n        match = /^#EXT-X-ALLOW-CACHE:(YES|NO)?/.exec(newLine);\n        if (match) {\n          event = {\n            type: "tag",\n            tagType: "allow-cache"\n          };\n          if (match[1]) {\n            event.allowed = !/NO/.test(match[1]);\n          }\n          this.trigger("data", event);\n          return;\n        }\n        match = /^#EXT-X-MAP:(.*)$/.exec(newLine);\n        if (match) {\n          event = {\n            type: "tag",\n            tagType: "map"\n          };\n          if (match[1]) {\n            const attributes = parseAttributes(match[1]);\n            if (attributes.URI) {\n              event.uri = attributes.URI;\n            }\n            if (attributes.BYTERANGE) {\n              event.byterange = parseByterange(attributes.BYTERANGE);\n            }\n          }\n          this.trigger("data", event);\n          return;\n        }\n        match = /^#EXT-X-STREAM-INF:(.*)$/.exec(newLine);\n        if (match) {\n          event = {\n            type: "tag",\n            tagType: "stream-inf"\n          };\n          if (match[1]) {\n            event.attributes = parseAttributes(match[1]);\n            if (event.attributes.RESOLUTION) {\n              const split = event.attributes.RESOLUTION.split("x");\n              const resolution = {};\n              if (split[0]) {\n                resolution.width = parseInt(split[0], 10);\n              }\n              if (split[1]) {\n                resolution.height = parseInt(split[1], 10);\n              }\n              event.attributes.RESOLUTION = resolution;\n            }\n            if (event.attributes.BANDWIDTH) {\n              event.attributes.BANDWIDTH = parseInt(event.attributes.BANDWIDTH, 10);\n            }\n            if (event.attributes["FRAME-RATE"]) {\n              event.attributes["FRAME-RATE"] = parseFloat(event.attributes["FRAME-RATE"]);\n            }\n            if (event.attributes["PROGRAM-ID"]) {\n              event.attributes["PROGRAM-ID"] = parseInt(event.attributes["PROGRAM-ID"], 10);\n            }\n          }\n          this.trigger("data", event);\n          return;\n        }\n        match = /^#EXT-X-MEDIA:(.*)$/.exec(newLine);\n        if (match) {\n          event = {\n            type: "tag",\n            tagType: "media"\n          };\n          if (match[1]) {\n            event.attributes = parseAttributes(match[1]);\n          }\n          this.trigger("data", event);\n          return;\n        }\n        match = /^#EXT-X-ENDLIST/.exec(newLine);\n        if (match) {\n          this.trigger("data", {\n            type: "tag",\n            tagType: "endlist"\n          });\n          return;\n        }\n        match = /^#EXT-X-DISCONTINUITY/.exec(newLine);\n        if (match) {\n          this.trigger("data", {\n            type: "tag",\n            tagType: "discontinuity"\n          });\n          return;\n        }\n        match = /^#EXT-X-PROGRAM-DATE-TIME:(.*)$/.exec(newLine);\n        if (match) {\n          event = {\n            type: "tag",\n            tagType: "program-date-time"\n          };\n          if (match[1]) {\n            event.dateTimeString = match[1];\n            event.dateTimeObject = new Date(match[1]);\n          }\n          this.trigger("data", event);\n          return;\n        }\n        match = /^#EXT-X-KEY:(.*)$/.exec(newLine);\n        if (match) {\n          event = {\n            type: "tag",\n            tagType: "key"\n          };\n          if (match[1]) {\n            event.attributes = parseAttributes(match[1]);\n            if (event.attributes.IV) {\n              if (event.attributes.IV.substring(0, 2).toLowerCase() === "0x") {\n                event.attributes.IV = event.attributes.IV.substring(2);\n              }\n              event.attributes.IV = event.attributes.IV.match(/.{8}/g);\n              event.attributes.IV[0] = parseInt(event.attributes.IV[0], 16);\n              event.attributes.IV[1] = parseInt(event.attributes.IV[1], 16);\n              event.attributes.IV[2] = parseInt(event.attributes.IV[2], 16);\n              event.attributes.IV[3] = parseInt(event.attributes.IV[3], 16);\n              event.attributes.IV = new Uint32Array(event.attributes.IV);\n            }\n          }\n          this.trigger("data", event);\n          return;\n        }\n        match = /^#EXT-X-START:(.*)$/.exec(newLine);\n        if (match) {\n          event = {\n            type: "tag",\n            tagType: "start"\n          };\n          if (match[1]) {\n            event.attributes = parseAttributes(match[1]);\n            event.attributes["TIME-OFFSET"] = parseFloat(event.attributes["TIME-OFFSET"]);\n            event.attributes.PRECISE = /YES/.test(event.attributes.PRECISE);\n          }\n          this.trigger("data", event);\n          return;\n        }\n        match = /^#EXT-X-CUE-OUT-CONT:(.*)?$/.exec(newLine);\n        if (match) {\n          event = {\n            type: "tag",\n            tagType: "cue-out-cont"\n          };\n          if (match[1]) {\n            event.data = match[1];\n          } else {\n            event.data = "";\n          }\n          this.trigger("data", event);\n          return;\n        }\n        match = /^#EXT-X-CUE-OUT:(.*)?$/.exec(newLine);\n        if (match) {\n          event = {\n            type: "tag",\n            tagType: "cue-out"\n          };\n          if (match[1]) {\n            event.data = match[1];\n          } else {\n            event.data = "";\n          }\n          this.trigger("data", event);\n          return;\n        }\n        match = /^#EXT-X-CUE-IN:(.*)?$/.exec(newLine);\n        if (match) {\n          event = {\n            type: "tag",\n            tagType: "cue-in"\n          };\n          if (match[1]) {\n            event.data = match[1];\n          } else {\n            event.data = "";\n          }\n          this.trigger("data", event);\n          return;\n        }\n        match = /^#EXT-X-SKIP:(.*)$/.exec(newLine);\n        if (match && match[1]) {\n          event = {\n            type: "tag",\n            tagType: "skip"\n          };\n          event.attributes = parseAttributes(match[1]);\n          if (event.attributes.hasOwnProperty("SKIPPED-SEGMENTS")) {\n            event.attributes["SKIPPED-SEGMENTS"] = parseInt(event.attributes["SKIPPED-SEGMENTS"], 10);\n          }\n          if (event.attributes.hasOwnProperty("RECENTLY-REMOVED-DATERANGES")) {\n            event.attributes["RECENTLY-REMOVED-DATERANGES"] = event.attributes["RECENTLY-REMOVED-DATERANGES"].split(TAB);\n          }\n          this.trigger("data", event);\n          return;\n        }\n        match = /^#EXT-X-PART:(.*)$/.exec(newLine);\n        if (match && match[1]) {\n          event = {\n            type: "tag",\n            tagType: "part"\n          };\n          event.attributes = parseAttributes(match[1]);\n          ["DURATION"].forEach(function(key) {\n            if (event.attributes.hasOwnProperty(key)) {\n              event.attributes[key] = parseFloat(event.attributes[key]);\n            }\n          });\n          ["INDEPENDENT", "GAP"].forEach(function(key) {\n            if (event.attributes.hasOwnProperty(key)) {\n              event.attributes[key] = /YES/.test(event.attributes[key]);\n            }\n          });\n          if (event.attributes.hasOwnProperty("BYTERANGE")) {\n            event.attributes.byterange = parseByterange(event.attributes.BYTERANGE);\n          }\n          this.trigger("data", event);\n          return;\n        }\n        match = /^#EXT-X-SERVER-CONTROL:(.*)$/.exec(newLine);\n        if (match && match[1]) {\n          event = {\n            type: "tag",\n            tagType: "server-control"\n          };\n          event.attributes = parseAttributes(match[1]);\n          ["CAN-SKIP-UNTIL", "PART-HOLD-BACK", "HOLD-BACK"].forEach(function(key) {\n            if (event.attributes.hasOwnProperty(key)) {\n              event.attributes[key] = parseFloat(event.attributes[key]);\n            }\n          });\n          ["CAN-SKIP-DATERANGES", "CAN-BLOCK-RELOAD"].forEach(function(key) {\n            if (event.attributes.hasOwnProperty(key)) {\n              event.attributes[key] = /YES/.test(event.attributes[key]);\n            }\n          });\n          this.trigger("data", event);\n          return;\n        }\n        match = /^#EXT-X-PART-INF:(.*)$/.exec(newLine);\n        if (match && match[1]) {\n          event = {\n            type: "tag",\n            tagType: "part-inf"\n          };\n          event.attributes = parseAttributes(match[1]);\n          ["PART-TARGET"].forEach(function(key) {\n            if (event.attributes.hasOwnProperty(key)) {\n              event.attributes[key] = parseFloat(event.attributes[key]);\n            }\n          });\n          this.trigger("data", event);\n          return;\n        }\n        match = /^#EXT-X-PRELOAD-HINT:(.*)$/.exec(newLine);\n        if (match && match[1]) {\n          event = {\n            type: "tag",\n            tagType: "preload-hint"\n          };\n          event.attributes = parseAttributes(match[1]);\n          ["BYTERANGE-START", "BYTERANGE-LENGTH"].forEach(function(key) {\n            if (event.attributes.hasOwnProperty(key)) {\n              event.attributes[key] = parseInt(event.attributes[key], 10);\n              const subkey = key === "BYTERANGE-LENGTH" ? "length" : "offset";\n              event.attributes.byterange = event.attributes.byterange || {};\n              event.attributes.byterange[subkey] = event.attributes[key];\n              delete event.attributes[key];\n            }\n          });\n          this.trigger("data", event);\n          return;\n        }\n        match = /^#EXT-X-RENDITION-REPORT:(.*)$/.exec(newLine);\n        if (match && match[1]) {\n          event = {\n            type: "tag",\n            tagType: "rendition-report"\n          };\n          event.attributes = parseAttributes(match[1]);\n          ["LAST-MSN", "LAST-PART"].forEach(function(key) {\n            if (event.attributes.hasOwnProperty(key)) {\n              event.attributes[key] = parseInt(event.attributes[key], 10);\n            }\n          });\n          this.trigger("data", event);\n          return;\n        }\n        match = /^#EXT-X-DATERANGE:(.*)$/.exec(newLine);\n        if (match && match[1]) {\n          event = {\n            type: "tag",\n            tagType: "daterange"\n          };\n          event.attributes = parseAttributes(match[1]);\n          ["ID", "CLASS"].forEach(function(key) {\n            if (event.attributes.hasOwnProperty(key)) {\n              event.attributes[key] = String(event.attributes[key]);\n            }\n          });\n          ["START-DATE", "END-DATE"].forEach(function(key) {\n            if (event.attributes.hasOwnProperty(key)) {\n              event.attributes[key] = new Date(event.attributes[key]);\n            }\n          });\n          ["DURATION", "PLANNED-DURATION"].forEach(function(key) {\n            if (event.attributes.hasOwnProperty(key)) {\n              event.attributes[key] = parseFloat(event.attributes[key]);\n            }\n          });\n          ["END-ON-NEXT"].forEach(function(key) {\n            if (event.attributes.hasOwnProperty(key)) {\n              event.attributes[key] = /YES/i.test(event.attributes[key]);\n            }\n          });\n          ["SCTE35-CMD", " SCTE35-OUT", "SCTE35-IN"].forEach(function(key) {\n            if (event.attributes.hasOwnProperty(key)) {\n              event.attributes[key] = event.attributes[key].toString(16);\n            }\n          });\n          const clientAttributePattern = /^X-([A-Z]+-)+[A-Z]+$/;\n          for (const key in event.attributes) {\n            if (!clientAttributePattern.test(key)) {\n              continue;\n            }\n            const isHexaDecimal = /[0-9A-Fa-f]{6}/g.test(event.attributes[key]);\n            const isDecimalFloating = /^\\d+(\\.\\d+)?$/.test(event.attributes[key]);\n            event.attributes[key] = isHexaDecimal ? event.attributes[key].toString(16) : isDecimalFloating ? parseFloat(event.attributes[key]) : String(event.attributes[key]);\n          }\n          this.trigger("data", event);\n          return;\n        }\n        match = /^#EXT-X-INDEPENDENT-SEGMENTS/.exec(newLine);\n        if (match) {\n          this.trigger("data", {\n            type: "tag",\n            tagType: "independent-segments"\n          });\n          return;\n        }\n        match = /^#EXT-X-CONTENT-STEERING:(.*)$/.exec(newLine);\n        if (match) {\n          event = {\n            type: "tag",\n            tagType: "content-steering"\n          };\n          event.attributes = parseAttributes(match[1]);\n          this.trigger("data", event);\n          return;\n        }\n        this.trigger("data", {\n          type: "tag",\n          data: newLine.slice(4)\n        });\n      });\n    }\n    /**\n     * Add a parser for custom headers\n     *\n     * @param {Object}   options              a map of options for the added parser\n     * @param {RegExp}   options.expression   a regular expression to match the custom header\n     * @param {string}   options.customType   the custom type to register to the output\n     * @param {Function} [options.dataParser] function to parse the line into an object\n     * @param {boolean}  [options.segment]    should tag data be attached to the segment object\n     */\n    addParser({\n      expression,\n      customType,\n      dataParser,\n      segment\n    }) {\n      if (typeof dataParser !== "function") {\n        dataParser = (line) => line;\n      }\n      this.customParsers.push((line) => {\n        const match = expression.exec(line);\n        if (match) {\n          this.trigger("data", {\n            type: "custom",\n            data: dataParser(line),\n            customType,\n            segment\n          });\n          return true;\n        }\n      });\n    }\n    /**\n     * Add a custom header mapper\n     *\n     * @param {Object}   options\n     * @param {RegExp}   options.expression   a regular expression to match the custom header\n     * @param {Function} options.map          function to translate tag into a different tag\n     */\n    addTagMapper({\n      expression,\n      map\n    }) {\n      const mapFn = (line) => {\n        if (expression.test(line)) {\n          return map(line);\n        }\n        return line;\n      };\n      this.tagMappers.push(mapFn);\n    }\n  };\n  var camelCase = (str) => str.toLowerCase().replace(/-(\\w)/g, (a) => a[1].toUpperCase());\n  var camelCaseKeys = function(attributes) {\n    const result = {};\n    Object.keys(attributes).forEach(function(key) {\n      result[camelCase(key)] = attributes[key];\n    });\n    return result;\n  };\n  var setHoldBack = function(manifest) {\n    const {\n      serverControl,\n      targetDuration,\n      partTargetDuration\n    } = manifest;\n    if (!serverControl) {\n      return;\n    }\n    const tag = "#EXT-X-SERVER-CONTROL";\n    const hb = "holdBack";\n    const phb = "partHoldBack";\n    const minTargetDuration = targetDuration && targetDuration * 3;\n    const minPartDuration = partTargetDuration && partTargetDuration * 2;\n    if (targetDuration && !serverControl.hasOwnProperty(hb)) {\n      serverControl[hb] = minTargetDuration;\n      this.trigger("info", {\n        message: `${tag} defaulting HOLD-BACK to targetDuration * 3 (${minTargetDuration}).`\n      });\n    }\n    if (minTargetDuration && serverControl[hb] < minTargetDuration) {\n      this.trigger("warn", {\n        message: `${tag} clamping HOLD-BACK (${serverControl[hb]}) to targetDuration * 3 (${minTargetDuration})`\n      });\n      serverControl[hb] = minTargetDuration;\n    }\n    if (partTargetDuration && !serverControl.hasOwnProperty(phb)) {\n      serverControl[phb] = partTargetDuration * 3;\n      this.trigger("info", {\n        message: `${tag} defaulting PART-HOLD-BACK to partTargetDuration * 3 (${serverControl[phb]}).`\n      });\n    }\n    if (partTargetDuration && serverControl[phb] < minPartDuration) {\n      this.trigger("warn", {\n        message: `${tag} clamping PART-HOLD-BACK (${serverControl[phb]}) to partTargetDuration * 2 (${minPartDuration}).`\n      });\n      serverControl[phb] = minPartDuration;\n    }\n  };\n  var Parser = class extends Stream {\n    constructor() {\n      super();\n      this.lineStream = new LineStream();\n      this.parseStream = new ParseStream();\n      this.lineStream.pipe(this.parseStream);\n      this.lastProgramDateTime = null;\n      const self2 = this;\n      const uris = [];\n      let currentUri = {};\n      let currentMap;\n      let key;\n      let hasParts = false;\n      const noop = function() {\n      };\n      const defaultMediaGroups = {\n        "AUDIO": {},\n        "VIDEO": {},\n        "CLOSED-CAPTIONS": {},\n        "SUBTITLES": {}\n      };\n      const widevineUuid = "urn:uuid:edef8ba9-79d6-4ace-a3c8-27dcd51d21ed";\n      let currentTimeline = 0;\n      this.manifest = {\n        allowCache: true,\n        discontinuityStarts: [],\n        dateRanges: [],\n        segments: []\n      };\n      let lastByterangeEnd = 0;\n      let lastPartByterangeEnd = 0;\n      const dateRangeTags = {};\n      this.on("end", () => {\n        if (currentUri.uri || !currentUri.parts && !currentUri.preloadHints) {\n          return;\n        }\n        if (!currentUri.map && currentMap) {\n          currentUri.map = currentMap;\n        }\n        if (!currentUri.key && key) {\n          currentUri.key = key;\n        }\n        if (!currentUri.timeline && typeof currentTimeline === "number") {\n          currentUri.timeline = currentTimeline;\n        }\n        this.manifest.preloadSegment = currentUri;\n      });\n      this.parseStream.on("data", function(entry) {\n        let mediaGroup;\n        let rendition;\n        ({\n          tag() {\n            ({\n              version() {\n                if (entry.version) {\n                  this.manifest.version = entry.version;\n                }\n              },\n              "allow-cache"() {\n                this.manifest.allowCache = entry.allowed;\n                if (!("allowed" in entry)) {\n                  this.trigger("info", {\n                    message: "defaulting allowCache to YES"\n                  });\n                  this.manifest.allowCache = true;\n                }\n              },\n              byterange() {\n                const byterange = {};\n                if ("length" in entry) {\n                  currentUri.byterange = byterange;\n                  byterange.length = entry.length;\n                  if (!("offset" in entry)) {\n                    entry.offset = lastByterangeEnd;\n                  }\n                }\n                if ("offset" in entry) {\n                  currentUri.byterange = byterange;\n                  byterange.offset = entry.offset;\n                }\n                lastByterangeEnd = byterange.offset + byterange.length;\n              },\n              endlist() {\n                this.manifest.endList = true;\n              },\n              inf() {\n                if (!("mediaSequence" in this.manifest)) {\n                  this.manifest.mediaSequence = 0;\n                  this.trigger("info", {\n                    message: "defaulting media sequence to zero"\n                  });\n                }\n                if (!("discontinuitySequence" in this.manifest)) {\n                  this.manifest.discontinuitySequence = 0;\n                  this.trigger("info", {\n                    message: "defaulting discontinuity sequence to zero"\n                  });\n                }\n                if (entry.title) {\n                  currentUri.title = entry.title;\n                }\n                if (entry.duration > 0) {\n                  currentUri.duration = entry.duration;\n                }\n                if (entry.duration === 0) {\n                  currentUri.duration = 0.01;\n                  this.trigger("info", {\n                    message: "updating zero segment duration to a small value"\n                  });\n                }\n                this.manifest.segments = uris;\n              },\n              key() {\n                if (!entry.attributes) {\n                  this.trigger("warn", {\n                    message: "ignoring key declaration without attribute list"\n                  });\n                  return;\n                }\n                if (entry.attributes.METHOD === "NONE") {\n                  key = null;\n                  return;\n                }\n                if (!entry.attributes.URI) {\n                  this.trigger("warn", {\n                    message: "ignoring key declaration without URI"\n                  });\n                  return;\n                }\n                if (entry.attributes.KEYFORMAT === "com.apple.streamingkeydelivery") {\n                  this.manifest.contentProtection = this.manifest.contentProtection || {};\n                  this.manifest.contentProtection["com.apple.fps.1_0"] = {\n                    attributes: entry.attributes\n                  };\n                  return;\n                }\n                if (entry.attributes.KEYFORMAT === "com.microsoft.playready") {\n                  this.manifest.contentProtection = this.manifest.contentProtection || {};\n                  this.manifest.contentProtection["com.microsoft.playready"] = {\n                    uri: entry.attributes.URI\n                  };\n                  return;\n                }\n                if (entry.attributes.KEYFORMAT === widevineUuid) {\n                  const VALID_METHODS = ["SAMPLE-AES", "SAMPLE-AES-CTR", "SAMPLE-AES-CENC"];\n                  if (VALID_METHODS.indexOf(entry.attributes.METHOD) === -1) {\n                    this.trigger("warn", {\n                      message: "invalid key method provided for Widevine"\n                    });\n                    return;\n                  }\n                  if (entry.attributes.METHOD === "SAMPLE-AES-CENC") {\n                    this.trigger("warn", {\n                      message: "SAMPLE-AES-CENC is deprecated, please use SAMPLE-AES-CTR instead"\n                    });\n                  }\n                  if (entry.attributes.URI.substring(0, 23) !== "data:text/plain;base64,") {\n                    this.trigger("warn", {\n                      message: "invalid key URI provided for Widevine"\n                    });\n                    return;\n                  }\n                  if (!(entry.attributes.KEYID && entry.attributes.KEYID.substring(0, 2) === "0x")) {\n                    this.trigger("warn", {\n                      message: "invalid key ID provided for Widevine"\n                    });\n                    return;\n                  }\n                  this.manifest.contentProtection = this.manifest.contentProtection || {};\n                  this.manifest.contentProtection["com.widevine.alpha"] = {\n                    attributes: {\n                      schemeIdUri: entry.attributes.KEYFORMAT,\n                      // remove \'0x\' from the key id string\n                      keyId: entry.attributes.KEYID.substring(2)\n                    },\n                    // decode the base64-encoded PSSH box\n                    pssh: decodeB64ToUint8Array(entry.attributes.URI.split(",")[1])\n                  };\n                  return;\n                }\n                if (!entry.attributes.METHOD) {\n                  this.trigger("warn", {\n                    message: "defaulting key method to AES-128"\n                  });\n                }\n                key = {\n                  method: entry.attributes.METHOD || "AES-128",\n                  uri: entry.attributes.URI\n                };\n                if (typeof entry.attributes.IV !== "undefined") {\n                  key.iv = entry.attributes.IV;\n                }\n              },\n              "media-sequence"() {\n                if (!isFinite(entry.number)) {\n                  this.trigger("warn", {\n                    message: "ignoring invalid media sequence: " + entry.number\n                  });\n                  return;\n                }\n                this.manifest.mediaSequence = entry.number;\n              },\n              "discontinuity-sequence"() {\n                if (!isFinite(entry.number)) {\n                  this.trigger("warn", {\n                    message: "ignoring invalid discontinuity sequence: " + entry.number\n                  });\n                  return;\n                }\n                this.manifest.discontinuitySequence = entry.number;\n                currentTimeline = entry.number;\n              },\n              "playlist-type"() {\n                if (!/VOD|EVENT/.test(entry.playlistType)) {\n                  this.trigger("warn", {\n                    message: "ignoring unknown playlist type: " + entry.playlist\n                  });\n                  return;\n                }\n                this.manifest.playlistType = entry.playlistType;\n              },\n              map() {\n                currentMap = {};\n                if (entry.uri) {\n                  currentMap.uri = entry.uri;\n                }\n                if (entry.byterange) {\n                  currentMap.byterange = entry.byterange;\n                }\n                if (key) {\n                  currentMap.key = key;\n                }\n              },\n              "stream-inf"() {\n                this.manifest.playlists = uris;\n                this.manifest.mediaGroups = this.manifest.mediaGroups || defaultMediaGroups;\n                if (!entry.attributes) {\n                  this.trigger("warn", {\n                    message: "ignoring empty stream-inf attributes"\n                  });\n                  return;\n                }\n                if (!currentUri.attributes) {\n                  currentUri.attributes = {};\n                }\n                _extends(currentUri.attributes, entry.attributes);\n              },\n              media() {\n                this.manifest.mediaGroups = this.manifest.mediaGroups || defaultMediaGroups;\n                if (!(entry.attributes && entry.attributes.TYPE && entry.attributes["GROUP-ID"] && entry.attributes.NAME)) {\n                  this.trigger("warn", {\n                    message: "ignoring incomplete or missing media group"\n                  });\n                  return;\n                }\n                const mediaGroupType = this.manifest.mediaGroups[entry.attributes.TYPE];\n                mediaGroupType[entry.attributes["GROUP-ID"]] = mediaGroupType[entry.attributes["GROUP-ID"]] || {};\n                mediaGroup = mediaGroupType[entry.attributes["GROUP-ID"]];\n                rendition = {\n                  default: /yes/i.test(entry.attributes.DEFAULT)\n                };\n                if (rendition.default) {\n                  rendition.autoselect = true;\n                } else {\n                  rendition.autoselect = /yes/i.test(entry.attributes.AUTOSELECT);\n                }\n                if (entry.attributes.LANGUAGE) {\n                  rendition.language = entry.attributes.LANGUAGE;\n                }\n                if (entry.attributes.URI) {\n                  rendition.uri = entry.attributes.URI;\n                }\n                if (entry.attributes["INSTREAM-ID"]) {\n                  rendition.instreamId = entry.attributes["INSTREAM-ID"];\n                }\n                if (entry.attributes.CHARACTERISTICS) {\n                  rendition.characteristics = entry.attributes.CHARACTERISTICS;\n                }\n                if (entry.attributes.FORCED) {\n                  rendition.forced = /yes/i.test(entry.attributes.FORCED);\n                }\n                mediaGroup[entry.attributes.NAME] = rendition;\n              },\n              discontinuity() {\n                currentTimeline += 1;\n                currentUri.discontinuity = true;\n                this.manifest.discontinuityStarts.push(uris.length);\n              },\n              "program-date-time"() {\n                if (typeof this.manifest.dateTimeString === "undefined") {\n                  this.manifest.dateTimeString = entry.dateTimeString;\n                  this.manifest.dateTimeObject = entry.dateTimeObject;\n                }\n                currentUri.dateTimeString = entry.dateTimeString;\n                currentUri.dateTimeObject = entry.dateTimeObject;\n                const {\n                  lastProgramDateTime\n                } = this;\n                this.lastProgramDateTime = new Date(entry.dateTimeString).getTime();\n                if (lastProgramDateTime === null) {\n                  this.manifest.segments.reduceRight((programDateTime, segment) => {\n                    segment.programDateTime = programDateTime - segment.duration * 1e3;\n                    return segment.programDateTime;\n                  }, this.lastProgramDateTime);\n                }\n              },\n              targetduration() {\n                if (!isFinite(entry.duration) || entry.duration < 0) {\n                  this.trigger("warn", {\n                    message: "ignoring invalid target duration: " + entry.duration\n                  });\n                  return;\n                }\n                this.manifest.targetDuration = entry.duration;\n                setHoldBack.call(this, this.manifest);\n              },\n              start() {\n                if (!entry.attributes || isNaN(entry.attributes["TIME-OFFSET"])) {\n                  this.trigger("warn", {\n                    message: "ignoring start declaration without appropriate attribute list"\n                  });\n                  return;\n                }\n                this.manifest.start = {\n                  timeOffset: entry.attributes["TIME-OFFSET"],\n                  precise: entry.attributes.PRECISE\n                };\n              },\n              "cue-out"() {\n                currentUri.cueOut = entry.data;\n              },\n              "cue-out-cont"() {\n                currentUri.cueOutCont = entry.data;\n              },\n              "cue-in"() {\n                currentUri.cueIn = entry.data;\n              },\n              "skip"() {\n                this.manifest.skip = camelCaseKeys(entry.attributes);\n                this.warnOnMissingAttributes_("#EXT-X-SKIP", entry.attributes, ["SKIPPED-SEGMENTS"]);\n              },\n              "part"() {\n                hasParts = true;\n                const segmentIndex = this.manifest.segments.length;\n                const part = camelCaseKeys(entry.attributes);\n                currentUri.parts = currentUri.parts || [];\n                currentUri.parts.push(part);\n                if (part.byterange) {\n                  if (!part.byterange.hasOwnProperty("offset")) {\n                    part.byterange.offset = lastPartByterangeEnd;\n                  }\n                  lastPartByterangeEnd = part.byterange.offset + part.byterange.length;\n                }\n                const partIndex = currentUri.parts.length - 1;\n                this.warnOnMissingAttributes_(`#EXT-X-PART #${partIndex} for segment #${segmentIndex}`, entry.attributes, ["URI", "DURATION"]);\n                if (this.manifest.renditionReports) {\n                  this.manifest.renditionReports.forEach((r, i) => {\n                    if (!r.hasOwnProperty("lastPart")) {\n                      this.trigger("warn", {\n                        message: `#EXT-X-RENDITION-REPORT #${i} lacks required attribute(s): LAST-PART`\n                      });\n                    }\n                  });\n                }\n              },\n              "server-control"() {\n                const attrs = this.manifest.serverControl = camelCaseKeys(entry.attributes);\n                if (!attrs.hasOwnProperty("canBlockReload")) {\n                  attrs.canBlockReload = false;\n                  this.trigger("info", {\n                    message: "#EXT-X-SERVER-CONTROL defaulting CAN-BLOCK-RELOAD to false"\n                  });\n                }\n                setHoldBack.call(this, this.manifest);\n                if (attrs.canSkipDateranges && !attrs.hasOwnProperty("canSkipUntil")) {\n                  this.trigger("warn", {\n                    message: "#EXT-X-SERVER-CONTROL lacks required attribute CAN-SKIP-UNTIL which is required when CAN-SKIP-DATERANGES is set"\n                  });\n                }\n              },\n              "preload-hint"() {\n                const segmentIndex = this.manifest.segments.length;\n                const hint = camelCaseKeys(entry.attributes);\n                const isPart = hint.type && hint.type === "PART";\n                currentUri.preloadHints = currentUri.preloadHints || [];\n                currentUri.preloadHints.push(hint);\n                if (hint.byterange) {\n                  if (!hint.byterange.hasOwnProperty("offset")) {\n                    hint.byterange.offset = isPart ? lastPartByterangeEnd : 0;\n                    if (isPart) {\n                      lastPartByterangeEnd = hint.byterange.offset + hint.byterange.length;\n                    }\n                  }\n                }\n                const index = currentUri.preloadHints.length - 1;\n                this.warnOnMissingAttributes_(`#EXT-X-PRELOAD-HINT #${index} for segment #${segmentIndex}`, entry.attributes, ["TYPE", "URI"]);\n                if (!hint.type) {\n                  return;\n                }\n                for (let i = 0; i < currentUri.preloadHints.length - 1; i++) {\n                  const otherHint = currentUri.preloadHints[i];\n                  if (!otherHint.type) {\n                    continue;\n                  }\n                  if (otherHint.type === hint.type) {\n                    this.trigger("warn", {\n                      message: `#EXT-X-PRELOAD-HINT #${index} for segment #${segmentIndex} has the same TYPE ${hint.type} as preload hint #${i}`\n                    });\n                  }\n                }\n              },\n              "rendition-report"() {\n                const report = camelCaseKeys(entry.attributes);\n                this.manifest.renditionReports = this.manifest.renditionReports || [];\n                this.manifest.renditionReports.push(report);\n                const index = this.manifest.renditionReports.length - 1;\n                const required = ["LAST-MSN", "URI"];\n                if (hasParts) {\n                  required.push("LAST-PART");\n                }\n                this.warnOnMissingAttributes_(`#EXT-X-RENDITION-REPORT #${index}`, entry.attributes, required);\n              },\n              "part-inf"() {\n                this.manifest.partInf = camelCaseKeys(entry.attributes);\n                this.warnOnMissingAttributes_("#EXT-X-PART-INF", entry.attributes, ["PART-TARGET"]);\n                if (this.manifest.partInf.partTarget) {\n                  this.manifest.partTargetDuration = this.manifest.partInf.partTarget;\n                }\n                setHoldBack.call(this, this.manifest);\n              },\n              "daterange"() {\n                this.manifest.dateRanges.push(camelCaseKeys(entry.attributes));\n                const index = this.manifest.dateRanges.length - 1;\n                this.warnOnMissingAttributes_(`#EXT-X-DATERANGE #${index}`, entry.attributes, ["ID", "START-DATE"]);\n                const dateRange = this.manifest.dateRanges[index];\n                if (dateRange.endDate && dateRange.startDate && new Date(dateRange.endDate) < new Date(dateRange.startDate)) {\n                  this.trigger("warn", {\n                    message: "EXT-X-DATERANGE END-DATE must be equal to or later than the value of the START-DATE"\n                  });\n                }\n                if (dateRange.duration && dateRange.duration < 0) {\n                  this.trigger("warn", {\n                    message: "EXT-X-DATERANGE DURATION must not be negative"\n                  });\n                }\n                if (dateRange.plannedDuration && dateRange.plannedDuration < 0) {\n                  this.trigger("warn", {\n                    message: "EXT-X-DATERANGE PLANNED-DURATION must not be negative"\n                  });\n                }\n                const endOnNextYes = !!dateRange.endOnNext;\n                if (endOnNextYes && !dateRange.class) {\n                  this.trigger("warn", {\n                    message: "EXT-X-DATERANGE with an END-ON-NEXT=YES attribute must have a CLASS attribute"\n                  });\n                }\n                if (endOnNextYes && (dateRange.duration || dateRange.endDate)) {\n                  this.trigger("warn", {\n                    message: "EXT-X-DATERANGE with an END-ON-NEXT=YES attribute must not contain DURATION or END-DATE attributes"\n                  });\n                }\n                if (dateRange.duration && dateRange.endDate) {\n                  const startDate = dateRange.startDate;\n                  const newDateInSeconds = startDate.getTime() + dateRange.duration * 1e3;\n                  this.manifest.dateRanges[index].endDate = new Date(newDateInSeconds);\n                }\n                if (!dateRangeTags[dateRange.id]) {\n                  dateRangeTags[dateRange.id] = dateRange;\n                } else {\n                  for (const attribute2 in dateRangeTags[dateRange.id]) {\n                    if (!!dateRange[attribute2] && JSON.stringify(dateRangeTags[dateRange.id][attribute2]) !== JSON.stringify(dateRange[attribute2])) {\n                      this.trigger("warn", {\n                        message: "EXT-X-DATERANGE tags with the same ID in a playlist must have the same attributes values"\n                      });\n                      break;\n                    }\n                  }\n                  const dateRangeWithSameId = this.manifest.dateRanges.findIndex((dateRangeToFind) => dateRangeToFind.id === dateRange.id);\n                  this.manifest.dateRanges[dateRangeWithSameId] = _extends(this.manifest.dateRanges[dateRangeWithSameId], dateRange);\n                  dateRangeTags[dateRange.id] = _extends(dateRangeTags[dateRange.id], dateRange);\n                  this.manifest.dateRanges.pop();\n                }\n              },\n              "independent-segments"() {\n                this.manifest.independentSegments = true;\n              },\n              "content-steering"() {\n                this.manifest.contentSteering = camelCaseKeys(entry.attributes);\n                this.warnOnMissingAttributes_("#EXT-X-CONTENT-STEERING", entry.attributes, ["SERVER-URI"]);\n              }\n            }[entry.tagType] || noop).call(self2);\n          },\n          uri() {\n            currentUri.uri = entry.uri;\n            uris.push(currentUri);\n            if (this.manifest.targetDuration && !("duration" in currentUri)) {\n              this.trigger("warn", {\n                message: "defaulting segment duration to the target duration"\n              });\n              currentUri.duration = this.manifest.targetDuration;\n            }\n            if (key) {\n              currentUri.key = key;\n            }\n            currentUri.timeline = currentTimeline;\n            if (currentMap) {\n              currentUri.map = currentMap;\n            }\n            lastPartByterangeEnd = 0;\n            if (this.lastProgramDateTime !== null) {\n              currentUri.programDateTime = this.lastProgramDateTime;\n              this.lastProgramDateTime += currentUri.duration * 1e3;\n            }\n            currentUri = {};\n          },\n          comment() {\n          },\n          custom() {\n            if (entry.segment) {\n              currentUri.custom = currentUri.custom || {};\n              currentUri.custom[entry.customType] = entry.data;\n            } else {\n              this.manifest.custom = this.manifest.custom || {};\n              this.manifest.custom[entry.customType] = entry.data;\n            }\n          }\n        })[entry.type].call(self2);\n      });\n    }\n    warnOnMissingAttributes_(identifier, attributes, required) {\n      const missing = [];\n      required.forEach(function(key) {\n        if (!attributes.hasOwnProperty(key)) {\n          missing.push(key);\n        }\n      });\n      if (missing.length) {\n        this.trigger("warn", {\n          message: `${identifier} lacks required attribute(s): ${missing.join(", ")}`\n        });\n      }\n    }\n    /**\n     * Parse the input string and update the manifest object.\n     *\n     * @param {string} chunk a potentially incomplete portion of the manifest\n     */\n    push(chunk) {\n      this.lineStream.push(chunk);\n    }\n    /**\n     * Flush any remaining input. This can be handy if the last line of an M3U8\n     * manifest did not contain a trailing newline but the file has been\n     * completely received.\n     */\n    end() {\n      this.lineStream.push("\\n");\n      if (this.manifest.dateRanges.length && this.lastProgramDateTime === null) {\n        this.trigger("warn", {\n          message: "A playlist with EXT-X-DATERANGE tag must contain atleast one EXT-X-PROGRAM-DATE-TIME tag"\n        });\n      }\n      this.lastProgramDateTime = null;\n      this.trigger("end");\n    }\n    /**\n     * Add an additional parser for non-standard tags\n     *\n     * @param {Object}   options              a map of options for the added parser\n     * @param {RegExp}   options.expression   a regular expression to match the custom header\n     * @param {string}   options.customType   the custom type to register to the output\n     * @param {Function} [options.dataParser] function to parse the line into an object\n     * @param {boolean}  [options.segment]    should tag data be attached to the segment object\n     */\n    addParser(options) {\n      this.parseStream.addParser(options);\n    }\n    /**\n     * Add a custom header mapper\n     *\n     * @param {Object}   options\n     * @param {RegExp}   options.expression   a regular expression to match the custom header\n     * @param {Function} options.map          function to translate tag into a different tag\n     */\n    addTagMapper(options) {\n      this.parseStream.addTagMapper(options);\n    }\n  };\n\n  // serviceWorker/src/modules/stream/master.ts\n  var LEGACY_VARIANT = /NAME="((?:\\S+\\s+\\S+|\\S+))",AUTO(?:^|\\S+\\s+)(?:^|\\S+\\s+)(https:\\/\\/video(\\S+).m3u8)/g;\n  function parseVariants(text2) {\n    const parser = new Parser();\n    parser.push(text2);\n    parser.end();\n    const groups = parser.manifest.mediaGroups?.VIDEO ?? {};\n    const variants = (parser.manifest.playlists ?? []).filter((playlist) => playlist.uri).map((playlist) => {\n      const attributes = playlist.attributes ?? {};\n      const group = attributes.VIDEO && groups[attributes.VIDEO];\n      const name = group ? Object.keys(group)[0] : void 0;\n      return new StreamUrl({\n        quality: name ?? attributes["IVS-NAME"] ?? attributes["STABLE-VARIANT-ID"] ?? attributes.VIDEO ?? "",\n        resolution: attributes.RESOLUTION ? `${attributes.RESOLUTION.width}x${attributes.RESOLUTION.height}` : "",\n        codecs: attributes.CODECS ?? "",\n        bandwidth: attributes.BANDWIDTH ?? 0,\n        url: playlist.uri\n      });\n    });\n    if (variants.length) return variants;\n    return [...text2.matchAll(LEGACY_VARIANT)].map((match) => new StreamUrl({ quality: match[1], url: match[2] }));\n  }\n\n  // serviceWorker/src/modules/stream/backup-type.ts\n  var ANONYMOUS = "~anon";\n  var HOME_BACKUP_TYPES = ["channel_home_live", "dashboard"];\n  function tokenParams(type) {\n    const anonymous = type.endsWith(ANONYMOUS);\n    const name = anonymous ? type.slice(0, -ANONYMOUS.length) : type;\n    const at = name.indexOf("@");\n    if (at > 0) return { playerType: name.slice(0, at), platform: name.slice(at + 1), anonymous };\n    return { playerType: name, platform: name === "autoplay" /* AUTOPLAY */ ? "android" : "web", anonymous };\n  }\n\n  // serviceWorker/src/modules/stream/stream.ts\n  var ARCHIVE_REFRESH_MS = 10 * 6e4;\n  var ARCHIVE_RETRY_MS = 6e4;\n  var ARCHIVE_TYPE = "archive";\n  var Stream2 = class {\n    constructor(channelName, scope) {\n      this.scope = scope;\n      this.serverList = [];\n      this.pendingAccess = /* @__PURE__ */ new Map();\n      //token requests in flight, by playerType\n      // F-62 (T-869): the variants of the channel\'s live archive (its VOD while Twitch records it); null: none found\n      this.archive = null;\n      this.archiveLookup = null;\n      this.archiveCheckedAt = -Infinity;\n      this.channelName = channelName;\n      this.twitchService = new TwitchService(scope);\n    }\n    removeServer(server) {\n      const index = this.serverList.indexOf(server);\n      if (index > -1) this.serverList.splice(index, 1);\n    }\n    //add the variants of a master to the list of servers\n    setStreamAccess(text2, type = "local", sig = true) {\n      const urlList = parseVariants(text2);\n      if (!urlList.length) return;\n      this.serverList.push(new Server({ type, urlList, sig }));\n    }\n    //create a new stream access; a call while one is in flight for the same playerType waits for it (T-105)\n    // `keepFirst` (F-40): the new master replaces the type\'s masters but the first (its oldest token)\n    createStreamAccess(playerType, integrityToken, platform = "web", keepFirst = false) {\n      const inFlight = this.pendingAccess.get(playerType);\n      if (inFlight) return inFlight;\n      const request = this.requestStreamAccess(playerType, integrityToken, platform, keepFirst).finally(() => this.pendingAccess.delete(playerType));\n      this.pendingAccess.set(playerType, request);\n      return request;\n    }\n    // F-34 (T-838): the token requests in flight for these types, waited for `ms` at most (each one ends on its own: a\n    // failure is told by requestStreamAccess)\n    async waitForPending(types, ms) {\n      const pending = types.map((type) => this.pendingAccess.get(type)).filter((request) => !!request);\n      if (!pending.length || ms <= 0) return;\n      let timer;\n      await Promise.race([Promise.allSettled(pending), new Promise((resolve) => timer = setTimeout(resolve, ms))]);\n      clearTimeout(timer);\n    }\n    // F-31: a type whose token request gives no token is "noToken", one whose usher request gives no master "noMaster"\n    async requestStreamAccess(playerType, integrityToken, platform, keepFirst = false) {\n      let streamDataAccess;\n      try {\n        const params = tokenParams(playerType);\n        streamDataAccess = await this.twitchService.playbackAccessToken(this.channelName, params.playerType, integrityToken, platform, playerType, params.anonymous);\n      } catch (e) {\n        this.scope.logger(e);\n        this.tried(playerType, "noToken");\n        return;\n      }\n      try {\n        this.scope.logger("New Connection: ", playerType, streamDataAccess.token.includes(\'"hide_ads":true\'));\n        const m3u8Text = await this.twitchService.getM3U8(this.channelName, streamDataAccess, this.usherUrl, playerType);\n        const previous = this.getStreamByStreamType(playerType);\n        const before = this.serverList.length;\n        this.setStreamAccess(m3u8Text, playerType);\n        if (this.serverList.length > before) previous.slice(keepFirst ? 1 : 0).filter((server) => !server.keptUnread).forEach((server) => this.removeServer(server));\n        else this.tried(playerType, "noMaster");\n      } catch (e) {\n        this.scope.logger(e);\n        this.tried(playerType, "noMaster");\n      }\n    }\n    // F-62: the channel\'s live archive: its id (GQL), its token and its master. Asked again ARCHIVE_REFRESH_MS after one was\n    // found, ARCHIVE_RETRY_MS after none was; a call while one is in flight waits for it\n    findArchive(integrityToken, now = Date.now()) {\n      if (this.archiveLookup) return this.archiveLookup;\n      if (now - this.archiveCheckedAt < (this.archive ? ARCHIVE_REFRESH_MS : ARCHIVE_RETRY_MS)) return Promise.resolve();\n      this.archiveCheckedAt = now;\n      this.archiveLookup = this.lookupArchive(integrityToken).finally(() => this.archiveLookup = null);\n      return this.archiveLookup;\n    }\n    // F-62: an archive whose playlist is gone (403, 404) is dropped until the next lookup\n    dropArchive() {\n      this.archive = null;\n    }\n    async lookupArchive(integrityToken) {\n      let found = null;\n      try {\n        const id = await this.twitchService.liveArchive(this.channelName, integrityToken);\n        if (id) {\n          const access = await this.twitchService.vodAccessToken(id, integrityToken);\n          const urlList = parseVariants(await this.twitchService.getVodM3U8(id, access, this.usherUrl));\n          if (urlList.length) found = new Server({ type: ARCHIVE_TYPE, urlList, sig: true });\n        }\n      } catch (e) {\n        this.scope.logger(e);\n      }\n      this.archive = found;\n      this.scope.emit?.({ type: "archiveFound", channel: this.channelName, ok: found != null });\n    }\n    tried(playerType, outcome) {\n      this.scope.emit?.({ type: "backupTried", channel: this.channelName, playerType, outcome });\n    }\n    getStreamByStreamType(accessType) {\n      const servers = this.serverList.filter((x) => x.type == accessType);\n      if (!servers) return [];\n      return servers;\n    }\n  };\n\n  // serviceWorker/src/modules/player/segments.ts\n  var EXTINF = /^#EXTINF:([^,]*),?(.*)$/;\n  function readSegments(lines) {\n    const segments = [];\n    let extinf = -1;\n    let ownTime = null;\n    lines.forEach((raw, index) => {\n      const line = raw.trim();\n      if (line.startsWith("#EXT-X-PROGRAM-DATE-TIME:")) {\n        const time = Date.parse(line.slice("#EXT-X-PROGRAM-DATE-TIME:".length));\n        ownTime = Number.isNaN(time) ? null : time;\n      } else if (line.startsWith("#EXTINF:")) {\n        extinf = index;\n      } else if (line && !line.startsWith("#")) {\n        const [, durationText = "", title = ""] = extinf >= 0 ? EXTINF.exec(lines[extinf].trim()) ?? [] : [];\n        const previous = segments[segments.length - 1];\n        const time = ownTime ?? (previous?.time != null ? previous.time + previous.duration * 1e3 : null);\n        segments.push({ extinf, uri: index, duration: parseFloat(durationText) || 0, durationText, title: title.trim(), time });\n        extinf = -1;\n        ownTime = null;\n      }\n    });\n    return segments;\n  }\n\n  // serviceWorker/src/modules/player/ad-detector.ts\n  var TITLE_MARKERS = ["stitched", "Amazon", "DCM,"];\n  var URI_MARKERS = ["/adsquared/", "/_404/", "/processing"];\n  var AD_CLASSES = ["twitch-stitched-ad", "twitch-maf-ad"];\n  var AD_ATTRIBUTES = ["X-TV-TWITCH-AD-AD-SESSION-ID=", "X-TV-TWITCH-AD-RADS-TOKEN="];\n  var attr = (line, name) => {\n    const at = line.indexOf(`${name}="`);\n    if (at < 0) return "";\n    const start = at + name.length + 2;\n    return line.slice(start, line.indexOf(\'"\', start));\n  };\n  var isAdUri = (uri) => URI_MARKERS.some((marker) => uri.includes(marker));\n  var isAdSegment = (title, uri) => TITLE_MARKERS.some((marker) => title.includes(marker)) || isAdUri(uri);\n  var numberAttr = (line, name) => parseFloat(new RegExp(`[:,]${name}=([0-9.]+)`).exec(line)?.[1] ?? "");\n  var isStitchedMarker = (line) => line.startsWith("#EXT-X-DATERANGE:") && (attr(line, "CLASS").startsWith("twitch-stitched") || attr(line, "ID").startsWith("stitched-ad"));\n  var isPlaylistMarker = (line) => {\n    if (line.startsWith("#EXT-X-CUE-OUT")) return true;\n    if (!line.startsWith("#EXT-X-DATERANGE:")) return false;\n    const cls = attr(line, "CLASS");\n    return AD_CLASSES.includes(cls) || cls.startsWith("twitch-stitched") || attr(line, "ID").startsWith("stitched-ad") || AD_ATTRIBUTES.some((attribute2) => line.includes(attribute2));\n  };\n  function stitchedBreak(lines) {\n    if (!lines.some(isStitchedMarker)) return null;\n    const ranges = [];\n    const sources = [];\n    for (const line of lines) {\n      if (!line.startsWith("#EXT-X-DATERANGE:")) continue;\n      const start = Date.parse(attr(line, "START-DATE"));\n      if (Number.isNaN(start)) continue;\n      const duration = numberAttr(line, "DURATION");\n      if (isStitchedMarker(line) && duration > 0) ranges.push({ start, end: start + duration * 1e3 });\n      if (attr(line, "CLASS") === "twitch-stream-source") sources.push({ start, value: attr(line, "X-TV-TWITCH-STREAM-SOURCE") });\n    }\n    sources.sort((a, b) => a.start - b.start);\n    return ({ title, time, duration }) => {\n      if (title && title !== "live") return true;\n      if (time == null) return false;\n      const end = time + duration * 1e3;\n      if (ranges.some((range) => Math.min(end, range.end) - Math.max(time, range.start) > duration * 1e3 / 2)) return true;\n      const source = sources.filter((s) => s.start <= time).pop();\n      return source != null && source.value !== "live";\n    };\n  }\n  function detectAds(text2) {\n    const lines = text2.split("\\n").map((line) => line.trim());\n    const inStitchedBreak = stitchedBreak(lines);\n    const adSegments = readSegments(lines).flatMap(\n      (segment, index) => isAdSegment(segment.title, lines[segment.uri]) || inStitchedBreak?.(segment) ? [index] : []\n    );\n    if (adSegments.length) return { class: "SSAI" /* SSAI */, adSegments };\n    return { class: lines.some(isPlaylistMarker) ? "MARKED_LIVE" /* MARKED_LIVE */ : "NONE" /* NONE */, adSegments };\n  }\n  var isCleanBackup = (text2) => detectAds(text2).class !== "SSAI" /* SSAI */ && !text2.split("\\n").some((line) => isStitchedMarker(line.trim()));\n\n  // serviceWorker/src/modules/player/sequence.ts\n  var MEDIA_SEQUENCE = "#EXT-X-MEDIA-SEQUENCE:";\n  var LIVE_SEQUENCE = "#EXT-X-TWITCH-LIVE-SEQUENCE:";\n  var TOLERANCE = 0.05;\n  var tagNumber = (lines, tag) => {\n    const line = lines.find((raw) => raw.trim().startsWith(tag));\n    const value = line ? Number(line.trim().slice(tag.length)) : NaN;\n    return Number.isInteger(value) ? value : null;\n  };\n  var mediaSequence = (lines) => tagNumber(lines, MEDIA_SEQUENCE);\n  function newestNumber(text2) {\n    const lines = text2.split("\\n");\n    const first = mediaSequence(lines);\n    if (first == null) return null;\n    const count = lines.filter((raw) => {\n      const line = raw.trim();\n      return line.startsWith("#EXTINF:") || line.startsWith("#EXT-X-TWITCH-PREFETCH:");\n    }).length;\n    return first + count - 1;\n  }\n  function liveNumberAt(text2, number) {\n    const lines = text2.split("\\n");\n    const first = mediaSequence(lines);\n    const live = tagNumber(lines, LIVE_SEQUENCE);\n    const newest = newestNumber(text2);\n    if (first == null || live == null || newest == null || number < first || number > newest || detectAds(text2).adSegments.length) return null;\n    return live + number - first;\n  }\n  function liveBase(lines, count, ads) {\n    const live = tagNumber(lines, LIVE_SEQUENCE);\n    if (live == null) return null;\n    return !ads.length || Math.min(...ads) + ads.length === count ? live : null;\n  }\n  function newestLiveContent(text2, ads, blank, after = null) {\n    const lines = text2.split("\\n");\n    const live = tagNumber(lines, LIVE_SEQUENCE);\n    if (live == null) return null;\n    const count = readSegments(lines).length;\n    const first = ads.length ? Math.min(...ads) : count;\n    const endsWithAds = first + ads.length === count;\n    const skip = new Set(blank);\n    const sequence = mediaSequence(lines);\n    const lowest = after == null || sequence == null ? 0 : after - sequence + 1;\n    for (let index = (endsWithAds ? count : first) - 1; index >= Math.max(0, lowest); index--) if (!skip.has(index)) return live + index;\n    return null;\n  }\n  function sequenceReference(text2, beforeAds = false) {\n    const lines = text2.split("\\n");\n    const first = mediaSequence(lines);\n    if (first == null) return null;\n    const live = tagNumber(lines, LIVE_SEQUENCE);\n    const segments = readSegments(lines);\n    const ads = new Set(detectAds(text2).adSegments);\n    const end = beforeAds && ads.size ? Math.min(...ads) : segments.length;\n    for (let index = end - 1; index >= 0; index--) {\n      const segment = segments[index];\n      if (ads.has(index) || segment.time == null || !(segment.duration > 0)) continue;\n      const reference = { sequence: first + index, time: segment.time, duration: segment.duration };\n      if (live != null) reference.live = live + index;\n      return reference;\n    }\n    return null;\n  }\n  function sequenceShift(backup, reference, byLive = true) {\n    const own = sequenceReference(backup);\n    if (!own) return null;\n    if (byLive && reference.live != null && own.live != null) return reference.sequence - reference.live - (own.sequence - own.live) || 0;\n    const position = reference.sequence + (own.time - reference.time) / (reference.duration * 1e3);\n    return Math.ceil(position - own.sequence - TOLERANCE) || 0;\n  }\n  function shiftSequence(text2, shift) {\n    if (!shift) return text2;\n    const lines = text2.split("\\n");\n    const index = lines.findIndex((raw) => raw.trim().startsWith(MEDIA_SEQUENCE));\n    const first = mediaSequence(lines);\n    if (index < 0 || first == null) return text2;\n    lines[index] = lines[index].replace(String(first), String(first + shift));\n    return lines.join("\\n");\n  }\n\n  // serviceWorker/src/modules/player/m3u8.ts\n  function mapsOf(lines, segments) {\n    const maps = [];\n    let current = null;\n    let next = 0;\n    lines.forEach((raw, index) => {\n      const line = raw.trim();\n      if (line.startsWith("#EXT-X-MAP:")) current = line;\n      while (next < segments.length && segments[next].uri === index) {\n        maps.push(current);\n        next++;\n      }\n    });\n    return maps;\n  }\n  var nearest = (candidates, segment) => {\n    if (segment.time == null) return void 0;\n    const tolerance = (segment.duration > 0 ? segment.duration : 2) * 1e3 / 2;\n    let best;\n    for (const candidate of candidates) {\n      if (candidate.time == null) continue;\n      const distance = Math.abs(candidate.time - segment.time);\n      if (distance < tolerance && (!best || distance < Math.abs(best.time - segment.time))) best = candidate;\n    }\n    return best;\n  };\n  var isAheadLine = (line) => line.startsWith("#EXT-X-TWITCH-PREFETCH:") || line.startsWith("#EXT-X-PRELOAD-HINT:") || line.startsWith("#EXT-X-PART:");\n  function mergeWithBackups(contents, byLiveSequence = true) {\n    if (!contents.length) return { text: "", replaced: 0, remaining: [] };\n    const [main, ...backups] = contents;\n    const lines = main.split("\\n");\n    const backupSegments = backups.map((text2) => {\n      const backupLines = text2.split("\\n");\n      const segments2 = readSegments(backupLines);\n      const maps = mapsOf(backupLines, segments2);\n      const adIndexes = detectAds(text2).adSegments;\n      const ads2 = new Set(adIndexes);\n      const base = byLiveSequence ? liveBase(backupLines, segments2.length, adIndexes) : null;\n      return segments2.flatMap(\n        (segment, index) => ads2.has(index) ? [] : [{ ...segment, uriLine: backupLines[segment.uri].trim(), map: maps[index], live: base == null ? null : base + index }]\n      );\n    });\n    const segments = readSegments(lines);\n    const mainMaps = mapsOf(lines, segments);\n    const mainAds = detectAds(main).adSegments;\n    const ads = new Set(mainAds);\n    const mainBase = byLiveSequence ? liveBase(lines, segments.length, mainAds) : null;\n    const replacements = /* @__PURE__ */ new Map();\n    const remaining = [];\n    for (const [index, segment] of segments.entries()) {\n      if (!ads.has(index)) continue;\n      const usable = (candidate) => candidate.map == null === (mainMaps[index] == null);\n      const pick = (candidates) => {\n        const fitting = candidates.filter(usable);\n        if (mainBase != null && candidates.length && candidates[0].live != null) return fitting.find((candidate) => candidate.live === mainBase + index);\n        return nearest(fitting, segment);\n      };\n      const replacement = backupSegments.map(pick).find(Boolean);\n      if (replacement) replacements.set(index, replacement);\n      else remaining.push(index);\n    }\n    if (!replacements.size) return { text: main, replaced: 0, remaining };\n    const anchors = new Map(segments.map((segment, index) => [segment.extinf >= 0 ? segment.extinf : segment.uri, index]));\n    const lastUri = segments.length ? segments[segments.length - 1].uri : -1;\n    const out = [];\n    let mainMap = null;\n    let outMap = null;\n    const useMap = (map) => {\n      if (map == null || map === outMap) return;\n      out.push(map);\n      outMap = map;\n    };\n    lines.forEach((raw, index) => {\n      const line = raw.trim();\n      if (line.startsWith("#EXT-X-MAP:")) {\n        mainMap = outMap = line;\n        out.push(raw);\n        return;\n      }\n      const anchored = anchors.get(index);\n      if (anchored != null) useMap(replacements.get(anchored)?.map ?? mainMap);\n      else if (index > lastUri && isAheadLine(line)) useMap(mainMap);\n      const owner = segments.findIndex((segment) => segment.extinf === index || segment.uri === index);\n      const replacement = owner >= 0 ? replacements.get(owner) : void 0;\n      if (!replacement) out.push(raw);\n      else if (segments[owner].extinf === index) out.push(`#EXTINF:${replacement.durationText},${replacement.title}`);\n      else out.push(replacement.uriLine);\n    });\n    return { text: out.join("\\n"), replaced: replacements.size, remaining };\n  }\n  var uriAttr = (line) => /URI="([^"]*)"/.exec(line)?.[1] ?? null;\n  var aheadUri = (line) => {\n    if (line.startsWith("#EXT-X-TWITCH-PREFETCH:")) return line.slice("#EXT-X-TWITCH-PREFETCH:".length).trim();\n    if (line.startsWith("#EXT-X-PART:") || line.startsWith("#EXT-X-PRELOAD-HINT:")) return uriAttr(line);\n    return null;\n  };\n  function resolveUri(uri, playlistUrl) {\n    if (/^[a-z][a-z0-9+.-]*:/i.test(uri)) return uri;\n    try {\n      return new URL(uri, playlistUrl).href;\n    } catch {\n      return uri;\n    }\n  }\n  function blankAds(text2, adSegments, playlistUrl) {\n    const lines = text2.split("\\n");\n    const segments = readSegments(lines);\n    const ads = new Set(adSegments.filter((index) => index >= 0 && index < segments.length));\n    const resolve = (uri) => resolveUri(uri, playlistUrl);\n    const segmentUris = [...ads].sort((a, b) => a - b).map((index) => resolve(lines[segments[index].uri].trim()));\n    const known = new Set(segmentUris);\n    const last = segments.length - 1;\n    const lastUri = last >= 0 ? segments[last].uri : -1;\n    const announced = lines.findIndex((line, index) => index > lastUri && isStitchedMarker(line.trim()));\n    const maps = [];\n    const ahead = [];\n    const removed = /* @__PURE__ */ new Set();\n    let map = null;\n    const closeMap = () => {\n      if (map && map.segments.length && map.segments.every((index) => ads.has(index))) maps.push(map.uri);\n    };\n    let owner = 0;\n    lines.forEach((raw, index) => {\n      while (owner < segments.length && segments[owner].uri < index) owner++;\n      const line = raw.trim();\n      if (line.startsWith("#EXT-X-MAP:")) {\n        closeMap();\n        const uri2 = uriAttr(line);\n        map = uri2 == null ? null : { uri: resolve(uri2), segments: [] };\n        return;\n      }\n      if (owner < segments.length && segments[owner].uri === index) {\n        map?.segments.push(owner);\n        return;\n      }\n      const uri = aheadUri(line);\n      if (uri == null) return;\n      const absolute = resolve(uri);\n      const tail = owner >= segments.length;\n      const ad = known.has(absolute) || isAdUri(absolute) || !tail && line.startsWith("#EXT-X-PART:") && ads.has(owner) || tail && (ads.has(last) || announced >= 0 && index > announced);\n      if (!ad) return;\n      removed.add(index);\n      ahead.push(absolute);\n    });\n    closeMap();\n    return {\n      text: removed.size ? lines.filter((_, index) => !removed.has(index)).join("\\n") : text2,\n      uris: [...segmentUris, ...maps, ...ahead],\n      segments: segmentUris.length\n    };\n  }\n  var AD_DATERANGE = /^#EXT-X-DATERANGE:.*CLASS="(twitch-stitched-ad|twitch-ad-quartile)"/;\n  function stripAdDateranges(text2) {\n    const lines = text2.split("\\n");\n    const kept = lines.filter((line) => !AD_DATERANGE.test(line.trim()));\n    return kept.length === lines.length ? text2 : kept.join("\\n");\n  }\n\n  // serviceWorker/src/modules/player/ad-break.ts\n  var RELOAD_COOLDOWN_MS = 3e4;\n  var RECOVERING_MS = 1e4;\n  var AdBreak = class {\n    constructor(actions) {\n      this.actions = actions;\n      this.state = "idle" /* IDLE */;\n      this.endedAt = 0;\n      this.lastReload = -Infinity;\n      this.reloadedThisBreak = false;\n      this.now = () => (this.actions.now ?? Date.now)();\n    }\n    // one poll of the main playlist; `ads`: it has ad segments (SSAI). `released` (F-38): the break\'s held ad block was\n    // released early, so its end restarts nothing more than E6 does (no reload, as the reference script\'s\n    // EarlyReleaseSkipReload)\n    poll(ads, released = false) {\n      const now = this.now();\n      switch (this.state) {\n        case "idle" /* IDLE */:\n          if (ads) {\n            this.state = "ad" /* AD */;\n            this.reloadedThisBreak = false;\n            this.actions.pauseAndPlay();\n          }\n          break;\n        case "ad" /* AD */:\n          if (!ads) {\n            this.state = "recovering" /* RECOVERING */;\n            this.endedAt = now;\n            this.end(now, released);\n          }\n          break;\n        case "recovering" /* RECOVERING */:\n          if (ads) {\n            this.state = "ad" /* AD */;\n            this.actions.pauseAndPlay();\n          } else if (now - this.endedAt >= RECOVERING_MS) {\n            this.state = "idle" /* IDLE */;\n          }\n          break;\n      }\n      return this.state;\n    }\n    end(now, released) {\n      if (!released && this.actions.reloadAfterAd() && !this.reloadedThisBreak && now - this.lastReload >= RELOAD_COOLDOWN_MS) {\n        this.reloadedThisBreak = true;\n        this.lastReload = now;\n        this.actions.reload();\n        return;\n      }\n      this.actions.pauseAndPlay();\n    }\n  };\n\n  // serviceWorker/src/modules/player/break-info.ts\n  var attribute = (line, name) => {\n    const match = new RegExp(`[:,]${name}=(?:"([^"]*)"|([^,]*))`).exec(line);\n    return match ? match[1] ?? match[2] : void 0;\n  };\n  var positive = (text2) => {\n    const value = parseFloat(text2 ?? "");\n    return Number.isFinite(value) && value > 0 ? value : void 0;\n  };\n  var ROLLS = { PREROLL: "preroll", MIDROLL: "midroll" };\n  function breakDetails(text2) {\n    const dateranges = text2.split("\\n").map((line) => line.trim()).filter((line) => line.startsWith("#EXT-X-DATERANGE:"));\n    const stitched = dateranges.filter(isStitchedMarker);\n    const details = {};\n    if (stitched.length) {\n      const roll = ROLLS[(stitched.map((line) => attribute(line, "X-TV-TWITCH-AD-ROLL-TYPE")).find(Boolean) ?? "").toUpperCase()];\n      if (roll) details.roll = roll;\n      const filled = stitched.map((line) => positive(attribute(line, "X-TV-TWITCH-AD-POD-FILLED-DURATION"))).find((value) => value != null);\n      const declared = filled ?? podDuration(stitched);\n      if (declared != null) details.declared = Math.round(declared * 1e3) / 1e3;\n      return details;\n    }\n    const slot = dateranges.find((line) => attribute(line, "CLASS") === "twitch-maf-ad");\n    const planned = slot ? positive(attribute(slot, "PLANNED-DURATION")) : void 0;\n    if (planned != null) details.declared = planned;\n    return details;\n  }\n  function podDuration(stitched) {\n    const durations = /* @__PURE__ */ new Map();\n    let length = 1;\n    for (const line of stitched) {\n      const duration = positive(attribute(line, "DURATION"));\n      if (duration == null) continue;\n      const position = parseInt(attribute(line, "X-TV-TWITCH-AD-POD-POSITION") ?? "0", 10);\n      length = Math.max(length, parseInt(attribute(line, "X-TV-TWITCH-AD-POD-LENGTH") ?? "1", 10) || 1);\n      if (Number.isInteger(position) && position >= 0 && !durations.has(position)) durations.set(position, duration);\n    }\n    if (length > 50) return void 0;\n    let sum = 0;\n    for (let position = 0; position < length; position++) {\n      const duration = durations.get(position);\n      if (duration == null) return void 0;\n      sum += duration;\n    }\n    return sum;\n  }\n\n  // serviceWorker/src/modules/player/early-release.ts\n  var DATERANGE = "#EXT-X-DATERANGE:";\n  var MEDIA_SEQUENCE2 = "#EXT-X-MEDIA-SEQUENCE:";\n  var LIVE_SEQUENCE2 = "#EXT-X-TWITCH-LIVE-SEQUENCE:";\n  var ELAPSED = "#EXT-X-TWITCH-ELAPSED-SECS:";\n  var DISCONTINUITY_SEQUENCE = "#EXT-X-DISCONTINUITY-SEQUENCE:";\n  var AD_CLASSES2 = ["twitch-stitched-ad", "twitch-ad-quartile", "twitch-maf-ad"];\n  var attr2 = (line, name) => {\n    const at = line.indexOf(`${name}="`);\n    if (at < 0) return "";\n    const start = at + name.length + 2;\n    return line.slice(start, line.indexOf(\'"\', start));\n  };\n  var isDiscontinuity = (line) => line === "#EXT-X-DISCONTINUITY";\n  var isAdDaterange = (line) => {\n    if (!line.startsWith(DATERANGE)) return false;\n    const cls = attr2(line, "CLASS");\n    return AD_CLASSES2.includes(cls) || cls === "twitch-stream-source" && attr2(line, "X-TV-TWITCH-STREAM-SOURCE") !== "live";\n  };\n  function marks(text2) {\n    let lastAd = 0;\n    const lives = [];\n    for (const raw of text2.split("\\n")) {\n      const line = raw.trim();\n      if (!line.startsWith(DATERANGE)) continue;\n      const start = Date.parse(attr2(line, "START-DATE"));\n      if (Number.isNaN(start)) continue;\n      const cls = attr2(line, "CLASS");\n      if (cls === "twitch-stitched-ad") lastAd = Math.max(lastAd, start);\n      else if (cls === "twitch-stream-source" && attr2(line, "X-TV-TWITCH-STREAM-SOURCE") === "live") lives.push(start);\n    }\n    return { lastAd, lives };\n  }\n  function liveResumeAt(text2) {\n    const { lastAd, lives } = marks(text2);\n    if (!lastAd) return 0;\n    const after = lives.filter((time) => time > lastAd);\n    return after.length ? Math.min(...after) : 0;\n  }\n  var stitchedAdAfter = (text2, mark) => marks(text2).lastAd > mark;\n  var MARK_SLACK_MS = 500;\n  function trailingLiveStart(segments, ads, mark = 0) {\n    const live = (segment, index) => segment.title === "live" && (!ads.has(index) || mark > 0 && segment.time != null && segment.time >= mark - MARK_SLACK_MS);\n    let first = segments.length;\n    while (first > 0 && live(segments[first - 1], first - 1)) first--;\n    return first;\n  }\n  function liveMarkerOver(text2, minLive) {\n    if (!liveResumeAt(text2)) return false;\n    const segments = readSegments(text2.split("\\n"));\n    const first = trailingLiveStart(segments, new Set(detectAds(text2).adSegments));\n    return segments.length - first >= minLive;\n  }\n  function releaseHeldAds(text2, minLive, mark = 0) {\n    const { lastAd } = marks(text2);\n    const resume = liveResumeAt(text2);\n    if (!resume && (!mark || lastAd > mark)) return null;\n    const lines = text2.split("\\n");\n    const trimmed = lines.map((line) => line.trim());\n    const segments = readSegments(lines);\n    const ads = new Set(detectAds(text2).adSegments);\n    const first = trailingLiveStart(segments, ads, resume || mark);\n    if (first === 0 || first === segments.length || segments.length - first < minLive || !ads.has(first - 1)) return null;\n    const sequenceLine = trimmed.findIndex((line) => line.startsWith(MEDIA_SEQUENCE2));\n    const sequence = sequenceLine < 0 ? NaN : Number(trimmed[sequenceLine].slice(MEDIA_SEQUENCE2.length));\n    if (!Number.isInteger(sequence)) return null;\n    let headerEnd = segments[0].uri;\n    for (let i = 0; i < segments[0].uri; i++) {\n      const line = trimmed[i];\n      if (line.startsWith("#EXT-X-PROGRAM-DATE-TIME:") || isDiscontinuity(line) || line.startsWith("#EXTINF:")) {\n        headerEnd = i;\n        break;\n      }\n    }\n    const keepFrom = segments[first - 1].uri + 1;\n    const firstUri = segments[first].uri;\n    const live = liveNumber(trimmed, segments, first, ads);\n    const seconds = segments.slice(0, first).reduce((sum, segment) => sum + segment.duration, 0);\n    let lastMap = -1;\n    for (let i = 0; i < keepFrom; i++) if (trimmed[i].startsWith("#EXT-X-MAP:")) lastMap = i;\n    const keptMap = trimmed.slice(keepFrom, firstUri).some((line) => line.startsWith("#EXT-X-MAP:"));\n    let discontinuities = 0;\n    for (let i = headerEnd; i < firstUri; i++) if (isDiscontinuity(trimmed[i])) discontinuities++;\n    const out = [];\n    const headerHasLive = trimmed.slice(0, headerEnd).some((line) => line.startsWith(LIVE_SEQUENCE2));\n    lines.forEach((raw, i) => {\n      const line = trimmed[i];\n      if (i < headerEnd) {\n        if (line.startsWith(MEDIA_SEQUENCE2)) {\n          out.push(`${MEDIA_SEQUENCE2}${sequence + first}`);\n          if (live != null && !headerHasLive) out.push(`${LIVE_SEQUENCE2}${live}`);\n          return;\n        }\n        if (line.startsWith(LIVE_SEQUENCE2)) {\n          if (live != null) out.push(`${LIVE_SEQUENCE2}${live}`);\n          return;\n        }\n        if (line.startsWith(ELAPSED)) {\n          const elapsed = parseFloat(line.slice(ELAPSED.length));\n          out.push(Number.isFinite(elapsed) ? `${ELAPSED}${Number((elapsed + seconds).toFixed(3))}` : raw);\n          return;\n        }\n        if (line.startsWith(DISCONTINUITY_SEQUENCE)) {\n          const value = Number(line.slice(DISCONTINUITY_SEQUENCE.length));\n          out.push(Number.isInteger(value) ? `${DISCONTINUITY_SEQUENCE}${value + discontinuities}` : raw);\n          return;\n        }\n        if (line.startsWith("#EXT-X-START:") || isAdDaterange(line) || line.startsWith("#EXT-X-MAP:") && (i !== lastMap || keptMap)) return;\n        out.push(raw);\n        return;\n      }\n      if (i < keepFrom) {\n        if (line.startsWith(DATERANGE) && !isAdDaterange(line) || i === lastMap && !keptMap) out.push(raw);\n        return;\n      }\n      if (i < firstUri && (isDiscontinuity(line) || line.startsWith(LIVE_SEQUENCE2))) return;\n      out.push(raw);\n    });\n    return {\n      text: out.join("\\n"),\n      dropped: first,\n      seconds: Number(seconds.toFixed(3)),\n      held: segments.slice(0, first).flatMap((segment, index) => ads.has(index) ? [trimmed[segment.uri]] : []),\n      mark: resume || mark\n    };\n  }\n  function liveNumber(trimmed, segments, first, ads) {\n    const owner = (line) => segments.findIndex((segment) => segment.uri > line);\n    let before = null;\n    let after = null;\n    trimmed.forEach((line, i) => {\n      if (!line.startsWith(LIVE_SEQUENCE2)) return;\n      const value = Number(line.slice(LIVE_SEQUENCE2.length));\n      if (!Number.isInteger(value)) return;\n      const index = owner(i);\n      if (index < 0) return;\n      if (index <= first) before = { value, owner: index };\n      else after ??= { value, owner: index };\n    });\n    const found = before;\n    if (found) {\n      let live = found.value;\n      for (let index = found.owner; index < first; index++) if (!ads.has(index)) live++;\n      return live;\n    }\n    const next = after;\n    return next ? next.value - (next.owner - first) : null;\n  }\n\n  // serviceWorker/src/modules/player/ad-markup.ts\n  var EMPTY_VERIFICATIONS = "eyJWZXJpZmljYXRpb24iOltdfQ==";\n  var AD_URL_TARGET = "https://twitch.tv";\n  var AD_URL = /(X-TV-TWITCH-AD(?:-[A-Z]+)*-URLS?=")[^"]*(")/g;\n  var VERIFICATIONS = /([A-Z0-9-]*ADVERIFICATIONS=")[^"]*(")/g;\n  var DATERANGE2 = "#EXT-X-DATERANGE:";\n  var SLOT = \'CLASS="twitch-maf-ad"\';\n  function scrubAdMarkup(text2, options) {\n    if (!options.slots && !options.urls) return text2;\n    if (!text2.includes("twitch-maf-ad") && !text2.includes("X-TV-TWITCH-AD") && !text2.includes("ADVERIFICATIONS=")) return text2;\n    if (!text2.includes("#EXTINF:") || text2.includes("#EXT-X-STREAM-INF")) return text2;\n    let changed = false;\n    const out = [];\n    for (const raw of text2.split("\\n")) {\n      if (!raw.trimStart().startsWith(DATERANGE2)) {\n        out.push(raw);\n        continue;\n      }\n      if (options.slots && raw.includes(SLOT)) {\n        changed = true;\n        continue;\n      }\n      const edited = options.urls ? raw.replace(AD_URL, `$1${AD_URL_TARGET}$2`).replace(VERIFICATIONS, `$1${EMPTY_VERIFICATIONS}$2`) : raw;\n      if (edited !== raw) changed = true;\n      out.push(edited);\n    }\n    return changed ? out.join("\\n") : text2;\n  }\n\n  // serviceWorker/src/modules/player/fast-autoplay.ts\n  var ESCAPE_TYPES = 4;\n  var REPROBE_BREAKS = 5;\n  var isAutoplayType = (type) => tokenParams(type).playerType === "autoplay" /* AUTOPLAY */;\n  var FastAutoplay = class {\n    constructor() {\n      this.escape = false;\n      this.consecutive = 0;\n      this.inBreak = false;\n      this.firstThisBreak = false;\n      this.served = /* @__PURE__ */ new Set();\n      this.withAds = /* @__PURE__ */ new Set();\n    }\n    // the order of `types` for a poll of a break; the first poll of a break decides it for the whole break\n    order(types, enabled) {\n      if (!this.inBreak) {\n        this.inBreak = true;\n        this.served.clear();\n        this.withAds.clear();\n        this.firstThisBreak = false;\n        if (enabled && this.escape) {\n          if (this.consecutive >= REPROBE_BREAKS) this.consecutive = 0;\n          else this.firstThisBreak = true;\n        }\n      }\n      if (!enabled || !this.firstThisBreak) return types;\n      const autoplay = types.filter(isAutoplayType);\n      if (!autoplay.length) return types;\n      return [...autoplay, ...types.filter((type) => !isAutoplayType(type))];\n    }\n    // a type given to the player in this break\n    servedType(type) {\n      if (this.inBreak) this.served.add(type);\n    }\n    // a type whose backup had ad segments in this break\n    hadAds(type) {\n      if (this.inBreak) this.withAds.add(type);\n    }\n    breakOver() {\n      if (!this.inBreak) return;\n      this.inBreak = false;\n      const served = [...this.served];\n      if (!served.length) return;\n      if (served.some((type) => !isAutoplayType(type))) {\n        this.escape = false;\n        this.consecutive = 0;\n        return;\n      }\n      if (this.firstThisBreak) {\n        this.consecutive++;\n        return;\n      }\n      if ([...this.withAds].filter((type) => !isAutoplayType(type)).length >= ESCAPE_TYPES) {\n        this.escape = true;\n        this.consecutive = 0;\n      }\n    }\n    // for the tests and the diagnostic log: whether the next break starts with autoplay\n    get armed() {\n      return this.escape && this.consecutive < REPROBE_BREAKS;\n    }\n  };\n\n  // serviceWorker/src/modules/player/early-reload.ts\n  var EARLY_RELOAD_POLLS = 3;\n  var RELOAD_SETTLE_MS = 3e3;\n  var EarlyReload = class {\n    constructor() {\n      this.run = 0;\n      this.reloads = 0;\n      this.inBreak = false;\n    }\n    // one poll of a break that went through the backups; true when the player is to be reloaded now\n    poll(p) {\n      if (!this.inBreak) {\n        this.inBreak = true;\n        this.run = 0;\n        this.reloads = 0;\n      }\n      if (!p.allBlank) {\n        this.run = 0;\n        return false;\n      }\n      this.run++;\n      if (!(p.threshold > 0) || p.allAds || this.run < p.threshold) return false;\n      if (p.now - p.lastReloadAt < RELOAD_SETTLE_MS) return false;\n      if (this.reloads >= Math.max(1, p.pods)) return false;\n      this.reloads++;\n      this.run = 0;\n      return true;\n    }\n    // a poll of the break that gave the player live segments (a backup, the released playlist)\n    fed() {\n      this.run = 0;\n    }\n    breakOver() {\n      this.inBreak = false;\n      this.run = 0;\n    }\n  };\n  function podLength(text2) {\n    let pods = 1;\n    for (const match of text2.matchAll(/X-TV-TWITCH-AD-POD-LENGTH="?(\\d+)/g)) pods = Math.max(pods, Number(match[1]) || 1);\n    return pods;\n  }\n\n  // serviceWorker/src/modules/player/stitch-marks.ts\n  var DISCONTINUITY = "#EXT-X-DISCONTINUITY";\n  var PREFETCH = "#EXT-X-TWITCH-PREFETCH:";\n  var KEPT = 6;\n  function read(text2, url) {\n    const lines = text2.split("\\n");\n    const first = mediaSequence(lines);\n    if (first == null) return { segments: [], ahead: null };\n    const own = readSegments(lines);\n    const segments = own.map((segment, index) => {\n      let line = segment.extinf >= 0 ? segment.extinf : segment.uri;\n      if (lines[line - 1]?.trim().startsWith("#EXT-X-PROGRAM-DATE-TIME:")) line--;\n      return { number: first + index, url: resolveUri(lines[segment.uri].trim(), url), line };\n    });\n    lines.forEach((raw, line) => {\n      if (raw.trim().startsWith(PREFETCH)) segments.push({ number: first + segments.length, url: resolveUri(raw.trim().slice(PREFETCH.length), url), line });\n    });\n    const live = detectAds(text2).adSegments.length ? null : liveBase(lines, own.length, []);\n    return { segments, ahead: live == null ? null : first - live };\n  }\n  var StitchMarks = class {\n    constructor() {\n      this.last = null;\n      // the last segment the player downloaded\n      this.listings = [];\n    }\n    // the last playlists given to it, the newest first\n    given(text2, url) {\n      this.listings = [read(text2, url), ...this.listings].slice(0, KEPT);\n    }\n    // The same file has one URL in every flow: under the number after the player\'s last one when a playlist lists it there\n    downloaded(url) {\n      for (const { segments, ahead } of this.listings) {\n        const listed = segments.filter((segment2) => segment2.url === url);\n        const segment = listed.find(({ number }) => !this.last || number > this.last.number) ?? listed[0];\n        if (!segment) continue;\n        this.last = { number: segment.number, ahead };\n        return;\n      }\n    }\n    // The player starts over: it has nothing until it downloads again\n    restarted() {\n      this.last = null;\n    }\n    // `text` with the mark before the first segment past the player\'s last one, when that is not the live segment after\n    // it; `again`: how many live segments it gets again (below 0: how many it goes past). null: nothing to mark\n    mark(text2, url) {\n      if (this.last?.ahead == null) return null;\n      const { number, ahead } = this.last;\n      const listing = read(text2, url);\n      if (listing.ahead == null || listing.ahead === ahead) return null;\n      const next = listing.segments.find((segment) => segment.number > number);\n      const again = next ? number - ahead + 1 - (next.number - listing.ahead) : 0;\n      if (!next || !again) return null;\n      const lines = text2.split("\\n");\n      if (lines[next.line - 1]?.trim() !== DISCONTINUITY) lines.splice(next.line, 0, DISCONTINUITY);\n      return { text: lines.join("\\n"), again };\n    }\n  };\n\n  // serviceWorker/src/modules/stream/kept-sessions.ts\n  var KEPT_MAX_AGE_MS = 10 * 6e4;\n  var KEPT_STALE_MS = 3e4;\n  var KEPT_MAX_CHANNELS = 4;\n  var KEPT_MAX_SESSIONS = 12;\n  var KEPT_MAX_VARIANTS = 12;\n  var KEPT_REFRESH_MS = 6e4;\n  var CHANNEL = /^[a-z0-9_]{1,25}$/;\n  var TYPE = /^[a-z_-]{1,30}(?:[~@][a-z_-]{1,20})?$/;\n  var text = (value, max) => typeof value === "string" && value.length <= max ? value : null;\n  function isPlaylistUrl(value) {\n    if (typeof value !== "string" || value.length > 4e3) return false;\n    try {\n      const url = new URL(value);\n      return url.protocol === "https:" && url.hostname.endsWith(".ttvnw.net") && url.pathname.endsWith(".m3u8");\n    } catch {\n      return false;\n    }\n  }\n  var isChannel = (value) => typeof value === "string" && CHANNEL.test(value);\n  function sanitizeSessions(value, now, maxAge = KEPT_MAX_AGE_MS) {\n    if (!Array.isArray(value)) return [];\n    const out = [];\n    for (const item of value.slice(0, KEPT_MAX_SESSIONS)) {\n      if (!item || typeof item !== "object") continue;\n      const { type, variants, at } = item;\n      if (typeof type !== "string" || !TYPE.test(type) || !Array.isArray(variants)) continue;\n      if (typeof at !== "number" || !Number.isFinite(at) || at > now + 6e4 || now - at > maxAge) continue;\n      const kept = [];\n      for (const v of variants.slice(0, KEPT_MAX_VARIANTS)) {\n        if (!v || typeof v !== "object" || !isPlaylistUrl(v.url)) continue;\n        const bandwidth = v.bandwidth;\n        kept.push({\n          quality: text(v.quality, 60) ?? "",\n          resolution: text(v.resolution, 20) ?? "",\n          codecs: text(v.codecs, 100) ?? "",\n          bandwidth: typeof bandwidth === "number" && Number.isFinite(bandwidth) && bandwidth >= 0 ? bandwidth : 0,\n          url: v.url\n        });\n      }\n      if (kept.length) out.push({ type, variants: kept, at });\n    }\n    return out;\n  }\n  function sanitizeStore(value, now, maxAge = KEPT_MAX_AGE_MS) {\n    if (!value || typeof value !== "object" || Array.isArray(value)) return {};\n    const entries = [];\n    for (const [channel, entry] of Object.entries(value)) {\n      if (!isChannel(channel) || !entry || typeof entry !== "object") continue;\n      const sessions = sanitizeSessions(entry.sessions, now, maxAge);\n      const at = entry.at;\n      if (sessions.length && typeof at === "number" && Number.isFinite(at)) entries.push([channel, { at, sessions }]);\n    }\n    entries.sort(([, a], [, b]) => b.at - a.at);\n    return Object.fromEntries(entries.slice(0, KEPT_MAX_CHANNELS));\n  }\n  var toServer = (session) => new Server({ type: session.type, urlList: session.variants.map((v) => new StreamUrl(v)), sig: true, createdAt: session.at, keptUnread: true });\n  var fromServer = (server, at) => ({\n    type: server.type,\n    variants: server.urlList.slice(0, KEPT_MAX_VARIANTS).map(({ quality, resolution, codecs, bandwidth, url }) => ({ quality, resolution, codecs, bandwidth, url })),\n    at\n  });\n  function newestDate(playlist) {\n    let newest = null;\n    for (const line of playlist.split("\\n")) {\n      if (!line.startsWith("#EXT-X-PROGRAM-DATE-TIME:")) continue;\n      const time = Date.parse(line.slice("#EXT-X-PROGRAM-DATE-TIME:".length).trim());\n      if (Number.isFinite(time) && (newest == null || time > newest)) newest = time;\n    }\n    return newest;\n  }\n  var KeptSessions = class {\n    constructor() {\n      this.store = null;\n      this.adopted = /* @__PURE__ */ new Set();\n      this.kept = /* @__PURE__ */ new WeakSet();\n      this.checked = /* @__PURE__ */ new WeakSet();\n      // per type, this channel\'s last server read without ads and when\n      this.clean = /* @__PURE__ */ new Map();\n      this.told = { signature: "", at: -Infinity };\n      this.isKept = (server) => this.kept.has(server);\n    }\n    setStore(value, now) {\n      this.store = sanitizeStore(value, now);\n    }\n    // the store\'s sessions of `channel` added to its stream, each first among its type\'s servers; once per channel, when\n    // the store is there. Returns how many were added (a session whose URL the stream already has is not)\n    adopt(channel, servers, now) {\n      if (!this.store || this.adopted.has(channel)) return 0;\n      this.adopted.add(channel);\n      const urls = new Set(servers.list.flatMap((server) => server.urlList.map((variant) => variant.url)));\n      let added = 0;\n      for (const session of sanitizeSessions(this.store[channel]?.sessions, now).reverse()) {\n        if (session.variants.some((variant) => urls.has(variant.url))) continue;\n        const server = toServer(session);\n        this.kept.add(server);\n        servers.add(server);\n        added++;\n      }\n      return added;\n    }\n    // a kept server\'s first read: "failed" with no playlist (a failed request), "stale" when its newest segment is\n    // KEPT_STALE_MS or more older than the page\'s newest, else "fresh"; null for any later read and other servers\n    firstRead(server, playlist, pageNewest) {\n      if (!this.kept.has(server) || this.checked.has(server)) return null;\n      this.checked.add(server);\n      server.keptUnread = false;\n      if (playlist == null) return "failed";\n      const newest = newestDate(playlist);\n      return pageNewest != null && newest != null && pageNewest - newest >= KEPT_STALE_MS ? "stale" : "fresh";\n    }\n    readClean(type, server, now) {\n      this.clean.set(type, { server, at: now });\n    }\n    readNotClean(type, server) {\n      if (this.clean.get(type)?.server === server) this.clean.delete(type);\n    }\n    channelChanged() {\n      this.clean.clear();\n      this.told = { signature: "", at: -Infinity };\n    }\n    // what the page is told, per type of `order` then the others: the session read without ads last that the stream still\n    // has, else the type\'s oldest server (the preroll of a session read with ads ends before a new token\'s, B-071), KEPT_MAX_AGE_MS\n    // old at most, when they changed or KEPT_REFRESH_MS after the last time; null otherwise. An empty list is told once,\n    // after a non-empty one\n    report(channel, list, order, now) {\n      const rank = (type) => order.includes(type) ? order.indexOf(type) : order.length;\n      const picked = /* @__PURE__ */ new Map();\n      for (const [type, entry] of this.clean) if (list.includes(entry.server)) picked.set(type, entry);\n      const readClean = new Set(picked.keys());\n      for (const server of list) {\n        if (readClean.has(server.type) || now - server.createdAt > KEPT_MAX_AGE_MS) continue;\n        const other = picked.get(server.type);\n        if (!other || server.createdAt < other.at) picked.set(server.type, { server, at: server.createdAt });\n      }\n      const sessions = [...picked].sort(([a], [b]) => rank(a) - rank(b)).slice(0, KEPT_MAX_SESSIONS).map(([, { server, at }]) => fromServer(server, at));\n      const signature = sessions.map((s) => `${s.type} ${s.variants[0]?.url ?? ""}`).join("\\n");\n      if (signature === this.told.signature && (!sessions.length || now - this.told.at < KEPT_REFRESH_MS)) return null;\n      this.told = { signature, at: now };\n      return { channel, sessions };\n    }\n  };\n\n  // serviceWorker/src/modules/player/archive.ts\n  var ARCHIVE_WINDOW_SEGMENTS = 2;\n  var SEGMENT_TAGS = ["#EXTINF:", "#EXT-X-PROGRAM-DATE-TIME:", "#EXT-X-DISCONTINUITY", "#EXT-X-BYTERANGE:", "#EXT-X-DATERANGE:", "#EXT-X-KEY:", "#EXT-X-GAP", "#EXT-X-BITRATE:"];\n  var MEDIA_SEQUENCE3 = "#EXT-X-MEDIA-SEQUENCE:";\n  var ELAPSED2 = "#EXT-X-TWITCH-ELAPSED-SECS:";\n  function archiveWindow(text2, url, base, next, newest = null, size = ARCHIVE_WINDOW_SEGMENTS) {\n    const header = [];\n    const segments = [];\n    let pending = [];\n    let map = null;\n    let started = false;\n    let elapsed = 0;\n    let duration = 0;\n    for (const raw of text2.split("\\n")) {\n      const line = raw.trim();\n      if (!line || line === "#EXT-X-ENDLIST") continue;\n      if (!line.startsWith("#")) {\n        segments.push({ lines: pending, uri: line, map, elapsed });\n        elapsed += duration;\n        duration = 0;\n        pending = [];\n        started = true;\n        continue;\n      }\n      if (line.startsWith("#EXT-X-MAP:")) {\n        map = line;\n        started = true;\n        continue;\n      }\n      if (!started && line.startsWith(ELAPSED2)) elapsed = Number(line.slice(ELAPSED2.length)) || 0;\n      if (line.startsWith("#EXTINF:")) duration = parseFloat(line.slice("#EXTINF:".length)) || 0;\n      if (SEGMENT_TAGS.some((tag) => line.startsWith(tag))) started = true;\n      (started ? pending : header).push(raw);\n    }\n    if (!segments.length) return null;\n    const last = segments.length - 1;\n    let first = Math.max(0, segments.length - size);\n    if (base != null && newest != null) first = Math.max(0, Math.min(first, newest + 1 - base));\n    const numbering = base ?? next - first;\n    const out = [];\n    let sequenceWritten = false;\n    for (const raw of header) {\n      const line = raw.trim();\n      if (line.startsWith("#EXT-X-PLAYLIST-TYPE:")) continue;\n      if (line.startsWith(MEDIA_SEQUENCE3)) {\n        out.push(`${MEDIA_SEQUENCE3}${numbering + first}`);\n        sequenceWritten = true;\n      } else if (line.startsWith(ELAPSED2)) out.push(`${ELAPSED2}${segments[first].elapsed.toFixed(3)}`);\n      else out.push(raw);\n    }\n    if (!sequenceWritten) out.splice(Math.min(1, out.length), 0, `${MEDIA_SEQUENCE3}${numbering + first}`);\n    let given = null;\n    for (const segment of segments.slice(first)) {\n      if (segment.map && segment.map !== given) {\n        out.push(absoluteMap(segment.map, url));\n        given = segment.map;\n      }\n      out.push(...segment.lines, resolveUri(segment.uri, url));\n    }\n    return { text: out.join("\\n") + "\\n", base: numbering, newest: numbering + last };\n  }\n  var absoluteMap = (line, url) => line.replace(/URI="([^"]*)"/, (_, uri) => `URI="${resolveUri(uri, url)}"`);\n\n  // serviceWorker/src/scope.ts\n  var eventsOn = (context) => context.debug === true || context.diagnostics !== false;\n\n  // serviceWorker/src/modules/player/player.ts\n  var DEFAULT_BACKUP_PLAYER_TYPES = [\n    "site" /* SITE */,\n    "popout" /* POPOUT */,\n    "frontpage" /* FRONTPAGE */,\n    "mobile_web" /* MOBILE_WEB */,\n    "embed" /* EMBED */,\n    "picture-by-picture" /* PICTURE */\n  ];\n  var ANDROID_SITE = `${"site" /* SITE */}@android`;\n  var ANDROID_PICTURE = `${"picture-by-picture" /* PICTURE */}@android`;\n  var ANONYMOUS_AUTOPLAY = `${"autoplay" /* AUTOPLAY */}${ANONYMOUS}`;\n  var HELD_RECHECK_MAX = 4;\n  var HELD_RECHECK_TIMEOUT_MS = 3e3;\n  var STITCH_AGAIN_MAX = 1;\n  var LOW_QUALITY_TYPES = /* @__PURE__ */ new Set(["autoplay" /* AUTOPLAY */, ANONYMOUS_AUTOPLAY, "picture-by-picture" /* PICTURE */, ANDROID_PICTURE]);\n  var CONTAMINATED_MS = 5e3;\n  var BREAK_TOKEN_INTERVAL_MS = 3e4;\n  var BLANK_TTL_MS = 12e4;\n  var PAUSE_PLAY_DELAY_MS = 0;\n  var PREWARM_MS = 6e4;\n  var PENDING_TOKENS_MS = 2e3;\n  var RELEASE_LIVE_SEGMENTS = 2;\n  var BACKUP_FETCH_TIMEOUT_MS = 8e3;\n  var MARKER_LIVE_SEGMENTS = 4;\n  var ARCHIVE_READ_MS = 3e3;\n  var ARCHIVE_STALE_MS = 2e4;\n  var Player = class {\n    constructor(scope) {\n      this.scope = scope;\n      this.integrityToken = "";\n      //the integrity token\n      this.streamList = [];\n      //the list of streams that are currently being played\n      this.actualChannel = "";\n      //the channel\n      this.playingAds = false;\n      //the settings\n      this.quality = "";\n      //the quality of the stream\n      this.freeStream = false;\n      //if the stream is free\n      this.playerVariants = /* @__PURE__ */ new Map();\n      //variant URL (without query) of the player\'s masters\n      this.pinnedType = null;\n      // F-10: type of the last clean backup delivered\n      this.contaminatedUntil = /* @__PURE__ */ new Map();\n      // F-10: type -> time (ms) until which it is skipped\n      this.adTokenAt = /* @__PURE__ */ new Map();\n      // F-61: type -> when its last new token after ads was asked\n      // F-59 (T-863): per full-quality type, the first backup of this break whose playlist had ads: its server and variant,\n      // the newest segment number of its last read without ads (-1: none since its last read with ads), its last read (ms)\n      this.heldBackups = /* @__PURE__ */ new Map();\n      this.blankUris = /* @__PURE__ */ new Map();\n      // F-14: ad URI -> time (ms) of the last poll that listed it\n      this.givingBlank = false;\n      // F-37: the last playlist given lists ad segments answered blank\n      this.blankFetched = 0;\n      // F-37: blank segments the player fetched since the last playlist without them\n      this.passedUris = /* @__PURE__ */ new Map();\n      // F-31: ad URI the player got as an ad -> time (ms) of the last poll that listed it\n      this.lastPrewarm = -Infinity;\n      // F-19: time (ms) of the last prewarm\n      this.pageSequence = null;\n      // F-23: newest live segment of the last page playlist without ads\n      this.sequenceShifts = /* @__PURE__ */ new Map();\n      // F-23: backup variant URL (without query) -> shift, for this break\n      // F-38 (T-849): the live marker\'s time (ms) once the page\'s playlist was released in this break (0: not released), and\n      // the same per backup type\n      this.releaseMark = 0;\n      // F-38: per backup server (F-40 keeps two of a type, each with its own break)\n      this.backupMarks = /* @__PURE__ */ new WeakMap();\n      // F-24, F-28: the last playlist given to the player: where it came from, the newest number given since the last\n      // restart (T-833: the player waits past the last number it had, so a playlist that ends below it does not move it\n      // back) and the newest live segment the player has (T-832: across playlists, the page\'s blanked or merged ones too)\n      this.delivered = null;\n      // F-65 (T-881): what the player downloaded, and whether the stitch marked now was told (stitchMarked)\n      this.stitches = new StitchMarks();\n      this.stitchTold = false;\n      // T-831: the polls take their turns, so what each gives and records follows the order the player asked\n      this.polling = Promise.resolve();\n      // F-30 (T-605): whether the main playlist is in a break Purple blocks right now; the page is told when it changes\n      this.blocking = false;\n      // F-31: the break\'s first playlist with no ad segment left was told to the page (playlistClean)\n      this.cleanTold = false;\n      // F-15 (T-601): pause/play at the edges of a break (E6); with reloadAfterAd, a reload at its end\n      this.adBreak = new AdBreak({\n        pauseAndPlay: () => this.edgePauseAndPlay(),\n        reload: () => this.reload(),\n        reloadAfterAd: () => this.setting?.reloadAfterAd === true\n      });\n      // F-53 (T-854): autoplay first at the break after one only autoplay served\n      this.fastAutoplay = new FastAutoplay();\n      // F-60 (T-865): the backup sessions kept across a page reload; the newest PROGRAM-DATE-TIME of the page\'s last playlist\n      this.kept = new KeptSessions();\n      // F-62 (T-869): the number the archive\'s first segment gets in this break (null: the archive not given in it), and\n      // the archive\'s last playlist read\n      this.archiveBase = null;\n      this.archiveRead = null;\n      this.pageNewest = null;\n      // F-54 (T-855): the player reloaded after polls with only blank segments; when Purple last asked a reload\n      this.earlyReload = new EarlyReload();\n      this.lastReloadAt = -Infinity;\n      this.getQuality = () => this.scope.postMessage({ type: "getQuality" });\n      this.getSettings = () => this.scope.postMessage({ type: "getSettings" });\n      this.pause = () => this.scope.postMessage({ type: "pause" });\n      this.play = () => this.scope.postMessage({ type: "play" });\n      // F-15: the page reloads the player and answers with reloadResult\n      this.reload = () => {\n        this.lastReloadAt = Date.now();\n        this.emit({ type: "reloadRequested" });\n        this.scope.postMessage({ type: "reload" });\n      };\n      // F-19 (T-409): with prewarmBackups (default on since T-410), the page\'s picture-by-picture request, 3 to 14 s before\n      // each stitched midroll (B-044), brings a token and master for the backup types, at most once every PREWARM_MS.\n      // T-410: only the types with no stored master (none yet, or dropped when their backup failed or announced a break)\n      this.prewarmBackups = () => {\n        const stream = this.currentStream();\n        if (this.setting?.prewarmBackups === false || !stream) return;\n        const now = Date.now();\n        if (now - this.lastPrewarm < PREWARM_MS) return;\n        const types = this.backupPlayerTypes().filter((type) => !stream.getStreamByStreamType(type).length);\n        if (!types.length) return;\n        this.lastPrewarm = now;\n        for (const type of types) stream.createStreamAccess(type, this.integrityToken, tokenParams(type).platform);\n        this.emit({ type: "backupsPrewarmed", count: types.length });\n      };\n      // F-22 (T-812): with prewarmAtLoad (default on), the page\'s usher request for a channel brings the same prewarm,\n      // for midrolls announced in the first seconds of a load\n      this.prewarmAtLoad = () => {\n        if (this.setting?.prewarmAtLoad !== false) this.prewarmBackups();\n      };\n      // F-15: a reload the page could not do (no player found) falls back to pause/play (E6)\n      this.onReloadResult = (ok) => {\n        this.emit({ type: "playerReloaded", ok });\n        if (!ok) this.pauseAndPlay();\n      };\n      this.setSettings = (setting) => {\n        this.setting = setting;\n        this.scope.logger("Settings loaded");\n      };\n      this.setIntegrityToken = (integrityToken) => this.integrityToken = integrityToken;\n      this.pauseAndPlay = async () => {\n        this.stitches.restarted();\n        this.pause();\n        const delay = this.pausePlayDelay();\n        if (delay > 0) await new Promise((resolve) => setTimeout(resolve, delay));\n        this.play();\n        this.play();\n      };\n      // F-21 (T-809): E6 at the break edges only with pausePlayOnBreaks (default off since T-809, with F-23 on: its restart\n      // left the player about 1 s of buffer); the reload fallback (F-15) is not one\n      this.edgePauseAndPlay = () => {\n        if (this.setting?.pausePlayOnBreaks !== true) return;\n        this.pauseAndPlay();\n      };\n      // F-18 (T-604): a number of ms from 0 up, else the default\n      this.pausePlayDelay = () => {\n        const value = this.setting?.pausePlayDelayMs;\n        return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : PAUSE_PLAY_DELAY_MS;\n      };\n      this.onStartAds = () => {\n        this.scope.logger("ads started");\n        this.edgePauseAndPlay();\n      };\n      this.onEndAds = () => {\n        this.scope.logger("ads ended");\n        this.edgePauseAndPlay();\n      };\n      this.isAds = (x, allowChange = false) => {\n        const ads = this.hasAds(x);\n        if (!allowChange) return ads;\n        this.adBreak.poll(ads);\n        this.playingAds = ads;\n        return this.playingAds;\n      };\n      // ad segments in the playlist (F-02, F-03); markers over live segments alone (MARKED_LIVE) are not ads here\n      this.hasAds = (x) => detectAds(x ?? "").class === "SSAI" /* SSAI */;\n      this.currentStream = (channel = this.actualChannel) => {\n        return this.streamList?.find((x) => x.channelName === channel);\n      };\n      // F-65: a request of the player\n      this.asked = (url) => {\n        this.withMarks(() => this.stitches.downloaded(url));\n      };\n      // F-37 (T-841, #114): the blank segment holds no media, and after a break whose ad segments the player fetched blank\n      // its audio went on where it was while its video went on 40 s further (the hole of the break): the two tracks had no\n      // moment in common and the playhead stood for minutes with 32 s buffered (Firefox 161, a TS channel, 2026-11-27;\n      // Brave\'s scriptlet reloads the player after it gave blank segments). With restartAfterBlank (default on), the first\n      // playlist without blank segments after the player fetched some restarts it, E6\'s pause and play, unless F-24 or\n      // F-28 just did. A blank segment asked after that playlist (a request on its way) is not counted\n      this.blankAnswered = () => {\n        if (this.givingBlank) this.blankFetched++;\n      };\n      // F-20 (T-811): with stripAdMarkers (default on), a playlist Purple delivers with blanked ad segments or an announced\n      // break loses the ad\'s DATERANGE lines, which the page\'s ad UI starts from\n      this.adMarkers = (text2) => this.setting?.stripAdMarkers === false ? text2 : stripAdDateranges(text2);\n      // F-62: at the page\'s usher request, the channel\'s live archive is looked up for the breaks to come\n      this.lookUpArchive = () => {\n        if (this.setting?.archiveFallback === false) return;\n        this.currentStream()?.findArchive(this.integrityToken);\n      };\n      // F-41: the page\'s GQL requests carry the viewer\'s Authorization (F-05). Logged out, twitch.tv\'s PlaybackAccessToken\n      // request carries `Authorization: undefined` (T-859): only a value with a token after its scheme is a login\n      this.loggedIn = () => Object.entries(this.scope.gqlHeaders ?? {}).some(([name, value]) => name.toLowerCase() === "authorization" && isLogin(value));\n      // F-60 (T-865): with keepBackupSessions (default on), the page\'s kept sessions (KeptStore) arrive at the worker\'s\n      // start; the current channel\'s are added to its stream\n      this.setKeptSessions = (value) => {\n        if (this.setting?.keepBackupSessions === false) return;\n        this.kept.setStore(value, Date.now());\n        this.adoptKept();\n      };\n      // T-407: the variant of the player\'s master a media playlist URL belongs to; else the quality the player reported\n      this.variantTarget = (url) => this.playerVariants.get(withoutQuery(url))?.variant ?? { quality: this.quality };\n      this.isPlayerPlaylist = (url) => this.playerVariants.has(withoutQuery(url));\n      // F-14: an ad URI listed by a poll in the last BLANK_TTL_MS, answered with the blank segment instead of Twitch\'s\n      this.isBlankSegment = (url) => {\n        const at = this.blankUris.get(url);\n        return at != null && Date.now() - at <= BLANK_TTL_MS;\n      };\n    }\n    // some ads are not in the principal stream\n    freeStreamChanged(x) {\n      this.scope.logger("freeStreamChanged:", x);\n      if (this.freeStream != x) this.edgePauseAndPlay();\n      this.freeStream = x;\n    }\n    isWhitelist() {\n      return this.setting?.whitelist?.includes(this.actualChannel) || false;\n    }\n    // `url`: the media playlist\'s URL, to resolve relative segment URIs (T-502)\n    // T-831: a poll starts after the one before it has given its playlist (or after POLL_TURN_MS, if that one hangs), so\n    // two polls never give the player their playlists out of order or record each other\'s source\n    async onFetch(text2, url = "") {\n      const before = this.polling;\n      const turn = (async () => {\n        await this.waitFor(before);\n        const given = await this.playlistFor(text2, url);\n        const { marked, tooMany } = this.markStitch(given, text2, url);\n        const restarted = this.followSequence(given, marked != null, tooMany);\n        this.afterBlank(given, restarted);\n        if (given.adsLeft) this.notePassedAds(given.adsLeft.text, url, given.adsLeft.indexes);\n        this.noteClean(given);\n        this.reportKept();\n        const out = this.forPlayer(marked != null && !restarted ? marked : given.text);\n        this.withMarks(() => this.stitches.given(out, url));\n        return out;\n      })();\n      this.polling = turn.catch(() => {\n      });\n      return turn;\n    }\n    // F-49, F-50 (T-853): the client-side ad slot\'s DATERANGE out (stripAdSlotMarkers, default on), the ad\'s URLs and\n    // verifications emptied (scrubAdUrls, default on), on every playlist given to the player but a whitelisted channel\'s\n    forPlayer(text2) {\n      if (!this.currentStream() || this.isWhitelist()) return text2;\n      try {\n        return scrubAdMarkup(text2, { slots: this.setting?.stripAdSlotMarkers !== false, urls: this.setting?.scrubAdUrls !== false });\n      } catch {\n        return text2;\n      }\n    }\n    async waitFor(poll) {\n      let timer;\n      await Promise.race([poll, new Promise((resolve) => timer = setTimeout(resolve, POLL_TURN_MS))]);\n      clearTimeout(timer);\n    }\n    // F-65 (T-881): with markStitches (default on), the playlist with an EXT-X-DISCONTINUITY where the player goes on in\n    // a flow that numbers the stream differently (stitch-marks.ts), told once per stitch; null when there is nothing to\n    // mark. A playlist that goes out as Twitch sent it is never marked (rule 3): F-28 restarts the player there.\n    // `tooMany`: the live segments again when they are over STITCH_AGAIN_MAX, for a restart (F-28, unless it is off)\n    markStitch(given, sent, url) {\n      const marked = given.text === sent ? null : this.withMarks(() => this.stitches.mark(given.text, url));\n      const tooMany = marked && marked.again > STITCH_AGAIN_MAX && this.setting?.restartOnRepeat !== false ? marked.again : 0;\n      if (!marked || tooMany) {\n        this.stitchTold = false;\n        return { marked: null, tooMany };\n      }\n      if (!this.stitchTold) this.emit({ type: "stitchMarked", count: marked.again });\n      this.stitchTold = true;\n      return { marked: marked.text, tooMany: 0 };\n    }\n    // F-65: nothing with the setting off; a failure of the marks leaves the playlist and the request as they are (rule 5)\n    withMarks(use) {\n      if (this.setting?.markStitches === false) return null;\n      try {\n        return use();\n      } catch (e) {\n        this.scope.logger(e);\n        return null;\n      }\n    }\n    // F-24 (T-818): the player asks for the number after the last segment it fetched. When the playlist it gets now comes\n    // from another source than the last one and lists nothing up to that one\'s newest number (after a pre-roll the\n    // page\'s playlist numbers from 0, B-029, while the backups number from the live sequence), it would wait for numbers\n    // that do not come: with restartOnSequenceBack (default on) it is restarted, E6\'s pause and play, once\n    // F-28 (T-826): when the playlist lists a live segment the player already has under the number after the last one\n    // the player has (the page\'s playlist numbers the stream further ahead after a stitched midroll, B-054, and comes\n    // back untouched at the end of the break), the player would fetch it again: it writes its audio over itself and\n    // appends its video again, so the picture falls behind the sound by the segments fetched again. With restartOnRepeat\n    // (default on) it is restarted, E6\'s pause and play, so it starts over on that playlist\n    // T-832: the newest live segment the player has is kept across the page\'s playlists blanked or merged (they list none\n    // at their newest number): at the end of a break whose last playlists were the page\'s, the page\'s playlist comes back\n    // numbering the stream further ahead and lists live segments the player has\n    // T-833: the player asks for the number after the last one it had, also when a playlist ends below it (a backup\'s\n    // playlist from a node behind, B-048): the newest number given is kept until a restart, and a playlist adds to the\n    // live segments the player has only with the numbers past it\n    // F-65: a `marked` playlist needs no F-28, and the live segments the player has are counted from it again; `tooMany`\n    // live segments again by what the player downloaded restart it also when the playlists given do not show them\n    followSequence(given, marked = false, tooMany = 0) {\n      const newest = newestNumber(given.text);\n      if (newest == null) return false;\n      const previous = this.delivered;\n      const found = previous ? this.restartFor(previous, given, newest) : null;\n      const again = previous && tooMany ? { event: "segmentRepeat", count: tooMany, log: "segment again", numbers: [previous.newest, "->", newest] } : null;\n      const restart = found && found.event !== "segmentRepeat" ? found : marked ? null : again ?? found;\n      const after = !previous || restart ? null : previous.newest;\n      const own = marked ? liveNumberAt(given.text, newest) : given.newestLive ? given.newestLive(after) : after == null || newest > after ? liveNumberAt(given.text, newest) : null;\n      const carried = !previous || restart || marked || previous.newestLive == null ? own : own == null ? previous.newestLive : Math.max(previous.newestLive, own);\n      this.delivered = { source: given.source, newest: after == null ? newest : Math.max(after, newest), newestLive: carried };\n      if (!restart) return false;\n      this.scope.logger(restart.log, ...restart.numbers);\n      this.emit({ type: restart.event, count: restart.count });\n      this.pauseAndPlay();\n      return true;\n    }\n    afterBlank(given, restarted) {\n      if (given.blank) {\n        this.givingBlank = true;\n        return;\n      }\n      this.givingBlank = false;\n      const fetched = this.blankFetched;\n      this.blankFetched = 0;\n      if (!fetched || restarted || this.setting?.restartAfterBlank === false) return;\n      this.scope.logger("restart after blank segments:", fetched);\n      this.emit({ type: "blankRestart", count: fetched });\n      this.pauseAndPlay();\n    }\n    restartFor(previous, given, newest) {\n      if (previous.source !== given.source && (previous.source === ARCHIVE_SOURCE || given.source === ARCHIVE_SOURCE) && this.setting?.archiveRestart !== false) {\n        const into = given.source === ARCHIVE_SOURCE;\n        return { event: "archiveRestart", count: into ? 1 : 0, log: into ? "archive: restart into it" : "archive: restart out of it", numbers: [previous.newest, "->", newest] };\n      }\n      if (previous.source !== given.source && newest < previous.newest && this.setting?.restartOnSequenceBack !== false) {\n        return { event: "sequenceRestart", count: previous.newest - newest, log: "sequence back", numbers: [previous.newest, "->", newest] };\n      }\n      if (this.setting?.restartOnRepeat === false || previous.newestLive == null) return null;\n      const next = liveNumberAt(given.text, previous.newest + 1);\n      if (next == null || next > previous.newestLive) return null;\n      return { event: "segmentRepeat", count: previous.newestLive - next + 1, log: "segment again", numbers: [previous.newestLive, "->", next] };\n    }\n    async playlistFor(text2, url) {\n      if (!this.currentStream()) return { ...fromPage(text2), adsLeft: { text: text2 } };\n      this.pageNewest = newestDate(text2) ?? this.pageNewest;\n      if (this.isWhitelist()) {\n        this.emit({ type: "whitelisted" });\n        this.setBlocking(false);\n        return fromPage(text2);\n      }\n      if (detectAds(text2).class === "MARKED_LIVE" /* MARKED_LIVE */) {\n        this.setBlocking(this.setting?.blockCsai !== false, () => this.breakInfo(text2, url, text2.split("\\n").some((line) => isStitchedMarker(line.trim())) ? "stitched" : "csai"));\n        this.pageSequence = sequenceReference(text2) ?? this.pageSequence;\n        if (this.setting?.stripFallback === false) return fromPage(text2);\n        const announced = blankAds(text2, [], url);\n        if (!announced.uris.length) return fromPage(text2);\n        this.listBlank(announced.uris, announced.uris.length);\n        return { ...fromPage(this.adMarkers(announced.text)), blank: true };\n      }\n      const released = this.releaseHeld(text2, url);\n      if (released) {\n        this.earlyReload.fed();\n        return released;\n      }\n      const ads = this.hasAds(text2);\n      const over = ads && this.setting?.liveMarkerBreakEnd !== false && liveMarkerOver(text2, MARKER_LIVE_SEGMENTS);\n      this.adBreak.poll(ads && !over, this.releaseMark > 0);\n      this.playingAds = ads && !over;\n      if (!ads) {\n        this.setBlocking(false);\n        this.scope.logger("Stream is free");\n        this.pageSequence = sequenceReference(text2) ?? this.pageSequence;\n        this.breakOver();\n        return fromPage(text2);\n      }\n      if (over) {\n        this.setBlocking(false);\n      } else {\n        this.setBlocking(true, () => this.breakInfo(text2, url, "stitched"));\n        this.emit({ type: "adDetected" });\n      }\n      const dump = [];\n      let behind = null;\n      const target = this.variantTarget(url);\n      const ordered = this.fastAutoplay.order(this.backupPlayerTypes(), this.setting?.fastAutoplayFirst !== false && this.setting?.lowQualityFallback !== false);\n      const types = ordered.filter((type) => (this.contaminatedUntil.get(type) ?? 0) <= Date.now());\n      for (const type of ordered) if (!types.includes(type)) this.fastAutoplay.hadAds(type);\n      let notAds = false;\n      if (this.setting?.awaitPendingTokens !== false) {\n        const stream = this.currentStream();\n        if (stream) await stream.waitForPending(types.filter((type) => !stream.getStreamByStreamType(type).length), PENDING_TOKENS_MS);\n      }\n      const rounds = this.setting?.parallelBackupFetch === false ? types.map((type) => [type]) : [types.slice(0, 1), types.slice(1)];\n      const read2 = [];\n      for (const round of rounds) {\n        const backups = await Promise.all(round.map((type) => this.fetchm3u8ByStreamType(type, target)));\n        round.forEach((type, i) => this.noteBackup(type, backups[i], dump));\n        for (const [i, type] of round.entries()) {\n          const backup = backups[i];\n          if (backup.dump.length || backup.status != null) read2.push(type);\n          if (!backup.data) {\n            this.tried(type, backup.contaminated ? "ads" : backup.status != null ? "status" : "noMaster", backup.status);\n            if (backup.contaminated) this.fastAutoplay.hadAds(type);\n            else notAds = true;\n            continue;\n          }\n          const source = withoutQuery(backup.variant?.url ?? type);\n          const aligned = this.alignSequence(backup.data, backup.variant, text2);\n          if (this.listsNothingNew(aligned, source)) {\n            this.emit({ type: "backupBehind", playerType: type });\n            this.tried(type, "behind");\n            behind ??= { type, variant: backup.variant, text: aligned, source };\n            continue;\n          }\n          this.tried(type, "clean");\n          return this.useBackup(type, backup.variant, aligned, source);\n        }\n      }\n      if (behind) return this.useBackup(behind.type, behind.variant, behind.text, behind.source);\n      const held = await this.recheckHeld(read2);\n      if (held) {\n        const source = withoutQuery(held.variant.url);\n        const aligned = this.alignSequence(held.text, held.variant, text2);\n        if (!this.listsNothingNew(aligned, source)) {\n          this.emit({ type: "heldBackupServed", playerType: held.type });\n          this.tried(held.type, "clean");\n          return this.useBackup(held.type, held.variant, aligned, source);\n        }\n        this.emit({ type: "backupBehind", playerType: held.type });\n        this.tried(held.type, "behind");\n      }\n      const archive = await this.archiveFor(text2, target);\n      if (archive) return archive;\n      if (dump?.length) {\n        this.freeStreamChanged(true);\n      } else {\n        this.freeStreamChanged(false);\n      }\n      const merged = mergeWithBackups([text2, ...dump], this.setting?.alignByLiveSequence !== false);\n      if (merged.replaced) this.emit({ type: "segmentsReplaced", count: merged.replaced });\n      const content = (after) => newestLiveContent(text2, detectAds(text2).adSegments, merged.remaining, after);\n      const adsLeft = { text: merged.text, indexes: merged.remaining };\n      if (!merged.remaining.length || this.setting?.stripFallback === false) return { ...fromPage(merged.text, content), adsLeft };\n      const blanked = blankAds(merged.text, merged.remaining, url);\n      this.listBlank(blanked.uris, blanked.segments);\n      this.reloadIfOnlyBlank(merged.text, merged.remaining.length, text2, !notAds);\n      return { ...fromPage(this.adMarkers(blanked.text), content), adsLeft, blank: true };\n    }\n    // F-38 (T-849): the page\'s playlist without the ad block Twitch holds after the break\'s stitched ads (early-release.ts):\n    // the player gets the live segments 26 s sooner (median, B-066) instead of backups or blank segments. The ad segments\n    // dropped are answered blank if the player asks for them. F-39: with liveMarkerBreakEnd (default on) the break\'s state\n    // ends at the first such poll; the reload of F-15 is skipped for a released break, as the reference script\'s\n    // EarlyReleaseSkipReload.\n    // Later polls of the break are released too while no new stitched ad starts, also once the marker left the window.\n    // T-879: a stitched ad that starts after the mark is another break. When breaks follow each other before Twitch drops\n    // the block of the one before, no playlist is without ads between them, and the shifts of F-23 kept from an earlier\n    // break numbered the backup behind the page: the player went past a live segment, or got some again\n    releaseHeld(text2, url) {\n      if (this.setting?.earlyAdRelease === false) return null;\n      if (this.releaseMark && stitchedAdAfter(text2, this.releaseMark)) this.breakOver();\n      const release = releaseHeldAds(text2, RELEASE_LIVE_SEGMENTS, this.releaseMark);\n      if (!release) return null;\n      const first = !this.releaseMark;\n      this.releaseMark = release.mark;\n      this.listBlank(release.held.map((uri) => resolveUri(uri, url)), 0);\n      const ends = this.setting?.liveMarkerBreakEnd !== false;\n      this.adBreak.poll(!ends, true);\n      this.playingAds = !ends;\n      if (ends) this.setBlocking(false);\n      else this.setBlocking(true, () => this.breakInfo(text2, url, "stitched"));\n      this.pageSequence = sequenceReference(release.text) ?? this.pageSequence;\n      if (first) {\n        this.sequenceShifts.clear();\n        this.scope.logger("early release:", release.dropped, "segments,", release.seconds, "s");\n        this.emit({ type: "earlyRelease", count: release.dropped });\n      }\n      return fromPage(release.text);\n    }\n    // what a break keeps for its own polls goes: at a playlist without ads, or at the ads of another break (T-879)\n    breakOver() {\n      this.freeStream = false;\n      this.sequenceShifts.clear();\n      this.releaseMark = 0;\n      this.heldBackups.clear();\n      this.backupMarks = /* @__PURE__ */ new WeakMap();\n      this.fastAutoplay.breakOver();\n      this.earlyReload.breakOver();\n      this.archiveBase = null;\n    }\n    // F-38 (T-849): a backup whose own stitched ads are over, without its held block, when that leaves it clean; per\n    // server, later polls of the break too while no new stitched ad starts\n    releaseBackup(type, server, text2) {\n      if (this.setting?.earlyAdRelease === false) return null;\n      const mark = this.backupMarks.get(server) ?? 0;\n      const release = releaseHeldAds(text2, RELEASE_LIVE_SEGMENTS, mark);\n      if (!release || !isCleanBackup(release.text)) return null;\n      this.backupMarks.set(server, release.mark);\n      if (!mark) this.emit({ type: "backupReleased", playerType: type, count: release.dropped });\n      return release.text;\n    }\n    // F-59 (T-863): with recheckHeldBackups (default on), when no type gave a clean backup at a poll, the held backups of\n    // the types not read at it are read again on the playlist they already have: no token request, so no new viewer\n    // session for Twitch to give its own ad. HELD_RECHECK_MAX at most, at once, HELD_RECHECK_TIMEOUT_MS each; one with a\n    // read without ads first, then the one read longest ago. A backup is served after two reads in a row without ads\n    // (F-38\'s release counts) whose newest segment moved, so a cached answer cannot select it; a failed read drops it.\n    // Served, its type is no longer left out by F-10 and its server is its type\'s first, so the next polls read it first\n    // (F-10 pins it). The reference script\'s held-session recheck, reimplemented\n    async recheckHeld(read2) {\n      if (this.setting?.recheckHeldBackups === false || !this.heldBackups.size) return null;\n      const candidates = [...this.heldBackups].filter(([type]) => !read2.includes(type)).sort(([, a], [, b]) => Number(b.cleanNumber >= 0) - Number(a.cleanNumber >= 0) || a.lookedAt - b.lookedAt).slice(0, HELD_RECHECK_MAX);\n      if (!candidates.length) return null;\n      const looks = await Promise.all(candidates.map(async ([type, held]) => ({ type, held, text: await this.readHeld(type, held.variant) })));\n      this.emit({ type: "heldRecheck", count: looks.length });\n      let selected = null;\n      for (const { type, held, text: text2 } of looks) {\n        held.lookedAt = Date.now();\n        if (text2 == null) {\n          this.heldBackups.delete(type);\n          continue;\n        }\n        const usable = isCleanBackup(text2) ? text2 : this.releaseBackup(type, held.server, text2);\n        if (!usable) {\n          held.cleanNumber = -1;\n          continue;\n        }\n        const newest = newestNumber(text2);\n        if (selected || newest == null) continue;\n        if (held.cleanNumber >= 0 && newest > held.cleanNumber) selected = { type, server: held.server, variant: held.variant, text: usable };\n        else held.cleanNumber = newest;\n      }\n      if (!selected) return null;\n      this.heldBackups.delete(selected.type);\n      this.contaminatedUntil.delete(selected.type);\n      this.kept.readClean(selected.type, selected.server, Date.now());\n      const stream = this.currentStream();\n      if (stream) {\n        stream.removeServer(selected.server);\n        stream.serverList.unshift(selected.server);\n      }\n      return selected;\n    }\n    // F-59: one held backup\'s playlist, null when its request fails or takes over HELD_RECHECK_TIMEOUT_MS\n    async readHeld(type, variant) {\n      const abort = typeof AbortController === "function" ? new AbortController() : null;\n      const timer = abort ? setTimeout(() => abort.abort(), HELD_RECHECK_TIMEOUT_MS) : void 0;\n      try {\n        const response = await (abort ? this.scope.request(variant.url, { signal: abort.signal }) : this.scope.request(variant.url));\n        if (!response.ok) {\n          this.emit({ type: "requestFailed", what: "playlist", status: response.status, playerType: type });\n          return null;\n        }\n        return await response.text();\n      } catch (e) {\n        this.scope.logger(e);\n        this.emit({ type: "requestFailed", what: "playlist", status: 0, playerType: type });\n        return null;\n      } finally {\n        clearTimeout(timer);\n      }\n    }\n    // F-59: a full-quality type\'s first backup of the break with ads is kept for recheckHeld; a later read of the same one\n    // with ads starts its count of reads without ads again\n    noteHeld(type, server, variant) {\n      if (this.setting?.recheckHeldBackups === false || LOW_QUALITY_TYPES.has(type)) return;\n      const held = this.heldBackups.get(type);\n      if (!held) this.heldBackups.set(type, { server, variant, cleanNumber: -1, lookedAt: Date.now() });\n      else if (held.server === server) Object.assign(held, { variant, cleanNumber: -1, lookedAt: Date.now() });\n    }\n    // F-09, F-10: what one type\'s answer leaves for the next polls: a new token when it gave no clean backup, the type\n    // left out for CONTAMINATED_MS when its backups had ads; its playlists for the merge (E5).\n    // F-40 (T-848): with holdBackupTokens (default on), the new token is added next to the type\'s first master instead of\n    // replacing it: the token asked before the break gets out of its ad sooner than the ones asked inside it (B-062, B-065:\n    // 809 tokens at 11 breaks listed ad segments from their first answer), when F-38 can release it, while each new token\n    // still brings the live segments before its own ad for the merge (B-012, E5). A type has two masters at most.\n    // The reference script holds its backup instead of asking new tokens; Purple\'s merge needs the new ones\n    // (L2-15)\n    noteBackup(type, backup, dump) {\n      const hold = this.setting?.holdBackupTokens !== false;\n      if (!backup.data && this.wantsToken(type, backup.contaminated)) this.currentStream().createStreamAccess(type, this.integrityToken, tokenParams(type).platform, hold);\n      if (backup.dump) dump.push(...backup.dump);\n      if (backup.contaminated && !backup.data) this.contaminatedUntil.set(type, Date.now() + CONTAMINATED_MS);\n    }\n    // F-61 (T-866): with breakTokenIntervalMs (default BREAK_TOKEN_INTERVAL_MS, 0: off), a type whose backups listed ads\n    // gets a new token at most once in that time; until then its masters are read again (F-10\'s 5 s apart, F-59). A token\n    // asked inside a break lists ads (B-068: 0 of 442 logged out; T-867: tokens asked at a midroll\'s start listed ads\n    // until the page\'s ended), and L2-23\'s midroll with no clean backup took 451 tokens in 227 s with one per poll.\n    // A type with no master or whose playlist failed still gets one at once. With holdBackupTokens off every master with\n    // ads goes (F-40), so the type has none left to read and gets a token at once too.\n    wantsToken(type, ads) {\n      const value = this.setting?.breakTokenIntervalMs;\n      const interval = typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : BREAK_TOKEN_INTERVAL_MS;\n      if (!ads || interval === 0 || this.setting?.holdBackupTokens === false) return true;\n      const last = this.adTokenAt.get(type);\n      if (last != null && Date.now() - last < interval) return false;\n      this.adTokenAt.set(type, Date.now());\n      return true;\n    }\n    // F-54 (T-855): with earlyReloadPolls (default 3), the player is reloaded after that many polls in a row whose playlist\n    // lists only blank segments, unless every backup type had ads (early-reload.ts)\n    reloadIfOnlyBlank(given, blanks, text2, allAds) {\n      const value = this.setting?.earlyReloadPolls;\n      const threshold = typeof value === "number" && Number.isFinite(value) ? value : EARLY_RELOAD_POLLS;\n      const segments = given.split("\\n").filter((line) => line.startsWith("#EXTINF")).length;\n      const reload = this.earlyReload.poll({ allBlank: segments > 0 && blanks >= segments, allAds, pods: podLength(text2), threshold, lastReloadAt: this.lastReloadAt, now: Date.now() });\n      if (!reload) return;\n      this.emit({ type: "earlyReload" });\n      this.reload();\n    }\n    // F-62 (T-869): with archiveFallback (default on), when no backup serves a poll of a break without ads, the channel\'s\n    // live archive (archive.ts): its variant by F-11, its newest segments numbered after the player\'s last number. The\n    // archive is looked up at the page\'s usher request (lookUpArchive) and again here when none is known (for the next\n    // polls). An archive whose playlist lists ads (none seen) is not given; one whose playlist is gone is dropped.\n    async archiveFor(page, target) {\n      if (this.setting?.archiveFallback === false) return null;\n      const stream = this.currentStream();\n      if (!stream) return null;\n      const archive = stream.archive;\n      if (!archive) {\n        stream.findArchive(this.integrityToken);\n        return null;\n      }\n      const variant = archive.pick(target);\n      if (!variant) return null;\n      const text2 = await this.readArchive(variant.url);\n      if (text2 === "gone") {\n        stream.dropArchive();\n        return null;\n      }\n      if (!text2 || !isCleanBackup(text2)) return null;\n      const first = this.archiveBase == null;\n      const next = (this.delivered?.newest ?? (sequenceReference(page)?.sequence ?? 0) - 1) + 1;\n      const window3 = archiveWindow(text2, variant.url, this.archiveBase, next, this.delivered?.source === ARCHIVE_SOURCE ? this.delivered.newest : null);\n      if (!window3) return null;\n      this.archiveBase = window3.base;\n      if (first) this.emit({ type: "archiveUsed", quality: variant.quality });\n      return { text: window3.text, source: ARCHIVE_SOURCE };\n    }\n    // F-62: the archive\'s media playlist; read again ARCHIVE_READ_MS after the last read (the player polls every 2 s, the\n    // archive adds a segment every 10 s); a failed read gives the last one for ARCHIVE_STALE_MS; 403, 404 and 410: "gone"\n    async readArchive(url) {\n      const now = Date.now();\n      const last = this.archiveRead?.url === url ? this.archiveRead : null;\n      if (last && now - last.at < ARCHIVE_READ_MS) return last.text;\n      const stale = last && now - last.at < ARCHIVE_STALE_MS ? last.text : null;\n      const abort = typeof AbortController === "function" ? new AbortController() : null;\n      const timer = abort ? setTimeout(() => abort.abort(), BACKUP_FETCH_TIMEOUT_MS) : void 0;\n      try {\n        const response = await (abort ? this.scope.request(url, { signal: abort.signal }) : this.scope.request(url));\n        if (response.status === 403 || response.status === 404 || response.status === 410) return "gone";\n        if (!response.ok) return stale;\n        const text2 = await response.text();\n        this.archiveRead = { url, text: text2, at: now };\n        return text2;\n      } catch (e) {\n        this.scope.logger(e);\n        return stale;\n      } finally {\n        clearTimeout(timer);\n      }\n    }\n    useBackup(type, variant, text2, source) {\n      if (type !== "autoplay" /* AUTOPLAY */ && type !== "picture-by-picture" /* PICTURE */ && type !== ANONYMOUS_AUTOPLAY) this.pinnedType = type;\n      this.emit({ type: "backupUsed", playerType: type, quality: variant?.quality });\n      this.fastAutoplay.servedType(type);\n      this.earlyReload.fed();\n      return { text: text2, source };\n    }\n    // F-25 (T-820): with skipBackupBehind (default on), a playlist from another source than the last one given to the\n    // player whose newest number is not past the newest given (T-833: kept across a playlist that ended below it): the\n    // player would wait for it to move (a backup token asked a\n    // moment before was behind in time, soak j: 2 s still)\n    listsNothingNew(text2, source) {\n      if (this.setting?.skipBackupBehind === false || !this.delivered || this.delivered.source === source) return false;\n      const newest = newestNumber(text2);\n      return newest != null && newest <= this.delivered.newest;\n    }\n    // F-23 (T-817): with alignBackupSequence (default on), a backup replacing the page\'s playlist gets the numbers the page\'s playlist\n    // gives the same segment, from its last poll without ads (else the live segments before the ads of this one): by live\n    // number with alignByLiveSequence (F-27, T-826, default on), else by date-time. The shift is kept per backup variant\n    // for the break, so its numbers do not move between polls.\n    alignSequence(backup, variant, main) {\n      if (this.setting?.alignBackupSequence === false) return backup;\n      const key = withoutQuery(variant?.url ?? "");\n      let shift = this.sequenceShifts.get(key);\n      if (shift == null) {\n        const reference = this.pageSequence ?? sequenceReference(main, true);\n        const computed = reference ? sequenceShift(backup, reference, this.setting?.alignByLiveSequence !== false) : null;\n        if (computed == null) return backup;\n        shift = computed;\n        this.sequenceShifts.set(key, shift);\n        if (shift) this.emit({ type: "sequenceShifted", count: shift });\n      }\n      return shiftSequence(backup, shift);\n    }\n    // F-09: the setting\'s list (default: DEFAULT_BACKUP_PLAYER_TYPES); autoplay only with lowQualityFallback (default on), last.\n    // F-35: the android types between them.\n    // F-10: with pinBackupPlayerType (default on), the type of the last clean backup goes first.\n    // `roll` (F-42): the break\'s; "load" for the tokens asked at a load (F-22), before any break is known\n    backupPlayerTypes() {\n      const custom = Array.isArray(this.setting?.backupPlayerTypes);\n      const types = (this.setting?.backupPlayerTypes ?? DEFAULT_BACKUP_PLAYER_TYPES).filter((type) => type !== "autoplay" /* AUTOPLAY */ && type !== ANONYMOUS_AUTOPLAY);\n      if (this.setting?.homeBackups !== false && !custom) types.splice(types.indexOf("site" /* SITE */) + 1, 0, ...HOME_BACKUP_TYPES);\n      if (this.setting?.androidBackups !== false) {\n        if (!types.includes(ANDROID_SITE)) {\n          const picture = types.indexOf("picture-by-picture" /* PICTURE */);\n          types.splice(picture < 0 ? types.length : picture, 0, ANDROID_SITE);\n        }\n        if (!types.includes(ANDROID_PICTURE)) types.push(ANDROID_PICTURE);\n      }\n      const pinned = this.setting?.pinBackupPlayerType !== false && this.pinnedType && types.includes(this.pinnedType) ? this.pinnedType : null;\n      const ordered = pinned ? [pinned, ...types.filter((type) => type !== pinned)] : types;\n      if (this.setting?.lowQualityFallback === false) return ordered;\n      const anonymous = this.setting?.anonymousAutoplay !== false && this.loggedIn() ? [ANONYMOUS_AUTOPLAY] : [];\n      return [...ordered, ...anonymous, "autoplay" /* AUTOPLAY */];\n    }\n    // `status` (F-31): the HTTP status of the last playlist request that failed, 0 for a network error\n    async fetchm3u8ByStreamType(accessType, target = { quality: this.quality }) {\n      let dump = [];\n      let data = "";\n      let contaminated = false;\n      let variant;\n      let status;\n      let servers = this.currentStream().getStreamByStreamType(accessType);\n      for (const server of servers) {\n        const streamUrl = server.pick(target);\n        let text2;\n        try {\n          if (!streamUrl) throw new Error("Stream Type: " + accessType + " - no variant");\n          const abort = this.setting?.backupFetchTimeout !== false && typeof AbortController === "function" ? new AbortController() : null;\n          const timer = abort ? setTimeout(() => abort.abort(), BACKUP_FETCH_TIMEOUT_MS) : void 0;\n          try {\n            let response;\n            try {\n              response = await (abort ? this.scope.request(streamUrl.url, { signal: abort.signal }) : this.scope.request(streamUrl.url));\n            } catch (e) {\n              status = 0;\n              this.emit({ type: "requestFailed", what: "playlist", status: 0, playerType: accessType });\n              throw e;\n            }\n            if (!response.ok) {\n              status = response.status;\n              this.emit({ type: "requestFailed", what: "playlist", status: response.status, playerType: accessType });\n              throw new Error("Stream Type: " + accessType + " - status " + response.status);\n            }\n            text2 = await response.text();\n          } finally {\n            clearTimeout(timer);\n          }\n        } catch (e) {\n          this.scope.logger(e);\n          this.keptRead(accessType, server, null);\n          this.kept.readNotClean(accessType, server);\n          this.currentStream().removeServer(server);\n          continue;\n        }\n        if (this.keptRead(accessType, server, text2) === "stale") {\n          this.kept.readNotClean(accessType, server);\n          this.currentStream().removeServer(server);\n          continue;\n        }\n        dump.push(text2);\n        const released = isCleanBackup(text2) ? null : this.releaseBackup(accessType, server, text2);\n        if (released) {\n          data = released;\n          variant = streamUrl;\n          this.kept.readClean(accessType, server, Date.now());\n          this.scope.logger("Stream Type: " + accessType + " - released");\n          break;\n        }\n        if (!isCleanBackup(text2)) {\n          this.scope.logger("Stream Type: " + accessType + (this.isAds(text2) ? " - Ads found" : " - Break announced"));\n          this.kept.readNotClean(accessType, server);\n          if (streamUrl) this.noteHeld(accessType, server, streamUrl);\n          if (this.setting?.holdBackupTokens === false || server !== servers[0]) this.currentStream().removeServer(server);\n          contaminated = true;\n          continue;\n        } else {\n          data = text2;\n          variant = streamUrl;\n          this.kept.readClean(accessType, server, Date.now());\n          this.scope.logger("Stream Type: " + accessType + " - Free Stream");\n          break;\n        }\n      }\n      return { data, dump, contaminated, variant, status };\n    }\n    // F-60: a kept session\'s first read, told to the page (keptSessionRead)\n    keptRead(type, server, text2) {\n      const read2 = this.kept.firstRead(server, text2, this.pageNewest);\n      if (read2) this.emit({ type: "keptSessionRead", playerType: type, kept: read2 === "fresh" ? isCleanBackup(text2 ?? "") ? "clean" : "ads" : read2 });\n      return read2;\n    }\n    // F-60: each kept session of the channel becomes its type\'s first server, before F-22\'s tokens at the load (which\n    // skip the types that have one)\n    adoptKept() {\n      const stream = this.currentStream();\n      if (this.setting?.keepBackupSessions === false || !stream) return;\n      const count = this.kept.adopt(this.actualChannel, { list: stream.serverList, add: (server) => stream.serverList.unshift(server) }, Date.now());\n      if (count) this.emit({ type: "keptSessions", count });\n    }\n    // F-60: the sessions to keep (per type, the one read without ads last, else the oldest) go to the page when they change\n    // (and again every KEPT_REFRESH_MS)\n    reportKept() {\n      const stream = this.currentStream();\n      if (this.setting?.keepBackupSessions === false || !stream) return;\n      const message = this.kept.report(this.actualChannel, stream.serverList, this.backupPlayerTypes(), Date.now());\n      if (message) this.scope.postMessage({ type: "backupSessions", ...message });\n    }\n    // F-08 (T-404): the page\'s usher request for the current channel, reused by its backups\n    setUsherUrl(url) {\n      const stream = this.currentStream();\n      if (stream) stream.usherUrl = url;\n    }\n    // Variants of a master the player requested: their media playlists are recognized by URL, whatever their path.\n    setPlayerMaster(text2) {\n      for (const variant of parseVariants(text2)) this.playerVariants.set(withoutQuery(variant.url), { stream: this.currentStream(), variant });\n      this.pageSequence = null;\n      this.sequenceShifts.clear();\n      this.delivered = null;\n      this.stitches.restarted();\n      this.releaseMark = 0;\n      this.backupMarks = /* @__PURE__ */ new WeakMap();\n      this.archiveBase = null;\n    }\n    // F-14: `uris` are answered with the blank segment from now on; blankInserted counts the new ones among the first `counted`\n    listBlank(uris, counted) {\n      const now = Date.now();\n      const added = uris.slice(0, counted).filter((uri) => !this.isBlankSegment(uri)).length;\n      for (const [uri, at] of this.blankUris) if (now - at > BLANK_TTL_MS) this.blankUris.delete(uri);\n      for (const uri of uris) this.blankUris.set(uri, now);\n      if (added) this.emit({ type: "blankInserted", count: added });\n    }\n    // F-30 (T-605): the icon\'s badge follows this. Posted with any setting (not a debug event), only when it changes.\n    // F-31 (T-606): a break\'s start says what is known of it (`info`: its kind, roll, announced length and quality), for\n    // the diagnostic log\'s breakStart\n    setBlocking(blocking, info) {\n      if (blocking === this.blocking) return;\n      this.blocking = blocking;\n      this.cleanTold = false;\n      let details = {};\n      try {\n        if (blocking && info) details = info();\n      } catch {\n        details = {};\n      }\n      this.scope.postMessage({ type: "adState", blocking, ...details });\n    }\n    // F-31: the break\'s kind; roll and announced length from its DATERANGE (break-info.ts); the quality of the variant\n    // the player is on (its media playlist\'s, else the one it reported)\n    breakInfo(text2, url, kind) {\n      const info = { kind, ...breakDetails(text2) };\n      const quality = this.variantTarget(url).quality || this.quality;\n      if (quality) info.quality = quality;\n      return info;\n    }\n    // F-31: what one backup type gave in this poll, or its token request (stream.ts)\n    tried(type, outcome, status) {\n      this.emit(outcome === "status" ? { type: "backupTried", playerType: type, outcome, status: status ?? 0 } : { type: "backupTried", playerType: type, outcome });\n    }\n    // F-31: the first playlist of a break with no ad segment left for the player (a clean backup, every ad replaced, a\n    // client-side break\'s live segments); blanked ad segments are still ad segments\n    noteClean(given) {\n      try {\n        if (!this.blocking || this.cleanTold || !eventsOn(this.scope)) return;\n        const left = given.adsLeft ? (given.adsLeft.indexes ?? detectAds(given.adsLeft.text).adSegments).length : 0;\n        if (left) return;\n        this.cleanTold = true;\n        this.emit({ type: "playlistClean" });\n      } catch {\n      }\n    }\n    // F-31 (T-606): the ad flags of the page\'s own access token, the `token` parameter of its usher request (JSON);\n    // nothing else of the token (user, turbo, subscriber, ids) is read\n    noteToken(usherUrl2) {\n      try {\n        if (!eventsOn(this.scope)) return;\n        const token = JSON.parse(new URL(usherUrl2).searchParams.get("token") ?? "");\n        if (!token || typeof token !== "object") return;\n        const flags = {};\n        for (const [key, name] of [["hide_ads", "hideAds"], ["show_ads", "showAds"], ["server_ads", "serverAds"], ["adblock", "adblock"]]) {\n          if (typeof token[key] === "boolean") flags[name] = token[key];\n        }\n        if (Object.keys(flags).length) this.emit({ type: "tokenFlags", flags });\n      } catch {\n      }\n    }\n    // F-31 (T-606): ad segments of a playlist the player gets that are neither replaced nor answered blank reach the\n    // viewer; each URI is counted once while polls keep listing it (BLANK_TTL_MS). `indexes`: the ad segments (in segment\n    // order), detected in `text` when not given. Only while the page records events, and never in the way of the playlist.\n    notePassedAds(text2, url, indexes) {\n      try {\n        if (!eventsOn(this.scope)) return;\n        const adSegments = indexes ?? detectAds(text2).adSegments;\n        if (!adSegments.length) return;\n        const lines = text2.split("\\n");\n        const segments = readSegments(lines);\n        const now = Date.now();\n        for (const [uri, at] of this.passedUris) if (now - at > BLANK_TTL_MS) this.passedUris.delete(uri);\n        let count = 0;\n        for (const index of adSegments) {\n          if (!segments[index]) continue;\n          const uri = resolveUri(lines[segments[index].uri].trim(), url);\n          if (this.isBlankSegment(uri)) continue;\n          if (!this.passedUris.has(uri)) count++;\n          this.passedUris.set(uri, now);\n        }\n        if (count) this.emit({ type: "adPassed", count });\n      } catch {\n      }\n    }\n    // F-31 (T-606): an exception in Purple\'s logic, caught by the controller, which gave the player Twitch\'s own\n    // response: its name only (never its message, which can hold a URL), and the ad segments that response hands over\n    noteFailure(error, where, text2, url = "") {\n      try {\n        const name = typeof error?.name === "string" ? error.name : typeof error;\n        this.emit({ type: "error", name, where });\n        if (text2 != null) this.notePassedAds(text2, url);\n      } catch {\n      }\n    }\n    // debug event (F-17) for the current channel\n    emit(event) {\n      this.scope.emit?.({ ...event, channel: this.actualChannel });\n    }\n    setChannel(channelName) {\n      this.scope.logger(`Loading channel ${channelName}`);\n      if (channelName !== this.actualChannel) {\n        this.setBlocking(false);\n        this.heldBackups.clear();\n        this.kept.channelChanged();\n      }\n      this.actualChannel = channelName;\n      this.emit({ type: "channelLoaded" });\n      let currentStream = this.streamList.find((stream) => stream.channelName === channelName);\n      if (!currentStream) {\n        currentStream = new Stream2(channelName, this.scope);\n        this.streamList.push(currentStream);\n      }\n      this.adoptKept();\n    }\n  };\n  var fromPage = (text2, newestLive) => ({ text: text2, source: MAIN_SOURCE, newestLive });\n  var POLL_TURN_MS = 5e3;\n  var withoutQuery = (url) => url.split(/[?#]/)[0];\n  var MAIN_SOURCE = "page";\n  var ARCHIVE_SOURCE = "archive";\n\n  // serviceWorker/src/bootstrap.ts\n  function bootstrapWorker(scope) {\n    scope.request = scope.fetch;\n    const context = scope;\n    context.debug = false;\n    context.logger = (...args) => context.debug && console.log("[Purple]:", ...args);\n    context.pageGql = new PageGql(context);\n    context.emit = (event) => {\n      if (eventsOn(context)) scope.postMessage({ type: "purpleEvent", event: { ...event, at: Date.now() } });\n    };\n    const controller = new AppController(new Player(context), context);\n    const router = createRouter(controller);\n    bindMessages(scope, controller);\n    scope.fetch = async (...args) => {\n      const [input, options] = args;\n      let handler;\n      try {\n        if (input != null) controller.asked(urlOf(input));\n        handler = input != null && router.resolve(urlOf(input));\n      } catch {\n        handler = void 0;\n      }\n      if (handler) return handler(input, options);\n      return context.request.apply(scope, args);\n    };\n    scope.appController = controller;\n    context.logger("Script running");\n    return { controller, router };\n  }\n\n  // serviceWorker/src/app.worker.ts\n  bootstrapWorker(self);\n})();\n';

  // serviceWorker/src/login.ts
  var NO_TOKEN = /* @__PURE__ */ new Set(["", "undefined", "null"]);
  function isLogin(value) {
    if (typeof value !== "string") return false;
    const [, ...token] = value.trim().split(/\s+/);
    return token.length > 0 && !NO_TOKEN.has(token.join(" ").toLowerCase());
  }

  // serviceWorker/src/url.ts
  var urlOf = (input) => typeof input === "string" ? input : input instanceof URL ? input.href : input.url;

  // serviceWorker/src/page/xhr-hook.ts
  var isEdgeAds = (url) => {
    try {
      return new URL(url, "https://www.twitch.tv/").host === "edge.ads.twitch.tv";
    } catch {
      return false;
    }
  };
  function answerEmpty(xhr, url) {
    const values = { readyState: 4, status: 200, statusText: "OK", responseText: "", response: "", responseURL: url };
    for (const [name, value] of Object.entries(values)) Object.defineProperty(xhr, name, { configurable: true, value });
    setTimeout(() => {
      for (const type of ["readystatechange", "load", "loadend"]) xhr.dispatchEvent(new Event(type));
    }, 0);
  }
  function installXhrHook(XHR, blockCsai2, onBlocked, onOpen, other) {
    const urls = /* @__PURE__ */ new WeakMap();
    const open = XHR.prototype.open;
    const send = XHR.prototype.send;
    XHR.prototype.open = function(method, url, ...rest) {
      urls.set(this, String(url));
      try {
        onOpen?.();
      } catch {
      }
      return open.call(this, method, url, ...rest);
    };
    XHR.prototype.send = function(body) {
      const url = urls.get(this);
      try {
        if (url && isEdgeAds(url) && blockCsai2()) {
          answerEmpty(this, url);
          onBlocked(url);
          return;
        }
        if (url && other?.block(url)) {
          answerEmpty(this, url);
          other.onBlocked(url);
          return;
        }
      } catch {
      }
      return send.call(this, body);
    };
  }

  // serviceWorker/src/page/fetch-hook.ts
  var INTEGRITY = { host: "gql.twitch.tv", pathname: "/integrity" };
  var GQL = { host: "gql.twitch.tv", pathname: "/gql" };
  var GQL_HEADERS = ["Client-Integrity", "X-Device-Id", "Authorization", "Client-Version", "Client-Session-Id"];
  var ALIASES = { "X-Device-Id": ["Device-ID"] };
  var isTarget = (input, target) => {
    try {
      const url = new URL(urlOf(input));
      return url.host === target.host && url.pathname === target.pathname;
    } catch {
      return false;
    }
  };
  var isIntegrity = (input) => isTarget(input, INTEGRITY);
  function gqlHeaders(input, init) {
    const headers = new Headers(input instanceof Request ? input.headers : void 0);
    new Headers(init?.headers).forEach((value, name) => headers.set(name, value));
    const found = {};
    for (const name of GQL_HEADERS) {
      const value = [name, ...ALIASES[name] ?? []].map((alias) => headers.get(alias)).find((v) => v);
      if (value) found[name] = value;
    }
    return found;
  }
  function tokenBody(body, type) {
    if (!body.includes("PlaybackAccessToken")) return body;
    let parsed;
    try {
      parsed = JSON.parse(body);
    } catch {
      return body;
    }
    let changed = false;
    for (const op of Array.isArray(parsed) ? parsed : [parsed]) {
      const current = op?.variables?.playerType;
      if (!String(op?.operationName ?? "").startsWith("PlaybackAccessToken") || !current || current === type || current === "picture-by-picture") continue;
      op.variables.playerType = type;
      changed = true;
    }
    return changed ? JSON.stringify(parsed) : body;
  }
  var popoutTokenBody = (body) => tokenBody(body, "popout");
  var embedTokenBody = (body) => tokenBody(body, "embed");
  var DEVICE_ID_HEADERS = ["X-Device-Id", "Device-ID"];
  function withoutDeviceId(input, init) {
    const headers = new Headers(input instanceof Request ? input.headers : void 0);
    new Headers(init.headers).forEach((value, name) => headers.set(name, value));
    for (const name of DEVICE_ID_HEADERS) headers.delete(name);
    return headers;
  }
  function authorization(input, init) {
    return new Headers(init.headers).get("Authorization") ?? (input instanceof Request ? input.headers.get("Authorization") : null);
  }
  function createFetchHook(original, handlers) {
    let known = {};
    return async function(input, init) {
      try {
        handlers.onCall?.();
      } catch {
      }
      try {
        if (handlers.onGqlHeaders && isTarget(input, GQL)) {
          const merged = { ...known, ...gqlHeaders(input, init) };
          if (GQL_HEADERS.some((name) => merged[name] !== known[name])) {
            known = merged;
            handlers.onGqlHeaders({ ...merged });
          }
        }
      } catch {
      }
      try {
        if (typeof init?.body === "string" && isTarget(input, GQL)) {
          const embed = handlers.embedPageToken?.() === true && (!isLogin(authorization(input, init)) || handlers.embedPageTokenLoggedIn?.() === true);
          if (embed) {
            const body = embedTokenBody(init.body);
            if (body !== init.body) init = { ...init, body, headers: withoutDeviceId(input, init) };
          } else if (handlers.forcePopoutToken?.()) {
            const body = popoutTokenBody(init.body);
            if (body !== init.body) init = { ...init, body };
          }
        }
      } catch {
      }
      let blocked = false;
      try {
        blocked = isEdgeAds(urlOf(input)) && (handlers.blockCsai?.() ?? false);
      } catch {
        blocked = false;
      }
      if (blocked) {
        handlers.onCsaiBlocked?.(urlOf(input));
        return new Response("", { status: 200 });
      }
      let other = false;
      try {
        other = handlers.blockAd?.(urlOf(input)) === true;
      } catch {
        other = false;
      }
      if (other) {
        try {
          handlers.onAdBlocked?.(urlOf(input));
        } catch {
        }
        return new Response("", { status: 200 });
      }
      const response = await original(input, init);
      try {
        if (isIntegrity(input)) {
          response.clone().text().then(handlers.onIntegrity).catch(() => {
          });
        }
      } catch {
      }
      return response;
    };
  }

  // serviceWorker/src/page/gql-bridge.ts
  async function runGqlRequest(fetch2, request) {
    try {
      const response = await fetch2("https://gql.twitch.tv/gql#origin=twilight", { method: "POST", headers: request.headers, body: request.body });
      return { id: request.id, status: response.status, body: await response.text() };
    } catch (e) {
      return { id: request.id, status: 0, error: String(e) };
    }
  }

  // serviceWorker/src/page/buffer-removal.ts
  var EDGE_S = 0.1;
  var AUDIO = /mp4a|opus|ac-3|ec-3|flac|mp3/i;
  var VIDEO = /avc1|avc3|hvc1|hev1|av01|vp09|vp8/i;
  function widenRemoval(buffered, start, end) {
    if (!buffered || buffered.length === 0) return null;
    const from = start <= buffered.start(0) + EDGE_S ? 0 : start;
    const to = end >= buffered.end(buffered.length - 1) - EDGE_S ? Infinity : end;
    return from === start && to === end ? null : [from, to];
  }
  function installBufferRemovalWidening(scope, enabled) {
    const add = scope.MediaSource?.prototype?.addSourceBuffer;
    const remove = scope.SourceBuffer?.prototype?.remove;
    if (typeof add !== "function" || typeof remove !== "function") return false;
    const bothTracks = /* @__PURE__ */ new WeakSet();
    scope.MediaSource.prototype.addSourceBuffer = function(type, ...rest) {
      const buffer = add.call(this, type, ...rest);
      try {
        if (AUDIO.test(String(type)) && VIDEO.test(String(type))) bothTracks.add(buffer);
      } catch {
      }
      return buffer;
    };
    scope.SourceBuffer.prototype.remove = function(start, end) {
      let range = [start, end];
      try {
        if (bothTracks.has(this) && enabled()) range = widenRemoval(this.buffered, start, end) ?? range;
      } catch {
        range = [start, end];
      }
      return remove.call(this, range[0], range[1]);
    };
    return true;
  }

  // serviceWorker/src/page/gap-jump.ts
  var TICK_MS = 500;
  var STUCK_MS = 1e3;
  var MAX_GAP_S = 180;
  var MIN_AHEAD_S = 0.5;
  var NUDGE_S = 0.05;
  var EDGE_S2 = 0.3;
  var MOVED_S = 0.01;
  function gapTarget(buffered, time) {
    if (!buffered || !Number.isFinite(time)) return null;
    let next = -1;
    for (let i = 0; i < buffered.length; i++) {
      const start2 = buffered.start(i);
      const end = buffered.end(i);
      if (time < start2) {
        next = i;
        break;
      }
      if (time <= end + EDGE_S2) {
        if (end - time > EDGE_S2) return null;
        next = i + 1;
        break;
      }
    }
    if (next < 0 || next >= buffered.length) return null;
    const start = buffered.start(next);
    if (start - time > MAX_GAP_S || buffered.end(next) - start < MIN_AHEAD_S) return null;
    return start + NUDGE_S;
  }
  function installGapJump(deps, enabled, jumped) {
    const timers = deps.timers;
    if (typeof timers?.setInterval !== "function" || !deps.document) return false;
    const still = /* @__PURE__ */ new WeakMap();
    timers.setInterval(() => {
      let videos;
      try {
        videos = Array.from(deps.document.querySelectorAll("video"));
      } catch {
        return;
      }
      for (const video of videos) {
        try {
          const time = Number(video.currentTime);
          const seen = still.get(video);
          if (!enabled() || video.paused || video.seeking || video.ended || !seen || Math.abs(time - seen.time) > MOVED_S) {
            still.set(video, { time, ticks: 0 });
            continue;
          }
          seen.ticks++;
          if (seen.ticks * TICK_MS < STUCK_MS) continue;
          const target = gapTarget(video.buffered, time);
          still.set(video, { time: target ?? time, ticks: 0 });
          if (target == null) continue;
          try {
            jumped(target - time, video);
          } catch {
          }
          video.currentTime = target;
        } catch {
          still.delete(video);
        }
      }
    }, TICK_MS);
    return true;
  }

  // serviceWorker/src/page/player-reload.ts
  function isFixedQuality(saved) {
    if (typeof saved !== "string" || !saved) return false;
    try {
      const parsed = JSON.parse(saved);
      const group = parsed && typeof parsed === "object" ? parsed.default : parsed;
      return typeof group === "string" && group.trim() !== "" && group.trim().toLowerCase() !== "auto";
    } catch {
      return false;
    }
  }
  function findReactNode(root, constraint) {
    if (root.stateNode && constraint(root.stateNode)) {
      return root.stateNode;
    }
    let node = root.child;
    while (node) {
      const result = findReactNode(node, constraint);
      if (result) {
        return result;
      }
      node = node.sibling;
    }
    return null;
  }
  function findReactRootNode(doc) {
    let reactRootNode = null;
    const rootNode = doc.querySelector("#root");
    if (rootNode && rootNode._reactRootContainer && rootNode._reactRootContainer._internalRoot && rootNode._reactRootContainer._internalRoot.current) {
      reactRootNode = rootNode._reactRootContainer._internalRoot.current;
    }
    if (reactRootNode == null && rootNode != null) {
      const containerName = Object.keys(rootNode).find((x) => x.startsWith("__reactContainer") || x.startsWith("__reactFiber"));
      if (containerName != null) {
        reactRootNode = rootNode[containerName];
      }
    }
    return reactRootNode;
  }
  function reloadTwitchPlayer(doc = document, storage) {
    try {
      const root = findReactRootNode(doc);
      if (!root) return false;
      const playerState = findReactNode(root, (node) => node.setSrc && node.setInitialPlaybackSettings);
      if (!playerState) return false;
      const holder = findReactNode(root, (node) => node.setPlayerActive && node.props && node.props.mediaPlayerInstance);
      const instance = holder?.props?.mediaPlayerInstance;
      const player = instance?.playerInstance ?? instance;
      const group = player?.core?.state?.quality?.group;
      const store = storage ?? globalThis.localStorage;
      if (group && isFixedQuality(store?.getItem?.("video-quality"))) store?.setItem("video-quality", JSON.stringify({ default: group }));
      playerState.setSrc({ isNewMediaPlayerInstance: false, refreshAccessToken: false });
      player?.play?.()?.catch?.(() => {
      });
      return true;
    } catch {
      return false;
    }
  }
  function twitchPlayerState(doc = document) {
    try {
      const root = findReactRootNode(doc);
      const holder = root ? findReactNode(root, (node) => node.setPlayerActive && node.props && node.props.mediaPlayerInstance) : null;
      const instance = holder?.props?.mediaPlayerInstance;
      const player = instance?.playerInstance ?? instance;
      if (!player) return null;
      return { state: typeof player.getState === "function" ? player.getState() : void 0, paused: typeof player.isPaused === "function" ? player.isPaused() : void 0 };
    } catch {
      return null;
    }
  }
  function pausePlayTwitchPlayer(doc = document) {
    try {
      const root = findReactRootNode(doc);
      if (!root) return false;
      const holder = findReactNode(root, (node) => node.setPlayerActive && node.props && node.props.mediaPlayerInstance);
      const instance = holder?.props?.mediaPlayerInstance;
      const player = instance?.playerInstance ?? instance;
      if (typeof player?.pause !== "function" || typeof player?.play !== "function") return false;
      player.pause();
      player.play()?.catch?.(() => {
      });
      return true;
    } catch {
      return false;
    }
  }
  function createPlayerVideo(doc = document) {
    let kept = null;
    return () => {
      if (kept?.isConnected) return kept;
      kept = null;
      try {
        const root = findReactRootNode(doc);
        const holder = root ? findReactNode(root, (node) => node.setPlayerActive && node.props && node.props.mediaPlayerInstance) : null;
        const instance = holder?.props?.mediaPlayerInstance;
        const player = instance?.playerInstance ?? instance;
        kept = player?.getHTMLVideoElement?.() ?? null;
      } catch {
        kept = null;
      }
      if (!kept) {
        try {
          kept = Array.from(doc.querySelectorAll?.("video") ?? []).find((video) => String(video.currentSrc ?? "").startsWith("blob:")) ?? null;
        } catch {
          kept = null;
        }
      }
      return kept;
    };
  }

  // serviceWorker/src/page/stuck-restart.ts
  var TICK_MS2 = 500;
  var STUCK_MS2 = 6e3;
  var AHEAD_S = 8;
  var MOVED_S2 = 0.5;
  var REPEAT_MS = 15e3;
  function ahead(buffered, time) {
    if (!buffered) return 0;
    for (let i = 0; i < buffered.length; i++) if (time >= buffered.start(i) - 0.1 && time <= buffered.end(i)) return buffered.end(i) - time;
    return 0;
  }
  function installStuckRestart(deps, enabled, restart, restarted) {
    const timers = deps.timers;
    if (typeof timers?.setInterval !== "function" || !deps.document) return false;
    const now = deps.now ?? (() => Date.now());
    const watch = /* @__PURE__ */ new WeakMap();
    let last = -Infinity;
    timers.setInterval(() => {
      let videos;
      try {
        videos = Array.from(deps.document.querySelectorAll("video"));
      } catch {
        return;
      }
      for (const video of videos) {
        try {
          const time = Number(video.currentTime);
          const seen = watch.get(video);
          const moved = seen ? time - seen.time : Infinity;
          if (!enabled() || video.paused || video.ended || deps.document.visibilityState === "hidden" || !seen || moved < 0 || moved >= MOVED_S2) {
            watch.set(video, { time, stood: 0, tick: now() });
            continue;
          }
          seen.stood += Math.min(now() - seen.tick, 2 * TICK_MS2);
          seen.tick = now();
          const stood = seen.stood;
          if (stood < STUCK_MS2 || now() - last < REPEAT_MS) continue;
          const media = ahead(video.buffered, time);
          if (media < AHEAD_S) continue;
          last = now();
          watch.set(video, { time, stood: 0, tick: now() });
          let found = false;
          try {
            found = restart(video) === true;
          } catch {
            found = false;
          }
          if (found) {
            try {
              restarted(stood / 1e3, media);
            } catch {
            }
          }
        } catch {
          watch.delete(video);
        }
      }
    }, TICK_MS2);
    return true;
  }

  // serviceWorker/src/page/decoder-nudge.ts
  var TICK_MS3 = 600;
  var STUCK_TICKS = 3;
  var MOVED_S3 = 0.2;
  var AHEAD_S2 = 4;
  var NUDGE_S2 = 2;
  var MAX_NUDGES = 2;
  var AFTER_BREAK_MS = 2e4;
  var START_SLACK_S = 0.25;
  function nudgeTarget(buffered, time) {
    if (!buffered || !Number.isFinite(time)) return null;
    for (let i = 0; i < buffered.length; i++) {
      if (buffered.start(i) <= time + START_SLACK_S && buffered.end(i) - time >= AHEAD_S2) return time + NUDGE_S2;
    }
    return null;
  }
  function installDecoderNudge(deps, video, enabled, nudged) {
    const timers = deps.timers;
    if (typeof timers?.setInterval !== "function") return null;
    const now = deps.now ?? (() => Date.now());
    let blocking = false;
    let endedAt = -Infinity;
    let nudges = 0;
    let watched = null;
    let last = -1;
    let ticks = 0;
    const reset = () => {
      last = -1;
      ticks = 0;
    };
    timers.setInterval(() => {
      try {
        const v = video();
        if (v !== watched) {
          watched = v ?? null;
          reset();
        }
        if (!v || !enabled() || !blocking && now() - endedAt > AFTER_BREAK_MS || nudges >= MAX_NUDGES) {
          reset();
          return;
        }
        const time = Number(v.currentTime);
        ticks = last >= 0 && time >= last && time <= last + MOVED_S3 ? ticks + 1 : 0;
        last = time;
        if (ticks < STUCK_TICKS || v.paused || v.ended || !((v.readyState ?? 4) < 3)) return;
        const target = nudgeTarget(v.buffered, time);
        if (target == null) return;
        nudges++;
        reset();
        try {
          nudged(time, target);
        } catch {
        }
        v.currentTime = target;
      } catch {
        reset();
      }
    }, TICK_MS3);
    return {
      breakState(now_) {
        if (now_ && !blocking) nudges = 0;
        if (!now_ && blocking) endedAt = now();
        blocking = now_;
      }
    };
  }

  // serviceWorker/src/page/post-break-wedge.ts
  var TICK_MS4 = 600;
  var EVALUATIONS = 40;
  var MOVED_S4 = 0.3;
  var FLAT_FRAMES = 1;
  var HEALTHY_FRAMES = 5;
  var EVIDENCE = 6;
  var HEALTHY = 3;
  var RECENT_RELOAD_MS = 15e3;
  function installPostBreakWedge(deps, video, enabled, actions, acted) {
    const timers = deps.timers;
    if (typeof timers?.setInterval !== "function") return null;
    const now = deps.now ?? (() => Date.now());
    let blocking = false;
    let remaining = 0;
    let lastTime = -1;
    let lastFrames = -1;
    let evidence = 0;
    let healthy = 0;
    let done = 0;
    const unset = () => {
      lastTime = -1;
      lastFrames = -1;
    };
    const act = (action) => {
      let ran = false;
      try {
        ran = (action === "reload" ? actions.reload() : actions.pausePlay()) === true;
      } catch {
        ran = false;
      }
      if (!ran) return;
      try {
        acted(action);
      } catch {
      }
    };
    timers.setInterval(() => {
      try {
        if (blocking || remaining <= 0 || !enabled()) return;
        const doc = deps.document;
        if (doc?.visibilityState === "hidden" && !doc.pictureInPictureElement) return unset();
        const v = video();
        if (!v || v.ended || v.paused || !(Number(v.videoWidth) > 0) || (v.readyState ?? 0) < 2 || typeof v.getVideoPlaybackQuality !== "function") return;
        const frames = Number(v.getVideoPlaybackQuality().totalVideoFrames);
        if (!Number.isFinite(frames) || frames < 0) return;
        const time = Number(v.currentTime);
        const [prevTime, prevFrames] = [lastTime, lastFrames];
        lastTime = time;
        lastFrames = frames;
        if (prevTime < 0 || prevFrames < 0 || !(time > prevTime + MOVED_S4)) return;
        remaining--;
        const decoded = frames - prevFrames;
        if (decoded < 0) {
          evidence = 0;
          healthy = 0;
        } else if (decoded >= HEALTHY_FRAMES) {
          evidence = 0;
          if (++healthy >= HEALTHY) remaining = 0;
        } else if (decoded <= FLAT_FRAMES) {
          healthy = 0;
          if (++evidence < EVIDENCE) return;
          evidence = 0;
          if (deps.offline?.() === true) return;
          done++;
          if (done >= 2) {
            remaining = 0;
            const last = actions.lastReloadAt();
            if (!last || now() - last >= RECENT_RELOAD_MS) act("reload");
          } else act("pausePlay");
        } else healthy = 0;
      } catch {
        unset();
      }
    }, TICK_MS4);
    return {
      breakState(now_) {
        if (blocking && !now_) {
          remaining = EVALUATIONS;
          unset();
          evidence = 0;
          healthy = 0;
          done = 0;
        }
        if (now_) remaining = 0;
        blocking = now_;
      }
    };
  }

  // serviceWorker/src/page/drift-catch-up.ts
  var RATE = 1.1;
  var CHECK_MS = 500;
  var MAX_MS = 3e4;
  var NEAR_S = 1;
  var AFTER_RELOAD_MS = 3e3;
  var RELOAD_BEHIND_S = 2;
  function behind(video) {
    const buffered = video.buffered;
    if (!buffered || !buffered.length) return NaN;
    return buffered.end(buffered.length - 1) - Number(video.currentTime);
  }
  function createDriftCatchUp(timers, video, enabled, started) {
    let check = null;
    let cap = null;
    let element = null;
    let previous = 1;
    let blocking = false;
    const stop = () => {
      if (check != null) timers?.clearInterval?.(check);
      if (cap != null) timers?.clearTimeout?.(cap);
      check = cap = null;
      try {
        if (element && element.playbackRate === RATE) element.playbackRate = previous;
      } catch {
      }
      element = null;
    };
    const start = (target) => {
      if (!target || blocking || !enabled() || typeof timers?.setInterval !== "function" || typeof timers.setTimeout !== "function") return false;
      stop();
      try {
        previous = target.playbackRate === RATE ? 1 : target.playbackRate || 1;
        target.playbackRate = RATE;
      } catch {
        return false;
      }
      element = target;
      try {
        started?.(behind(target));
      } catch {
      }
      check = timers.setInterval(() => {
        try {
          const current = video() ?? element;
          if (current && current !== element) {
            stop();
            return;
          }
          if (current && behind(current) <= NEAR_S) stop();
        } catch {
          stop();
        }
      }, CHECK_MS);
      cap = timers.setTimeout(stop, MAX_MS);
      return true;
    };
    return {
      start,
      stop,
      // after Purple's reload: AFTER_RELOAD_MS later, when the player plays RELOAD_BEHIND_S or more behind its buffer
      afterReload() {
        if (typeof timers?.setTimeout !== "function") return;
        timers.setTimeout(() => {
          try {
            const current = video();
            if (current && (current.readyState ?? 0) >= 3 && behind(current) > RELOAD_BEHIND_S) start(current);
          } catch {
          }
        }, AFTER_RELOAD_MS);
      },
      breakState(now) {
        blocking = now;
        if (now) stop();
      },
      get active() {
        return element != null;
      }
    };
  }

  // serviceWorker/src/page/vod-ads.ts
  var VOD_PATH = /^\/(videos\/\d+|[^/]+\/v\/\d+)/;
  var AD_HOSTS = [/(^|\.)edge\.ads\.twitch\.tv$/, /(^|\.)amazon-adsystem\.com$/];
  var isVodPage = (pathname) => VOD_PATH.test(pathname);
  function isVodAdRequest(url, pathname) {
    if (!isVodPage(pathname)) return false;
    try {
      const host = new URL(url, "https://www.twitch.tv/").hostname.toLowerCase();
      return AD_HOSTS.some((pattern) => pattern.test(host));
    } catch {
      return false;
    }
  }

  // serviceWorker/src/page/ad-overlays.ts
  var SDA_SELECTOR = '[data-test-selector="sda-wrapper"]';
  var TICK_MS5 = 600;
  var SDA_MARK = "purpleHidden";
  var VIDEO_MARK = "purpleAdHidden";
  var TWITCH_HOSTS = [/(^|\.)twitch\.tv$/, /\.ttvnw\.net$/, /\.twitchcdn\.net$/, /\.jtvnw\.net$/];
  var AD_CDN = /(^|\.)media-amazon\.com$/;
  function adLabel(video) {
    const label = (video.getAttribute("aria-label") ?? "").trim().toLowerCase();
    if (label === "video advertisement" || label.startsWith("this advertisement")) return label;
    const id = video.getAttribute("aria-labelledby");
    const siblings = video.parentElement?.children;
    if (!id || !siblings) return "";
    for (let i = 0; i < siblings.length; i++) {
      const sibling = siblings[i];
      if (sibling !== video && sibling.id === id && sibling.hidden) return `labelledby=${id}`;
    }
    return "";
  }
  function isAdVideo(video, primary, base = "https://www.twitch.tv/") {
    if (video === primary) return false;
    const current = video.currentSrc ?? "";
    const attribute = video.getAttribute("src");
    if (current.startsWith("blob:") && !attribute) return false;
    const sources = [current, attribute];
    if (!current && !attribute) {
      const children = video.getElementsByTagName?.("source") ?? [];
      for (let i = 0; i < children.length; i++) sources.push(children[i].getAttribute("src"));
    }
    let firstHost = "";
    for (const source of sources) {
      if (!source || source.startsWith("blob:")) continue;
      let host;
      try {
        host = new URL(source, base).hostname.toLowerCase();
      } catch {
        continue;
      }
      if (AD_CDN.test(host)) return true;
      firstHost ||= host;
    }
    if (!firstHost || TWITCH_HOSTS.some((pattern) => pattern.test(firstHost))) return false;
    return adLabel(video) !== "" && (primary != null || video.dataset[VIDEO_MARK] === "1");
  }
  function hideAdOverlays(doc, primary, enabled = true) {
    const found = { sda: 0, videos: [] };
    const base = doc.location?.href ?? "https://www.twitch.tv/";
    for (const element of Array.from(doc.querySelectorAll(SDA_SELECTOR))) {
      if (!enabled) {
        if (element.dataset[SDA_MARK] != null) {
          delete element.dataset[SDA_MARK];
          element.style.removeProperty("display");
        }
        continue;
      }
      if (element.dataset[SDA_MARK] == null) found.sda++;
      element.dataset[SDA_MARK] = "1";
      element.style.setProperty("display", "none", "important");
    }
    for (const video of Array.from(doc.querySelectorAll("video"))) {
      let ad = false;
      try {
        ad = enabled && isAdVideo(video, primary, base);
      } catch {
        ad = false;
      }
      if (ad) {
        video.style.setProperty("display", "none", "important");
        try {
          video.muted = true;
          if (!video.paused) video.pause?.();
        } catch {
        }
        if (video.dataset[VIDEO_MARK] !== "1") found.videos.push(video);
        video.dataset[VIDEO_MARK] = "1";
      } else if (video.dataset[VIDEO_MARK] === "1") {
        delete video.dataset[VIDEO_MARK];
        video.style.removeProperty("display");
        try {
          video.muted = false;
        } catch {
        }
      }
    }
    return found;
  }
  function installAdOverlayHiding(deps, primary, enabled, hidden) {
    const timers = deps.timers;
    if (typeof timers?.setInterval !== "function" || !deps.document) return false;
    timers.setInterval(() => {
      try {
        let player = null;
        try {
          player = primary();
        } catch {
          player = null;
        }
        const found = hideAdOverlays(deps.document, player, enabled());
        if (found.sda || found.videos.length) hidden(found);
      } catch {
      }
    }, TICK_MS5);
    return true;
  }

  // serviceWorker/src/page/mask-native.ts
  function maskAsNative(fn, name, enabled = () => true) {
    if (typeof fn !== "function") return fn;
    try {
      Object.defineProperty(fn, "toString", {
        configurable: true,
        writable: true,
        enumerable: false,
        value: function toString() {
          return enabled() ? `function ${name}() { [native code] }` : Function.prototype.toString.call(fn);
        }
      });
    } catch {
    }
    return fn;
  }

  // serviceWorker/src/page/play-resume.ts
  var RESUME_MS = 3e3;
  var OWN_PAUSE_MS = 2e3;
  var PLAY_ECHO_MS = 250;
  var OUTCOME_MS = 1e3;
  var OUTCOME_READS = 10;
  var FOCUS_RETRY_MS = [400, 1500];
  var HIDDEN_RETRY_MS = [150, 600, 1800, 4e3];
  var HIDDEN_CHAINS = 2;
  var bufferingPause = (state) => !!state && state.state === "Buffering" && state.paused === false;
  function createPlayResume(deps, video, enabled, background, resumed) {
    const now = deps.now ?? (() => Date.now());
    const timers = deps.timers;
    let ownAt = -Infinity;
    let playAt = -Infinity;
    let viewerPaused = false;
    let sawHidden = false;
    let wasPlaying = false;
    let chains = 0;
    let hiddenTimers = [];
    let focusTimers = [];
    const hidden = () => deps.document?.visibilityState === "hidden";
    const buffering = () => {
      try {
        return bufferingPause(deps.playerState?.());
      } catch {
        return false;
      }
    };
    const report = (why, outcome2) => {
      try {
        resumed(why, outcome2);
      } catch {
      }
    };
    const play = (target, why) => {
      playAt = now();
      try {
        const result = target.play();
        if (result && typeof result.then === "function") result.then(void 0, () => {
        });
      } catch {
      }
      if (why) later(() => outcome(target, why, 1), OUTCOME_MS);
    };
    const outcome = (target, why, reads) => {
      if (now() - playAt < PLAY_ECHO_MS && reads < OUTCOME_READS) {
        later(() => outcome(target, why, reads + 1), PLAY_ECHO_MS);
        return;
      }
      report(why, target.paused && !target.ended ? "paused" : "played");
    };
    const later = (run, ms) => {
      if (typeof timers?.setTimeout !== "function") return void 0;
      return timers.setTimeout(() => {
        try {
          run();
        } catch {
        }
      }, ms);
    };
    const clear = (ids) => {
      for (const id of ids) {
        try {
          timers?.clearTimeout?.(id);
        } catch {
        }
      }
      return [];
    };
    const stillPaused = (target) => target.isConnected !== false && target.paused && !target.ended;
    const onPause = (event) => {
      const target = video();
      if (!target || event?.target !== target || now() - ownAt <= OWN_PAUSE_MS || now() - playAt <= PLAY_ECHO_MS) return;
      if (hidden() && background()) {
        if (chains >= HIDDEN_CHAINS) {
          viewerPaused = true;
          hiddenTimers = clear(hiddenTimers);
          return;
        }
        chains++;
        hiddenTimers = clear(hiddenTimers);
        play(target, "hidden");
        for (const ms of HIDDEN_RETRY_MS) {
          hiddenTimers.push(later(() => hidden() && stillPaused(target) && play(target), ms));
        }
        return;
      }
      if (!buffering()) viewerPaused = true;
    };
    const onPlay = (event) => {
      if (event?.target && event.target === video()) viewerPaused = false;
    };
    const onVisibility = () => {
      const target = video();
      if (!target) return;
      if (hidden()) {
        sawHidden = true;
        wasPlaying = !target.paused && !target.ended;
        return;
      }
      chains = 0;
      hiddenTimers = clear(hiddenTimers);
      focusTimers = clear(focusTimers);
      if (!enabled() || !sawHidden || !wasPlaying || !stillPaused(target)) return;
      viewerPaused = false;
      play(target, "focus");
      for (const ms of FOCUS_RETRY_MS) {
        focusTimers.push(
          later(() => {
            const current = video();
            if (current && !hidden() && stillPaused(current) && !viewerPaused) play(current);
          }, ms)
        );
      }
    };
    return {
      // false without a document to listen on
      install() {
        const doc = deps.document;
        if (typeof doc?.addEventListener !== "function") return false;
        doc.addEventListener("pause", onPause, true);
        doc.addEventListener("play", onPlay, true);
        doc.addEventListener("visibilitychange", onVisibility);
        return true;
      },
      // Purple pauses or reloads the player (E6, F-15, F-36, F-45, F-54): the pause that follows is not the viewer's
      ownPause() {
        ownAt = now();
      },
      afterReload() {
        ownAt = now();
        viewerPaused = false;
        if (!enabled()) return;
        later(() => {
          const target = video();
          if (target && stillPaused(target) && !viewerPaused) play(target, "reload");
        }, RESUME_MS);
      }
    };
  }

  // serviceWorker/src/page/mute-restore.ts
  var SAVED_KEYS = ["video-quality", "video-muted", "volume", "lowLatencyModeEnabled", "persistenceEnabled"];
  var RESTORE_MS = 3e3;
  var BACKSTOP_MS = 5500;
  var RELOAD_PAUSE_MS = 2e3;
  var viewerMuted = (saved) => typeof saved === "string" && saved.includes('"default":true');
  function createMuteRestore(deps, video, enabled, restored) {
    const now = deps.now ?? (() => Date.now());
    const activated = () => {
      try {
        return deps.activated?.() !== false;
      } catch {
        return true;
      }
    };
    const unmute = (how) => {
      const current = video();
      if (!current || !current.muted || !activated()) return;
      current.muted = false;
      try {
        restored(how);
      } catch {
      }
    };
    return {
      beforeReload() {
        const timers = deps.timers;
        if (!enabled() || typeof timers?.setTimeout !== "function") return;
        const storage = deps.storage;
        const saved = /* @__PURE__ */ new Map();
        for (const key of SAVED_KEYS) {
          try {
            saved.set(key, storage ? storage.getItem(key) : null);
          } catch {
            saved.set(key, null);
          }
        }
        const muted = viewerMuted(saved.get("video-muted"));
        const reloadAt = now();
        let viewerPaused = false;
        const onPause = (event) => {
          if (event?.target?.tagName !== "VIDEO" || now() - reloadAt <= RELOAD_PAUSE_MS) return;
          let playerBuffering = false;
          try {
            playerBuffering = bufferingPause(deps.playerState?.());
          } catch {
          }
          if (!playerBuffering) viewerPaused = true;
        };
        deps.document?.addEventListener("pause", onPause, true);
        timers.setTimeout(() => {
          for (const [key, value] of saved) {
            try {
              if (value !== null) storage?.setItem(key, value);
            } catch {
            }
          }
          if (!muted) unmute("restore");
        }, RESTORE_MS);
        timers.setTimeout(() => {
          deps.document?.removeEventListener("pause", onPause, true);
          if (!muted && !viewerPaused) unmute("backstop");
        }, BACKSTOP_MS);
      }
    };
  }

  // serviceWorker/src/page/worker-guard.ts
  var CONFLICTS = ["twitch", "isVariantA"];
  var REINSERT = ["isVariantA", "besuper/", "${patch_url}"];
  var sourceOf = (fn) => {
    try {
      return Function.prototype.toString.call(fn);
    } catch {
      return "";
    }
  };
  function chainOf(value, stop) {
    const chain = [];
    let current = value;
    while (typeof current === "function" && current !== stop && current !== Function.prototype && chain.length < 32) {
      chain.push(current);
      current = Object.getPrototypeOf(current);
    }
    return chain;
  }
  function buildsOn(value, base) {
    let current = value;
    for (let i = 0; i < 32 && typeof current === "function"; i++) {
      if (current === base) return true;
      current = Object.getPrototypeOf(current);
    }
    return false;
  }
  function judgeWorker(value, purple, native) {
    if (typeof value !== "function") return "replaced";
    if (buildsOn(value, purple)) return "chained";
    const chain = chainOf(value, native);
    const sources = chain.map(sourceOf);
    const reinsert = chain.filter((_, i) => REINSERT.some((marker) => sources[i].includes(marker)));
    if (reinsert.length) {
      const deepest = reinsert[reinsert.length - 1];
      try {
        Object.setPrototypeOf(deepest, purple);
        if (deepest.prototype && purple.prototype) Object.setPrototypeOf(deepest.prototype, purple.prototype);
        return "reinserted";
      } catch {
        return "replaced";
      }
    }
    if (sources.some((source) => CONFLICTS.some((marker) => source.includes(marker)))) return "refused";
    return "replaced";
  }
  function guardWorker(win, purple, native, enabled, noted, mask = (fn) => fn) {
    let current = win.Worker;
    try {
      Object.defineProperty(win, "Worker", {
        configurable: true,
        enumerable: false,
        get: mask(() => current, "get Worker"),
        set: mask((value) => {
          let outcome = "replaced";
          try {
            outcome = enabled() ? judgeWorker(value, purple, native) : "replaced";
          } catch {
            outcome = "replaced";
          }
          if (outcome !== "refused") current = value;
          try {
            noted(outcome);
          } catch {
          }
        }, "set Worker")
      });
      return true;
    } catch {
      return false;
    }
  }

  // serviceWorker/src/page/worker-registry.ts
  var WorkerRegistry = class {
    constructor() {
      this.workers = /* @__PURE__ */ new Set();
      this.last = /* @__PURE__ */ new Map();
    }
    get size() {
      return this.workers.size;
    }
    add(worker) {
      this.workers.add(worker);
      for (const message of this.last.values()) worker.postMessage(message);
    }
    remove(worker) {
      this.workers.delete(worker);
    }
    // kept for the workers created later only (F-60: the live ones already have what the message holds)
    remember(message) {
      this.last.set(message.funcName, message);
    }
    broadcast(message) {
      this.last.set(message.funcName, message);
      for (const worker of this.workers) {
        try {
          worker.postMessage(message);
        } catch {
        }
      }
    }
  };

  // serviceWorker/src/page/ad-state.ts
  var AdState = class {
    constructor(onChange) {
      this.onChange = onChange;
      this.blocking = /* @__PURE__ */ new Set();
      this.last = false;
    }
    set(worker, blocking) {
      if (blocking) this.blocking.add(worker);
      else this.blocking.delete(worker);
      const now = this.blocking.size > 0;
      if (now === this.last) return;
      this.last = now;
      try {
        this.onChange(now);
      } catch {
      }
    }
    // a worker that ends takes its break with it
    remove(worker) {
      this.set(worker, false);
    }
  };

  // serviceWorker/src/modules/stream/interface/stream.enum.ts
  var StreamType = /* @__PURE__ */ ((StreamType2) => {
    StreamType2["PICTURE"] = "picture-by-picture";
    StreamType2["POPOUT"] = "popout";
    StreamType2["MOBILE_WEB"] = "mobile_web";
    StreamType2["AUTOPLAY"] = "autoplay";
    StreamType2["THUNDERDOME"] = "thunderdome";
    StreamType2["EMBED"] = "embed";
    StreamType2["FRONTPAGE"] = "frontpage";
    StreamType2["SITE"] = "site";
    StreamType2["EXTERNAL"] = "external";
    StreamType2["DNS"] = "dns";
    return StreamType2;
  })(StreamType || {});

  // serviceWorker/src/modules/stream/backup-type.ts
  var ANONYMOUS = "~anon";
  var HOME_BACKUP_TYPES = ["channel_home_live", "dashboard"];

  // serviceWorker/src/page/diagnostics.ts
  var oneOf = (...values) => (value) => typeof value === "string" && values.includes(value) ? value : void 0;
  var matching = (pattern) => (value) => typeof value === "string" && value.length <= 120 && pattern.test(value) ? value : void 0;
  var count = (value) => typeof value === "number" && Number.isFinite(value) && value >= 0 ? Math.round(value) : void 0;
  var seconds = (value) => typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 31536e3 ? Math.round(value * 10) / 10 : void 0;
  var flag = (value) => typeof value === "boolean" ? value : void 0;
  var either = (...checks) => (value) => {
    for (const check of checks) {
      const result = check(value);
      if (result !== void 0) return result;
    }
    return void 0;
  };
  var LEVELS = ["info", "warn", "error"];
  var ERROR_NAME = /^(?:[A-Z][A-Za-z]{0,30}(?:Error|Exception)|Error|string|number|boolean|undefined|object|symbol|bigint|function)$/;
  var CODEC = /^(?:avc1|avc3|hvc1|hev1|av01|vp09|vp08|vp8|vp9|mp4a|opus|ac-3|ec-3|flac|mp3)(?:\.[A-Za-z0-9]{1,12}){0,6}$/;
  var codecs = (value) => {
    if (typeof value !== "string" || value.length > 120) return void 0;
    const list = value.split(",");
    return list.length <= 4 && list.every((codec) => CODEC.test(codec)) ? value : void 0;
  };
  var QUALITY = /^(?:[0-9]{3,4}p[0-9]{0,3}|audio_only|chunked)$/;
  var ARCHIVE = "archive";
  var BACKUPS = [...Object.values(StreamType), `${"site" /* SITE */}@android`, `${"picture-by-picture" /* PICTURE */}@android`, ...HOME_BACKUP_TYPES, `${"autoplay" /* AUTOPLAY */}${ANONYMOUS}`];
  var httpStatus = (value) => typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= 999 ? value : void 0;
  var signed = (value) => typeof value === "number" && Number.isFinite(value) && Math.abs(value) <= 1e6 ? Math.round(value) || 0 : void 0;
  var offset = (value) => typeof value === "number" && Number.isFinite(value) && Math.abs(value) <= 3600 ? Math.round(value * 100) / 100 || 0 : void 0;
  var OUTCOMES = ["clean", "ads", "behind", "noMaster", "noToken", "status"];
  var FIELDS = {
    load: { player: matching(/^(?:[0-9a-f]{1,64}|unknown)$/), worker: oneOf("injected", "fallback") },
    breakStart: { kind: oneOf("stitched", "csai"), roll: oneOf("preroll", "midroll", "unknown"), declared: seconds, quality: matching(QUALITY) },
    breakEnd: {
      result: oneOf("blocked", "passed"),
      seconds,
      backup: oneOf(...BACKUPS, ARCHIVE),
      quality: matching(QUALITY),
      replaced: count,
      blanked: count,
      restarts: count,
      firstCleanMs: count,
      tried: count
    },
    adPassed: { via: oneOf("segments", "ui"), segments: count },
    stall: { track: oneOf("video", "audio", "both", "unknown"), seconds, purple: flag, hidden: flag },
    restart: { why: oneOf("sequenceBack", "segmentRepeat", "stuck", "afterBlank", "archiveIn", "archiveOut", "decoderNudge", "wedge", "wedgeReload", "resumeReload", "resumeFocus", "resumeHidden"), count },
    decode: {
      codec: codecs,
      width: count,
      height: count,
      dropped: count,
      corrupted: count,
      total: count
    },
    playerError: { code: either(count, matching(/^(?:[0-9]{1,6}|unknown)$/)), source: oneOf("media", "twitch") },
    error: { name: (value) => matching(ERROR_NAME)(value) ?? "Error", where: oneOf("playlist", "usher", "diagnostics") },
    backupTry: { backup: oneOf(...BACKUPS), outcome: oneOf(...OUTCOMES), status: httpStatus, ms: count },
    request: { what: oneOf("token", "usher", "playlist", "integrity"), status: httpStatus, backup: oneOf(...BACKUPS) },
    avsync: { offset, moment: oneOf("breakStart", "breakEnd", "restart", "stitch", "backup", "again", "periodic") },
    quality: { name: either(matching(QUALITY), oneOf("auto")) },
    token: { hideAds: flag, showAds: flag, serverAds: flag, adblock: flag },
    conflict: { what: oneOf("worker", "fetch", "xhr"), when: oneOf("before", "after") },
    gapJump: { track: oneOf("video", "audio", "both", "unknown"), seconds },
    stitch: { again: signed }
  };
  var DATA_KEYS = Object.fromEntries(Object.entries(FIELDS).map(([type, fields]) => [type, Object.keys(fields)]));
  var own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
  var normalizeChannel = (value) => {
    const channel = typeof value === "string" ? value.trim().toLowerCase() : "";
    return /^[a-z0-9_]{1,25}$/.test(channel) ? channel : "";
  };
  function sanitizeEntry(raw) {
    if (!raw || typeof raw.type !== "string" || !own(FIELDS, raw.type)) return null;
    if (typeof raw.at !== "number" || !Number.isFinite(raw.at) || !LEVELS.includes(raw.level)) return null;
    const type = raw.type;
    const data = {};
    if (raw.data && typeof raw.data === "object") {
      for (const [key, check] of Object.entries(FIELDS[type])) {
        if (!own(raw.data, key)) continue;
        const value = check(raw.data[key]);
        if (value !== void 0) data[key] = value;
      }
    }
    const entry = { at: Math.round(raw.at), channel: normalizeChannel(raw.channel), level: raw.level, type };
    if (Object.keys(data).length) entry.data = data;
    return entry;
  }
  var PLAYER_BUILD_LENGTH = 12;
  function playerBuild(script, url = "") {
    const pattern = /amazon-ivs-wasmworker\.min-([0-9a-f]{1,64})\.js/i;
    const match = pattern.exec(script ?? "") ?? pattern.exec(url);
    return match ? match[1].toLowerCase().slice(0, PLAYER_BUILD_LENGTH) : "unknown";
  }
  var NOT_CHANNELS = /* @__PURE__ */ new Set(["directory", "search", "settings", "videos", "downloads", "subscriptions", "inventory", "wallet", "drops", "turbo", "p", "store", "jobs", "friends", "messages", "following", "embed", "moderator"]);
  function channelFromPath(pathname) {
    const parts = String(pathname ?? "").split("/").filter(Boolean);
    const first = (parts[0] ?? "").toLowerCase();
    const candidate = first === "popout" || first === "moderator" || first === "embed" ? parts[1] : NOT_CHANNELS.has(first) ? "" : parts[0];
    return normalizeChannel(candidate ?? "");
  }
  var AD_UI = '[data-a-target="video-ad-label"], [data-a-target="video-ad-countdown"]';
  var PLAYER_ERROR = '[data-a-target="player-overlay-content-gate"]';
  var FLUSH_MS = 1e3;
  var SETTINGS_WAIT_MS = 5e3;
  var TICK_MS6 = 1e3;
  var MIN_STALL_MS = 500;
  var LOAD_GRACE_MS = 5e3;
  var LONG_STALL_MS = 6e4;
  var PURPLE_MS = 3e3;
  var FROZEN_MS = 2e3;
  var DECODE_MS = 3e5;
  var PASSED_MS = 3e4;
  var WHITELIST_MS = 1e4;
  var LOAD_SAME_MS = 1e4;
  var CSAI_ROLL_MS = 1e4;
  var REQUEST_SAME_MS = 6e4;
  var AV_DELAY_MS = 2e3;
  var AV_AGAIN_MS = 1e4;
  var AV_PERIOD_MS = 3e5;
  var AV_LIMIT_S = 0.5;
  var QUALITY_MS = 1e4;
  var QUEUE_LIMIT = 500;
  var SOURCE_URLS = 16;
  var RECENT_SOURCES = 8;
  var EDGE_S3 = 0.1;
  var MEDIA_EVENTS = ["loadstart", "emptied", "waiting", "playing", "pause", "seeking", "error"];
  var codecsOf = (mime) => {
    const match = /codecs\s*=\s*"?([^";]+)"?/i.exec(mime ?? "");
    return match ? match[1].split(",").map((codec) => codec.trim()).filter(Boolean) : [];
  };
  var kindOf = (mime) => {
    const text2 = String(mime ?? "");
    const audio = AUDIO.test(text2);
    const video = VIDEO.test(text2) || !audio && /^video\//i.test(text2);
    return audio && video ? "both" : video ? "video" : audio ? "audio" : "unknown";
  };
  var qualityName = (quality) => typeof quality === "string" ? quality.replace(/\s*\(source\)\s*$/i, "").trim() || void 0 : void 0;
  var isNative = (fn) => {
    try {
      return /\[native code\]/.test(Function.prototype.toString.call(fn));
    } catch {
      return false;
    }
  };
  var Diagnostics = class {
    constructor(deps) {
      this.deps = deps;
      this.enabled = true;
      this.settingsKnown = false;
      this.failed = false;
      this.queue = [];
      this.flushTimer = null;
      this.whitelist = /* @__PURE__ */ new Set();
      this.whitelistedAt = /* @__PURE__ */ new Map();
      this.lastChannel = "";
      this.workers = /* @__PURE__ */ new WeakMap();
      this.loads = /* @__PURE__ */ new Map();
      this.blocking = /* @__PURE__ */ new Map();
      this.current = null;
      this.purpleAt = -Infinity;
      this.passed = null;
      this.uiSeen = 0;
      this.uiAt = -Infinity;
      this.overlayShown = false;
      this.requests = /* @__PURE__ */ new Map();
      this.loadNow = null;
      this.notNative = [];
      this.hooked = null;
      this.avTimers = /* @__PURE__ */ new Map();
      this.av = { bad: false, at: -Infinity };
      this.quality = { at: -Infinity, timer: null };
      this.bufferTypes = /* @__PURE__ */ new WeakMap();
      this.sources = /* @__PURE__ */ new WeakMap();
      this.recentSources = [];
      this.sourceUrls = /* @__PURE__ */ new Map();
      this.interval = null;
      this.video = null;
      // ---- entries
      this.now = () => this.timers.now();
      const t = deps.timers ?? {};
      this.timers = {
        now: t.now ?? (() => Date.now()),
        setTimeout: t.setTimeout ?? ((run, ms) => globalThis.setTimeout(run, ms)),
        clearTimeout: t.clearTimeout ?? ((id) => globalThis.clearTimeout(id)),
        setInterval: t.setInterval ?? ((run, ms) => globalThis.setInterval(run, ms)),
        clearInterval: t.clearInterval ?? ((id) => globalThis.clearInterval(id))
      };
      this.startedAt = this.now();
      this.media = this.freshMedia();
    }
    // ---- inputs from index.ts
    // the content script's setSettings: `diagnostics` (default on) and the whitelist
    setSettings(value) {
      this.guard(() => {
        const was = this.enabled;
        this.enabled = value?.diagnostics !== false;
        this.settingsKnown = true;
        this.whitelist = new Set((Array.isArray(value?.whitelist) ? value.whitelist : []).map(normalizeChannel).filter(Boolean));
        this.whitelistedAt.clear();
        if (!this.enabled) return this.stop();
        if (!was) this.watch();
        this.flush();
      });
    }
    // a worker the page created: with Purple's code (the original script read) or without it (fallback)
    workerCreated(worker, script, url) {
      this.guard(() => {
        const player = playerBuild(script, url);
        this.workers.set(worker, { player, channel: "" });
        if (script === null) {
          this.add("load", "warn", { player, worker: "fallback" });
          this.afterLoad(this.channel());
        }
      });
    }
    workerEvent(worker, event) {
      this.guard(() => {
        if (!this.enabled || !event || typeof event.type !== "string") return;
        const info = this.workers.get(worker);
        const named = normalizeChannel(event.channel);
        if (named) {
          this.lastChannel = named;
          if (info) info.channel = named;
        }
        const channel = named || info?.channel || this.channel();
        const current = this.current;
        switch (event.type) {
          case "channelLoaded":
            return this.load(worker, channel);
          case "whitelisted":
            if (channel) this.whitelistedAt.set(channel, this.now());
            return;
          case "backupUsed":
            if (current) {
              current.backup = typeof event.playerType === "string" ? event.playerType : void 0;
              current.quality = qualityName(event.quality);
              this.servedBy(current, current.backup);
            }
            return;
          // F-62 (T-877): the live archive serves the break; its first playlist in the break names its quality
          case "archiveUsed":
            if (current) {
              current.backup = ARCHIVE;
              current.quality = qualityName(event.quality);
              this.servedBy(current, ARCHIVE);
            }
            return;
          // the restart into the archive (count 1; without archiveUsed when the break already had it: its quality is then
          // not known) and out of it (0)
          case "archiveRestart": {
            const into = event.count === 1;
            this.purpleAt = this.now();
            if (current) {
              current.restarts++;
              if (into && current.backup !== ARCHIVE) {
                current.backup = ARCHIVE;
                current.quality = void 0;
              }
            }
            this.scheduleAv("restart");
            return this.add("restart", "info", { why: into ? "archiveIn" : "archiveOut" }, channel);
          }
          case "segmentsReplaced":
            if (current) current.replaced += Number(count(event.count) ?? 0);
            return;
          case "blankInserted":
            if (current) current.blanked += Number(count(event.count) ?? 0);
            return;
          case "sequenceRestart":
          case "segmentRepeat":
          case "blankRestart":
            this.purpleAt = this.now();
            if (current) current.restarts++;
            this.scheduleAv("restart");
            return this.add("restart", "info", { why: event.type === "sequenceRestart" ? "sequenceBack" : event.type === "segmentRepeat" ? "segmentRepeat" : "afterBlank", count: event.count }, channel);
          // F-65 (T-881): the player goes on in a flow with other numbers, marked in place of a restart
          case "stitchMarked":
            this.scheduleAv("stitch");
            return this.add("stitch", "info", { again: event.count }, channel);
          case "adPassed":
            return this.passedSegments(Number(count(event.count) ?? 0), channel);
          case "error":
            return this.add("error", "error", { name: event.name, where: event.where }, channel);
          case "backupTried":
            return this.backupTried(event);
          case "playlistClean":
            if (current && current.firstCleanAt == null) current.firstCleanAt = this.now();
            return;
          case "requestFailed":
            return this.requestFailed(event, channel);
          case "tokenFlags":
            return this.tokenFlags(event, channel);
        }
      });
    }
    // a worker's main playlist entered or left a break Purple blocks (F-30); the page is in a break while any worker is.
    // `info`: what the worker's adState says of the break at its start (kind, roll, announced length, quality)
    adState(worker, blocking, info) {
      this.guard(() => {
        if (blocking) {
          const kind = info?.kind === "stitched" || info?.kind === "csai" ? info.kind : void 0;
          this.blocking.set(worker, { kind, roll: info?.roll, declared: info?.declared, quality: qualityName(info?.quality) });
        } else this.blocking.delete(worker);
        if (this.blocking.size && !this.current && this.enabled) this.startBreak(worker);
        else if (!this.blocking.size && this.current) this.endBreak();
      });
    }
    // Purple's own pause and play or reload of the player (E6, F-15, F-24, F-28)
    purpleRestart() {
      this.guard(() => {
        this.purpleAt = this.now();
        this.scheduleAv("restart");
      });
    }
    // F-36 (T-841): the page restarted a player that stood with media ahead (page/stuck-restart.ts): a restart line with
    // the whole seconds it stood, and the measure after a restart
    stuckRestarted(seconds2, _ahead) {
      this.guard(() => {
        if (!this.enabled) return;
        this.purpleAt = this.now();
        this.scheduleAv("restart");
        this.add("restart", "warn", { why: "stuck", count: Math.round(seconds2) }, this.channel());
      });
    }
    // F-44, F-45 (T-851): the page nudged a stopped decoder (count: the seconds moved), or paused and played or reloaded a
    // player whose decoder gave no frames after a break (count: 1); F-57, F-58 (T-858): played a player left paused after
    // a reload, back in a visible tab or in a hidden one (count: 1)
    pageRecovery(why, count2) {
      this.guard(() => {
        if (!this.enabled) return;
        if (why !== "decoderNudge") {
          this.purpleAt = this.now();
          this.scheduleAv("restart");
        }
        this.add("restart", "warn", { why, count: Math.round(count2) }, this.channel());
      });
    }
    // F-33 (T-839): the page's <video> moved over a hole in its buffer (page/gap-jump.ts), told before the move: the
    // track whose buffer ends at the playhead
    gapJumped(seconds2, video) {
      this.guard(() => {
        if (!this.enabled) return;
        this.add("gapJump", "warn", { track: this.trackOf(video), seconds: seconds2 }, this.channel());
      });
    }
    // the page's ad request Purple answered (F-04) and its `bp` (preroll, midroll): the roll of a client-side break
    csaiBlocked(bp) {
      this.guard(() => {
        const current = this.current;
        if (!this.enabled || !current || current.started || current.info.kind !== "csai") return;
        current.roll = bp === "preroll" || bp === "midroll" ? bp : "unknown";
        this.writeStart();
      });
    }
    // the player's quality (PlayerQualityChanged, or its `quality` state): its name or auto, when it changes, at most
    // once every QUALITY_MS (the last one of a window at its end)
    qualityChanged(name) {
      this.guard(() => {
        if (!this.enabled || typeof name !== "string") return;
        const value = /^auto$/i.test(name.trim()) ? "auto" : qualityName(name);
        if (!value || value !== "auto" && !QUALITY.test(value)) return;
        const state = this.quality;
        if (state.timer != null) {
          state.pending = value;
          return;
        }
        if (value === state.written) return;
        const wait = state.at + QUALITY_MS - this.now();
        if (wait <= 0) return this.writeQuality(value);
        state.pending = value;
        state.timer = this.timers.setTimeout(
          () => this.guard(() => {
            state.timer = null;
            const pending = state.pending;
            state.pending = void 0;
            if (pending && pending !== state.written) this.writeQuality(pending);
          }),
          wait
        );
      });
    }
    // the page's Worker, fetch and XMLHttpRequest.prototype.open before Purple replaces them: the ones another script
    // replaced first (their source is not native code)
    noteNatives(functions) {
      this.guard(() => {
        this.notNative = Object.entries(functions).filter(([, fn]) => typeof fn === "function" && !isNative(fn)).map(([what]) => what);
      });
    }
    // whether Purple's Worker, fetch and XHR hooks are still the page's, asked at each load
    setHooked(check) {
      this.hooked = check;
    }
    // a worker that ends takes its break with it
    workerGone(worker) {
      this.adState(worker, false);
    }
    // Hooks the Media Source (to know each SourceBuffer's type and the MediaSource behind a <video>) and listens to the
    // media events of the page. Installed when the bundle loads, before the player builds anything.
    install() {
      this.guard(() => {
        const self2 = this;
        const win = this.deps.window;
        const MediaSource = win?.MediaSource;
        const add = MediaSource?.prototype?.addSourceBuffer;
        if (typeof add === "function") {
          MediaSource.prototype.addSourceBuffer = function(type, ...rest) {
            const buffer = add.call(this, type, ...rest);
            self2.guard(() => self2.noteBuffer(this, buffer, type));
            return buffer;
          };
        }
        const changeType = win?.SourceBuffer?.prototype?.changeType;
        if (typeof changeType === "function") {
          win.SourceBuffer.prototype.changeType = function(type, ...rest) {
            const result = changeType.call(this, type, ...rest);
            self2.guard(() => self2.enabled && self2.bufferTypes.set(this, String(type)));
            return result;
          };
        }
        const URLs = win?.URL;
        const create = URLs?.createObjectURL;
        if (typeof create === "function" && typeof MediaSource === "function") {
          URLs.createObjectURL = function(object, ...rest) {
            const url = create.call(this, object, ...rest);
            self2.guard(() => self2.noteObjectUrl(object, url));
            return url;
          };
        }
        for (const type of MEDIA_EVENTS) this.deps.document?.addEventListener?.(type, (event) => this.guard(() => this.onMedia(event)), true);
        win?.addEventListener?.("pagehide", () => this.flushNow());
      });
    }
    // the entries waiting for their batch, posted now (once the settings are known)
    flushNow() {
      this.guard(() => this.flush());
    }
    channel() {
      return this.lastChannel || channelFromPath(this.deps.window?.location?.pathname ?? "");
    }
    add(type, level, data = {}, channel = this.channel(), at = this.now()) {
      if (!this.enabled) return;
      const entry = sanitizeEntry({ at, channel, level, type, data });
      if (!entry) return;
      this.queue.push(entry);
      if (this.queue.length > QUEUE_LIMIT) this.queue.splice(0, this.queue.length - QUEUE_LIMIT);
      this.schedule(level === "error");
    }
    ready() {
      return this.settingsKnown || this.now() - this.startedAt >= SETTINGS_WAIT_MS;
    }
    schedule(now) {
      if (!this.queue.length) return;
      if (now && this.ready()) return this.flush();
      if (this.flushTimer != null) return;
      const wait = this.ready() ? FLUSH_MS : Math.max(FLUSH_MS, this.startedAt + SETTINGS_WAIT_MS - this.now());
      this.flushTimer = this.timers.setTimeout(() => {
        this.flushTimer = null;
        this.guard(() => this.flush());
      }, wait);
    }
    flush() {
      if (!this.enabled) {
        this.queue = [];
        return;
      }
      if (!this.ready()) return this.schedule(false);
      if (this.flushTimer != null) {
        this.timers.clearTimeout(this.flushTimer);
        this.flushTimer = null;
      }
      const entries = this.queue.splice(0);
      if (entries.length) this.deps.post(entries);
    }
    guard(run) {
      try {
        run();
      } catch (e) {
        this.fail(e);
      }
    }
    // the first failure inside the diagnostics is written once; the player never sees it
    fail(error) {
      if (this.failed) return;
      this.failed = true;
      try {
        this.add("error", "error", { name: error?.name, where: "diagnostics" });
      } catch {
      }
    }
    stop() {
      this.queue = [];
      if (this.flushTimer != null) this.timers.clearTimeout(this.flushTimer);
      this.flushTimer = null;
      if (this.passed) this.timers.clearTimeout(this.passed.timer);
      this.passed = null;
      if (this.current) this.timers.clearTimeout(this.current.startTimer);
      this.current = null;
      for (const timer of this.avTimers.values()) this.timers.clearTimeout(timer);
      this.avTimers.clear();
      this.av = { bad: false, at: -Infinity };
      if (this.quality.timer != null) this.timers.clearTimeout(this.quality.timer);
      this.quality = { at: -Infinity, timer: null };
      this.unwatch();
      this.video = null;
    }
    isWhitelisted(channel) {
      return this.whitelist.has(channel) || this.now() - (this.whitelistedAt.get(channel) ?? -Infinity) <= WHITELIST_MS;
    }
    load(worker, channel) {
      const now = this.now();
      const last = this.loads.get(channel);
      this.dropAgain();
      this.media.loadAt = now;
      this.watch();
      if (last != null && now - last < LOAD_SAME_MS) return;
      this.loads.set(channel, now);
      if (this.loads.size > 32) this.loads.delete(this.loads.keys().next().value);
      this.add("load", "info", { player: this.workers.get(worker)?.player ?? "unknown", worker: "injected" }, channel);
      this.afterLoad(channel);
    }
    // the lines that go with a load: the scripts that replaced Purple's hooks, before Purple or since; the next token
    // flags of the channel
    afterLoad(channel) {
      this.loadNow = { channel, token: false };
      for (const what of this.notNative) this.add("conflict", "warn", { what, when: "before" }, channel);
      let hooked = {};
      try {
        hooked = this.hooked?.() ?? {};
      } catch {
        hooked = {};
      }
      for (const what of ["worker", "fetch", "xhr"]) if (hooked[what] === false) this.add("conflict", "warn", { what, when: "after" }, channel);
    }
    // the ad flags of the page's own token, once per load
    tokenFlags(event, channel) {
      const load = this.loadNow;
      if (!load || load.channel !== channel || load.token || !event.flags || typeof event.flags !== "object") return;
      load.token = true;
      const { hideAds, showAds, serverAds, adblock } = event.flags;
      this.add("token", "info", { hideAds, showAds, serverAds, adblock }, channel);
    }
    // a request of the worker that failed; the same one of a channel once every REQUEST_SAME_MS. A network error is an
    // error; an integrity token missing (status 0 too) and an HTTP status are warnings
    requestFailed(event, channel) {
      const what = event.what;
      if (!["token", "usher", "playlist", "integrity"].includes(what)) return;
      const status = httpStatus(event.status) ?? 0;
      const backup = typeof event.playerType === "string" && BACKUPS.includes(event.playerType) ? event.playerType : void 0;
      const key = `${channel}|${what}|${status}|${backup ?? ""}`;
      const now = this.now();
      if (now - (this.requests.get(key) ?? -Infinity) < REQUEST_SAME_MS) return;
      this.requests.set(key, now);
      if (this.requests.size > 200) {
        for (const [old, at] of this.requests) if (now - at >= REQUEST_SAME_MS) this.requests.delete(old);
      }
      const data = { what, status };
      if (backup) data.backup = backup;
      this.add("request", status === 0 && what !== "integrity" ? "error" : "warn", data, channel);
    }
    writeQuality(name) {
      this.quality.written = name;
      this.quality.at = this.now();
      this.add("quality", "info", { name });
    }
    // ---- breaks
    startBreak(worker) {
      const channel = this.workers.get(worker)?.channel || this.channel();
      const info = this.blocking.get(worker) ?? {};
      const silent = this.isWhitelisted(channel);
      const current = { start: this.now(), channel, info, replaced: 0, blanked: 0, restarts: 0, passed: false, silent, tried: /* @__PURE__ */ new Set(), tries: /* @__PURE__ */ new Set(), served: /* @__PURE__ */ new Set(), started: false, startTimer: null };
      this.current = current;
      if (silent) return;
      this.scheduleAv("breakStart");
      if (info.kind === "csai" && !info.roll) current.startTimer = this.timers.setTimeout(() => this.guard(() => this.writeStart()), CSAI_ROLL_MS);
      else this.writeStart();
    }
    // breakStart, at the break's start: its kind, roll (unknown when neither the playlist nor the ad request said it),
    // the length its pod is announced to last and the player's quality
    writeStart() {
      const current = this.current;
      if (!current || current.started || current.silent) return;
      current.started = true;
      this.timers.clearTimeout(current.startTimer);
      const { kind, declared, quality } = current.info;
      const data = {};
      if (kind) data.kind = kind;
      data.roll = current.info.roll ?? current.roll ?? "unknown";
      if (declared != null) data.declared = declared;
      if (quality) data.quality = quality;
      this.add("breakStart", "info", data, current.channel, current.start);
    }
    endBreak() {
      const current = this.current;
      if (current.silent || this.isWhitelisted(current.channel)) {
        this.timers.clearTimeout(current.startTimer);
        this.current = null;
        return;
      }
      this.writeStart();
      this.current = null;
      this.flushPassed(true);
      const now = this.now();
      const data = {
        result: current.passed ? "passed" : "blocked",
        seconds: (now - current.start) / 1e3,
        replaced: current.replaced,
        blanked: current.blanked,
        restarts: current.restarts,
        tried: current.tried.size
      };
      if (current.backup) data.backup = current.backup;
      if (current.quality) data.quality = current.quality;
      if (current.firstCleanAt != null) data.firstCleanMs = current.firstCleanAt - current.start;
      this.add("breakEnd", current.passed ? "warn" : "info", data, current.channel);
      this.scheduleAv("breakEnd");
    }
    // a backup type's outcome in the break: written the first time the break sees it, with the time since its start
    backupTried(event) {
      const current = this.current;
      const type = event.playerType;
      if (!current || current.silent || typeof type !== "string" || !BACKUPS.includes(type) || !OUTCOMES.includes(event.outcome)) return;
      current.tried.add(type);
      const key = `${type}|${event.outcome}`;
      if (current.tries.has(key)) return;
      current.tries.add(key);
      const data = { backup: type, outcome: event.outcome, ms: this.now() - current.start };
      if (event.outcome === "status") data.status = httpStatus(event.status) ?? 0;
      this.add("backupTry", event.outcome === "clean" ? "info" : "warn", data, current.channel);
    }
    // ad segments the player got (the worker counts each once): one entry at once, the ones after it in the same
    // PASSED_MS window in one entry at its end
    passedSegments(segments, channel) {
      if (segments <= 0 || this.isWhitelisted(channel)) return;
      if (this.current) this.current.passed = true;
      const now = this.now();
      if (this.passed && now < this.passed.until && this.passed.channel === channel) {
        this.passed.pending += segments;
        return;
      }
      this.flushPassed(true);
      this.add("adPassed", "warn", { via: "segments", segments }, channel);
      this.openPassed(channel, now);
    }
    openPassed(channel, now) {
      this.passed = { until: now + PASSED_MS, pending: 0, channel, timer: this.timers.setTimeout(() => this.guard(() => this.flushPassed(false)), PASSED_MS) };
    }
    // the window's pending segments; `last`: no window after it
    flushPassed(last) {
      const open = this.passed;
      if (!open) return;
      this.timers.clearTimeout(open.timer);
      this.passed = null;
      if (!open.pending || this.isWhitelisted(open.channel)) return;
      this.add("adPassed", "warn", { via: "segments", segments: open.pending }, open.channel);
      if (!last) this.openPassed(open.channel, this.now());
    }
    // ---- Media Source
    noteBuffer(source, buffer, type) {
      if (!this.enabled || !buffer || typeof buffer !== "object") return;
      this.bufferTypes.set(buffer, String(type));
      const list = this.sources.get(source) ?? [];
      list.push(buffer);
      this.sources.set(source, list);
      if (!this.recentSources.includes(source)) {
        this.recentSources.push(source);
        if (this.recentSources.length > RECENT_SOURCES) this.recentSources.shift();
      }
    }
    noteObjectUrl(object, url) {
      const MediaSource = this.deps.window?.MediaSource;
      if (!this.enabled || typeof url !== "string" || typeof MediaSource !== "function" || !(object instanceof MediaSource)) return;
      this.sourceUrls.set(url, object);
      if (this.sourceUrls.size > SOURCE_URLS) this.sourceUrls.delete(this.sourceUrls.keys().next().value);
    }
    // the MediaSource behind a <video>: by its blob URL or srcObject, else the newest one not closed that has
    // SourceBuffers (on Firefox the video was not found by its URL and the page had more than one open, so the decode
    // line went without its codec, 2026-11-21)
    sourceOf(video) {
      const object = video?.srcObject;
      if (object && this.sources.has(object)) return object;
      const src = video?.currentSrc || video?.src;
      if (src && this.sourceUrls.has(src)) return this.sourceUrls.get(src);
      const open = this.recentSources.filter((source) => source?.readyState !== "closed" && (this.sources.get(source)?.length ?? 0) > 0);
      return open.length ? open[open.length - 1] : null;
    }
    buffersOf(video) {
      const source = this.sourceOf(video);
      return (source ? this.sources.get(source) ?? [] : []).map((buffer) => ({ buffer, type: this.bufferTypes.get(buffer) ?? "" }));
    }
    // the track that ran dry: the SourceBuffer with nothing left past the playhead; both when the one SourceBuffer holds
    // both tracks (fMP4) or when the audio's and the video's ran dry
    trackOf(video) {
      const time = Number(video?.currentTime);
      let audio = false;
      let picture = false;
      for (const { buffer, type } of this.buffersOf(video)) {
        let dry;
        try {
          const ranges = buffer.buffered;
          dry = !ranges || ranges.length === 0 || ranges.end(ranges.length - 1) - time <= EDGE_S3;
        } catch {
          continue;
        }
        if (!dry) continue;
        const kind = kindOf(type);
        if (kind === "both") return "both";
        if (kind === "audio") audio = true;
        if (kind === "video") picture = true;
      }
      return audio && picture ? "both" : picture ? "video" : audio ? "audio" : "unknown";
    }
    // the codecs the main <video> decodes, from its SourceBuffers' types, the video's first
    codecOf(video) {
      const buffers = this.buffersOf(video);
      const rank = (type) => kindOf(type) === "audio" ? 1 : 0;
      const codecs2 = buffers.sort((a, b) => rank(a.type) - rank(b.type)).flatMap(({ type }) => codecsOf(type));
      return [...new Set(codecs2)].join(",").slice(0, 120);
    }
    // the audio SourceBuffer's buffered end minus the video's, with one of each (TS); none with one SourceBuffer for both.
    // T-839: each end is the end of the range that holds the playhead (else the first one after it, else the last one):
    // after a restart the timeline starts over at 0 and a few ms of the old one can stay past the new ranges
    avOffset(video) {
      const buffers = this.buffersOf(video);
      const audio = buffers.filter(({ type }) => kindOf(type) === "audio");
      const picture = buffers.filter(({ type }) => kindOf(type) === "video");
      if (audio.length !== 1 || picture.length !== 1) return null;
      const time = Number(video?.currentTime);
      const end = (buffer) => {
        try {
          const ranges = buffer.buffered;
          if (!ranges || !ranges.length) return null;
          if (Number.isFinite(time)) {
            for (let i = 0; i < ranges.length; i++) if (Number(ranges.end(i)) >= time - EDGE_S3) return Number(ranges.end(i));
          }
          return Number(ranges.end(ranges.length - 1));
        } catch {
          return null;
        }
      };
      const audioEnd = end(audio[0].buffer);
      const videoEnd = end(picture[0].buffer);
      return audioEnd == null || videoEnd == null || !Number.isFinite(audioEnd - videoEnd) ? null : audioEnd - videoEnd;
    }
    // T-878: another source serves the break: the gap at its first segments
    servedBy(current, source) {
      if (!source || current.silent || current.served.has(source)) return;
      current.served.add(source);
      this.scheduleAv("backup");
    }
    // the gap AV_DELAY_MS after the moment (AV_AGAIN_MS for `again`); a moment again before then measures once, after the
    // last. Sources that take turns do not put off the reading due (`backup`)
    scheduleAv(moment) {
      if (!this.enabled) return;
      const previous = this.avTimers.get(moment);
      if (previous != null && moment === "backup") return;
      if (previous != null) this.timers.clearTimeout(previous);
      this.avTimers.set(
        moment,
        this.timers.setTimeout(
          () => this.guard(() => {
            this.avTimers.delete(moment);
            this.measureAv(moment);
          }),
          moment === "again" ? AV_AGAIN_MS : AV_DELAY_MS
        )
      );
    }
    // a new load's player has other buffers: the reading due for the old one's is dropped
    dropAgain() {
      this.timers.clearTimeout(this.avTimers.get("again"));
      this.avTimers.delete("again");
    }
    // `periodic`: written only while the gap is over AV_LIMIT_S
    measureAv(moment) {
      if (!this.enabled) return;
      const video = this.mainVideo();
      const gap = video ? this.avOffset(video) : null;
      this.av.at = this.now();
      if (gap == null) {
        this.av.bad = false;
        return;
      }
      const bad = Math.abs(gap) > AV_LIMIT_S;
      this.av.bad = bad;
      if (moment === "periodic" && !bad) return;
      this.add("avsync", bad ? "warn" : "info", { offset: gap, moment });
      if (bad && moment !== "again" && moment !== "periodic") this.scheduleAv("again");
    }
    // ---- the main <video>
    freshMedia() {
      return { loadAt: this.now(), lastTime: null, lastTickAt: this.now(), stall: null, stuck: false, frames: null, framesAt: this.now(), frozen: null, decode: null, base: { dropped: 0, corrupted: 0, total: 0 } };
    }
    // the Twitch player's <video>: the largest one (picture-by-picture has a smaller one), the first on a tie
    mainVideo() {
      const videos = [...this.deps.document?.querySelectorAll?.("video") ?? []];
      let best = null;
      let bestArea = -1;
      for (const video of videos) {
        const rect = video.getBoundingClientRect?.();
        const area = rect ? Math.max(0, rect.width) * Math.max(0, rect.height) : 0;
        if (area > bestArea) {
          best = video;
          bestArea = area;
        }
      }
      return best;
    }
    follow(video) {
      if (video === this.video) return;
      this.video = video;
      this.media = this.freshMedia();
    }
    watch() {
      if (this.interval != null || !this.enabled) return;
      this.interval = this.timers.setInterval(() => this.guard(() => this.tick()), TICK_MS6);
    }
    unwatch() {
      if (this.interval == null) return;
      this.timers.clearInterval(this.interval);
      this.interval = null;
    }
    onMedia(event) {
      if (!this.enabled) return;
      const target = event?.target;
      if (!target || String(target.tagName ?? "").toUpperCase() !== "VIDEO") return;
      this.watch();
      if (target !== this.mainVideo()) return;
      this.follow(target);
      const media = this.media;
      switch (event.type) {
        case "loadstart":
        case "emptied": {
          this.endStall(this.now());
          this.endFrozen(this.now(), true);
          media.loadAt = this.now();
          media.decode = null;
          media.frames = null;
          media.stuck = false;
          const quality = typeof target.getVideoPlaybackQuality === "function" ? target.getVideoPlaybackQuality() : null;
          if (quality) media.base = { dropped: Number(quality.droppedVideoFrames) || 0, corrupted: Number(quality.corruptedVideoFrames) || 0, total: Number(quality.totalVideoFrames) || 0 };
          return;
        }
        case "waiting":
          return this.startStall(target, this.now());
        case "playing":
          return this.endStall(this.now());
        case "pause":
        case "seeking":
          this.endStall(this.now());
          return this.endFrozen(this.now(), false);
        case "error": {
          const code = target.error?.code;
          return this.add("playerError", "error", { code: typeof code === "number" ? code : "unknown", source: "media" });
        }
      }
    }
    startStall(video, start) {
      const media = this.media;
      if (media.stall || video.paused || video.seeking || video.ended || start - media.loadAt < LOAD_GRACE_MS) return;
      media.stall = { start, track: this.trackOf(video), purple: Math.abs(start - this.purpleAt) <= PURPLE_MS, hidden: this.deps.document?.visibilityState === "hidden" };
    }
    endStall(end) {
      const stall = this.media.stall;
      if (!stall) return;
      this.media.stall = null;
      if (end - stall.start < MIN_STALL_MS) return;
      this.add("stall", "warn", { track: stall.track, seconds: (end - stall.start) / 1e3, purple: stall.purple, hidden: stall.hidden }, this.channel(), stall.start);
    }
    // `drop`: the picture's state is unknown from here (a new load): nothing is written
    endFrozen(end, drop) {
      const frozen = this.media.frozen;
      this.media.frozen = null;
      this.media.frames = null;
      if (!frozen || drop || end - frozen.start < MIN_STALL_MS) return;
      this.add("stall", "warn", { track: "video", seconds: (end - frozen.start) / 1e3, purple: frozen.purple, hidden: false }, this.channel(), frozen.start);
    }
    tick() {
      if (!this.enabled) return this.unwatch();
      const video = this.mainVideo();
      if (!video) {
        this.video = null;
        return this.unwatch();
      }
      this.follow(video);
      const now = this.now();
      const media = this.media;
      const time = Number(video.currentTime);
      const active = !video.paused && !video.seeking && !video.ended;
      const moved = media.lastTime != null && time > media.lastTime;
      if (active) {
        if (moved) {
          this.endStall(now);
          media.stuck = false;
        } else if (media.stall && now - media.stall.start >= LONG_STALL_MS) {
          this.endStall(now);
          media.stuck = true;
        } else if (media.lastTime != null && !media.stall && !media.stuck && Number(video.readyState) < 3 && now - media.loadAt >= LOAD_GRACE_MS) {
          this.startStall(video, Math.max(media.lastTickAt, media.loadAt + LOAD_GRACE_MS));
        }
      }
      const quality = typeof video.getVideoPlaybackQuality === "function" ? video.getVideoPlaybackQuality() : null;
      if (quality) {
        this.frozenCheck(video, quality, active, moved, now);
        this.decodeCheck(video, quality, active, now);
      }
      this.overlays(now);
      if (this.av.bad && now - this.av.at >= AV_PERIOD_MS) this.measureAv("periodic");
      media.lastTime = time;
      media.lastTickAt = now;
    }
    // the picture stands still while the time moves (Chromium stops decoding the picture of a hidden tab, and the
    // audio-only quality has no picture: not then)
    frozenCheck(video, quality, active, moved, now) {
      const media = this.media;
      const hidden = this.deps.document?.visibilityState === "hidden";
      if (hidden || !Number(video.videoWidth)) return this.endFrozen(now, true);
      if (!active) return this.endFrozen(now, false);
      const frames = Number(quality.totalVideoFrames);
      if (media.frames == null || frames !== media.frames) {
        this.endFrozen(now, false);
        media.frames = frames;
        media.framesAt = now;
        return;
      }
      if (media.frozen || media.stall || !moved || now - media.framesAt < FROZEN_MS || media.framesAt - media.loadAt < LOAD_GRACE_MS) return;
      media.frozen = { start: media.framesAt, purple: Math.abs(media.framesAt - this.purpleAt) <= PURPLE_MS };
    }
    // at the first frames of a load, when the picture size or the codecs change, and at most every DECODE_MS while
    // playing when frames were dropped or corrupted; the counts since the entry before
    decodeCheck(video, quality, active, now) {
      const media = this.media;
      const width = Number(video.videoWidth) || 0;
      const height = Number(video.videoHeight) || 0;
      const current = { dropped: Number(quality.droppedVideoFrames) || 0, corrupted: Number(quality.corruptedVideoFrames) || 0, total: Number(quality.totalVideoFrames) || 0 };
      if (!width || !current.total) return;
      const base = current.total < media.base.total || current.dropped < media.base.dropped || current.corrupted < media.base.corrupted ? { dropped: 0, corrupted: 0, total: 0 } : media.base;
      const codec = this.codecOf(video);
      const last = media.decode;
      const grew = current.dropped > base.dropped || current.corrupted > base.corrupted;
      const due = !last || last.width !== width || last.height !== height || last.codec !== codec || active && grew && now - last.at >= DECODE_MS;
      if (!due) return;
      const data = { width, height, dropped: current.dropped - base.dropped, corrupted: current.corrupted - base.corrupted, total: current.total - base.total };
      if (codec) data.codec = codec;
      this.add("decode", "info", data);
      media.decode = { codec, width, height, at: now };
      media.base = current;
    }
    // Twitch's ad UI while no worker is in a break (twice in a row, so a break's first poll is not taken for it), and
    // its error overlay: the #NNNN number only
    overlays(now) {
      const doc = this.deps.document;
      const ui = doc?.querySelector?.(AD_UI) != null;
      if (!ui || this.blocking.size || this.isWhitelisted(this.channel())) this.uiSeen = 0;
      else if (++this.uiSeen >= 2 && now - this.uiAt >= PASSED_MS) {
        this.uiAt = now;
        this.add("adPassed", "warn", { via: "ui" });
      }
      const overlay = doc?.querySelector?.(PLAYER_ERROR);
      if (overlay && !this.overlayShown) {
        const number = /#\s?(\d{1,6})\b/.exec(String(overlay.textContent ?? ""))?.[1];
        this.add("playerError", "error", { code: number ? Number(number) : "unknown", source: "twitch" });
      }
      this.overlayShown = overlay != null;
    }
  };

  // serviceWorker/src/modules/stream/kept-sessions.ts
  var KEPT_MAX_AGE_MS = 10 * 6e4;
  var KEPT_MAX_CHANNELS = 4;
  var KEPT_MAX_SESSIONS = 12;
  var KEPT_MAX_VARIANTS = 12;
  var CHANNEL = /^[a-z0-9_]{1,25}$/;
  var TYPE = /^[a-z_-]{1,30}(?:[~@][a-z_-]{1,20})?$/;
  var text = (value, max) => typeof value === "string" && value.length <= max ? value : null;
  function isPlaylistUrl(value) {
    if (typeof value !== "string" || value.length > 4e3) return false;
    try {
      const url = new URL(value);
      return url.protocol === "https:" && url.hostname.endsWith(".ttvnw.net") && url.pathname.endsWith(".m3u8");
    } catch {
      return false;
    }
  }
  var isChannel = (value) => typeof value === "string" && CHANNEL.test(value);
  function sanitizeSessions(value, now, maxAge = KEPT_MAX_AGE_MS) {
    if (!Array.isArray(value)) return [];
    const out = [];
    for (const item of value.slice(0, KEPT_MAX_SESSIONS)) {
      if (!item || typeof item !== "object") continue;
      const { type, variants, at } = item;
      if (typeof type !== "string" || !TYPE.test(type) || !Array.isArray(variants)) continue;
      if (typeof at !== "number" || !Number.isFinite(at) || at > now + 6e4 || now - at > maxAge) continue;
      const kept = [];
      for (const v of variants.slice(0, KEPT_MAX_VARIANTS)) {
        if (!v || typeof v !== "object" || !isPlaylistUrl(v.url)) continue;
        const bandwidth = v.bandwidth;
        kept.push({
          quality: text(v.quality, 60) ?? "",
          resolution: text(v.resolution, 20) ?? "",
          codecs: text(v.codecs, 100) ?? "",
          bandwidth: typeof bandwidth === "number" && Number.isFinite(bandwidth) && bandwidth >= 0 ? bandwidth : 0,
          url: v.url
        });
      }
      if (kept.length) out.push({ type, variants: kept, at });
    }
    return out;
  }
  function sanitizeStore(value, now, maxAge = KEPT_MAX_AGE_MS) {
    if (!value || typeof value !== "object" || Array.isArray(value)) return {};
    const entries = [];
    for (const [channel, entry] of Object.entries(value)) {
      if (!isChannel(channel) || !entry || typeof entry !== "object") continue;
      const sessions = sanitizeSessions(entry.sessions, now, maxAge);
      const at = entry.at;
      if (sessions.length && typeof at === "number" && Number.isFinite(at)) entries.push([channel, { at, sessions }]);
    }
    entries.sort(([, a], [, b]) => b.at - a.at);
    return Object.fromEntries(entries.slice(0, KEPT_MAX_CHANNELS));
  }

  // serviceWorker/src/page/kept-sessions.ts
  var KEPT_STORAGE_KEY = "hls-kept-sessions";
  function createKeptSessions(deps) {
    let store = {};
    let extension = false;
    let enabled = true;
    try {
      const raw = deps.storage?.getItem(KEPT_STORAGE_KEY);
      if (raw) store = sanitizeStore(JSON.parse(raw), deps.now());
    } catch {
      store = {};
    }
    if (Object.keys(store).length) deps.remember(store);
    const writeLocal = () => {
      try {
        if (Object.keys(store).length) deps.storage?.setItem(KEPT_STORAGE_KEY, JSON.stringify(store));
        else deps.storage?.removeItem(KEPT_STORAGE_KEY);
      } catch {
      }
    };
    return {
      // the content script's stored sessions, which it sends at every load (an empty store when it has none or
      // keepBackupSessions is off): it keeps them from now on
      fromExtension(value) {
        extension = true;
        if (!enabled) return;
        store = sanitizeStore(value, deps.now());
        deps.broadcast(store);
      },
      // keepBackupSessions (default on); off, nothing is kept and the userscript's sessions go
      setEnabled(on) {
        enabled = on;
        if (on) return;
        store = {};
        if (!extension) writeLocal();
      },
      // a worker's sessions to keep for its channel (an empty list drops the channel)
      fromWorker(channel, sessions) {
        if (!enabled || !isChannel(channel)) return;
        const now = deps.now();
        const clean = sanitizeSessions(sessions, now);
        const next = { ...store };
        if (clean.length) next[channel] = { at: now, sessions: clean };
        else delete next[channel];
        store = sanitizeStore(next, now);
        deps.remember(store);
        if (extension) deps.post({ type: "purpleKeptSessions", channel, sessions: clean });
        else writeLocal();
      },
      current: () => store
    };
  }

  // serviceWorker/src/index.ts
  var EVENT_LIMIT = 500;
  var debug = false;
  var logger = (...args) => debug && console.log("[Purple]:", ...args);
  var blockCsai = true;
  var forcePopoutToken = true;
  var embedPageToken = true;
  var embedPageTokenLoggedIn = true;
  var widenBufferRemovals = true;
  var jumpBufferGaps = true;
  var restartStuckPlayer = false;
  var decoderNudge = true;
  var postBreakWedge = true;
  var driftCatchUp = true;
  var vodAdBlock = true;
  var hideAdOverlays2 = true;
  var maskHooks = true;
  var restoreMuteAfterReload = true;
  var workerGuard = true;
  var resumePausedPlayer = true;
  var backgroundResume = true;
  var masked = () => maskHooks;
  var csaiBlocked = {};
  var vodAdsBlocked = 0;
  var whitelistedAt = 0;
  (function() {
    const registry = new WorkerRegistry();
    const kept = createKeptSessions({
      storage: (() => {
        try {
          return window.sessionStorage;
        } catch {
          return null;
        }
      })(),
      post: (message) => window.postMessage(message, "*"),
      broadcast: (store) => registry.broadcast({ funcName: "setKeptSessions", value: store }),
      remember: (store) => registry.remember({ funcName: "setKeptSessions", value: store }),
      now: () => Date.now()
    });
    const breakListeners = [];
    const adState = new AdState((blocking) => {
      window.postMessage({ type: "adState", value: blocking }, "*");
      for (const listener of breakListeners) {
        try {
          listener(blocking);
        } catch {
        }
      }
    });
    const playerVideo = createPlayerVideo(document);
    let lastReloadAt = 0;
    const pageStorage = (() => {
      try {
        return window.localStorage;
      } catch {
        return null;
      }
    })();
    const muteRestore = createMuteRestore({ document, timers: window, storage: pageStorage, activated: () => navigator.userActivation?.hasBeenActive !== false, playerState: () => twitchPlayerState() }, playerVideo, () => restoreMuteAfterReload, (how) => {
      logger("Sound back on after the reload:", how);
      recordEvent({ type: "muteRestored", count: 1, why: how, at: Date.now() });
    });
    const playResume = createPlayResume({ document, timers: window, playerState: () => twitchPlayerState() }, playerVideo, () => resumePausedPlayer, () => backgroundResume, (why, outcome) => {
      logger("Player played again:", why, outcome);
      if (outcome === "played") diagnostics.pageRecovery(why === "reload" ? "resumeReload" : why === "focus" ? "resumeFocus" : "resumeHidden", 1);
      recordEvent({ type: "playResumed", why, outcome, count: 1, at: Date.now() });
    });
    const ownPausePlay = () => {
      playResume.ownPause();
      return pausePlayTwitchPlayer();
    };
    const reloadPlayer = () => {
      try {
        muteRestore.beforeReload();
      } catch {
      }
      playResume.ownPause();
      const ok = reloadTwitchPlayer();
      if (ok) {
        lastReloadAt = Date.now();
        drift.afterReload();
        playResume.afterReload();
      }
      return ok;
    };
    const drift = createDriftCatchUp(
      window,
      playerVideo,
      () => driftCatchUp,
      (behind2) => recordEvent({ type: "driftCatchUp", count: Number.isFinite(behind2) ? Math.round(behind2) : 0, at: Date.now() })
    );
    breakListeners.push((blocking) => drift.breakState(blocking));
    const diagnostics = new Diagnostics({ window, document, post: (entries) => window.postMessage({ type: "purpleDiag", entries }, "*") });
    diagnostics.noteNatives({ worker: window.Worker, fetch: window.fetch, xhr: window.XMLHttpRequest?.prototype?.open });
    const readScript = (url) => {
      try {
        const xhr = new XMLHttpRequest();
        xhr.open("GET", url, false);
        xhr.send();
        return xhr.status >= 200 && xhr.status < 300 && typeof xhr.responseText === "string" ? xhr.responseText : null;
      } catch {
        return null;
      }
    };
    const pageWorker = window.Worker;
    class WorkerInjector extends Worker {
      constructor(url, options) {
        var __super = (...args) => {
          super(...args);
          this.injected = false;
          this.started = false;
          // E6: the id of the first player the page created in this worker (its "create" message); the worker dispatches
          // pause and play by it. 1 until a create is seen, as before (the main player's id on twitch.tv).
          // C-13: a player created later in the same worker (the picture-by-picture one) does not take it; once the page
          // deletes that player, the next one it creates does
          this.playerId = 1;
          this.playerCreated = false;
          // what the registry sends to: Purple's messages to its code in this worker
          this.purple = { postMessage: (message) => this.sendFromPurple(message) };
          return this;
        };
        logger("init " + url.toString());
        const script = readScript(url.toString());
        if (script === null) {
          __super(url, options);
          diagnostics.workerCreated(this, null, url.toString());
          return;
        }
        const newBlobStr = `${worker_default}
      ${script}`;
        const newBlob = URL.createObjectURL(new Blob([newBlobStr], { type: "text/javascript" }));
        __super(newBlob, options);
        this.injected = true;
        diagnostics.workerCreated(this, script, url.toString());
        this.addEventListener("message", (event) => onWorkerMessage(this, event));
      }
      // The page's own messages (the player's RPC). The first one is the player's init: nothing from Purple may reach
      // the worker before it (a setIntegrity sent first killed the player worker on twitch.tv), so the worker joins
      // the registry, and gets the current settings, integrity and quality, only then.
      postMessage(message, ...rest) {
        if (message?.funcName === "create" && message.id != null && !this.playerCreated) {
          this.playerId = message.id;
          this.playerCreated = true;
        }
        if (message?.funcName === "delete" && message.id === this.playerId) this.playerCreated = false;
        super.postMessage(message, ...rest);
        if (this.injected && !this.started) {
          this.started = true;
          registry.add(this.purple);
        }
      }
      // Purple's messages; dropped until the player has sent its first one
      sendFromPurple(message) {
        if (this.started) super.postMessage(message);
      }
      terminate() {
        registry.remove(this.purple);
        adState.remove(this);
        diagnostics.workerGone(this);
        super.terminate();
      }
    }
    window.Worker = maskAsNative(WorkerInjector, "Worker", masked);
    guardWorker(
      window,
      WorkerInjector,
      pageWorker,
      () => workerGuard,
      (outcome) => {
        logger("window.Worker assigned by another script:", outcome);
        recordEvent({ type: "workerGuard", why: outcome, count: 1, at: Date.now() });
      },
      (fn, name) => maskAsNative(fn, name, masked)
    );
    function integrity() {
      self.request = fetch;
      registry.broadcast({ funcName: "setGqlBridge", value: true });
      const calls = { fetch: 0, xhr: 0 };
      const checked = { fetch: 0, xhr: 0 };
      const fetchHook = createFetchHook(self.request, {
        onIntegrity: (body) => registry.broadcast({ funcName: "setIntegrity", value: body }),
        onGqlHeaders: (headers) => registry.broadcast({ funcName: "setGqlHeaders", value: headers }),
        forcePopoutToken: () => forcePopoutToken,
        embedPageToken: () => embedPageToken,
        embedPageTokenLoggedIn: () => embedPageTokenLoggedIn,
        blockCsai: () => blockCsai,
        onCsaiBlocked,
        blockAd: blockVodAd,
        onAdBlocked: onVodAdBlocked,
        onCall: () => calls.fetch++
      });
      self.fetch = maskAsNative(fetchHook, "fetch", masked);
      installXhrHook(XMLHttpRequest, () => blockCsai, onCsaiBlocked, () => calls.xhr++, { block: blockVodAd, onBlocked: onVodAdBlocked });
      maskAsNative(XMLHttpRequest.prototype.open, "open", masked);
      maskAsNative(XMLHttpRequest.prototype.send, "send", masked);
      const xhrOpen = XMLHttpRequest.prototype.open;
      const reached = (what) => {
        const yes = calls[what] > checked[what];
        checked[what] = calls[what];
        return yes;
      };
      const xhrCallsThrough = () => {
        try {
          XMLHttpRequest.prototype.open.call(new XMLHttpRequest(), "GET", "data:,");
        } catch {
        }
        return reached("xhr");
      };
      diagnostics.setHooked(() => {
        const fetchReached = reached("fetch");
        const xhrReached = reached("xhr");
        const xhrKept = XMLHttpRequest.prototype.open === xhrOpen || xhrReached || xhrCallsThrough();
        return { worker: buildsOn(window.Worker, WorkerInjector), fetch: window.fetch === fetchHook || fetchReached, xhr: xhrKept };
      });
    }
    function blockVodAd(url) {
      return vodAdBlock && isVodAdRequest(url, window.location?.pathname ?? "");
    }
    function onVodAdBlocked(url) {
      vodAdsBlocked++;
      let host = "";
      try {
        host = new URL(url).hostname;
      } catch {
      }
      logger("VOD ad request blocked:", host, vodAdsBlocked);
      recordEvent({ type: "vodAdBlocked", count: vodAdsBlocked, at: Date.now() });
    }
    function onCsaiBlocked(url) {
      let bp = "other";
      try {
        bp = new URL(url).searchParams.get("bp") || "other";
      } catch {
      }
      csaiBlocked[bp] = (csaiBlocked[bp] ?? 0) + 1;
      logger("CSAI request blocked:", bp, csaiBlocked);
      diagnostics.csaiBlocked(bp);
      recordEvent({ type: "csaiBlocked", bp, count: csaiBlocked[bp], at: Date.now() });
    }
    function onWorkerMessage(worker, event) {
      switch (event?.data?.type) {
        case "purpleEvent": {
          if (event.data.event?.type === "whitelisted") whitelistedAt = Date.now();
          recordEvent(event.data.event);
          diagnostics.workerEvent(worker, event.data.event);
          break;
        }
        // F-30 (T-605): this worker's main playlist entered or left a break Purple blocks; F-31: and its kind
        case "adState": {
          adState.set(worker, event.data.blocking === true);
          diagnostics.adState(worker, event.data.blocking === true, event.data);
          break;
        }
        case "getSettings": {
          window.postMessage({ type: "getSettings", value: null });
          break;
        }
        // F-60: the worker's backup sessions to keep, for the next page
        case "backupSessions": {
          kept.fromWorker(event.data.channel, event.data.sessions);
          break;
        }
        // T-402 (F-06): a GQL request run with the page's fetch from before Purple's hook, answered to that worker
        case "gqlRequest": {
          runGqlRequest(self.request, event.data).then((answer) => worker.sendFromPurple({ funcName: "gqlResponse", value: answer }));
          break;
        }
        case "PlayerQualityChanged": {
          registry.broadcast({ funcName: "setQuality", value: event.data.arg.name });
          diagnostics.qualityChanged(event.data.arg?.name);
          break;
        }
        case "pause": {
          diagnostics.purpleRestart();
          playResume.ownPause();
          worker.sendFromPurple({ funcName: "pause", args: void 0, id: worker.playerId });
          break;
        }
        case "play": {
          diagnostics.purpleRestart();
          worker.sendFromPurple({ funcName: "play", args: void 0, id: worker.playerId });
          break;
        }
        // T-601 (F-15): reload of the player at the end of a break; the worker pauses and plays if it was not done
        case "reload": {
          diagnostics.purpleRestart();
          worker.sendFromPurple({ funcName: "reloadResult", value: { ok: reloadPlayer() } });
          break;
        }
      }
      switch (event?.data?.arg?.key) {
        case "quality": {
          if (!event.data.arg.value.name) break;
          logger("Changed quality by player: " + event.data.arg.value.name);
          registry.broadcast({ funcName: "setQuality", value: event.data.arg.value.name });
          diagnostics.qualityChanged(event.data.arg.value.name);
          break;
        }
        case "state": {
          worker.sendFromPurple({ funcName: event.data.arg.value });
          break;
        }
      }
    }
    function recordEvent(purpleEvent) {
      if (!debug || !window.__purple) return;
      const events = window.__purple.events;
      events.push(purpleEvent);
      if (events.length > EVENT_LIMIT) events.splice(0, events.length - EVENT_LIMIT);
    }
    declareEventWindow();
    integrity();
    if (installBufferRemovalWidening(window, () => widenBufferRemovals)) {
      maskAsNative(window.MediaSource?.prototype?.addSourceBuffer, "addSourceBuffer", masked);
      maskAsNative(window.SourceBuffer?.prototype?.remove, "remove", masked);
    }
    installGapJump({ document, timers: window }, () => jumpBufferGaps, (seconds2, video) => {
      diagnostics.gapJumped(seconds2, video);
      if (video === playerVideo()) setTimeout(() => drift.start(video), 0);
    });
    const nudge = installDecoderNudge({ timers: window }, playerVideo, () => decoderNudge, (from, to) => {
      diagnostics.pageRecovery("decoderNudge", to - from);
      recordEvent({ type: "decoderNudge", count: Math.round(to - from), at: Date.now() });
    });
    if (nudge) breakListeners.push((blocking) => nudge.breakState(blocking));
    const wedge = installPostBreakWedge(
      { document, timers: window, offline: () => navigator.onLine === false },
      playerVideo,
      () => postBreakWedge,
      { pausePlay: () => ownPausePlay(), reload: () => reloadPlayer(), lastReloadAt: () => lastReloadAt },
      (action) => {
        diagnostics.pageRecovery(action === "reload" ? "wedgeReload" : "wedge", 1);
        recordEvent({ type: action === "reload" ? "wedgeReload" : "wedge", count: 1, at: Date.now() });
      }
    );
    if (wedge) breakListeners.push((blocking) => wedge.breakState(blocking));
    installAdOverlayHiding({ document, timers: window }, playerVideo, () => hideAdOverlays2 && Date.now() - whitelistedAt > WHITELIST_MS, (found) => {
      logger("Ad outside the player hidden:", found.sda, found.videos.length);
      recordEvent({ type: "adOverlayHidden", count: found.sda + found.videos.length, at: Date.now() });
    });
    installStuckRestart(
      { document, timers: window },
      () => restartStuckPlayer,
      () => ownPausePlay(),
      (seconds2, ahead2) => {
        diagnostics.stuckRestarted(seconds2, ahead2);
        recordEvent({ type: "stuckRestart", count: Math.round(seconds2), at: Date.now() });
      }
    );
    playResume.install();
    diagnostics.install();
    function declareEventWindow() {
      window.addEventListener("message", (event) => {
        if (event.data?.type === "keptSessions") kept.fromExtension(event.data.value);
        if (event.data?.type === "setSettings") {
          kept.setEnabled(event.data.value?.keepBackupSessions !== false);
          debug = event.data.value?.debug === true;
          blockCsai = event.data.value?.blockCsai !== false;
          forcePopoutToken = event.data.value?.forcePopoutToken !== false;
          embedPageToken = event.data.value?.embedPageToken !== false;
          embedPageTokenLoggedIn = event.data.value?.embedPageTokenLoggedIn !== false;
          widenBufferRemovals = event.data.value?.widenBufferRemovals !== false;
          jumpBufferGaps = event.data.value?.jumpBufferGaps !== false;
          restartStuckPlayer = event.data.value?.restartStuckPlayer === true;
          decoderNudge = event.data.value?.decoderNudge !== false;
          postBreakWedge = event.data.value?.postBreakWedge !== false;
          driftCatchUp = event.data.value?.driftCatchUp !== false;
          vodAdBlock = event.data.value?.vodAdBlock !== false;
          hideAdOverlays2 = event.data.value?.hideAdOverlays !== false;
          maskHooks = event.data.value?.maskHooks !== false;
          restoreMuteAfterReload = event.data.value?.restoreMuteAfterReload !== false;
          workerGuard = event.data.value?.guardWorker !== false;
          resumePausedPlayer = event.data.value?.resumePausedPlayer !== false;
          backgroundResume = event.data.value?.backgroundResume !== false;
          if (!driftCatchUp) drift.stop();
          if (debug && !window.__purple) window.__purple = { events: [] };
          diagnostics.setSettings(event.data.value);
          registry.broadcast({ funcName: "setSettings", value: event.data.value });
        }
      });
    }
  })();
})();
