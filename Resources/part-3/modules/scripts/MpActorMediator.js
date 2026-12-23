MpActorMediator: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "fe3b60JulRBbYVuS2QOGaiD", "MpActorMediator");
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
o.MpActorMediator = void 0;
var a = t("./MPProgressBar"), s = t("./plots/BubblePanel"), l = cc._decorator, c = l.ccclass, p = l.property, h = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.hpLmtBar = null;
e.hpBar = null;
e.sdBar = null;
e.mpBar = null;
e.statusContainer = null;
e.bottomLayer = null;
e.topLayer = null;
e.floatLayer = null;
e.skeleton = null;
e.nameLabel = null;
e.signLabel = null;
e.readyLabel = null;
e.effIconContainer = null;
e.bubblePanel = null;
e.deadSprite = null;
e.fashion = null;
e.fashionB = null;
e.skeletonB = null;
return e;
}
r([ p(a.MPProgressBar) ], e.prototype, "hpLmtBar", void 0);
r([ p(a.MPProgressBar) ], e.prototype, "hpBar", void 0);
r([ p(a.MPProgressBar) ], e.prototype, "sdBar", void 0);
r([ p(a.MPProgressBar) ], e.prototype, "mpBar", void 0);
r([ p(cc.Node) ], e.prototype, "statusContainer", void 0);
r([ p(cc.Node) ], e.prototype, "bottomLayer", void 0);
r([ p(cc.Node) ], e.prototype, "topLayer", void 0);
r([ p(cc.Node) ], e.prototype, "floatLayer", void 0);
r([ p(sp.Skeleton) ], e.prototype, "skeleton", void 0);
r([ p(cc.Label) ], e.prototype, "nameLabel", void 0);
r([ p(cc.Label) ], e.prototype, "signLabel", void 0);
r([ p(cc.Label) ], e.prototype, "readyLabel", void 0);
r([ p(cc.Node) ], e.prototype, "effIconContainer", void 0);
r([ p(s.BubblePanel) ], e.prototype, "bubblePanel", void 0);
r([ p(cc.Sprite) ], e.prototype, "deadSprite", void 0);
r([ p(cc.Node) ], e.prototype, "fashion", void 0);
r([ p(cc.Node) ], e.prototype, "fashionB", void 0);
r([ p(sp.Skeleton) ], e.prototype, "skeletonB", void 0);
return r([ c ], e);
}(cc.Component);
o.MpActorMediator = h;
cc._RF.pop();
}, {
"./MPProgressBar": "MPProgressBar",
"./plots/BubblePanel": "BubblePanel"
} ],