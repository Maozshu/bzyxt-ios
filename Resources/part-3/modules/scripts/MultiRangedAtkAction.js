MultiRangedAtkAction: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "cc088HNHPlOp4fMeEc8V4HZ", "MultiRangedAtkAction");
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
o.MultiRangedAtkAction = void 0;
var r = t("../../../gameconfigs/CFMgr"), a = t("../../../utils/EvName"), s = t("../../../utils/SFightUtils"), l = t("../MpBattleUtils"), c = t("./AtkActionBase"), p = t("./BezierCurve"), h = function(t) {
n(e, t);
function e(e, o, i) {
var n = t.call(this, e, o, i) || this;
n.curIndex = 0;
n.speed = 1e3;
return n;
}
e.prototype.concreteAtk = function() {
if (this.targets.length > 0) {
var t = this, e = null, o = null;
this.performer.node.on(a.EvName.SK_ACTION_EVENT, function(i) {
var n;
if ("begin" === i.data) {
e = t.playAtkEffect();
null === (n = t.atkEffect) || void 0 === n || n.on(a.EvName.ATKEFF_EVT, function(e) {
var i = e.split("_");
if ("hit" == i[0] || "begin" == i[0]) {
var n = i[1], r = t.atkEffect.getComponent(sp.Skeleton).findBone(n), a = cc.v3(r.x, r.y, 0), s = t.atkEffect.convertToWorldSpaceAR(a), l = t.btPanel.effectLayer.convertToNodeSpaceAR(s);
if (t.curIndex >= t.targets.length) return;
o = t.playProjectileEffect2(l, t.curIndex++, a.x < 0);
}
}, t);
}
}, this);
return this.movePlayer2AtkPos(null).then(function() {
return t.playAtkAction();
}).then(function() {
return e;
}).then(function() {
return o;
});
}
return this.plainAtk();
};
e.prototype.playProjectileEffect2 = function(t, e, o) {
var i = this.targets[e], n = this.actorDic[i[0]].node.getPosition(), a = n.y - t.y, c = n.x - t.x, h = Math.atan2(a, c) / Math.PI * 180, u = this.featData.EffectID;
if (this.performer.weapToSkinData) {
var f = r.getItem(this.performer.weapToSkinData[this.skillID], "skillskin");
if (f) for (var d = 0; d < f.oldact_multi.length; d++) if (f.oldact_multi[d] == this.featID && f.newact_multi.length > 0 && f.oldact_multi.length == f.newact_multi.length && f.newact_multi[d]) {
var g = r.getItem(f.newact_multi[d], "feat");
u = g.EffectID;
g && s.SFightUtils.hasEffect(g.EffectID + "/" + g.EffectID, "mpbattleres", sp.SkeletonData) && (u = g.EffectID);
break;
}
}
if (!u) return this.reaction4Target(i);
var m = l.MpBattleUtils.createEffect(u, this.performer.front, !1), y = Math.sqrt(a * a + c * c), v = y / this.speed, _ = m.addComponent(p.BezierCurve), S = new cc.Node();
S.setPosition(t);
S.addChild(m);
S.angle = h;
this.btPanel.effectLayer.addChild(S);
var M = m.getComponent(sp.Skeleton), I = l.MpBattleUtils.getEffAnimName(u, this.performer.front, M);
M.setAnimation(0, I, !0);
var E = this;
return _.quickSetCtrls(y, o, v).then(function() {
S.destroy();
return E.reaction4Target(i);
});
};
return e;
}(c.AtkActionBase);
o.MultiRangedAtkAction = h;
cc._RF.pop();
}, {
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../utils/EvName": "EvName",
"../../../utils/SFightUtils": "SFightUtils",
"../MpBattleUtils": "MpBattleUtils",
"./AtkActionBase": "AtkActionBase",
"./BezierCurve": "BezierCurve"
} ],