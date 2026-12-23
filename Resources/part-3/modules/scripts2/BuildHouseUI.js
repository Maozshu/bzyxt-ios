BuildHouseUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9f6edGATJhERJy+ko1agIiX", "BuildHouseUI");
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
o.BuildHouseUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/models/MarryModel"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../scripts/models/HomePlantModel"), d = t("../../../scripts/models/RoleOtherInfo"), u = cc._decorator, g = u.ccclass, f = u.property, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "marrySystem/HouseBuilde";
e.type = 0;
e.houseData = [];
e.ayBtn = [];
e.ayBtns = [];
e.title = null;
return e;
}
e.prototype.start = function() {};
e.prototype.setData = function(t) {
this.type = t;
var e = a.getTable("house");
for (var o in e) this.houseData.push(e[o]);
this.showDataUI();
};
e.prototype.setGradenData = function(t) {
this.type = 1;
this.houseData = t;
this.showDataUI();
};
e.prototype.showDataUI = function() {
1 == this.type && (this.title.string = c.getText(d.RoleOtherInfo.homeFarmId > 0 ? "3250" : "3244"));
for (var t = 0; t < this.houseData.length; t++) {
this.ayBtn[t].string = c.getText(this.houseData[t].name);
this.ayBtns[t].node.active = !0;
}
};
e.prototype.onBuyHouseCallBack = function(t, e) {
p.PopUpMgr.removePopUp(this.node);
0 == this.type ? l.MarryModel.buildHouseDialog(this.houseData[e - 1].mapid) : h.HomePlantModel.reqBuildFarm(this.houseData[e - 1].mapid, this.houseData[e - 1].mapid_real);
};
n([ f(cc.Label) ], e.prototype, "ayBtn", void 0);
n([ f(cc.Button) ], e.prototype, "ayBtns", void 0);
n([ f(cc.Label) ], e.prototype, "title", void 0);
return n([ g ], e);
}(r.UIComponent);
o.BuildHouseUI = m;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/HomePlantModel": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0
} ],