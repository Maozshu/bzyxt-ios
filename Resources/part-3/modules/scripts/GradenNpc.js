GradenNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ece46bnHYRHcYnE4wh4m5r8", "GradenNpc");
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
o.GradenNpc = void 0;
var a = t("./Npc"), s = t("../../gameconfigs/LangMgr"), l = t("../../gui/uicomponents/Alert"), c = t("../maputils/MapUtils"), p = t("../../mgrs/GSceneMgr"), h = t("../../models/RoleOtherInfo"), u = t("../../models/MarryModel"), f = t("../../models/HomePlantModel"), d = t("../../models/ColorVerModel"), g = cc._decorator.ccclass, m = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.cdState = !0;
e.npcScale = 1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.spriteNode && this.spriteNode.setPosition(cc.v3(this.spriteNode.position.x, .5 * -c.MapUtils.tileHeight));
};
e.prototype.getImagePng = function(t) {
void 0 === t && (t = "");
var e = p.GSceneMgr.curSceneID, o = 0;
h.RoleOtherInfo.homeFarmId > 0 && u.MarryModel.houseMap.hasOwnProperty(e) && (o = u.MarryModel.houseMap[e]);
return "family/garden" + o;
};
e.prototype.reaction = function() {
if (this.cdState) {
this.cdState = !1;
var t = this;
this.scheduleOnce(function() {
t.cdState = !0;
}, 1);
h.RoleOtherInfo.homeFarmId > 0 ? d.ColorVerModel.changeColorBeforeEnter(function() {
f.HomePlantModel.buildHomeTip();
}, 0) : l.default.show(s.getText(3413));
}
};
return r([ g ], e);
}(a.Npc);
o.GradenNpc = m;
cc._RF.pop();
}, {
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/uicomponents/Alert": "Alert",
"../../mgrs/GSceneMgr": "GSceneMgr",
"../../models/ColorVerModel": "ColorVerModel",
"../../models/HomePlantModel": "HomePlantModel",
"../../models/MarryModel": "MarryModel",
"../../models/RoleOtherInfo": "RoleOtherInfo",
"../maputils/MapUtils": "MapUtils",
"./Npc": "Npc"
} ],