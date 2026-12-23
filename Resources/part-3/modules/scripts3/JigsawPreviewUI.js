JigsawPreviewUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d131fba4uhDkaIWy+aYTIJM", "JigsawPreviewUI");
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
o.JigsawPreviewUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = cc._decorator, l = p.ccclass, h = p.property, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/jigsaw/JigsawPreviewUI";
e.content = null;
e.item = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.loadItems();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
e.prototype.loadItems = function() {
for (var t = a.getItem(this.data[0], "anniversary_jigsaw_award").award.split("|"), e = 0; e < t.length; e++) {
var o = t[e].split(","), i = o[0], s = a.getItem(i, "item");
if (s) {
var n = cc.instantiate(this.item);
this.setItemSprite(n.getChildByName("icon"), i);
n.getChildByName("name").getComponent(cc.Label).string = c.getText(s.Name) + "*" + o[1];
this.content.addChild(n);
}
}
};
n([ h(cc.Node) ], e.prototype, "content", void 0);
n([ h(cc.Node) ], e.prototype, "item", void 0);
return n([ l ], e);
}(r.UIComponent);
o.JigsawPreviewUI = u;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0
} ],