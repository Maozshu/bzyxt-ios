HuntTreasureScene: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "55b87Ty+dRLiK4QTA1sgzbW", "HuntTreasureScene");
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
o.HuntTreasureScene = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/models/HalloweenModel"), c = t("../../../scripts/utils/EvName"), p = cc._decorator.ccclass, l = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.treasureBox = null;
e.scene = null;
return e;
}
e.prototype.onLoad = function() {
this.scene = this.getComponent("GSceneMap");
this.scene && (this.treasureBox = this.scene.treasureBox);
this.addEventListeners();
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(c.EvName.OPEN_TREASURE_EVENT, this.onOpenBoxTreasureEvent, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(c.EvName.OPEN_TREASURE_EVENT, this.onOpenBoxTreasureEvent, this);
};
e.prototype.onOpenBoxTreasureEvent = function(t, e) {
var o = e, i = a.HalloweenModel.getBoxIndex(o);
if (this.treasureBox.hasOwnProperty(i)) {
this.scene.removeFromScene(this.treasureBox[i]);
delete this.treasureBox[i];
}
};
e.prototype.onDestroy = function() {
this.removeEventListeners();
};
return n([ p ], e);
}(cc.Component);
o.HuntTreasureScene = l;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/models/HalloweenModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],