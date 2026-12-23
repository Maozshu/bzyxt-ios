FSceneAvatars: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f2c8bpztupCcag911P40Y1y", "FSceneAvatars");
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
}, a = this && this.__awaiter || function(t, e, o, i) {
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
}, s = this && this.__generator || function(t, e) {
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
o.FSceneAvatars = void 0;
var l = t("../../../gameconfigs/CFMgr"), c = t("../../../gameconfigs/LangMgr"), p = t("../../../../scripts/utils/MadUtils"), h = t("../../../mgrs/BundleMgr"), u = t("./FSceneBase"), f = t("../../../utils/EvName"), d = t("../../../mgrs/SoundMgr"), g = t("../../../core/events/CustomEvent"), m = t("../../../core/events/MessageCenter"), y = t("../../../models/RoleOtherInfo"), v = t("../btcomps/Juggler"), _ = t("../../../mgrs/BattlePlayMgr"), S = t("../btcomps/ActorDir"), M = t("../../../core/resmgr/ResMgr"), I = cc._decorator.ccclass, E = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._resArr = [];
e.speed = 1;
e.time = 1;
e.dataArr = null;
e.waitA = null;
e.waitB = null;
e.waitContainer = null;
e.bg = null;
return e;
}
e.prototype.onLoad = function() {
var t = this;
this.bg = new cc.Node();
var e = this.bg.addComponent(cc.Sprite);
e.sizeMode = cc.Sprite.SizeMode.CUSTOM;
e.type = cc.Sprite.Type.SLICED;
e.spriteFrame = M.ResMgr.commonAtlas.getSpriteFrame("bg_x");
this.bg.setContentSize(cc.size(1200, 1900));
this.bg.opacity = 120;
this.bg.color = cc.color(0, 0, 0);
this.node.addChild(this.bg);
this.bg.active = !1;
this.waitContainer = new cc.Node();
this.node.addChild(this.waitContainer);
_.BattlePlayMgr.juggler = new v.Juggler();
this.node.on(f.EvName.SHOW_HIT_EFFECT, function(e) {
var o = t.bs.entityA.battleID.toString() === e.toString(), i = o ? t.player1 : t.player2, n = o ? t.player2 : t.player1;
if (i) {
var r = n.getComponent(sp.Skeleton);
r && r.setAnimation(0, "attack", !1);
var a = new cc.Node();
a.addComponent(cc.Sprite).spriteFrame = h.default.common.get("ui/spbattle/hit_effect", cc.SpriteFrame);
a.anchorY = 0;
a.setScale(2, 2);
a.opacity = 255;
i.addChild(a);
d.SoundMgr.playEffect("hit");
cc.tween(a).delay(.25 / t.speed).call(function() {
a.removeFromParent();
}).start();
}
}, this);
this.init();
};
e.prototype.setPlaySpeed = function(t) {
this.speed = t;
_.BattlePlayMgr.juggler.speed = t;
};
e.prototype.init = function() {
var t = this;
if (this.bs.entityAs.length > 0) this.initMembers(); else {
var e = new cc.Node();
e.anchorX = .5;
e.anchorY = 0;
e.setScale(.7, .7);
e.setPosition(-180, 150);
this.player1Sc = e.addComponent("IBattleActor");
this.updateDisplayForEntity(e, this.bs.entityA);
this.player1 = e;
this.node.addChild(e);
this.player1Sc.entity = this.bs.entityA;
var o = new cc.Node();
o.anchorX = .5;
o.anchorY = 0;
o.setScale(.7, .7);
o.setPosition(180, 150);
this.player2Sc = o.addComponent("IBattleActor");
this.updateDisplayForEntity(o, this.bs.entityB);
this.player2 = o;
this.node.addChild(o);
this.player2Sc.entity = this.bs.entityB;
}
this.setPartner();
h.default.prefabs.load("battle/StaticBubblepanel", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.scale = 1.3;
i.setPosition(0, 350);
t.player1.addChild(i);
t.player1Sc.bubblepanel = i;
if (t.waitA) {
var n = t.waitA.getComponent("IBattleActor"), r = cc.instantiate(o);
r.scale = 1.3;
r.setPosition(0, 350);
t.waitA.addChild(r);
n.bubblepanel = r;
}
var a = cc.instantiate(o);
a.scale = 1.3;
a.setPosition(0, 350);
t.player2.addChild(a);
t.player2Sc.bubblepanel = a;
if (t.waitB) {
n = t.waitB.getComponent("IBattleActor");
var s = cc.instantiate(o);
s.scale = 1.3;
s.setPosition(0, 350);
t.waitB.addChild(s);
n.bubblepanel = s;
}
});
};
e.prototype.playActions = function(t) {
var e = this, o = Promise.resolve(), i = t[0];
if (i && i.hasOwnProperty("eventInfos") && i.eventInfos.length > 0) for (var n = function(t) {
o = o.then(function() {
var o = i.eventInfos[t], n = e.getPlayer(o.battleID);
if ("FriendAI" == o.eventName) return n.bubbleUpLabel(c.getText(o.eventData.text), o.eventData.bubble, o.eventData.shake);
});
}, r = 0; r < i.eventInfos.length; r++) n(r);
return o.then(function() {
e.playNext(t);
});
};
e.prototype.playNext = function(t) {
var e = this;
if (this.battlePanel.isBubblePlot) {
this.dataArr = p.clone(t);
this.dataArr.length > 0 && this.battlePanel.contionsData(function() {
for (var o = 0; o < t.length; o++) for (var i = 0; i < t[o].length; i++) {
var n = t[o][i];
if (6 == n.type) {
m.MessageCenter.dispatch(f.EvName.BATTLE_UPDATE_STATUS, n.pstatus);
e.switchPlayer(n.bID, n.newbID);
}
e.partnerOneAction(n);
}
var r = -1;
e.dataArr && e.dataArr.length > 0 && (r = e.dataArr[e.dataArr.length - 1][0].r);
var a = new g.CustomEvent(f.EvName.ANIM_ROUND_COMPLETE, !0);
a.data = r;
e.node.dispatchEvent(a);
});
} else if (t.length > 0) {
for (var o = 0; o < t.length; o++) for (var i = 0; i < t[o].length; i++) {
var n = t[o][i];
if (6 == n.type) {
m.MessageCenter.dispatch(f.EvName.BATTLE_UPDATE_STATUS, n.pstatus);
this.switchPlayer(n.bID, n.newbID);
}
this.partnerOneAction(n);
}
var r = t[t.length - 1][0].r, a = new g.CustomEvent(f.EvName.ANIM_ROUND_COMPLETE, !0);
a.data = r;
this.node.dispatchEvent(a);
this.player1Sc.entityPartner && (this.player1Sc.entityPartner.probability = this.player1Sc.entity.addprobability);
this.player2Sc.entityPartner && (this.player2Sc.entityPartner.probability = this.player2Sc.entity.addprobability);
}
};
e.prototype.updateDisplayForEntity = function(t, e) {
return e.fakePName ? this.loadDisplaySkForEntity(e).then(function(e) {
t.getComponent(cc.Sprite) && t.removeComponent(cc.Sprite);
var o = t.addComponent(sp.Skeleton);
o || (o = t.addComponent(sp.Skeleton));
o.skeletonData = e;
}) : this.loadDisplayForEntity(e).then(function(e) {
t.getComponent(sp.Skeleton) && t.removeComponent(sp.Skeleton);
var o = t.getComponent(cc.Sprite);
o || (o = t.addComponent(cc.Sprite));
o.spriteFrame = e;
});
};
e.prototype.loadDisplayForEntity = function(t) {
var e = null, o = null;
if (2 == t.type) {
e = h.default.colorBd;
var i = l.getItem(t.npcID, "npc");
o = "npcs/" + i.ModelID;
} else if (1 == t.type) {
e = h.default.commonRes;
var n = 1 == t.sex ? "fig_f" : "fig_m";
n += t.isGrownUp ? "_c_0" : "_a_0";
o = "ui/avatars/" + n;
}
var r = this;
return new Promise(function(t, i) {
e.load(o + "", cc.SpriteFrame, function(e, o) {
if (e) i(e.stack); else {
var n = r._resArr.indexOf(o) >= 0;
n || o.addRef();
if (cc.isValid(r.node, !0)) {
r._resArr.push(o);
t(o);
} else {
n || o.decRef();
i();
}
}
});
});
};
e.prototype.loadDisplaySkForEntity = function(t) {
var e = this, o = t.fakePName;
return new Promise(function(t, i) {
h.default.colorAvatars.load("friend/" + o, sp.SkeletonData, function(o, n) {
if (o) i(o); else {
var r = e._resArr.indexOf(n) >= 0;
r || n.addRef();
if (cc.isValid(e.node, !0)) {
e._resArr.push(n);
t(n);
} else {
r || n.decRef();
i();
}
}
});
});
};
e.prototype.loadDisplaySkForPartner = function(t) {
var e = this;
return new Promise(function(o, i) {
var n = l.getItem(t.partner2Id, "Friend");
h.default.colorAvatars.load("friend/" + n.model, sp.SkeletonData, function(t, n) {
if (t) i(t); else {
var r = e._resArr.indexOf(n) >= 0;
r || n.addRef();
if (cc.isValid(e.node, !0)) {
e._resArr.push(n);
o(n);
} else {
r || n.decRef();
i();
}
}
});
});
};
e.prototype.moveOffscreen = function() {
var t = this;
return new Promise(function(e) {
cc.tween(t.player1).to(1, {
position: cc.v3(-450, 150, 0)
}).start();
cc.tween(t.player2).to(1, {
position: cc.v3(450, 150, 0)
}).call(function() {
e();
}).start();
});
};
e.prototype.moveInscreen = function() {
var t = this;
return Promise.all([ this.updateDisplayForEntity(this.player1, this.bs.entityA), this.updateDisplayForEntity(this.player2, this.bs.entityB) ]).then(function() {
cc.tween(t.player1).to(1, {
position: cc.v3(-180, 150, 0)
}).start();
cc.tween(t.player2).to(1, {
position: cc.v3(180, 150, 0)
}).start();
});
};
e.prototype.shapeshifting = function(t) {
var e = this;
return new Promise(function(o) {
return a(e, void 0, void 0, function() {
return s(this, function() {
t && this.player2Sc.entity != this.bs.entityB && this.updateDisplayForEntity(this.player2, this.bs.entityB).then(function() {
o();
});
return [ 2 ];
});
});
});
};
e.prototype.getPlayer = function(t) {
if (this.waitA && (e = this.waitA.getComponent("IBattleActor")).entity.battleID == t) return e;
if (this.waitB) {
var e;
if ((e = this.waitB.getComponent("IBattleActor")).entity.battleID == t) return e;
}
return this.player1Sc.entity.battleID == t ? this.player1Sc : this.player2Sc;
};
e.prototype.switchPlayer = function(t, e) {
this.bs.over || this.node.dispatchEvent(new cc.Event(f.EvName.END_PLAY_BATTLE, !0));
var o = this.getPlayer(t).node, i = this.getPlayer(e).node, n = this.player1 == o;
o.removeFromParent(!1);
i.removeFromParent(!1);
this.waitContainer.addChild(o);
this.node.addChild(i);
if (n) {
this.player1 = i;
this.player1Sc = i.getComponent("IBattleActor");
this.waitA = o;
o.setPosition(-100, 210);
i.setPosition(-180, 150);
} else {
this.player2 = i;
this.player2Sc = i.getComponent("IBattleActor");
this.waitB = o;
o.setPosition(100, 210);
i.setPosition(180, 150);
}
var r = i.getComponent("IBattleActor").entity;
r.isPartner || (r = o.getComponent("IBattleActor").entity);
var a = l.getItem(r.partner2Id, "Friend");
a && m.MessageCenter.dispatch(f.EvName.DISPLAY_PARTNER, {
Type: 1,
path: "ui/FriendNpc/" + a.content + "_battle",
text: this.getSwitchPopStr(a.act, r)
});
if (this.bs.entityA.partnerId && this.partner1) {
var s = this.partner1.getComponent("PartnerActor");
this.player1Sc.entityPartner = s;
this.player2Sc.oppPartner = s;
}
if (this.bs.entityB.partnerId && this.partner2) {
s = this.partner2.getComponent("PartnerActor");
this.player2Sc.entityPartner = s;
this.player1Sc.oppPartner = s;
}
this.showFadeawayMask();
};
e.prototype.initMembers = function() {
var t = this, e = function(e, o, i) {
for (var n = function(n) {
var r = e[n], a = new cc.Node();
a.anchorX = .5;
a.anchorY = 0;
var s = a.addComponent("IBattleActor");
s.entity = r;
if (r.battleID == o.battleID) {
i ? t.player1 = a : t.player2 = a;
i ? t.player1Sc = s : t.player2Sc = s;
t.node.addChild(a);
i ? a.setPosition(-180, 150) : a.setPosition(180, 150);
} else {
i ? t.waitA = a : t.waitB = a;
t.waitContainer.addChild(a);
i ? a.setPosition(-100, 210) : a.setPosition(100, 210);
}
if (r.isPartner) {
i ? a.setScale(-.7, .7) : a.setScale(.7, .7);
var l = a.addComponent(sp.Skeleton);
t.loadDisplaySkForPartner(r).then(function(t) {
l.premultipliedAlpha = !1;
l.skeletonData = t;
l.setAnimation(0, "stand", !0);
l.setCompleteListener(function() {
l.setAnimation(0, "stand", !0);
});
});
} else {
a.setScale(.7, .7);
t.updateDisplayForEntity(i ? t.player1 : t.player2, r);
}
}, r = 0; r < e.length; r++) n(r);
};
e(this.bs.entityAs, this.bs.entityA, !0);
e(this.bs.entityBs, this.bs.entityB, !1);
};
e.prototype.setPartner = function() {
var t = y.RoleOtherInfo.changeInputWordStr(this.bs.entityA.name), e = this.bs.entityB.npcID ? this.bs.entityB.name : y.RoleOtherInfo.changeInputWordStr(this.bs.entityB.name);
if (this.bs.entityA.partnerId) {
if (this.partner1) {
var o = this.partner1.getComponent("PartnerActor");
o.partnerId = this.bs.entityA.partnerId;
o.partnerSkillId = this.bs.entityA.partnerSkillId;
o.friendSkillId = this.bs.entityA.friendSkillId;
o.bliss = this.bs.entityA.bliss;
o.blissGrow = this.bs.entityA.blissGrow;
o.isShowBubble = !1;
o.start();
this.partner1.setPosition(this.player1.x - 60, this.player1.y + 60);
o.playerName1 = t;
o.playerName2 = e;
o.entityId = this.bs.entityA.battleID;
this.player1Sc.entityPartner = o;
this.player2Sc.oppPartner = o;
o.bgSkillType = 1;
o.setDirection(S.ActorDir.LEFT);
return;
}
var i = h.default.prefabs.get("battle/PartnerActor", cc.Prefab);
this.partner1 = cc.instantiate(i);
this.waitContainer.addChild(this.partner1);
(r = this.partner1.addComponent("PartnerActor")).partnerId = this.bs.entityA.partnerId;
r.playerName1 = t;
r.playerName2 = e;
r.partnerSkillId = this.bs.entityA.partnerSkillId;
r.friendSkillId = this.bs.entityA.friendSkillId;
r.bliss = this.bs.entityA.bliss;
r.blissGrow = this.bs.entityA.blissGrow;
r.entityId = this.bs.entityA.battleID;
this.partner1.setPosition(this.player1.x - 60, this.player1.y + 60);
this.player1Sc.entityPartner = r;
this.player2Sc.oppPartner = r;
r.bgSkillType = 1;
r.setDirection(S.ActorDir.LEFT);
r.setBgPos(30);
}
if (this.bs.entityB.partnerId) {
if (this.partner2) {
var n = this.partner2.getComponent("PartnerActor");
n.partnerId = this.bs.entityB.partnerId;
n.partnerSkillId = this.bs.entityB.partnerSkillId;
n.friendSkillId = this.bs.entityB.friendSkillId;
n.bliss = this.bs.entityB.bliss;
n.blissGrow = this.bs.entityB.blissGrow;
n.isShowBubble = !1;
n.start();
this.partner2.setPosition(this.player2.x + 60, this.player2.y + 60);
this.player2Sc.entityPartner = n;
this.player1Sc.oppPartner = n;
n.playerName1 = t;
n.playerName2 = e;
n.entityId = this.bs.entityB.battleID;
n.bgSkillType = 2;
n.setDirection(S.ActorDir.RIGHT);
return;
}
var r;
i = h.default.prefabs.get("battle/PartnerActor", cc.Prefab);
this.partner2 = cc.instantiate(i);
this.waitContainer.addChild(this.partner2);
(r = this.partner2.addComponent("PartnerActor")).partnerId = this.bs.entityB.partnerId;
this.partner2.setPosition(this.player2.x + 60, this.player2.y + 60);
this.player2Sc.entityPartner = r;
this.player1Sc.oppPartner = r;
r.playerName1 = t;
r.playerName2 = e;
r.partnerSkillId = this.bs.entityB.partnerSkillId;
r.friendSkillId = this.bs.entityB.friendSkillId;
r.bliss = this.bs.entityB.bliss;
r.blissGrow = this.bs.entityB.blissGrow;
r.entityId = this.bs.entityB.battleID;
r.bgSkillType = 2;
r.setDirection(S.ActorDir.RIGHT);
r.setBgPos(-30);
}
};
e.prototype.partnerOneAction = function(t) {
var e = this;
if (t.bID == this.bs.entityA.battleID && t.skid == this.bs.entityA.partnerSkillId) {
this.bg.active = !0;
this.player1.opacity = 0;
this.player2.opacity = 0;
this.waitA && (this.waitA.opacity = 0);
this.waitB && (this.waitB.opacity = 0);
this.partner2 && (this.partner2.opacity = 0);
var o = this.partner1.getComponent("PartnerActor");
this.partner1.setPosition(0, 0);
o.atk("attack").then(function() {
e.partner1.setPosition(e.player1.x - 60, e.player1.y + 60);
e.bg.active = !1;
o.resetScale();
o.idle();
e.player1.opacity = 255;
e.player2.opacity = 255;
e.waitA && (e.waitA.opacity = 255);
e.waitB && (e.waitB.opacity = 255);
e.partner2 && (e.partner2.opacity = 255);
});
} else if (t.bID == this.bs.entityB.battleID && t.skid == this.bs.entityB.partnerSkillId) {
this.bg.active = !0;
this.player1.opacity = 0;
this.player2.opacity = 0;
this.waitA && (this.waitA.opacity = 0);
this.waitB && (this.waitB.opacity = 0);
this.partner1 && (this.partner1.opacity = 0);
var i = this.partner2.getComponent("PartnerActor");
this.partner2.setPosition(0, 0);
i.atk("attack").then(function() {
e.bg.active = !1;
e.partner2.setPosition(e.player2.x + 60, e.player2.y + 60);
i.resetScale();
i.idle();
e.player1.opacity = 255;
e.player2.opacity = 255;
e.waitA && (e.waitA.opacity = 255);
e.waitB && (e.waitB.opacity = 255);
e.partner1 && (e.partner1.opacity = 255);
});
}
};
e.prototype.onDestroy = function() {
this.node.targetOff(this);
this._resArr.forEach(function(t) {
t.decRef();
});
};
return r([ I ], e);
}(u.FSceneBase);
o.FSceneAvatars = E;
cc._RF.pop();
}, {
"../../../../scripts/utils/MadUtils": "MadUtils",
"../../../core/events/CustomEvent": "CustomEvent",
"../../../core/events/MessageCenter": "MessageCenter",
"../../../core/resmgr/ResMgr": "ResMgr",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../mgrs/BattlePlayMgr": "BattlePlayMgr",
"../../../mgrs/BundleMgr": "BundleMgr",
"../../../mgrs/SoundMgr": "SoundMgr",
"../../../models/RoleOtherInfo": "RoleOtherInfo",
"../../../utils/EvName": "EvName",
"../btcomps/ActorDir": "ActorDir",
"../btcomps/Juggler": "Juggler",
"./FSceneBase": "FSceneBase"
} ],