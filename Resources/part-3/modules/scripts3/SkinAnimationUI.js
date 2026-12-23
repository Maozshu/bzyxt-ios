SkinAnimationUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6801dvfEvJCXKck2TfhS8u0", "SkinAnimationUI");
var i, s = this && this.__extends || (i = function(t, e) {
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
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
}, r = this && this.__awaiter || function(t, e, o, i) {
return new (o || (o = Promise))(function(s, n) {
function r(t) {
try {
c(i.next(t));
} catch (t) {
n(t);
}
}
function a(t) {
try {
c(i.throw(t));
} catch (t) {
n(t);
}
}
function c(t) {
t.done ? s(t.value) : (e = t.value, e instanceof o ? e : new o(function(t) {
t(e);
})).then(r, a);
var e;
}
c((i = i.apply(t, e || [])).next());
});
}, a = this && this.__generator || function(t, e) {
var o, i, s, n, r = {
label: 0,
sent: function() {
if (1 & s[0]) throw s[1];
return s[1];
},
trys: [],
ops: []
};
return n = {
next: a(0),
throw: a(1),
return: a(2)
}, "function" == typeof Symbol && (n[Symbol.iterator] = function() {
return this;
}), n;
function a(t) {
return function(e) {
return c([ t, e ]);
};
}
function c(n) {
if (o) throw new TypeError("Generator is already executing.");
for (;r; ) try {
if (o = 1, i && (s = 2 & n[0] ? i.return : n[0] ? i.throw || ((s = i.return) && s.call(i), 
0) : i.next) && !(s = s.call(i, n[1])).done) return s;
(i = 0, s) && (n = [ 2 & n[0], s.value ]);
switch (n[0]) {
case 0:
case 1:
s = n;
break;

case 4:
r.label++;
return {
value: n[1],
done: !1
};

case 5:
r.label++;
i = n[1];
n = [ 0 ];
continue;

case 7:
n = r.ops.pop();
r.trys.pop();
continue;

default:
if (!(s = r.trys, s = s.length > 0 && s[s.length - 1]) && (6 === n[0] || 2 === n[0])) {
r = 0;
continue;
}
if (3 === n[0] && (!s || n[1] > s[0] && n[1] < s[3])) {
r.label = n[1];
break;
}
if (6 === n[0] && r.label < s[1]) {
r.label = s[1];
s = n;
break;
}
if (s && r.label < s[2]) {
r.label = s[2];
r.ops.push(n);
break;
}
s[2] && r.ops.pop();
r.trys.pop();
continue;
}
n = e.call(t, r);
} catch (t) {
n = [ 6, t ];
i = 0;
} finally {
o = s = 0;
}
if (5 & n[0]) throw n[1];
return {
value: n[0] ? n[1] : void 0,
done: !0
};
}
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SkinAnimationUI = void 0;
var c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../../../scripts/mgrs/SoundMgr"), d = t("../../../../scripts/models/vos/PlayerInfo"), g = t("../../skillexhibition/utils/ExhibitionUtils"), m = cc._decorator, f = m.ccclass, y = (m.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "skillsUI/skinView/SkinAnimationUI";
e.skillData = null;
e.initSkill = null;
e.ActorPos = null;
e.EnemyPos = null;
e.toggleNum = 0;
e.topLayer = null;
e.bottomLayer = null;
e.EffectNode = [];
e.coordinate = null;
e.skinCoordinate = null;
e.backBtn = null;
e.btnChange = null;
e.changeLabel = null;
e.bundle = null;
e.BattleActor = null;
e.enemyBattleActor = null;
e.player1Sc = null;
e.player2Sc = null;
e.clickBlooean = !1;
e.preshowTexture = !1;
e.skillSex = null;
e.ActorStartPos = 0;
e.EnemyStartPos = 0;
e.isOver = 0;
e.isShowTextrue = !0;
e.bodyPartsArr = null;
e.bodyParts = [];
e.skeletonData1 = null;
e.skeletonData2 = null;
e.resDic = null;
e.menpaiNum = 0;
e.animIndex = 0;
e.animAllNum = 0;
e.ActorState = !1;
e.enemyState = !1;
e.curBone1Pos = 0;
e.curBone2Pos = 0;
e.moveVx = 2.2;
e.isShowSkin = !0;
e.skinId = 0;
e.isCanChange = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.BattleActor = this.getPathByNode("bg/maskLayer/actorNode/Actor/BattleActor");
this.enemyBattleActor = this.getPathByNode("bg/maskLayer/actorNode/EnemyActor/BattleActor");
this.player1Sc = this.BattleActor.getComponent(sp.Skeleton);
this.player2Sc = this.enemyBattleActor.getComponent(sp.Skeleton);
this.topLayer = this.getPathByNode("bg/maskLayer/actorNode/Actor/top");
this.bottomLayer = this.getPathByNode("bg/maskLayer/actorNode/Actor/bottom");
this.ActorPos = this.getPathByNode("bg/maskLayer/actorNode/Actor");
this.EnemyPos = this.getPathByNode("bg/maskLayer/actorNode/EnemyActor");
this.backBtn = this.getPathByNode("bg/btnBack");
this.btnChange = this.getPathByNode("bg/btnChange");
this.btnChange.active = this.isCanChange;
this.addButtonListen(this.backBtn, this, this.onBackBtn);
this.addButtonListen(this.btnChange, this, this.onChange);
this.changeLabel = this.getPathByNode("bg/btnChange/Background/Label").getComponent(cc.Label);
this.setEventActorAnim();
this.setEnemyCompleteAnim();
this.setCompleteAnim();
this.schedule(this.updateTime, 1 / 60);
this.onClickPlayAnim(!0);
};
e.prototype.onChange = function() {
this.isShowSkin = !this.isShowSkin;
this.changeLabel.string = this.isShowSkin ? c.getText(6003631) : c.getText(6003632);
this.onClickPlayAnim();
};
e.prototype.setCompleteAnim = function() {
var t = this;
this.player1Sc.setCompleteListener(function() {
t.ActorState = !0;
t.reSetAnim();
});
};
e.prototype.setEnemyCompleteAnim = function() {
var t = this;
this.player2Sc.setCompleteListener(function() {
t.enemyState = !0;
t.reSetAnim();
});
};
e.prototype.setData = function(t) {
return r(this, void 0, void 0, function() {
var e;
return a(this, function() {
this.skillData = t[0];
this.coordinate = t[0].coordinate;
this.skinCoordinate = this.coordinate;
this.bodyPartsArr = t[0].bodyParts;
this.menpaiNum = t[0].Sect;
this.initSkill = t[1];
if (t[2]) {
this.skinId = t[2];
"0" != (e = p.getItem(this.skinId, "skillskin")).coordinate && (this.skinCoordinate = e.coordinate);
}
t[3] && (this.isCanChange = t[3]);
return [ 2 ];
});
});
};
e.prototype.onBackBtn = function() {
this.cleanupRes();
h.PopUpMgr.removePopUp(this.node);
};
e.prototype.showTextureUI = function() {
this.player1Sc.clearTracks();
this.cleanupRes();
this.preshowTexture = !0;
for (var t = 0; t < this.EffectNode.length; t++) cc.isValid(this.EffectNode[t]) && this.EffectNode[t].removeFromParent();
this.clickBlooean = !1;
this.isShowTextrue = !0;
this.EffectNode = [];
};
e.prototype.onClickPlayAnim = function(t) {
void 0 === t && (t = !1);
if (1 != this.clickBlooean) {
this.clickBlooean = !0;
t || this.showTextureUI();
this.toggleNum++;
this.backBtn.getComponent(cc.Button).interactable = !1;
this.isShowTextrue = !1;
this.checkSpecialReplace();
for (var e = 0; e < this.EffectNode.length; e++) cc.isValid(this.EffectNode[e]) && this.EffectNode[e].removeFromParent();
this.EffectNode = [];
this.showAnim();
}
};
e.prototype.showAnim = function() {
var t = this;
this.clickBlooean = !1;
this.preshowTexture = !1;
var e = this;
this.player1Sc.skeletonData = null;
this.BattleActor.active = !0;
this.enemyBattleActor.active = !0;
this.topLayer.removeAllChildren();
this.bottomLayer.removeAllChildren();
this.ActorPos.x = 0;
this.ActorState = !1;
this.enemyState = !1;
this.isShowSkin ? 0 != this.skinCoordinate && this.adjustPosition(this.skinCoordinate) : 0 != this.coordinate && this.adjustPosition(this.coordinate);
this.adjustSex();
cc.assetManager.loadBundle("bundles/singlebattle", function(o, i) {
t.bundle = i;
var s;
s = t.isCanChange ? t.isShowSkin ? t.skinId : 0 : t.skinId;
g.exhibitionUtils.getSkeletonDataBySkill(e.initSkill, e.skillSex, e.bodyParts, e.menpaiNum, s).then(function(o) {
e.skeletonData1 = o.skeletonData[0];
e.skeletonData2 = o.skeletonData[1];
e.animAllNum = o.AnimNum;
e.resDic = o.resDic;
e.backBtn.getComponent(cc.Button).interactable = !0;
e.player1Sc.skeletonData = e.skeletonData1;
e.player2Sc.skeletonData = e.skeletonData2;
var i = e.player1Sc.skeletonData._skeletonCache.animations;
if (0 == e.player2Sc.skeletonData._skeletonCache.animations.length) {
t.enemyBattleActor.opacity = 0;
t.enemyState = !0;
} else t.enemyBattleActor.opacity = 255;
if (1 == e.preshowTexture) {
e.cleanupRes();
for (var s = 0; s < e.EffectNode.length; s++) cc.isValid(e.EffectNode[s]) && e.EffectNode[s].removeFromParent(!1);
e.EffectNode = [];
}
var n = i.length;
0 == e.animAllNum && (e.animAllNum = 1);
e.animIndex = e.animAllNum;
t.scheduleOnce(function() {
e.player1Sc.setAnimation(0, i[n - e.animIndex].name, !1);
}, .5);
});
});
};
e.prototype.setEventActorAnim = function() {
var t = this;
this.player1Sc.setEventListener(function(e, o) {
if (0 == t.isShowTextrue) {
var i = o.data.name;
if (i.indexOf("effect_") >= 0) {
var s = i.split("_"), n = s[1], r = s[2];
t.addEffect(n, "q" == s[3] ? t.topLayer : t.bottomLayer, r, e.animation.name);
} else if (i.indexOf("sfx_") >= 0) {
var a = i.substring(4);
u.SoundMgr.playEffect(a);
} else if (i.indexOf("hit") >= 0) {
i.indexOf("-") && (i = i.split("-")[0]);
"whitescreen_on" != i && "whitescreen_off" != i && "blackscreen_on" != i && "blackscreen_off" != i && t.player2Sc.setAnimation(0, i, !1);
} else if (i.indexOf("on") >= 0) {
var c;
c = t.initSkill;
var l = p.getItem(c, "ActconfigNew").HitM;
if (l) {
var h = l.length;
h > 0 && "0" != l[0] && u.SoundMgr.playEffect(l[Math.floor(Math.random() * h)]);
}
} else "gobehind" === i ? t.ActorPos.setSiblingIndex(0) : "gofront" === i && t.ActorPos.setSiblingIndex(1);
}
});
};
e.prototype.reSetAnim = function() {
if (1 == this.ActorState && 1 == this.enemyState) {
this.animIndex--;
0 == this.animIndex && (this.animIndex = this.animAllNum);
this.ActorPos.x = this.ActorStartPos;
this.EnemyPos.x = this.EnemyStartPos;
this.player2Sc.skeletonData = this.skeletonData2;
for (var t = 0; t < this.EffectNode.length; t++) cc.isValid(this.EffectNode[t]) && this.EffectNode[t].removeFromParent();
this.EffectNode = [];
var e = this.player1Sc.skeletonData._skeletonCache.animations, o = this.player2Sc.skeletonData._skeletonCache.animations, i = e.length;
this.player1Sc.setAnimation(0, e[i - this.animIndex].name, !1);
this.ActorState = !1;
this.enemyState = 0 == o;
}
};
e.prototype.addEffect = function(t, e, o, i, s) {
void 0 === i && (i = "");
void 0 === s && (s = !0);
var n = new cc.Node();
this.EffectNode.push(n);
var r = n.addComponent(sp.Skeleton), a = this.bundle.get("tx/" + t + "/" + t, sp.SkeletonData), c = cc.v3();
n.getScale(c);
c.x = .25;
c.y = .25;
n.setScale(c);
r.premultipliedAlpha = !1;
e.addChild(n);
r.skeletonData = a;
r.setAnimation(0, "1", !1);
r.setEventListener(function(t, e) {
var o = e.data.name;
if (o.indexOf("sfx_") >= 0) {
var i = o.substring(4);
u.SoundMgr.playEffect(i);
}
});
};
e.prototype.checkSpecialReplace = function() {
this.bodyParts = [];
var t, e = this.bodyPartsArr.split("|");
t = this.initSkill;
for (var o = 0; o < e.length; o++) {
var i = e[o].split(",");
t == i[0] && this.bodyParts.push(i);
}
};
e.prototype.adjustPosition = function(t) {
var e;
e = this.initSkill;
for (var o = t.split("|"), i = [], s = 0; s < o.length; s++) if ((i = o[s].split(","))[0] == e) {
var n = parseInt(i[1]), r = parseInt(i[3]);
this.ActorPos.x = n;
this.ActorStartPos = n;
this.EnemyPos.x = n + r;
this.EnemyStartPos = n + r;
this.ActorPos.scale = Number(i[2]);
this.EnemyPos.scale = Number(i[2]);
this.isOver = i[4];
this.isOver && i[5] && (this.moveVx = parseInt(i[5]));
}
};
e.prototype.adjustSex = function() {
var t = p.getItem(this.initSkill, "skill"), e = 1 == d.playerInfo.entity.sex ? 1 : 0;
switch (t.sex) {
case 1:
case 2:
this.skillSex = t.sex;
break;

case 3:
this.skillSex = e;
break;

default:
this.skillSex = t.sex;
}
};
e.prototype.updateTime = function(t) {
t = 1 / 60;
if (this.isOver) {
var e = this.player1Sc.findBone("zhongxin2"), o = this.player2Sc.findBone("zhongxin2");
if (e && o) if (1 == parseInt(this.isOver)) {
if (Math.abs(this.curBone1Pos - e.worldX) > 3) {
e.worldX > 0 && (this.ActorPos.x -= this.moveVx * t);
this.curBone1Pos = e.worldX;
}
if (Math.abs(this.curBone2Pos - o.worldX) > 3) {
o.worldX > 0 && (this.EnemyPos.x -= this.moveVx * t);
this.curBone2Pos = o.worldX;
}
} else if (2 == parseInt(this.isOver)) {
if (Math.abs(this.curBone2Pos - o.worldX) > 3 && o.worldX > 0) {
this.EnemyPos.x -= this.moveVx * t;
this.curBone2Pos = o.worldX;
}
} else if (3 == parseInt(this.isOver)) {
if (Math.abs(this.curBone1Pos - e.worldX) > 3 && e.worldX > 0) {
this.ActorPos.x -= this.moveVx * t;
this.curBone1Pos = e.worldX;
}
} else if (4 == parseInt(this.isOver) && Math.abs(this.curBone1Pos - e.worldX) > 10 && e.worldX > 0) {
this.ActorPos.x -= this.moveVx * t;
this.curBone1Pos = e.worldX;
}
}
};
e.prototype.cleanupRes = function() {
var t = cc.assetManager.getBundle("singlebattle");
this.skeletonData1 && this.skeletonData1.destroy();
this.player1Sc.skeletonData && (this.player1Sc.skeletonData = null);
this.skeletonData2 && this.skeletonData2.destroy();
this.player2Sc.skeletonData && (this.player2Sc.skeletonData = null);
if (this.resDic) for (var e in this.resDic) {
var o = t.get(e, this.resDic[e]);
null == o || o.decRef();
}
this.BattleActor.active = !1;
this.enemyBattleActor.active = !1;
this.skeletonData1 = null;
this.skeletonData2 = null;
this.resDic = null;
u.SoundMgr.stopEffects();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
var e = cc.assetManager.getBundle("singlebattle");
if (e) {
e.releaseAll();
cc.assetManager.removeBundle(e);
}
};
return n([ f ], e);
}(l.UIComponent));
o.SkinAnimationUI = y;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/SoundMgr": void 0,
"../../../../scripts/models/vos/PlayerInfo": void 0,
"../../skillexhibition/utils/ExhibitionUtils": "ExhibitionUtils"
} ],