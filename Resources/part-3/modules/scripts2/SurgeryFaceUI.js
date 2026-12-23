SurgeryFaceUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "cee9dbCD9lBFIfRGipk7SGj", "SurgeryFaceUI");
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
o.SurgeryFaceUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/utils/EvName"), c = t("./SurgeryFaceBase"), l = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/gameconfigs/LangMgr"), h = t("../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../scripts/gui/uicomponents/Alert"), u = t("../../../scripts/models/MakeUpModel"), g = t("../../../scripts/models/StoreModel"), f = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.curPriceValue = null;
return e;
}
e.prototype.addEventListeners = function() {
r.MessageCenter.on(a.EvName.CHANGE_FACE_SUCESS, this.onChangeSuccess, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(a.EvName.CHANGE_FACE_SUCESS, this.onChangeSuccess, this);
};
e.prototype.start = function() {
t.prototype.start.call(this);
for (var e = [ "美白嫩肤", "纹眉修目", "精雕细琢" ], o = 0; o < 3; o++) this.nameAy[o].string = e[o];
this.reFreshUI();
};
e.prototype.reFreshUI = function() {
for (var t = l.getTable("changeface"), e = h.RoleBaseInfo.appearBase, o = 0; o < 3; o++) if (e >= parseInt(t[o + 1].face)) {
this.costAy[o].string = String(0);
this.disAy[o].string = String(0);
} else {
var i = this.calculateCurPrice(o), s = this.calculateDiscountValue(o);
this.costAy[o].string = String(i);
this.disAy[o].string = Math.min(s, 10) + "折";
}
};
e.prototype.onEnterBtn = function() {
if (this.selectIndex < 0) d.default.show(p.getText(1052)); else {
var t = l.getTable("changeface");
if (h.RoleBaseInfo.appearBase >= parseInt(t[this.selectIndex + 1].face)) d.default.show(p.getText(1051)); else {
var e = this.calculateCurPrice(this.selectIndex);
this.curPriceValue = e;
if (h.RoleBaseInfo.gold >= e) {
var o = this;
d.default.show(p.getText("1089").replace(/\[1\]/, o.curPriceValue.toString()), [ {
name: p.getText("13"),
flag: 0
}, {
name: p.getText("332"),
flag: 1
} ], function(t) {
1 == t && u.MakeUpModel.reqChangeFace(o.selectIndex + 1);
});
} else g.StoreModel.openChargeList();
}
}
};
e.prototype.calculateCurPrice = function(t) {
var e = l.getTable("changeface"), o = h.RoleBaseInfo.appearBase;
return parseInt(e[t + 1].face) <= 80 ? 10 * (parseInt(e[t + 1].face) - o) : 10 * (80 - o) + 60 * (parseInt(e[t + 1].face) - 80);
};
e.prototype.calculateDiscountValue = function(t) {
var e = l.getTable("changeface"), o = h.RoleBaseInfo.appearBase, i = parseInt(e[t + 1].face);
if (i <= 80) return parseFloat((10 * (i - parseInt(o)) / i).toFixed(1));
var s = 10 * (80 - parseInt(o)) + 60 * (i - 80);
return parseFloat((s / (80 + 6 * (i - 80))).toFixed(1));
};
e.prototype.onChangeSuccess = function() {
this.reFreshUI();
};
return n([ f ], e);
}(c.SurgeryFaceBase);
o.SurgeryFaceUI = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/models/MakeUpModel": void 0,
"../../../scripts/models/StoreModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0,
"./SurgeryFaceBase": "SurgeryFaceBase"
} ],