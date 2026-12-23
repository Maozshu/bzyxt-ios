SaleShopQiBtnList: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "cbbc1RQbIBL0qpqTmF0UBD1", "SaleShopQiBtnList");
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
o.SaleShopQiBtnList = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/utils/EvName"), l = cc._decorator, p = l.ccclass, h = (l.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/ItemstabqiUI";
e.toggleContainer_medicine = null;
e.toggleContainer_Event = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.toggleContainer_medicine = this.getPathByNode("toggleContainer/medicine");
this.toggleContainer_Event = this.getPathByNode("toggleContainer/Event");
this.addButtonListen(this.toggleContainer_medicine, this, this.onClickMedlic);
this.addButtonListen(this.toggleContainer_Event, this, this.onClickEvent);
};
e.prototype.onClickMedlic = function() {
a.MessageCenter.dispatch(c.EvName.SALE_QI_EVENT, 6);
};
e.prototype.onClickEvent = function() {
a.MessageCenter.dispatch(c.EvName.SALE_QI_EVENT, 7);
};
return n([ p ], e);
}(r.UIComponent));
o.SaleShopQiBtnList = h;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/utils/EvName": void 0
} ],