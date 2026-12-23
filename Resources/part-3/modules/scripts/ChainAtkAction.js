ChainAtkAction: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "61af3FZOsNLXI6DYpOwio57", "ChainAtkAction");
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
}), r = this && this.__awaiter || function(t, e, o, i) {
return new (o || (o = Promise))(function(n, r) {
function a(t) {
try {
l(i.next(t));
} catch (t) {
r(t);
}
}
function s(t) {
try {
l(i.throw(t));
} catch (t) {
r(t);
}
}
function l(t) {
t.done ? n(t.value) : (e = t.value, e instanceof o ? e : new o(function(t) {
t(e);
})).then(a, s);
var e;
}
l((i = i.apply(t, e || [])).next());
});
}, a = this && this.__generator || function(t, e) {
var o, i, n, r, a = {
label: 0,
sent: function() {
if (1 & n[0]) throw n[1];
return n[1];
},
trys: [],
ops: []
};
return r = {
next: s(0),
throw: s(1),
return: s(2)
}, "function" == typeof Symbol && (r[Symbol.iterator] = function() {
return this;
}), r;
function s(t) {
return function(e) {
return l([ t, e ]);
};
}
function l(r) {
if (o) throw new TypeError("Generator is already executing.");
for (;a; ) try {
if (o = 1, i && (n = 2 & r[0] ? i.return : r[0] ? i.throw || ((n = i.return) && n.call(i), 
0) : i.next) && !(n = n.call(i, r[1])).done) return n;
(i = 0, n) && (r = [ 2 & r[0], n.value ]);
switch (r[0]) {
case 0:
case 1:
n = r;
break;

case 4:
a.label++;
return {
value: r[1],
done: !1
};

case 5:
a.label++;
i = r[1];
r = [ 0 ];
continue;

case 7:
r = a.ops.pop();
a.trys.pop();
continue;

default:
if (!(n = a.trys, n = n.length > 0 && n[n.length - 1]) && (6 === r[0] || 2 === r[0])) {
a = 0;
continue;
}
if (3 === r[0] && (!n || r[1] > n[0] && r[1] < n[3])) {
a.label = r[1];
break;
}
if (6 === r[0] && a.label < n[1]) {
a.label = n[1];
n = r;
break;
}
if (n && a.label < n[2]) {
a.label = n[2];
a.ops.push(r);
break;
}
n[2] && a.ops.pop();
a.trys.pop();
continue;
}
r = e.call(t, a);
} catch (t) {
r = [ 6, t ];
i = 0;
} finally {
o = n = 0;
}
if (5 & r[0]) throw r[1];
return {
value: r[0] ? r[1] : void 0,
done: !0
};
}
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ChainAtkAction = void 0;
var s = t("../../../gameconfigs/CFMgr"), l = t("../../../utils/EvName"), c = t("../MpBattleUtils"), p = t("./AtkActionBase"), h = t("./Projectile"), u = t("../../../utils/SFightUtils"), f = function(t) {
n(e, t);
function e(e, o, i) {
return t.call(this, e, o, i) || this;
}
e.prototype.concreteAtk = function() {
var t = this;
if (this.targets.length > 0) {
var e = this, o = null, i = null, n = null;
this.performer.node.on(l.EvName.SK_ACTION_EVENT, function(p) {
return r(t, void 0, void 0, function() {
var t, r = this;
return a(this, function() {
if ("begin" === p.data) {
o = e.playAtkEffect();
null === (t = e.atkEffect) || void 0 === t || t.on(l.EvName.ATKEFF_EVT, function(t) {
var o = t.split("_");
if ("hit" == o[0] || "begin" == o[0]) {
var a = e.atkEffect.getComponent(sp.Skeleton), l = cc.v3(0, 0, 0), p = e.atkEffect.convertToWorldSpaceAR(l), f = e.btPanel.effectLayer.convertToNodeSpaceAR(p), d = r.featData.EffectID;
if (r.performer.weapToSkinData) {
var g = s.getItem(r.performer.weapToSkinData[r.skillID], "skillskin");
if (g) for (var m = 0; m < g.oldact_multi.length; m++) if (g.oldact_multi[m] == r.featID && g.newact_multi.length > 0 && g.oldact_multi.length == g.newact_multi.length && g.newact_multi[m]) {
var y = s.getItem(g.newact_multi[m], "feat");
y && u.SFightUtils.hasEffect(y.EffectID + "/" + y.EffectID, "mpbattleres", sp.SkeletonData) && (d = y.EffectID);
break;
}
}
var v = c.MpBattleUtils.createEffect(d, r.performer.front, !1);
v.setPosition(f);
e.btPanel.effectLayer.addChild(v);
a = v.getComponent(sp.Skeleton);
var _ = c.MpBattleUtils.getEffAnimName(d, r.performer.front, a);
a.setAnimation(0, _, !0);
v.addComponent(h.Projectile).removeOnhit = !1;
for (var S, M = Promise.resolve(), I = function(t) {
S = r.targets[t];
var e = r.actorDic[S[0]].node.getPosition();
M = M.then(function() {
return r.cruiseTo(v, e).then(function() {
n = r.reaction4Target(r.targets[t]);
});
});
}, E = 0; E < r.targets.length; ++E) I(E);
i = M.then(function() {
v.removeFromParent(!0);
});
}
}, e);
}
return [ 2 ];
});
});
}, this);
return this.movePlayer2AtkPos(null).then(function() {
return e.playAtkAction();
}).then(function() {
return o;
}).then(function() {
return i;
}).then(function() {
return n;
});
}
return this.plainAtk();
};
e.prototype.cruiseTo = function(t, e) {
var o = t.getPosition(), i = e.y - o.y, n = e.x - o.x, r = Math.atan2(i, n) / Math.PI * 180;
t.angle = -r;
return t.getComponent(h.Projectile).fire(e, n / .25, i / .25);
};
return e;
}(p.AtkActionBase);
o.ChainAtkAction = f;
cc._RF.pop();
}, {
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../utils/EvName": "EvName",
"../../../utils/SFightUtils": "SFightUtils",
"../MpBattleUtils": "MpBattleUtils",
"./AtkActionBase": "AtkActionBase",
"./Projectile": "Projectile"
} ],