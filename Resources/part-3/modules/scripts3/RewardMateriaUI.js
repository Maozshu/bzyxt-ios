RewardMateriaUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "94bc7U2IzpBNrZpY09BOFfA", "RewardMateriaUI");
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
var r = t("../../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../model3/DemonModel"), c = cc._decorator.ccclass, p = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.itemTemplate = null;
e.nameLabel = null;
e.desLabel = null;
e.prefabName = "shopUI/demon/RewardMateriaUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("layout/name").getComponent(cc.Label);
this.desLabel = this.getPathByNode("layout/des").getComponent(cc.RichText);
};
e.prototype.showMateria = function(t) {
a.DemonModel.setCrystalNameNode(this.nameLabel, t);
this.desLabel.string = a.DemonModel.getCrystalDes(t);
};
return n([ c ], e);
}(r.UIComponent);
o.default = p;
cc._RF.pop();
}, {
"../../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../model3/DemonModel": "DemonModel"
} ],