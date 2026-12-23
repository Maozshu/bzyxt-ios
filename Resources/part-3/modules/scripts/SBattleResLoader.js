SBattleResLoader: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "64e3a0YgAhM3JqmuUX6GUR3", "SBattleResLoader");
var i = this && this.__awaiter || function(t, e, o, i) {
return new (o || (o = Promise))(function(n, r) {
function a(t) {
try {
l(i.next(t));
} catch (t) {
r(t);
}
}
function s(t) {
try {
l(i.throw(t));
} catch (t) {
r(t);
}
}
function l(t) {
t.done ? n(t.value) : (e = t.value, e instanceof o ? e : new o(function(t) {
t(e);
})).then(a, s);
var e;
}
l((i = i.apply(t, e || [])).next());
});
}, n = this && this.__generator || function(t, e) {
var o, i, n, r, a = {
label: 0,
sent: function() {
if (1 & n[0]) throw n[1];
return n[1];
},
trys: [],
ops: []
};
return r = {
next: s(0),
throw: s(1),
return: s(2)
}, "function" == typeof Symbol && (r[Symbol.iterator] = function() {
return this;
}), r;
function s(t) {
return function(e) {
return l([ t, e ]);
};
}
function l(r) {
if (o) throw new TypeError("Generator is already executing.");
for (;a; ) try {
if (o = 1, i && (n = 2 & r[0] ? i.return : r[0] ? i.throw || ((n = i.return) && n.call(i), 
0) : i.next) && !(n = n.call(i, r[1])).done) return n;
(i = 0, n) && (r = [ 2 & r[0], n.value ]);
switch (r[0]) {
case 0:
case 1:
n = r;
break;

case 4:
a.label++;
return {
value: r[1],
done: !1
};

case 5:
a.label++;
i = r[1];
r = [ 0 ];
continue;

case 7:
r = a.ops.pop();
a.trys.pop();
continue;

default:
if (!(n = a.trys, n = n.length > 0 && n[n.length - 1]) && (6 === r[0] || 2 === r[0])) {
a = 0;
continue;
}
if (3 === r[0] && (!n || r[1] > n[0] && r[1] < n[3])) {
a.label = r[1];
break;
}
if (6 === r[0] && a.label < n[1]) {
a.label = n[1];
n = r;
break;
}
if (n && a.label < n[2]) {
a.label = n[2];
a.ops.push(r);
break;
}
n[2] && a.ops.pop();
a.trys.pop();
continue;
}
r = e.call(t, a);
} catch (t) {
r = [ 6, t ];
i = 0;
} finally {
o = n = 0;
}
if (5 & r[0]) throw r[1];
return {
value: r[0] ? r[1] : void 0,
done: !0
};
}
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SBattleResLoader = void 0;
var r = t("../../utils/SFightUtils"), a = t("../../battlesystem/EquipmentType"), s = t("../../gameconfigs/CFMgr"), l = t("../../battlesystem/SkillTypes"), c = t("../../utils/MadUtilsTS"), p = t("../BundleMgr"), h = t("../../core/resmgr/ResMgr"), u = t("../BattleMgr"), f = t("../../utils/BattleTypes"), d = function() {
function t() {
this.specialIdles = [];
this.commonDic = {
hands_atlas: cc.TextAsset,
hands: cc.Texture2D,
hair_empty_atlas: cc.TextAsset,
empty: cc.Texture2D,
"hits/hit_json": cc.TextAsset,
"hits/huajie_hit": cc.JsonAsset,
"hits/common_hit": cc.JsonAsset,
"hits/hit01": cc.JsonAsset,
"hits/hit28": cc.JsonAsset,
"hits/hit24": cc.JsonAsset,
"tx/hittx_atlas": cc.TextAsset,
"tx/hittx": cc.Texture2D,
"tx/qgtx_atlas": cc.TextAsset,
"tx/qgtx": cc.Texture2D,
"tx/ngtx_atlas": cc.TextAsset,
"tx/ngtx": cc.Texture2D,
"tx/commontx_atlas": cc.TextAsset,
"tx/commontx": cc.Texture2D,
"qinggong/qinggong_json": cc.TextAsset,
"neigong/neigong_json": cc.TextAsset,
"common/tongyong_json": cc.TextAsset,
"common/common_actions": cc.JsonAsset,
"neigong/yichu": cc.JsonAsset
};
this.resDic = {};
this.effect2CheckDic = {
"qinggong/qinggong_json": cc.TextAsset,
"neigong/neigong_json": cc.TextAsset,
"common/tongyong_json": cc.TextAsset,
"common/common_actions": cc.JsonAsset,
"neigong/yichu": cc.JsonAsset
};
this.effects = {};
this.stEfSet = new Set();
this.additionalRes = [];
this.skinName = "";
this.oppSkinName = "";
this.sBundle = null;
this.panelPath = "";
this.sceneID = "";
}
t.prototype.getSkinName = function(t) {
var e = 1 == t.sex ? 1 : 0, o = "2700_" + e;
if (1 == t.type) {
var i = c.MadUtilsTS.getSkinID(t);
0 !== i && this.sBundle.getInfoWithPath("bodies/" + i + "_" + e + "/battleactor_common") && (o = i.toString() + "_" + e);
} else {
var n = t.npcID, r = s.getItem(n, "npc").skin;
r && "" !== r && "0" !== r && (o = r);
}
return o;
};
t.prototype.createFightScene = function() {
var t = cc.assetManager.getBundle("singlebattle").get("btscenes/" + this.sceneID, cc.Prefab);
return cc.instantiate(t);
};
t.prototype.loadSBundle = function() {
return i(this, void 0, void 0, function() {
var t = this;
return n(this, function() {
return [ 2, new Promise(function(e, o) {
cc.assetManager.loadBundle("bundles/singlebattle", function(i, n) {
if (i) o(i); else {
t.sBundle = n;
e(n);
}
});
}) ];
});
});
};
t.prototype.checkPartnerRes = function(t, e, o, r) {
return i(this, void 0, void 0, function() {
var i, a, c, h = this;
return n(this, function(n) {
switch (n.label) {
case 0:
return this.sBundle ? [ 3, 2 ] : [ 4, this.loadSBundle() ];

case 1:
n.sent();
n.label = 2;

case 2:
i = function(t, e) {
var o = h.getSkinName(t), i = h.getSkinName(e);
h.skinName = o;
h.oppSkinName = i;
h.findRes4Entity(t);
h.skinName = i;
h.oppSkinName = o;
h.findRes4Entity(e);
var n = t.fistSkillEquipped, r = e.fistSkillEquipped, a = t.attackSkillEquipped, s = e.attackSkillEquipped;
if (1902 == a || 1902 == s) {
h.commonDic.hands_huanyushou_atlas = cc.TextAsset;
h.commonDic.hands_huanyushou = cc.Texture2D;
}
var c = t.skillTypeEquipped == l.FIST, p = e.skillTypeEquipped == l.FIST;
if (!c && !p) {
h.findParryAndCounterRes(n, r, t, e);
h.findParryAndCounterRes(r, n, e, t);
}
if (!c) {
h.findParryAndCounterRes(n, s, t, e);
h.findParryAndCounterRes(s, n, e, t);
}
if (!p) {
h.findParryAndCounterRes(r, a, e, t);
h.findParryAndCounterRes(a, r, t, t);
}
h.findParryAndCounterRes(a, s, t, e);
h.findParryAndCounterRes(s, a, e, t);
};
o && r && i(o, r);
if (o) {
i(e, o);
a = t.partner2Id;
c = s.getItem(a, "Friend");
this.additionalRes.push({
bundle: p.default.colorAvatars,
path: "friend/" + c.model,
type: sp.SkeletonData
});
o.idles = this.specialIdles;
}
if (r) {
i(t, r);
a = e.partner2Id;
c = s.getItem(a, "Friend");
this.additionalRes.push({
bundle: p.default.colorAvatars,
path: "friend/" + c.model,
type: sp.SkeletonData
});
r.idles = this.specialIdles;
}
return [ 2 ];
}
});
});
};
t.prototype.loadBattleRes = function(t, e, o, r) {
return i(this, void 0, void 0, function() {
var i = this;
return n(this, function(n) {
switch (n.label) {
case 0:
this.panelPath = o;
this.sceneID = r;
this.commonDic["btscenes/" + r] = cc.Prefab;
return [ 4, new Promise(function(t, e) {
cc.assetManager.loadBundle("bundles/btstefs", function() {
cc.assetManager.loadBundle("bundles/singlebattle", function(o, i) {
o ? e(o) : t(i);
});
});
}).then(function(n) {
var r = t.npcID;
r || (r = e.npcID);
if (r) {
var a = s.getItem(r, "npc");
if ("tupian" === a.head || "tupian" === a.skin) return Promise.reject();
}
i.sBundle = n;
var c = i.getSkinName(t), u = i.getSkinName(e);
i.skinName = c;
i.oppSkinName = u;
i.findRes4Entity(t);
i.skinName = u;
i.oppSkinName = c;
i.findRes4Entity(e);
var f = t.fistSkillEquipped, d = e.fistSkillEquipped, g = t.attackSkillEquipped, m = e.attackSkillEquipped;
if (1902 == g || 1902 == m) {
i.commonDic.hands_huanyushou_atlas = cc.TextAsset;
i.commonDic.hands_huanyushou = cc.Texture2D;
}
var y = t.skillTypeEquipped == l.FIST, v = e.skillTypeEquipped == l.FIST;
if (!y && !v) {
i.findParryAndCounterRes(f, d, t, e);
i.findParryAndCounterRes(d, f, e, t);
}
if (!y) {
i.findParryAndCounterRes(f, m, t, e);
i.findParryAndCounterRes(m, f, e, t);
}
if (!v) {
i.findParryAndCounterRes(d, g, e, t);
i.findParryAndCounterRes(g, d, t, t);
}
i.findParryAndCounterRes(g, m, t, e);
i.findParryAndCounterRes(m, g, e, t);
var _ = [ {
bundle: p.default.prefabs,
path: "battle/BattleActor",
type: cc.Prefab
}, {
bundle: p.default.prefabs,
path: "ultskillpane/UltSkillSelectionPane",
type: cc.Prefab
}, {
bundle: p.default.prefabs,
path: o,
type: cc.Prefab
}, {
bundle: p.default.prefabs,
path: "battle/ItemSelect",
type: cc.Prefab
}, {
bundle: p.default.prefabs,
path: "battle/QuickUse",
type: cc.Prefab
}, {
bundle: p.default.common,
path: "shaders/whiteMaterial",
type: cc.Material
}, {
bundle: p.default.common,
path: "shaders/backMaterial",
type: cc.Material
}, {
bundle: n,
path: "shadow",
type: cc.Prefab
} ];
(t.partnerId || e.partnerId) && _.push({
bundle: p.default.prefabs,
path: "battle/PartnerActor",
type: cc.Prefab
});
var S = [];
S = (S = S.concat(_)).concat(i.additionalRes);
for (var M in i.commonDic) S.push({
bundle: n,
path: M,
type: i.commonDic[M]
});
for (var M in i.resDic) S.push({
bundle: n,
path: M,
type: i.resDic[M]
});
var I = cc.assetManager.getBundle("btstefs");
i.stEfSet.forEach(function(t) {
S.push({
bundle: I,
path: t + "/" + t,
type: sp.SkeletonData
});
});
for (var E = [], T = 0; T < S.length; ++T) {
var b = S[T];
b.bundle.getInfoWithPath(b.path) || E.push(b.path);
}
if (E.length > 0) {
cc.error("......................缺少资源........................");
cc.error(JSON.stringify(E));
cc.error("......................missing........................");
return Promise.reject();
}
return new Promise(function(t) {
h.ResMgr.loadGroup(S, null, t);
});
}).then(function() {
var t = cc.assetManager.getBundle("singlebattle");
for (var e in i.effect2CheckDic) do {
var o = null;
if (i.effect2CheckDic[e] == cc.JsonAsset) {
var n = t.get(e);
if (!n) continue;
var r = n.json;
if (r.bones) {
r.events && i.findResInEvents(r.events, i.effects);
continue;
}
o = r;
} else {
var a = t.get(e).text;
o = JSON.parse(a).animations;
}
for (var s in o) {
var l = o[s];
l.events && i.findResInEvents(l.events, i.effects);
}
} while (0);
var c = [];
for (var e in i.effects) c.push(i.effects[e]);
u.BattleMgr.mode !== f.BattleTypes.WULIN && u.BattleMgr.mode != f.BattleTypes.THREE_PK_THREE || i.findResInWulinGifts(c);
return new Promise(function(t) {
h.ResMgr.loadGroup(c, null, t);
});
}) ];

case 1:
n.sent();
t.idles = this.specialIdles;
e.idles = this.specialIdles;
return [ 2 ];
}
});
});
};
t.prototype.loadStaticRes = function() {
var t = this;
return new Promise(function(e, o) {
var i = [ {
bundle: p.default.prefabs,
path: "battle/BattleActor",
type: cc.Prefab
}, {
bundle: p.default.prefabs,
path: "ultskillpane/UltSkillSelectionPane",
type: cc.Prefab
}, {
bundle: p.default.prefabs,
path: t.panelPath,
type: cc.Prefab
}, {
bundle: p.default.prefabs,
path: "battle/ItemSelect",
type: cc.Prefab
}, {
bundle: p.default.prefabs,
path: "battle/QuickUse",
type: cc.Prefab
}, {
bundle: p.default.common,
path: "shaders/whiteMaterial",
type: cc.Material
}, {
bundle: p.default.common,
path: "shaders/backMaterial",
type: cc.Material
}, {
bundle: t.sBundle,
path: "shadow",
type: cc.Prefab
} ];
for (var n in t.commonDic) i.push({
bundle: t.sBundle,
path: n,
type: t.commonDic[n]
});
u.BattleMgr.mode !== f.BattleTypes.WULIN && u.BattleMgr.mode != f.BattleTypes.THREE_PK_THREE || t.findResInWulinGifts(i);
for (var r = [], a = 0; a < i.length; a++) {
var s = i[a];
s.bundle.getInfoWithPath(s.path) || r.push(s.path);
}
if (r.length > 0) {
cc.error("......................缺少资源........................");
cc.error(JSON.stringify(r));
cc.error("......................missing........................");
o();
}
h.ResMgr.loadGroup(i, null, e);
});
};
t.prototype.loadFightRes = function(t, e) {
var o = this, i = this.stEfSet, n = this.resDic;
this.stEfSet = new Set();
this.resDic = {};
return new Promise(function(r, a) {
var c = t.npcID;
c || (c = e.npcID);
if (c) {
var u = s.getItem(c, "npc");
"tupian" !== u.head && "tupian" !== u.skin || a();
}
var f = o.getSkinName(t), d = o.getSkinName(e);
o.skinName = f;
o.oppSkinName = d;
o.findRes4Entity(t);
o.skinName = d;
o.oppSkinName = f;
o.findRes4Entity(e);
var g = t.fistSkillEquipped, m = e.fistSkillEquipped, y = t.attackSkillEquipped, v = e.attackSkillEquipped, _ = t.skillTypeEquipped == l.FIST, S = e.skillTypeEquipped == l.FIST;
if (!_ && !S) {
o.findParryAndCounterRes(g, m, t, e);
o.findParryAndCounterRes(m, g, e, t);
}
if (!_) {
o.findParryAndCounterRes(g, v, t, e);
o.findParryAndCounterRes(v, g, e, t);
}
if (!S) {
o.findParryAndCounterRes(m, y, e, t);
o.findParryAndCounterRes(y, m, t, e);
}
o.findParryAndCounterRes(y, v, t, e);
o.findParryAndCounterRes(v, y, e, t);
var M = [];
(t.partnerId || e.partnerId) && (p.default.prefabs.get("battle/PartnerActor", cc.Prefab) || M.push({
bundle: p.default.prefabs,
path: "battle/PartnerActor",
type: cc.Prefab
}));
for (var I in o.resDic) o.commonDic[I] ? delete o.resDic[I] : n[I] ? delete n[I] : M.push({
bundle: o.sBundle,
path: I,
type: o.resDic[I]
});
var E = cc.assetManager.getBundle("btstefs");
o.stEfSet.forEach(function(t) {
i.has(t) ? i.delete(t) : M.push({
bundle: E,
path: t + "/" + t,
type: sp.SkeletonData
});
});
for (var I in n) o.sBundle.release(I, n[I]);
i.forEach(function(t) {
E.release(t, sp.SkeletonData);
});
for (var T = [], b = 0; b < M.length; ++b) {
var C = M[b];
C.bundle.getInfoWithPath(C.path) || T.push(C.path);
}
if (T.length > 0) {
cc.error("......................缺少资源........................");
cc.error(JSON.stringify(T));
cc.error("......................missing........................");
a();
}
h.ResMgr.loadGroup(M, null, r);
});
};
t.prototype.loadEffectRes = function() {
var t = this, e = this.effects;
this.effects = {};
return new Promise(function(o) {
var i = cc.assetManager.getBundle("singlebattle");
for (var n in t.effect2CheckDic) do {
var r = null;
if (t.effect2CheckDic[n] == cc.JsonAsset) {
var a = i.get(n);
if (!a) continue;
var s = a.json;
if (s.bones) {
s.events && t.findResInEvents(s.events, t.effects);
continue;
}
r = s;
} else {
var l = i.get(n).text;
r = JSON.parse(l).animations;
}
for (var c in r) {
var p = r[c];
p.events && t.findResInEvents(p.events, t.effects);
}
} while (0);
var u = [];
for (var n in t.effects) e[n] ? delete e[n] : u.push(t.effects[n]);
for (var n in e) {
var f = e[n].path;
t.commonDic[f] && delete e[n];
}
for (var n in e) {
var d = e[n];
d.bundle.release(d.path, d.type);
}
u.length > 0 ? h.ResMgr.loadGroup(u, null, o) : o();
});
};
t.prototype.nextLoadBattleRes = function(t, e) {
var o = this;
this.specialIdles = [];
this.effect2CheckDic = {
"qinggong/qinggong_json": cc.TextAsset,
"neigong/neigong_json": cc.TextAsset,
"common/tongyong_json": cc.TextAsset,
"common/common_actions": cc.JsonAsset,
"neigong/yichu": cc.JsonAsset
};
return this.loadFightRes(t, e).catch(function() {
return Promise.reject();
}).then(function() {
return o.loadEffectRes().catch(function() {
return Promise.reject();
});
}).then(function() {
t.idles = o.specialIdles;
e.idles = o.specialIdles;
});
};
t.prototype.nextRogueLoadBattleRes = function(t, e) {
return i(this, void 0, void 0, function() {
var o, i, r, a, c, p, u, f, d, g, m, y, v, _, S, M, I, E = this;
return n(this, function() {
o = this.sBundle;
(i = t.npcID) || (i = e.npcID);
if (i && ("tupian" === (r = s.getItem(i, "npc")).head || "tupian" === r.skin)) return [ 2, Promise.reject() ];
a = this.getSkinName(t);
c = this.getSkinName(e);
this.skinName = a;
this.oppSkinName = c;
this.findRes4Entity(t);
this.skinName = c;
this.oppSkinName = a;
this.findRes4Entity(e);
p = t.fistSkillEquipped;
u = e.fistSkillEquipped;
f = t.attackSkillEquipped;
d = e.attackSkillEquipped;
if (1902 == f || 1902 == d) {
this.commonDic.hands_huanyushou_atlas = cc.TextAsset;
this.commonDic.hands_huanyushou = cc.Texture2D;
}
g = t.skillTypeEquipped == l.FIST;
m = e.skillTypeEquipped == l.FIST;
if (!g && !m) {
this.findParryAndCounterRes(p, u, t, e);
this.findParryAndCounterRes(u, p, e, t);
}
if (!g) {
this.findParryAndCounterRes(p, d, t, e);
this.findParryAndCounterRes(d, p, e, t);
}
if (!m) {
this.findParryAndCounterRes(u, f, e, t);
this.findParryAndCounterRes(f, u, t, t);
}
this.findParryAndCounterRes(f, d, t, e);
this.findParryAndCounterRes(d, f, e, t);
y = [];
for (v in this.commonDic) y.push({
bundle: o,
path: v,
type: this.commonDic[v]
});
for (v in this.resDic) y.push({
bundle: o,
path: v,
type: this.resDic[v]
});
_ = cc.assetManager.getBundle("btstefs");
this.stEfSet.forEach(function(t) {
y.push({
bundle: _,
path: t + "/" + t,
type: sp.SkeletonData
});
});
S = [];
for (M = 0; M < y.length; ++M) (I = y[M]).bundle.getInfoWithPath(I.path) || S.push(I.path);
if (S.length > 0) {
cc.error("......................缺少资源........................");
cc.error(JSON.stringify(S));
cc.error("......................missing........................");
return [ 2, Promise.reject() ];
}
return [ 2, new Promise(function(t) {
h.ResMgr.loadGroup(y, null, t);
}).then(function() {
var t = cc.assetManager.getBundle("singlebattle");
for (var e in E.effect2CheckDic) do {
var o = null;
if (E.effect2CheckDic[e] == cc.JsonAsset) {
var i = t.get(e);
if (!i) continue;
var n = i.json;
if (n.bones) {
n.events && E.findResInEvents(n.events, E.effects);
continue;
}
o = n;
} else {
var r = t.get(e).text;
o = JSON.parse(r).animations;
}
for (var a in o) {
var s = o[a];
s.events && E.findResInEvents(s.events, E.effects);
}
} while (0);
var l = [];
for (var e in E.effects) l.push(E.effects[e]);
return new Promise(function(t) {
h.ResMgr.loadGroup(l, null, t);
});
}).then(function() {
t.nextIdles = E.specialIdles;
e.nextIdles = E.specialIdles;
}) ];
});
});
};
t.prototype.findResInEvents = function(t, e) {
for (var o = cc.assetManager.getBundle("singlebattle"), i = 0; i < t.length; ++i) {
var n = t[i].name;
if (n.indexOf("effect_") >= 0) {
var r = n.split("_")[1];
e[r] = {
bundle: o,
path: "tx/" + r + "/" + r,
type: sp.SkeletonData
};
} else if (n.indexOf("sfx_") < 0 && (0 == n.indexOf("hit") || n.indexOf("_hit") > 0) && "hit00_fall" !== n && "hit00_off" !== n) {
var a = n.split("-")[0];
e[a] = {
bundle: o,
path: "hits/" + a,
type: cc.JsonAsset
};
}
}
};
t.prototype.findResInWulinGifts = function(t) {
var e = cc.assetManager.getBundle("singlebattle"), o = s.getTable("MatchGift");
for (var i in o) {
var n = o[i].effect;
n.length > 0 && "0" != n && t.push({
bundle: e,
path: "tx/" + n + "/" + n,
type: sp.SkeletonData
});
}
};
t.prototype.findParryAndCounterRes = function(t, e, o, i) {
var n = s.getItem(t, "skill"), a = s.getItem(e, "skill");
if (i.hasOwnProperty("weapToSkinData")) {
var l = s.getItem(i.weapToSkinData[e], "skillskin");
if (l && l.act) {
var c = s.getItem(l.act, "ActconfigNew"), p = r.SFightUtils.getBlockAndCAId(n.Type, a.Type), h = "CommonBlock_" + p.k, u = p.f + "/" + h, f = "hits/" + h + "_A";
this.effect2CheckDic[f] = this.resDic[f] = cc.JsonAsset;
this.effect2CheckDic[u + "_B"] = this.resDic[u + "_B"] = cc.JsonAsset;
if (c.BlockID && "0" !== c.BlockID) {
h = c.BlockID + "_" + p.k;
u = p.f + "/" + h;
this.effect2CheckDic["hits/" + h + "_A"] = this.resDic["hits/" + h + "_A"] = cc.JsonAsset;
this.effect2CheckDic[u + "_B"] = this.resDic[u + "_B"] = cc.JsonAsset;
}
h = "CommonAback_" + p.k;
u = p.f + "/" + h;
this.effect2CheckDic["hits/" + h + "_A"] = this.resDic["hits/" + h + "_A"] = cc.JsonAsset;
this.effect2CheckDic[u + "_B"] = this.resDic[u + "_B"] = cc.JsonAsset;
if (c.AbackID && "0" !== c.AbackID) {
h = c.AbackID + "_" + p.k;
u = p.f + "/" + h;
this.effect2CheckDic["hits/" + h + "_A"] = this.resDic["hits/" + h + "_A"] = cc.JsonAsset;
this.effect2CheckDic[u + "_B"] = this.resDic[u + "_B"] = cc.JsonAsset;
}
}
}
var d = s.getItem(e, "ActconfigNew"), g = r.SFightUtils.getBlockAndCAId(n.Type, a.Type), m = "CommonBlock_" + g.k, y = g.f + "/" + m, v = "hits/" + m + "_A";
this.effect2CheckDic[v] = this.resDic[v] = cc.JsonAsset;
this.effect2CheckDic[y + "_B"] = this.resDic[y + "_B"] = cc.JsonAsset;
if (d.BlockID && "0" !== d.BlockID) {
m = d.BlockID + "_" + g.k;
y = g.f + "/" + m;
this.effect2CheckDic["hits/" + m + "_A"] = this.resDic["hits/" + m + "_A"] = cc.JsonAsset;
this.effect2CheckDic[y + "_B"] = this.resDic[y + "_B"] = cc.JsonAsset;
}
m = "CommonAback_" + g.k;
y = g.f + "/" + m;
this.effect2CheckDic["hits/" + m + "_A"] = this.resDic["hits/" + m + "_A"] = cc.JsonAsset;
this.effect2CheckDic[y + "_B"] = this.resDic[y + "_B"] = cc.JsonAsset;
if (d.AbackID && "0" !== d.AbackID) {
m = d.AbackID + "_" + g.k;
y = g.f + "/" + m;
this.effect2CheckDic["hits/" + m + "_A"] = this.resDic["hits/" + m + "_A"] = cc.JsonAsset;
this.effect2CheckDic[y + "_B"] = this.resDic[y + "_B"] = cc.JsonAsset;
}
};
t.prototype.findRes4Entity = function(t) {
var e = 1 == t.sex ? 1 : 0;
this.resDic["common/common_" + e] = cc.JsonAsset;
var o = "expressions/expression_" + e;
this.resDic[o + "_atlas"] = cc.TextAsset;
this.resDic[o] = cc.Texture2D;
var i = "naked/naked_" + e;
this.resDic[i + "_atlas"] = cc.TextAsset;
this.resDic[i] = cc.Texture2D;
if (1 == t.type) {
var n = "faces/" + c.MadUtilsTS.getFaceStr(t);
this.resDic[n + "_atlas"] = cc.TextAsset;
this.resDic[n] = cc.Texture2D;
n = "touxing/" + c.MadUtilsTS.getHeadStr(t);
this.resDic[n + "_atlas"] = cc.TextAsset;
this.resDic[n] = cc.Texture2D;
n = "hairs/hair_" + c.MadUtilsTS.getHairID(t) + "_" + e;
this.resDic[n] = cc.Texture2D;
this.resDic[n + "_atlas"] = cc.TextAsset;
} else {
var r = cc.assetManager.getBundle("singlebattle"), l = t.npcID, p = "npcs/" + s.getItem(l, "npc").head;
if (r.getInfoWithPath(p)) {
this.resDic[p] = cc.Texture2D;
this.resDic[p + "_atlas"] = cc.TextAsset;
} else {
p = "npcs/common";
this.resDic[p] = cc.Texture2D;
this.resDic[p + "_atlas"] = cc.TextAsset;
}
}
this.resDic["bodies/" + this.skinName + "/battleactor_common_atlas"] = cc.TextAsset;
this.resDic["bodies/" + this.skinName + "/battleactor_common"] = cc.Texture2D;
var h = t.attackSkillEquipped, u = t.fistSkillEquipped;
this.findRes4NormalAtk(h, t);
var f = t.qingongSkillID;
if (t.hasOwnProperty("weapToSkinData")) {
var d = s.getItem(t.weapToSkinData[f], "skillskin");
if (d && d.act) {
var g = s.getItem(d.act, "ActconfigNew");
this.effect2CheckDic["qinggong/" + g.BaseID[0]] = this.resDic["qinggong/" + g.BaseID[0]] = cc.JsonAsset;
}
}
var m = s.getItem(f, "ActconfigNew");
this.effect2CheckDic["qinggong/" + m.BaseID[0]] = this.resDic["qinggong/" + m.BaseID[0]] = cc.JsonAsset;
if (h != u) {
this.findRes4NormalAtk(u, t);
this.findRes4Ult(u, t);
}
this.findRes4Ult(h, t);
this.findRes4Ult(f, t);
var y = t.neigongSkillID;
this.findRes4Ult(y, t);
var v = t.itemSkills;
if (v) for (var _ = 0; _ < v.length; ++_) this.findRes4Skill(v[_], t);
var S = t.gemSkill;
if (S) for (var M = 0; M < S.length; ++M) this.findRes4Skill(S[M], t);
var I = t.rogueSkills;
if (I && I.length > 0) for (var E = 0; E < I.length; ++E) {
var T = I[E], b = s.getItem(T, "skill");
this.findRes4NormalAtk(T, t);
if ((A = c.MadUtilsTS.skillT2WeaponT(b.Type)) && 4 != b.Type) {
var C = "weapons/wuqi_" + A;
this.resDic[C] = cc.Texture2D;
this.resDic[C + "_atlas"] = cc.TextAsset;
}
b.Passivetrigger && this.findStEfRes(b.Passivetrigger, t);
}
if (t.outwitSkill) {
b = s.getItem(t.outwitSkill, "skill");
this.findRes4NormalAtk(t.outwitSkill, t);
if ((A = c.MadUtilsTS.skillT2WeaponT(b.Type)) && 4 != b.Type) {
C = "weapons/wuqi_" + A;
this.resDic[C] = cc.Texture2D;
this.resDic[C + "_atlas"] = cc.TextAsset;
}
b.Passivetrigger && this.findStEfRes(b.Passivetrigger, t);
}
if (t.partnerSkillId) {
var A;
b = s.getItem(t.partnerSkillId, "skill");
this.findRes4NormalAtk(t.partnerSkillId, t);
if ((A = c.MadUtilsTS.skillT2WeaponT(b.Type)) && 4 != b.Type) {
C = "weapons/wuqi_" + A;
this.resDic[C] = cc.Texture2D;
this.resDic[C + "_atlas"] = cc.TextAsset;
}
b.Passivetrigger && this.findStEfRes(b.Passivetrigger, t);
}
var k = t.friendType3Skills;
if (k) for (M = 0; M < k.length; ++M) this.findRes4Skill(k[M], t);
if (t.initBuffs && t.initBuffs.length > 0) for (var N = 0; N < t.initBuffs.length; N++) {
var R = t.initBuffs[N];
Array.isArray(R) ? this.findStEfResRogueBuff(R[0]) : this.findStEfResRogueBuff(R);
}
if (t.initDeBuffs && t.initDeBuffs.length > 0) for (var D = 0; D < t.initDeBuffs.length; D++) this.findStEfResRogueBuff(t.initDeBuffs[D]);
var P = t.getEquipment(a.WEAPON);
if (P) {
var O = P.data.itemID;
P.hasOwnProperty("parentID") && P.parentID && (O = P.parentID);
var B = s.getItem(O, "item"), w = s.getItem(h, "ActconfigNew").weaponFightType;
if (w) {
var L = w === B.weaponFightType ? B.weaponFightSkin : w;
if (L) {
if (57 == L) for (var U = 1; U < 3; U++) {
var x = "weapons/wuqi_" + L + "_" + U;
if (this.sBundle.getInfoWithPath(x)) {
this.resDic[x] = cc.Texture2D;
this.resDic[x + "_atlas"] = cc.TextAsset;
}
}
C = "weapons/wuqi_" + L;
this.resDic[C] = cc.Texture2D;
this.resDic[C + "_atlas"] = cc.TextAsset;
}
}
var F = c.MadUtilsTS.getBasicWeapon(B.WeaponType);
if (F) {
var H = "weapons/wuqi_" + F;
this.resDic[H] = cc.Texture2D;
this.resDic[H + "_atlas"] = cc.TextAsset;
}
if (t.weaponskinId) {
var j = s.getItem(t.weaponskinId, "weaponskin");
if (j && "0" != j.weaponFightSkin && "" != j.weaponFightSkin) {
C = "weapons/wuqi_" + j.weaponFightSkin;
if (this.sBundle.getInfoWithPath(C)) {
this.resDic[C] = cc.Texture2D;
this.resDic[C + "_atlas"] = cc.TextAsset;
}
}
}
}
for (var G in t.equipments) if (t.equipments[G]) {
var q = s.getItem(t.equipments[G].getDisplayID(), "item");
for (M = 0; M < q.BuffSet.length; ++M) this.findStEfRes(q.BuffSet[M], t);
var V = q.Effect;
if (V) for (var W = s.getItem(V, "suit"), K = 1; ;++K) {
var Y = W["attribute" + K];
if (!Y) break;
0 == Y[0] && this.findStEfRes(Y[1], t);
}
}
this.findStEfRes(t.qingongSkillID, t);
this.findStEfRes(t.neigongSkillID, t);
(b = s.getItem(t.attackSkillEquipped, "skill")).Passivetrigger && this.findStEfRes(b.Passivetrigger, t);
var Q = s.getItem(t.qingongSkillID, "skill");
Q.Passivetrigger && this.findStEfRes(Q.Passivetrigger, t);
var J = s.getItem(t.neigongSkillID, "skill");
J.Passivetrigger && this.findStEfRes(J.Passivetrigger, t);
if (t.titleID) {
var z = s.getItem(t.titleID, "player_title");
z.ispassive && 1 == z.effect[0] && this.findStEfRes(z.effect[1], t);
}
};
t.prototype.findRes4NormalAtk = function(t, e) {
var o = r.SFightUtils.getFolder(t);
if (e.hasOwnProperty("weapToSkinData")) {
var i = s.getItem(e.weapToSkinData[t], "skillskin");
if (i && i.act) {
var n = s.getItem(i.act, "ActconfigNew");
if (0 === n.HoldID.length) throw new Error("skillID:" + t + ">>>holdID为空");
for (var a = 0; a < n.HoldID.length; ++a) if ("0" != n.HoldID[a]) {
var l = o + n.HoldID[a];
this.effect2CheckDic[l] = this.resDic[l] = cc.JsonAsset;
}
}
}
var c = s.getItem(t, "ActconfigNew");
this.effect2CheckDic[o + r.SFightUtils.getNAttackFile(t)] = this.resDic[o + r.SFightUtils.getNAttackFile(t)] = cc.TextAsset;
var p = r.SFightUtils.getTx(t);
if (p) {
this.resDic["tx/" + p] = cc.Texture2D;
this.resDic["tx/" + p + "_atlas"] = cc.TextAsset;
}
if (0 === c.HoldID.length) throw new Error("skillID:" + t + ">>>holdID为空");
for (a = 0; a < c.HoldID.length; ++a) if ("0" != c.HoldID[a]) {
l = o + c.HoldID[a];
this.effect2CheckDic[l] = this.resDic[l] = cc.JsonAsset;
}
this.findRes4Skill(t, e);
};
t.prototype.findRes4Ult = function(t, e) {
var o = this;
e.getSkill(t).ultimateSkills.forEach(function(t) {
o.findRes4Skill(t.id, e);
});
};
t.prototype.findRes4Skill = function(t, e) {
var o = r.SFightUtils.getFolder(t);
if (e.hasOwnProperty("weapToSkinData")) {
var i = s.getItem(e.weapToSkinData[t], "skillskin");
if (i && i.act) {
var n = s.getItem(i.act, "ActconfigNew");
if (!n) {
console.error("skillID:" + i.act + " has no config in ActconfigNew");
return;
}
for (var a = 0; a < n.BaseID.length; ++a) "0" !== (c = n.BaseID[a]) && "" !== c && "Chiyao" !== c && "eatchocolate" !== c && (this.effect2CheckDic[o + c] = this.resDic[o + c] = cc.JsonAsset);
}
}
var l = s.getItem(t, "ActconfigNew");
if (l) {
for (a = 0; a < l.BaseID.length; ++a) {
var c;
"0" !== (c = l.BaseID[a]) && "" !== c && "Chiyao" !== c && "eatchocolate" !== c && (this.effect2CheckDic[o + c] = this.resDic[o + c] = cc.JsonAsset);
}
this.findStEfRes(t, e);
} else console.error("skillID:" + t + " has no config in ActconfigNew");
};
t.prototype.findStEfRes = function(t, e) {
for (var o = s.getItem(t, "skill"), i = r.SFightUtils.getFolder(t), n = 0; n < o.buffall.length; ++n) {
var a = o.buffall[n], l = s.getItem(a, "buff");
if (l.Nact && "" !== l.Nact && "0" !== l.Nact) {
this.resDic["common/" + l.Nact] = cc.JsonAsset;
this.specialIdles.push(l.Nact);
}
if (l.settleAct && "" !== l.settleAct && "0" !== l.settleAct) {
var c = "hits/" + l.settleAct;
this.effect2CheckDic[c] = this.resDic[c] = cc.JsonAsset;
}
l.Neffect && "" !== l.Neffect && "0" !== l.Neffect && this.stEfSet.add(l.Neffect);
l.FullScreen && "" !== l.FullScreen && "0" !== l.FullScreen && this.stEfSet.add(l.FullScreen);
if (l.skin && "" != l.skin && "0" != l.skin) {
var p = "bodies/common/" + l.skin;
if (this.sBundle.getInfoWithPath(p + "_0")) {
this.resDic[p + "_0_atlas"] = cc.TextAsset;
this.resDic[p + "_0"] = cc.Texture2D;
if (this.sBundle.getInfoWithPath(p + "_1")) {
this.resDic[p + "_1_atlas"] = cc.TextAsset;
this.resDic[p + "_1"] = cc.Texture2D;
}
} else if (this.sBundle.getInfoWithPath(p)) {
this.resDic[p + "_atlas"] = cc.TextAsset;
this.resDic[p] = cc.Texture2D;
} else {
p = "bodies/" + this.skinName + "/" + l.skin;
this.resDic[p + "_atlas"] = cc.TextAsset;
this.resDic[p] = cc.Texture2D;
p = "bodies/" + this.oppSkinName + "/" + l.skin;
this.resDic[p + "_atlas"] = cc.TextAsset;
this.resDic[p] = cc.Texture2D;
}
}
if (l.head && "" != l.head && "0" != l.head) {
p = "touxing/" + l.head;
this.resDic[p + "_atlas"] = cc.TextAsset;
this.resDic[p] = cc.Texture2D;
}
if (l.face && "" != l.face && "0" != l.face) {
p = "faces/" + l.face;
this.resDic[p + "_atlas"] = cc.TextAsset;
this.resDic[p] = cc.Texture2D;
}
if (119 == l.Effect) {
this.stEfSet.add("suixing_atk");
this.stEfSet.add("suixing_hit");
}
if (214 == l.Effect) for (var h = s.getItem(l.DataM[0], "ActconfigNew"), u = 0; u < h.BaseID.length; ++u) "0" !== (y = h.BaseID[u]) && "" !== y && "Chiyao" !== y && "eatchocolate" !== y && (this.effect2CheckDic[i + y] = this.resDic[i + y] = cc.JsonAsset);
if (238 == l.Effect) {
var f = s.getItem(2421, "ActconfigNew");
for (u = 0; u < f.BaseID.length; ++u) "0" !== (y = f.BaseID[u]) && "" !== y && "Chiyao" !== y && "eatchocolate" !== y && (this.effect2CheckDic[i + y] = this.resDic[i + y] = cc.JsonAsset);
}
if (249 == l.Effect) {
var d = s.getItem(l.DataN[0], "ActconfigNew");
for (u = 0; u < d.BaseID.length; ++u) "0" !== (y = d.BaseID[u]) && "" !== y && "Chiyao" !== y && "eatchocolate" !== y && (this.effect2CheckDic[i + y] = this.resDic[i + y] = cc.JsonAsset);
}
if (286 == l.Effect || 287 == l.Effect) for (var g = 0; g < l.DataM.length; g++) {
var m = s.getItem(l.DataM[g], "ActconfigNew");
for (u = 0; u < m.BaseID.length; ++u) {
var y;
"0" !== (y = m.BaseID[u]) && "" !== y && "Chiyao" !== y && "eatchocolate" !== y && (this.effect2CheckDic[i + y] = this.resDic[i + y] = cc.JsonAsset);
}
}
}
if (e.hasOwnProperty("weapToSkinData")) {
var v = s.getItem(e.weapToSkinData[t], "skillskin");
if (v && v.act) {
var _ = s.getItem(v.act, "ActconfigNew");
_ && (M = _.HitEffect) && "" !== M && "0" !== M && (this.resDic["tx/" + M + "/" + M] = sp.SkeletonData);
}
}
var S = s.getItem(t, "ActconfigNew");
if (S) {
var M;
(M = S.HitEffect) && "" !== M && "0" !== M && (this.resDic["tx/" + M + "/" + M] = sp.SkeletonData);
}
};
t.prototype.findStEfResRogueBuff = function(t) {
var e = s.getItem(t, "buff");
if (e.Nact && "" !== e.Nact && "0" !== e.Nact) {
this.resDic["common/" + e.Nact] = cc.JsonAsset;
this.specialIdles.push(e.Nact);
}
if (e.settleAct && "" !== e.settleAct && "0" !== e.settleAct) {
var o = "hits/" + e.settleAct;
this.effect2CheckDic[o] = this.resDic[o] = cc.JsonAsset;
}
e.Neffect && "" !== e.Neffect && "0" !== e.Neffect && this.stEfSet.add(e.Neffect);
e.FullScreen && "" !== e.FullScreen && "0" !== e.FullScreen && this.stEfSet.add(e.FullScreen);
if (e.skin && "" != e.skin && "0" != e.skin) {
var i = "bodies/common/" + e.skin;
if (this.sBundle.getInfoWithPath(i + "_0")) {
this.resDic[i + "_0_atlas"] = cc.TextAsset;
this.resDic[i + "_0"] = cc.Texture2D;
if (this.sBundle.getInfoWithPath(i + "_1")) {
this.resDic[i + "_1_atlas"] = cc.TextAsset;
this.resDic[i + "_1"] = cc.Texture2D;
}
} else if (this.sBundle.getInfoWithPath(i)) {
this.resDic[i + "_atlas"] = cc.TextAsset;
this.resDic[i] = cc.Texture2D;
} else {
i = "bodies/" + this.skinName + "/" + e.skin;
this.resDic[i + "_atlas"] = cc.TextAsset;
this.resDic[i] = cc.Texture2D;
i = "bodies/" + this.oppSkinName + "/" + e.skin;
this.resDic[i + "_atlas"] = cc.TextAsset;
this.resDic[i] = cc.Texture2D;
}
}
if (e.head && "" != e.head && "0" != e.head) {
i = "touxing/" + e.head;
this.resDic[i + "_atlas"] = cc.TextAsset;
this.resDic[i] = cc.Texture2D;
}
if (e.face && "" != e.face && "0" != e.face) {
i = "faces/" + e.face;
this.resDic[i + "_atlas"] = cc.TextAsset;
this.resDic[i] = cc.Texture2D;
}
if (119 == e.Effect) {
this.stEfSet.add("suixing_atk");
this.stEfSet.add("suixing_hit");
}
};
t.prototype.dispose = function() {
p.default.prefabs.release(this.panelPath, cc.Prefab);
p.default.prefabs.release("battle/BattleActor", cc.Prefab);
p.default.prefabs.release("battle/PartnerActor", cc.Prefab);
p.default.prefabs.release("ultskillpane/UltSkillSelectionPane", cc.Prefab);
p.default.prefabs.release("battle/ItemSelect", cc.Prefab);
p.default.prefabs.release("battle/QuickUse", cc.Prefab);
p.default.common.release("shaders/whiteMaterial", cc.Material);
p.default.common.release("shaders/backMaterial", cc.Material);
var t = cc.assetManager.getBundle("singlebattle");
if (t) {
t.releaseAll();
cc.assetManager.removeBundle(t);
}
var e = cc.assetManager.getBundle("btstefs");
if (e) {
e.releaseAll();
cc.assetManager.removeBundle(e);
}
};
return t;
}();
o.SBattleResLoader = d;
cc._RF.pop();
}, {
"../../battlesystem/EquipmentType": "EquipmentType",
"../../battlesystem/SkillTypes": "SkillTypes",
"../../core/resmgr/ResMgr": "ResMgr",
"../../gameconfigs/CFMgr": "CFMgr",
"../../utils/BattleTypes": "BattleTypes",
"../../utils/MadUtilsTS": "MadUtilsTS",
"../../utils/SFightUtils": "SFightUtils",
"../BattleMgr": "BattleMgr",
"../BundleMgr": "BundleMgr"
} ],