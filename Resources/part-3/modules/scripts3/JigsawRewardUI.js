JigsawRewardUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "93ee5wlguBDGZPJtyuPRKUM", "JigsawRewardUI");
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
o.JigsawRewardUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../model3/JigsawModel"), h = cc._decorator, u = h.ccclass, d = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/jigsaw/JigsawRewardUI";
e.title = null;
e.des = null;
e.btnGet = null;
e.content = null;
e.item = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.title = this.getPathByNode("bg/title").getComponent(cc.Label);
this.des = this.getPathByNode("bg/des").getComponent(cc.Label);
this.addButtonListen(this.btnGet, this, this.onClickGet);
var e = c.getItem(this.data[0], "anniversary_jigsaw_award");
this.title.string = p.getText(e.name);
this.des.string = p.getText(e.description);
this.refreshGet();
this.loadItems();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
e.prototype.loadItems = function() {
for (var t = c.getItem(this.data[0], "anniversary_jigsaw_award").award.split("|"), e = 0; e < t.length; e++) {
var o = t[e].split(","), i = o[0], s = c.getItem(i, "item");
if (s) {
var n = cc.instantiate(this.item);
this.setItemSprite(n.getChildByName("icon"), i);
n.getChildByName("name").getComponent(cc.Label).string = p.getText(s.Name) + "*" + o[1];
this.content.addChild(n);
}
}
};
e.prototype.refreshGet = function() {
this.btnGet.active = 1 == this.data[1];
};
e.prototype.onClickGet = function() {
l.JigsawModel.receiveAward(this.data[0]);
a.PopUpMgr.removePopUp(this.node);
};
n([ d(cc.Node) ], e.prototype, "btnGet", void 0);
n([ d(cc.Node) ], e.prototype, "content", void 0);
n([ d(cc.Node) ], e.prototype, "item", void 0);
return n([ u ], e);
}(r.UIComponent);
o.JigsawRewardUI = g;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../model3/JigsawModel": "JigsawModel"
} ],