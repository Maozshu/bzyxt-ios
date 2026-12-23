SignItemRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d0323mIZi1NnZy/LuSdsOPy", "SignItemRender");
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
o.SignItemRender = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/gui/uicomponents/Alert"), p = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.iconSpr = null;
e.dayLabel = null;
e.numLabel = null;
e.itemD = {};
e.cover = null;
e.received = !1;
return e;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
this.cover = this.getPathByNode("cover");
this.iconSpr = this.getPathByNode("icon");
this.dayLabel = this.getPathByNode("dayLabel").getComponent(cc.Label);
this.numLabel = this.getPathByNode("numLabel").getComponent(cc.Label);
this.addButtonListen(this.node, this, this.onClickaward);
this.cover.active = !1;
var o = cc.assetManager.getBundle("sevendaySign");
this.setSpriteFrame(this.cover, "signingBgget", !1, function() {
e.cover.active = e.received;
}, o);
};
e.prototype.start = function() {
cc.log("start signItemrender");
this.setItemSpriteIcon(this.iconSpr, this.itemD.icon);
this.dayLabel.string = a.getText(4496).replace(/\[1\]/, this.itemD.id.toString());
this.numLabel.string = "X" + this.itemD.main.toString();
this.itemD.id % 2 == 1 ? cc.tween(this.node).then(cc.tween().by(3, {
position: cc.v3(0, 10, 0)
}).by(3, {
position: cc.v3(0, -10, 0)
})).repeatForever().start() : cc.tween(this.node).then(cc.tween().by(4, {
position: cc.v3(0, 10, 0)
}).by(4, {
position: cc.v3(0, -10, 0)
})).repeatForever().start();
};
e.prototype.setItemData = function(t) {
this.itemD = t;
};
e.prototype.onClickaward = function() {
var t = c.getItem(this.itemD.id, "SignIn");
l.default.show(a.getText(t.describe));
};
e.prototype.setItemSpriteIcon = function(t, e) {
var o = this, i = cc.assetManager.getBundle("item"), s = c.getItem(e, "item");
i.load("icon_item", cc.SpriteAtlas, function(e, i) {
if (e) cc.log(e); else {
i.addRef();
if (cc.isValid(t, !0)) {
var n = t.getComponent(cc.Sprite);
if (n) {
o.paths[t.uuid] && o.paths[t.uuid].decRef();
o.paths[t.uuid] = i;
var r = i.getSpriteFrame(s.icon_item);
n.spriteFrame = r;
}
} else i.decRef();
}
});
};
e.prototype.setReceived = function() {
this.received = !0;
this.cover.active = !0;
};
return n([ p ], e);
}(r.UIComponent);
o.SignItemRender = h;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0
} ],