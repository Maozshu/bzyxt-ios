Player: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f715fKa3z5L+6B+rtmPEZ0+", "Player");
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
o.Player = void 0;
var a = t("../../../gameconfigs/CFMgr"), s = t("../../../utils/MadConst"), l = t("../../../core/events/MessageCenter"), c = t("../../../utils/EvName"), p = t("../../../models/RoleOtherInfo"), h = t("../../../models/UserModel"), u = t("../../../models/TowerModel"), f = t("../../../mgrs/GSceneMgr"), d = t("../../../models/DriverModel"), g = t("../components/Runner"), m = t("../components/PStater"), y = t("../../../models/SkillTable"), v = t("../../../mgrs/TimeMgr"), _ = t("../../../mgrs/SnapshotMgr"), S = t("../../../utils/LayerMask"), M = t("../../../mgrs/BundleMgr"), I = t("../../../models/SchoolSquareModel"), E = t("../../../utils/SpineUtils"), T = t("../../../net/HttpConst"), b = t("./PlayerBase"), C = cc._decorator.ccclass, A = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.armatureNode = null;
e.nonPic = null;
e.skeleton = null;
e.actName = "";
e.roleData = {};
e.aniCompleteCB = [];
e.n2ch = !1;
e.scale = s.madConst.AVATAR_SCALE;
e.nodeScale = 1;
e.startActName = "stand_F";
e.longStartActName = "long_stand";
e.inOnceAction = !1;
e.OnceActionBindFunc = null;
e.loopCount = 0;
e.shadowContainer = null;
e.entity = null;
e.textures = [];
e.shadowPool = [];
e.onStageShadows = [];
e.ballAct = null;
e.isBall = !1;
e.ngSpine = null;
e.fashion = null;
e.showFashionAnim = !0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nonPic = this.node.getChildByName("non");
this.armatureNode = this.node.getChildByName("spine");
this.skeleton = this.armatureNode.getComponent(sp.Skeleton);
this.shadowContainer = this.node.getChildByName("shadowcontainer");
this.ngSpine = this.node.getChildByName("ngSpine").getComponent(sp.Skeleton);
this.fashion = this.node.getChildByName("fashion1");
this.nonPic.active = !1;
this.scale = s.madConst.AVATAR_SCALE;
this.setPlayer();
this.addBallEffect();
this.setNGAnim();
};
e.prototype.turnOnShadow = function() {
this.schedule(this.createShadow, .05);
};
e.prototype.turnOffShadow = function() {
this.unschedule(this.createShadow);
};
e.prototype.createShadow = function() {
var t = this, e = this.getShadow(), o = e.getComponent(cc.Sprite);
_.SnapshotMgr.takeSnapshot(o.spriteFrame.getTexture(), this.skeleton.node, 0, 80);
var i = this.node.convertToWorldSpaceAR(cc.v2(0, 80));
e.setPosition(0, 80);
var n = {
node: e,
pos: i
};
this.onStageShadows.push(n);
e.opacity = 255;
(0, cc.tween)(e).to(.15, {
opacity: 0
}).call(function() {
if (t.shadowPool) {
t.shadowPool.push(e);
var o = t.onStageShadows.indexOf(n);
t.onStageShadows.splice(o, 1);
}
}).start();
};
e.prototype.getShadow = function() {
if (this.shadowPool.length <= 0) {
var t = new cc.Node();
t.setScale(1, -1);
t.groupIndex = S.LayerMask.map;
var e = t.addComponent(cc.Sprite), o = new cc.RenderTexture();
this.textures.push(o);
o.initWithSize(256, 256);
e.spriteFrame = new cc.SpriteFrame(o);
this.shadowContainer.addChild(t);
return t;
}
return this.shadowPool.pop();
};
e.prototype.addEventListeners = function() {
var t = this;
this.skeleton.setEventListener(function(e, o) {
if ("break" === o.data.name && null != t.aniCompleteCB[1]) {
t.aniCompleteCB[1]();
t.aniCompleteCB[1] = null;
}
});
this.node.on(c.EvName.MOVE_STATE_CHANGED, function() {
t.n2ch = !0;
var e = t.getComponent("Runner");
t.getComponent(m.PStater).state = e.isMoving ? m.State.STATE_MOVE : m.State.STATE_IDLE;
}, this);
this.node.on(c.EvName.DIRECTION_CHANGED, function() {
t.n2ch = !0;
}, this);
l.MessageCenter.on(T.HttpConst.FASHION_EFFECT, this.onFashionEffect, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(T.HttpConst.FASHION_EFFECT, this.onFashionEffect, this);
};
e.prototype.start = function() {
this.addEventListeners();
var t = p.RoleOtherInfo.getRoleCoatBaseData();
t.isShowName = !0;
var e = this.getComponent("PlayerTitle");
if (e) {
e.RoleId = t.roleID;
e.showRoleBaseUI(t);
}
};
e.prototype.testMethod = function(t) {
var e = this.node.convertToNodeSpaceAR(t, this.out), o = cc.rect(-30, 0, 60, 150);
this.outV2.x = e.x;
this.outV2.y = e.y;
return o.contains(this.outV2);
};
e.prototype.touchStart = function() {
p.RoleOtherInfo.isRoleTouch = !0;
l.MessageCenter.dispatch(c.EvName.STOP_PLAYER);
return !0;
};
e.prototype.touchEnd = function() {
if (this.onTouch && this.touchEndTime - this.touchStartTime >= 1e3 && p.RoleOtherInfo.isRoleTouch) {
p.RoleOtherInfo.isRoleTouch = !1;
l.MessageCenter.dispatch(c.EvName.OPEN_HURT_EVENT);
return !0;
}
return !1;
};
e.prototype.setPlayer = function() {
this.armatureNode.active = !0;
1e3 != f.GSceneMgr.curSceneID && 5e3 != f.GSceneMgr.curSceneID || .6 != this.scale && (this.scale = .8 * s.madConst.AVATAR_SCALE);
if (I.SchoolSquareModel.isLGIng || I.SchoolSquareModel.isCollective) {
this.startActName = "dazuo";
this.longStartActName = "long_dazuo";
this.getComponent(m.PStater).state = m.State.STATE_STUDY;
}
this.skeleton.setCompleteListener(this.onComplete.bind(this));
this.armatureNode.setScale(cc.v3(this.scale * this.nodeScale, this.scale * this.nodeScale, 1));
this.changePlayer();
};
e.prototype.changePlayer = function(t, e) {
var o = this;
void 0 === t && (t = !1);
void 0 === e && (e = null);
var i = this.getComponent("Costumes"), n = p.RoleOtherInfo.getRoleCoatBaseData(), r = n.equip;
0 == r && (r = n.weapnDisplayID);
t && (i.hash = "");
i.getRefreshDisplayPromise(n.sex, n.coat, n.fashi, r, n.faceStr, n.head, n.sexState, n.weaponskinId, this.startActName).then(function() {
o.skeleton && o.skeleton.setAnimation(0, o.startActName, !0);
o.setFashionAnim(n.coat, n.sex);
o.addFashionBAnim(n.sex, n.backOrnament, o.startActName);
});
};
e.prototype.getDirAniName = function() {
var t = this.getComponent(g.Runner);
return t.direction == g.Direction.UP_LEFT || t.direction == g.Direction.UP_RIGHT ? "_B" : "_F";
};
e.prototype.playAnim = function() {
var t = "left", e = "long_stand", o = this.getComponent(m.PStater), i = this.armatureNode.getComponent(sp.Skeleton), n = this.getComponent(g.Runner);
if (!n.isJump) if (o.state == m.State.STATE_IDLE) {
t = n.direction == g.Direction.UP_LEFT || n.direction == g.Direction.UP_RIGHT ? "stand_B" : "stand_F";
e = "long_stand";
} else if (o.state == m.State.STATE_MOVE) {
1 == u.TowerModel.challeageState && (n.running = 1);
if (n.direction == g.Direction.UP_LEFT || n.direction == g.Direction.UP_RIGHT) {
t = 0 == n.running ? "walk_B" : "run_B";
e = 0 == n.running ? "long_stand" : "long_run";
if (0 == n.running && n.runState) {
t = "fastwalk_B";
e = "long_run";
}
} else if (n.direction == g.Direction.RIGHT || n.direction == g.Direction.LEFT) {
t = 0 == n.running ? "walk_F2" : "run_F2";
e = 0 == n.running ? "long_stand" : "long_run";
if (0 == n.running && n.runState) {
t = "fastwalk_side";
e = "long_run";
} else 1 == n.running && n.runState && (t = "run_ce");
} else if (n.direction == g.Direction.DOWN_LEFT || n.direction == g.Direction.DOWN_RIGHT) {
t = 0 == n.running ? "walk_F1" : "run_F1";
e = 0 == n.running ? "long_stand" : "long_run";
if (0 == n.running && n.runState) {
t = "fastwalk_F1";
e = "long_run";
}
}
} else if (o.state == m.State.STATE_STUDY) {
t = "dazuo";
e = "long_dazuo";
}
this.startActName != t && i.setAnimation(0, t, !0) && (this.startActName = t);
if (this.fashion) if (o.state == m.State.STATE_STUDY || o.state == m.State.STATE_IDLE) {
this.fashion.active = !0;
this.longStartActName != e && this.fashion.getComponent(sp.Skeleton).setAnimation(0, e, !0) && (this.longStartActName = e);
} else this.fashion.active = !1;
this.setNGAnim();
this.onRoleAnimCh();
};
e.prototype.setNGAnim = function() {
var t = this, e = p.RoleOtherInfo.getDegreeLv(), o = this.getComponent(m.PStater).state;
if (this.getComponent(g.Runner).isJump || o != m.State.STATE_IDLE || 4 != e && 5 != e) this.ngSpine.node.active = !1; else {
this.ngSpine.node.setScale(cc.v3(this.scale * this.nodeScale * 1.5, this.scale * this.nodeScale * 1.5, 1));
var i = a.getItem(e, "degree").performance1;
if (this.ngSpine.skeletonData && this.ngSpine.skeletonData.name == i) {
this.ngSpine.node.active = !0;
return;
}
var n = "ui/degree/" + i + "/" + i;
E.SpineUtils.setSkeletonData(this.ngSpine.node, n, function() {
t.ngSpine.node.active = !0;
t.ngSpine.setAnimation(0, "1", !0);
});
}
};
e.prototype.setFashionAnim = function(t, e) {
var o = 0 === e ? "boy/" : "girl/", i = 100;
27e3 != t && 27001 != t && t > 1e4 && (i = 1e3);
var n = this.fashion.getComponent(sp.Skeleton), r = p.RoleOtherInfo.getRoleCoatBaseData();
if (Number(r.fashi) == t - i) {
var s = a.getItem(t, "fashionall");
if (s) {
var l = s.effect;
if (this.showFashionAnim && l && "0" != l) {
var c = l.split("|");
if (c.length > 0) for (var h = 0; h < c.length; h++) {
var u = "effect/" + o + c[h].split(",")[1];
this.fashion.active = !0;
E.SpineUtils.setSkeletonData(this.fashion, u, function() {
n.setAnimation(0, "long_stand", !0);
}, cc.assetManager.getBundle("fashion"));
}
} else {
this.cleanFashion();
this.fashion.active = !1;
}
}
} else {
this.cleanFashion();
this.fashion.active = !1;
}
};
e.prototype.cleanFashion = function() {
var t = this.fashion.getComponent(sp.Skeleton);
if (t.skeletonData) {
var e = t.skeletonData;
t.clearTracks();
t.skeletonData = null;
cc.assetManager.releaseAsset(e);
}
};
e.prototype.onComplete = function() {
this.loopCount--;
if (this.loopCount <= 0) {
this.loopCount = 0;
if (this.inOnceAction) {
this.n2ch = !0;
this.inOnceAction = !1;
this.OnceActionBindFunc && this.OnceActionBindFunc();
this.OnceActionBindFunc = null;
}
}
if (this.aniCompleteCB && null != this.aniCompleteCB[0]) {
this.aniCompleteCB[0]();
this.aniCompleteCB[0] = null;
}
};
e.prototype.playActionOnce = function(t, e, o) {
this.getComponent("Costumes").setAnimation(!1, t);
this.inOnceAction = !0;
this.loopCount = e;
this.OnceActionBindFunc = o;
};
e.prototype.setActionState = function(t, e) {
void 0 === e && (e = !0);
this.startActName = t;
this.getComponent("Costumes").setAnimation(e, t);
this.changeAnim(t);
};
e.prototype.stop = function() {
h.UserModel.setPlayerPos(cc.v2(this.node.position.x, this.node.position.y));
};
e.prototype.clearStates = function() {
this.getComponent(m.PStater).state = m.State.STATE_IDLE;
};
e.prototype.refreshLook = function(t) {
1e3 != f.GSceneMgr.curSceneID && f.GSceneMgr.curSceneID;
t.isShowName = !0;
this.roleData = t;
};
e.prototype.dispose = function() {};
e.prototype.getSpineAction = function() {
return this.armatureNode.getComponent(sp.Skeleton);
};
e.prototype.getAnimation = function() {
return this.armatureNode;
};
e.prototype.changeAnimationScale = function(t) {
this.armatureNode.setScale(cc.v3(this.scale * this.nodeScale * t, this.scale * this.nodeScale, 1));
};
e.prototype.setCurScale = function(t, e) {
void 0 === e && (e = {});
this.nodeScale = t;
this.startActName = "qi_stand_F";
1017 == p.RoleOtherInfo.mountObj.e && (this.startActName = "qi_stand_F_mirror");
this.roleData = e;
this.node.setScale(cc.v3(this.nodeScale, this.nodeScale, 1));
};
e.prototype.checkBodyState = function() {
var t = a.getTable("body");
if (!h.UserModel.entity) {
var e = t[h.UserModel.entity.getBodyType()];
e && 1 == e.body && (this.startActName = "qi_zhong");
}
};
e.prototype.setActionPlay = function(t) {
this.startActName = t;
};
e.prototype.addBallEffect = function(t) {
var e = this;
void 0 === t && (t = !1);
this.ballAct || M.default.prefabs.load("menpai/RoleBallAct", cc.Prefab, function(o, i) {
i.addRef();
var n = cc.instantiate(i);
if (cc.isValid(e.node, !0)) {
if (e.ballAct) {
e.ballAct.removeFromParent(!1);
e.ballAct.destroy();
e.ballAct = null;
}
n.groupIndex = S.LayerMask.map;
n.setPosition(cc.v3(0, e.node.height + 180));
e.node.addChild(n);
n.active = t;
n.setScale(cc.v3(1, 1));
e.ballAct = n;
}
});
};
e.prototype.setPlayerBallState = function(t) {
2 == t.stage ? this.isBall = !1 : this.isBall = !0;
this.ballAct && (2 == t.stage ? this.ballAct.active = !1 : this.ballAct.active = !0);
};
Object.defineProperty(e.prototype, "isFloating", {
get: function() {
if (this.getComponent(g.Runner).isJump) return !0;
if (7 == f.GSceneMgr.mode) return this._isFloating;
if (!d.DriverModel.getLocationMountState()) {
this._isFloating = !1;
return this._isFloating;
}
if (h.UserModel.entity && h.UserModel.entity.isFlying) {
this._isFloating = h.UserModel.entity.isFlying;
return this._isFloating;
}
return this._isFloating;
},
set: function(t) {
this._isFloating = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "curScale", {
get: function() {
return Number(this.scale);
},
set: function(t) {
t !== this.scale && (this.scale = t);
this.armatureNode && this.armatureNode.setScale(this.scale, this.scale);
},
enumerable: !1,
configurable: !0
});
e.prototype.getHasteModeBonus = function() {
if (this.entity.mp.remaining <= 0) return 0;
var t = this.entity.getEquippedSkill(2), e = y.SkillTable.getSkillLevel(t), o = a.getConstByID("56") * (1 + .01 * e);
o > 200 && (o = 200);
return o;
};
e.prototype.cleanPlayer = function() {
this.startActName = "stand_F";
this.skeleton.setAnimation(0, this.startActName, !0);
this.isBall = !1;
var t = this.getComponent("PlayerBubble");
t && t.removBubbleUI();
};
e.prototype.update = function(t) {
var e = this.getComponent(g.Runner), o = this.getComponent(m.PStater), i = 1;
e.running > 0 && !d.DriverModel.getLocationMountState() ? i = 1 + .01 * this.getHasteModeBonus() : !d.DriverModel.getLocationMountState() && e.runState && 0 == e.running && (i = 1.5);
if (o.state == m.State.STATE_MOVE && !d.DriverModel.getLocationMountState() && 1 == h.UserModel.moveMode) {
var n = h.UserModel.entity, r = v.TimeMgr.getSTimestamp(), s = p.RoleOtherInfo.supplyPackageTime - r;
n.consumeMp(s > 0 ? 0 : a.getConstByID("57") * t * (1 - .01 * n.qgMpCostRd.finalValue));
if (n.mp.remaining <= 0) {
l.MessageCenter.dispatch(c.EvName.ON_USINGQG_CHANGE, !1);
i = 1;
e.running = 0;
this.turnOffShadow();
l.MessageCenter.dispatch(c.EvName.ON_RESET_CHANGE, !1);
}
}
if (i !== e.coe) {
e.coe = i;
this.n2ch = !0;
}
if (this.n2ch) {
this.n2ch = !1;
this.playAnim();
if (e.direction == g.Direction.RIGHT || e.direction == g.Direction.DOWN_RIGHT || e.direction == g.Direction.UP_RIGHT) {
this.armatureNode.setScale(-this.scale * this.nodeScale, this.scale * this.nodeScale);
this.fashion.setScale(-1 * this.scale, 1 * this.scale);
} else {
this.armatureNode.setScale(this.scale * this.nodeScale, this.scale * this.nodeScale);
this.fashion.setScale(1 * this.scale, 1 * this.scale);
}
}
for (var u = 0; u < this.onStageShadows.length; ++u) {
var f = this.onStageShadows[u], y = this.node.convertToNodeSpaceAR(f.pos);
f.node.setPosition(y);
}
if (this.isBall && this.ballAct) {
this.isBall = !1;
this.ballAct.active = !0;
this.ballAct.getComponent("RoleBallAct").playAni();
}
this.updateFashionB(this.armatureNode.scaleX, this.skeleton.findBone("shenti2"));
};
e.prototype.onFashionEffect = function(t, e) {
if (1 == e.eRet) {
this.fashion.active = 0 != e.fashionEffect;
p.RoleOtherInfo.fashionEffect = e.fashionEffect;
p.RoleOtherInfo.getRoleCoatBaseData();
}
};
e.prototype.onDestroy = function() {
this.aniCompleteCB = null;
this.isBall = !1;
l.MessageCenter.removeAll(this);
this.node.targetOff(this);
this.turnOffShadow();
for (var e = 0; e < this.textures.length; ++e) this.textures[e].destroy();
t.prototype.onDestroy.call(this);
this.removeEventListeners();
};
return r([ C ], e);
}(b.PlayerBase);
o.Player = A;
cc._RF.pop();
}, {
"../../../core/events/MessageCenter": "MessageCenter",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../mgrs/BundleMgr": "BundleMgr",
"../../../mgrs/GSceneMgr": "GSceneMgr",
"../../../mgrs/SnapshotMgr": "SnapshotMgr",
"../../../mgrs/TimeMgr": "TimeMgr",
"../../../models/DriverModel": "DriverModel",
"../../../models/RoleOtherInfo": "RoleOtherInfo",
"../../../models/SchoolSquareModel": "SchoolSquareModel",
"../../../models/SkillTable": "SkillTable",
"../../../models/TowerModel": "TowerModel",
"../../../models/UserModel": "UserModel",
"../../../net/HttpConst": "HttpConst",
"../../../utils/EvName": "EvName",
"../../../utils/LayerMask": "LayerMask",
"../../../utils/MadConst": "MadConst",
"../../../utils/SpineUtils": "SpineUtils",
"../components/PStater": "PStater",
"../components/Runner": "Runner",
"./PlayerBase": "PlayerBase"
} ],