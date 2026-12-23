FightScene: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "524336e9eBJ+o6NQRA7ebmN", "FightScene");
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
o.FightScene = void 0;
var l = t("../../../gameconfigs/CFMgr"), c = t("../../../battlesystem/Flags"), p = t("../../../core/events/MessageCenter"), h = t("../../../mgrs/BattlePlayMgr"), u = t("../../../mgrs/BundleMgr"), f = t("../../../mgrs/FadeawayMgr"), d = t("../../../utils/EvName"), g = t("../battleplayers/BreatheCtrlr"), m = t("../battleplayers/EscCtrlr"), y = t("../battleplayers/NAtkPlayerCtrler"), v = t("../battleplayers/UltPlayerCtrler"), _ = t("../battleplayers/UseItemCtrlr"), S = t("../btcomps/ActorDir"), M = t("../btcomps/BattleActor"), I = t("../btcomps/FSCamera"), E = t("../btcomps/Juggler"), T = t("../FSSettings"), b = t("../btcomps/Wall"), C = t("./ScrollingBg"), A = t("../../../utils/SFightUtils"), k = t("../../../mgrs/SoundMgr"), N = t("../../../mgrs/GameSettings"), R = t("./FSceneBase"), D = t("./ActiveFSceneBase"), P = t("../battleplayers/PlayerCtrlerBase"), O = t("./DanceMgr"), B = t("./FightSceneState"), w = t("../btcomps/ActorStates"), L = t("../../../models/RoleOtherInfo"), U = t("../battleplayers/SwitchCtrlr"), x = t("../../../core/resmgr/ResMgr"), F = cc._decorator, H = F.ccclass, j = F.property, G = function(t) {
n(e, t);
function e() {
var e = t.call(this) || this;
e.frontWidth = 0;
e.playerContainer = null;
e.physicsLayer = null;
e.partnerContainer = null;
e.player1Sc = null;
e.player2Sc = null;
e.juggler = null;
e.started = !1;
e.scrollingBgs = [];
e._danceMgr = new O.DanceMgr();
e._sceneState = new B.FightSceneState();
e._fullScreenEffectLayer = new cc.Node();
e.colorbaise = !1;
e.waitA = null;
e.waitB = null;
e.bg = null;
e.sceneType = R.BtSceneType.ANIMATED;
return e;
}
Object.defineProperty(e.prototype, "isPlaying", {
get: function() {
return this._isPlaying;
},
set: function(t) {
if (t !== this._isPlaying) {
this._isPlaying = t;
this._isPlaying ? this._danceMgr.stop() : this._danceMgr.start();
}
},
enumerable: !1,
configurable: !0
});
e.prototype.onLoad = function() {
var t = this, e = cc.director.getCollisionManager();
e.enabled = !0;
e.enabledDebugDraw = !1;
e.enabledDrawBoundingBox = !1;
this.node.addChild(this._fullScreenEffectLayer);
this.bg = new cc.Node();
var o = this.bg.addComponent(cc.Sprite);
o.sizeMode = cc.Sprite.SizeMode.CUSTOM;
o.type = cc.Sprite.Type.SLICED;
o.spriteFrame = x.ResMgr.commonAtlas.getSpriteFrame("bg_x");
this.bg.setContentSize(cc.size(1200, 1900));
this.bg.opacity = 120;
this.bg.color = cc.color(0, 0, 0);
this.node.addChild(this.bg);
this.bg.active = !1;
this.partnerContainer = this.node.getChildByName("partner");
var i = this.getComponent(cc.AudioSource);
if (i) {
i.volume = N.default.musicVolume;
this._danceMgr.audioSource = i;
}
T.FSSettings.reset();
T.FSSettings.mapWidth = this.frontWidth;
var n = u.default.prefabs.get("battle/BattleActor", cc.Prefab);
this.player1 = cc.instantiate(n);
this.player2 = cc.instantiate(n);
this.playerContainer.addChild(this.player1);
this.playerContainer.addChild(this.player2);
var r = cc.assetManager.getBundle("singlebattle"), a = new f.FadeawayMgr();
a.layer = this.playerContainer;
h.BattlePlayMgr.fadeawayMgr = a;
h.BattlePlayMgr.juggler = this.juggler = new E.Juggler();
h.BattlePlayMgr.fscene = this;
var s = this.player1.getComponent(M.BattleActor);
s.sceneState = this._sceneState;
this.player1Sc = s;
this.player1Sc.setMark(0);
this.juggler.add(s.skeleton);
this.juggler.addObjectToStep(s);
var l = this.player2.getComponent(M.BattleActor);
l.sceneState = this._sceneState;
this.player2Sc = l;
this.player2Sc.setMark(1);
this.juggler.add(l.skeleton);
this.juggler.addObjectToStep(l);
this._danceMgr.ba1 = this.player1Sc;
this._danceMgr.ba2 = this.player2Sc;
this._danceMgr.start();
p.MessageCenter.on(d.EvName.DISPLAY_DMG, function(e, o) {
t.getPlayer(o.id).floatDmg(-o.dmg);
}, this);
p.MessageCenter.on(d.EvName.DISPLAY_SD_DMG, function(e, o) {
t.getPlayer(o.id).floatSdDmg();
}, this);
for (var c = this.physicsLayer.children, g = 0; g < c.length; ++g) {
var m = c[g], y = m.getComponent(b.Wall);
if (y) {
var v = m.getComponent(cc.BoxCollider);
switch (y.type) {
case b.WallType.Left:
T.FSSettings.left = m.getPosition().x + .5 * v.size.width + v.offset.x;
break;

case b.WallType.Right:
T.FSSettings.right = m.getPosition().x - .5 * v.size.width + v.offset.x;
break;

case b.WallType.Top:
T.FSSettings.top = m.getPosition().y - .5 * v.size.height + v.offset.y;
break;

default:
T.FSSettings.bottom = m.getPosition().y + .5 * v.size.height + v.offset.y;
}
}
}
c = this.node.children;
for (g = 0; g < c.length; ++g) {
var _ = c[g].getComponent(C.ScrollingBg);
_ && this.scrollingBgs.push(_);
}
this.node.on(d.EvName.SHAKE_SCREEN, function(e) {
t.fsCamera.y = 0;
var o = e.data;
if ("zhenUP" === o) {
var i = .1 / t.juggler.finalSpeed;
(a = cc.tween)(t.fsCamera).by(i, {
y: -20
}).by(i, {
y: 20
}).by(i, {
y: -10
}).by(i, {
y: 10
}).start();
} else if ("zhenLR" === o) {
i = .1 / t.juggler.finalSpeed;
(a = cc.tween)(t.fsCamera).by(i, {
x: 20
}).by(i, {
x: -20
}).by(i, {
x: 10
}).start();
} else {
for (var n = o.substring(4).split("_"), r = parseInt(n[3]), a = cc.tween(t.fsCamera), s = parseInt(n[2]); s > 0; s -= r) if ("UP" == n[0]) {
a.by(n[1], {
y: s
});
a.by(n[1], {
y: -s
});
} else {
a.by(n[1], {
x: s
});
a.by(n[1], {
x: -s
});
}
a.start();
cc.log("触发震屏事件\n事件名：" + o + "  方向：" + ("UP" == n[0] ? "垂直" : "水平") + "  半周期：" + n[1] + "  振幅：" + n[2] + "  衰减：" + n[3]);
}
}, this);
this.node.on(d.EvName.FIGHT_SCENE_EFFECT, function(e) {
if (0 == e.data.indexOf("whitescreen")) {
for (var o = "whitescreen_off" === e.data, i = 0; i < t.scrollingBgs.length; ++i) (n = t.scrollingBgs[i]).node !== t.playerContainer && n.node !== t.physicsLayer && (n.node.active = o);
t.partnerContainer.opacity = o ? 255 : 0;
} else if (0 == e.data.indexOf("blackscreen")) {
o = "blackscreen_on" === e.data;
t.partnerContainer.opacity = o ? 0 : 255;
t.colorbaise = o;
for (i = 0; i < t.scrollingBgs.length; ++i) {
var n;
if ((n = t.scrollingBgs[i]).node !== t.playerContainer && n.node !== t.physicsLayer) {
n.node.active = !0;
if (o) {
var r = u.default.common.get("shaders/backMaterial", cc.Material);
t.setBackBg(n.node, r);
} else {
r = cc.Material.getBuiltinMaterial("2d-sprite");
t.setBackBg(n.node, r);
}
}
}
}
});
p.MessageCenter.on(d.EvName.DISPLAY_PARTNER, function(e, o) {
if (2 == o.Type) {
var i = "blackscreen_on" === o.evtName;
t.bg.getComponent(cc.Sprite) && (t.bg.active = !!i);
t.partnerContainer.opacity = o.opacity;
t.playerContainer.opacity = o.opacity;
}
}, this);
var A = 1.5 * T.FSSettings.unitSize;
this.player1.setPosition(-A, T.FSSettings.bottom);
this.player1Sc.pos.x = -A;
this.player1Sc.pos.y = T.FSSettings.bottom;
this.player2.setPosition(A, T.FSSettings.bottom);
this.player2Sc.pos.x = A;
this.player2Sc.pos.y = T.FSSettings.bottom;
var k = r.get("shadow", cc.Prefab), R = cc.instantiate(k);
this.playerContainer.addChild(R);
R.setSiblingIndex(0);
R.setPosition(this.player1.getPosition());
this.player1Sc.shadow = R;
R = cc.instantiate(k);
this.playerContainer.addChild(R);
R.setPosition(this.player2.getPosition());
this.player2Sc.shadow = R;
R.setSiblingIndex(1);
var D = this.player1Sc;
D.entity = this.bs.entityA;
D.setup(this.bs.entityBs.length > 0 ? this.bs.entityBs : [ this.bs.entityB ]);
D.setDirection(S.ActorDir.RIGHT);
D.idle();
(D = this.player2Sc).entity = this.bs.entityB;
D.setup(this.bs.entityAs.length > 0 ? this.bs.entityAs : [ this.bs.entityA ]);
D.setDirection(S.ActorDir.LEFT);
D.idle();
this.fsCamera = new I.FSCamera(this.scrollingBgs, this.player1, this.player2);
this.juggler.addObjectToStep(this.fsCamera);
this._danceMgr.fSCamera = this.fsCamera;
this.setPartner();
this.initWaitingMembers();
};
e.prototype.setBackBg = function(t, e) {
for (var o = 0; o < t.children.length; o++) {
var i = t.children[o];
if (i) {
var n = i.getComponent(cc.Sprite);
if (n) {
n.setMaterial(0, e);
this.setBackBg(i, e);
} else this.setBackBg(i, e);
}
}
};
e.prototype.onDestroy = function() {
var t = this.getComponent(cc.AudioSource);
t && t.stop();
this.fsCamera.dispose();
cc.director.getCollisionManager().enabled = !1;
this.node.targetOff(this);
p.MessageCenter.removeAll(this);
if (h.BattlePlayMgr.juggler) {
h.BattlePlayMgr.juggler.dispose();
h.BattlePlayMgr.juggler = null;
}
this.juggler = null;
h.BattlePlayMgr.fadeawayMgr && (h.BattlePlayMgr.fadeawayMgr = null);
this._danceMgr.dispose();
this._danceMgr = null;
};
e.prototype.start = function() {
var t = this;
this.scheduleOnce(function() {
t.player1Sc.init();
t.player2Sc.init();
t.started = !0;
}, .017);
};
e.prototype.update = function(t) {
if (this.started) {
for (var e = this.player1Sc.stEfIDs.concat(this.player2Sc.stEfIDs), o = "", i = 0; i < e.length; ++i) {
var n = e[i], r = l.getItem(n, "buff");
r.FullScreen && "" !== r.FullScreen && "0" !== r.FullScreen && (o = r.FullScreen);
}
this._sceneState.sceneEffect = o;
this.juggler.update(t);
this._danceMgr.update(t);
if (this._sceneState.need2Change) {
this._sceneState.change();
var a = this._sceneState.sceneEffect;
if ("" === a) {
this._fullScreenEffectLayer.removeAllChildren(!0);
return;
}
var s = cc.assetManager.getBundle("btstefs"), c = new cc.Node();
this._fullScreenEffectLayer.addChild(c);
var p, h = c.addComponent(sp.Skeleton);
(p = this.colorbaise ? u.default.common.get("shaders/whiteMaterial", cc.Material) : cc.Material.getBuiltinMaterial("2d-spine")) && h.setMaterial(0, p);
var f = s.get(a + "/" + a, sp.SkeletonData);
h.skeletonData = f;
h.premultipliedAlpha = !1;
h.setAnimation(0, "1", !0);
}
}
};
e.prototype.resetNxtAttkerPos = function(t, e) {
var o = t.getComponent(M.BattleActor).phyObj.getComponent(cc.BoxCollider).size.width, i = T.FSSettings.unitSize, n = e.position.x;
e.position.x > t.position.x ? (n = t.position.x + 3 * i) + .5 * o > T.FSSettings.right && (n = t.position.x - 3 * i) : (n = t.position.x - 3 * i) - .5 * o < T.FSSettings.left && (n = t.position.x + 3 * i);
var r = e.getComponent(M.BattleActor);
return r.runTo(cc.v3(n, e.position.y, t.position.z)).then(function() {
A.SFightUtils.updateDir(e, t);
r.idle();
});
};
e.prototype.singleActionComplete = function(t) {
var e = 0, o = 0;
if (c.videoEnabled) {
e = t.bID;
o = t.hID;
}
e || (e = this.bs.attacker.battleID);
o || (o = this.bs.defender.battleID);
var i = this.getPlayer(e), n = this.getPlayer(o);
return !t || 2 !== t.type && 3 !== t.type ? Promise.resolve() : this.resetNxtAttkerPos(i.node, n.node);
};
e.prototype.finishingRound = function() {
var t = this;
if (this.actions.length <= 0) {
if (this.bs.over) {
this._danceMgr.enabled = !1;
if (this.bs.esced) return Promise.resolve();
var e = this.getPlayer(this.bs.finTarget), o = this.getTheOther(this.bs.finTarget), i = this.getPlayer(this.bs.attacker.battleID), n = this.getPlayer(this.bs.defender.battleID);
return this.resetNxtAttkerPos(n.node, i.node).then(function() {
t.resetNextPos();
var i = e.win(e.entity.evilness >= 0), n = o.lose();
e === t.player1Sc ? e.entity.evilness < 0 ? k.SoundMgr.playEffect("laugh" + (1 == e.entity.sex ? 0 : 1)) : k.SoundMgr.playEffect(1 == e.entity.sex ? "wingirl" : "winboy") : k.SoundMgr.playEffect("cry");
return Promise.all([ i, n ]).then(function() {});
});
}
var r = this.getPlayer(this.bs.attacker.battleID), a = this.getPlayer(this.bs.defender.battleID);
return this.resetNxtAttkerPos(a.node, r.node).then(function() {
if (r.aniCallBack) {
r.aniCallBack();
r.aniCallBack = null;
}
if (a.aniCallBack) {
a.aniCallBack();
a.aniCallBack = null;
}
});
}
return Promise.resolve();
};
e.prototype.createPlayer = function(t) {
var e = this.player1.getComponent(M.BattleActor), o = e.entity.battleID === t.bID ? this.player1 : this.player2, i = e.entity.battleID === t.bID ? this.player2 : this.player1;
if (c.videoEnabled) {
o = this.getPlayer(t.bID).node;
i = this.getPlayer(t.hID).node;
}
var n = t.fStartStatus;
if (n) {
n.ischangeMp = !0;
p.MessageCenter.dispatch(d.EvName.BATTLE_UPDATE_STATUS, n);
}
switch (t.type) {
case 0:
return new m.EscCtrlr(o, i, t, this.battlePanel);

case 1:
var r = t.skid;
return l.getItem(r, "skill").Type1 >= 3 ? new v.UltPlayerCtrler(o, i, t, this.battlePanel) : new y.NAtkPlayerCtrler(o, i, t, this.battlePanel);

case 2:
return new _.UseItemCtrlr(o, i, t, this.battlePanel);

case 3:
return new g.BreatheCtrlr(o, i, t, this.battlePanel);

case 6:
return new U.SwitchCtrlr(o, i, t, this.battlePanel, this);

default:
return new P.PlayerCtrlerBase(o, i, t, this.battlePanel);
}
};
e.prototype.getPlayer = function(t) {
if (this.waitA && (e = this.waitA.getComponent(M.BattleActor)).entity.battleID == t) return e;
if (this.waitB) {
var e;
if ((e = this.waitB.getComponent(M.BattleActor)).entity.battleID == t) return e;
}
return this.player1Sc.entity.battleID == t ? this.player1Sc : this.player2Sc;
};
e.prototype.getTheOther = function(t) {
return this.player1Sc.entity.battleID == t || this.waitA && this.waitA.getComponent(M.BattleActor).entity.battleID == t ? this.player2Sc : this.player1Sc;
};
e.prototype.rebirthPlayer1 = function() {
var t = this.player1Sc;
t.idle();
t.updateStatusEf([]);
t.disarmed = !1;
this.player2Sc.idle();
this._danceMgr.enabled = !0;
};
e.prototype.moveOffscreen = function() {
var t = this;
this._sceneState.reset();
this.isPlaying = !0;
var e = 6 * T.FSSettings.unitSize;
cc.director.getCollisionManager().enabled = !1;
this.started = !1;
return new Promise(function(o) {
t.player1Sc.esc(0).then(function() {
t.player1.setPosition(-2 * e, T.FSSettings.bottom);
t.player1Sc.pos.x = -2 * e;
t.player1Sc.pos.y = T.FSSettings.bottom;
o();
});
t.player2Sc.esc(0).then(function() {
t.player2.setPosition(2 * e, T.FSSettings.bottom);
t.player2Sc.pos.x = 2 * e;
t.player2Sc.pos.y = T.FSSettings.bottom;
});
});
};
e.prototype.moveInscreen = function() {
var t = this;
return new Promise(function(e) {
t.player1Sc.skeleton.clearTracks();
t.player1Sc.skeleton.invalidAnimationCache();
t.player2Sc.skeleton.clearTracks();
t.player2Sc.skeleton.invalidAnimationCache();
var o = t.bs.entityAs.length > 0 ? t.bs.entityAs : [ t.bs.entityA ], i = t.bs.entityBs.length > 0 ? t.bs.entityBs : [ t.bs.entityB ];
t.resetPlayer(t.player1Sc, t.bs.entityA, i, S.ActorDir.RIGHT);
t.resetPlayer(t.player2Sc, t.bs.entityB, o, S.ActorDir.LEFT);
t.scheduleOnce(function() {
t.player1Sc.init();
t.player1Sc.idle();
t.player2Sc.init();
t.player2Sc.idle();
}, .5);
t.scheduleOnce(function() {
t.started = !0;
cc.director.getCollisionManager().enabled = !0;
var o = 1.5 * T.FSSettings.unitSize;
t.player1Sc.shadow.active = !0;
t.player1Sc.runTo(cc.v3(-o, T.FSSettings.bottom)).then(function() {
t.isPlaying = !1;
e();
t.player1Sc.idle();
});
t.player2Sc.shadow.active = !0;
t.player2Sc.runTo(cc.v3(o, T.FSSettings.bottom)).then(function() {
t.player2Sc.idle();
});
if (t.bs.entityA.partnerId && t.partner1) {
var i = t.partner1.getComponent("PartnerActor");
t.player1Sc.entityPartner = i;
t.player2Sc.oppPartner = i;
}
if (t.bs.entityB.partnerId && t.partner2) {
i = t.partner2.getComponent("PartnerActor");
t.player2Sc.entityPartner = i;
t.player1Sc.oppPartner = i;
}
}, 3);
});
};
e.prototype.setPlaySpeed = function(t) {
if (h.BattlePlayMgr.juggler) {
this.player1Sc.state == w.ActorStates.IDLE ? h.BattlePlayMgr.juggler.speed = 1 : h.BattlePlayMgr.juggler.speed = t;
h.BattlePlayMgr.juggler.tempSpeed = t;
}
};
e.prototype.resetPlayer = function(t, e, o, i) {
t.clearAllEffects();
t.clearskeletonDataDic();
t.entity = e;
t.setup(o);
t.setDirection(i);
};
e.prototype.shapeshifting = function(t) {
var e = this;
return new Promise(function(o) {
if (t && e.player2Sc.entity != e.bs.entityB) {
var i = e.bs.entityAs.length > 0 ? e.bs.entityAs : [ e.bs.entityA ], n = e.bs.entityBs.length > 0 ? e.bs.entityBs : [ e.bs.entityB ];
e.bs.entityA.idles = e.bs.entityA.nextIdles;
e.bs.entityB.idles = e.bs.entityB.nextIdles;
e.player1Sc.skeleton.clearTracks();
e.player1Sc.skeleton.invalidAnimationCache();
e.player1Sc.clearskeletonDataDic();
e.player1Sc.entity = e.bs.entityA;
e.player1Sc.setup(n);
e.player1Sc.state = w.ActorStates.NONE;
e.player1Sc.idle();
e.player1Sc.init();
e.player2Sc.skeleton.clearTracks();
e.player2Sc.skeleton.invalidAnimationCache();
e.player2Sc.clearskeletonDataDic();
e.player2Sc.entity = e.bs.entityB;
e.player2Sc.setup(i);
e.player2Sc.state = w.ActorStates.NONE;
e.player2Sc.idle();
e.player2Sc.init();
delete e.bs.entityA.nextIdles;
delete e.bs.entityB.nextIdles;
o();
}
});
};
e.prototype.resetNextPos = function() {
t.prototype.resetNextPos.call(this);
if (this.bs.entityA.partnerId) {
var e = this.player1.x - 60;
if (this.player1Sc.getDirection() == S.ActorDir.LEFT) {
e = this.player1.x + 60;
this.partner1.getComponent("PartnerActor").setDirection(S.ActorDir.RIGHT);
}
this.partner1.setPosition(e, T.FSSettings.bottom + 40);
}
if (this.bs.entityB.partnerId) {
e = this.player2.x + 60;
if (this.player2Sc.getDirection() == S.ActorDir.RIGHT) {
e = this.player2.x - 60;
this.partner2.getComponent("PartnerActor").setDirection(S.ActorDir.LEFT);
}
this.partner2.setPosition(e, T.FSSettings.bottom + 40);
}
if (this.waitA) {
e = this.player1.x + 60;
this.player1Sc.getDirection() == S.ActorDir.LEFT && (e = this.player1.x - 60);
this.waitA.setPosition(e, T.FSSettings.bottom + 40);
this.waitA.getComponent(M.BattleActor).setDirection(this.player1Sc.getDirection());
}
if (this.waitB) {
e = this.player2.x - 60;
this.player2Sc.getDirection() == S.ActorDir.RIGHT && (e = this.player2.x + 60);
this.waitB.setPosition(e, T.FSSettings.bottom + 40);
this.waitB.getComponent(M.BattleActor).setDirection(this.player2Sc.getDirection());
}
};
e.prototype.setPartner = function() {
var t = L.RoleOtherInfo.changeInputWordStr(this.bs.entityA.name), e = this.bs.entityB.npcID ? this.bs.entityB.name : L.RoleOtherInfo.changeInputWordStr(this.bs.entityB.name);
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
this.partner1.setPosition(this.player1.x - 60, T.FSSettings.bottom + 40);
o.playerName1 = t;
o.playerName2 = e;
o.entityId = this.bs.entityA.battleID;
this.player1Sc.entityPartner = o;
this.player2Sc.oppPartner = o;
o.bgSkillType = 1;
o.setDirection(S.ActorDir.LEFT);
return;
}
var i = u.default.prefabs.get("battle/PartnerActor", cc.Prefab);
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
this.partner1.setPosition(this.player1.x - 60, T.FSSettings.bottom + 40);
this.player1Sc.entityPartner = r;
this.player2Sc.oppPartner = r;
r.bgSkillType = 1;
r.setDirection(S.ActorDir.LEFT);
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
this.partner2.setPosition(this.player2.x + 60, T.FSSettings.bottom + 40);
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
i = u.default.prefabs.get("battle/PartnerActor", cc.Prefab);
this.partner2 = cc.instantiate(i);
this.partnerContainer.addChild(this.partner2);
(r = this.partner2.addComponent("PartnerActor")).partnerId = this.bs.entityB.partnerId;
this.partner2.setPosition(this.player2.x + 60, T.FSSettings.bottom + 40);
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
}
};
e.prototype.initWaitingMembers = function() {
var t = this, e = this, o = function(o, i, n) {
for (var r = i.battleID, a = 0; a < o.length; a++) {
var s = o[a];
if (s.battleID != r) {
var l = u.default.prefabs.get("battle/BattleActor", cc.Prefab), c = cc.instantiate(l), p = (n ? t.player1 : t.player2).x, h = (n ? t.player1Sc : t.player2Sc).getDirection();
c.setPosition(h == S.ActorDir.RIGHT ? p + 60 : p - 60, T.FSSettings.bottom + 40);
e.partnerContainer.addChild(c);
n ? e.waitA = c : e.waitB = c;
var f = c.getComponent(M.BattleActor);
f.fighting = !1;
f.entity = s;
f.sceneState = e._sceneState;
f.setup(n ? e.bs.entityBs.length > 0 ? e.bs.entityBs : [ e.bs.entityB ] : e.bs.entityAs.length > 0 ? e.bs.entityAs : [ e.bs.entityA ]);
f.setDirection(n ? S.ActorDir.RIGHT : S.ActorDir.LEFT);
f.idle();
f.stepOffStage();
f.phyObj.sleep(!0);
e.juggler.add(f.skeleton);
e.juggler.addObjectToStep(f);
break;
}
}
};
o(this.bs.entityAs, this.bs.entityA, !0);
o(this.bs.entityBs, this.bs.entityB, !1);
};
e.prototype.switchPlayer = function(t, e) {
return a(this, void 0, void 0, function() {
var o, i, n, r, a, c, h, u, f, g;
return s(this, function(s) {
switch (s.label) {
case 0:
o = this.getPlayer(t).node;
i = this.getPlayer(e).node;
n = i.getComponent(M.BattleActor);
r = o.getComponent(M.BattleActor);
this._danceMgr.enabled = !n.entity.isPartner;
a = n.entity.isPartner ? n : r;
(c = l.getItem(a.entity.partner2Id, "Friend")) && p.MessageCenter.dispatch(d.EvName.DISPLAY_PARTNER, {
Type: 1,
path: "ui/FriendNpc/" + c.content + "_battle",
text: this.getSwitchPopStr(c.act, a.entity)
});
h = this.player1 == o;
o.removeFromParent(!1);
i.removeFromParent(!1);
u = o.getPosition();
f = i.getPosition();
this.partnerContainer.addChild(o);
this.playerContainer.addChild(i);
o.setPosition(f);
i.setPosition(u);
if (h) {
g = this.player1Sc.shadow;
this.player1Sc.fighting = !1;
this.player1 = i;
this.player1Sc = n;
this.player1Sc.shadow = g;
this.player1Sc.fighting = !0;
this.fsCamera.switch1(this.player1);
this.waitA = o;
} else {
g = this.player2Sc.shadow;
this.player2Sc.fighting = !1;
this.player2 = i;
this.player2Sc = n;
this.player2Sc.shadow = g;
this.player2Sc.fighting = !0;
this.fsCamera.switch2(this.player2);
this.waitB = o;
}
n.setDirection(r.getDirection());
o.getComponent(M.BattleActor).phyObj.sleep(!0);
i.getComponent(M.BattleActor).phyObj.sleep(!1);
this.player1Sc.idle();
this.player2Sc.idle();
n.stepOnStage();
r.stepOffStage();
this.setPartner();
return [ 4, this.showFadeawayMask() ];

case 1:
s.sent();
return [ 2 ];
}
});
});
};
r([ j({
type: cc.Integer,
tooltip: "地图宽"
}) ], e.prototype, "frontWidth", void 0);
r([ j(cc.Node) ], e.prototype, "playerContainer", void 0);
r([ j(cc.Node) ], e.prototype, "physicsLayer", void 0);
return r([ H ], e);
}(D.ActiveFSceneBase);
o.FightScene = G;
cc._RF.pop();
}, {
"../../../battlesystem/Flags": "Flags",
"../../../core/events/MessageCenter": "MessageCenter",
"../../../core/resmgr/ResMgr": "ResMgr",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../mgrs/BattlePlayMgr": "BattlePlayMgr",
"../../../mgrs/BundleMgr": "BundleMgr",
"../../../mgrs/FadeawayMgr": "FadeawayMgr",
"../../../mgrs/GameSettings": "GameSettings",
"../../../mgrs/SoundMgr": "SoundMgr",
"../../../models/RoleOtherInfo": "RoleOtherInfo",
"../../../utils/EvName": "EvName",
"../../../utils/SFightUtils": "SFightUtils",
"../FSSettings": "FSSettings",
"../battleplayers/BreatheCtrlr": "BreatheCtrlr",
"../battleplayers/EscCtrlr": "EscCtrlr",
"../battleplayers/NAtkPlayerCtrler": "NAtkPlayerCtrler",
"../battleplayers/PlayerCtrlerBase": "PlayerCtrlerBase",
"../battleplayers/SwitchCtrlr": "SwitchCtrlr",
"../battleplayers/UltPlayerCtrler": "UltPlayerCtrler",
"../battleplayers/UseItemCtrlr": "UseItemCtrlr",
"../btcomps/ActorDir": "ActorDir",
"../btcomps/ActorStates": "ActorStates",
"../btcomps/BattleActor": "BattleActor",
"../btcomps/FSCamera": "FSCamera",
"../btcomps/Juggler": "Juggler",
"../btcomps/Wall": "Wall",
"./ActiveFSceneBase": "ActiveFSceneBase",
"./DanceMgr": "DanceMgr",
"./FSceneBase": "FSceneBase",
"./FightSceneState": "FightSceneState",
"./ScrollingBg": "ScrollingBg"
} ],