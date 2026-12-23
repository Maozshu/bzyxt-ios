TrickExAlertUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "43451EIX9FBLqQYV4jsx58V", "TrickExAlertUI");
var i, s = this && this.__extends || (i = function(t, e) {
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
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.TrickExAlertUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../model3/TrickExModel"), l = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../../scripts/gui/uicomponents/Alert"), u = t("../../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../model3/SkillKnackModel"), g = cc._decorator, m = g.ccclass, f = g.property, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameText = null;
e.skill = null;
e.des = null;
e.num = null;
e.btnConfirm = null;
e.btnCancel = null;
e.index = 0;
e.myData = [];
e.prefabMap = {
bd: "skillGrasp",
prefab: "prefabs/TrickExchange/TrickExAlertUI"
};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.index = this.data;
this.nameText = this.getPathByNode("Bg/layout1/nameText").getComponent(cc.RichText);
this.skill = this.getPathByNode("Bg/layout1/skill").getComponent(cc.Label);
this.des = this.getPathByNode("Bg/des").getComponent(cc.Label);
this.num = this.getPathByNode("Bg/layout2/num").getComponent(cc.Label);
var e = p.TrickExModel.exchangeShop;
this.myData = e[this.index];
this.addButtonListen(this.btnConfirm, this, this.onClickConfirm);
this.addButtonListen(this.btnCancel, this, this.onClickCancel);
var o = a.getItem(this.myData[0], "skill_Trick"), i = c.getText(o.nameID), s = a.getItem(o.Trick_quality, "trick_color").color, n = "<color=#000000>" + i.split("-")[0] + "-</color><color=#" + s + ">" + i.split("-")[1] + "</color>";
this.nameText.string = n;
var r = a.getItem(o.Trick_use_skill, "skill");
this.skill.string = "（" + c.getText(r.Name) + "）";
this.des.string = c.getText(o.Trick_skill_des);
this.num.string = this.myData[1][1].toString();
var l = d.SkillKnackModel.isHasKnackOrHigher(this.myData[0]);
this.btnConfirm.active = !l;
this.btnCancel.active = !l;
};
e.prototype.onClickConfirm = function() {
if (u.RoleBaseInfo.getItemNum(this.myData[1][0]) < this.myData[1][1]) h.default.show(c.getText(1455)); else {
p.TrickExModel.reqTrickExchange(this.index);
l.PopUpMgr.removePopUp(this.node);
}
};
e.prototype.onClickCancel = function() {
l.PopUpMgr.removePopUp(this.node);
};
n([ f(cc.Node) ], e.prototype, "btnConfirm", void 0);
n([ f(cc.Node) ], e.prototype, "btnCancel", void 0);
return n([ m ], e);
}(r.UIComponent);
o.TrickExAlertUI = y;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../model3/SkillKnackModel": "SkillKnackModel",
"../../../model3/TrickExModel": "TrickExModel"
} ],