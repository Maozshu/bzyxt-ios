SelectSexUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "327adBFDCxADIa1w3WaxiOg", "SelectSexUI");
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
o.SelectSexUI = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/mgrs/BundleMgr"), c = t("../../../../scripts/mgrs/LayerMgr"), l = t("../../../../scripts/models/ChangeBirthModel"), p = t("../../../../scripts/models/TalkDataModel"), h = t("../../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../../scripts/gui/uicomponents/UIComponent"), u = cc._decorator, g = u.ccclass, f = u.property, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.man = null;
e.manSelected = null;
e.woman = null;
e.womanSelected = null;
e.btnLabel = null;
e.selectFlag = -1;
e.prefabName = "Login/SelectSexUI";
return e;
}
e.prototype.start = function() {
this.btnLabel.node.color = cc.color(150, 150, 150, 255);
p.talkDataModel.reqTalkData(p.TalkDataEnum.Choice_Sex);
};
e.prototype.onSelectSex = function(t, e) {
var o = parseInt(e);
h.RoleBaseInfo.sexId = o;
h.RoleBaseInfo.sexState = o;
this.selectFlag = 1;
this.man.node.active = 1 == o;
this.manSelected.node.active = 0 == o;
this.woman.node.active = 0 == o;
this.womanSelected.node.active = 1 == o;
this.btnLabel.node.color = cc.color(0, 0, 0, 255);
};
e.prototype.onBackEvent = function() {
r.PopUpMgr.removePopUp(this.node);
a.default.prefabs.load("Login/BirthPlaceUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
r.PopUpMgr.addPopUp(o, c.LayerMgr.topLayer, 0);
});
};
e.prototype.onNextBtn = function() {
if (this.selectFlag > 0) {
l.ChangeBirthModel.checkPreAppearId(h.RoleBaseInfo.sexId);
r.PopUpMgr.removePopUp(this.node);
a.default.prefabs.load("Login/SelectAppearanceUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
r.PopUpMgr.addPopUp(o, c.LayerMgr.topLayer, 0);
});
}
};
n([ f(cc.Button) ], e.prototype, "man", void 0);
n([ f(cc.Sprite) ], e.prototype, "manSelected", void 0);
n([ f(cc.Button) ], e.prototype, "woman", void 0);
n([ f(cc.Sprite) ], e.prototype, "womanSelected", void 0);
n([ f(cc.Label) ], e.prototype, "btnLabel", void 0);
return n([ g ], e);
}(d.UIComponent);
o.SelectSexUI = m;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/models/ChangeBirthModel": void 0,
"../../../../scripts/models/TalkDataModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0
} ],