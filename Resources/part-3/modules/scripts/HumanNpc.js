HumanNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c679aa5ID9Or5imbMqn1o+1", "HumanNpc");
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
o.HumanNpc = void 0;
var a = t("./Npc"), s = t("../../gameconfigs/CFMgr"), l = t("../../mgrs/BundleMgr"), c = t("../../core/ui/mgrs/PopUpMgr"), p = t("../../utils/MadUtilsTS"), h = t("../../models/NpcDeadModel"), u = t("../../models/ActiveModel"), f = t("../../models/TowerModel"), d = t("../../mgrs/LayerMgr"), g = t("../../models/TianJiWuXingModel"), m = t("../../core/events/MessageCenter"), y = t("../../utils/EvName"), v = cc._decorator.ccclass, _ = function(e) {
n(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.inReaction = !1;
t.pannel = null;
return t;
}
o.prototype.onLoad = function() {
var o = this;
e.prototype.onLoad.call(this);
116 == this._npcData.Type && Promise.resolve().then(function() {
return t("../../../scripts3/model3/RogueModel");
}).then(function(t) {
t.RogueModel.nowTrunkData.tj > 0 ? cc.tween(o.node).by(1, {
position: cc.v3(0, 20)
}).by(1, {
position: cc.v3(0, -20)
}).union().repeatForever().start() : m.MessageCenter.dispatch(y.EvName.HIDE_NPC_EVENT, [ o._npcID ]);
});
};
o.prototype.setNpcID = function(t) {
e.prototype.setNpcID.call(this, t);
this._npcData.bili += 0;
this._npcData.shenfa += 0;
this._npcData.gengu += 0;
this._npcData.wuxing += 0;
if (this._npcData.jineng.length > 0) {
this._npcData.jineng = [ this._npcData.jineng[0], this._npcData.jineng[1] ];
this._npcData.qinggong = [ this._npcData.qinggong[0], this._npcData.qinggong[1] ];
this._npcData.neigong = [ this._npcData.neigong[0], this._npcData.neigong[1] ];
this._npcData.fistSkill = [ 1, this._npcData.jineng[1] ];
this.updateSkillData();
}
};
o.prototype.testMethod = function(t) {
if (!this.dead) {
var o = s.getItem(this.getNpcID(), "npc");
if (1e3 !== (o ? parseInt(o.ModelID) : 0)) return e.prototype.testMethod.call(this, t);
}
return !1;
};
o.prototype.updateSkillData = function() {
this._npcData.skillID2Level = p.MadUtilsTS.getNpcSkLvDic(this._npcData);
for (var t in this._npcData.skillID2Level) 3 != s.getItem(t, "skill").Type1 && (this._npcData.skillID2Level[t] += 0);
this._npcData.jineng[1] += 0;
this._npcData.jineng[1] > 999 && (this._npcData.jineng[1] = 999);
this._npcData.qinggong[1] += 0;
this._npcData.qinggong[1] > 999 && (this._npcData.qinggong[1] = 999);
this._npcData.neigong[1] += 0;
this._npcData.neigong[1] > 999 && (this._npcData.neigong[1] = 999);
this._npcData.fistSkill[1] += 0;
this._npcData.fistSkill[1] > 999 && (this._npcData.fistSkill[1] = 999);
this._npcData.exp *= 1;
this._npcData.exp = Math.floor(this._npcData.exp);
this._npcData.bili += 0;
this._npcData.shenfa += 0;
this._npcData.gengu += 0;
this._npcData.wuxing += 0;
};
o.prototype.updateNpcData = function(t) {
this._npcData = t;
this.updateSkillData();
};
o.prototype.reaction = function() {
var t, e = this;
if (13078 != this._npcID) {
if (!(h.NpcDeadModel.showNpcDeadUI(this._npcID) || 34 == this.getNpcData().Type && u.ActiveModel.getNpcDeadState(this._npcID))) {
var o = s.getItem(this._npcID, "lh_pavilion");
if (o && o.hasOwnProperty("id")) f.TowerModel.reqLookPandaNpc(o); else if (!this.inReaction && !(null === (t = this.pannel) || void 0 === t ? void 0 : t.parent)) {
var i = {
npcSceneID: this.sceneID,
npcID: this._npcID,
npcData: this._npcData
}, n = this._npcData;
if (12508 == this._npcID || 12569 == this._npcID) {
u.ActiveModel.reqNationalCopy(n);
return;
}
this.inReaction = !0;
var r = "ConvstnBoard";
117 == n.Type && (r = "RogueConvstn");
l.default.prefabs.load("checkNpc/ConvstnBoard", cc.Prefab, function(t, o) {
e.pannel = cc.instantiate(o);
c.PopUpMgr.addPopUp(e.pannel, d.LayerMgr.popUpLayer, c.Modal.Transparent, !1);
e.pannel.addComponent(r).setNpcData(i, n);
e.inReaction = !1;
});
}
}
} else g.TianJiWuXingModel.openFiveLinesDiagramReq();
};
o.prototype.changeNpcModel = function() {
var t = s.getItem(this.getNpcID(), "npc"), e = "2015";
t.hasOwnProperty("sex") && 1 == t.sex ? e = "2015_1" : 9 == t.sex && (e = t.ModelID > 0 ? t.ModelID + "_9" : "2015");
this.changeRprsntn(e);
};
o.prototype.resetNpcModel = function() {
var t = s.getItem(this.getNpcID(), "npc").ModelID;
this.changeRprsntn(t);
};
return r([ v ], o);
}(a.Npc);
o.HumanNpc = _;
cc._RF.pop();
}, {
"../../../scripts3/model3/RogueModel": void 0,
"../../core/events/MessageCenter": "MessageCenter",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/CFMgr": "CFMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"../../models/ActiveModel": "ActiveModel",
"../../models/NpcDeadModel": "NpcDeadModel",
"../../models/TianJiWuXingModel": "TianJiWuXingModel",
"../../models/TowerModel": "TowerModel",
"../../utils/EvName": "EvName",
"../../utils/MadUtilsTS": "MadUtilsTS",
"./Npc": "Npc"
} ],