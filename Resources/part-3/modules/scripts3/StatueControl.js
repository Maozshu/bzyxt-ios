StatueControl: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "add71VhDjlB8aKG7zpaf7g2", "StatueControl");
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
o.StatueControl = void 0;
var r = t("../../model3/StatueModel"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/utils/EvName"), p = t("../../../scripts/gamescenes/objects/NormalNpc"), l = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.addEventListeners1();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.removeEventListeners1();
};
e.prototype.addEventListeners1 = function() {
a.MessageCenter.on(c.EvName.COPY_KILL_MASTER, this.onKillMasterNpc, this);
};
e.prototype.removeEventListeners1 = function() {
a.MessageCenter.off(c.EvName.COPY_KILL_MASTER, this.onKillMasterNpc, this);
};
e.prototype.onKillMasterNpc = function() {
this.node.active = r.StatueModel.isShow();
};
return n([ l ], e);
}(p.NormalNpc);
o.StatueControl = h;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gamescenes/objects/NormalNpc": void 0,
"../../../scripts/utils/EvName": void 0,
"../../model3/StatueModel": "StatueModel"
} ],