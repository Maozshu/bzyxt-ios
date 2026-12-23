BeforeXisuiUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "77b2f79U0pAHqL8Kvux4aSg", "BeforeXisuiUI");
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
o.BeforeXisuiUI = void 0;
var r = t("../../../scripts/gui/uicomponents/Alert"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/mgrs/BundleMgr"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../scripts/mgrs/LayerMgr"), d = t("../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../scripts/models/MarryModel"), g = cc._decorator, f = g.ccclass, m = g.property, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.freeTxt = null;
e.extraTxt = null;
e.uniqueTxt = null;
e.addtionTxt = null;
e.AddtionAttribBtn = null;
e.attributeValue = 0;
e.otherMaxNum = 0;
e.uniqueNum = 0;
e.addtionNum = 0;
e.wifeLvMax = 0;
e.wifeState = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.AddtionAttribBtn = this.getPathByNode("Bg/AddtionAttribButton");
for (var e = 0; e < 4; e++) this.addtionNum += u.MarryModel.cycleData[4][e];
var o = u.MarryModel.cycleData[1].length - 2;
if (o > 0) {
if (Array.isArray(u.MarryModel.cycleData[1][o])) {
var i = u.MarryModel.cycleData[1][o][2];
u.MarryModel.cycleData[1][o][0] > this.wifeLvMax && (this.wifeState = !0);
}
0 == this.addtionNum ? 1 == this.wifeState ? this.AddtionAttribBtn.active = 1 == i : this.AddtionAttribBtn.active = !1 : this.AddtionAttribBtn.active = !0;
}
};
e.prototype.start = function() {
this.resetAttributes();
this.freeTxt.string = c.getText(325) + ":" + this.attributeValue;
this.extraTxt.string = c.getText(1392) + ":" + this.otherMaxNum;
this.uniqueTxt.string = c.getText(6246) + ":" + this.uniqueNum;
this.addtionTxt.string = c.getText(8120) + ":" + this.addtionNum;
};
e.prototype.goToNextPage = function(t, e) {
var o, i;
switch (parseInt(e)) {
case 1:
o = this.otherMaxNum <= 0;
i = 6250;
break;

case 2:
o = this.uniqueNum <= 0;
i = 6251;
break;

default:
o = !1;
i = 0;
}
if (o) r.default.show(c.getText(i)); else {
p.PopUpMgr.removePopUp(this.node);
l.default.prefabs.load("shopUI/PulpWashingUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
i.addComponent("xisuiUI").type = Number(e);
p.PopUpMgr.addPopUp(i, h.LayerMgr.popUpLayer);
});
}
};
e.prototype.goToRandomPage = function() {
p.PopUpMgr.removePopUp(this.node);
l.default.prefabs.load("shopUI/RandomWashingUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("RandomWashingUI");
p.PopUpMgr.addPopUp(o, h.LayerMgr.popUpLayer, 1, !0);
});
};
e.prototype.resetAttributes = function() {
var t = d.RoleBaseInfo.armStrong + d.RoleBaseInfo.shenFa + d.RoleBaseInfo.bone + d.RoleBaseInfo.understanding - 40;
this.attributeValue = t;
var e = 0, o = 0, i = 0, s = 0, n = u.MarryModel.cycleData;
if (n.length > 0) {
for (var r = n[4], a = n[8], c = n[7], l = 0; l < a.length; l++) {
e += r[l];
o += a[l];
}
for (var p = 0; p < 4; p++) i += c[p];
for (var h = 0; h < 4; h++) s += r[h];
}
var g = Math.max(0, Math.floor(o - e));
this.otherMaxNum = g;
this.uniqueNum = i;
this.addtionNum = s;
};
e.prototype.onTipBtn = function() {
r.default.show(c.getText(911));
};
n([ m(cc.Label) ], e.prototype, "freeTxt", void 0);
n([ m(cc.Label) ], e.prototype, "extraTxt", void 0);
n([ m(cc.Label) ], e.prototype, "uniqueTxt", void 0);
n([ m(cc.Label) ], e.prototype, "addtionTxt", void 0);
return n([ f ], e);
}(a.UIComponent);
o.BeforeXisuiUI = v;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],