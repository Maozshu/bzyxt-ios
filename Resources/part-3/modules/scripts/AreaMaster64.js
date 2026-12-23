AreaMaster64: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "42fe563zbVJ344fxgn7jU5o", "AreaMaster64");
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
o.AreaMaster64 = void 0;
var a = t("./NormalNpc"), s = t("../../gameconfigs/CFMgr"), l = t("../../models/CopyFightModel"), c = t("../../core/resmgr/ResMgr"), p = t("../../core/events/MessageCenter"), h = t("../../utils/EvName"), u = t("../../models/TeamLvFightModel"), f = t("../../mgrs/BundleMgr"), d = t("../../models/vos/RoleBaseInfo"), g = t("../../utils/MadUtilsTS"), m = t("../../utils/LayerMask"), y = t("../../models/RoleOtherInfo"), v = t("../../mgrs/TimeMgr"), _ = t("../../models/ColorVerModel"), S = cc._decorator.ccclass, M = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.curNpcId = 0;
e.tipSpr = null;
e.spriteF1 = null;
e.fAct = null;
e.spineAct = null;
e.pathss = {};
return e;
}
e.prototype.reaction = function() {
l.CopyFightModel.killMasterNpc.indexOf(Math.floor(this._npcID)) < 0 && t.prototype.reaction.call(this);
};
e.prototype.onLoad = function() {
var t = this;
this.spriteNode = new cc.Node();
this.spriteNode.groupIndex = this.node.groupIndex;
var e = this.spriteNode.getScale(this.out);
e.x = e.y = this.npcScale = 1;
this.spriteNode.setScale(e);
this.spriteNode.setAnchorPoint(.5, .5);
this.node.addChild(this.spriteNode);
this.spriteNode.setSiblingIndex(0);
this.spriteNode.addComponent(cc.Sprite);
_.ColorVerModel.getCurrentRes().load("npcs/1000", cc.SpriteFrame, function(e, o) {
e ? cc.log(e) : t.setImg(o);
});
this.setChildNode();
this.showSpecialBossEffect(this._npcID);
this.tipSpr = new cc.Node();
this.tipSpr.setAnchorPoint(.5, 0);
this.spriteNode.addChild(this.tipSpr);
this.tipSpr.addComponent(cc.Sprite);
this.tipSpr.setPosition(cc.v3(this.spriteNode.position.x, 255));
this.tipSpr.getComponent(cc.Sprite).spriteFrame = c.ResMgr.commonAtlas.getSpriteFrame("icon_careful");
this.tipSpr.active = !1;
g.MadUtilsTS.changeLayerFor(this.tipSpr, m.LayerMask.map);
f.default.prefabs.load("fuben/RoleFighttingAct", cc.Prefab, function(e, o) {
o.addRef();
var i = cc.instantiate(o);
if (cc.isValid(t.spriteNode, !0)) {
i.setPosition(cc.v3(t.spriteNode.position.x, 200));
t.node.addChild(i);
i.active = !1;
i.setScale(cc.v3(1, 1));
t.fAct = i;
}
});
};
e.prototype.changeNpcModel = function() {
this.spineAct.active = !1;
var t = s.getItem(this.getNpcID(), "npc"), e = "2015";
t.hasOwnProperty("sex") && (e = this.getNpcSexPic(t.sex));
this.deadImgFunc(e);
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
e.spriteNode.setScale(cc.v3(.667, .667, 1));
});
}
};
e.prototype.getNpcSexPic = function(t) {
var e = "2015";
1 == t ? e = "2015_1" : 4 == t ? e = "13066_4" : 5 == t ? e = "13011_5" : 6 == t ? e = "13011_6" : 7 == t ? e = "13066_7" : 8 == t && (e = "13066_8");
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
e.prototype.showSpecialBossEffect = function(t) {
if (13011 == t) {
this.spineAct = new cc.Node();
this.addSkeletonData(this.spineAct, "ui/uiSpine/shenglong/sl_heizhenzhu/sl_heizhenzhu", "standA", 1);
this.spriteNode.addChild(this.spineAct);
} else if (13814 == t || 13815 == t) {
this.spineAct = new cc.Node();
this.addSkeletonData(this.spineAct, "ui/uiSpine/shenglong/sl_zhangyu/sl_zhangyu", "standA", 1);
this.spriteNode.addChild(this.spineAct);
}
};
e.prototype.addSkeletonData = function(t, e, o, i, n, r, a, s) {
var l = this;
void 0 === i && (i = 1);
void 0 === n && (n = 0);
void 0 === r && (r = null);
void 0 === a && (a = !0);
void 0 === s && (s = !0);
if (t) {
var c = t.addComponent(sp.Skeleton);
t.setScale(cc.v3(i, i, i));
f.default.common.load(e, sp.SkeletonData, function(e, i) {
if (e) cc.log(e); else {
i.addRef();
if (cc.isValid(t, !0)) {
if (i) {
l.pathss[t.uuid] && l.pathss[t.uuid].decRef();
l.pathss[t.uuid] = i;
c.skeletonData = i;
t.active = a;
c.premultipliedAlpha = !1;
c.setAnimation(n, o, s);
r && r();
}
} else i.decRef();
}
});
}
};
return r([ S ], e);
}(a.NormalNpc);
o.AreaMaster64 = M;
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
"../../models/TeamLvFightModel": "TeamLvFightModel",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../utils/EvName": "EvName",
"../../utils/LayerMask": "LayerMask",
"../../utils/MadUtilsTS": "MadUtilsTS",
"./NormalNpc": "NormalNpc"
} ],