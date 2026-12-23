NPC64: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1f536vCMGNFpICKOHeZBcRC", "NPC64");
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.NPC64 = void 0;
var a = t("./NormalNpc"), s = t("../../gameconfigs/CFMgr"), l = t("../../models/CopyFightModel"), c = t("../../core/resmgr/ResMgr"), p = t("../../core/events/MessageCenter"), h = t("../../utils/EvName"), u = t("../../models/TeamLvFightModel"), f = t("../../mgrs/BundleMgr"), d = t("../../models/vos/RoleBaseInfo"), g = t("../../utils/MadUtilsTS"), m = t("../../utils/LayerMask"), y = t("../../models/RoleOtherInfo"), v = t("../../mgrs/TimeMgr"), _ = t("../../models/ColorVerModel"), S = t("../../models/TaskSystemMgr"), M = cc._decorator.ccclass, I = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.curNpcId = 0;
e.tipSpr = null;
e.spriteF1 = null;
e.fAct = null;
e.aySpeciaNpcs = [ 16774, 16775, 16776, 16777, 16778, 16781, 16782, 16783 ];
return e;
}
e.prototype.reaction = function() {
if (l.CopyFightModel.killMasterNpc.indexOf(Math.floor(this._npcID)) < 0) t.prototype.reaction.call(this); else {
var e = this.getNpcID(), o = s.getItem(e, "elite_npc");
if (o && Math.floor(o.endTask) > 0) {
var i = S.default.judgeNoNpcTask(o.endTask);
if (2 == i.npcState) S.default.reqTaskCheckUI(i); else {
if (d.RoleBaseInfo.finishTaskObj.hasOwnProperty(o.endTask)) return;
var n = s.getTask(o.endTask), r = d.RoleBaseInfo.requireTaskObj;
if (n && r.hasOwnProperty(o.endTask)) {
var a = S.default.judgeCurTaskIsFinish(o.endTask, n.FinishNpc);
1 == a.npcState && S.default.finishTaskCheckUI(a);
}
}
}
}
};
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
this.tipSpr = new cc.Node();
this.tipSpr.setAnchorPoint(.5, 0);
this.spriteNode.addChild(this.tipSpr);
this.tipSpr.addComponent(cc.Sprite);
this.tipSpr.setScale(1.5, 1.5);
this.tipSpr.setPosition(cc.v3(this.spriteNode.position.x, 255));
this.tipSpr.getComponent(cc.Sprite).spriteFrame = c.ResMgr.commonAtlas.getSpriteFrame("icon_careful");
this.tipSpr.active = !1;
g.MadUtilsTS.changeLayerFor(this.tipSpr, m.LayerMask.map);
f.default.prefabs.load("fuben/RoleFighttingAct", cc.Prefab, function(t, o) {
o.addRef();
var i = cc.instantiate(o);
if (cc.isValid(e.spriteNode, !0)) {
i.setPosition(cc.v3(e.spriteNode.position.x, 200));
e.node.addChild(i);
i.active = !1;
i.setScale(cc.v3(1, 1));
e.fAct = i;
}
});
};
e.prototype.changeNpcModel = function() {
var t = this.getNpcID(), e = s.getItem(t, "npc"), o = "2015";
this.aySpeciaNpcs.indexOf(Math.floor(t)) >= 0 ? o = "16927" : e.hasOwnProperty("sex") && (o = this.getNpcSexPic(e.sex));
this.deadImgFunc(o);
this.tipSpr && (this.tipSpr.active = !1);
};
e.prototype.resetNpcModel = function() {
var t = s.getItem(this.getNpcID(), "npc").ModelID;
this.changeRprsntn(t);
};
e.prototype.deadImgFunc = function(t) {
if (t) {
var e = this, o = "npcs/" + t;
_.ColorVerModel.getCurrentRes().load(o, cc.SpriteFrame, function(t, o) {
e.setImg(o);
});
}
};
e.prototype.getNpcSexPic = function(t) {
var e = "2015";
if (1 == t) e = "2015_1"; else if (4 == t) e = "13066_4"; else if (5 == t) e = "13011_5"; else if (6 == t) e = "13011_6"; else if (7 == t) e = "13066_7"; else if (8 == t) e = "13066_8"; else if (9 == t) {
var o = s.getItem(this.getNpcID(), "npc");
e = o.ModelID > 0 ? o.ModelID + "_9" : "2015";
}
return e;
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
if (this.spriteF1) {
this.spriteF1.decRef();
this.spriteF1 = null;
}
};
e.prototype.showFightAct = function(t) {
if (t.soloId != d.RoleBaseInfo.roleID && this.fAct) if (2 == t.stage) this.fAct.active = !1; else {
this.fAct.active = !0;
this.fAct.getComponent("FighttingAct").playAni();
}
};
e.prototype.setShowTipState = function(t) {
var e = s.getItem(this._npcID, "elite_npc");
if (e.alone && !(0 != parseInt(e.automatic) && y.RoleOtherInfo.wineData.hasOwnProperty(7911) && y.RoleOtherInfo.wineData[7911] > v.TimeMgr.getSTimestamp())) {
var o = Math.floor(this._npcID), i = l.CopyFightModel.smallMasterMap;
if (!i.hasOwnProperty(o) || 2 == i[o]) {
var n = l.CopyFightModel.killMasterNpc;
if (this.tipSpr && n.indexOf(Math.floor(o)) < 0) {
if (!this.tipSpr.active && t && (!i.hasOwnProperty(o) || 2 == i[o])) {
p.MessageCenter.dispatch(h.EvName.STOP_PLAYER, 0);
u.TeamLvFightModel.reqBattle(this._npcID);
}
this.tipSpr.active = t;
}
}
}
};
e.prototype.getImagePng = function(t) {
void 0 === t && (t = 0);
var e = "2015", o = l.CopyFightModel.killMasterNpc;
if (this._npcID > 0 && (this.isDead() || o.indexOf(Math.floor(this._npcID)) >= 0)) {
var i = s.getItem(this._npcID, "npc");
this.aySpeciaNpcs.indexOf(Math.floor(this._npcID)) >= 0 ? e = "16927" : i.hasOwnProperty("sex") && (e = this.getNpcSexPic(i.sex));
return "npcs/" + e;
}
return t ? "npcs/" + t : "npcs/" + s.getItem(this._npcID, "npc").ModelID;
};
return r([ M ], e);
}(a.NormalNpc);
o.NPC64 = I;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../core/resmgr/ResMgr": "ResMgr",
"../../gameconfigs/CFMgr": "CFMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/TimeMgr": "TimeMgr",
"../../models/ColorVerModel": "ColorVerModel",
"../../models/CopyFightModel": "CopyFightModel",
"../../models/RoleOtherInfo": "RoleOtherInfo",
"../../models/TaskSystemMgr": "TaskSystemMgr",
"../../models/TeamLvFightModel": "TeamLvFightModel",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../utils/EvName": "EvName",
"../../utils/LayerMask": "LayerMask",
"../../utils/MadUtilsTS": "MadUtilsTS",
"./NormalNpc": "NormalNpc"
} ],