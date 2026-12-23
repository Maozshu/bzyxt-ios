SaleShopSelectedCell: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f1ac193EkJMyrOZMbP48h6c", "SaleShopSelectedCell");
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
o.SaleShopSelectedCell = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/PackageModel"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/utils/EvName"), p = cc._decorator, h = p.ccclass, d = p.property, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "";
e.nameLabel = null;
e.numLabel = null;
e.btnCancel = null;
e.data = {};
return e;
}
e.prototype.onLoad = function() {};
e.prototype.setData = function(t) {
this.data = t;
this.nameLabel.string = a.PackageModel.getEquipOrItemName(t);
this.nameLabel.node.color = cc.color(a.PackageModel.getItemLabelColor(t));
this.setCurrentItemNum(t.numbers);
};
e.prototype.start = function() {};
e.prototype.setCurrentItemNum = function(t) {
this.data.numbers = t;
this.numLabel.string = t.toString();
};
e.prototype.showBtnCancel = function(t) {
this.btnCancel.node.active = t;
};
e.prototype.clickBtnCancelCB = function() {
c.MessageCenter.dispatch(l.EvName.REMOVE_FROM_SELLLIST, this.data);
};
n([ d ], e.prototype, "prefabName", void 0);
n([ d(cc.Label) ], e.prototype, "nameLabel", void 0);
n([ d(cc.Label) ], e.prototype, "numLabel", void 0);
n([ d(cc.Button) ], e.prototype, "btnCancel", void 0);
return n([ h ], e);
}(r.UIComponent);
o.SaleShopSelectedCell = u;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/PackageModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],