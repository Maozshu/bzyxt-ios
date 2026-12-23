GoodEvilRecordUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4d5betKOUtCcoPCyIxp455s", "GoodEvilRecordUI");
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
o.GoodEvilRecordUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = cc._decorator, l = p.ccclass, h = p.property, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "goodEvil/goodEvilCareer/GoodEvilRecordUI";
e.bg = null;
e.title = null;
e.content = null;
e.item = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.title = this.getPathByNode("bg/title").getComponent(cc.Label);
var e = 9412 == this.data.itemId ? "jin" : "tang";
this.setSpriteFrame(this.bg, "ui/career/bg_" + e);
var o = c.getItem(this.data.itemId, "item");
this.title.string = a.getText(o.Name);
for (var i = this.data.list, s = 0; s < i.length; s++) {
var n = cc.instantiate(this.item);
n.getComponent("GoodEvilRecordItem").setMyData(s, i[s]);
this.content.addChild(n);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
n([ h(cc.Node) ], e.prototype, "bg", void 0);
n([ h(cc.Node) ], e.prototype, "content", void 0);
n([ h(cc.Node) ], e.prototype, "item", void 0);
return n([ l ], e);
}(r.UIComponent);
o.GoodEvilRecordUI = u;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0
} ],