BMConsExchItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5e8b6/MISRB+Ie31BbJsNQZ", "BMConsExchItem");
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
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), p = cc._decorator.ccclass, l = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.icon = null;
e.costNum = null;
e.costIcon = null;
e.limitNum = null;
e.idx = 0;
e.parent = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.icon = this.getPathByNode("icon");
this.costNum = this.getPathByNode("costLay/label1").getComponent(cc.Label);
this.costIcon = this.getPathByNode("costLay/cIcon");
this.limitNum = this.getPathByNode("limit").getComponent(cc.Label);
};
e.prototype.setData = function() {
for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
this.idx = t[0];
this.parent = t[1];
var o = this.parent.getData(this.idx), i = a.getItem(o[1][0], "item");
this.nameLabel.string = r.getText(i.Name);
this.setItemSprite(this.icon, o[1][0]);
this.setItemSprite(this.costIcon, o[2][0]);
this.costNum.string = "" + o[2][1];
this.refresh();
};
e.prototype.refresh = function() {
var t = this.parent.getData(this.idx);
this.limitNum.string = r.getText(5074).replace(/\[1\]/g, t[3] - t[4]).replace(/\[2\]/g, t[3]);
};
return n([ p ], e);
}(c.UIComponent);
o.default = l;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0
} ],