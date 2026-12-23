BuildHouseNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1a440/YCdhLFLCFR8Z9BXE7", "BuildHouseNpc");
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
o.BuildHouseNpc = void 0;
var a = t("../../gameconfigs/LangMgr"), s = t("../../gui/uicomponents/Alert"), l = t("../../models/ActiveModel"), c = t("./Npc"), p = t("../../models/RoleOtherInfo"), h = t("../../models/vos/RoleBaseInfo"), u = t("../../mgrs/GSceneMgr"), f = t("../../models/MarryModel"), d = t("../../models/HouseAdventModel"), g = t("../../models/ChildrenModel"), m = t("../../models/MarryHouseModel"), y = cc._decorator.ccclass, v = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.npcScale = 1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.spriteNode && this.spriteNode.setAnchorPoint(0, 0);
};
e.prototype.setNpcID = function(t) {
this._npcID = t;
};
e.prototype.getImagePng = function() {
return "family/house_" + this._npcID;
};
e.prototype.reaction = function() {
var t;
if (l.ActiveModel.getSaveVillageState()) s.default.show(a.getText("1013")); else if (p.RoleOtherInfo.reBirthTime > 0 && 0 == h.RoleBaseInfo.getItemNum(4426)) s.default.show(a.getText(1387)); else {
var e = u.GSceneMgr.getCurSceneID();
if (f.MarryModel.houseMap.hasOwnProperty(e)) {
var o = e + "" + f.MarryModel.houseMap[e];
null === (t = u.GSceneMgr.go2Scene(parseInt(o))) || void 0 === t || t.then(function() {
if (f.MarryModel.getMarryNpcId() > 0) if (2 != f.MarryModel.loveState) d.HouseAdventModel.judgeAdventEvent(); else {
var t = g.ChildrenModel.judgeBirthChildState();
2 == f.MarryModel.loveState && t ? f.MarryModel.reqBirthChild() : d.HouseAdventModel.judgeAdventEvent();
} else d.HouseAdventModel.judgeAdventEvent();
});
m.MarryHouseModel.save(e);
}
}
};
return r([ y ], e);
}(c.Npc);
o.BuildHouseNpc = v;
cc._RF.pop();
}, {
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/uicomponents/Alert": "Alert",
"../../mgrs/GSceneMgr": "GSceneMgr",
"../../models/ActiveModel": "ActiveModel",
"../../models/ChildrenModel": "ChildrenModel",
"../../models/HouseAdventModel": "HouseAdventModel",
"../../models/MarryHouseModel": "MarryHouseModel",
"../../models/MarryModel": "MarryModel",
"../../models/RoleOtherInfo": "RoleOtherInfo",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"./Npc": "Npc"
} ],