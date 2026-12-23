BubblePanel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "72ab6sK3hdMAqhVF/QsmI7Y", "BubblePanel");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.BubblePanel = void 0;
var a = cc._decorator, s = a.ccclass, l = a.property, c = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bgs = [];
e.container = null;
e.shake = !1;
e.shakeTime = 0;
e.lastIndex = 0;
e.pt = cc.v3();
e.worldRect = cc.rect();
e.scale = 1;
return e;
}
e.prototype.onLoad = function() {
var t = cc.find("Canvas/Main Camera"), e = null == t ? void 0 : t.getComponent(cc.Camera), o = cc.view.getVisibleSize(), i = this.worldRect, n = e.getScreenToWorldPoint(cc.v2(0, 0));
i.x = n.x;
i.y = n.y;
n = e.getScreenToWorldPoint(cc.v2(o.width, o.height));
i.width = n.x;
i.height = n.y;
};
e.prototype.update = function(t) {
if (this.shake) {
this.shakeTime >= .5 && (this.shake = !1);
this.shakeTime += t;
var e = Math.floor(this.shakeTime / .05);
if (e != this.lastIndex) {
this.lastIndex = e;
var o = e % 2 > 0 ? 2 : -2;
this.container.getPosition(this.pt);
this.pt.x = this.pt.y = o;
this.container.setPosition(this.pt);
}
}
};
e.prototype.getProcessedTxt = function(t) {
t.length > 60 && (t = t.substring(0, 60));
for (var e = 0, o = 0; e < t.length; e++) if ((e + 1 - o) % 15 == 0 && e != t.length - 1) {
t = t.substring(0, e + 1) + "\n" + t.substring(e + 1);
e++;
o++;
}
return t;
};
e.prototype.setNodePos = function(t) {
var e = this.bgs[t], o = 0, i = 0;
e.getComponents(cc.Layout).forEach(function(t) {
t.type == cc.Layout.Type.HORIZONTAL ? o = 0 == t.enabled ? e.width : t.paddingLeft + e.getComponentInChildren(cc.Label).node.width + t.paddingRight : t.type == cc.Layout.Type.VERTICAL && (i = t.paddingTop + e.getComponentInChildren(cc.Label).node.height + t.paddingBottom);
});
var n = this.node.parent.convertToWorldSpaceAR(this.node.position), r = .5 * o, a = .5 * i;
n.x + r > this.worldRect.width ? n.x = this.worldRect.width - r : n.x - r < this.worldRect.x && (n.x = this.worldRect.x + r);
n.y + a > this.worldRect.height ? n.y = this.worldRect.height - a : n.y - a < this.worldRect.y && (n.y = this.worldRect.y + a);
var s = this.node.parent.convertToNodeSpaceAR(n);
this.node.setPosition(s);
};
e.prototype.playAction = function(t, e, o, i) {
var n = this;
void 0 === e && (e = .4);
void 0 === o && (o = 0);
void 0 === i && (i = !1);
this.shake = i;
this.shakeTime = 0;
this.lastIndex = 0;
e || (e = .4);
var r = this;
t = this.getProcessedTxt(t);
this.setString(o, t);
this.setBg(o, t);
this.setNodePos(o);
this.node.setScale(cc.v3(.5 * this.scale, .5 * this.scale));
cc.Tween.stopAllByTarget(this.node);
var a = cc.tween;
return new Promise(function(t) {
a(r.node).to(.1, {
scale: 1.2 * n.scale
}).to(.2, {
scale: 1 * n.scale
}).delay(e - .3).call(function() {
r.shake = !1;
r.container.getPosition(r.pt);
r.pt.x = 0;
r.pt.y = 0;
t();
}).start();
});
};
e.prototype.setBg = function(t, e) {
var o = this.bgs[t];
if (e.length < 4) {
var i = 0, n = 0;
o.getComponents(cc.Layout).forEach(function(t) {
if (t.type == cc.Layout.Type.HORIZONTAL) {
i = t.paddingLeft;
n = t.paddingRight;
t.enabled = !1;
}
});
o.width = i + 4 * o.getComponentInChildren(cc.Label).fontSize + n;
} else o.getComponents(cc.Layout).forEach(function(t) {
t.type == cc.Layout.Type.HORIZONTAL && (t.enabled = !0);
});
this.bgs.forEach(function(e, o) {
e.active = o == t;
});
};
e.prototype.setString = function(t, e) {
var o = this.bgs[t].getComponentInChildren(cc.Label);
o.string = e;
o._forceUpdateRenderData();
};
r([ l(cc.Node) ], e.prototype, "bgs", void 0);
r([ l(cc.Node) ], e.prototype, "container", void 0);
return r([ s ], e);
}(cc.Component);
o.BubblePanel = c;
cc._RF.pop();
}, {} ],