dartNode: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "da284CFKrZJ9IjT/xAqPr+d", "dartNode");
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
o.dartNode = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/utils/EvName"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = cc._decorator, p = l.ccclass, h = (l.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.playTime = 0;
e.degrees = 0;
e.over = !1;
return e;
}
e.prototype.onLoad = function() {
cc.assetManager.getBundle("active").get("meihuazhuang/mhzassets", cc.SpriteAtlas);
};
e.prototype.start = function() {
this.init();
};
e.prototype.onCollisionEnter = function(t) {
if (0 == t.tag) {
this.over = !0;
this.node.removeFromParent();
r.MessageCenter.dispatch(a.EvName.REMOVE_DART, {
dartIndex: this.data.id,
over: this.over,
loc: this.data.loc
});
}
if (10 == t.tag) {
this.over = !1;
this.node.removeFromParent();
r.MessageCenter.dispatch(a.EvName.REMOVE_DART, {
dartIndex: this.data.id,
over: this.over,
loc: this.data.loc
});
}
};
e.prototype.init = function() {
this.over = !1;
this.playTime = 0;
this.node.angle = 0;
this.degrees = 10;
switch (this.data.loc) {
case 1:
this.node.setPosition(-205, .4 * cc.winSize.height - 15);
break;

case 2:
this.node.setPosition(0, .4 * cc.winSize.height - 15);
break;

case 3:
this.node.setPosition(205, .4 * cc.winSize.height - 15);
break;

case 4:
this.node.setPosition(.45 * -cc.winSize.width, -190);
break;

default:
this.node.setPosition(.45 * cc.winSize.width, -190);
}
this.setSpriteFrameName(this.node, "meihuazhuang/mhzassets", "littledart", null, cc.assetManager.getBundle("active"));
};
e.prototype.updateTick = function(t) {
this.playTime += t;
if (this.playTime >= this.data.delay && 0 == this.over) {
this.node.angle += this.degrees;
4 == this.data.id ? this.node.x += this.data.speed * t : 5 == this.data.id ? this.node.x -= this.data.speed * t : this.node.y -= this.data.speed * t;
var e = cc.view.getVisibleSize();
(this.node.x < -e.width / 2 - 30 || this.node.y < -e.height / 2 - 30 || this.node.x > e.width / 2 + 30 || this.node.y > e.height / 2 + 30) && this.node.removeFromParent();
}
};
return n([ p ], e);
}(c.UIComponent));
o.dartNode = h;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/utils/EvName": void 0
} ],