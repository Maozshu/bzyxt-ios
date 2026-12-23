AncientActor: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e2c1ePNcbBH+J8FtJOj/0S3", "AncientActor");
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
o.AncientActor = void 0;
var a = t("../../../utils/CryptoMgr"), s = t("../../../gameconfigs/CFMgr"), l = t("../../../gameconfigs/LangMgr"), c = t("../../../battlesystem/EquipmentType"), p = t("../../../battlesystem/SkillTypes"), h = t("../../../utils/MadUtilsTS"), u = t("../../../mgrs/SoundMgr"), f = t("../../../utils/EvName"), d = t("./IBattleActor"), g = t("../../../mgrs/BattlePlayMgr"), m = t("../../../utils/SFightUtils"), y = t("../../../utils/SpineUtils"), v = t("../btcomps/ActorStates"), _ = t("../../../mgrs/BundleMgr"), S = cc._decorator, M = S.ccclass, I = S.property, E = function() {}, T = function(t) {
Object.defineProperty(t, "_worldMatDirty", {
get: function() {
return !0;
},
set: function() {}
});
t._calculWorldMatrix = E;
t._mulMat = E;
}, b = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.skeleton = null;
e.container = null;
e.effectLayer = null;
e.bottomLayer = null;
e.fashion = null;
e.hashIndex = 1;
e.atlasBase = "";
e.textureBase = [];
e.textureNameBase = [];
e.skeletonDataDic = {};
e._state = v.AncientState.NONE;
e._barefist = !1;
e.depsDic = null;
e.bundle = null;
e.basicAnimName = "";
e.animCompletCb = [ null, null ];
e.stEfIDs = null;
e.stEffMap = new Map();
e.stEfChanged = !1;
e.specialAct = "";
e.toUpdateIdleAnim = !1;
e.normalSkill = 0;
e.fistSkill = 0;
e._tempMat4 = new cc.Mat4();
e.showLabels = [];
e.aniCallBack = null;
e.fbskData = null;
e.isdotHit = !1;
e.partnerSkeleton = null;
return e;
}
e.prototype.flip = function() {
this.container.scaleX = -1;
};
e.prototype.onLoad = function() {
var t = this;
this.partnerSkeleton = this.node.getChildByName("container").getChildByName("pAnim").getComponent(sp.Skeleton);
this.bubblepanel = this.node.getChildByName("bubblepanel");
this.initpartnerFighter();
this.initListeners();
this.loadRes();
this.schedule(function() {
var e = t.showLabels.pop();
e && t.createLabel(e);
}, .15);
};
e.prototype.loadRes = function() {
for (var t in this.skeletonDataDic) this.skeletonDataDic[t].destroy();
this.skeletonDataDic = {};
var e = cc.assetManager.getBundle("ancientbattle");
this.bundle = e;
this.depsDic = e.get("deps").json;
if (!this.entity.isPartner) {
this.atlasBase += e.get("anims/kongfu_body_atlas").text;
this.textureBase.push(e.get("anims/kongfu_body"));
this.textureNameBase.push("kongfu_body.png");
}
this.atlasBase += e.get("anims/buff_atlas").text;
this.textureBase.push(e.get("anims/buff"));
this.textureNameBase.push("buff.png");
var o, i = this.entity.sex;
if (!this.entity.isPartner) {
this.atlasBase += e.get("expressions/expression_" + i + "_atlas").text;
this.textureBase.push(e.get("expressions/expression_" + i));
this.textureNameBase.push("expression_" + i + ".png");
}
if (2 === this.entity.type) {
var n = s.getItem(this.entity.npcID, "npc").ModelID;
this.atlasBase += e.get("npclooks/a_" + n + "_atlas").text;
this.textureBase.push(e.get("npclooks/a_" + n));
this.textureNameBase.push("a_" + n + ".png");
} else if (1 === this.entity.type && !this.entity.isPartner) {
var r = "h_" + i + "_t" + s.getTable("body")[this.entity.getBodyType()].head;
this.atlasBase += e.get("heads/" + r + "_atlas").text;
this.textureBase.push(e.get("heads/" + r));
this.textureNameBase.push(r + ".png");
var a = "f_" + i;
a += "_" + this.getRoleAgeNum(this.entity) + s.getItem(this.entity.getAppearance(), "face").face;
this.atlasBase += e.get("faces/" + a + "_atlas").text;
this.textureBase.push(e.get("faces/" + a));
this.textureNameBase.push(a + ".png");
var l = this.entity.getEquipment(c.FAKE_HAIR), u = null != l;
l || (l = this.entity.getEquipment(c.HEAD));
var f = "hair_" + h.MadUtilsTS.getAvblHairID(l) + "_" + (u || 8 != this.entity.school ? 2 == i ? 0 : i : "8");
this.atlasBase += e.get("hairs/" + f + "_atlas").text;
this.textureBase.push(e.get("hairs/" + f));
this.textureNameBase.push(f + ".png");
}
switch (s.getItem(this.entity.attackSkillEquipped, "skill").Type) {
case p.BLADE:
o = "basicblade";
break;

case p.STICK:
o = "basicstick";
break;

case p.SWORD:
o = "basicsword";
break;

case p.WHIP:
o = "basicwhip";
break;

case p.HIDDEN_WEAPON:
o = "basichidden";
break;

default:
o = "basicfist";
}
this.basicAnimName = o;
this.addSkeletonData(o);
this.entity.skillTypeEquipped !== p.FIST && this.addSkeletonData("basicfist");
this.addSkeletonData("escape");
this.addSkeletonData("catch");
this.addSkeletonData("victoryandfail");
this.addSkeletonData("remore");
this.addSkeletonData("common_hit");
this.addSkeletonData("huajie");
this.addSkeletonData("yichu");
this.addSkeletonData("hit_04");
this.addSpecialSkeletonData(this.entity.qingongSkillID, "_dg");
this.idle();
this.setFashionAnim();
};
e.prototype.initListeners = function() {
var t = this;
this.skeleton.setCompleteListener(function(e) {
if (t.state !== v.AncientState.IDLE) {
var o = e.animation.name;
t.node.emit(f.EvName.SINGLE_ANIM_COMPLETE, o);
if (o === t.animCompletCb[0] && t.animCompletCb[1]) {
t.animCompletCb[1]();
t.animCompletCb[0] = null;
t.animCompletCb[1] = null;
}
}
});
this.skeleton.setEventListener(function(e, o) {
var i = o.data.name, n = i.split("_");
"sfx" === n[0] ? u.SoundMgr.playEffect("" + n[1]) : t.node.emit(f.EvName.SINGLE_ANIM_EVT, i);
});
};
e.prototype.floatDmg = function(t) {
this.showLabels.push(t);
};
e.prototype.createLabel = function(t) {
var e = new cc.Node();
e.setPosition(0, 200);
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
e.destroy();
}).start();
};
e.prototype.floatSdDmg = function() {
var t = new cc.Node();
t.setPosition(0, 230);
this.node.addChild(t);
var e = t.addComponent(cc.Label);
e.node.color = new cc.Color(255, 0, 0, 255);
e.fontSize = 25;
e.string = l.getText("6003068");
var o = cc.tween;
o(t).parallel(o().to(1, {
opacity: 0
}), o().by(1, {
position: cc.v3(0, 50)
})).call(function() {
t.removeFromParent();
}).start();
};
e.prototype.updateStatusEf = function(t) {
this.stEfIDs = t;
this.stEfChanged = !0;
};
e.prototype.update = function() {
var t = this;
if (cc.isValid(this.node)) {
if (this.stEfChanged) {
this.stEfChanged = !1;
this.stEffMap.forEach(function(t) {
t.active = !1;
});
for (var e = "", o = 0, i = 0; i < this.stEfIDs.length; ++i) {
var n = this.stEfIDs[i], r = s.getItem(n, "buff");
if (r.act && "0" !== r.act && "" !== r.act && r.actnum > o) {
e = r.act;
o = r.actnum;
}
var a = r.effect;
if ("" !== a && "0" != a) {
var l = this.stEffMap.get(a);
if (l) l.active = !0; else {
var c = new cc.Node();
T(c);
var p = c.addComponent(sp.Skeleton);
p.skeletonData = this.bundle.get("anims/" + a, sp.SkeletonData);
if (p.skeletonData) {
p.premultipliedAlpha = !1;
g.BattlePlayMgr.juggler.add(p);
"bei" === r.Npoint ? this.bottomLayer.addChild(c) : this.effectLayer.addChild(c);
var h = void 0;
for (var u in p.skeletonData.skeletonJson.animations) {
h = u;
break;
}
3027 == n ? p.setAnimation(0, h, !1) : p.setAnimation(0, h, !0);
this.stEffMap.set(a, {
effect: c,
bone: r.point + "_1",
active: !0
});
}
}
}
}
if (e !== this.specialAct) {
this.specialAct = e;
this.toUpdateIdleAnim = !0;
}
this.stEffMap.forEach(function(t, e, o) {
if (!t.active) {
var i = t.effect;
i.removeFromParent();
i.destroy();
g.BattlePlayMgr.juggler.removeByNode(i);
o.delete(e);
}
});
}
var f = this.skeleton.findSlot("zheng"), d = f && f.color ? Math.floor(255 * f.color.a) : 255;
this.stEffMap.forEach(function(e) {
t.updateEffectPos(e, d);
});
if (this.toUpdateIdleAnim) {
this.toUpdateIdleAnim = !1;
this.state === v.AncientState.IDLE && this.updateIdleAnim();
}
}
};
e.prototype.updateEffectPos = function(t, e) {
void 0 === e && (e = 255);
var o = this.skeleton.findBone(t.bone);
if (o) {
var i = t.effect;
i.active || (i.active = !0);
this.matrixHandle(i._worldMatrix, this.skeleton.node._worldMatrix, o);
i._renderFlag &= ~cc.RenderFlow.FLAG_TRANSFORM;
i.opacity = e;
} else !1 !== t.effect.active && (t.effect.active = !1);
};
e.prototype.matrixHandle = function(t, e, o) {
var i = this.skeleton.node._mulMat, n = this._tempMat4, r = n.m;
r[0] = o.a;
r[1] = o.c;
r[4] = o.b;
r[5] = o.d;
r[12] = o.worldX;
r[13] = o.worldY;
i(t, e, n);
};
e.prototype.idle = function() {
if (this.state !== v.AncientState.IDLE) {
this.partnerAct("stand", !0);
if (this.entityPartner) {
this.entityPartner.partnerSkillCD = this.entity.getSkillCDLeft(this.entityPartner.partnerSkillId);
this.entityPartner.probability = this.entity.addprobability;
}
this.state = v.AncientState.IDLE;
this.updateIdleAnim();
this.fashion && (this.fashion.active = !0);
}
};
e.prototype.updateIdleAnim = function() {
if ("" !== this.specialAct) if (this.bundle.get("anims/" + this.specialAct + "_json")) {
this.addSkeletonData(this.specialAct);
var t = this.skeletonDataDic[this.specialAct], e = void 0;
for (var o in t.skeletonJson.animations) {
e = o;
break;
}
this.playAnim(e, this.specialAct, !1, !0);
} else this.playAnimOnBasic("idle", !0); else this.playAnimOnBasic("idle", !0);
};
e.prototype.atk = function(t, e) {
this.partnerAct("attack");
var o = s.getItem(t, "skill");
this.entityPartner && o.Type1 >= 3 && this.entityPartner.setActionData(1, t);
this.state = v.AncientState.ATK;
2566 == t && (e = this.entity.spll94state ? 255502 : this.entity.spll95state ? 255501 : 255503);
2565 == t && (e = this.entity.spll94state ? 255502 : 255503);
this.addSpecialSkeletonData(t, "_atk", null, e);
var i = this.getModelID(t), n = "atk";
this.skeletonDataDic.hasOwnProperty(i + "_atk") || 2 !== o.Type1 || (n = "aatk");
var r = s.getSkActInfo(t), a = null;
r && r.hasOwnProperty("f") && r.f && (a = String(e));
0 != this.entity.partnerSkillId && this.entity.partnerSkillId;
console.log("=======atk=========", t, i, e);
return this.playSpecialAnim(t, n, "_atk", 3, !0, a, null, e);
};
e.prototype.hit = function(t, e) {
this.partnerAct("hurt");
this.state = v.AncientState.HIT;
var o = !1, i = 0;
if (this.stEfIDs) for (var n = 0; n < this.stEfIDs.length; ++n) {
var r = this.stEfIDs[n], a = s.getItem(r, "buff");
if (a.hit) {
o = !0;
i = a.hit;
break;
}
}
console.log("===========hit============", t, e);
var l, c = this.hitShake(i, o);
if ("string" == typeof t) return o && c ? c : this.playAnim(t, "common_hit", !0);
2566 == t && (e = this.opp.spll94state ? 255502 : this.opp.spll95state ? 255501 : 255503);
2565 == t && (e = this.opp.spll94state ? 255502 : 255503);
this.addSpecialSkeletonData(t, "_hit", this.opp, e);
if ([ 2081, 2084, 2085 ].indexOf(t) >= 0) {
if (o && c) {
if (!this.skeletonDataDic.hasOwnProperty(t + "_hit")) return c;
var p = null;
(l = s.getSkActInfo(t)) && l.hasOwnProperty("f") && l.f && (p = e + "A");
return this.playSpecialAnim(t, "hit", "_hit", 2, !1, p, this.opp).then(function() {
return c;
});
}
p = null;
(l = s.getSkActInfo(t)) && l.hasOwnProperty("f") && l.f && (p = e + "A");
return this.playSpecialAnim(t, "hit", "_hit", 2, !1, p, this.opp);
}
p = null;
(l = s.getSkActInfo(t)) && l.hasOwnProperty("f") && l.f && (p = e + "A");
return this.playSpecialAnim(t, "hit", "_hit", 2, !1, p, this.opp, e);
};
e.prototype.playSpecialAnim = function(t, e, o, i, n, r, a, l) {
void 0 === i && (i = 3);
void 0 === n && (n = !0);
void 0 === a && (a = null);
var c = this.getModelID(t);
if (a && a.hasOwnProperty("weapToSkinData")) {
var p = s.getItem(a.weapToSkinData[t], "skillskin");
p && p.act_ancient && m.SFightUtils.hasEffect("anims/" + (p.act_ancient + o) + "_json", "ancientbattle", cc.TextAsset) && (c = p.act_ancient);
}
var h = c + o, u = s.getSkActInfo(t);
u && l && u.atk && u.atk.indexOf(l) >= 0 && (h = l + o);
u && l && u.hit && u.hit.indexOf(l) >= 0 && (h = l + o);
var f = !0;
if (!this.skeletonDataDic[h]) {
f = !1;
h = this.disarmed ? "basicfist" : this.basicAnimName;
}
var d = f && "_hit" === o;
if (r) return this.playAnim(r, h, d, !1, n);
if (f) {
var g = [];
for (var y in this.skeletonDataDic[h].skeletonJson.animations) g.push(y);
var v = g[Math.floor(Math.random() * g.length)];
"259301" == String(l) ? v = "atk01" : "259302" == String(l) ? v = "atk02" : "259303" == String(l) ? v = "atk03" : "259304" == String(l) && (v = "atk04");
return this.playAnim(v, h, d, !1, n);
}
var _ = Math.floor(Math.random() * i) + 1;
return this.playAnim(e + (_ >= 10 ? _.toString() : "0" + _.toString()), h, !1, !1, n);
};
e.prototype.hitShake = function(t, e) {
if (e) {
var o = this;
return new Promise(function(e) {
var i = 1 === t ? cc.v3(1 === o.container.scaleX ? -50 : 50, 0) : cc.v3(0, 50), n = cc.v3(-i.x, -i.y);
cc.tween(o.container).by(.25, {
position: i
}).by(.25, {
position: n
}).call(function() {
e();
}).start();
});
}
return null;
};
e.prototype.finish = function(t) {
this.state = v.AncientState.FINISH;
this.stEffMap.forEach(function(t, e, o) {
var i = t.effect;
i.removeFromParent();
i.destroy();
o.delete(e);
});
t ? this.entityPartner && this.entityPartner.setActionData(4, 0) : this.entityPartner && this.entityPartner.setActionData(4, 1);
return this.playAnim(t ? "failed" : "victory", "victoryandfail", !1, !0, !1);
};
e.prototype.escape = function(t) {
var e = this;
this.state = v.AncientState.ESCAPE;
this.hideEffects(!0);
return this.playAnim(t ? "escsucceed" : "escfailed", "escape", !1, !1, !t).then(function() {
t || e.hideEffects(!1);
});
};
e.prototype.chase = function() {
var t = this;
this.state = v.AncientState.CATCH;
this.hideEffects(!0);
return this.playAnim("catch", "catch", !0).then(function() {
t.hideEffects(!1);
});
};
e.prototype.breathe = function() {
this.state = v.AncientState.BREATHE;
return this.playAnim("xiqi", "remore");
};
e.prototype.useItem = function() {
this.state = v.AncientState.USE_ITEM;
return this.playAnim("chiyao", "remore");
};
e.prototype.dodge = function() {
this.entityPartner && this.entityPartner.setActionData(3, 0);
this.state = v.AncientState.DODGE;
u.SoundMgr.playEffect("qinggong");
return this.playSpecialAnim(this.entity.qingongSkillID, "dg", "_dg", 3, !1);
};
e.prototype.parry = function() {
this.entityPartner && this.entityPartner.setActionData(2, 0);
this.state = v.AncientState.PARRY;
u.SoundMgr.playEffect("gedang");
return this.playAnimOnBasic("gedang");
};
e.prototype.huajie = function() {
this.state = v.AncientState.HUAJIE;
return this.playAnim("atk01", "huajie");
};
e.prototype.yichu = function() {
this.state = v.AncientState.TRANSFER;
return this.playAnim("yichu", "yichu");
};
e.prototype.dotHit = function(t) {
var e = this;
void 0 === t && (t = "");
this.state = v.AncientState.DOT_HIT;
this.isdotHit = !0;
if ("" !== t) {
this.addSkeletonData(t);
var o = [];
for (var i in this.skeletonDataDic[t].skeletonJson.animations) o.push(i);
return this.playAnim(o[Math.floor(Math.random() * o.length)], t, !0, !1, !0).then(function() {
e.isdotHit = !1;
});
}
return this.playAnimOnBasic("hit01").then(function() {
e.isdotHit = !1;
});
};
e.prototype.zhuixingHit = function() {
var t = this, e = new cc.Node(), o = new cc.Node();
this.entity.zhuixingState = !1;
var i = this.skeleton.findSlot("zheng"), n = i && i.color ? Math.floor(255 * i.color.a) : 255;
T(e);
var r = e.addComponent(sp.Skeleton);
r.skeletonData = this.bundle.get("anims/2025_st_1", sp.SkeletonData);
r.premultipliedAlpha = !1;
this.effectLayer.addChild(e);
r.setAnimation(0, "1", !1);
this.updateEffectPos({
effect: e,
bone: "qian_1"
}, n);
return new Promise(function(t) {
r.setCompleteListener(function() {
e.removeFromParent();
t();
});
}).then(function() {
T(o);
var e = o.addComponent(sp.Skeleton);
e.skeletonData = t.bundle.get("anims/2025_st_2", sp.SkeletonData);
e.premultipliedAlpha = !1;
o.position.x = t.container.position.x;
t.effectLayer.addChild(o);
e.setAnimation(0, "1", !1);
t.updateEffectPos({
effect: o,
bone: "qian_1"
}, n);
e.setCompleteListener(function() {
o.removeFromParent();
});
return t.hit("hit_04").then(function() {
t.idle();
});
});
};
e.prototype.playAnim = function(t, e, o, i, n) {
void 0 === o && (o = !1);
void 0 === i && (i = !1);
void 0 === n && (n = !0);
cc.log("skeletonDataName:" + e);
var r = this.skeletonDataDic[e];
r !== this.skeleton.skeletonData && (this.skeleton.skeletonData = r);
this.fashion && (this.fashion.active = !1);
cc.log("animName:" + t);
this.skeleton.setAnimation(0, t, i);
this.skeleton.node.scaleX = o ? -1 : 1;
var a = this;
return new Promise(function(e) {
a.animCompletCb[0] = t;
a.animCompletCb[1] = function() {
n && a.idle();
e();
};
});
};
e.prototype.playAnimOnBasic = function(t, e, o) {
void 0 === e && (e = !1);
void 0 === o && (o = !0);
return this.playAnim(t, this.disarmed ? "basicfist" : this.basicAnimName, !1, e, o);
};
e.prototype.addSpecialSkeletonData = function(t, e, o, i) {
void 0 === o && (o = null);
var n = this.getModelID(t), r = n;
if (o && o.hasOwnProperty("weapToSkinData")) {
var a = s.getItem(o.weapToSkinData[t], "skillskin");
if (a && a.act_ancient) {
var l = s.getSkActInfo(n);
l.s && this.depsDic.hasOwnProperty(a.act_ancient + "_atk") && m.SFightUtils.hasEffect("anims/" + a.act_ancient + "_atk_json", "ancientbattle", cc.TextAsset) && (r = a.act_ancient);
l.h && this.depsDic.hasOwnProperty(a.act_ancient + "_hit") && m.SFightUtils.hasEffect("anims/" + a.act_ancient + "_hit_json", "ancientbattle", cc.TextAsset) && (r = a.act_ancient);
}
}
var c = s.getSkActInfo(t);
if (c && "_hit" === e) {
var p = r + e;
c.h && this.addSkeletonData(p);
if (c && c.hit && c.hit.indexOf(i) >= 0) {
p = i + e;
this.addSkeletonData(p);
}
} else if (c && "_atk" === e) {
p = r + e;
c.s && this.addSkeletonData(p);
if (c && c.atk && c.atk.indexOf(i) >= 0) {
p = i + e;
this.addSkeletonData(p);
}
} else if (c && "_dg" === e && c.s) {
p = r + e;
this.addSkeletonData(p);
}
};
e.prototype.addSkeletonData = function(t) {
if (!this.skeletonDataDic.hasOwnProperty(t)) {
var e = this.atlasBase, o = this.textureBase, i = this.textureNameBase, n = this.depsDic[t];
if (n) for (var r = 0; r < n.length; ++r) {
e += this.bundle.get("anims/" + n[r] + "_atlas").text;
o = o.concat(this.bundle.get("anims/" + n[r], cc.Texture2D));
i = i.concat(n[r] + ".png");
}
this.skeletonDataDic[t] = this.createSkeletonData(JSON.parse(this.bundle.get("anims/" + t + "_json").text), e, o, i);
}
};
e.prototype.hideEffects = function(t) {
this.effectLayer.active = !t;
this.bottomLayer.active = !t;
};
e.prototype.getModelID = function(t) {
return 2566 == t ? this.entity.spll94state ? 255502 : this.entity.spll95state ? 255501 : 255503 : 2565 == t ? this.entity.spll94state ? 255502 : 255503 : this.entity.skillID2NModelID.hasOwnProperty(t) ? this.entity.skillID2NModelID[t] : this.entity.skillID2MModelID.hasOwnProperty(t) && 1097 == t ? this.entity.skillID2MModelID[t] : s.getItem(t, "skill").act;
};
e.prototype.createSkeletonData = function(t, e, o, i) {
var n = t.skins[0].attachments;
if (!this.entity.isPartner && n.hasOwnProperty("wuqitihuan")) {
var r = n.wuqitihuan;
switch (s.getItem(this.normalSkill, "skill").Type) {
case p.BLADE:
r.weapon_jian = {
name: "weapon_dao",
x: 48,
y: -.7614,
width: 133,
height: 31
};
break;

case p.STICK:
r.weapon_jian = {
name: "weapon_gun",
x: 8.742,
y: -.9588,
width: 213,
height: 13
};
break;

case p.WHIP:
r.weapon_jian = {
name: "weapon_bianbin",
x: .5734,
y: -.7238,
width: 39,
height: 2,
scaleX: .8,
rotation: -1.1459
};
break;

case p.HIDDEN_WEAPON:
r.weapon_jian = {
name: "weapon_anqi",
y: -.7614,
width: 172,
height: 45
};
break;

case p.FIST:
r.weapon_jian.width = 0;
r.weapon_jian.height = 0;
}
}
for (var l = "", c = 0; c < i.length; ++c) l += i[c].split(".")[0];
var h = new Date();
l += this.entity.battleID + h.getTime() + Math.random() + "#" + this.hashIndex++;
var u = a.md5(l), f = new sp.SkeletonData();
f.atlasText = e;
t.skeleton.hash = u;
f.skeletonJson = t;
f.textures = o;
f.textureNames = i;
f.getRuntimeData();
return f;
};
Object.defineProperty(e.prototype, "state", {
get: function() {
return this._state;
},
set: function(t) {
this._state !== t && (this._state = t);
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "entity", {
get: function() {
return this._entity;
},
set: function(t) {
this._entity = t;
this.id = this._entity.battleID.toString();
this._barefist = this._entity.isBareFist();
this.normalSkill = this._entity.attackSkillEquipped;
this.fistSkill = this._entity.fistSkillEquipped;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "disarmed", {
get: function() {
return this._disarmed;
},
set: function(t) {
if (!this._barefist && t != this._disarmed) {
this._disarmed = t;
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
e.prototype.onDestroy = function() {
this.node.targetOff(this);
for (var t in this.skeletonDataDic) this.skeletonDataDic[t].destroy();
this.skeletonDataDic = null;
this.fbskData && this.fbskData.decRef();
this.fbskData = null;
};
e.prototype.getRoleAgeNum = function(t) {
var e = "0", o = (t.sex, t.getSkillLv(1124)), i = t.getDisplayAge();
if (o > 0) {
var n = s.getItem(o, "level_sever");
n && n.hasOwnProperty("hanyugong") && (i = Math.min(parseInt(n.hanyugong), i));
}
i >= 40 && i < 60 ? e = "1" : i >= 60 && (e = "2");
return e;
};
e.prototype.setFashionAnim = function() {
var t = this;
if (this.fashion) {
var e = h.MadUtilsTS.getSkinID(this.entity), o = 100;
27e3 != e && 27001 != e && e > 1e4 && (o = 1e3);
if (h.MadUtilsTS.getHairID(this.entity) == e - o) {
var i = 1 !== this.entity.sex ? "boy/" : "girl/", n = s.getItem(e, "fashionall");
if (n) {
var r = n.effect;
if (r && "0" != r) {
var a = r.split("|");
if (a.length > 0) for (var l = 0; l < a.length; l++) {
var c = "effect/" + i + a[l].split(",")[1];
this.fashion.active = !0;
y.SpineUtils.setSkeletonData(this.fashion, c, function() {
t.fashion.getComponent(sp.Skeleton).setAnimation(0, "long_stand", !0);
t.fbskData = t.fashion.getComponent(sp.Skeleton).skeletonData;
}, cc.assetManager.getBundle("fashion"));
}
} else this.fashion.active = !1;
}
} else this.fashion.active = !1;
}
};
e.prototype.initpartnerFighter = function() {
var t = this, e = "";
if (this.entity.isPartner) {
var o = this.entity.partner2Id;
e = s.getItem(o, "Friend").model;
} else this.entity.fakePName && (e = this.entity.fakePName);
if (e) {
var i = _.default.colorAvatars.get("friend/" + e, sp.SkeletonData);
if (i) {
this.partnerSkeleton.skeletonData = i;
this.partnerSkeleton.setCompleteListener(function(e) {
t.state !== v.AncientState.IDLE && t.state !== v.AncientState.HIT && cc.log("Animation ended, name: " + e.animation.name);
});
}
}
};
e.prototype.partnerAct = function(t, e) {
void 0 === e && (e = !1);
this.partnerSkeleton.skeletonData && this.partnerSkeleton.setAnimation(0, t, e);
};
e.prototype.stepOnStage = function() {
this.stEffMap.forEach(function(t) {
t.effect.active = !0;
});
};
e.prototype.stepOffStage = function() {
this.stEffMap.forEach(function(t) {
t.effect.active = !1;
});
this.stEfChanged = !1;
};
r([ I(sp.Skeleton) ], e.prototype, "skeleton", void 0);
r([ I(cc.Node) ], e.prototype, "container", void 0);
r([ I(cc.Node) ], e.prototype, "effectLayer", void 0);
r([ I(cc.Node) ], e.prototype, "bottomLayer", void 0);
r([ I(cc.Node) ], e.prototype, "fashion", void 0);
return r([ M ], e);
}(d.IBattleActor);
o.AncientActor = b;
cc._RF.pop();
}, {
"../../../battlesystem/EquipmentType": "EquipmentType",
"../../../battlesystem/SkillTypes": "SkillTypes",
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
"../btcomps/ActorStates": "ActorStates",
"./IBattleActor": "IBattleActor"
} ],