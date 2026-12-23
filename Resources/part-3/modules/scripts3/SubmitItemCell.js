SubmitItemCell: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e6db9Yrl5FL4ZpohusYRgMF", "SubmitItemCell");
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
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), l = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.numLabel = null;
e.selectMark = null;
e.index = -1;
e.itemId = 0;
e.curNum = 0;
e.parent = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.numLabel = this.getPathByNode("num").getComponent(cc.Label);
this.selectMark = this.getPathByNode("selectedNode");
var e = this.getPathByNode("selectedNode/btnMinus1"), o = this.getPathByNode("selectedNode/btnPlus1"), i = this.getPathByNode("selectedNode/btnMax");
this.addButtonListen(e, this, this.onClickBtn, 0);
this.addButtonListen(o, this, this.onClickBtn, 1);
this.addButtonListen(i, this, this.onClickBtn, 2);
this.addButtonListen(this.node, this, this.onClicked);
};
e.prototype.setData = function(t, e, o) {
var i = a.getItem(e, "item");
this.nameLabel.string = c.getText(i.Name);
this.index = t;
this.itemId = e;
this.parent = o;
this.setNumLabel();
};
e.prototype.setNumLabel = function() {
this.numLabel.string = this.curNum + "/" + p.RoleBaseInfo.getItemNum(this.itemId);
};
e.prototype.onClickBtn = function(t) {
var e = t.node.tag1;
if (0 == e) this.curNum = Math.max(this.curNum - 1, 0); else {
var o = p.RoleBaseInfo.getItemNum(this.itemId), i = this.parent.howManyToMax(this.index);
i > o && (i = o);
this.curNum = 1 == e ? Math.min(this.curNum + 1, i) : i;
}
this.parent.numChFunc(this.index, this.curNum);
this.setNumLabel();
};
e.prototype.onClicked = function() {
this.parent && this.parent.selectFunc(this.index);
};
e.prototype.selectCtrl = function(t) {
this.selectMark.active = t;
};
e.prototype.getNum = function() {
return this.curNum;
};
e.prototype.getId = function() {
return this.itemId;
};
return n([ l ], e);
}(r.UIComponent);
o.default = h;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0
} ],