DecomposeRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "35ea87dwGtDvKtj6T7t4BLO", "DecomposeRender");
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
o.DecomposeRender = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/mgrs/LogOutMgr"), c = t("../../../scripts/utils/EvName"), l = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/models/PackageModel"), h = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.itemInfo = {};
e.curIndex = 0;
e.Name = null;
e.Price = null;
e.Num = null;
e.bg = null;
e.checkIcon = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.Name = this.getPathByNode("Name");
this.Price = this.getPathByNode("Price");
this.Num = this.getPathByNode("Num");
this.bg = this.getPathByNode("Checkmark");
this.bg.active = !1;
this.checkIcon = this.getPathByNode("checkIcon");
};
e.prototype.setData = function(t, e) {
this.itemInfo = e;
this.curIndex = t;
this.Name.getComponent(cc.Label).string = p.PackageModel.getEquipOrItemName(this.itemInfo);
this.Name.color = cc.color(p.PackageModel.getItemLabelColor(this.itemInfo));
this.Price.getComponent(cc.Label).string = this.itemInfo.price;
this.Num.getComponent(cc.Label).string = this.itemInfo.numbers;
};
e.prototype.onSelectCallEvent = function() {
a.default.log("----curindex ----" + this.curIndex);
r.MessageCenter.dispatch(c.EvName.DECOMPOSE_EQUIP_EVENT, {
index: this.curIndex,
node: this
});
};
e.prototype.updateNum = function(t) {
this.Num.getComponent(cc.Label).string = t.toString();
};
e.prototype.updateCheckIcon = function(t) {
this.checkIcon.active = t;
this.bg.active = this.checkIcon.active;
};
return n([ h ], e);
}(l.UIComponent);
o.DecomposeRender = d;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/LogOutMgr": void 0,
"../../../scripts/models/PackageModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],