WarehouseBtn: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b3c6adWpnNGdo1bfE3z8Hkq", "WarehouseBtn");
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
o.WarehouseBtn = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/utils/EvName"), l = t("../../../scripts/gui/uicomponents/UIComponent"), p = cc._decorator, h = p.ccclass, d = p.property, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/ItemstabqiUI";
e.btns = [];
e.selectIndxe = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.selectIndxe = 0;
var e = this.getPathByNode("toggleContainer/medicine");
this.addButtonListen(e, this, this.onToggle, 0);
e.getChildByName("MLabel").getComponent(cc.Label).string = a.getText(51011);
this.btns.push(e);
var o = this.getPathByNode("toggleContainer/Event");
this.addButtonListen(o, this, this.onToggle, 1);
o.getChildByName("EvLabel").getComponent(cc.Label).string = a.getText(4877);
this.btns.push(o);
};
e.prototype.start = function() {
this.selectIndxe = 0;
this.btns[this.data.tag].getComponent(cc.Toggle).isChecked = !0;
};
e.prototype.onToggle = function(t) {
var e = t.node.tag1;
if (e != this.selectIndxe) {
this.selectIndxe = e;
this.changePageUI(e, this.data.tag1);
}
};
e.prototype.changePageUI = function(t, e) {
r.MessageCenter.dispatch(c.EvName.WARE_HOUSE_CHANGE_PAGE, {
tag: t,
tag1: e
});
};
n([ d ], e.prototype, "prefabName", void 0);
n([ d ], e.prototype, "btns", void 0);
return n([ h ], e);
}(l.UIComponent);
o.WarehouseBtn = u;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/utils/EvName": void 0
} ],