ArenaCelebrateUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "63261fZF2BISIsLy0uUTeLh", "ArenaCelebrateUI");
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
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/utils/EvName"), h = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.aNodes = [];
e.endCounts = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = 1; e <= 5; e++) {
var o = this.getPathByNode("anim" + e);
this.aNodes.push(o);
var i = o.getComponent(sp.Skeleton);
i.setCompleteListener(this.genListener(i));
}
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(l.EvName.CLEAR_POPS, this.onForceClean, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(l.EvName.CLEAR_POPS, this.onForceClean, this);
};
e.prototype.start = function() {
for (var t = function(t) {
var o = e.aNodes[t];
e.scheduleOnce(function() {
var t = "baozha" + Math.floor(3 * Math.random() + 1);
o.getComponent(sp.Skeleton).setAnimation(0, t, !1);
}, .2 * t);
}, e = this, o = 0; o < this.aNodes.length; o++) t(o);
};
e.prototype.genListener = function(t) {
var e = 0, o = this;
return function() {
if (++e > 20) {
t.clearTracks();
t.node.active = !1;
o.endCounts++;
o.endCounts >= 5 && a.PopUpMgr.removePopUp(o.node);
} else o.scheduleOnce(function() {
var e = "baozha" + Math.floor(3 * Math.random() + 1);
t.setAnimation(0, e, !1);
}, 1);
};
};
e.prototype.onForceClean = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
p.default.wulinBundle.release("arenaMatchUI/ArenaCelebrateUI");
};
return n([ h ], e);
}(c.UIComponent);
o.default = u;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/utils/EvName": void 0
} ],