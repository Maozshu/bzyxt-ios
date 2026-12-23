MpMgrBase: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "61355h3N5JCAql8Wnv0T6mm", "MpMgrBase");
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
o.MpMgrBase = void 0;
var r = t("../../utils/MadUtilsTS"), a = t("./../../battlesystem/EquipmentType"), s = t("../../gameconfigs/CFMgr"), l = t("../../core/ui/mgrs/PopUpMgr"), c = t("../UIMgr"), p = t("../LayerMgr"), h = t("../BundleMgr"), u = t("../GSceneMgr"), f = t("../../core/resmgr/ResMgr"), d = t("../../gui/mpbattle/MPUIMediator"), g = t("../../utils/EvName"), m = t("../../models/vos/RoleBaseInfo"), y = t("../../core/events/MessageCenter"), v = t("../../models/UserModel"), _ = t("./BattleState"), S = t("../../gui/mpbattle/MPBattleUIBase"), M = t("../../gui/mpbattle/TransitionCover"), I = function() {
function e() {
this.btUI = null;
this.fightEndCb = null;
this.state = new _.BattleState();
this.valid = !0;
this.cBundle = null;
this.avatars = null;
this.parent = null;
this.colorResDic = null;
this.mpResDic = null;
this.efResDic = null;
this.mapId = 0;
this.flagFightSt = !1;
this.nextFightData = null;
this.battleUI = null;
}
e.prototype.initBattlePanel = function(e, o) {
return i(this, void 0, void 0, function() {
var i, u, y, _ = this;
return n(this, function(n) {
switch (n.label) {
case 0:
i = this;
return [ 4, h.default.loadBundle("colorRes") ];

case 1:
i.cBundle = n.sent();
u = this;
return [ 4, h.default.loadBundle("coloravatars") ];

case 2:
u.avatars = n.sent();
Promise.resolve().then(function() {
return t("../BattleMgr");
}).then(function(t) {
t.BattleMgr.inBattle = !0;
});
y = s.getItem(e, "fightarray");
return [ 2, new Promise(function(t) {
var i = {
"roleSpine/common/1001_acc_atlas": cc.TextAsset,
"roleSpine/common/1001_acc": cc.Texture2D,
"roleSpine/common/1101_acc_atlas": cc.TextAsset,
"roleSpine/common/1101_acc": cc.Texture2D,
"roleSpine/common/1201_acc_atlas": cc.TextAsset,
"roleSpine/common/1201_acc": cc.Texture2D,
"roleSpine/common/1211_acc_atlas": cc.TextAsset,
"roleSpine/common/1211_acc": cc.Texture2D,
"roleSpine/common/1301_acc_atlas": cc.TextAsset,
"roleSpine/common/1301_acc": cc.Texture2D,
"roleSpine/common/1401_acc_atlas": cc.TextAsset,
"roleSpine/common/1401_acc": cc.Texture2D
}, n = {
"others/bubble_1": cc.Texture2D,
"others/bubble_2": cc.Texture2D,
"Cboy_atk/Cboy_atk_json": cc.TextAsset,
"pvpcommon/texiao_atlas": cc.TextAsset,
"pvpcommon/texiao": cc.Texture2D,
"pvpcommon/mp_npc_atlas": cc.TextAsset,
"dazuo/dazuo": sp.SkeletonData,
"Qhongqrs/Qhongqrs": sp.SkeletonData,
"Qlanqrs/Qlanqrs": sp.SkeletonData,
"QjinqiRS/QjinqiRS": sp.SkeletonData,
"TZxueyao/TZxueyao": sp.SkeletonData,
"TZlanyao/TZlanyao": sp.SkeletonData,
"TZgongnengyao/TZgongnengyao": sp.SkeletonData,
"cy/cy": sp.SkeletonData,
"others/effectIcons": cc.SpriteAtlas,
"Cboy_atk/stand_0": cc.JsonAsset,
"Cboy_atk/hit_0": cc.JsonAsset,
"Cboy_atk/gedang_0": cc.JsonAsset,
"Cboy_atk/atk_0": cc.JsonAsset,
"Cboy_atk/anqi_0": cc.JsonAsset,
"Cboy_atk/yao_0": cc.JsonAsset,
"Cboy_atk/juqi_0": cc.JsonAsset,
"Cboy_atk/jian_0": cc.JsonAsset,
"Cboy_atk/gun_0": cc.JsonAsset,
"Cboy_atk/bian_0": cc.JsonAsset,
"Cboy_atk/dao_0": cc.JsonAsset,
"Cboy_atk/quan_0": cc.JsonAsset,
"Cboy_atk/taopao_0": cc.JsonAsset,
"Cboy_atk/quanjuqi_0": cc.JsonAsset,
"Cboy_atk/taopaoshibai_0": cc.JsonAsset,
"Cboy_atk/hitjitui_0": cc.JsonAsset,
"Cboy_atk/hitjidao_0": cc.JsonAsset,
"Cboy_atk/hitjifei_0": cc.JsonAsset,
"Cboy_atk/dazuo_0": cc.JsonAsset,
"Cboy_atk/neili1_0": cc.JsonAsset,
"Cboy_atk/neili2_0": cc.JsonAsset,
"Cboy_atk/huajie_0": cc.JsonAsset,
"Qhuajie/Qhuajie": sp.SkeletonData,
"Cboy_atk/yichu_0": cc.JsonAsset,
"Qyichu/Qyichu": sp.SkeletonData
}, u = {}, S = [];
S.push({
bundle: h.default.prefabs,
path: "battle/PartnerActor",
type: cc.Prefab
});
var M = !1;
for (var I in o) {
var E = o[I];
for (var T in E) {
var b = E[T];
for (var C in b) {
var A = b[C], k = A[5], N = A[8] ? 0 : 1, R = 0, D = A[8], P = 0, O = C.split("#"), B = !1;
O.length > 1 && D == O[1] && (B = !0);
if (D) if (B) {
var w = s.getItem(D, "Friend");
if (w) {
U = w.model;
n[tt = "friend/" + U] = sp.SkeletonData;
x = "npcs/" + (L = s.getItem(1001, "npc")).ModelID;
i[x] || (i[x] = cc.Texture2D);
}
} else {
var L;
if ((L = s.getItem(D, "npc")).action) {
var U = "S_npc_" + L.ModelID;
n[tt = U + "/" + U] = sp.SkeletonData;
} else {
var x = "npcs/" + L.ModelID;
i[x] || (i[x] = cc.Texture2D);
}
R = L.sex;
P = L.ModelID;
} else {
if (_.flagFightSt) {
if (m.RoleBaseInfo.roleID.toString() == C) {
var F = v.UserModel.entity, H = F.sex, j = F.school, G = F.getEquipment(a.FASION), q = 0;
G && (q = G.data.itemID);
var V = F.getEquipment(a.FAKE_HAIR), W = 0;
V && (W = V.data.itemID);
var K = 0, Y = F.age.finalValue - F.numJindan, Q = F.getAppearance(), J = F.getBodyType();
A[11].length >= 4 && (K = A[11][4]);
var z = 0;
A[11].length >= 9 && (z = A[11][8]);
var X = 0;
A[11].length >= 10 && (X = A[11][9]);
var Z = 0;
A[11].length >= 11 && (Z = A[11][10]);
var $ = [ H, j, q, W, K, Y, Q, J, z, X, Z ];
A[11] = $;
}
_.flagFightSt = !1;
}
var tt, et = r.MadUtilsTS.parseRoleInfo(A[11]), ot = (tt = 1 == (N = et.sex) ? "Cgirl_atk" : "Cboy_atk") + "/", it = "roleSpine/" + (1 == N ? "Cgirl/" : "Cboy/");
i[it + tt + "_atlas"] = cc.TextAsset;
i[it + tt] = cc.Texture2D;
if (1 == N) {
n["Cgirl_atk/Cgirl_atk_json"] = cc.TextAsset;
n["Cgirl_atk/stand_1"] = cc.JsonAsset;
n["Cgirl_atk/hit_1"] = cc.JsonAsset;
n["Cgirl_atk/gedang_1"] = cc.JsonAsset;
n["Cgirl_atk/atk_1"] = cc.JsonAsset;
n["Cgirl_atk/anqi_1"] = cc.JsonAsset;
n["Cgirl_atk/yao_1"] = cc.JsonAsset;
n["Cgirl_atk/juqi_1"] = cc.JsonAsset;
n["Cgirl_atk/gun_1"] = cc.JsonAsset;
n["Cgirl_atk/jian_1"] = cc.JsonAsset;
n["Cgirl_atk/bian_1"] = cc.JsonAsset;
n["Cgirl_atk/quan_1"] = cc.JsonAsset;
n["Cgirl_atk/dao_1"] = cc.JsonAsset;
n["Cgirl_atk/taopao_1"] = cc.JsonAsset;
n["Cgirl_atk/quanjuqi_1"] = cc.JsonAsset;
n["Cgirl_atk/taopaoshibai_1"] = cc.JsonAsset;
n["Cgirl_atk/hitjitui_1"] = cc.JsonAsset;
n["Cgirl_atk/hitjidao_1"] = cc.JsonAsset;
n["Cgirl_atk/hitjifei_1"] = cc.JsonAsset;
n["Cgirl_atk/dazuo_1"] = cc.JsonAsset;
n["Cgirl_atk/neili1_1"] = cc.JsonAsset;
n["Cgirl_atk/neili2_1"] = cc.JsonAsset;
n["Cgirl_atk/huajie_1"] = cc.JsonAsset;
n["Cgirl_atk/yichu_1"] = cc.JsonAsset;
}
i[it + "biaoqing_" + N + "_acc_atlas"] = cc.TextAsset;
i[it + "biaoqing_" + N + "_acc"] = cc.Texture2D;
i[it + "tou_" + N + "_acc_atlas"] = cc.TextAsset;
i[it + "tou_" + N + "_acc"] = cc.Texture2D;
var nt = et.skinID;
n[ot + nt + "_" + N + "_acc_json"] = cc.TextAsset;
i[it + nt + "_" + N + "_acc_atlas"] = cc.TextAsset;
i[it + nt + "_" + N + "_acc"] = cc.Texture2D;
var rt = et.hairID;
if (rt) {
i[it + rt + "_" + N + "_acc_atlas"] = cc.TextAsset;
i[it + rt + "_" + N + "_acc"] = cc.Texture2D;
n[ot + rt + "_" + N + "_acc_json"] = cc.TextAsset;
}
var at = k.weapToSkinData, st = k.ivSks;
if (st) for (var lt = 0; lt < st.length; ++lt) _.findRes4Skill2(st[lt], 1, n, i, u, at);
var ct = k.gemSkill;
if (ct) for (lt = 0; lt < ct.length; ++lt) _.findRes4Skill2(ct[lt], 1, n, i, u, at);
var pt = k.partnerSkillId;
if (pt) {
M = !0;
_.findRes4Skill2(pt, 1, n, i, u, at);
}
var ht = k.initBuffs;
if (ht) for (var ut = 0; ut < ht.length; ut++) {
var ft = ht[ut];
Array.isArray(ft) ? _.findRes4RogueBuff(ft[0], n, i, u, at) : _.findRes4RogueBuff(ft, n, i, u, at);
}
var dt = et.weapon;
if (1e3 != dt && 0 != dt) {
i["roleSpine/common/" + dt + "_acc_atlas"] = cc.TextAsset;
i["roleSpine/common/" + dt + "_acc"] = cc.Texture2D;
}
var gt = et.weaponskinId, mt = s.getItem(gt, "weaponskin");
if (mt) {
i["roleSpine/common/" + mt.equip + "_acc_atlas"] = cc.TextAsset;
i["roleSpine/common/" + mt.equip + "_acc"] = cc.Texture2D;
}
R = et.sex;
}
_.addDeadSprite(R, i, P);
for (var yt in k) if (!isNaN(Number(yt))) {
var vt = s.getItem(yt, "skill");
if (vt && vt.mweapon) {
i["roleSpine/common/" + vt.mweapon + "_acc_atlas"] = cc.TextAsset;
i["roleSpine/common/" + vt.mweapon + "_acc"] = cc.Texture2D;
}
_.findRes4Skill2(Number(yt), k[yt], n, i, u, at);
}
var _t = A[9];
for (lt = 0; lt < _t.length; ++lt) for (var St = s.getItem(_t[lt], "item"), Mt = 0; Mt < St.BuffSet.length; ++Mt) _.findRes4Skill2(St.BuffSet[Mt], 1, n, i, u, at);
}
}
}
var It = _, Et = null;
c.uiMgr.showNetworkUI();
var Tt = cc.assetManager.getBundle("maps"), bt = y.map, Ct = "newmaps/" + bt;
Tt.getInfoWithPath(Ct) || (Ct = "coloredmaps/" + bt);
Tt.load(Ct, cc.Asset, function(r, a) {
if (_.valid) if (r) cc.log(r); else {
Et = a._nativeAsset.data;
Tt.release(Ct, cc.Asset);
for (var s = Et.tilesets.length, m = 0; m < s; ++m) {
var v = Et.tilesets[m];
if (v.hasOwnProperty("image")) It.addRes(v.image, i); else for (var I in v.tiles) It.addRes(v.tiles[I].image, i);
}
cc.assetManager.loadBundle("bundles/btstefs", function(r, a) {
_.valid ? cc.assetManager.loadBundle("bundles/mpbattleres", function(r, s) {
if (_.valid) if (r) cc.log(r); else {
var m = [];
for (var v in n) {
var I = _.avatars.getInfoWithPath(v) ? _.avatars : s;
m.push({
path: v,
type: n[v],
bundle: I
});
}
for (var v in i) {
I = _.avatars.getInfoWithPath(v) ? _.avatars : _.cBundle;
m.push({
path: v,
type: i[v],
bundle: I
});
}
for (var v in u) m.push({
path: v,
type: u[v],
bundle: a
});
m.push({
path: "mpbattleui/mpbattle",
bundle: h.default.prefabs,
type: cc.Prefab
});
m.push({
path: "mpbattleui/mpactor",
bundle: h.default.prefabs,
type: cc.Prefab
});
m.push({
path: "mpbattleui/mpPlayerInfo",
bundle: h.default.prefabs,
type: cc.Prefab
});
m.push({
path: "mpbattleui/QteBattle",
bundle: h.default.prefabs,
type: cc.Prefab
});
m.push({
path: "ultskillpane/UltSkillSelectionPane",
bundle: h.default.prefabs,
type: cc.Prefab
});
m.push({
path: "battle/ItemSelect",
bundle: h.default.prefabs,
type: cc.Prefab
});
m.push({
path: "battle/QuickUse",
bundle: h.default.prefabs,
type: cc.Prefab
});
if (M) for (var E = 0; E < S.length; E++) m.push(S[E]);
_.addCustomRes(m);
f.ResMgr.loadGroup(m, null, function() {
c.uiMgr.hideNetworkUI();
if (It.valid) {
var r = h.default.prefabs.get("mpbattleui/mpbattle", cc.Prefab), a = cc.instantiate(r), s = a.addComponent(It.getPanelScript());
s.state = It.state;
It.battleUI = s;
l.PopUpMgr.addPopUp(a, p.LayerMgr.popUpLayer);
a.getComponent(d.MPUIMediator).setMapData(Et, y);
for (var f in i) {
var v = It.avatars.get(f, i[f]);
v || (v = It.cBundle.get(f, i[f]));
null == v || v.addRef();
}
It.colorResDic = i;
It.mpResDic = n;
It.efResDic = u;
It.btUI = a;
s.setup(o, e, y.type);
a.on(g.EvName.GAME_COMPLETE, It.onComplete, It);
a.on(g.EvName.BATTLE_ACTION, It.listen4Action, It);
a.on(g.EvName.REQ_MP_INFO, It.getPlayerInfo, It);
a.on(g.EvName.MP_ULTCLICK, It.ultClick, It);
a.on(g.EvName.PLAY_TRANSITION, It.doTransLoad, It);
It.postProcess(a);
t();
} else for (var _ = 0; _ < m.length; ++_) {
var S = m[_];
S.bundle.release(S.path, S.type);
}
});
} else cc.assetManager.removeBundle(s);
}) : cc.assetManager.removeBundle(a);
});
}
});
}).then(function() {
if (y.afterfight) return new Promise(function(t) {
h.default.prefabs.load("mpbattleui/TransitionCover", cc.Prefab, function() {
t();
});
});
}) ];
}
});
});
};
e.prototype.initNextBattle = function(t, e) {
var o = this, i = cc.instantiate(h.default.prefabs.get("mpbattleui/TransitionCover", cc.Prefab)), n = i.getComponent(M.default);
l.PopUpMgr.addPopUp(i, p.LayerMgr.topLayer);
return n.showStart().then(function() {
o.removeBattlePanel();
var r = o.colorResDic, a = o.mpResDic, c = o.efResDic;
o.colorResDic = o.getCommonColorRes();
o.mpResDic = o.getCommonMpRes();
o.efResDic = {};
o.getResMaps(e, o.colorResDic, o.mpResDic, o.efResDic);
var u = s.getItem(t, "fightarray"), m = o, y = null, v = cc.assetManager.getBundle("maps"), _ = u.map, S = "newmaps/" + _;
v.getInfoWithPath(S) || (S = "coloredmaps/" + _);
return new Promise(function(o) {
v.load(S, cc.Asset, function(i, n) {
if (m.valid) if (i) cc.log(i); else {
y = n._nativeAsset.data;
v.release(S, cc.Asset);
for (var s = y.tilesets.length, _ = 0; _ < s; ++_) {
var M = y.tilesets[_];
if (M.hasOwnProperty("image")) m.addRes(M.image, m.colorResDic); else for (var I in M.tiles) m.addRes(M.tiles[I].image, m.colorResDic);
}
cc.assetManager.loadBundle("bundles/btstefs", function(i, n) {
m.valid ? cc.assetManager.loadBundle("bundles/mpbattleres", function(i, s) {
if (m.valid) if (i) cc.log(i); else {
var v = [], _ = {};
for (var S in m.mpResDic) if (a[S]) delete a[S]; else {
var M = m.avatars.getInfoWithPath(S) ? m.avatars : s;
v.push({
path: S,
type: m.mpResDic[S],
bundle: M
});
}
for (var S in m.colorResDic) if (r[S]) {
_[S] = 1;
delete r[S];
} else {
M = m.avatars.getInfoWithPath(S) ? m.avatars : m.cBundle;
v.push({
path: S,
type: m.colorResDic[S],
bundle: M
});
}
for (var S in m.efResDic) c[S] ? delete c[S] : v.push({
path: S,
type: m.efResDic[S],
bundle: n
});
for (var S in a) s.release(S, a[S]);
for (var S in r) {
var I = m.avatars.get(S, r[S]);
I || (I = m.cBundle.get(S, r[S]));
null == I || I.decRef();
}
for (var S in c) n.release(S, c[S]);
f.ResMgr.loadGroup(v, null, function() {
if (m.valid) {
var i = h.default.prefabs.get("mpbattleui/mpbattle", cc.Prefab), n = cc.instantiate(i), r = n.addComponent(m.getPanelScript());
r.state = m.state;
m.battleUI = r;
l.PopUpMgr.addPopUp(n, p.LayerMgr.popUpLayer);
n.getComponent(d.MPUIMediator).setMapData(y, u);
for (var a in m.colorResDic) if (!_[a]) {
var s = m.avatars.get(a, m.colorResDic[a]);
s || (s = m.cBundle.get(a, m.colorResDic[a]));
null == s || s.addRef();
}
m.btUI = n;
r.setup(e, t, u.type);
n.on(g.EvName.GAME_COMPLETE, m.onComplete, m);
n.on(g.EvName.BATTLE_ACTION, m.listen4Action, m);
n.on(g.EvName.REQ_MP_INFO, m.getPlayerInfo, m);
n.on(g.EvName.MP_ULTCLICK, m.ultClick, m);
n.on(g.EvName.PLAY_TRANSITION, m.doTransLoad, m);
m.postProcess(n);
o();
} else for (var c = 0; c < v.length; ++c) {
var f = v[c];
f.bundle.release(f.path, f.type);
}
});
} else cc.assetManager.removeBundle(s);
}) : cc.assetManager.removeBundle(n);
});
}
});
}).then(function() {
return n.end().then(function() {
l.PopUpMgr.removePopUp(i);
});
});
});
};
e.prototype.getResMaps = function(t, e, o, i) {
for (var n in t) {
var l = t[n];
for (var c in l) {
var p = l[c];
for (var h in p) {
var u = p[h], f = u[5], d = u[8] ? 0 : 1, g = 0, y = u[8], _ = 0;
if (y) {
var S = s.getItem(y, "npc");
if (S.action) {
var M = "S_npc_" + S.ModelID;
o[U = M + "/" + M] = sp.SkeletonData;
} else {
var I = "npcs/" + S.ModelID;
e[I] || (e[I] = cc.Texture2D);
}
g = S.sex;
_ = S.ModelID;
} else {
if (this.flagFightSt) {
if (m.RoleBaseInfo.roleID.toString() == h) {
var E = v.UserModel.entity, T = E.sex, b = E.school, C = E.getEquipment(a.FASION), A = 0;
C && (A = C.data.itemID);
var k = E.getEquipment(a.FAKE_HAIR), N = 0;
k && (N = k.data.itemID);
var R = 0, D = E.age.finalValue - E.numJindan, P = E.getAppearance(), O = E.getBodyType();
u[11].length >= 4 && (R = u[11][4]);
var B = 0;
u[11].length >= 9 && (B = u[11][8]);
var w = 0;
u[11].length >= 10 && (w = u[11][9]);
var L = [ T, b, A, N, R, D, P, O, B, w ];
u[11] = L;
}
this.flagFightSt = !1;
}
var U, x = r.MadUtilsTS.parseRoleInfo(u[11]), F = (U = 1 == (d = x.sex) ? "Cgirl_atk" : "Cboy_atk") + "/", H = "roleSpine/" + (1 == d ? "Cgirl/" : "Cboy/");
e[H + U + "_atlas"] = cc.TextAsset;
e[H + U] = cc.Texture2D;
if (1 == d) {
o["Cgirl_atk/Cgirl_atk_json"] = cc.TextAsset;
o["Cgirl_atk/stand_1"] = cc.JsonAsset;
o["Cgirl_atk/hit_1"] = cc.JsonAsset;
o["Cgirl_atk/gedang_1"] = cc.JsonAsset;
o["Cgirl_atk/atk_1"] = cc.JsonAsset;
o["Cgirl_atk/anqi_1"] = cc.JsonAsset;
o["Cgirl_atk/yao_1"] = cc.JsonAsset;
o["Cgirl_atk/juqi_1"] = cc.JsonAsset;
o["Cgirl_atk/gun_1"] = cc.JsonAsset;
o["Cgirl_atk/jian_1"] = cc.JsonAsset;
o["Cgirl_atk/bian_1"] = cc.JsonAsset;
o["Cgirl_atk/quan_1"] = cc.JsonAsset;
o["Cgirl_atk/dao_1"] = cc.JsonAsset;
o["Cgirl_atk/taopao_1"] = cc.JsonAsset;
o["Cgirl_atk/quanjuqi_1"] = cc.JsonAsset;
o["Cgirl_atk/taopaoshibai_1"] = cc.JsonAsset;
o["Cgirl_atk/hitjitui_1"] = cc.JsonAsset;
o["Cgirl_atk/hitjidao_1"] = cc.JsonAsset;
o["Cgirl_atk/hitjifei_1"] = cc.JsonAsset;
o["Cgirl_atk/dazuo_1"] = cc.JsonAsset;
o["Cgirl_atk/neili1_1"] = cc.JsonAsset;
o["Cgirl_atk/neili2_1"] = cc.JsonAsset;
o["Cgirl_atk/huajie_1"] = cc.JsonAsset;
o["Cgirl_atk/yichu_1"] = cc.JsonAsset;
}
e[H + "biaoqing_" + d + "_acc_atlas"] = cc.TextAsset;
e[H + "biaoqing_" + d + "_acc"] = cc.Texture2D;
e[H + "tou_" + d + "_acc_atlas"] = cc.TextAsset;
e[H + "tou_" + d + "_acc"] = cc.Texture2D;
var j = x.skinID;
o[F + j + "_" + d + "_acc_json"] = cc.TextAsset;
e[H + j + "_" + d + "_acc_atlas"] = cc.TextAsset;
e[H + j + "_" + d + "_acc"] = cc.Texture2D;
var G = x.hairID;
if (G) {
e[H + G + "_" + d + "_acc_atlas"] = cc.TextAsset;
e[H + G + "_" + d + "_acc"] = cc.Texture2D;
o[F + G + "_" + d + "_acc_json"] = cc.TextAsset;
}
var q = f.weapToSkinData, V = f.ivSks;
if (V) for (var W = 0; W < V.length; ++W) this.findRes4Skill2(V[W], 1, o, e, i, q);
var K = f.gemSkill;
if (K) for (W = 0; W < K.length; ++W) this.findRes4Skill2(K[W], 1, o, e, i, q);
var Y = f.initBuffs;
if (Y) for (var Q = 0; Q < Y.length; Q++) {
var J = Y[Q];
Array.isArray(J) ? this.findRes4RogueBuff(J[0], o, e, i, q) : this.findRes4RogueBuff(J, o, e, i, q);
}
var z = x.weapon;
if (1e3 != z && 0 != z) {
e["roleSpine/common/" + z + "_acc_atlas"] = cc.TextAsset;
e["roleSpine/common/" + z + "_acc"] = cc.Texture2D;
}
g = x.sex;
}
this.addDeadSprite(g, e, _);
for (var X in f) if (!isNaN(Number(X))) {
var Z = s.getItem(X, "skill");
if (Z && Z.mweapon) {
e["roleSpine/common/" + Z.mweapon + "_acc_atlas"] = cc.TextAsset;
e["roleSpine/common/" + Z.mweapon + "_acc"] = cc.Texture2D;
}
this.findRes4Skill2(Number(X), f[X], o, e, i, q);
}
var $ = u[9];
for (W = 0; W < $.length; ++W) for (var tt = s.getItem($[W], "item"), et = 0; et < tt.BuffSet.length; ++et) this.findRes4Skill2(tt.BuffSet[et], 1, o, e, i, q);
}
}
}
};
e.prototype.addDeadSprite = function(t, e, o) {
void 0 === o && (o = 0);
var i = null;
switch (t) {
case 1:
i = "2015_1";
break;

case 4:
i = "13066_4";
break;

case 5:
i = "13011_5";
break;

case 6:
i = "13011_6";
break;

case 7:
i = "13066_7";
break;

case 8:
i = "13066_8";
break;

case 9:
i = o > 0 ? o + "_9" : "2015";
break;

default:
i = "2015";
}
var n = "npcs/" + i;
e[n] || (e[n] = cc.SpriteFrame);
};
e.prototype.addCustomRes = function() {};
e.prototype.postProcess = function() {};
e.prototype.doTransLoad = function() {
return this.initNextBattle(this.nextFightData.formationId, this.nextFightData.objMap);
};
e.prototype.listen4Action = function() {};
e.prototype.getPlayerInfo = function() {};
e.prototype.ultClick = function() {};
e.prototype.moveClick = function() {};
e.prototype.getPanelScript = function() {
return S.MPBattleUIBase;
};
e.prototype.onComplete = function(t) {
var e = this;
this.dispose();
this.tackleResult(t.data).then(function(o) {
e.processEnd(t.data, o);
});
};
e.prototype.tackleResult = function() {
return Promise.resolve();
};
e.prototype.processEnd = function() {};
e.prototype.findRes4Npc = function(t, e, o, i, n) {
var a = s.getItem(t, "npc");
if (a.action) {
var l = "S_npc_" + t;
e[l + "/" + l] = sp.SkeletonData;
} else {
var c = "npcs/" + a.ModelID;
o[c] || (o[c] = cc.Texture2D);
}
var p = {};
for (var h in a) p[h] = a[h];
p.fistSkill = [ p.jineng[0], p.jineng[1] ];
var u = r.MadUtilsTS.getNpcSkLvDic(p);
for (var f in u) this.findRes4Skill2(Number(f), u[f], e, o, i, n);
for (var d = p.AI, g = 0; g < d.length; ++g) {
var m = s.getItem(d[g], "ai");
1 == m.event && this.findRes4Skill2(m.data2, 1, e, o, i, n);
}
this.addDeadSprite(a.sex, o, a.ModelID);
};
e.prototype.findRes4Skill2 = function(t, e, o, i, n, a) {
var l = s.getItem(t, "skill");
if (l && 4 != l.Type1 && 6 != l.Type1) {
for (var c = 0; c < l.buffall.length; ++c) {
var p = l.buffall[c], h = s.getItem(p, "buff");
"0" != h.Neffect && (n[h.Neffect + "/" + h.Neffect] = sp.SkeletonData);
h.FullScreen && "" !== h.FullScreen && "0" !== h.FullScreen && (n[h.FullScreen + "/" + h.FullScreen] = sp.SkeletonData);
if (119 == h.Effect) {
n["suixing_atk/suixing_atk"] = sp.SkeletonData;
n["suixing_hit/suixing_hit"] = sp.SkeletonData;
}
if (62 === h.Effect) for (var u = h.DataN, f = 0; f < u.length; ++f) {
var d = u[f];
this.findRes4Npc(d, o, i, n, a);
}
if (229 === h.Effect) {
var g = h.DataN[1];
this.findRes4Npc(g, o, i, n, a);
}
if (214 == h.Effect) {
var m = h.DataM[0];
this.findRes4Skill(m, o);
}
if (238 == h.Effect) {
m = 2421;
this.findRes4Skill(m, o);
}
if (249 == h.Effect) {
m = h.DataN[0];
this.findRes4Skill(m, o);
}
if ([ 205, 206, 207, 208 ].indexOf(h.Effect) >= 0) {
m = h.DataN[0];
this.findRes4Skill2(m, 1, o, i, n, a);
}
if (286 == h.Effect || 287 == h.Effect) for (var y = 0; y < h.DataM.length; y++) {
m = h.DataM[y];
this.findRes4Skill(m, o);
}
}
if (l.Summoned && "" !== l.Summoned && "0" !== l.Summoned) {
var v = l.Summoned.split("|"), _ = v[0].split(",");
if (2 === parseInt(_[0])) for (var S = 1; S < v.length; ++S) {
var M = v[S].split(",")[1];
this.findRes4Npc(M, o, i, n, a);
}
}
}
var I = r.MadUtilsTS.getAllFeats(t);
2040 == t && I.push(204003);
for (S = 0; S < I.length; ++S) {
var E = I[S];
if (a) {
var T = s.getItem(a[t], "skillskin");
if (T) for (y = 0; y < T.oldact_multi.length; y++) if (T.oldact_multi[y] == E && T.newact_multi.length > 0 && T.oldact_multi.length == T.newact_multi.length && T.newact_multi[y]) {
var b = s.getItem(T.newact_multi[y], "feat");
this.findResFeat(b, o);
break;
}
}
b = s.getItem(E, "feat");
this.findResFeat(b, o);
}
};
e.prototype.findRes4Skill = function(t, e) {
for (var o = r.MadUtilsTS.getAllFeats(t), i = 0; i < o.length; i++) {
var n = o[i], a = s.getItem(n, "feat");
this.findResFeat(a, e);
}
};
e.prototype.findResFeat = function(t, e) {
if (t) {
if (t.ActId && "0" != t.ActId) {
e["Cboy_atk/" + t.ActId + "_0"] = cc.JsonAsset;
e["Cgirl_atk/" + t.ActId + "_1"] = cc.JsonAsset;
}
t.MoveEffect && "0" != t.MoveEffect && (e[t.MoveEffect + "/" + t.MoveEffect] = sp.SkeletonData);
t.EffectID && "0" != t.EffectID && (e[t.EffectID + "/" + t.EffectID] = sp.SkeletonData);
if (t.AtkAct && "0" != t.AtkAct) {
var o = t.AtkAct;
e["Cboy_atk/" + o + "_0"] = cc.JsonAsset;
e["Cgirl_atk/" + o + "_1"] = cc.JsonAsset;
}
t.AtkEffect && "0" != t.AtkEffect && (e[t.AtkEffect + "/" + t.AtkEffect] = sp.SkeletonData);
}
};
e.prototype.findRes4RogueBuff = function(t, e, o, i, n) {
var r = s.getItem(t, "buff");
"0" != r.Neffect && (i[r.Neffect + "/" + r.Neffect] = sp.SkeletonData);
r.FullScreen && "" !== r.FullScreen && "0" !== r.FullScreen && (i[r.FullScreen + "/" + r.FullScreen] = sp.SkeletonData);
if (119 == r.Effect) {
i["suixing_atk/suixing_atk"] = sp.SkeletonData;
i["suixing_hit/suixing_hit"] = sp.SkeletonData;
}
if (62 === r.Effect) for (var a = r.DataN, l = 0; l < a.length; ++l) {
var c = a[l];
this.findRes4Npc(c, e, o, i, n);
}
if (229 === r.Effect) {
c = r.DataN[1];
this.findRes4Npc(c, e, o, i, n);
}
};
e.prototype.addRes = function(t, e) {
var o = u.GSceneMgr.getImgPath(t);
this.cBundle.getInfoWithPath(o) && (e[o] = cc.Texture2D);
};
e.prototype.playWithData = function(t) {
var e, o;
if (t.arr.transitionID) {
var i = t.arr.jsonData;
i.oldnpcId && (this.state.mainNpc = Number(i.oldnpcId));
i.npcID && (this.state.NpcId = Number(i.npcID));
delete t.arr.jsonData;
null === (e = this.btUI) || void 0 === e || e.emit(g.EvName.PLAY_WITH_MPBATTLEINFO, t.arr);
this.nextFightData = i;
} else {
this.state.actingPlayerID = t.hasOwnProperty("target") ? t.target[0] : 0;
this.state.actingPlayerID == m.RoleBaseInfo.roleID.toString() && y.MessageCenter.dispatch(g.EvName.ON_MPPVE_TARGET_CHANGE, t.target[1]);
this.state.gameOver = t.gameOver;
if (this.state.gameOver) {
this.state.winID = t.winID;
t.endInfo && (this.state.endInfo = t.endInfo);
if (t.hasOwnProperty("roleArr")) for (var n = t.roleArr, r = 0; r < n.length; ++r) {
var a = n[r];
if (m.RoleBaseInfo.roleID == parseInt(a[0])) {
var s = v.UserModel.entity;
s.hp.limit = a[3];
s.hp.remaining = a[1];
s.mp.remaining = a[2];
}
}
}
t.arr && (null === (o = this.btUI) || void 0 === o || o.emit(g.EvName.PLAY_WITH_MPBATTLEINFO, t.arr));
}
};
e.prototype.dispose = function() {
Promise.resolve().then(function() {
return t("../BattleMgr");
}).then(function(t) {
t.BattleMgr.inBattle = !1;
});
y.MessageCenter.removeAll(this);
this.removeBattlePanel();
var e = this.colorResDic;
for (var o in e) {
var i = this.avatars.get(o, e[o]);
i || (i = this.cBundle.get(o, e[o]));
null == i || i.decRef();
}
h.default.prefabs.release("mpbattleui/mpbattle", cc.Prefab);
h.default.prefabs.release("mpbattleui/mpactor", cc.Prefab);
h.default.prefabs.release("mpbattleui/mpPlayerInfo", cc.Prefab);
h.default.prefabs.release("mpbattleui/QteBattle", cc.Prefab);
h.default.prefabs.release("ultskillpane/UltSkillSelectionPane", cc.Prefab);
h.default.prefabs.release("battle/ItemSelect", cc.Prefab);
h.default.prefabs.release("battle/QuickUse", cc.Prefab);
h.default.prefabs.release("mpbattleui/TransitionCover", cc.Prefab);
h.default.prefabs.release("battle/PartnerActor", cc.Prefab);
var n = cc.assetManager.getBundle("mpbattleres");
if (n) {
n.releaseAll();
cc.assetManager.removeBundle(n);
}
var r = cc.assetManager.getBundle("btstefs");
if (r) {
r.releaseAll();
cc.assetManager.removeBundle(r);
}
if (this.cBundle && this.cBundle !== h.default.colorBd) {
cc.assetManager.removeBundle(this.cBundle);
cc.assetManager.removeBundle(this.avatars);
this.cBundle = null;
this.avatars = null;
}
this.valid = !1;
if (this.parent) {
this.parent.mgr = null;
this.parent = null;
}
};
e.prototype.getCommonColorRes = function() {
return {
"roleSpine/common/1001_acc_atlas": cc.TextAsset,
"roleSpine/common/1001_acc": cc.Texture2D,
"roleSpine/common/1101_acc_atlas": cc.TextAsset,
"roleSpine/common/1101_acc": cc.Texture2D,
"roleSpine/common/1201_acc_atlas": cc.TextAsset,
"roleSpine/common/1201_acc": cc.Texture2D,
"roleSpine/common/1211_acc_atlas": cc.TextAsset,
"roleSpine/common/1211_acc": cc.Texture2D,
"roleSpine/common/1301_acc_atlas": cc.TextAsset,
"roleSpine/common/1301_acc": cc.Texture2D,
"roleSpine/common/1401_acc_atlas": cc.TextAsset,
"roleSpine/common/1401_acc": cc.Texture2D
};
};
e.prototype.getCommonMpRes = function() {
return {
"others/bubble_1": cc.Texture2D,
"others/bubble_2": cc.Texture2D,
"Cboy_atk/Cboy_atk_json": cc.TextAsset,
"pvpcommon/texiao_atlas": cc.TextAsset,
"pvpcommon/texiao": cc.Texture2D,
"pvpcommon/mp_npc_atlas": cc.TextAsset,
"dazuo/dazuo": sp.SkeletonData,
"Qhongqrs/Qhongqrs": sp.SkeletonData,
"Qlanqrs/Qlanqrs": sp.SkeletonData,
"QjinqiRS/QjinqiRS": sp.SkeletonData,
"TZxueyao/TZxueyao": sp.SkeletonData,
"TZlanyao/TZlanyao": sp.SkeletonData,
"TZgongnengyao/TZgongnengyao": sp.SkeletonData,
"cy/cy": sp.SkeletonData,
"others/effectIcons": cc.SpriteAtlas,
"Cboy_atk/stand_0": cc.JsonAsset,
"Cboy_atk/hit_0": cc.JsonAsset,
"Cboy_atk/gedang_0": cc.JsonAsset,
"Cboy_atk/atk_0": cc.JsonAsset,
"Cboy_atk/anqi_0": cc.JsonAsset,
"Cboy_atk/yao_0": cc.JsonAsset,
"Cboy_atk/juqi_0": cc.JsonAsset,
"Cboy_atk/jian_0": cc.JsonAsset,
"Cboy_atk/gun_0": cc.JsonAsset,
"Cboy_atk/bian_0": cc.JsonAsset,
"Cboy_atk/dao_0": cc.JsonAsset,
"Cboy_atk/quan_0": cc.JsonAsset,
"Cboy_atk/taopao_0": cc.JsonAsset,
"Cboy_atk/quanjuqi_0": cc.JsonAsset,
"Cboy_atk/taopaoshibai_0": cc.JsonAsset,
"Cboy_atk/hitjitui_0": cc.JsonAsset,
"Cboy_atk/hitjidao_0": cc.JsonAsset,
"Cboy_atk/hitjifei_0": cc.JsonAsset,
"Cboy_atk/dazuo_0": cc.JsonAsset,
"Cboy_atk/neili1_0": cc.JsonAsset,
"Cboy_atk/neili2_0": cc.JsonAsset,
"Cboy_atk/huajie_0": cc.JsonAsset,
"Qhuajie/Qhuajie": sp.SkeletonData,
"Cboy_atk/yichu_0": cc.JsonAsset,
"Qyichu/Qyichu": sp.SkeletonData
};
};
e.prototype.removeBattlePanel = function() {
if (this.btUI) {
this.btUI.targetOff(this);
l.PopUpMgr.removePopUp(this.btUI);
this.btUI = null;
}
};
return e;
}();
o.MpMgrBase = I;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../core/resmgr/ResMgr": "ResMgr",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gui/mpbattle/MPBattleUIBase": "MPBattleUIBase",
"../../gui/mpbattle/MPUIMediator": "MPUIMediator",
"../../gui/mpbattle/TransitionCover": "TransitionCover",
"../../models/UserModel": "UserModel",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../utils/EvName": "EvName",
"../../utils/MadUtilsTS": "MadUtilsTS",
"../BattleMgr": "BattleMgr",
"../BundleMgr": "BundleMgr",
"../GSceneMgr": "GSceneMgr",
"../LayerMgr": "LayerMgr",
"../UIMgr": "UIMgr",
"./../../battlesystem/EquipmentType": "EquipmentType",
"./BattleState": "BattleState"
} ],