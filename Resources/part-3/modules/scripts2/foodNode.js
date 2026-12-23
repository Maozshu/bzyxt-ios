foodNode: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b702fL3nRhEu7ZMQBS1qgna", "foodNode");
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
o.foodNode = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/utils/EvName"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/mgrs/SoundMgr"), h = cc._decorator, d = h.ccclass, u = (h.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.lifetime = 0;
e.blink = !1;
e._time = 0;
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
this.blink = !1;
this.node.removeFromParent();
p.SoundMgr.playEffect("dodge_shoot", !1);
r.MessageCenter.dispatch(a.EvName.AWARD_FOOD_SCORE, {
id: this.data.id,
pos: this.node.getPosition(),
loc: this.data.loc
});
}
};
e.prototype.init = function() {
this.node.active = !0;
this.blink = !1;
switch (this.data.id) {
case 2:
var t = this.data.loc - 4;
this.node.setPosition(102.5 * t - 205, 0);
break;

case 3:
t = this.data.loc - 9;
this.node.setPosition(102.5 * t - 205, 190);
break;

default:
t = this.data.loc - 1;
this.node.setPosition(205 * t - 205, -190);
}
var e, o = l.getItem(this.data.id, "dodge_item");
this.lifetime = o.exit;
switch (o.type) {
case 2:
e = "candy";
break;

case 3:
e = "peach";
break;

default:
e = "chicken";
}
this.setSpriteFrameName(this.node, "meihuazhuang/mhzassets", e, null, cc.assetManager.getBundle("active"));
};
e.prototype.update = function(t) {
var e = this;
this._time += t;
if (0 == this.blink && this.lifetime - this._time <= 2) {
this.blink = !0;
cc.tween(this.node).blink(2, 4).call(function() {
e.blink = !1;
e.node.destroy();
r.MessageCenter.dispatch(a.EvName.REMOVE_FOOD, {
id: e.data.id,
loc: e.data.loc
});
}).start();
}
};
return n([ d ], e);
}(c.UIComponent));
o.foodNode = u;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/SoundMgr": void 0,
"../../../scripts/utils/EvName": void 0
} ],