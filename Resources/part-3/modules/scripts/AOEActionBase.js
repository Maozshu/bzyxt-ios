AOEActionBase: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3e1e9+yKplK2ZM70BC+xJ3J", "AOEActionBase");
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
o.AOEActionBase = void 0;
var r = t("../../../utils/EvName"), a = function(t) {
n(e, t);
function e(e, o, i) {
var n = t.call(this, e, o, i) || this;
n.hitSegIndex = 0;
n.hasCaAtk = !1;
return n;
}
e.prototype.concreteAtk = function() {
for (var t = this, e = 0; e < this.targets.length; ++e) if (this.targets[e][3]) {
this.hasCaAtk = !0;
break;
}
var o = this;
if (this.targets.length > 0) {
var i = null, n = null;
this.performer.node.on(r.EvName.SK_ACTION_EVENT, function(e) {
var a;
if ("begin" === e.data) {
i = t.playAtkEffect();
null === (a = o.atkEffect) || void 0 === a || a.on(r.EvName.ATKEFF_EVT, function(t) {
var e = t.split("_");
if ("hit" == e[0] || "begin" == e[0]) {
var i = e.length > 1 ? parseInt(e[1]) : 1;
n = o.processHit(1 == i ? 0 : o.hitSegIndex++, i);
}
}, t);
}
}, this);
var a = null, s = this.targets[0];
s[1].length > 2 && (a = s[1][2]);
204002 != this.featID && (a = null);
var l = this.getTargetGrid();
if (1 == this.featData.MTargetType) {
var c = this.actorDic[s[0]];
15 == this.formation && (l = cc.v2(c.gridX, c.gridY));
}
var p = [ 20, 21, 22 ];
if (p.indexOf(Number(this.featData.MTargetType)) >= 0) {
c = this.actorDic[s[0]];
p.indexOf(Number(this.formation)) >= 0 && (l = cc.v2(c.gridX, c.gridY));
}
var h = null;
if (a && a.length > 0) {
var u = this.movePlayer2AtkPos(l).then(function() {
return o.playAtkAction();
}), f = [];
f.push(u);
for (var d = 0; d < a.length; d++) {
var g = a[d], m = this.actorDic[g];
f.push(this.moveTargetAtkPos(this.getTargetGrid(), m).then(function() {
return o.playTargetAtkAction(m);
}));
}
h = Promise.all(f).then(function() {
if (i) return i;
}).then(function() {
return n || o.processHit(0, 1);
}).then(function() {
for (var e = 0; e < a.length; e++) {
var o = a[e];
t.actorDic[o].reset();
}
});
} else h = this.movePlayer2AtkPos(l).then(function() {
return o.playAtkAction();
}).then(function() {
if (i) return i;
}).then(function() {
return n || o.processHit(0, 1);
});
this.hasCaAtk && (h = h.then(function() {
return o.performCA();
}));
return h;
}
return this.plainAtk();
};
e.prototype.performCA = function() {
for (var t = 0; t < this.targets.length; ++t) {
var e = this.targets[t];
if (e[3]) return this.counterAtk(e);
}
return Promise.resolve();
};
e.prototype.processHit = function(t, e) {
if (this.isProjectile()) {
for (var o = this, i = [], n = 0; n < this.targets.length; ++n) i.push(this.playProjectileEffect(this.targets[n][0], .25));
return Promise.all(i).then(function() {
return o.updateStatusAfterHit(0, 1);
});
}
return this.updateStatusAfterHit(t, e);
};
e.prototype.updateStatusAfterHit = function(t, e) {
for (var o = [], i = 0; i < this.targets.length; ++i) o.push(this.reaction4Target(this.targets[i], t, e));
return this.delay(.5);
};
e.prototype.getTargetGrid = function() {
if (4 == this.featData.Move) {
var t = this.targets[0];
return (e = this.actorDic[t[0]]).gridY < 5 ? cc.v2(3.5, 1.5) : cc.v2(1.5, e.gridY - .5);
}
if (2 == this.featData.Move) {
t = this.targets[0];
var e = this.actorDic[t[0]];
return 17 == this.formation || 18 == this.formation ? e.gridY < 5 ? cc.v2(e.gridX, e.gridY - .5) : cc.v2(1.5, e.gridY - .5) : e.gridY < 5 ? cc.v2(3.5, 1.5) : cc.v2(1.5, e.gridY - .5);
}
return null;
};
return e;
}(t("./AtkActionBase").AtkActionBase);
o.AOEActionBase = a;
cc._RF.pop();
}, {
"../../../utils/EvName": "EvName",
"./AtkActionBase": "AtkActionBase"
} ],