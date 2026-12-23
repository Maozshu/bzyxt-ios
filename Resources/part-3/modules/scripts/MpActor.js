MpActor: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "aa4b1RYw6JO4qWG3T/o7+4Y", "MpActor");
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
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MpActor = void 0;
var a = t("../../../battlesystem/utils/WeaponTypes"), s = t("../../../core/events/CustomEvent"), l = t("../../../gameconfigs/CFMgr"), c = t("../../../gameconfigs/LangMgr"), p = t("../../../mgrs/BattlePlayMgr"), h = t("../../../mgrs/SoundMgr"), u = t("../../../utils/EvName"), f = t("../../../utils/MadConst"), d = t("../../../utils/SFightUtils"), g = t("../../../utils/SpineUtils"), m = t("../actionplayers/BezierCurve"), y = t("../MpActorMediator"), v = t("../MpBattleUtils"), _ = t("../MPlayerState"), S = cc._decorator.ccclass, M = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.effectLayer = null;
e.gridShowLayer = null;
e.id = "";
e.hpMax = 0;
e.tmphpMax = 0;
e.mpMax = 0;
e.tmpmpMax = 0;
e.hp = 0;
e.sd = 0;
e.hpLmt = 0;
e.mp = 0;
e.em = 0;
e.gridX = 0;
e.gridY = 0;
e.x = 0;
e.y = 0;
e.front = !1;
e._initFront = !1;
e.isHuman = !1;
e.type = 0;
e.team = 0;
e.actorName = "";
e.dmgReceived = 0;
e.skin = "";
e.hairID = 0;
e.unarmed = 0;
e.defaultSkData = null;
e.unarmedSkData = null;
e.scaleConst = f.madConst.MP_AVATAR_SCALE;
e.playerInfo = null;
e.sex = 0;
e.bottomLayer = null;
e.dmg = 0;
e.btPanel = null;
e.weapToSkinData = null;
e.weaponskinId = 0;
e.partnerId = 0;
e.partnerSkillId = 0;
e.isPartner = !1;
e.partner2Id = 0;
e.atlas = null;
e.textures = null;
e.textureNames = null;
e.skeletonStr = "";
e.bundle = null;
e.efBundle = null;
e.mediator = null;
e.hpLmtBar = null;
e.hpBar = null;
e.sdBar = null;
e.mpBar = null;
e.statusContainer = null;
e.topLayer = null;
e.floatLayer = null;
e.skeleton = null;
e.skeletonB = null;
e.nameLabel = null;
e.signLabel = null;
e.readyLabel = null;
e.effIconContainer = null;
e.bubblePanel = null;
e.deadSprite = null;
e.fashion = null;
e.fashionSkData = null;
e.fashionBSkData = null;
e.fashionB = null;
e.weaponID = 0;
e.entityPartner = null;
e.hashIndex = 1;
e._state = -1;
e.hitState = 0;
e.skDataDic = {};
e.completeCb = [ null, null ];
e.effectDic = {};
e.efArmatures = [];
e.iconNodes = [];
e.numIcon = 0;
e.helperV1 = cc.v3();
e.helperV2 = cc.v3();
e.pt = cc.v2();
e.deadSf = null;
e.tmpEfChanged = !1;
e.chUnarmedIdle = !1;
e.funx = null;
e.funy = null;
e.effectDisplayed = new Set();
e.animIndex = 0;
e.showLabels = [];
e.triangleType = -1;
e.triangleTypes = {
no: 0,
acute: 1,
right: 2,
obtuse: 3
};
e.fashionBpos = cc.v3();
e.skillMap = null;
return e;
}
e.prototype.start = function() {
var t = null;
switch (this.sex) {
case 1:
t = "2015_1";
break;

case 4:
t = "13066_4";
break;

case 5:
t = "13011_5";
break;

case 6:
t = "13011_6";
break;

case 7:
t = "13066_7";
break;

case 8:
t = "13066_8";
break;

default:
t = "2015";
}
var e = cc.assetManager.getBundle("colorRes").get("npcs/" + t, cc.SpriteFrame);
e.addRef();
this.deadSprite.spriteFrame = e;
this.deadSf = e;
};
e.prototype.onLoad = function() {
var t = this, e = this;
this.bundle = cc.assetManager.getBundle("mpbattleres");
this.efBundle = cc.assetManager.getBundle("btstefs");
this.mediator = this.getComponent(y.MpActorMediator);
this.hpLmtBar = this.mediator.hpLmtBar;
this.hpBar = this.mediator.hpBar;
this.sdBar = this.mediator.sdBar;
this.mpBar = this.mediator.mpBar;
this.statusContainer = this.mediator.statusContainer;
this.bottomLayer = this.mediator.bottomLayer;
this.topLayer = this.mediator.topLayer;
this.floatLayer = this.mediator.floatLayer;
this.skeleton = this.mediator.skeleton;
this.skeletonB = this.mediator.skeletonB;
this.nameLabel = this.mediator.nameLabel;
this.signLabel = this.mediator.signLabel;
this.readyLabel = this.mediator.readyLabel;
this.effIconContainer = this.mediator.effIconContainer;
this.bubblePanel = this.mediator.bubblePanel;
this.deadSprite = this.mediator.deadSprite;
this.fashion = this.mediator.fashion;
this.fashionB = this.mediator.fashionB;
this.fashionBpos = this.fashionB.position;
this.skeleton.setEventListener(function(t, o) {
var i = o.data.name;
if ("zhen" === i) e.node.dispatchEvent(new s.CustomEvent(u.EvName.SHAKE_SCREEN, !0)); else {
var n = i.indexOf("_"), r = i.lastIndexOf("_");
if ("sfx" === i.substring(0, n)) {
var a = i.substring(n + 1, r);
h.SoundMgr.playEffect(a);
} else {
var l = new s.CustomEvent(u.EvName.SK_ACTION_EVENT, !0);
l.data = i;
e.node.dispatchEvent(l);
}
}
});
this.skeleton.setCompleteListener(function(t) {
if (e.state !== _.MPlayerState.IDLE && e.state !== _.MPlayerState.DEAD && e.state !== _.MPlayerState.DAZUO && t.animation.name === e.completeCb[0] && e.completeCb[1]) {
e.completeCb[1]();
e.completeCb[0] = null;
e.completeCb[1] = null;
}
});
this.schedule(function() {
var e = t.showLabels.pop();
e && e.length > 0 && t.createLabel(e[0], e[1]);
}, .15);
};
e.prototype.onDestroy = function() {
this.unarmedSkData && this.unarmedSkData.destroy();
this.defaultSkData.destroy();
for (var t in this.skDataDic) this.skDataDic[t].destroy();
this.deadSf && this.deadSf.decRef();
this.fashionSkData && this.fashionSkData.decRef();
this.fashionBSkData && this.fashionBSkData.decRef();
};
e.prototype.update = function() {
if (this.tmpEfChanged) {
this.tmpEfChanged = !1;
this.clearEffectDisplays();
var t = [];
if (this.effectDic.hasOwnProperty(this.id)) {
var e = this.effectDic[this.id];
t = t.concat(e);
}
for (var o in this.effectDic) o != this.id && (t = t.concat(this.effectDic[o]));
t.length > 0 && this.addEfDisplays(t);
}
if (this.chUnarmedIdle) {
this.chUnarmedIdle = !1;
this.state == _.MPlayerState.IDLE && this.setIdleAnim();
}
var i = this.skeleton.findBone("tou"), n = 0;
this.isPartner && (n += 80);
if (i) {
this.helperV1.x = i.worldX;
this.helperV1.y = i.worldY;
this.helperV1.z = 0;
this.skeleton.node.convertToWorldSpaceAR(this.helperV1, this.helperV2);
var r = this.node.convertToNodeSpaceAR(this.helperV2, this.helperV1);
this.statusContainer.setPosition(r.x, r.y + 70 + n);
this.nameLabel.node.setPosition(this.statusContainer.position.x, this.statusContainer.position.y + 40);
this.signLabel.node.setPosition(this.statusContainer.position.x, this.statusContainer.position.y + 75);
var a = .5 * -this.hpLmtBar.getPosWidth();
this.hpLmtBar.node.x = this.hpBar.node.x = this.mpBar.node.x = this.sdBar.node.x = a;
}
for (var s = 0; s < this.efArmatures.length; ++s) {
var l = this.efArmatures[s], c = this.skeleton.findBone(l.bone);
if (c) {
this.helperV1.x = c.worldX;
this.helperV1.y = c.worldY;
this.helperV1.z = 0;
this.skeleton.node.convertToWorldSpaceAR(this.helperV1, this.helperV2);
r = this.topLayer.convertToNodeSpaceAR(this.helperV2, this.helperV1);
if ([ 3598, 3580, 3580, 3597 ].indexOf(Number(l.efID)) < 0) {
[ 3575, 3603 ].indexOf(Number(l.efID)) >= 0 && (r.y = r.y - 30);
l.a.setPosition(r.x, r.y + n);
}
}
}
};
e.prototype.hitTest = function(t) {
this.node.convertToNodeSpaceAR(t, this.helperV1);
var e = cc.rect(-25, 0, 50, 100);
this.pt.x = this.helperV1.x;
this.pt.y = this.helperV1.y;
return e.contains(this.pt);
};
e.prototype.floatLabel = function(t, e) {
void 0 === e && (e = new cc.Color(0, 0, 0, 255));
this.showLabels.push([ t, e ]);
};
e.prototype.createLabel = function(t, e) {
void 0 === e && (e = new cc.Color(0, 0, 0, 255));
var o = new cc.Node();
o.setPosition(0, 180);
var i = o.addComponent(cc.Label);
o.color = e;
i.fontSize = 20;
i.string = t;
var n = o.addComponent(cc.LabelOutline);
n.color = new cc.Color(255, 255, 255, 255);
n.width = 2;
(0, cc.tween)(o).by(1, {
position: cc.v3(0, 30)
}).call(function() {
o.destroy();
}).start();
this.floatLayer.addChild(o);
};
e.prototype.bubbleUpLabel = function(t, e, o, i) {
var n = this;
if ("" == t) return Promise.resolve();
this.bubblePanel.node.active = !0;
return this.bubblePanel.playAction(t, e, o, i).then(function() {
n.bubblePanel.node.active = !1;
});
};
e.prototype.updateStatus = function(t, e, o, i, n) {
void 0 === n && (n = !0);
var r = t - this.hp;
this.btPanel.is238Buff[this.id] && (r = o - this.mp);
var a = Math.floor(Math.abs(r));
this.dmg = r;
0 != a && this.floatLabel((r < 0 ? "-" : "+") + a.toString(), r < 0 ? new cc.Color(255, 0, 0, 255) : new cc.Color(0, 255, 0, 255));
var s = i - this.sd;
Math.floor(Math.abs(s)) && this.sd > 0 && i > 0 && this.floatLabel(c.getText("6003068"), new cc.Color(0, 255, 0, 255));
if (n) if (this.btPanel.is238Buff[this.id]) {
this.scrollHp(o);
this.scrollSd(i);
this.scrollMp(o);
} else {
this.scrollHp(t);
this.scrollHpLmt(e);
this.scrollSd(i);
this.scrollMp(o);
} else if (this.btPanel.is238Buff[this.id]) {
this.setHp(o);
this.setSd(i);
this.setMp(o);
} else {
this.setHp(t);
this.setSd(i);
this.setHpLmt(e);
this.setMp(o);
}
r < 0 && (this.dmgReceived += a);
};
e.prototype.reset = function() {
var t = v.MpBattleUtils.toPixels(this.gridX, this.gridY);
this.node.setPosition(t.x, t.y);
this.setFront(this._initFront);
};
e.prototype.warCry = function(t, e, o, i) {
var n = "";
if (i) {
var r = l.getItem(i, "item");
n = c.getText(r.Name) + "!";
} else {
var a = l.getItem(t, "skill"), s = l.getItem(e, "feat");
0 != s.Name ? n = c.getText(s.Name) + (a.Type1 >= 3 ? "!!" : o + " *!") : console.log("=========招式名称========", t, e, s.Name);
}
return this.bubbleUpLabel(n, .6, 0, !1);
};
e.prototype.atk = function(t, e, o) {
void 0 === o && (o = null);
var i = [];
2040 == t && (o = null);
if (o && o.length > 0) for (var n = 0; n < o.length; n++) {
var r = this.btPanel.getActorDic()[o[n]];
i.push(r.atk(t, e));
}
this.state = _.MPlayerState.ATK;
var a = l.getItem(e, "feat");
if (a && a.MAtkM.length > 0) {
var s = a.MAtkM[Math.floor(Math.random() * a.MAtkM.length)];
h.SoundMgr.playEffect(s);
}
console.log("==========atk========", t, e, a.ActId);
this.entityPartner && this.partnerSkillId != t && this.entityPartner.setActionData(1, t);
if ("0" === a.ActId) return Promise.resolve();
var c = this.playAnim(a.ActId);
++this.animIndex;
var p = this.animIndex, u = this, f = new Promise(function(t) {
u.completeCb[0] = c;
u.completeCb[1] = t;
}).then(function() {
p === u.animIndex && u.idle();
});
if (o && o.length > 0) {
i.push(f);
return Promise.all(i);
}
return f;
};
e.prototype.atkB = function(t, e, o) {
void 0 === o && (o = null);
var i = [];
this.state = _.MPlayerState.ATK;
2040 == t && 204002 == e && (e = 204003);
var n = l.getItem(e, "feat");
if (n.MAtkM.length > 0) {
var r = n.MAtkM[Math.floor(Math.random() * n.MAtkM.length)];
h.SoundMgr.playEffect(r);
}
console.log("==========atkB========", t, e, n.ActId);
if ("0" === n.ActId) return Promise.resolve();
var a = this.playAnim(n.ActId);
++this.animIndex;
var s = this.animIndex, c = this, p = new Promise(function(t) {
c.completeCb[0] = a;
c.completeCb[1] = t;
}).then(function() {
s === c.animIndex && c.idle();
});
if (o && o.length > 0) {
i.push(p);
return Promise.all(i);
}
return p;
};
e.prototype.hit = function(t, e, o) {
void 0 === o && (o = 0);
if (this.dead()) return Promise.resolve();
this.state = _.MPlayerState.HIT;
var i = l.getItem(e, "feat"), n = i.MHitM.length;
if (n > 0) {
var r = i.MHitM[Math.floor(Math.random() * n)];
h.SoundMgr.playEffect(r);
}
if (1 == o) return this.zhuixingHit(t, e);
if (3 == o) return Promise.resolve();
if ("0" === i.AtkAct) return Promise.resolve();
++this.animIndex;
var a = this.animIndex, s = this.playAnim(this.getHitName(i.AtkAct)), c = i.AtkEffect;
console.log("==========hit====AtkEffect====", t, e, i.AtkAct, c);
var p = null;
c && "0" != c && (p = this.createDisposableEffect(c));
var u = this;
return new Promise(function(t) {
u.completeCb[0] = s;
u.completeCb[1] = t;
}).then(function() {
return p;
}).then(function() {
a === u.animIndex && u.idle();
});
};
e.prototype.createDisposableEffect = function(t) {
var e = this;
return new Promise(function(o) {
var i = v.MpBattleUtils.createEffect(t, e.front);
e.node.addChild(i);
var n = i.getComponent(sp.Skeleton);
n.setCompleteListener(function() {
i.removeFromParent();
o();
});
n.setAnimation(0, v.MpBattleUtils.getEffAnimName(t, e.front, n), !1);
});
};
e.prototype.getHitName = function(t) {
var e = t;
3 == this.hitState ? e = "hitjifei" : 2 == this.hitState ? "hitjifei" == e ? this.hitState = 3 : e = "hitjitui" : this.hitState = "hitjitui" == e ? 2 : "hitjifei" == e ? 3 : 1;
return e;
};
e.prototype.parry = function() {
if (this.dead()) return Promise.resolve();
this.entityPartner && this.entityPartner.setActionData(2, 0);
this.state = _.MPlayerState.PARRY;
this.bubbleUpLabel(c.getText(7776010));
this.floatLabel(c.getText(20));
++this.animIndex;
var t = this.animIndex, e = this.playAnim("gedang"), o = this;
return new Promise(function(t) {
o.completeCb[0] = e;
o.completeCb[1] = t;
}).then(function() {
t === o.animIndex && o.idle();
});
};
e.prototype.dodge = function(t, e) {
if (this.dead()) return Promise.resolve();
var o = this;
this.state = _.MPlayerState.DODGE;
this.floatLabel(c.getText(47));
this.entityPartner && this.entityPartner.setActionData(3, 0);
if (!e) {
this.idle();
return Promise.resolve();
}
var i = l.getItem(e, "feat"), n = i.MoveEffect;
if (this.weapToSkinData) {
var r = l.getItem(this.weapToSkinData[t], "skillskin");
if (r) for (var a = 0; a < r.oldact_multi.length; a++) if (r.oldact_multi[a] == e && r.newact_multi.length > 0 && r.oldact_multi.length == r.newact_multi.length && r.newact_multi[a]) {
var s = l.getItem(r.newact_multi[a], "feat");
s && d.SFightUtils.hasEffect(s.MoveEffect + "/" + s.MoveEffect, "mpbattleres", sp.SkeletonData) && (n = s.MoveEffect);
break;
}
}
if ("0" != i.ActId) {
++this.animIndex;
var p = this.animIndex, h = this.playAnim(i.ActId), u = n;
u && "0" !== u && this.createDisposableEffect(u);
return new Promise(function(t) {
o.completeCb[0] = h;
o.completeCb[1] = t;
}).then(function() {
p === o.animIndex && o.idle();
});
}
};
e.prototype.resolveAction = function() {
if (this.dead()) return Promise.resolve();
this.state = _.MPlayerState.RESOLVE;
this.floatLabel(c.getText(6000265));
++this.animIndex;
var t = this.animIndex, e = this.playAnim("huajie"), o = this;
this.createDisposableEffect("Qhuajie");
return new Promise(function(t) {
o.completeCb[0] = e;
o.completeCb[1] = t;
}).then(function() {
t === o.animIndex && o.idle();
});
};
e.prototype.transferAction = function() {
if (this.dead()) return Promise.resolve();
this.state = _.MPlayerState.TRANSFER;
this.floatLabel(c.getText(3949));
++this.animIndex;
var t = this.animIndex, e = this.playAnim("yichu"), o = this, i = v.MpBattleUtils.createEffect("Qyichu", this.front);
this.node.addChild(i);
i.getComponent(sp.Skeleton).setAnimation(0, "1", !1);
return new Promise(function(t) {
o.completeCb[0] = e;
o.completeCb[1] = t;
}).then(function() {
if (t === o.animIndex) {
o.idle();
i.removeFromParent();
}
});
};
e.prototype.zhuixingHit = function(t, e) {
var o = this, i = new cc.Node(), n = new cc.Node();
i.setScale(.31, .31);
this.topLayer.addChild(i);
var r = i.addComponent(sp.Skeleton);
r.skeletonData = this.efBundle.get("suixing_atk/suixing_atk", sp.SkeletonData);
r.premultipliedAlpha = !1;
r.setAnimation(0, "1", !1);
var a = this.skeleton.findBone(this.getOldBone("zheng"));
if (a) {
this.helperV1.x = a.worldX;
this.helperV1.y = a.worldY;
this.helperV1.z = 0;
this.skeleton.node.convertToWorldSpaceAR(this.helperV1, this.helperV2);
var s = this.topLayer.convertToNodeSpaceAR(this.helperV2, this.helperV1);
i.setPosition(s.x, s.y);
}
return new Promise(function(t) {
r.setCompleteListener(function() {
i.removeFromParent();
t();
});
}).then(function() {
n.setScale(.31, .31);
o.topLayer.addChild(n);
var i = n.addComponent(sp.Skeleton);
i.skeletonData = o.efBundle.get("suixing_hit/suixing_hit", sp.SkeletonData);
i.premultipliedAlpha = !1;
i.setAnimation(0, "1", !1);
var r = o.skeleton.findBone(o.getOldBone("zheng"));
if (r) {
o.helperV1.x = r.worldX;
o.helperV1.y = r.worldY;
o.helperV1.z = 0;
o.skeleton.node.convertToWorldSpaceAR(o.helperV1, o.helperV2);
var a = o.topLayer.convertToNodeSpaceAR(o.helperV2, o.helperV1);
n.setPosition(a.x, a.y);
}
i.setCompleteListener(function() {
n.removeFromParent();
});
return o.hit(t, e);
});
};
e.prototype.showallEffect = function(t) {
var e = l.getItem(t, "buff");
if (e && e.Neffect && "0" != e.Neffect) {
var o = new cc.Node();
o.setScale(.31, .31);
"bei" === e.Npoint ? this.bottomLayer.addChild(o) : this.topLayer.addChild(o);
var i = o.addComponent(sp.Skeleton);
i.skeletonData = this.efBundle.get(e.Neffect + "/" + e.Neffect, sp.SkeletonData);
i.premultipliedAlpha = !1;
var n = void 0;
for (var r in i.skeletonData.skeletonJson.animations) {
n = r;
break;
}
i.setAnimation(0, n, !1);
var a = this.skeleton.findBone(this.getOldBone(e.Npoint));
if (a) {
this.helperV1.x = a.worldX;
this.helperV1.y = a.worldY;
this.helperV1.z = 0;
this.skeleton.node.convertToWorldSpaceAR(this.helperV1, this.helperV2);
var s = this.topLayer.convertToNodeSpaceAR(this.helperV2, this.helperV1);
o.setPosition(s.x, s.y);
}
i.setCompleteListener(function() {
o.removeFromParent();
});
i.setEventListener(function(t, e) {
var o = e.data.name, i = o.indexOf("_"), n = o.lastIndexOf("_");
if ("sfx" === o.substring(0, i)) {
var r = o.substring(i + 1, n);
h.SoundMgr.playEffect(r);
}
});
}
};
e.prototype.counterAtk = function() {
this.bubbleUpLabel(c.getText(7776011));
};
e.prototype.escape = function(t) {
var e = this;
this.state = _.MPlayerState.ESCAPE;
this.bubbleUpLabel(c.getText(7776012));
var o = this.playAnim(t ? "taopao" : "taopaoshibai"), i = this, n = new Promise(function(t) {
i.completeCb[0] = o;
i.completeCb[1] = t;
}), r = this.nameLabel.node.active;
this.nameLabel.node.active = !1;
this.statusContainer.active = !1;
this.signLabel.node.active = !1;
for (var a = 0; a < this.efArmatures.length; ++a) this.efArmatures[a].a.active = !1;
return t ? n : n.then(function() {
e.nameLabel.node.active = r;
e.statusContainer.active = !0;
e.signLabel.node.active = !0;
for (var t = 0; t < e.efArmatures.length; ++t) e.efArmatures[t].a.active = !0;
i.idle();
});
};
e.prototype.idle = function(t) {
void 0 === t && (t = !1);
if (t || !this.dead() && this.state !== _.MPlayerState.IDLE) {
this.state = _.MPlayerState.IDLE;
this.hitState = 0;
this.setIdleAnim();
if (this.completeCb[1]) {
this.completeCb[1]();
this.completeCb[0] = null;
this.completeCb[1] = null;
}
this.fashion && (this.fashion.active = !0);
this.fashionB && (this.fashionB.active = !0);
}
};
e.prototype.breathe = function(t, e) {
this.state = _.MPlayerState.BREATHE;
this.bubbleUpLabel(c.getText(7776013));
this.scrollHp(t);
this.scrollMp(e);
this.setSkeletonData(this.defaultSkData);
++this.animIndex;
var o = this.animIndex, i = this.playAnim("juqi"), n = this;
return new Promise(function(t) {
n.completeCb[0] = i;
n.completeCb[1] = t;
}).then(function() {
o === n.animIndex && n.idle();
});
};
e.prototype.blink2SvrGrid = function(t) {
t.x = this.funx(t.x);
t.y = this.funy(t.y);
return this.blink(t);
};
e.prototype.switchPos = function(t) {
this.node.setPosition(t.x, t.y);
this.node.active = !1;
return Promise.resolve();
};
e.prototype.blink = function(t) {
this.state = _.MPlayerState.BLINK;
this.setSkeletonData(this.defaultSkData);
this.skeleton.setAnimation(0, this.front ? "atkA" : "atkB", !1);
this.completeCb[0] = null;
this.completeCb[1] = null;
var e = v.MpBattleUtils.toPixels(this.gridX, this.gridY), o = v.MpBattleUtils.toPixels(t.x, t.y), i = cc.Vec2.distance(e, o), n = Math.atan2(o.y - e.y, o.x - e.x) / Math.PI * 180, r = new cc.Node();
r.angle = n;
r.getScale(this.helperV1);
this.helperV1.x = .31 * i / 330;
this.helperV1.y = .31;
r.setScale(this.helperV1);
var a = r.addComponent(sp.Skeleton);
a.skeletonData = this.bundle.get("cy/cy", sp.SkeletonData);
a.premultipliedAlpha = !1;
this.node.addChild(r);
p.BattlePlayMgr.juggler.add(a);
var s = this;
return new Promise(function(t) {
a.setAnimation(0, "cy", !1);
a.setCompleteListener(function() {
p.BattlePlayMgr.juggler.removeByNode(r);
s.node.removeChild(r);
s.node.setPosition(o.x, o.y);
s.idle();
t();
});
});
};
e.prototype.castItem = function(t, e) {
if (!this.dead()) {
this.state = _.MPlayerState.CAST_ITEM;
this.playAnim("anqi");
}
this.completeCb[0] = null;
this.completeCb[1] = null;
this.bubbleUpLabel(c.getText(4721).replace(/\[1\]/, t.actorName));
var o = l.getItem(e, "item"), i = null;
2 == o.Effect ? i = "TZxueyao" : 3 == o.Effect ? i = "TZlanyao" : 6 != o.Effect && 23 != o.Effect && 25 != o.Effect && 80 != o.Effect || (i = "TZgongnengyao");
var n = v.MpBattleUtils.createEffect(i, this.front), r = t.node.getPosition();
r.y += 50;
var a = this.node.getPosition();
a.y += 50;
var s = cc.Vec2.distance(cc.v2(a.x, a.y), cc.v2(r.x, r.y)), p = n.addComponent(m.BezierCurve), h = r.x > a.x ? cc.v2(.05 * s, .8 * s) : cc.v2(.05 * s, -.8 * s), u = r.x > a.x ? cc.v2(.5 * s, .4 * s) : cc.v2(.5 * s, -.4 * s), f = Math.atan2(r.y - a.y, r.x - a.x) / Math.PI * 180, d = new cc.Node();
d.angle = f;
d.setPosition(a);
this.effectLayer.addChild(d);
d.addChild(n);
var g = n.getComponent(sp.Skeleton), y = v.MpBattleUtils.getEffAnimName(i, this.front, g);
g.setAnimation(0, y, !0);
++this.animIndex;
var S = this.animIndex, M = this;
return p.setCtrls(s, h, u, .25).then(function() {
d.destroy();
S === M.animIndex && M.idle();
});
};
e.prototype.useMedicine = function(t, e, o, i) {
this.state = _.MPlayerState.DRINK_POTION;
var n = l.getItem(t, "item");
this.bubbleUpLabel(c.getText(n.Name) + "!");
this.scrollHp(e);
this.scrollMp(i);
this.scrollHpLmt(o);
var r = "";
2 == n.Effect ? r = "Qhongqrs" : 3 == n.Effect ? r = "Qlanqrs" : 6 != n.Effect && 23 != n.Effect && 25 != n.Effect && 80 != n.Effect || (r = "QjinqiRS");
var a = v.MpBattleUtils.createEffect(r, this.front);
this.node.addChild(a);
var s = a.getComponent(sp.Skeleton);
s.setCompleteListener(function() {
a.removeFromParent();
});
s.setAnimation(0, v.MpBattleUtils.getEffAnimName(r, this.front, s), !1);
var p = this.playAnim("yao");
++this.animIndex;
var h = this.animIndex, u = this;
return new Promise(function(t) {
u.completeCb[0] = p;
u.completeCb[1] = t;
}).then(function() {
h === u.animIndex && u.idle();
});
};
e.prototype.setIdleAnim = function() {
var t = this.unarmed && this.unarmedSkData ? this.unarmedSkData : this.defaultSkData, e = this.front ? "standA" : "standB";
if (this.unarmed && this.unarmedSkData) {
var o = l.getItem(this.weaponID, "item"), i = 0;
o && (o.WeaponType == a.HIDDEN_WEAPON ? i = 1 : o.WeaponType == a.FIST && (i = 1));
this.hideWeapons(i);
}
this.setSkeletonData(t);
this.skeleton.findAnimation(e) || (e = this.skeleton.findAnimation("standA") ? "standA" : "standB");
this.skeleton.setAnimation(0, e, !0);
};
e.prototype.getActJson = function() {
return "";
};
e.prototype.newCopy = function(t) {
return JSON.parse(JSON.stringify(t.json));
};
e.prototype.createSkeletonData = function() {
return null;
};
e.prototype.playAnim = function(t, e) {
void 0 === e && (e = !1);
var o = t + "A", i = t + "B", n = this.front ? o : i, r = this.defaultSkData.skeletonJson;
r.animations[o] && !r.animations[i] ? n = o : !r.animations[o] && r.animations[i] && (n = i);
var a = null;
if (r.animations[n]) a = this.defaultSkData; else if (!(a = this.skDataDic[t])) {
var s = this.getActJson(t);
(a = this.createSkeletonData([ s ])).init();
this.skDataDic[t] = a;
}
this.setSkeletonData(a);
console.log("====playAnim===" + t + " " + n);
this.skeleton.setAnimation(0, n, e);
this.fashion && (this.fashion.active = !1);
this.fashionB && (this.fashionB.active = !1);
if (this.completeCb[1]) {
this.completeCb[1]();
this.completeCb[0] = null;
this.completeCb[1] = null;
}
return n;
};
e.prototype.addAnim = function(t) {
var e = t + "A", o = t + "B", i = this.defaultSkData.skeletonJson;
if (!i.animations[e] && !i.animations[o]) {
var n = this.skDataDic[t];
if (!n) {
console.log("====addAnim===" + t);
var r = this.getActJson(t);
n = this.createSkeletonData([ r ]);
this.skDataDic[t] = n;
}
}
};
e.prototype.setSkeletonData = function(t) {
if (this.skeleton.skeletonData != t) {
this.skeleton.skeletonData = t;
"" !== this.skin && this.skeleton.setSkin(this.skin);
}
};
e.prototype.getSkeletonData = function(t, e, o, i) {
t.skeleton.hash = this.id.toString() + "#" + this.hashIndex++;
var n = new sp.SkeletonData();
n.skeletonJson = t;
n.atlasText = e;
n.textures = o;
n.textureNames = i;
return n;
};
e.prototype.updateLiveStatus = function() {
this.setDead(this.hp <= 0);
};
e.prototype.setDead = function(t) {
if (t != this.dead()) {
this.hpMax = this.tmphpMax;
this.mpMax = this.tmpmpMax;
delete this.btPanel.is238Buff[this.id];
if (t) {
this.state = _.MPlayerState.DEAD;
this.clearEffectDisplays();
this.statusContainer.active = !1;
this.bottomLayer.active = !1;
this.topLayer.active = !1;
this.setSign("");
if (1 === this.type) this.playAnim("dazuo", !0); else {
this.skeleton.node.active = !1;
this.deadSprite.node.active = !0;
this.mediator.node.scaleX = 1;
this.mediator.node.scaleY = 1;
this.bubblePanel.scale = 1;
}
} else {
this.idle(!0);
this.skeleton.node.active = !0;
this.statusContainer.active = !0;
this.bottomLayer.active = !0;
this.topLayer.active = !0;
this.deadSprite.node.active = !1;
}
}
};
e.prototype.resetLive = function() {
this.idle(!0);
this.skeleton.node.active = !0;
this.statusContainer.active = !0;
this.bottomLayer.active = !0;
this.topLayer.active = !0;
this.deadSprite.node.active = !1;
};
e.prototype.addEfDisplays = function(t) {
var e = !1, o = !1, i = !1;
if (t) {
t.sort(function(t, e) {
return 3530 == t ? -1 : 3530 == e ? 1 : 3532 == t ? -1 : 3532 == e ? 1 : 3534 == t ? -1 : 3534 == e ? 1 : 0;
});
for (var n = 0; n < t.length; ++n) {
var r = t[n], a = l.getItem(r, "buff");
a.icon && "0" != a.icon && this.addEfIcon(a.icon);
if (a.ShowEff && a.Neffect && "0" != a.Neffect && !this.effectDisplayed.has(a.Neffect)) {
if (227 == a.Effect) continue;
238 == a.Effect && (e = !0);
281 == a.Effect && (i = !0);
222 == a.Effect && (o = !0);
var s = new cc.Node();
if ([ 3598, 3581, 3580, 3597 ].indexOf(Number(r)) >= 0) {
var c = this.gridShowLayer.getComponent("ShowGrid");
s.setScale(a.buffscale[0] / 100, a.buffscale[1] / 100);
[ 3598, 3581 ].indexOf(Number(r)) >= 0 ? c.showEffect(s, [ this.x, this.y, this.id ], !0) : c.showEffect(s, [ this.x, this.y, this.id ], !1);
} else {
s.setScale(.31, .31);
"bei" === a.Npoint ? this.bottomLayer.addChild(s) : this.topLayer.addChild(s);
}
var p = s.addComponent(sp.Skeleton);
p.premultipliedAlpha = !1;
p.skeletonData = this.efBundle.get(a.Neffect + "/" + a.Neffect, sp.SkeletonData);
if (p.skeletonData) if (3027 == r) p.setAnimation(0, "1", !1); else if (a.animation && "" != a.animation) p.setAnimation(0, a.animation, !0); else {
var h = void 0;
for (var u in p.skeletonData.skeletonJson.animations) {
h = u;
break;
}
p.setAnimation(0, h, !0);
} else console.log("=====多人没有特效的buff======efID=========", r, a.Neffect);
this.effectDisplayed.add(a.Neffect);
this.efArmatures.push({
bone: this.getOldBone(a.Npoint),
a: s,
efID: r
});
}
}
this.effIconContainer.getPosition(this.helperV1);
this.helperV1.x = 9 * -this.numIcon + 9;
this.effIconContainer.setPosition(this.helperV1);
}
if (!e && !i) {
this.btPanel.mediator.removeDisabledBtn(3);
this.btPanel.mediator.removeDisabledBtn(4);
this.btPanel.mediator.removeDisabledBtn(7);
}
o || this.btPanel.mediator.removeDisabledBtn(8);
};
e.prototype.getOldBone = function(t) {
return "tou1_2" === t ? "tou" : "zhongxin2" === t ? "qian" : "wuqi1" === t || "wuqi2" === t ? "wuqi" : "zheng" === t ? "shen" : "guadian_03" === t ? "boold" : t;
};
e.prototype.addEfIcon = function(t) {
if (this.numIcon < 6) {
var e = this.bundle.get("others/effectIcons", cc.SpriteAtlas);
(n = new cc.Node()).addComponent(cc.Sprite).spriteFrame = e.getSpriteFrame(t);
var o = n.getScale(this.helperV1);
o.x = o.y = 1.5;
n.setScale(o);
this.effIconContainer.addChild(n);
++this.numIcon;
this.iconNodes.push(n);
}
for (var i = 0; i < this.iconNodes.length; i++) {
var n;
if (n = this.iconNodes[i]) {
var r = n.getPosition(this.helperV1);
r.x = 18 * i;
n.setPosition(r);
}
}
};
e.prototype.clearEffectDisplays = function() {
for (var t = 0; t < this.efArmatures.length; ++t) this.efArmatures[t].a.removeFromParent();
this.effIconContainer.removeAllChildren();
this.iconNodes = [];
this.bottomLayer.removeAllChildren();
this.topLayer.removeAllChildren();
this.efArmatures = [];
this.effectDisplayed = new Set();
this.numIcon = 0;
};
e.prototype.addEffect = function(t, e) {
this.effectDic.hasOwnProperty(e) || (this.effectDic[e] = []);
this.effectDic[e].push(t);
var o = l.getItem(t, "buff");
if (16 == o.Effect) {
var i = this.unarmed;
++this.unarmed;
0 == i && (this.chUnarmedIdle = !0);
}
var n = "1";
o.animation && "" != o.animation && (n = o.animation);
this.tmpEfChanged = !0;
if (o.FullScreen && "" !== o.FullScreen && "0" !== o.FullScreen) {
var r = new s.CustomEvent(u.EvName.FULLSCREEN_EFFECT, !0);
r.data = [ o.FullScreen, n, t ];
this.node.dispatchEvent(r);
}
};
e.prototype.hasEffect = function(t) {
for (var e in this.effectDic) for (var o = this.effectDic[e], i = 0; i < o.length; ++i) if (o[i] == t) return !0;
return !1;
};
e.prototype.hasEffectType = function(t) {
for (var e in this.effectDic) for (var o = this.effectDic[e], i = 0; i < o.length; ++i) if (l.getItem(o[i], "buff").Effect == t) return !0;
return !1;
};
e.prototype.removeEffect = function(t, e) {
if (this.effectDic.hasOwnProperty(e)) {
var o = this.effectDic[e].indexOf(t);
if (o >= 0) {
this.effectDic[e].splice(o, 1);
var i = l.getItem(t, "buff");
if (16 == i.Effect) {
--this.unarmed;
0 == this.unarmed && (this.chUnarmedIdle = !0);
}
this.tmpEfChanged = !0;
if (i.FullScreen && "" !== i.FullScreen && "0" !== i.FullScreen) {
var n = new s.CustomEvent(u.EvName.FULLSCREEN_EFFECT_REMOVE, !0);
n.data = i.FullScreen;
this.node.dispatchEvent(n);
}
}
}
};
e.prototype.initFront = function(t) {
this._initFront = t;
this.setFront(t);
};
e.prototype.setFront = function(t) {
this.front = t;
this.skeleton.node.getScale(this.helperV1);
this.helperV1.x = this.front ? this.scaleConst : -this.scaleConst;
this.skeleton.node.setScale(this.helperV1);
this.fashionB && this.fashionB.setSiblingIndex(this.front ? 2 : 4);
};
e.prototype.setXYFun = function(t, e) {
this.funx = t;
this.funy = e;
};
e.prototype.setGrid = function(t, e) {
this.x = t;
this.y = e;
this.gridX = this.funx(t);
this.gridY = this.funy(e);
var o = v.MpBattleUtils.toPixels(this.gridX, this.gridY);
this.node.setPosition(o.x, o.y);
};
e.prototype.initHealth = function(t, e) {
this.hpMax = t;
this.mpMax = e;
this.tmphpMax = t;
this.tmpmpMax = e;
};
e.prototype.setHp = function(t) {
this.hp = t;
this.hpBar.setValue(t / this.hpMax);
};
e.prototype.setSd = function(t) {
this.sd = t;
this.sdBar.setValue(t / this.hpMax);
};
e.prototype.setHpLmt = function(t) {
this.hpLmt = t;
this.hpLmtBar.setValue(t / this.hpMax);
};
e.prototype.setMp = function(t) {
this.mp = t;
this.mpBar.setValue(t / this.mpMax);
};
e.prototype.scrollHp = function(t) {
this.hp = t;
this.hpBar.scrollTo(t / this.hpMax);
};
e.prototype.scrollSd = function(t) {
this.sd = t;
this.sdBar.scrollTo(t / this.hpMax);
};
e.prototype.scrollHpLmt = function(t) {
this.hpLmt = t;
this.hpLmtBar.scrollTo(t / this.hpMax);
};
e.prototype.scrollMp = function(t) {
this.mp = t;
this.mpBar.scrollTo(t / this.mpMax);
};
e.prototype.setMine = function() {
this.nameLabel.fontSize = 20;
var t = this.nameLabel.getComponent(cc.LabelOutline);
t.width = 2;
t.color = new cc.Color(0, 255, 0, 255);
};
e.prototype.setSign = function(t) {
this.signLabel.string = t;
};
e.prototype.showName = function() {
this.nameLabel.node.active = !0;
this.nameLabel.string = this.actorName;
};
e.prototype.showReady = function(t) {
this.readyLabel.node.active = t;
};
e.prototype.dead = function() {
return this.state === _.MPlayerState.DEAD || this.state === _.MPlayerState.DAZUO;
};
Object.defineProperty(e.prototype, "state", {
get: function() {
return this._state;
},
set: function(t) {
this._state = t;
var e = this.state == _.MPlayerState.IDLE || this.state == _.MPlayerState.HIT;
this.statusContainer.active = e;
},
enumerable: !1,
configurable: !0
});
e.prototype.hideWeapons = function(t) {
var e, o, i, n;
e = o = i = n = 1;
t < 3 && (e = 0);
1 === t ? (o = i = 0, e = 1) : 0 === t && (o = i = n = 0);
var r = this.weaponID ? this.weaponID + "_wuqi" : null;
this.changeAttAlpha("wuqi3", r, e);
this.changeAttAlpha("wuqi2", r, o);
this.changeAttAlpha("wuqi2_1", r, i);
this.changeAttAlpha("1001_wuqi3", r, n);
this.changeAttAlpha("1514_wuqi02", r, e);
};
e.prototype.changeAttAlpha = function(t, e, o) {
var i = this.unarmedSkData.getRuntimeData(), n = i.findSkin("default"), r = i.findSlotIndex(t), a = n.getAttachment(r, e);
if (a) {
var s = a.color;
s && (s.a = o);
}
};
e.prototype.setFashionAnim = function() {
var t = this;
if (this.fashion && this.playerInfo) {
var e = Number(this.skin), o = 100;
27e3 != e && 27001 != e && e > 1e4 && (o = 1e3);
if (Number(this.hairID) == e - o) {
var i = 1 !== this.sex ? "boy/" : "girl/", n = l.getItem(e, "fashionall");
if (n) {
var r = n.effect;
if (r && "0" != r) {
var a = r.split("|");
if (a.length > 0) for (var s = 0; s < a.length; s++) {
var c = "effect/" + i + a[s].split(",")[1];
this.fashion.active = !0;
g.SpineUtils.setSkeletonData(this.fashion, c, function() {
t.fashion.getComponent(sp.Skeleton).setAnimation(0, "long_stand", !0);
t.fashionSkData = t.fashion.getComponent(sp.Skeleton).skeletonData;
}, cc.assetManager.getBundle("fashion"));
}
} else this.fashion.active = !1;
}
} else this.fashion.active = !1;
}
};
e.prototype.addFashionBAnim = function(t) {
var e = this;
this.fashion && (this.fashionB.active = !1);
if (!(t <= 0)) {
var o = l.getItem(t, "Cosmetic");
if (o) {
var i = "effect/" + (1 !== this.sex ? "boy/" : "girl/") + o.res;
this.fashionB.active = !0;
var n = this.fashionB.getComponent(sp.Skeleton);
g.SpineUtils.setSkeletonData(this.fashionB, i, function() {
n.setAnimation(0, o.spbattle, !0);
e.fashionBSkData = n.skeletonData;
}, cc.assetManager.getBundle("fashion"));
if (o.location && o.location.length > 0) {
this.fashionB.x = this.fashionBpos.x + o.location[0];
this.fashionB.y = this.fashionBpos.y + o.location[1];
}
}
}
};
e.prototype.changePartner = function(t) {
if (this.entityPartner && t) {
this.entityPartner.partnerSkillCD = t.partnerCd;
this.entityPartner.probability = t.probability;
}
};
return r([ S ], e);
}(cc.Component);
o.MpActor = M;
cc._RF.pop();
}, {
"../../../battlesystem/utils/WeaponTypes": "WeaponTypes",
"../../../core/events/CustomEvent": "CustomEvent",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../mgrs/BattlePlayMgr": "BattlePlayMgr",
"../../../mgrs/SoundMgr": "SoundMgr",
"../../../utils/EvName": "EvName",
"../../../utils/MadConst": "MadConst",
"../../../utils/SFightUtils": "SFightUtils",
"../../../utils/SpineUtils": "SpineUtils",
"../MPlayerState": "MPlayerState",
"../MpActorMediator": "MpActorMediator",
"../MpBattleUtils": "MpBattleUtils",
"../actionplayers/BezierCurve": "BezierCurve"
} ],