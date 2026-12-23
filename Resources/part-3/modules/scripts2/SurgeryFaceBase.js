SurgeryFaceBase: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "97828mciYBOur78xgznTWUb", "SurgeryFaceBase");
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
o.SurgeryFaceBase = void 0;
var r = t("../../../scripts/mgrs/BundleMgr"), a = t("../../../scripts/gui/uicomponents/Alert"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/gameconfigs/CFMgr"), h = t("../../../scripts/models/vos/RoleBaseInfo"), d = cc._decorator, u = d.ccclass, g = (d.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btAy = [];
e.nameAy = [];
e.costAy = [];
e.disAy = [];
e.roleNode = null;
e.tipBtn = null;
e.enterBtn = null;
e.dressScript = null;
e.selectIndex = -1;
e.prefabName = "shopUI/SurgeryFaceUI";
return e;
}
e.prototype.onLoad = function() {
var e, o, i;
t.prototype.onLoad.call(this);
this.btAy = [];
this.nameAy = [];
this.costAy = [];
this.disAy = [];
for (var s = 0; s < 3; s++) {
var n = this.getPathByNode("Bg_1/ToggleGroup/Toggle_" + s);
this.btAy.push(n);
var r = null === (e = n.getChildByName("label")) || void 0 === e ? void 0 : e.getComponent(cc.Label);
this.nameAy.push(r);
var a = null === (o = n.getChildByName("label2")) || void 0 === o ? void 0 : o.getComponent(cc.Label);
this.costAy.push(a);
var c = null === (i = n.getChildByName("label3")) || void 0 === i ? void 0 : i.getComponent(cc.Label);
this.disAy.push(c);
}
this.roleNode = this.getPathByNode("Bg_0/Dress");
this.tipBtn = this.getPathByNode("Bg_0/TipBtn");
this.enterBtn = this.getPathByNode("Bg_1/EnterBtn");
};
e.prototype.start = function() {
var t = this;
r.default.prefabs.load("home/RoleDressUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
t.dressScript = i.addComponent("RoleDressUI");
t.dressScript.setDressData({}, 0, 0);
t.roleNode.addChild(i);
});
this.addButtonListen(this.enterBtn, this, this.onEnterBtn);
this.addButtonListen(this.tipBtn, this, this.onTipBtn);
for (var e = 0; e < 3; e++) this.setBtnListener(this.btAy[e], String(e));
};
e.prototype.onTipBtn = function() {
a.default.show(l.getText(1050));
};
e.prototype.setBtnListener = function(t, e) {
var o, i = new cc.Component.EventHandler();
i.target = this.node;
i.component = "SurgeryFaceBase";
i.handler = "onSelected";
i.customEventData = e;
null === (o = t.getComponent(cc.Toggle)) || void 0 === o || o.clickEvents.push(i);
};
e.prototype.onSelected = function(t, e) {
var o = t.target, i = parseInt(e);
if (i != this.selectIndex) {
this.selectIndex = i;
var s = p.getTable("changeface");
h.RoleBaseInfo.appearBase >= parseInt(s[this.selectIndex + 1].face) ? a.default.show(l.getText(1051)) : this.dressScript.updateRoleFace(parseInt(s[this.selectIndex + 1].face));
} else o.getComponent(cc.Toggle).isChecked = !1;
};
e.prototype.onEnterBtn = function() {};
return n([ u ], e);
}(c.UIComponent));
o.SurgeryFaceBase = g;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],