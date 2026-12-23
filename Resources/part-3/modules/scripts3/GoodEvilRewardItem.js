GoodEvilRewardItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c74faFO+XxJL76VzhpE0dpV", "GoodEvilRewardItem");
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
o.GoodEvilRewardItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../scripts/models/InventoryModel"), l = t("../../../../scripts/gui/uicomponents/Alert"), h = cc._decorator, u = h.ccclass, d = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.rank = null;
e.layout = null;
e.item = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.rank = this.getPathByNode("rank").getComponent(cc.Label);
if (1 == this.data.rank.length) this.rank.string = a.getText(6000867).replace(/\[1\]/g, this.data.rank[0].toString()); else if (this.data.rank.length >= 2) if (0 == this.data.rank[1]) this.rank.string = a.getText(6000637).replace(/\[1\]/g, this.data.rank[0].toString()); else {
var e = a.getText(6000636);
e = (e = e.replace(/\[1\]/g, this.data.rank[0].toString())).replace(/\[2\]/g, this.data.rank[1].toString());
this.rank.string = e;
}
this.loadItems();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
e.prototype.onClickItem = function(t) {
var e = t.node.tag1, o = c.getItem(e, "item"), i = a.getText(o.Description) + p.InventoryModel.getCycleNotRemainDes(o), s = a.getText(o.Name);
l.default.show(i, null, null, s);
};
e.prototype.loadItems = function() {
for (var t = 1; t <= 4; t++) {
var e = this.data["reward_" + t.toString()];
if (e.length >= 2) {
var o = cc.instantiate(this.item);
this.refreshItem(o, t);
this.addButtonListen(o.getChildByName("icon"), this, this.onClickItem, e[0]);
this.layout.addChild(o);
}
}
};
e.prototype.refreshItem = function(t, e) {
var o = t.getChildByName("icon"), i = t.getChildByName("score").getComponent(cc.Label);
this.setSpriteFrameName(o, "storeUI", this.data["icon_" + e.toString()], null, cc.assetManager.getBundle("store"));
var s = this.data["reward_" + e.toString()];
i.string = "X" + s[1].toString();
};
n([ d(cc.Node) ], e.prototype, "layout", void 0);
n([ d(cc.Node) ], e.prototype, "item", void 0);
return n([ u ], e);
}(r.UIComponent);
o.GoodEvilRewardItem = g;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/InventoryModel": void 0
} ],