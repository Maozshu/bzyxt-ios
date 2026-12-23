FSceneAncient: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e9cb2c8Te5MxLU1SmkxIxuB", "FSceneAncient");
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
o.FSceneAncient = void 0;
var l = t("../ancient/AncientActor"), c = t("./FSceneBase"), p = t("../ancient/battleplayers/AncientUseItemPlayer"), h = t("../ancient/battleplayers/AncientBreathePlayer"), u = t("../ancient/battleplayers/AncientEscPlayer"), f = t("../ancient/battleplayers/AncientAtkPlayer"), d = t("../ancient/battleplayers/AncientPlayerBase"), g = t("../../../mgrs/SoundMgr"), m = t("./ActiveFSceneBase"), y = t("../../../mgrs/BattlePlayMgr"), v = t("../btcomps/Juggler"), _ = t("../../../core/events/MessageCenter"), S = t("../../../utils/EvName"), M = t("../btcomps/ActorStates"), I = t("../ancient/battleplayers/AncientSwitchPlayer"), E = t("../btcomps/ActorDir"), T = t("../../../gameconfigs/CFMgr"), b = t("../../../models/RoleOtherInfo"), C = t("../../../mgrs/BundleMgr"), A = t("../../../core/resmgr/ResMgr"), k = cc._decorator, N = k.ccclass, R = k.property, D = function(t) {
n(e, t);
function e() {
var e = t.call(this) || this;
e.bottomLine = 225;
e.player1Sc = null;
e.player2Sc = null;
e.waitA = null;
e.waitB = null;
e.partnerContainer = null;
e.bg = null;
e.sceneType = c.BtSceneType.ANCIENT;
return e;
}
e.prototype.onLoad = function() {
var t = this;
this.bg = new cc.Node();
var e = this.bg.addComponent(cc.Sprite);
e.sizeMode = cc.Sprite.SizeMode.CUSTOM;
e.type = cc.Sprite.Type.SLICED;
e.spriteFrame = A.ResMgr.commonAtlas.getSpriteFrame("bg_x");
this.bg.setContentSize(cc.size(1200, 1900));
this.bg.opacity = 120;
this.bg.color = cc.color(0, 0, 0);
this.node.addChild(this.bg);
this.bg.active = !1;
this.partnerContainer = new cc.Node("partner");
this.node.addChild(this.partnerContainer);
y.BattlePlayMgr.juggler = new v.Juggler();
var o = cc.assetManager.getBundle("ancientbattle").get("prefabs/AncientActor");
this.player1 = cc.instantiate(o);
this.player1.setPosition(-149, this.bottomLine);
var i = this.player1.getComponent(l.AncientActor);
i.entity = this.bs.entityA;
i.opp = this.bs.entityB;
y.BattlePlayMgr.juggler.add(i.skeleton);
this.node.addChild(this.player1);
this.player1Sc = i;
this.player2 = cc.instantiate(o);
this.player2.setPosition(149, this.bottomLine);
(i = this.player2.getComponent(l.AncientActor)).flip();
i.entity = this.bs.entityB;
i.opp = this.bs.entityA;
y.BattlePlayMgr.juggler.add(i.skeleton);
this.node.addChild(this.player2);
this.player2Sc = i;
this.initWaitingMembers();
this.setPartner();
_.MessageCenter.on(S.EvName.DISPLAY_PARTNER, function(e, o) {
if (2 == o.Type) {
var i = "blackscreen_on" === o.evtName;
t.bg.getComponent(cc.Sprite) && (t.bg.active = !!i);
t.partnerContainer.opacity = o.opacity;
t.player1.opacity = o.opacity;
t.player2.opacity = o.opacity;
}
}, this);
};
e.prototype.update = function(t) {
y.BattlePlayMgr.juggler && y.BattlePlayMgr.juggler.update(t);
};
e.prototype.singleActionComplete = function() {
return y.BattlePlayMgr.juggler.delayCall(.5);
};
e.prototype.finishingRound = function() {
if (this.actions.length <= 0) {
if (!this.bs.over) {
var t = this.player1.getComponent(l.AncientActor), e = this.player2.getComponent(l.AncientActor);
if (t.aniCallBack) {
t.aniCallBack();
t.aniCallBack = null;
}
if (e.aniCallBack) {
e.aniCallBack();
e.aniCallBack = null;
}
return Promise.resolve();
}
if (!this.bs.esced) {
var o = this.getPlayer(this.bs.finTarget), i = this.getTheOther(this.bs.finTarget);
this.bs.entityAs.indexOf(o) >= 0 ? g.SoundMgr.playEffect("laugh" + (1 == o.entity.sex ? 0 : 1)) : g.SoundMgr.playEffect("cry");
return Promise.all([ o.finish(!1), i.finish(!0) ]).then(function() {});
}
}
return Promise.resolve();
};
e.prototype.createPlayer = function(t) {
var e = this.player1.getComponent(l.AncientActor), o = e.entity.battleID === t.bID ? this.player1 : this.player2, i = e.entity.battleID === t.bID ? this.player2 : this.player1, n = t.fStartStatus;
if (n) {
n.ischangeMp = !0;
_.MessageCenter.dispatch(S.EvName.BATTLE_UPDATE_STATUS, n);
}
switch (t.type) {
case 0:
return new u.AncientEscPlayer(o, i, t, this.battlePanel);

case 1:
return new f.AncientAtkPlayer(o, i, t, this.battlePanel);

case 2:
return new p.AncientUseItemPlayer(o, i, t, this.battlePanel);

case 3:
return new h.AncientBreathePlayer(o, i, t, this.battlePanel);

case 6:
return new I.AncientSwitchPlayer(o, i, t, this.battlePanel, this);

default:
return new d.AncientPlayerBase(o, i, t, this.battlePanel);
}
};
e.prototype.moveOffscreen = function() {
cc.tween(this.player1).by(.3, {
position: cc.v3(this.player1.x, 500)
}).start();
cc.tween(this.player2).by(.3, {
position: cc.v3(this.player2.x, 500)
}).start();
return Promise.resolve();
};
e.prototype.moveInscreen = function() {
var t = this;
cc.tween(this.player1).call(function() {
var e = t.player1.getComponent(l.AncientActor);
e.entity = t.bs.entityA;
e.opp = t.bs.entityB;
e.loadRes();
}).delay(2).by(1, {
position: cc.v3(-149, this.bottomLine)
}).call(function() {
t.player1.setPosition(-149, t.bottomLine);
}).start();
cc.tween(this.player2).call(function() {
var e = t.player2.getComponent(l.AncientActor);
e.flip();
e.entity = t.bs.entityB;
e.opp = t.bs.entityA;
e.loadRes();
}).delay(2).by(1, {
position: cc.v3(149, this.bottomLine)
}).call(function() {
t.player2.setPosition(149, t.bottomLine);
}).start();
return Promise.resolve();
};
e.prototype.shapeshifting = function(t) {
var e = this;
return new Promise(function(o) {
if (t && e.player2Sc.entity != e.bs.entityB && t) {
e.player1Sc.skeleton.clearTracks();
e.player1Sc.skeleton.invalidAnimationCache();
e.player1Sc.entity = e.bs.entityA;
e.player1Sc.opp = e.bs.entityB;
e.player1Sc.state = M.AncientState.NONE;
e.player1Sc.loadRes();
e.player2Sc.skeleton.clearTracks();
e.player2Sc.skeleton.invalidAnimationCache();
e.player2Sc.entity = e.bs.entityB;
e.player2Sc.opp = e.bs.entityA;
e.player2Sc.state = M.AncientState.NONE;
e.player2Sc.loadRes();
o();
}
});
};
e.prototype.getPlayer = function(t) {
if (this.waitA && (e = this.waitA.getComponent(l.AncientActor)).entity.battleID == t) return e;
if (this.waitB) {
var e;
if ((e = this.waitB.getComponent(l.AncientActor)).entity.battleID == t) return e;
}
return this.player1Sc.entity.battleID == t ? this.player1Sc : this.player2Sc;
};
e.prototype.getTheOther = function(t) {
return this.player1Sc.entity.battleID == t || this.waitA && this.waitA.getComponent(l.AncientActor).entity.battleID == t ? this.player2Sc : this.player1Sc;
};
e.prototype.initWaitingMembers = function() {
var t = this, e = cc.assetManager.getBundle("ancientbattle"), o = this, i = function(i, n, r) {
for (var a = n.battleID, s = 0; s < i.length; s++) {
var c = i[s];
if (c.battleID != a) {
var p = e.get("prefabs/AncientActor", cc.Prefab), h = cc.instantiate(p), u = h.getComponent(l.AncientActor);
u.entity = c;
h.setPosition((r ? -1 : 1) * (70 + 20 * s), t.bottomLine + 60);
t.partnerContainer.addChild(h, 0);
r || u.flip();
r ? o.waitA = h : o.waitB = h;
u.setDirection(r ? E.ActorDir.RIGHT : E.ActorDir.LEFT);
u.idle();
}
}
};
i(this.bs.entityAs, this.bs.entityA, !0);
i(this.bs.entityBs, this.bs.entityB, !1);
};
e.prototype.switchPlayer = function(t, e) {
return a(this, void 0, void 0, function() {
var o, i, n, r, a, c, p, h, u, f;
return s(this, function(s) {
switch (s.label) {
case 0:
o = this.getPlayer(t).node;
i = this.getPlayer(e).node;
n = i.getComponent(l.AncientActor);
r = o.getComponent(l.AncientActor);
a = n.entity.isPartner ? n : r;
(c = T.getItem(a.entity.partner2Id, "Friend")) && _.MessageCenter.dispatch(S.EvName.DISPLAY_PARTNER, {
Type: 1,
path: "ui/FriendNpc/" + c.content + "_battle",
text: this.getSwitchPopStr(c.act, a.entity)
});
p = this.player1 == o;
h = i.getPosition();
o.removeFromParent(!1);
i.removeFromParent(!1);
this.partnerContainer.addChild(o);
this.node.addChild(i);
o.setPosition(h);
i.setPosition(p ? -149 : 149, this.bottomLine);
if (p) {
this.player1 = i;
this.player1Sc = n;
this.waitA = o;
} else {
this.player2 = i;
this.player2Sc = n;
this.waitB = o;
}
this.player1Sc.idle();
this.player2Sc.idle();
if (this.bs.entityA.partnerId && this.partner1) {
u = this.partner1.getComponent("PartnerActor");
this.player1Sc.entityPartner = u;
this.player2Sc.oppPartner = u;
}
if (this.bs.entityB.partnerId && this.partner2) {
f = this.partner2.getComponent("PartnerActor");
this.player2Sc.entityPartner = f;
this.player1Sc.oppPartner = f;
}
n.stepOnStage();
r.stepOffStage();
return [ 4, this.showFadeawayMask() ];

case 1:
s.sent();
return [ 2 ];
}
});
});
};
e.prototype.setPartner = function() {
var t = b.RoleOtherInfo.changeInputWordStr(this.bs.entityA.name), e = this.bs.entityB.npcID ? this.bs.entityB.name : b.RoleOtherInfo.changeInputWordStr(this.bs.entityB.name);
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
o.setDirection(E.ActorDir.LEFT);
return;
}
var i = C.default.prefabs.get("battle/PartnerActor", cc.Prefab);
this.partner1 = cc.instantiate(i);
this.partnerContainer.addChild(this.partner1);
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
r.setDirection(E.ActorDir.LEFT);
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
n.setDirection(E.ActorDir.RIGHT);
return;
}
var r;
i = C.default.prefabs.get("battle/PartnerActor", cc.Prefab);
this.partner2 = cc.instantiate(i);
this.partnerContainer.addChild(this.partner2);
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
r.setDirection(E.ActorDir.RIGHT);
}
};
e.prototype.onDestroy = function() {
if (y.BattlePlayMgr.juggler) {
y.BattlePlayMgr.juggler.dispose();
y.BattlePlayMgr.juggler = null;
}
_.MessageCenter.removeAll(this);
};
r([ R({
type: cc.Integer
}) ], e.prototype, "bottomLine", void 0);
return r([ N ], e);
}(m.ActiveFSceneBase);
o.FSceneAncient = D;
cc._RF.pop();
}, {
"../../../core/events/MessageCenter": "MessageCenter",
"../../../core/resmgr/ResMgr": "ResMgr",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../mgrs/BattlePlayMgr": "BattlePlayMgr",
"../../../mgrs/BundleMgr": "BundleMgr",
"../../../mgrs/SoundMgr": "SoundMgr",
"../../../models/RoleOtherInfo": "RoleOtherInfo",
"../../../utils/EvName": "EvName",
"../ancient/AncientActor": "AncientActor",
"../ancient/battleplayers/AncientAtkPlayer": "AncientAtkPlayer",
"../ancient/battleplayers/AncientBreathePlayer": "AncientBreathePlayer",
"../ancient/battleplayers/AncientEscPlayer": "AncientEscPlayer",
"../ancient/battleplayers/AncientPlayerBase": "AncientPlayerBase",
"../ancient/battleplayers/AncientSwitchPlayer": "AncientSwitchPlayer",
"../ancient/battleplayers/AncientUseItemPlayer": "AncientUseItemPlayer",
"../btcomps/ActorDir": "ActorDir",
"../btcomps/ActorStates": "ActorStates",
"../btcomps/Juggler": "Juggler",
"./ActiveFSceneBase": "ActiveFSceneBase",
"./FSceneBase": "FSceneBase"
} ],