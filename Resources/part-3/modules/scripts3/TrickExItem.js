TrickExItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4088bCVwepOTKoDXj5JEswX", "TrickExItem");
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
o.TrickExItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../model3/TrickExModel"), l = t("../../../model3/SkillKnackModel"), h = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../../../scripts/mgrs/LayerMgr"), d = cc._decorator, g = d.ccclass, m = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btn = null;
e.icon = null;
e.nameLabel = null;
e.skillName = null;
e.costIcon = null;
e.num = null;
e.got = null;
e.index = 0;
e.myData = [];
e.trickData = {};
return e;
}
e.prototype.setMyData = function() {
var t = p.TrickExModel.exchangeShop;
this.myData = t[this.index];
this.trickData = a.getItem(this.myData[0], "skill_Trick");
};
e.prototype.setIcon = function() {
var t = a.getItem(this.trickData.Trick_des_group, "trick_group");
if (t) {
var e = cc.assetManager.getBundle("skillGrasp"), o = t.icon + "_0" + this.trickData.Trick_quality + "_B";
this.setSpriteFrame(this.icon, "resources/GraspUI/GraspUI_icon/" + o, !0, null, e);
}
};
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.index = this.data;
this.nameLabel = this.getPathByNode("nameLabel").getComponent(cc.Label);
this.skillName = this.getPathByNode("skillName").getComponent(cc.Label);
this.num = this.getPathByNode("num").getComponent(cc.Label);
this.setMyData();
this.addButtonListen(this.btn, this, this.onClick);
this.setIcon();
this.nameLabel.string = c.getText(this.trickData.nameID);
var e = a.getItem(this.trickData.Trick_use_skill, "skill");
this.skillName.string = "(" + c.getText(e.Name) + ")";
this.refresh();
};
e.prototype.refresh = function() {
var t = l.SkillKnackModel.isHasKnackOrHigher(this.myData[0]);
this.costIcon.active = !t;
this.num.node.active = !t;
this.got.active = t;
t || (this.num.string = this.myData[1][1].toString());
};
e.prototype.onClick = function() {
var t = this;
cc.assetManager.getBundle("skillGrasp").load("prefabs/TrickExchange/TrickExAlertUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.getComponent("TrickExAlertUI").setData(t.index);
h.PopUpMgr.addPopUp(i, u.LayerMgr.popUpLayer, h.Modal.Translucent, !0);
});
};
n([ m(cc.Node) ], e.prototype, "btn", void 0);
n([ m(cc.Node) ], e.prototype, "icon", void 0);
n([ m(cc.Node) ], e.prototype, "costIcon", void 0);
n([ m(cc.Node) ], e.prototype, "got", void 0);
return n([ g ], e);
}(r.UIComponent);
o.TrickExItem = f;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../model3/SkillKnackModel": "SkillKnackModel",
"../../../model3/TrickExModel": "TrickExModel"
} ],