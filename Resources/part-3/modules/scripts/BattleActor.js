BattleActor: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "51c6bJX9axOZrKNxQxpEtWG", "BattleActor");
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
o.BattleActor = void 0;
var a = t("../../../gameconfigs/CFMgr"), s = t("../../../gameconfigs/LangMgr"), l = t("../../../utils/CryptoMgr"), c = t("../../../battlesystem/SkillTypes"), p = t("../../../battlesystem/utils/WeaponTypes"), h = t("../../../battlesystem/EquipmentType"), u = t("../../../mgrs/BattlePlayMgr"), f = t("../../../utils/EvName"), d = t("../../../utils/SFightUtils"), g = t("../FSSettings"), m = t("./ActorDir"), y = t("./ActorStates"), v = t("./FSPhyObj"), _ = t("../../../utils/MadUtilsTS"), S = t("../../../mgrs/SoundMgr"), M = t("./BattleSkData"), I = t("./SkeletonState"), E = t("./AtkSeriesMgr"), T = t("../../../core/events/CustomEvent"), b = t("./PShadow"), C = t("./actorresmgrs/BAResMgrFactory"), A = t("./utils/BattleSkAssembler"), k = t("../ancient/IBattleActor"), N = t("../../../utils/SpineUtils"), R = t("./utils/ColorChanger"), D = t("../../../mgrs/BundleMgr"), P = cc._decorator, O = P.ccclass, B = P.property, w = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nlSkeleton = null;
e.skeleton = null;
e.container = null;
e.bottomLayer = null;
e.topLayer = null;
e.phyObj = null;
e.mark = null;
e.markFrames = [];
e.caSign = null;
e.fashion = null;
e.fashionB = null;
e.shadow = null;
e.pos = cc.v3();
e.sceneState = null;
e.skeletonState = new I.SkeletonState();
e.stEfIDs = [];
e.animCompletCb = [ null, null ];
e._dir = m.ActorDir.RIGHT;
e._state = y.ActorStates.NONE;
e.hitState = 0;
e.unitSize = g.FSSettings.unitSize;
e.skeletonDataDic = {};
e.scale = .3;
e.alwaysFade = 0;
e.fadePeriod = .25;
e.time = 0;
e.effects = [];
e.stEffMap = new Map();
e.bundle = null;
e.efBundle = null;
e.weaponT = p.FIST;
e.numWeapons = 1;
e.atkSeriesMgr = new E.AtkSeriesMgr();
e.normalSkill = 0;
e.fistSkill = 0;
e.toUpdateIdleAnim = !1;
e.stEfChanged = !1;
e.specialAct = "";
e.resMgr = null;
e.markType = 0;
e.colorbaise = !1;
e.shakeOpen = !1;
e.showLabels = [];
e.aniCallBack = null;
e._fbSk = null;
e._fbbSk = null;
e.nlSkData = null;
e.fashionBpos = cc.v3();
e.isdotHit = !1;
e.fighting = !0;
e.partnerSkeleton = null;
return e;
}
e.prototype.updateStatusEf = function(t) {
this.stEfIDs = t;
this.stEfChanged = !0;
};
e.prototype.onLoad = function() {
var t = this;
this.bubblepanel = this.node.getChildByName("bubblepanel");
this.bundle = cc.assetManager.getBundle("singlebattle");
this.efBundle = cc.assetManager.getBundle("btstefs");
var e = this;
this.skeleton.setCompleteListener(function(o) {
if (e.state !== y.ActorStates.IDLE && e.state !== y.ActorStates.RUN) {
var i = o.animation.name;
if (e.state !== y.ActorStates.HIT || t.phyObj.ignorePhysics || t.phyObj.onTheFloor) {
t.node.emit(f.EvName.SINGLE_ANIM_COMPLETE, i);
if (i === e.animCompletCb[0] && e.animCompletCb[1]) {
e.animCompletCb[1]();
e.animCompletCb[0] = null;
e.animCompletCb[1] = null;
} else {
e.adjustPosition();
e.idle();
}
}
}
});
this.skeleton.setEventListener(function(e, o) {
var i = o.data.name;
if ("gobehind" === i) t.node.setSiblingIndex(2); else if ("gofront" === i) t.node.setSiblingIndex(3); else if ("baise_on" === i || "baise_off" === i) {
t.colorbaise = "baise_on" === i;
var n;
(n = t.colorbaise ? D.default.common.get("shaders/whiteMaterial", cc.Material) : cc.Material.getBuiltinMaterial("2d-spine")) && t.skeleton && t.skeleton.setMaterial(0, n);
} else if (t.shakeOpen && (i.includes("zhenUP") || i.includes("zhenLR"))) {
var r = new T.CustomEvent(f.EvName.SHAKE_SCREEN, !0);
r.data = i;
t.node.dispatchEvent(r);
} else if (i.indexOf("stop#") >= 0) {
var a = i.split("#");
u.BattlePlayMgr.juggler.slowDownForDuration(Number(a[1]), Number(a[2]));
} else if (i.indexOf("effect_") >= 0) {
var s = (a = i.split("_"))[1], l = a[2];
t.addEffect(s, "q" == a[3] ? t.topLayer : t.bottomLayer, l, e.animation.name);
} else if (i.indexOf("sfx_") >= 0) {
var c = i.substring(4);
S.SoundMgr.playEffect(c);
} else if (i.indexOf("phantom") >= 0) {
a = i.split("_");
var p = Number(a[1]);
u.BattlePlayMgr.fadeawayMgr.createFadeaway(t.skeleton.node, t.phyObj.node.getPosition(t.helperP), p);
} else if (i.indexOf("shot") >= 0) {
a = i.split("_"), p = Number(a[1]);
++t.alwaysFade;
u.BattlePlayMgr.juggler.delayCall(p).then(function() {
--t.alwaysFade;
});
} else if ("whitescreen_on" === i || "whitescreen_off" === i || "blackscreen_on" === i || "blackscreen_off" === i) {
var h = new T.CustomEvent(f.EvName.FIGHT_SCENE_EFFECT, !0);
h.data = i;
t.node.dispatchEvent(h);
} else if (i.indexOf("buff#") >= 0) {
var d = "on" === i.split("#")[1];
t.stEffMap.forEach(function(t) {
t.effect.active = d;
});
} else t.node.emit(f.EvName.SINGLE_ANIM_EVT, i);
});
this.node.on(f.EvName.OBJ_LANDED, function(e) {
e.stopPropagation();
if (t.fighting) {
var o = e.data;
t.shadow.parent.convertToNodeSpaceAR(o.middlePos, t.helperP);
var i = t.shadow.getComponent(b.PShadow);
i.left = t.helperP.x - o.halfW;
i.right = t.helperP.x + o.halfW;
i.updatePos(t.pos);
t.state !== y.ActorStates.HIT || t.phyObj.ignorePhysics || t.layDown();
}
}, this);
this.schedule(function() {
var e = t.showLabels.pop();
e && t.createLabel(e);
}, .15);
this.fashionBpos = this.fashionB.position;
this.partnerSkeleton = this.node.getChildByName("container").getChildByName("pAnim").getComponent(sp.Skeleton);
};
e.prototype.init = function() {
for (var t in this.skeletonDataDic) this.skeletonDataDic[t].skeletonData.getRuntimeData();
this.node.active = !0;
};
e.prototype.addEffect = function(t, e, o, i, n) {
var r = this;
void 0 === i && (i = "");
void 0 === n && (n = !0);
var a = new cc.Node(), s = a.addComponent(sp.Skeleton), l = this.bundle.get("tx/" + t + "/" + t, sp.SkeletonData), c = cc.v3();
a.getScale(c);
c.x = this.scale;
c.y = this.scale;
a.setScale(c);
s.premultipliedAlpha = !1;
e.addChild(a);
var p;
(p = this.colorbaise ? D.default.common.get("shaders/whiteMaterial", cc.Material) : cc.Material.getBuiltinMaterial("2d-spine")) && s && s.setMaterial(0, p);
s.skeletonData = l;
s.setAnimation(0, "1", !1);
this.effects.push({
effect: a,
bone: o,
animName: i
});
u.BattlePlayMgr.juggler.add(s);
s.setEventListener(function(t, e) {
var o = e.data.name;
if (o.indexOf("sfx_") >= 0) {
var i = o.substring(4);
S.SoundMgr.playEffect(i);
}
});
s.setCompleteListener(function() {
if (n) {
for (var e = 0; e < r.effects.length; ++e) if (r.effects[e].effect == a) {
r.effects.splice(e, 1);
break;
}
u.BattlePlayMgr.juggler.removeByNode(a);
a.removeFromParent();
} else cc.log(t + " doesn't need clean.");
});
};
e.prototype.clearAllEffects = function() {
for (var t = this.effects.length - 1; t >= 0; --t) {
var e = this.effects[t].effect;
u.BattlePlayMgr.juggler.removeByNode(e);
e.removeFromParent();
this.effects.splice(t, 1);
}
};
e.prototype.clearEffectsByAnimName = function(t) {
for (var e = this.effects.length - 1; e >= 0; --e) {
var o = this.effects[e];
if (o.animName === t) {
o.effect.removeFromParent();
this.effects.splice(e, 1);
}
}
};
e.prototype.update = function() {
var t = this;
if (this.stEfChanged) {
this.stEfChanged = !1;
this.stEffMap.forEach(function(t) {
t.active = !1;
});
for (var e = "", o = "", i = "", n = "", r = null, s = 0, l = 0; l < this.stEfIDs.length; ++l) {
var c = this.stEfIDs[l], p = a.getItem(c, "buff");
if (p.Nact && "0" !== p.Nact && "" !== p.Nact && p.actnum > s) {
e = p.Nact;
s = p.actnum;
}
var h = p.Neffect;
if (h && "" !== h && "0" != h) {
var f = this.stEffMap.get(h);
if (f) f.active = !0; else {
var d = new cc.Node();
d.setScale(this.scale, this.scale);
"bei" === p.Npoint ? this.bottomLayer.addChild(d) : this.topLayer.addChild(d);
var g = d.addComponent(sp.Skeleton);
g.skeletonData = this.efBundle.get(h + "/" + h, sp.SkeletonData);
g.premultipliedAlpha = !1;
g.effectType = 1;
3027 == c ? g.setAnimation(0, "1", !1) : g.setAnimation(0, "1", !0);
this.stEffMap.set(h, {
effect: d,
bone: p.Npoint,
active: !0
});
u.BattlePlayMgr.juggler.add(g);
}
}
p.skin && "" !== p.skin && "0" !== p.skin && (o = p.skin);
p.head && "" !== p.head && "0" !== p.head && (i = p.head);
p.face && "" !== p.face && "0" !== p.face && (n = p.face);
p.SkinColour && "" !== p.SkinColour && "0" !== p.SkinColour && (r = p.SkinColour);
}
var m = r ? cc.color(r) : null;
null != this.skeletonState.skinColor && null == m && (this.getComponent(R.ColorChanger).target.color = cc.color(255, 255, 255, 255));
this.skeletonState.skinColor = m;
this.stEffMap.forEach(function(t, e, o) {
if (!t.active) {
var i = t.effect;
u.BattlePlayMgr.juggler.removeByNode(i);
i.removeFromParent();
o.delete(e);
}
});
if (o != this.skeletonState.customBody) {
this.skeletonState.customBody = o;
this.toUpdateIdleAnim = !0;
}
if (i != this.skeletonState.customHead) {
this.skeletonState.customHead = i;
this.toUpdateIdleAnim = !0;
}
if (n != this.skeletonState.customFace) {
this.skeletonState.customFace = n;
this.toUpdateIdleAnim = !0;
}
if (this.specialAct !== e) {
this.specialAct = e;
this.toUpdateIdleAnim = !0;
}
}
if (this.toUpdateIdleAnim) {
this.toUpdateIdleAnim = !1;
this.state === y.ActorStates.IDLE && this.updateIdleAnim();
}
var v = this.skeleton.findSlot("zheng"), _ = v && v.color ? Math.floor(255 * v.color.a) : 255, S = this.effects.length;
for (l = 0; l < S; ++l) {
var M = this.effects[l];
this.updateEffectPos(M);
}
this.stEffMap.forEach(function(e) {
t.updateEffectPos(e, _);
});
};
e.prototype.updateEffectPos = function(t, e) {
void 0 === e && (e = 255);
var o = this.skeleton.findBone(t.bone);
if (o) {
this.helperP.x = o.worldX;
this.helperP.y = o.worldY;
this.skeleton.node.convertToWorldSpaceAR(this.helperP, this.helperP2);
var i = t.effect;
i.parent.convertToNodeSpaceAR(this.helperP2, this.helperP);
i.setPosition(this.helperP.x, this.helperP.y);
var n = i.getComponent(sp.Skeleton);
n.node.opacity !== e && (n.node.opacity = e);
}
};
e.prototype.floatDmg = function(t) {
this.showLabels.push(t);
};
e.prototype.createLabel = function(t) {
var e = new cc.Node();
e.setPosition(0, 230);
this.node.addChild(e);
var o = e.addComponent(cc.Label);
o.node.color = t > 0 ? new cc.Color(0, 255, 0, 255) : new cc.Color(255, 0, 0, 255);
o.fontSize = 25;
o.string = (t > 0 ? "+" : "") + Math.round(t);
var i = cc.tween;
i(e).parallel(i().to(1, {
opacity: 0
}), i().by(1, {
position: cc.v3(0, 50)
})).call(function() {
e.removeFromParent();
}).start();
};
e.prototype.floatSdDmg = function() {
var t = new cc.Node();
t.setPosition(0, 230);
this.node.addChild(t);
var e = t.addComponent(cc.Label);
e.node.color = new cc.Color(255, 0, 0, 255);
e.fontSize = 25;
e.string = s.getText("6003068");
var o = cc.tween;
o(t).parallel(o().to(1, {
opacity: 0
}), o().by(1, {
position: cc.v3(0, 50)
})).call(function() {
t.removeFromParent();
}).start();
};
e.prototype.setMark = function(t) {
this.markType = t;
1 != t ? this.mark.spriteFrame = this.markFrames[t] : this.mark.node.active = !1;
};
e.prototype.adjustPosition = function() {
var t = this.skeleton.findBone("zhongxin2");
if (t) {
this.pos.x = t.worldX;
this.pos.y = t.worldY;
var e = this.skeleton.node.convertToWorldSpaceAR(this.pos, this.helperP);
this.node.parent.convertToNodeSpaceAR(e, this.pos);
this.node.setPosition(this.pos.x, this.pos.y);
this.phyObj.node.setPosition(0, 0);
this.mark.node.setPosition(0, 230);
this.stEffMap.forEach(function(t) {
"zhongxin2" === t.bone && t.effect.setPosition(0, 0);
});
}
};
e.prototype.onDestroy = function() {
this.node.targetOff(this);
for (var t in this.skeletonDataDic) this.skeletonDataDic[t].destroy();
this.skeletonDataDic = null;
this._fbSk && this._fbSk.decRef();
this._fbbSk && this._fbbSk.decRef();
this.nlSkData && this.nlSkData.decRef();
this.nlSkData = null;
this._fbSk = null;
this._fbbSk = null;
};
e.prototype.step = function(t) {
var e = this.skeleton.findBone("zhongxin2");
if (this.fighting && e) {
this.pos.x = e.worldX;
this.pos.y = e.worldY;
var o = this.skeleton.node.convertToWorldSpaceAR(this.pos, this.helperP), i = this.node.convertToNodeSpaceAR(o, this.pos);
this.phyObj.node.setPosition(i.x, i.y);
this.mark.node.setPosition(i.x, i.y + 220);
this.node.parent.convertToNodeSpaceAR(o, this.pos);
this.shadow.getPosition(this.helperP2);
this.helperP2.x = this.pos.x;
this.shadow.getComponent(b.PShadow).updatePos(this.helperP2);
var n = this.skeleton.findSlot("zheng"), r = n && n.color ? Math.floor(255 * n.color.a) : 255;
if (255 === r) if (this.helperP2.x !== this.pos.x) r = 0; else {
var a = this.pos.y - this.helperP2.y;
a >= 0 && (r = 255 - a / 200 * 255) < 0 && (r = 0);
}
this.shadow.opacity = r;
}
if (this.state === y.ActorStates.HIT && 1 === this.hitState && this.phyObj.vy <= 0) {
this.hitState = 2;
this.feedSkData(this.skeletonDataDic.hit, !0);
this.skeleton.setAnimation(0, "hit_off", !1);
}
if (this.alwaysFade) {
this.time += t;
if (this.time >= this.fadePeriod) {
u.BattlePlayMgr.fadeawayMgr.createFadeaway(this.skeleton.node, this.phyObj.node.getPosition(this.helperP));
this.time = 0;
}
}
this.phyObj.step(t);
};
e.prototype.layDown = function() {
if (this.state !== y.ActorStates.LAY_DOWN) {
this.state = y.ActorStates.LAY_DOWN;
this.feedSkData(this.skeletonDataDic.hit, !0);
this.skeleton.setAnimation(0, "hit_fall", !1);
this.animCompletCb[0] = "hit_fall";
}
};
e.prototype.playAnim = function(t, e) {
void 0 === e && (e = !0);
u.BattlePlayMgr.juggler.speed = u.BattlePlayMgr.juggler.tempSpeed;
cc.log("animName: " + t + " id " + this.id);
this.nlSkeleton.node.active = !1;
this.fashion && (this.fashion.active = !1);
this.fashionB && (this.fashionB.active = !1);
this.clearAllEffects();
this.skeleton.setAnimation(0, t, !1);
this.animCompletCb[0] = t;
var o = this;
return new Promise(function(t) {
o.animCompletCb[1] = function() {
if (e) {
o.adjustPosition();
o.idle();
}
t();
};
});
};
e.prototype.selectAnimIndex = function(t, e) {
var o = e.skeletonJson, i = [];
o.animations[t] && i.push(t);
for (var n = 1, r = null; o.animations[r = t + "0" + n++]; ) i.push(r);
return Math.floor(i.length * Math.random()) + 1;
};
e.prototype.getSpecialParryOrCAIndex = function(t, e, o, i) {
void 0 === o && (o = !0);
var n = a.getItem(e, "skill"), r = a.getItem(e, "ActconfigNew"), s = a.getItem(t, "skill"), l = d.SFightUtils.getBlockAndCAId(s.Type, n.Type), c = this.skeletonDataDic.hit, p = o ? (i || "0" === r.BlockID ? "CommonBlock" : r.BlockID) + "_" + l.k + "_A" : (i || "0" === r.AbackID ? "CommonAback" : r.AbackID) + "_" + l.k + "_A";
return this.selectAnimIndex(p, c);
};
e.prototype.setSkeletonNodeScaleX = function(t) {
var e = this.skeleton.node;
e.getScale(this.helperP);
this.helperP.x = t;
e.setScale(this.helperP);
};
e.prototype.feedSkData = function(t, e) {
void 0 === e && (e = !1);
this.setSkeletonNodeScaleX(e ? -this.scale : this.scale);
t.feedSkeletonData(this.skeleton);
};
e.prototype.atk = function(t, e) {
this.partnerAct("attack");
var o = a.getItem(t, "skill");
this.entityPartner && o.Type1 >= 3 && this.entityPartner.setActionData(1, t);
return o.Type1 >= 3 ? this.atk2(t, e) : this.atk1(t, e);
};
e.prototype.atk1 = function(t, e) {
this.state = y.ActorStates.ATK;
this.phyObj.sleep(!0);
var o, i = a.getItem(t, "skill"), n = this.getWeaponType(i.Type), r = a.getItem(t, "ActconfigNew");
this.shakeOpen = r.zhenOpen > 0;
if (r.f) {
o = "atk_" + String(e);
var s = this.skeletonDataDic["nAtk_" + i.Type];
this.feedSkData(s);
} else {
var l = 0;
this.entity.skillID2NModelID[t] && (l = 1);
var c = r.BaseID[l];
s = this.skeletonDataDic["nAtk_" + i.Type];
this.feedSkData(s);
var p = "";
this.entity.skillID2MModelID[t] && 1097 == t && (p = ".1");
o = c + "0" + this.atkSeriesMgr.getNxtID(n) + p;
"259301" == String(e) ? o = c + "01" : "259302" == String(e) ? o = c + "02" : "259303" == String(e) ? o = c + "03" : "259304" == String(e) && (o = c + "04");
}
console.log("======atk1======", o, t, e, this.id);
return this.playAnim(o);
};
e.prototype.atk2 = function(t, e) {
this.state = y.ActorStates.ATK;
this.phyObj.sleep(!0);
var o = t;
if (this.entity && this.entity.hasOwnProperty("weapToSkinData")) {
var i = a.getItem(this.entity.weapToSkinData[t], "skillskin");
if (i && i.act) {
var n = a.getItem(i.act, "ActconfigNew"), r = a.getItem(t, "skill"), s = n.BaseID[0];
if ("Chiyao" === s || "eatchocolate" === s || 0 === r.Type) ; else {
(u = _.MadUtilsTS.getFeatSN(e, t)) > (f = n.BaseID).length && (u = f.length);
s = f[u - 1];
var l = d.SFightUtils.getFolder(t);
d.SFightUtils.hasEffect(l + s, "singlebattle", cc.JsonAsset) && (o = i.act);
}
}
}
var c = a.getItem(o, "ActconfigNew");
this.shakeOpen = c.zhenOpen > 0;
var p = a.getItem(t, "skill"), h = c.BaseID[0];
if ("Chiyao" === h || "eatchocolate" === h || 0 === p.Type) this.feedSkData(this.skeletonDataDic.common); else {
var u, f;
(u = _.MadUtilsTS.getFeatSN(e, t)) > (f = c.BaseID).length && (u = f.length);
h = f[u - 1];
208307 == e ? h = "208307_atk" : 208308 == e && (h = "208308_atk");
2566 == t && (h = this.entity.spll94state ? "255502_atk" : this.entity.spll95state ? "255501_atk" : "255503_atk");
2565 == t && (h = this.entity.spll94state ? "255502_atk" : "255503_atk");
this.feedSkData(this.skeletonDataDic["nAtk_" + p.Type]);
}
console.log("======atk2======", h, t, e, this.id);
return this.playAnim(h);
};
e.prototype.getAvailableSkill = function() {
return this.entity.skillTypeEquipped == c.HIDDEN_WEAPON ? this.normalSkill : this.disarmed ? this.fistSkill : this.normalSkill;
};
e.prototype.getModelID = function(t) {
return this.entity.skillID2NModelID.hasOwnProperty(t) ? this.entity.skillID2NModelID[t] : t;
};
e.prototype.showCASign = function() {
var t = this;
this.caSign.active = !0;
this.caSign.opacity = 255;
(0, cc.tween)(this.caSign).delay(1).to(.25, {
opacity: 0
}).call(function() {
t.caSign.active = !1;
}).start();
S.SoundMgr.playEffect("fanji");
};
e.prototype.prepareToDance = function() {
this.feedSkData(this.skeletonDataDic.common);
this.fashion && (this.fashion.active = !1);
this.fashionB && (this.fashionB.active = !1);
};
e.prototype.idle = function() {
this.partnerAct("stand", !0);
if (this.state !== y.ActorStates.IDLE) {
if (this.entityPartner) {
this.entityPartner.partnerSkillCD = this.entity.getSkillCDLeft(this.entityPartner.partnerSkillId);
this.entityPartner.probability = this.entity.addprobability;
}
this.hitState = 0;
this.fighting && this.phyObj.sleep(!1);
this.state = y.ActorStates.IDLE;
this.updateIdleAnim();
this.fashion && (this.fashion.active = !0);
if (this.fashionB) {
this.fashionB.active = !0;
this.fashionB.getScale(this.helperP);
this.helperP.x = Math.abs(this.helperP.x) * -this.getDirection();
this.fashionB.setScale(this.helperP);
}
var t = new T.CustomEvent(f.EvName.FIGHT_SCENE_EFFECT, !0);
t.data = "whitescreen_off";
this.node.dispatchEvent(t);
var e = new T.CustomEvent(f.EvName.FIGHT_SCENE_EFFECT, !0);
e.data = "blackscreen_off";
this.node.dispatchEvent(e);
}
};
e.prototype.updateIdleAnim = function() {
var t = this.specialAct;
if ("" !== t) {
this.feedSkData(this.skeletonDataDic.common);
this.skeleton.timeScale = 1;
this.skeleton.setAnimation(0, t, !0);
} else {
var e = this.getAvailableSkill(), o = a.getItem(e, "ActconfigNew"), i = this.getNormalSk();
this.feedSkData(i);
var n = 0;
this.entity.skillID2NModelID[e] && (n = 1);
this.skeleton.timeScale = 1;
this.skeleton.setAnimation(0, o.HoldID[n], !0);
}
};
Object.defineProperty(e.prototype, "ableToDance", {
get: function() {
return this.state === y.ActorStates.IDLE && "" === this.specialAct;
},
enumerable: !1,
configurable: !0
});
e.prototype.parry = function() {
this.entityPartner && this.entityPartner.setActionData(2, 0);
this.phyObj.sleep(!0);
this.state = y.ActorStates.PARRY;
this.feedSkData(this.getNormalSk());
return this.playAnim("Block");
};
e.prototype.resolveAction = function() {
this.phyObj.sleep(!0);
this.state = y.ActorStates.RESOLVE;
this.feedSkData(this.getNormalSk());
return this.playAnim("huajie");
};
e.prototype.transferAction = function() {
this.phyObj.sleep(!0);
this.state = y.ActorStates.TRANSFER;
this.feedSkData(this.skeletonDataDic["nAtk_" + c.NEIGONG]);
return this.playAnim("yichu");
};
e.prototype.specialParryB = function(t, e, o) {
this.entityPartner && this.entityPartner.setActionData(2, 0);
this.phyObj.sleep(!0);
this.state = y.ActorStates.PARRY;
var i = this.getAvailableSkill(), n = a.getItem(i, "skill"), r = a.getItem(t, "skill"), s = a.getItem(i, "ActconfigNew");
this.shakeOpen = s.zhenOpen > 0;
var l = d.SFightUtils.getBlockAndCAId(r.Type, n.Type);
this.feedSkData(this.getNormalSk());
var c = (o || "0" === s.BlockID ? "CommonBlock" : s.BlockID) + "_" + l.k + "_B0" + e;
return this.playAnim(c);
};
e.prototype.specialParryA = function(t, e, o, i) {
this.phyObj.sleep(!0);
this.state = y.ActorStates.ATK;
var n = t, r = a.getItem(n, "skill"), s = a.getItem(e, "skill"), l = a.getItem(e, "ActconfigNew");
this.shakeOpen = l.zhenOpen > 0;
var c = d.SFightUtils.getBlockAndCAId(r.Type, s.Type);
this.feedSkData(this.skeletonDataDic.hit, !0);
var p = (i || "0" === l.BlockID ? "CommonBlock" : l.BlockID) + "_" + c.k + "_A0" + o;
return this.playAnim(p);
};
e.prototype.specialCAB = function(t, e, o) {
this.phyObj.sleep(!0);
this.state = y.ActorStates.ATK;
var i = t, n = this.getAvailableSkill(), r = a.getItem(n, "skill"), s = a.getItem(n, "ActconfigNew");
this.shakeOpen = s.zhenOpen > 0;
var l = a.getItem(i, "skill"), c = d.SFightUtils.getBlockAndCAId(l.Type, r.Type);
this.feedSkData(this.getNormalSk());
var p = "";
if (this.entity.skillID2MModelID[n] && 1097 == n) {
o = !1;
p = ".1";
}
var h = (o || "0" === s.AbackID ? "CommonAback" : s.AbackID) + "_" + c.k + "_B0" + e + p;
return this.playAnim(h);
};
e.prototype.specialCAA = function(t, e, o, i) {
this.phyObj.sleep(!0);
this.state = y.ActorStates.HIT;
var n = t, r = a.getItem(e, "skill"), s = a.getItem(e, "ActconfigNew");
this.shakeOpen = s.zhenOpen > 0;
var l = a.getItem(n, "skill"), c = d.SFightUtils.getBlockAndCAId(l.Type, r.Type);
this.feedSkData(this.skeletonDataDic.hit, !0);
var p = (i || "0" === s.AbackID ? "CommonAback" : s.AbackID) + "_" + c.k + "_A0" + o;
return this.playAnim(p);
};
e.prototype.breathe = function() {
this.phyObj.sleep(!0);
this.state = y.ActorStates.BREATHE;
this.feedSkData(this.skeletonDataDic.common);
return this.playAnim("Xiqi");
};
e.prototype.useItem = function() {
this.phyObj.sleep(!0);
this.state = y.ActorStates.USE_ITEM;
this.feedSkData(this.skeletonDataDic.common);
return this.playAnim("Chiyao");
};
e.prototype.dotHit = function(t) {
var e = this;
void 0 === t && (t = "");
this.isdotHit = !0;
return this.hit("" == t ? "hit28" : t).then(function() {
e.idle();
e.isdotHit = !1;
});
};
e.prototype.zhuixingHit = function() {
var t = this, e = new cc.Node(), o = new cc.Node();
this.entity.zhuixingState = !1;
e.setScale(this.scale, this.scale);
this.topLayer.addChild(e);
var i = e.addComponent(sp.Skeleton);
i.skeletonData = this.efBundle.get("suixing_atk/suixing_atk", sp.SkeletonData);
i.premultipliedAlpha = !1;
i.setAnimation(0, "1", !1);
this.updateEffectPos({
effect: e,
bone: "qian_1"
}, 255);
return new Promise(function(t) {
i.setCompleteListener(function() {
e.removeFromParent();
t();
});
}).then(function() {
o.setScale(t.scale, t.scale);
t.topLayer.addChild(o);
var e = o.addComponent(sp.Skeleton);
e.skeletonData = t.efBundle.get("suixing_hit/suixing_hit", sp.SkeletonData);
e.premultipliedAlpha = !1;
e.setAnimation(0, "1", !1);
t.updateEffectPos({
effect: o,
bone: "qian_1"
}, 255);
e.setCompleteListener(function() {
o.removeFromParent();
});
return t.hit("hit24").then(function() {
t.idle();
});
});
};
e.prototype.hitUp = function(t, e) {
void 0 === e && (e = 0);
this.state = y.ActorStates.HIT;
this.hitState = 1;
this.phyObj.sleep(!1);
var o = 300 * Math.sqrt(0 === e ? 1 : e);
this.phyObj.vx = this._dir === m.ActorDir.RIGHT ? -o : o;
this.phyObj.vy = 600 * Math.sqrt(0 === e ? 1 : e);
this.feedSkData(this.skeletonDataDic.hit, !0);
return this.playAnim(t);
};
e.prototype.hit = function(t, e) {
void 0 === e && (e = 0);
this.partnerAct("hurt");
this.state = y.ActorStates.HIT;
this.hitState = 0;
this.phyObj.sleep(!0);
var o = this.staticHit();
if (o) {
if ([ "1985_hit", "1886_hit", "1957_hit", "1956_hit", "1140_hit", "2081_hit", "2085_hit", "2084_hit" ].indexOf(t) >= 0) {
this.feedSkData(this.skeletonDataDic.hit, !0);
return Promise.all([ this.pushBack(e), this.playAnim(t) ]).then(function() {
return o;
});
}
return o;
}
this.feedSkData(this.skeletonDataDic.hit, !0);
return Promise.all([ this.pushBack(e), this.playAnim(t) ]);
};
e.prototype.staticHit = function() {
for (var t = this, e = !1, o = 0, i = 0; i < this.stEfIDs.length; ++i) {
var n = this.stEfIDs[i], r = a.getItem(n, "buff");
if (r.hit) {
e = !0;
o = r.hit;
break;
}
}
return e ? new Promise(function(e) {
var i = cc.tween;
1 == o ? i(t.node).by(.1, {
position: cc.v3(50 * t._dir, 0, 0)
}).by(.1, {
position: cc.v3(50 * -t._dir, 0, 0)
}).call(function() {
e();
}).start() : i(t.node).by(.1, {
position: cc.v3(0, 50, 0)
}).by(.1, {
position: cc.v3(0, -50, 0)
}).call(function() {
e();
}).start();
}) : null;
};
e.prototype.pushBack = function(t) {
if (t >= 1.1) {
var e = (t - 1) * this.unitSize;
e > 1e3 && (e = 1e3);
var o = 1500 * (this._dir == m.ActorDir.RIGHT ? -1 : 1), i = e / 1500;
return u.BattlePlayMgr.juggler.moveNode4Duration(this.node, cc.v2(o, 0), i);
}
return Promise.resolve();
};
e.prototype.dodge = function() {
this.entityPartner && this.entityPartner.setActionData(3, 0);
this.phyObj.sleep(!0);
this.state = y.ActorStates.DODGE;
this.feedSkData(this.skeletonDataDic["nAtk_" + c.QINGONG]);
var t = this.entity.qingongSkillID, e = t;
if (this.entity && this.entity.hasOwnProperty("weapToSkinData")) {
var o = a.getItem(this.entity.weapToSkinData[t], "skillskin");
if (o && o.act) {
var i = a.getItem(o.act, "ActconfigNew").BaseID[0], n = d.SFightUtils.getFolder(t);
d.SFightUtils.hasEffect(n + i, "singlebattle", cc.JsonAsset) && (e = o.act);
}
}
var r = a.getItem(e, "ActconfigNew");
this.shakeOpen = r.zhenOpen > 0;
var s = r.BaseID[0];
return this.playAnim(s);
};
e.prototype.esc = function(t) {
var e = this;
this.phyObj.sleep(!0);
this.state = y.ActorStates.ESCAPE;
this.feedSkData(this.skeletonDataDic.common);
var o = "Taopao" + (0 == t ? "" : "_" + (1 == t ? "A" : "B"));
return this.playAnim(o, Boolean(t)).then(function() {
if (0 === t) {
e.node.active = !1;
e.shadow.active = !1;
}
});
};
e.prototype.win = function(t) {
this.entityPartner && this.entityPartner.setActionData(4, 1);
this.phyObj.sleep(!0);
this.state = y.ActorStates.WIN;
var e = 0 == this.entity.sex || 2 == this.entity.sex ? "Win_boy" : "Win_girl";
e += t ? "1" : "2";
this.feedSkData(this.skeletonDataDic.common);
return this.playAnim(e, !1);
};
e.prototype.lose = function() {
if (this.state == y.ActorStates.LAY_DOWN) return Promise.resolve();
this.entityPartner && this.entityPartner.setActionData(4, 0);
this.phyObj.sleep(!0);
this.state = y.ActorStates.LOST;
this.feedSkData(this.skeletonDataDic.common);
var t = 0 == this.entity.sex || 2 == this.entity.sex ? "Fail_boy1" : "Fail_girl1";
return this.playAnim(t, !1);
};
e.prototype.runTo = function(t) {
var e = this.node.getPosition(this.helperP2);
if (e.x == t.x && e.y == t.y) return Promise.resolve();
this.state = y.ActorStates.RUN;
this.feedSkData(this.getNormalSk());
var o = t.x - e.x, i = this._dir * o > 0 ? "Forward" : "Back";
this.skeleton.setAnimation(0, i, !0);
var n = cc.v2(e.x, e.y), r = cc.v2(t.x, t.y), a = cc.Vec2.distance(n, r) / 2e3;
return u.BattlePlayMgr.juggler.moveNode2Pos(this.node, r, a);
};
e.prototype.setDirection = function(t) {
if (t !== this._dir) {
var e = this.container.getScale(this.helperP);
e.x *= -1;
this.container.setScale(e);
}
this._dir = t;
};
e.prototype.getDirection = function() {
return this._dir;
};
e.prototype.getNormalSk = function() {
var t = a.getItem(this.normalSkill, "skill");
return this.skeletonDataDic["nAtk_" + (this.disarmed ? c.FIST : t.Type)];
};
e.prototype.setup = function(t) {
this.opp = t;
var e = new A.BattleSkAssembler();
e.atkSeriesMgr = this.atkSeriesMgr;
e.setupFor(this.entity, this.opp);
var o = e.skJsonDic;
for (var i in o) {
var n = o[i], r = !1;
for (var a in n.animations) {
r = !0;
"1915_hit" == a && this.weaponT == p.FIST && n.animations[a].hasOwnProperty("deform") && delete n.animations[a].deform;
}
if (r) if ("hit" === i || "common" === i) {
var s = this.resMgr.getBasicAtlases(this.weaponT, this.entity.attackSkillEquipped), l = this.resMgr.getBasicTextures(this.weaponT, this.entity.attackSkillEquipped), c = this.resMgr.getBasicTextureNames(this.weaponT, this.entity.attackSkillEquipped);
if ("hit" === i) {
s.push("tx/hittx_atlas");
l.push(this.bundle.get("tx/hittx"));
c.push("hittx.png");
} else {
s.push("tx/commontx_atlas");
l.push(this.bundle.get("tx/commontx"));
c.push("commontx.png");
}
var h = this.getSkeletonData(n, s, l, c);
this.skeletonDataDic[i] = h;
h.shouldHideWeapon = !0;
h.numWeapons = this.numWeapons;
} else if (i.indexOf("nAtk_") >= 0) {
var u = Number(i.split("_")[1]), f = this.getWeaponType(u);
s = this.resMgr.getBasicAtlases(f, this.entity.attackSkillEquipped), l = this.resMgr.getBasicTextures(f, this.entity.attackSkillEquipped), 
c = this.resMgr.getBasicTextureNames(f, this.entity.attackSkillEquipped);
if (f && f != this.weaponT && 4 != u) {
s.push("weapons/wuqi_" + f + "_atlas");
l.push(this.bundle.get("weapons/wuqi_" + f));
c.push("wuqi_" + f + ".png");
}
var g = d.SFightUtils.getTxBySkType(u);
s.push("tx/" + g + "_atlas");
l.push(this.bundle.get("tx/" + g));
c.push(g + ".png");
h = this.getSkeletonData(n, s, l, c);
this.skeletonDataDic[i] = h;
}
}
this.skeletonDataDic.common.skeletonData.getRuntimeData();
this.skeletonDataDic.hit.skeletonData.getRuntimeData();
this.setNGAni();
this.setFashionAnim();
this.addFashionBAnim();
this.initpartnerFighter();
};
e.prototype.changeAttColor = function(t, e, o, i) {
var n = t.findSkin("default"), r = t.findSlotIndex(e), a = n.getAttachment(r, o);
if (a && a.hasOwnProperty("color")) {
var s = a.color;
s.r = i.r;
s.g = i.g;
s.b = i.b;
}
};
e.prototype.getSkeletonData = function(t, e, o, i) {
for (var n = new M.BattleSkData(this.skeletonState, this.bundle, this.entity.sex), r = "", a = 0; a < i.length; ++a) r += i[a].split(".")[0];
var s = new Date();
r += this.entity.sex + this.entity.battleID + s.getTime() + Math.random();
var c = l.md5(r);
t.skeleton.hash = c;
n.skeletonJson = t;
n.atlases = e;
n.textures = o;
n.textureNames = i;
n.skinDir = this.resMgr.skinDir;
n.face = this.resMgr.faceStr;
n.init();
return n;
};
e.prototype.getWeaponType = function(t) {
return _.MadUtilsTS.skillT2WeaponT(t);
};
Object.defineProperty(e.prototype, "state", {
get: function() {
return this._state;
},
set: function(t) {
t !== this._state && (this._state = t);
},
enumerable: !1,
configurable: !0
});
e.prototype.setNGAni = function() {
var t = this, e = this._entity.degreeLv;
if (4 == e || 5 == e) {
var o = a.getItem(e, "degree").performance1, i = "ui/degree/" + o + "/" + o;
N.SpineUtils.setSkeletonData(this.nlSkeleton.node, i, function() {
t.nlSkeleton.node.active = !0;
t.nlSkeleton.setAnimation(0, "1", !0);
t.nlSkData = t.nlSkeleton.skeletonData;
});
} else this.nlSkeleton.node.active = !1;
};
e.prototype.setFashionAnim = function() {
var t = this;
if (this.fashion) {
var e = _.MadUtilsTS.getSkinID(this.entity), o = 100;
27e3 != e && 27001 != e && e > 1e4 && (o = 1e3);
if (_.MadUtilsTS.getHairID(this.entity) == e - o) {
var i = 1 !== this.entity.sex ? "boy/" : "girl/", n = a.getItem(e, "fashionall");
if (n) {
var r = n.effect;
if (r && "0" != r) {
var s = r.split("|");
if (s.length > 0) for (var l = 0; l < s.length; l++) {
var c = "effect/" + i + s[l].split(",")[1];
this.fashion.active = !0;
N.SpineUtils.setSkeletonData(this.fashion, c, function() {
t.fashion.getComponent(sp.Skeleton).setAnimation(0, "long_stand", !0);
t._fbSk = t.fashion.getComponent(sp.Skeleton).skeletonData;
}, cc.assetManager.getBundle("fashion"));
}
} else this.fashion.active = !1;
}
} else this.fashion.active = !1;
}
};
e.prototype.addFashionBAnim = function() {
var t = this;
if (this.fashionB) {
this.fashionB.active = !1;
var e = this.entity.wId, o = a.getItem(e, "Cosmetic");
if (o) {
var i = "effect/" + (1 !== this.entity.sex ? "boy/" : "girl/") + o.res;
this.fashionB.active = !0;
this.fashionB.getScale(this.helperP);
this.helperP.x = Math.abs(this.helperP.x) * -this.getDirection();
this.fashionB.setScale(this.helperP);
var n = this.fashionB.getComponent(sp.Skeleton);
N.SpineUtils.setSkeletonData(this.fashionB, i, function() {
t._fbbSk = n.skeletonData;
n.setAnimation(0, o.spbattle, !0);
}, cc.assetManager.getBundle("fashion"));
if (o.location && o.location.length > 0) {
this.fashionB.x = this.fashionBpos.x + o.location[0];
this.fashionB.y = this.fashionBpos.y + o.location[1];
}
}
}
};
Object.defineProperty(e.prototype, "entity", {
get: function() {
return this._entity;
},
set: function(t) {
this._entity = t;
this.id = this._entity.battleID.toString();
this.resMgr = C.baResMgrFactory.createResMgr(this._entity.type);
this.resMgr.init(t);
if (2 == this._entity.type) {
var e = this._entity.npcID, o = a.getItem(e, "npc");
if (1 == o.scale.length) {
o.scale[0] = 100;
o.scale[1] = 100;
}
this.skeletonState.scaleX = .01 * o.scale[0];
this.skeletonState.scaleY = .01 * o.scale[1];
}
var i = this._entity.getEquipment(h.WEAPON);
if (i) {
var n = a.getItem(i.data.itemID, "item");
this.weaponT = n.WeaponType;
} else this.weaponT = p.FIST;
this.normalSkill = this.entity.attackSkillEquipped;
this.fistSkill = this.entity.fistSkillEquipped;
var r = a.getItem(this.normalSkill, "ActconfigNew");
this.numWeapons = r.WeaponsSlot;
if (this.bubblepanel) {
var s = this.bubblepanel.getComponent("newSingleBubble");
s && s.setID(this._entity._battleID);
}
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "disarmed", {
get: function() {
return this._disarmed;
},
set: function(t) {
if (t !== this._disarmed && this.weaponT !== p.FIST && this.weaponT !== p.HIDDEN_WEAPON) {
this.toUpdateIdleAnim = !0;
this._disarmed = t;
var e = t ? 0 : this.numWeapons;
for (var o in this.skeletonDataDic) this.skeletonDataDic[o].shouldHideWeapon && (this.skeletonDataDic[o].numWeapons = e);
this.toUpdateIdleAnim = !0;
}
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "opp", {
get: function() {
return this._opp;
},
set: function(t) {
this._opp = t;
},
enumerable: !1,
configurable: !0
});
e.prototype.clearskeletonDataDic = function() {
this.skeletonState.reset();
for (var t in this.skeletonDataDic) this.skeletonDataDic[t].destroy();
this.skeletonDataDic = {};
};
e.prototype.initpartnerFighter = function() {
var t = this, e = "";
if (this.entity.isPartner) {
var o = this.entity.partner2Id;
e = a.getItem(o, "Friend").model;
} else this.entity.fakePName && (e = this.entity.fakePName);
if (e) {
var i = D.default.colorAvatars.get("friend/" + e, sp.SkeletonData);
if (i) {
this.skeleton.node.opacity = 0;
this.partnerSkeleton.skeletonData = i;
this.partnerSkeleton.setCompleteListener(function(e) {
t.state !== y.ActorStates.IDLE && t.state !== y.ActorStates.RUN && (t.state !== y.ActorStates.HIT || t.phyObj.ignorePhysics || t.phyObj.onTheFloor) && cc.log("Animation ended, name: " + e.animation.name);
});
}
}
};
e.prototype.partnerAct = function(t, e) {
void 0 === e && (e = !1);
this.partnerSkeleton.skeletonData && this.partnerSkeleton.setAnimation(0, t, e);
};
e.prototype.stepOnStage = function() {
this.container.getScale(this.helperP);
this.helperP.y = 1;
this.helperP.x = this.helperP.x > 0 ? 1 : -1;
this.container.setScale(this.helperP);
this.stEffMap.forEach(function(t) {
t.effect.active = !0;
});
};
e.prototype.stepOffStage = function() {
var t = .8;
this.entity.isPartner || (t = .95);
this.container.getScale(this.helperP);
this.helperP.y = t;
this.helperP.x = this.helperP.x > 0 ? t : -t;
this.container.setScale(this.helperP);
this.stEffMap.forEach(function(t) {
t.effect.active = !1;
});
this.stEfChanged = !1;
};
r([ B(sp.Skeleton) ], e.prototype, "nlSkeleton", void 0);
r([ B(sp.Skeleton) ], e.prototype, "skeleton", void 0);
r([ B(cc.Node) ], e.prototype, "container", void 0);
r([ B(cc.Node) ], e.prototype, "bottomLayer", void 0);
r([ B(cc.Node) ], e.prototype, "topLayer", void 0);
r([ B(v.FSPhyObj) ], e.prototype, "phyObj", void 0);
r([ B(cc.Sprite) ], e.prototype, "mark", void 0);
r([ B(cc.SpriteFrame) ], e.prototype, "markFrames", void 0);
r([ B(cc.Node) ], e.prototype, "caSign", void 0);
r([ B(cc.Node) ], e.prototype, "fashion", void 0);
r([ B(cc.Node) ], e.prototype, "fashionB", void 0);
return r([ O ], e);
}(k.IBattleActor);
o.BattleActor = w;
cc._RF.pop();
}, {
"../../../battlesystem/EquipmentType": "EquipmentType",
"../../../battlesystem/SkillTypes": "SkillTypes",
"../../../battlesystem/utils/WeaponTypes": "WeaponTypes",
"../../../core/events/CustomEvent": "CustomEvent",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../mgrs/BattlePlayMgr": "BattlePlayMgr",
"../../../mgrs/BundleMgr": "BundleMgr",
"../../../mgrs/SoundMgr": "SoundMgr",
"../../../utils/CryptoMgr": "CryptoMgr",
"../../../utils/EvName": "EvName",
"../../../utils/MadUtilsTS": "MadUtilsTS",
"../../../utils/SFightUtils": "SFightUtils",
"../../../utils/SpineUtils": "SpineUtils",
"../FSSettings": "FSSettings",
"../ancient/IBattleActor": "IBattleActor",
"./ActorDir": "ActorDir",
"./ActorStates": "ActorStates",
"./AtkSeriesMgr": "AtkSeriesMgr",
"./BattleSkData": "BattleSkData",
"./FSPhyObj": "FSPhyObj",
"./PShadow": "PShadow",
"./SkeletonState": "SkeletonState",
"./actorresmgrs/BAResMgrFactory": "BAResMgrFactory",
"./utils/BattleSkAssembler": "BattleSkAssembler",
"./utils/ColorChanger": "ColorChanger"
} ],