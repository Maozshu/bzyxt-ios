SubmitUniqueItemCell: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "979e3Gpk+FFC7wMfwGQIyQA", "SubmitUniqueItemCell");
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
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/models/PackageModel"), c = cc._decorator.ccclass, p = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.toggle = null;
e.nameLabel = null;
e.selectMark = null;
e.index = -1;
e.eqInfo = null;
e.parent = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.toggle = this.getPathByNode("toggle").getComponent(cc.Toggle);
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.selectMark = this.getPathByNode("selected");
this.toggle.isChecked = !1;
var e = this.getPathByNode("btn");
this.addButtonListen(e, this, this.onClickBtn);
this.addButtonListen(this.node, this, this.onClicked);
};
e.prototype.setData = function(t, e, o) {
this.index = t;
this.nameLabel.string = a.PackageModel.getEquipOrItemName(e);
this.parent = o;
this.eqInfo = e;
};
e.prototype.onClickBtn = function() {
if (this.parent) {
var t = !this.toggle.isChecked;
this.parent.numChFunc(this.index, t ? 1 : -1) || (t = !t);
this.toggle.isChecked = t;
}
};
e.prototype.onClicked = function() {
this.parent && this.parent.selectFunc(this.index);
};
e.prototype.selectCtrl = function(t) {
this.selectMark.active = t;
};
e.prototype.getNum = function() {
return this.toggle.isChecked ? 1 : 0;
};
e.prototype.getId = function() {
return this.eqInfo.uID;
};
return n([ c ], e);
}(r.UIComponent);
o.default = p;
cc._RF.pop();
}, {
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/PackageModel": void 0
} ],