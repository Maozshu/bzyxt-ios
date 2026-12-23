ShopCellRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9c0c3XOasVN54nsVMLTjuCR", "ShopCellRender");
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
o.ShopCellRender = void 0;
var r = t("../../../scripts/models/PackageModel"), a = cc._decorator, c = a.ccclass, l = a.property, p = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.priceLabel = null;
e.numLabel = null;
e.goldNode = null;
e.silverNode = null;
e.itemInfo = {};
return e;
}
e.prototype.onLoad = function() {};
e.prototype.setData = function(t, e) {
if (t) {
if (e) {
this.goldNode.active = 1 == e;
this.silverNode.active = 0 == e;
} else this.goldNode && (this.goldNode.active = !1);
this.itemInfo = t;
if (this.itemInfo) {
this.nameLabel.string = r.PackageModel.getEquipOrItemName(this.itemInfo);
this.nameLabel.node.color = cc.color(r.PackageModel.getItemLabelColor(this.itemInfo));
this.priceLabel.string = this.itemInfo.price;
this.numLabel.string = this.itemInfo.numbers;
}
}
};
e.prototype.setCurrentItemNum = function(t) {
this.numLabel.string = t.toString();
this.node.active = !(t <= 0);
};
n([ l(cc.Label) ], e.prototype, "nameLabel", void 0);
n([ l(cc.Label) ], e.prototype, "priceLabel", void 0);
n([ l(cc.Label) ], e.prototype, "numLabel", void 0);
n([ l(cc.Node) ], e.prototype, "goldNode", void 0);
n([ l(cc.Node) ], e.prototype, "silverNode", void 0);
return n([ c ], e);
}(cc.Component);
o.ShopCellRender = p;
cc._RF.pop();
}, {
"../../../scripts/models/PackageModel": void 0
} ],