RogueMpFightMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "727adrKrLVH9YLMeMG8eAGN", "RogueMpFightMgr");
var i, n = this && this.__extends || (i = function(t, e) {
return (i = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
})(t, e);
}, function(t, e) {
i(t, e);
function o() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (o.prototype = e.prototype, new o());
}), r = this && this.__awaiter || function(t, e, o, i) {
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
}, a = this && this.__generator || function(t, e) {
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
o.RogueMpFightMgr = void 0;
var s = t("../../gui/mpbattle/RogueMPBattleUI"), l = t("./../../battlesystem/EquipmentType"), c = t("../../gameconfigs/CFMgr"), p = t("../../net/HttpConst"), h = t("../../net/NetMgr"), u = t("../SoundMgr"), f = t("./SPMpBtMgr"), d = t("../../core/events/MessageCenter"), g = t("../../models/vos/RoleBaseInfo"), m = t("../../utils/EvName"), y = t("../BundleMgr"), v = t("../../utils/MadUtilsTS"), _ = t("../UIMgr"), S = t("../../core/resmgr/ResMgr"), M = t("../../core/ui/mgrs/PopUpMgr"), I = t("../LayerMgr"), E = t("../../gui/mpbattle/MPUIMediator"), T = function(e) {
n(o, e);
function o() {
var t = e.call(this) || this;
d.MessageCenter.on(p.HttpConst.ROGUE_MPPVE_ACTION, function(e, o) {
1 == o.eRet && t.playWithData(o);
}, t);
return t;
}
o.prototype.initBattlePanel = function(e, o) {
return r(this, void 0, void 0, function() {
var i, n, r = this;
return a(this, function(a) {
switch (a.label) {
case 0:
i = this;
return [ 4, y.default.loadBundle("colorRes") ];

case 1:
i.cBundle = a.sent();
n = this;
return [ 4, y.default.loadBundle("coloravatars") ];

case 2:
n.avatars = a.sent();
Promise.resolve().then(function() {
return t("../BattleMgr");
}).then(function(t) {
t.BattleMgr.inBattle = !0;
});
return [ 2, new Promise(function(i) {
var n = {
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
}, a = {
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
"Cboy_atk/quan_0": cc.JsonAsset,
"Cboy_atk/jian_0": cc.JsonAsset,
"Cboy_atk/dao_0": cc.JsonAsset,
"Cboy_atk/bian_0": cc.JsonAsset,
"Cboy_atk/gun_0": cc.JsonAsset,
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
}, s = {};
for (var p in o) {
var h = o[p];
for (var u in h) {
var f = h[u];
for (var d in f) {
var T = f[d], b = T[5], C = T[8] ? 0 : 1, A = 0, k = T[8], N = 0;
if (k) {
var R = c.getItem(k, "npc");
if (R.action) {
var D = "S_npc_" + R.ModelID;
a[O = D + "/" + D] = sp.SkeletonData;
} else {
var P = "npcs/" + R.ModelID;
n[P] || (n[P] = cc.Texture2D);
}
A = R.sex;
N = R.ModelID;
} else {
if (r.flagFightSt) {
g.RoleBaseInfo.roleID.toString() == d && Promise.resolve().then(function() {
return t("../../../scripts3/model3/RogueModel");
}).then(function(t) {
var e = t.RogueModel.entity, o = e.sex, i = e.school, n = e.getEquipment(l.FASION), r = 0;
n && (r = n.data.itemID);
var a = e.getEquipment(l.FAKE_HAIR), s = 0;
a && (s = a.data.itemID);
var c = 0, p = e.age.finalValue - e.numJindan, h = e.getAppearance(), u = e.getBodyType();
T[11].length >= 4 && (c = T[11][4]);
var f = [ o, i, r, s, c, p, h, u ];
T[11] = f;
});
r.flagFightSt = !1;
}
var O, B = v.MadUtilsTS.parseRoleInfo(T[11]), w = (O = 1 == (C = B.sex) ? "Cgirl_atk" : "Cboy_atk") + "/", L = "roleSpine/" + (1 == C ? "Cgirl/" : "Cboy/");
n[L + O + "_atlas"] = cc.TextAsset;
n[L + O] = cc.Texture2D;
if (1 == C) {
a["Cgirl_atk/Cgirl_atk_json"] = cc.TextAsset;
a["Cgirl_atk/stand_1"] = cc.JsonAsset;
a["Cgirl_atk/hit_1"] = cc.JsonAsset;
a["Cgirl_atk/gedang_1"] = cc.JsonAsset;
a["Cgirl_atk/atk_1"] = cc.JsonAsset;
a["Cgirl_atk/anqi_1"] = cc.JsonAsset;
a["Cgirl_atk/yao_1"] = cc.JsonAsset;
a["Cgirl_atk/juqi_1"] = cc.JsonAsset;
a["Cgirl_atk/quan_1"] = cc.JsonAsset;
a["Cgirl_atk/dao_1"] = cc.JsonAsset;
a["Cgirl_atk/jian_1"] = cc.JsonAsset;
a["Cgirl_atk/bian_1"] = cc.JsonAsset;
a["Cgirl_atk/gun_1"] = cc.JsonAsset;
a["Cgirl_atk/taopao_1"] = cc.JsonAsset;
a["Cgirl_atk/quanjuqi_1"] = cc.JsonAsset;
a["Cgirl_atk/taopaoshibai_1"] = cc.JsonAsset;
a["Cgirl_atk/hitjitui_1"] = cc.JsonAsset;
a["Cgirl_atk/hitjidao_1"] = cc.JsonAsset;
a["Cgirl_atk/hitjifei_1"] = cc.JsonAsset;
a["Cgirl_atk/dazuo_1"] = cc.JsonAsset;
a["Cgirl_atk/neili1_1"] = cc.JsonAsset;
a["Cgirl_atk/neili2_1"] = cc.JsonAsset;
a["Cgirl_atk/huajie_1"] = cc.JsonAsset;
a["Cgirl_atk/yichu_1"] = cc.JsonAsset;
}
n[L + "biaoqing_" + C + "_acc_atlas"] = cc.TextAsset;
n[L + "biaoqing_" + C + "_acc"] = cc.Texture2D;
n[L + "tou_" + C + "_acc_atlas"] = cc.TextAsset;
n[L + "tou_" + C + "_acc"] = cc.Texture2D;
var U = B.skinID;
a[w + U + "_" + C + "_acc_json"] = cc.TextAsset;
n[L + U + "_" + C + "_acc_atlas"] = cc.TextAsset;
n[L + U + "_" + C + "_acc"] = cc.Texture2D;
var x = B.hairID;
if (x) {
n[L + x + "_" + C + "_acc_atlas"] = cc.TextAsset;
n[L + x + "_" + C + "_acc"] = cc.Texture2D;
a[w + x + "_" + C + "_acc_json"] = cc.TextAsset;
}
var F = b.weapToSkinData, H = b.ivSks;
if (H) for (var j = 0; j < H.length; ++j) r.findRes4Skill2(H[j], 1, a, n, s, F);
var G = b.gemSkill;
if (G) for (j = 0; j < G.length; ++j) r.findRes4Skill2(G[j], 1, a, n, s, F);
var q = b.partnerSkillId;
q && r.findRes4Skill2(q, 1, a, n, s, F);
var V = b.initBuffs;
if (V) for (var W = 0; W < V.length; W++) {
var K = V[W];
Array.isArray(K) ? r.findRes4RogueBuff(K[0], a, n, s, F) : r.findRes4RogueBuff(K, a, n, s, F);
}
var Y = b.initDeBuffs;
if (Y) for (var Q = 0; Q < Y.length; Q++) r.findRes4RogueBuff(Y[Q], a, n, s, F);
var J = B.weapon;
if (1e3 != J && 0 != J) {
n["roleSpine/common/" + J + "_acc_atlas"] = cc.TextAsset;
n["roleSpine/common/" + J + "_acc"] = cc.Texture2D;
}
A = B.sex;
}
r.addDeadSprite(A, n, N);
for (var z in b) isNaN(Number(z)) || r.findRes4Skill2(Number(z), b[z], a, n, s, F);
var X = T[9];
for (j = 0; j < X.length; ++j) for (var Z = c.getItem(X[j], "item"), $ = 0; $ < Z.BuffSet.length; ++$) r.findRes4Skill2(Z.BuffSet[$], 1, a, n, s, F);
}
}
}
var tt = c.getItem(e, "fightarray"), et = r, ot = null;
_.uiMgr.showNetworkUI();
var it = cc.assetManager.getBundle("maps"), nt = tt.map, rt = "newmaps/" + nt;
it.getInfoWithPath(rt) || (rt = "coloredmaps/" + nt);
it.load(rt, cc.Asset, function(t, l) {
if (r.valid) if (t) cc.log(t); else {
ot = l._nativeAsset.data;
it.release(rt, cc.Asset);
for (var c = ot.tilesets.length, p = 0; p < c; ++p) {
var h = ot.tilesets[p];
if (h.hasOwnProperty("image")) et.addRes(h.image, n); else for (var u in h.tiles) et.addRes(h.tiles[u].image, n);
}
cc.assetManager.loadBundle("bundles/btstefs", function(t, l) {
r.valid ? cc.assetManager.loadBundle("bundles/mpbattleres", function(t, c) {
if (r.valid) if (t) cc.log(t); else {
var p = [];
for (var h in a) p.push({
path: h,
type: a[h],
bundle: c
});
for (var h in n) {
var u = r.avatars.getInfoWithPath(h) ? r.avatars : r.cBundle;
p.push({
path: h,
type: n[h],
bundle: u
});
}
for (var h in s) p.push({
path: h,
type: s[h],
bundle: l
});
p.push({
path: "mpbattleui/mpbattle",
bundle: y.default.prefabs,
type: cc.Prefab
});
p.push({
path: "mpbattleui/mpactor",
bundle: y.default.prefabs,
type: cc.Prefab
});
p.push({
path: "mpbattleui/mpPlayerInfo",
bundle: y.default.prefabs,
type: cc.Prefab
});
p.push({
path: "mpbattleui/QteBattle",
bundle: y.default.prefabs,
type: cc.Prefab
});
p.push({
path: "ultskillpane/UltSkillSelectionPane",
bundle: y.default.prefabs,
type: cc.Prefab
});
p.push({
path: "battle/ItemSelect",
bundle: y.default.prefabs,
type: cc.Prefab
});
p.push({
path: "battle/QuickUse",
bundle: y.default.prefabs,
type: cc.Prefab
});
r.addCustomRes(p);
S.ResMgr.loadGroup(p, null, function() {
_.uiMgr.hideNetworkUI();
if (et.valid) {
var t = y.default.prefabs.get("mpbattleui/mpbattle", cc.Prefab), r = cc.instantiate(t), a = r.addComponent(et.getPanelScript());
a.state = et.state;
et.battleUI = a;
M.PopUpMgr.addPopUp(r, I.LayerMgr.popUpLayer);
r.getComponent(E.MPUIMediator).setMapData(ot);
for (var s in n) {
var l = et.avatars.get(s, n[s]);
l || (l = et.cBundle.get(s, n[s]));
null == l || l.addRef();
}
et.colorResDic = n;
et.btUI = r;
a.setup(o, e, tt.type);
r.on(m.EvName.GAME_COMPLETE, et.onComplete, et);
r.on(m.EvName.BATTLE_ACTION, et.listen4Action, et);
r.on(m.EvName.REQ_MP_INFO, et.getPlayerInfo, et);
r.on(m.EvName.MP_ULTCLICK, et.ultClick, et);
et.postProcess(r);
i();
} else for (var c = 0; c < p.length; ++c) {
var h = p[c];
h.bundle.release(h.path, h.type);
}
});
} else cc.assetManager.removeBundle(c);
}) : cc.assetManager.removeBundle(l);
});
}
});
}) ];
}
});
});
};
o.prototype.startBattle = function(t) {
h.NetMgr.http.sendRequest(p.HttpConst.ENTER_PVE_ROGUE_FIGHT, t);
};
o.prototype.listen4Action = function(t) {
h.NetMgr.http.sendRequest(p.HttpConst.ROGUE_MPPVE_ACTION, {
action: t.action,
battleID: t.param2,
paramID: t.param1
});
};
o.prototype.playWithData = function(e) {
var o;
this.state.actingPlayerID = e.hasOwnProperty("target") ? e.target[0] : 0;
this.state.actingPlayerID == g.RoleBaseInfo.roleID.toString() && d.MessageCenter.dispatch(m.EvName.ON_MPPVE_TARGET_CHANGE, e.target[1]);
this.state.gameOver = e.gameOver;
if (this.state.gameOver) {
this.state.winID = e.winID;
e.endInfo && (this.state.endInfo = e.endInfo);
if (e.hasOwnProperty("roleArr")) for (var i = e.roleArr, n = 0; n < i.length; ++n) {
var r = i[n];
g.RoleBaseInfo.roleID == parseInt(r[0]) && Promise.resolve().then(function() {
return t("../../../scripts3/model3/RogueModel");
}).then(function(t) {
var e = t.RogueModel.entity;
e.hp.limit = r[3];
e.hp.remaining = r[1];
e.mp.remaining = r[2];
});
}
}
e.arr && (null === (o = this.btUI) || void 0 === o || o.emit(m.EvName.PLAY_WITH_MPBATTLEINFO, e.arr));
};
o.prototype.getPanelScript = function() {
return s.RogueMPBattleUI;
};
o.prototype.onComplete = function(t) {
this.dispose();
u.SoundMgr.resumeLastMusic();
this.endBattle(t.data);
};
o.prototype.endBattle = function(t) {
var e = {
npcID: t.npcID,
win: t.data[0]
};
h.NetMgr.http.sendRequest(p.HttpConst.SERVER_ROGUE_NPC_BATTLE_END, e);
};
return o;
}(f.SPMpBtMgr);
o.RogueMpFightMgr = T;
cc._RF.pop();
}, {
"../../../scripts3/model3/RogueModel": void 0,
"../../core/events/MessageCenter": "MessageCenter",
"../../core/resmgr/ResMgr": "ResMgr",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gui/mpbattle/MPUIMediator": "MPUIMediator",
"../../gui/mpbattle/RogueMPBattleUI": "RogueMPBattleUI",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../net/HttpConst": "HttpConst",
"../../net/NetMgr": "NetMgr",
"../../utils/EvName": "EvName",
"../../utils/MadUtilsTS": "MadUtilsTS",
"../BattleMgr": "BattleMgr",
"../BundleMgr": "BundleMgr",
"../LayerMgr": "LayerMgr",
"../SoundMgr": "SoundMgr",
"../UIMgr": "UIMgr",
"./../../battlesystem/EquipmentType": "EquipmentType",
"./SPMpBtMgr": "SPMpBtMgr"
} ],