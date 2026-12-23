GetIngredients: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c6c8b7FJg5KTpTlCD2p2DYY", "GetIngredients");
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
o.GetIngredients = void 0;
var r = t("../../../../scripts/models/InnManageModel"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/gui/uicomponents/Alert"), h = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), d = cc._decorator, u = d.ccclass, g = (d.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.enterBtn = null;
e.selectIdx = 0;
e.configData = null;
e.item = null;
e.content = null;
e.picAy = [];
e.txtAy = [];
e.landIdx = 0;
e.prefabName = "homeSim/InnManage/GetIngredients";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = 0; e < 3; e++) {
var o = this.getPathByNode("bg/toggleContainer/time_" + e);
this.addButtonListen(o, this, this.onSelectWaitTime, e);
}
this.item = this.getPathByNode("ingredient");
this.enterBtn = this.getPathByNode("bg/enter");
this.addButtonListen(this.enterBtn, this, this.onEnterBtn);
for (var i = 0; i < 6; i++) {
var s = this.getPathByNode("bg/showLayer/spr" + i), n = this.getPathByNode("bg/showLayer/spr" + i + "/label" + i).getComponent(cc.Label);
this.picAy.push(s);
this.txtAy.push(n);
}
var r = this.getPathByNode("bg/tip");
this.addButtonListen(r, this, this.onTipBtn);
};
e.prototype.onTipBtn = function() {
p.default.show(l.getText("202201203"));
};
e.prototype.setData = function(t, e) {
this.landIdx = e;
this.configData = t;
this.onTimeChanged(this.selectIdx);
};
e.prototype.onSelectWaitTime = function(t) {
var e = t.node.tag1;
e != this.selectIdx && this.onTimeChanged(e);
};
e.prototype.onTimeChanged = function(t) {
this.selectIdx = t;
for (var e = this.configData[[ "num2", "num4", "num10" ][t]].split("|"), o = this.configData.foodbag.split("|"), i = 0; i < e.length; i++) {
var s = c.getItem(o[i], "foodconfig").picture;
this.picAy[i].active = !0;
var n = r.InnManageModel.getPlistImg(s + "_s");
this.picAy[i].getComponent(cc.Sprite).spriteFrame = n;
var a = e[i].split(",");
this.txtAy[i].string = a[0] + "--" + a[1];
}
};
e.prototype.onEnterBtn = function() {
r.InnManageModel.reqStartHarvest(this.landIdx, [ 2, 4, 10 ][this.selectIdx]);
h.PopUpMgr.removePopUp(this.node);
};
return n([ u ], e);
}(a.UIComponent));
o.GetIngredients = g;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/InnManageModel": void 0
} ],