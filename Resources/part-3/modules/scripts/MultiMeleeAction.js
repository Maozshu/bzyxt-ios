MultiMeleeAction: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e18a0IOJ21NKLue4Q8Pc6lO", "MultiMeleeAction");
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
o.MultiMeleeAction = void 0;
var r = t("../../../utils/EvName"), a = t("./AtkActionBase"), s = t("../../../gameconfigs/LangMgr"), l = function(t) {
n(e, t);
function e(e, o, i) {
var n = t.call(this, e, o, i) || this;
n.index = 0;
return n;
}
e.prototype.concreteAtk = function() {
var t = this;
if (this.targets.length > 0) {
var e = this, o = null, i = null;
this.performer.node.on(r.EvName.SK_ACTION_EVENT, function(n) {
var a;
if ("begin" === n.data) {
o = e.playAtkEffect();
null === (a = e.atkEffect) || void 0 === a || a.on(r.EvName.ATKEFF_EVT, function(t) {
var o = t.split("_");
if (("hit" == o[0] || "begin" == o[0]) && !e.isProjectile() && e.index < e.targets.length) {
var n = e.targets[e.index++];
i = e.processHit(n);
}
}, t);
}
}, this);
var n = this.targets[0], a = this.actorDic[n[0]];
return this.movePlayer2AtkPos(cc.v2(a.gridX, a.gridY), !1).then(function() {
return e.playAtkAction();
}).then(function() {
return o;
}).then(function() {
return i;
});
}
return this.plainAtk();
};
e.prototype.processHit = function(t) {
var e = t[3], o = this.actorDic[t[0]], i = null;
if (t.length > 4 && t[4]) {
t[4].length > 4 && t[0] != t[4][4] && (i = this.actorDic[t[4][4]]);
if (i) {
i.updateStatus(t[4][0], t[4][1], t[4][2], t[4][3]);
if (t[6]) {
i.hp -= t[6];
var n = t[6];
i.floatLabel((-n < 0 ? "-" : "+") + n, -n < 0 ? new cc.Color(255, 0, 0, 255) : new cc.Color(0, 255, 0, 255));
}
} else if (!e) {
o.updateStatus(t[4][0], t[4][1], t[4][2], t[4][3]);
if (t[6]) {
o.hp -= t[6];
n = t[6];
o.floatLabel((-n < 0 ? "-" : "+") + n, -n < 0 ? new cc.Color(255, 0, 0, 255) : new cc.Color(0, 255, 0, 255));
}
}
}
t.length > 5 && t[5] && (e || this.performer.updateStatus(t[5][0], t[5][1], t[5][2], t[5][3]));
t[2] && o.bubbleUpLabel(s.getText(7776017));
if (e) return this.counterAtk(t);
switch (t[1][0]) {
case 1:
return o.parry();

case 2:
return o.hit(this.skillID, this.featID, t[1][1]);

case 4:
return o.resolveAction();

case 5:
return o.transferAction();

default:
return o.dodge(t[1][2], t[1][1]);
}
};
return e;
}(a.AtkActionBase);
o.MultiMeleeAction = l;
cc._RF.pop();
}, {
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../utils/EvName": "EvName",
"./AtkActionBase": "AtkActionBase"
} ],