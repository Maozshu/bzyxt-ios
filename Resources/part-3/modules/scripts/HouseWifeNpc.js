HouseWifeNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "64588/CFqNLYbpEHE58scd1", "HouseWifeNpc");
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
o.HouseWifeNpc = void 0;
var a = t("../../gameconfigs/CFMgr"), s = t("../../core/ui/mgrs/PopUpMgr"), l = t("../../mgrs/BundleMgr"), c = t("../../models/MarryModel"), p = t("./TouchableObj"), h = t("../../mgrs/LayerMgr"), u = t("../../utils/LayerMask"), f = t("../../utils/MadUtilsTS"), d = t("../../utils/MadConst"), g = t("../../gameconfigs/LangMgr"), m = t("../../models/RoleOtherInfo"), y = t("../../mgrs/TimeMgr"), v = t("../../models/vos/RoleBaseInfo"), _ = cc._decorator.ccclass, S = function(e) {
n(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t._npcData = {
isRmd: !1
};
t.npcScale = d.madConst.NPC_SCALE;
t.spriteNode = null;
t._npcID = 0;
t.wifeNpc = null;
t.welcomes = [];
return t;
}
o.prototype.testMethod = function(t) {
var e = this.spriteNode.convertToNodeSpaceAR(t, this.out), o = this.spriteNode.getBoundingBox();
this.outV2.x = e.x;
this.outV2.y = e.y;
return o.contains(this.outV2);
};
o.prototype.setNpcScale = function(t) {
this.node.setScale(t);
};
o.prototype.setNpcID = function(t) {
var e = this;
this._npcID = t;
var o = a.getItem(this._npcID, "npc");
for (var i in o) this._npcData[i] = o[i];
var n = c.MarryModel.getWifeNpcId();
if (n > 0) {
var r = a.getItem(n, "propose");
this._npcData.NpcName = r.married_name;
}
l.default.prefabs.load("home/WifeRoleUI", cc.Prefab, function(t, o) {
o.addRef();
if (cc.isValid(e.node, !0)) {
e.wifeNpc = cc.instantiate(o);
f.MadUtilsTS.changeLayerFor(e.wifeNpc, u.LayerMask.map);
e.node.addChild(e.wifeNpc);
e.wifeNpc.addComponent("WifeRoleUI").setTapCallBack(e.setCallBackNode.bind(e));
e.setNpcScale(cc.v3(e.npcScale, e.npcScale, 1));
}
});
};
o.prototype.setOtherInfo = function(t) {
if (t.hasOwnProperty("mapNpcTalk") && m.RoleOtherInfo.onDuty) {
if (new Date(y.TimeMgr.getSTByDate()).getHours() >= 18) return;
for (var e = t.mapNpcTalk.split(","), o = 0; o < e.length; o++) {
var i = a.getItem(e[o], "mapNpcTalk");
this.welcomes = this.welcomes.concat(i.text);
}
}
this.welcome();
};
o.prototype.welcome = function() {
var e = this;
this.welcomes.length <= 0 || Promise.resolve().then(function() {
return t("../../../scripts3/gamescenes3/maputils3/MapTalkUtils");
}).then(function(t) {
var o = e.welcomes[Math.floor(Math.random() * e.welcomes.length)], i = g.getText(o).replace(/\[mapnpc\]/, v.RoleBaseInfo.userName);
t.MapTalkUtils.mapBubbleUI(e.node, {
str: i,
type: 2,
fightData: {
npcID: e._npcID
},
time: 5
});
});
};
o.prototype.setNpcData = function(t) {
for (var e in t) this._npcData[e] = t[e];
};
o.prototype.getNpcID = function() {
return this._npcID;
};
o.prototype.setShowEvetn = function() {
this.wifeNpc && this.wifeNpc.getComponent("WifeRoleUI").setTapCallBack(this.setCallBackNode.bind(this));
};
o.prototype.reaction = function() {
var t = this._npcData;
l.default.prefabs.load("checkNpc/ConvstnBoard", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
s.PopUpMgr.addPopUp(i, h.LayerMgr.popUpLayer, 2, !1, 1);
i.addComponent("ConvstnBoard").setNpcData({}, t);
});
};
o.prototype.setCallBackNode = function(t) {
this.spriteNode = t;
};
o.prototype.updateWifePic = function() {
var t = c.MarryModel.wifeUpdateData;
this.wifeNpc.getComponent("WifeRoleUI").showWifeCoat(t.eid);
};
o.prototype.onLoad = function() {
this.spriteNode = new cc.Node();
this.spriteNode.groupIndex = u.LayerMask.map;
this.spriteNode.setAnchorPoint(.5, 0);
this.spriteNode.addComponent(cc.Sprite);
};
o.prototype.onDestroy = function() {
e.prototype.onDestroy.call(this);
this._npcData = null;
};
return r([ _ ], o);
}(p.TouchableObj);
o.HouseWifeNpc = S;
cc._RF.pop();
}, {
"../../../scripts3/gamescenes3/maputils3/MapTalkUtils": void 0,
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"../../mgrs/TimeMgr": "TimeMgr",
"../../models/MarryModel": "MarryModel",
"../../models/RoleOtherInfo": "RoleOtherInfo",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../utils/LayerMask": "LayerMask",
"../../utils/MadConst": "MadConst",
"../../utils/MadUtilsTS": "MadUtilsTS",
"./TouchableObj": "TouchableObj"
} ],