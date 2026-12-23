NormalNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "12d44yENYZLqJ8mewJH+OHW", "NormalNpc");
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
o.NormalNpc = void 0;
var a = t("../../gameconfigs/CFMgr"), s = t("./Npc"), l = t("../../mgrs/BundleMgr"), c = t("../../core/ui/mgrs/PopUpMgr"), p = t("../../core/events/MessageCenter"), h = t("../../utils/EvName"), u = t("../helpers/NPCManager"), f = t("../../utils/MadUtilsTS"), d = t("../../models/NpcDeadModel"), g = t("../../mgrs/LayerMgr"), m = cc._decorator.ccclass, y = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.tipSpr = null;
e.isClickValue = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
2043 == this._npcID ? this.spriteNode && this.spriteNode.setPosition(cc.v3(this.spriteNode.position.x, this.spriteNode.position.y - 20)) : 2044 == this._npcID && this.spriteNode && this.spriteNode.setPosition(cc.v3(this.spriteNode.position.x + 20, this.spriteNode.position.y));
12661 == this._npcID && this.addEventListeners();
};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(h.EvName.SHOW_CONVSTN_BOARD_HONOR, this.showConvstnBoardHonor, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(h.EvName.SHOW_CONVSTN_BOARD_HONOR, this.showConvstnBoardHonor, this);
};
e.prototype.reaction = function() {
var t = this._npcData.Type;
cc.log(" npc ID = " + this._npcID + " type = " + t);
this.clickNpcEvent(t);
};
e.prototype.testMethod = function(t) {
var e = a.getItem(this.getNpcID(), "npc");
if (1e3 !== (e ? parseInt(e.ModelID) : 0)) {
var o = this.spriteNode.convertToNodeSpaceAR(t, this.out), i = this.spriteNode.getBoundingBox();
i.x /= this.npcScale;
i.height /= this.npcScale;
i.width /= this.npcScale;
this.outV2.x = o.x;
this.outV2.y = o.y;
return i.contains(this.outV2);
}
return !1;
};
e.prototype.clickNpcEvent = function(t) {
if (!this.isClickValue) {
this.isClickValue = !0;
var e = this;
this.scheduleOnce(function() {
e.isClickValue = !1;
}, .5);
u.NPCManager.NpcToFuncType(t, this._npcID, this._npcData, this.openConvstCmp.bind(this), this.node);
}
};
e.prototype.openConvstCmp = function() {
var t = {
npcSceneID: this.sceneID,
npcID: this._npcID,
npcData: this._npcData
}, e = this._npcData;
l.default.prefabs.load("checkNpc/ConvstnBoard", cc.Prefab, function(o, i) {
var n = cc.instantiate(i);
c.PopUpMgr.addPopUp(n, g.LayerMgr.popUpLayer, 2, !1, 1);
n.addComponent("ConvstnBoard").setNpcData(t, e);
});
};
e.prototype.changeNpcModel = function() {
var t = a.getItem(this.getNpcID(), "npc"), e = "2015";
t.hasOwnProperty("sex") && 1 == t.sex ? e = "2015_1" : 9 == t.sex && (e = t.ModelID > 0 ? t.ModelID + "_9" : "2015");
this.changeRprsntn(e);
};
e.prototype.showConvstnBoardHonor = function() {
var t = this;
l.default.prefabs.load("checkNpc/ConvstnBoard", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
c.PopUpMgr.addPopUp(i, g.LayerMgr.popUpLayer, 2, !1, 1);
var n = {
npcSceneID: t.sceneID,
npcID: t._npcID,
npcData: t._npcData
}, r = t._npcData;
r.Type = 85;
i.addComponent("ConvstnBoard").setNpcData(n, r);
});
};
e.prototype.updateSkillData = function() {
this._npcData.skillID2Level = f.MadUtilsTS.getNpcSkLvDic(this._npcData);
var t = d.NpcDeadModel.getNpcDeadNum(this._npcID);
for (var e in this._npcData.skillID2Level) 3 != a.getItem(e, "skill").Type1 && (this._npcData.skillID2Level[e] += 10 * t);
var o = 10 * t;
this._npcData.jineng[1] += o;
this._npcData.jineng[1] > 999 && (this._npcData.jineng[1] = 999);
this._npcData.qinggong[1] += o;
this._npcData.qinggong[1] > 999 && (this._npcData.qinggong[1] = 999);
this._npcData.neigong[1] += o;
this._npcData.neigong[1] > 999 && (this._npcData.neigong[1] = 999);
this._npcData.fistSkill[1] += o;
this._npcData.fistSkill[1] > 999 && (this._npcData.fistSkill[1] = 999);
this._npcData.exp *= 1 + .1 * t;
this._npcData.exp = Math.floor(this._npcData.exp);
this._npcData.bili += t;
this._npcData.shenfa += t;
this._npcData.gengu += t;
this._npcData.wuxing += t;
};
e.prototype.updateNpcData = function(t) {
this._npcData = t;
this.updateSkillData();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.removeEventListeners();
};
return r([ m ], e);
}(s.Npc);
o.NormalNpc = y;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/CFMgr": "CFMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"../../models/NpcDeadModel": "NpcDeadModel",
"../../utils/EvName": "EvName",
"../../utils/MadUtilsTS": "MadUtilsTS",
"../helpers/NPCManager": "NPCManager",
"./Npc": "Npc"
} ],