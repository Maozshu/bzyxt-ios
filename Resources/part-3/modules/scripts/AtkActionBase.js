AtkActionBase: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3b4bfFUKm1Kgq1XZnkqAlqK", "AtkActionBase");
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
o.AtkActionBase = void 0;
var r = t("../../../gameconfigs/CFMgr"), a = t("../../../gameconfigs/LangMgr"), s = t("../../../utils/EvName"), l = t("./ActionBase"), c = t("../MpBattleUtils"), p = t("../../../mgrs/SoundMgr"), h = t("./Projectile"), u = t("../../../mgrs/BattlePlayMgr"), f = t("../../../utils/SFightUtils"), d = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.offsetY = 50;
e.itemID = 0;
e.skillID = 0;
e.featID = 0;
e.featSn = 0;
e.atkEffect = null;
e.formation = 0;
e.Move = 0;
e.MEffectLv = 0;
return e;
}
e.prototype.takeActions = function() {
var t = this;
this.offsetY = 50;
var e = this.item;
this.itemID = e[5];
var o = e[4];
this.skillID = o[0];
this.featID = o[1];
this.featSn = o[2].sn;
this.formation = o[2].formation;
this.itemID && this.btPanel.processUsedItem(this.itemID, this.performer.id);
this.featData = r.getItem(this.featID, "feat");
this.Move = this.featData.Move;
this.MEffectLv = this.featData.MEffectLv;
if (this.performer.weapToSkinData) {
var i = r.getItem(this.performer.weapToSkinData[this.skillID], "skillskin");
if (i) for (var n = 0; n < i.oldact_multi.length; n++) if (i.oldact_multi[n] == this.featID && i.newact_multi.length > 0 && i.oldact_multi.length == i.newact_multi.length && i.newact_multi[n]) {
var s = r.getItem(i.newact_multi[n], "feat");
s && s.Move && (this.Move = s.Move);
s && s.MEffectLv && (this.MEffectLv = s.MEffectLv);
break;
}
}
var l = o[3];
l && this.performer.updateStatus(l[0], l[1], l[2], l[3]);
this.targets = o[4];
var c = this, p = Promise.resolve();
if (e[1].eventInfos) for (var h = e[1].eventInfos, u = function(e) {
p = p.then(function() {
var o = h[e];
if ("FriendAI" == o.eventName) return t.actorDic[o.battleID].bubbleUpLabel(a.getText(o.eventData.text), .6, o.eventData.bubble, o.eventData.shake);
});
}, f = 0; f < h.length; f++) u(f);
var d = e[1].dotInfos;
if (d) for (f = 0; f < d.length; f++) {
var g = d[f], m = c.actorDic[g.bID];
g.isHp ? m.hp += g.dmg : m.sd += g.dmg;
var y = g.dmg;
m.floatLabel((y < 0 ? "-" : "+") + y, y < 0 ? new cc.Color(255, 0, 0, 255) : new cc.Color(0, 255, 0, 255));
}
return p.then(function() {
t.performer.partnerSkillId != t.skillID && t.performer.warCry(t.skillID, t.featID, t.featSn, t.itemID);
return c.concreteAtk().then(function() {
var e = o[5];
if (e) for (var i = 0; i < e.length; i++) {
var n = e[i];
for (var r in n) {
var a = n[r][0];
1 == n[r][1] && c.actorDic[r].hit(t.skillID, c.featID);
c.actorDic[r].updateStatus(a[0], a[1], a[2], a[3]);
}
}
c.performer.reset();
});
});
};
e.prototype.concreteAtk = function() {
return Promise.resolve();
};
e.prototype.plainAtk = function() {
var t = null, e = this;
this.performer.node.on(s.EvName.SK_ACTION_EVENT, function(o) {
"begin" === o.data && (t = e.playAtkEffect());
}, this);
return this.playAtkAction().then(function() {
if (t) return t;
});
};
e.prototype.playAtkAction = function() {
var t = this, e = null;
if (this.targets.length > 0) {
var o = this.targets[0], i = this.actorDic[o[0]], n = this.performer.node.getPosition(), a = i.node.getPosition();
this.performer.setFront(n.y >= a.y);
o[1].length > 2 && (e = o[1][2]);
}
var s = this, l = this.featID;
if (this.performer.weapToSkinData) {
var c = r.getItem(this.performer.weapToSkinData[this.skillID], "skillskin");
if (c) for (var p = 0; p < c.oldact_multi.length; p++) if (c.oldact_multi[p] == this.featID && c.newact_multi.length > 0 && c.oldact_multi.length == c.newact_multi.length && c.newact_multi[p]) {
r.getItem(c.newact_multi[p], "feat") && (l = c.newact_multi[p]);
break;
}
}
if (this.performer.partnerSkillId == this.skillID) {
this.performer.entityPartner.hideBubble();
var h = this.performer.entityPartner.node.parent, u = this.performer.entityPartner.node.position, f = this.performer.node.position, d = this.performer.entityPartner.node.getSiblingIndex(), g = cc.find("Canvas/Main Camera"), m = null == g ? void 0 : g.getComponent(cc.Camera), y = null == m ? void 0 : m.getScreenToWorldPoint(cc.v3(f.x, f.y, 0)), v = h.convertToNodeSpaceAR(y), _ = 100;
v.x <= -128 && (_ = 100);
this.performer.entityPartner.node.position = cc.v3(v.x - _, v.y + 200, 0);
this.performer.entityPartner.node.setSiblingIndex(100);
r.getItem(this.performer.partnerId, "Friend");
return this.performer.entityPartner.atk("attack").then(function() {
t.performer.entityPartner.node.position = u;
t.performer.entityPartner.node.setSiblingIndex(d);
t.performer.entityPartner.resetScale();
t.performer.entityPartner.idle();
return t.performer.atk(t.skillID, l, e).then(function() {
t.performer.statusContainer.active = !0;
s.performer.node.targetOff(s);
});
});
}
return this.performer.atk(this.skillID, l, e).then(function() {
s.performer.node.targetOff(s);
});
};
e.prototype.playTargetAtkAction = function(t) {
if (this.targets.length > 0) {
var e = this.targets[0], o = this.actorDic[e[0]], i = t.node.getPosition(), n = o.node.getPosition();
t.setFront(i.y >= n.y);
}
var a = this, s = this.featID;
if (this.performer.weapToSkinData) {
var l = r.getItem(this.performer.weapToSkinData[this.skillID], "skillskin");
if (l) for (var c = 0; c < l.oldact_multi.length; c++) if (l.oldact_multi[c] == this.featID && l.newact_multi.length > 0 && l.oldact_multi.length == l.newact_multi.length && l.newact_multi[c]) {
r.getItem(l.newact_multi[c], "feat") && (s = l.newact_multi[c]);
break;
}
}
return t.atkB(this.skillID, s, null).then(function() {
t.node.targetOff(a);
});
};
e.prototype.playAtkEffect = function() {
var t = this.featData.MoveEffect;
if (this.performer.weapToSkinData) {
var e = r.getItem(this.performer.weapToSkinData[this.skillID], "skillskin");
if (e) for (var o = 0; o < e.oldact_multi.length; o++) if (e.oldact_multi[o] == this.featID && e.newact_multi.length > 0 && e.oldact_multi.length == e.newact_multi.length && e.newact_multi[o]) {
var i = r.getItem(e.newact_multi[o], "feat");
i && f.SFightUtils.hasEffect(i.MoveEffect + "/" + i.MoveEffect, "mpbattleres", sp.SkeletonData) && (t = i.MoveEffect);
break;
}
}
if (!t || "0" == t || !c.MpBattleUtils.hasEffect(t)) return Promise.resolve();
var n = c.MpBattleUtils.createEffect(t, this.performer.front);
if (2 == this.Move || 3 == this.Move || 5 == this.Move) 1 == this.MEffectLv || 2 != this.MEffectLv && this.performer.front ? this.performer.node.addChild(n) : this.performer.bottomLayer.addChild(n); else {
n.setPosition(this.performer.node.getPosition());
this.btPanel.effectLayer.addChild(n);
}
this.atkEffect = n;
var a = n.getComponent(sp.Skeleton);
u.BattlePlayMgr.juggler.add(a);
var l = c.MpBattleUtils.getEffAnimName(t, this.performer.front, a);
a.setAnimation(0, l, !1);
a.setEventListener(function(t, e) {
var o = e.data.name, i = o.indexOf("_"), r = o.lastIndexOf("_");
if ("sfx" == o.substring(0, i)) {
var a = o.substring(i + 1, r);
p.SoundMgr.playEffect(a);
} else n.emit(s.EvName.ATKEFF_EVT, o);
});
var h = this;
return new Promise(function(t) {
a.setCompleteListener(function() {
u.BattlePlayMgr.juggler.remove(a);
n.targetOff(h);
h.atkEffect = null;
n.destroy();
t();
});
});
};
e.prototype.movePlayer2AtkPos = function(t, e) {
void 0 === e && (e = !0);
var o = null, i = t ? this.Move : 6, n = t;
if (this.targets.length > 0) {
var r = this.targets[0], a = this.actorDic[r[0]], s = this.performer.node.getPosition(), l = a.node.getPosition();
this.performer.setFront(s.y >= l.y);
}
switch (i) {
case 2:
o = this.performer.gridY < n.y ? cc.v2(n.x, n.y - 1) : cc.v2(n.x, n.y + .5);
break;

case 3:
o = this.performer.gridY < n.y ? cc.v2(n.x, n.y - 2) : cc.v2(n.x, n.y + 2);
break;

case 4:
o = n;
break;

case 5:
o = this.performer.gridY < n.y ? cc.v2(n.x, n.y + .5) : cc.v2(n.x, n.y - .5);
this.performer.setFront(!this.performer._initFront);
break;

case 6:
o = this.performer.front ? cc.v2(3.5, 7) : cc.v2(1.5, 3);
}
if (o && e) return this.performer.blink(o);
if (o) {
var p = c.MpBattleUtils.toPixels(o.x, o.y);
this.performer.node.setPosition(p.x, p.y);
}
return Promise.resolve();
};
e.prototype.moveTargetAtkPos = function(t, e, o) {
void 0 === o && (o = !0);
var i = null, n = t ? this.Move : 6, r = t;
if (this.targets.length > 0) {
var a = this.targets[0], s = this.actorDic[a[0]], l = e.node.getPosition(), p = s.node.getPosition();
e.setFront(l.y >= p.y);
}
switch (n) {
case 2:
i = e.gridY < r.y ? cc.v2(r.x, r.y - 1) : cc.v2(r.x, r.y + .5);
break;

case 3:
i = e.gridY < r.y ? cc.v2(r.x, r.y - 2) : cc.v2(r.x, r.y + 2);
break;

case 4:
i = r;
break;

case 5:
i = e.gridY < r.y ? cc.v2(r.x, r.y + .5) : cc.v2(r.x, r.y - .5);
e.setFront(!e._initFront);
break;

case 6:
i = e.front ? cc.v2(3.5, 7) : cc.v2(1.5, 3);
}
if (i && o) return e.blink(i);
if (i) {
var h = c.MpBattleUtils.toPixels(i.x, i.y);
e.node.setPosition(h.x, h.y);
}
return Promise.resolve();
};
e.prototype.isProjectile = function() {
return this.featData.EffectID && "0" != this.featData.EffectID;
};
e.prototype.playProjectileEffect = function(t, e) {
void 0 === e && (e = .25);
var o = this.actorDic[t], i = this.performer.node.getPosition(), n = o.node.getPosition(), a = Math.atan2(n.y - i.y, n.x - i.x) / Math.PI * 180, s = this.featData.EffectID;
if (this.performer.weapToSkinData) {
var l = r.getItem(this.performer.weapToSkinData[this.skillID], "skillskin");
if (l) for (var p = 0; p < l.oldact_multi.length; p++) if (l.oldact_multi[p] == this.featID && l.newact_multi.length > 0 && l.oldact_multi.length == l.newact_multi.length && l.newact_multi[p]) {
var u = r.getItem(l.newact_multi[p], "feat");
s = u.EffectID;
u && f.SFightUtils.hasEffect(u.EffectID + "/" + u.EffectID, "mpbattleres", sp.SkeletonData) && (s = u.EffectID);
break;
}
}
if (!s) return Promise.resolve();
var d = c.MpBattleUtils.createEffect(s, this.performer.front, !1);
d.angle = a;
i.y += this.offsetY;
d.setPosition(i);
var g = d.addComponent(h.Projectile);
this.btPanel.effectLayer.addChild(d);
var m = d.getComponent(sp.Skeleton), y = c.MpBattleUtils.getEffAnimName(s, this.performer.front, m);
m.setAnimation(0, y, !0);
n.y += this.offsetY;
return g.fire(n, (n.x - i.x) / e, (n.y - i.y) / e);
};
e.prototype.reaction4Target = function(t, e, o) {
void 0 === e && (e = 0);
void 0 === o && (o = 1);
var i = 1 / (o - e), n = this.actorDic[t[0]], s = null;
if (t.length > 4 && t[4]) {
t[4].length > 0 && t[0] != t[4][4] && this.actorDic[t[4][4]] && (s = this.actorDic[t[4][4]]);
if (s) {
var l = t[4][0] - s.hp, c = s.hp + l * i;
l = t[4][1] - s.hpLmt;
var p = s.hpLmt + l * i;
l = t[4][2] - s.mp;
var h = s.mp + l * i;
l = t[4][3] - s.sd;
var u = s.sd + l * i;
s.updateStatus(c, p, h, u);
if (t[6]) {
s.hp -= t[6];
var f = t[6];
s.floatLabel((-f < 0 ? "-" : "+") + f, -f < 0 ? new cc.Color(255, 0, 0, 255) : new cc.Color(0, 255, 0, 255));
}
} else {
var d = t[4][0] - n.hp, g = n.hp + d * i;
d = t[4][1] - n.hpLmt;
var m = n.hpLmt + d * i;
d = t[4][2] - n.mp;
var y = n.mp + d * i;
d = t[4][3] - n.sd;
var v = n.sd + d * i;
n.updateStatus(g, m, y, v);
if (t[6]) {
n.hp -= t[6];
f = t[6];
n.floatLabel((-f < 0 ? "-" : "+") + f, -f < 0 ? new cc.Color(255, 0, 0, 255) : new cc.Color(0, 255, 0, 255));
}
}
}
if (t.length > 5 && t[5]) {
var _ = t[5][0] - this.performer.hp, S = this.performer.hp + _ * i;
_ = t[5][1] - this.performer.hpLmt;
var M = this.performer.hpLmt + _ * i;
_ = t[5][2] - this.performer.mp;
var I = this.performer.mp + _ * i;
_ = t[5][3] - this.performer.sd;
var E = this.performer.sd + _ * i;
this.performer.updateStatus(S, M, I, E);
}
var T = this.featID;
if (this.performer.weapToSkinData) {
var b = r.getItem(this.performer.weapToSkinData[this.skillID], "skillskin");
if (b) for (var C = 0; C < b.oldact_multi.length; C++) if (b.oldact_multi[C] == this.featID && b.newact_multi.length > 0 && b.oldact_multi.length == b.newact_multi.length && b.newact_multi[C]) {
r.getItem(b.newact_multi[C], "feat") && (T = b.newact_multi[C]);
break;
}
}
t[2] && n.bubbleUpLabel(a.getText(7776017));
switch (t[1][0]) {
case 1:
n.parry();
break;

case 2:
n.hit(this.skillID, T, t[1][1]);
break;

case 4:
n.resolveAction();
break;

case 5:
n.transferAction();
break;

default:
n.dodge(t[1][2], t[1][1]);
}
return this.delay(.5);
};
e.prototype.counterAtk = function(t) {
var e = this, o = this, i = t[3], n = i[0], r = i[1], a = this.actorDic[n];
a.setFront(this.performer.gridY < a.gridY);
a.counterAtk();
var l = r[4][0];
a.updateStatus(l[5][0], l[5][1], l[5][2], l[5][3]);
a.node.on(s.EvName.SK_ACTION_EVENT, function(t) {
"begin" === t.data && o.playCountAtkEffect(a, r[1]);
}, this);
return a.atk(r[0], r[1]).then(function() {
a.reset();
a.node.targetOff(o);
return o.performer.hit(r[0], r[1]).then(function() {
o.performer.updateStatus(l[4][0], l[4][1], l[4][2], l[4][3]);
if (l[6]) {
o.performer.hp -= l[6];
var t = l[6];
o.performer.floatLabel((-t < 0 ? "-" : "+") + t, -t < 0 ? new cc.Color(255, 0, 0, 255) : new cc.Color(0, 255, 0, 255));
}
return e.delay(.3);
});
});
};
e.prototype.playCountAtkEffect = function(t, e) {
var o = r.getItem(e, "feat"), i = o.MoveEffect, n = o.Move, a = o.MEffectLv;
if (t.weapToSkinData) {
var s = r.getItem(t.weapToSkinData[this.skillID], "skillskin");
if (s) for (var l = 0; l < s.oldact_multi.length; l++) if (s.oldact_multi[l] == this.featID && s.newact_multi.length > 0 && s.oldact_multi.length == s.newact_multi.length && s.newact_multi[l]) {
var h = r.getItem(s.newact_multi[l], "feat");
if (h) {
h.Move && (n = h.Move);
h.MEffectLv && (a = h.MEffectLv);
f.SFightUtils.hasEffect(h.MoveEffect + "/" + h.MoveEffect, "mpbattleres", sp.SkeletonData) && (i = h.MoveEffect);
}
break;
}
}
if (i && "0" != i && c.MpBattleUtils.hasEffect(i)) {
var d = c.MpBattleUtils.createEffect(i, t.front);
if (2 == n || 3 == n || 5 == n) 1 == a || 2 != a && t.front ? t.node.addChild(d) : t.bottomLayer.addChild(d); else {
d.setPosition(t.node.getPosition());
this.btPanel.effectLayer.addChild(d);
}
this.atkEffect = d;
var g = d.getComponent(sp.Skeleton);
u.BattlePlayMgr.juggler.add(g);
var m = c.MpBattleUtils.getEffAnimName(i, t.front, g);
g.setAnimation(0, m, !1);
g.setEventListener(function(t, e) {
var o = e.data.name, i = o.indexOf("_"), n = o.lastIndexOf("_");
if ("sfx" == o.substring(0, i)) {
var r = o.substring(i + 1, n);
p.SoundMgr.playEffect(r);
}
});
var y = this;
g.setCompleteListener(function() {
u.BattlePlayMgr.juggler.remove(g);
d.targetOff(y);
y.atkEffect = null;
d.destroy();
});
}
};
e.prototype.dispose = function() {};
return e;
}(l.ActionBase);
o.AtkActionBase = d;
cc._RF.pop();
}, {
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../mgrs/BattlePlayMgr": "BattlePlayMgr",
"../../../mgrs/SoundMgr": "SoundMgr",
"../../../utils/EvName": "EvName",
"../../../utils/SFightUtils": "SFightUtils",
"../MpBattleUtils": "MpBattleUtils",
"./ActionBase": "ActionBase",
"./Projectile": "Projectile"
} ],