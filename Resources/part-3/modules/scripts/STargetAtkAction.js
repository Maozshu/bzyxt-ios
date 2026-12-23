STargetAtkAction: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6ab25TUf1pNuq9QTgVPptuT", "STargetAtkAction");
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
});
Object.defineProperty(o, "__esModule", {
value: !0
});
o.STargetAtkAction = void 0;
var r = t("../../../mgrs/BattlePlayMgr"), a = t("../../../utils/EvName"), s = function(t) {
n(e, t);
function e(e, o, i) {
var n = t.call(this, e, o, i) || this;
n.hitSegIndex = 0;
r.BattlePlayMgr.juggler.speed = 2;
return n;
}
e.prototype.concreteAtk = function() {
var t = this;
if (this.targets.length > 0) {
for (var e = Promise.resolve(), o = 0, i = this, n = function(n) {
var a = r.targets[n];
if (o != a[0]) {
o = a[0];
var s = r.actorDic[o];
s && (e = e.then(function() {
return i.movePlayer2AtkPos(cc.v2(s.gridX, s.gridY));
}));
}
e = e.then(function() {
return t.tackleHit(a);
});
a[3] && (e = e.then(function() {
return i.counterAtk(a);
}));
}, r = this, a = 0; a < this.targets.length; ++a) n(a);
return e;
}
return this.plainAtk();
};
e.prototype.tackleHit = function(t) {
var e = this, o = null, i = null, n = this;
this.performer.node.on(a.EvName.SK_ACTION_EVENT, function(r) {
var s;
if ("begin" === r.data) {
o = n.playAtkEffect();
null === (s = n.atkEffect) || void 0 === s || s.on(a.EvName.ATKEFF_EVT, function(o) {
var r = o.split("_");
if ("hit" == r[0] || "begin" == r[0]) {
var a = r.length > 1 ? parseInt(r[1]) : 1;
n.hitSegIndex < a ? i = n.processHit(1 == a ? 0 : n.hitSegIndex++, a, t) : cc.log(e.featID + ">>>>>>>>>>excessive hit");
}
}, e);
}
}, this);
return this.playAtkAction().then(function() {
if (o) return o;
}).then(function() {
return i || n.processHit(0, 1, t);
});
};
e.prototype.processHit = function(t, e, o) {
if (this.isProjectile()) {
var i = this;
return this.playProjectileEffect(o[0], .25).then(function() {
i.reaction4Target(o);
}).then(function() {
return i.delay(1);
});
}
if (o) return this.reaction4Target(o, t, e);
cc.log(this.featID + ">>>>>>>>>>excessive hit");
return Promise.resolve();
};
e.prototype.dispose = function() {
r.BattlePlayMgr.juggler.speed = 1;
};
return e;
}(t("./AtkActionBase").AtkActionBase);
o.STargetAtkAction = s;
cc._RF.pop();
}, {
"../../../mgrs/BattlePlayMgr": "BattlePlayMgr",
"../../../utils/EvName": "EvName",
"./AtkActionBase": "AtkActionBase"
} ],