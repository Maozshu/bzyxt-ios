WorldBossScene: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "096e44aeitDCay0ra2vviPA", "WorldBossScene");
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
o.WorldBossScene = void 0;
var a = t("../../core/events/MessageCenter"), s = t("../../models/WorldBossModel"), l = t("../../utils/EvName"), c = cc._decorator.ccclass, p = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.scene = null;
e.player = null;
e._grid = null;
return e;
}
e.prototype.onLoad = function() {
this.scene = this.getComponent("GSceneMap");
if (this.scene) {
this.player = this.scene.player;
this._grid = this.scene.grid;
}
this.addEventListeners();
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(l.EvName.WB_NEW_EVENT, this.onWBNewEvent, this);
a.MessageCenter.on(l.EvName.BOSS_CHANGE_POS, this.onBossChangePos, this);
a.MessageCenter.on(l.EvName.WB_EVENT_END, this.onWBeventEnd, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(l.EvName.WB_NEW_EVENT, this.onWBNewEvent, this);
a.MessageCenter.off(l.EvName.BOSS_CHANGE_POS, this.onBossChangePos, this);
a.MessageCenter.off(l.EvName.WB_EVENT_END, this.onWBeventEnd, this);
};
e.prototype.onWBNewEvent = function() {
s.WorldBossModel.genBossIfNeeded(this.scene);
};
e.prototype.onBossChangePos = function() {
s.WorldBossModel.mapID != this.scene.id && s.WorldBossModel.removeBoss(this.scene);
};
e.prototype.onWBeventEnd = function() {
s.WorldBossModel.removeBoss(this.scene);
};
e.prototype.onDestroy = function() {
this.removeEventListeners();
};
return r([ c ], e);
}(cc.Component);
o.WorldBossScene = p;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../models/WorldBossModel": "WorldBossModel",
"../../utils/EvName": "EvName"
} ],