newSingleBubble: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "883delBsYVL4pKOEG0XOWe+", "newSingleBubble");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = cc._decorator, c = a.ccclass, p = (a.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.container = null;
e.bgs = [];
e.shake = !1;
e.shakeTime = 0;
e.lastIndex = 0;
e.pt = cc.v3();
e.worldRect = cc.rect();
e.targetID = null;
e.turn = 0;
e.curBubbleIndex = null;
e.index = 0;
e.idArr = [];
e.txtArr = [];
e.resolve = null;
e.bubblePosX = null;
e.actionData = null;
e.isEndPause = !1;
e.atkType = 1;
e.aiContent = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = cc.find("Canvas/Main Camera"), o = null == e ? void 0 : e.getComponent(cc.Camera), i = cc.view.getVisibleSize(), s = this.worldRect, n = o.getScreenToWorldPoint(cc.v2(0, 0));
s.x = n.x;
s.y = n.y;
n = o.getScreenToWorldPoint(cc.v2(i.width, i.height));
s.width = n.x;
s.height = n.y;
this.container = this.getPathByNode("container");
for (var r = 0; r < 3; r++) {
var a = this.getPathByNode("container/bg" + (r + 1));
this.bgs.push(a);
}
};
e.prototype.setID = function(t) {
this.targetID = t;
};
e.prototype.bubbleUpLabel = function(t, e, o, i) {
void 0 === i && (i = 0);
this.node.x = i;
var s = this.getProcessedTxt(t);
this.setString(e, s);
this.setBg(e, s);
};
e.prototype.shakeBubble = function(t, e) {
t && cc.tween(this.node).to(.1, {
scale: 1.2
}).to(.2, {
scale: 1
}).delay(e - .3).call(function() {}).start();
};
e.prototype.cleanBubble = function() {
for (var t = 0; t < this.bgs.length; t++) this.bgs[t].active = !1;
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
for (var e = 0, o = 0; e < t.length; e++) if ((e + 1 - o) % 8 == 0 && e != t.length - 1) {
t = t.substring(0, e + 1) + "\n" + t.substring(e + 1);
e++;
o++;
}
return t;
};
e.prototype.setBg = function(t, e) {
var o = this.bgs[t];
if (e.length < 4) {
var i = 0, s = 0;
o.getComponents(cc.Layout).forEach(function(t) {
if (t.type == cc.Layout.Type.HORIZONTAL) {
i = t.paddingLeft;
s = t.paddingRight;
t.enabled = !1;
}
});
o.width = i + 4 * o.getComponentInChildren(cc.Label).fontSize + s;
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
return n([ c ], e);
}(r.UIComponent));
o.default = p;
cc._RF.pop();
}, {
"../../../scripts/gui/uicomponents/UIComponent": void 0
} ],