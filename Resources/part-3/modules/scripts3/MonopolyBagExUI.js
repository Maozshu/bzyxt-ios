MonopolyBagExUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "96d2fdxKcBHvqZNOWtFdZ42", "MonopolyBagExUI");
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
o.MonopolyBagExUI = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/gui/uicomponents/Alert"), l = t("../../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../../scripts/mgrs/BundleMgr"), u = t("../../../../scripts/utils/EvName"), d = t("../../../model3/MonopoModel"), g = cc._decorator, m = g.ccclass, f = (g.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.txtList = [];
e.rentBtnLabel = null;
e.rentBtn = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = 0; e < 9; e++) {
var o = this.getPathByNode("bg/Text_" + Number(e + 1).toString());
this.txtList.push(o);
}
this.rentBtnLabel = this.getPathByNode("bg/Button/Background/Label").getComponent(cc.Label);
this.rentBtn = this.getPathByNode("bg/Button");
this.addButtonListen(this.rentBtn, this, this.onRentCallBack);
var i = this.getPathByNode("bg/icon");
this.setSpriteFrameName(i, "dafuweng/trade", "hotair", null, h.default.monolopBundle);
if (d.MonopoModel.getMonolopActiveState()) {
var s = this.getPathByNode("bg/dice_xxb"), n = this.getPathByNode("bg/dice_xxb1");
this.setSpriteFrameName(s, "dafuweng/dice_ui", "dice_xxb", null, h.default.monolopBundle);
this.setSpriteFrameName(n, "dafuweng/trade", "bag_small", null, h.default.monolopBundle);
}
};
e.prototype.start = function() {
for (var t = a.getConstByID(304), e = a.getConstByID(306), o = [ 7556, 7557, 7558, 7559, 7560, 7581, 7555 ], i = 0; i < o.length; i++) this.txtList[i].getComponent(cc.Label).string = c.getText(o[i]);
this.txtList[5].active = !1;
this.txtList[7].getComponent(cc.Label).string = e.toString();
this.txtList[8].getComponent(cc.Label).string = t.toString();
var s = 7561;
d.MonopoModel.curGoodsBag.hireFree && (s = 7597);
this.rentBtnLabel.string = c.getText(s);
this.setHireState();
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(u.EvName.UPDATE_MONO_BAG_DATA, this.onUpdateBagData, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(u.EvName.UPDATE_MONO_BAG_DATA, this.onUpdateBagData, this);
};
e.prototype.onUpdateBagData = function() {
this.setHireState();
};
e.prototype.onRentCallBack = function() {
var t = 7595;
d.MonopoModel.curGoodsBag.hireFree && (t = 7598);
p.default.show(c.getText(t), [ {
name: c.getText(332),
flag: 0
}, {
name: c.getText(333),
flag: 1
} ], function(t) {
0 == t && d.MonopoModel.reqHireBagWeight();
});
};
e.prototype.setHireState = function() {
var t = d.MonopoModel.getBalloonState(), e = d.MonopoModel.getHireId();
if (e > 0) {
var o = a.getItem(e, "dice_scenery").title;
this.txtList[5].getComponent(cc.Label).string = c.getText(7581).replace(/\[1\]/, c.getText(o));
}
this.txtList[5].active = t;
this.rentBtn.active = !t;
};
return n([ m ], e);
}(l.UIComponent));
o.MonopolyBagExUI = f;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/MonopoModel": "MonopoModel"
} ],