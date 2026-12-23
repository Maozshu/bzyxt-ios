BMConsExchLine: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b53d0Lk+PdN84TAoZOl8TKY", "BMConsExchLine");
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
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gui/uicomponents/Alert"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../scripts/mgrs/StoryDialogMgr"), l = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.mask = null;
e.ps = [];
e.items = [];
e.level = 0;
e.parent = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.mask = this.getPathByNode("lockCover");
for (var e = 0; e < 3; e++) this.ps.push(this.getPathByNode("p_" + e));
this.addButtonListen(this.mask, this, this.onClickMask);
};
e.prototype.setData = function(t, e, o) {
this.level = t;
this.parent = o;
for (var i = 0; i < e && !(i >= this.ps.length); i++) {
var s = this.parent.getItemNode(), n = s.addComponent("BMConsExchItem");
this.items.push(n);
this.ps[i].addChild(s);
n.setData(i, this);
this.addButtonListen(s, this, this.onClickItem, i);
}
this.refresh();
};
e.prototype.refresh = function() {
this.mask.active = this.parent.checkLvLock(this.level);
this.items.forEach(function(t) {
t.refresh();
});
};
e.prototype.getData = function(t) {
return this.parent.getData(this.level, t);
};
e.prototype.onClickMask = function() {
a.default.show(r.getText(6000514));
};
e.prototype.onClickItem = function(t) {
var e = t.node.tag1, o = this.getData(e);
o[3] - o[4] > 0 ? p.default.addBuyItemUI(this.getData(e), 31) : a.default.show(r.getText(7899));
};
return n([ l ], e);
}(c.UIComponent);
o.default = h;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/StoryDialogMgr": void 0
} ],