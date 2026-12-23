PlayerAvatar: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f9bf2EfzexILIVgm3sx+8Tr", "PlayerAvatar");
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
o.PlayerAvatar = void 0;
var a = t("../../../gameconfigs/CFMgr"), s = t("../../../mgrs/BundleMgr"), l = t("../../../utils/MadUtilsTS"), c = t("../../../utils/LayerMask"), p = t("../../../utils/MadConst"), h = t("../../../core/ui/mgrs/PopUpMgr"), u = t("../../../mgrs/LayerMgr"), f = t("../../../models/SchoolSquareModel"), d = t("../../../mgrs/GSceneMgr"), g = t("../../../utils/EvName"), m = t("../components/PStater"), y = t("../components/Runner"), v = t("../../../utils/SpineUtils"), _ = t("./PlayerBase"), S = cc._decorator.ccclass, M = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nonPic = null;
e.armatureNode = null;
e.skeleton = null;
e.fashion = null;
e.n2ch = !1;
e.scale = p.madConst.AVATAR_SCALE;
e.roleData = {};
e.fAct = null;
e.ballAct = null;
e.boatID = 0;
e.animation = null;
e.RoleId = null;
e.isFight = !1;
e.isBall = !1;
e.callback = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nonPic = this.node.getChildByName("non");
this.armatureNode = this.node.getChildByName("spine");
this.fashion = this.node.getChildByName("fashion1");
this.skeleton = this.armatureNode.getComponent(sp.Skeleton);
this.addFighttingEffect();
this.addBallEffect();
this.addEventListeners();
this.nonPic.active = !1;
};
e.prototype.addEventListeners = function() {
var t = this;
this.node.on(g.EvName.MOVE_STATE_CHANGED, function() {
t.n2ch = !0;
var e = t.getComponent(y.Runner);
t.getComponent(m.PStater).state = e.isMoving ? m.State.STATE_MOVE : m.State.STATE_IDLE;
}, this);
this.node.on(g.EvName.DIRECTION_CHANGED, function() {
t.n2ch = !0;
}, this);
};
e.prototype.removeEventListeners = function() {};
e.prototype.start = function() {
this.armatureNode.active = !0;
this.getComponent(y.Runner).speed = 150;
this.setPlayer();
var t = this.getComponent("PlayerTitle");
if (t) {
t.RoleId = this.roleData.roleID;
t.showRoleBaseUI(this.roleData);
}
var e = this.getComponent("PlayerBubble");
e && (e.RoleId = this.roleData.roleID);
};
e.prototype.setPlayer = function() {
var t = this.roleData.sex, e = this.roleData.face, o = this.roleData.fashi, i = this.roleData.coat, n = this.roleData.head, r = this.roleData.sexState, s = this.roleData.equip, c = this.roleData.weaponskinId, p = a.getItem(this.roleData.school + 1, "schooluniform");
0 == o && (o = p.uniform1);
0 == i && (i = p.uniform2);
this.boatID = parseInt(this.roleData.BoatId);
if (this.roleData.BoatId > 0 && 40038 == d.GSceneMgr.getCurSceneID()) {
this.nonPic.active = !1;
this.armatureNode.active = !0;
this.scale = 1;
this.addSpineAction(this.armatureNode, "ui/haizhan_chuan/chuan_" + this.roleData.BoatId, 1, "stand_A");
this.fashion.active = !1;
} else {
var h = this.getComponent("Costumes"), u = l.MadUtilsTS.getAppearanceValueImage(r, this.roleData.age, e, this.roleData);
h.hash = "";
this.roleData.hasOwnProperty("isUseColor") && this.roleData.isUseColor && h.setUseColorBundle();
h.refreshDisplay(t, i, o, s, u, n, r, c, this.animation, this.callback);
this.setFashionAnim(i, t, o);
this.addFashionBAnim(t, this.roleData.backOrnament, this.animation);
}
};
e.prototype.getHash = function() {
return this.getComponent("Costumes").hash;
};
e.prototype.testMethod = function(t) {
var e = this.node.convertToNodeSpaceAR(t, this.out), o = cc.rect(-30, 0, 60, 150);
this.outV2.x = e.x;
this.outV2.y = e.y;
return o.contains(this.outV2);
};
e.prototype.touchStart = function() {
return !0;
};
e.prototype.touchEnd = function() {
var t = this;
if (7 == d.GSceneMgr.mode && (null == this.fAct || !this.fAct.active)) {
s.default.prefabs.load("menpai/fightBtn", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
h.PopUpMgr.addPopUp(i, u.LayerMgr.roleControlLayer, h.Modal.Transparent);
i.addComponent("FightBtn").getRoleControlPos(t.node);
});
f.SchoolSquareModel.studyRoleID = this.RoleId;
}
return !0;
};
e.prototype.refreshLook = function(t, e, o, i) {
void 0 === e && (e = !0);
void 0 === o && (o = "stand_F");
this.nonPic = this.node.getChildByName("non");
this.armatureNode = this.node.getChildByName("spine");
null == this.animation && (this.animation = o);
this.callback = i;
this.roleData = t;
};
e.prototype.setAnimation = function(t, e) {
void 0 === e && (e = !0);
this.animation = t;
this.skeleton.setAnimation(0, t, e);
};
e.prototype.setActionState = function(t, e) {
void 0 === e && (e = !0);
this.animation = t;
this.getComponent("Costumes").setAnimation(e, t);
this.changeAnim(t);
};
e.prototype.playAnim = function() {
var t = this.getComponent(y.Runner), e = this.getComponent(m.PStater), o = "walk_F1", i = "long_stand", n = this.armatureNode.getComponent(sp.Skeleton);
t.running = 1;
if (this.boatID > 0 && 40038 == d.GSceneMgr.getCurSceneID()) this.booatPlayActionName(); else {
if (e.state == m.State.STATE_IDLE) {
o = t.direction == y.Direction.UP_LEFT || t.direction == y.Direction.UP_RIGHT ? "stand_B" : "stand_F";
i = "long_stand";
} else if (e.state == m.State.STATE_MOVE) {
if (t.direction == y.Direction.UP_LEFT || t.direction == y.Direction.UP_RIGHT) {
o = 0 == t.running ? "walk_B" : "run_B";
i = 0 == t.running ? "long_stand" : "long_run";
} else if (t.direction == y.Direction.RIGHT || t.direction == y.Direction.LEFT) {
o = 0 == t.running ? "walk_F2" : "fastwalk_side";
i = 0 == t.running ? "long_stand" : "long_run";
} else if (t.direction == y.Direction.DOWN_LEFT || t.direction == y.Direction.DOWN_RIGHT) {
o = 0 == t.running ? "walk_F1" : "run_F1";
i = 0 == t.running ? "long_stand" : "long_run";
}
} else if (e.state == m.State.STATE_STUDY) {
o = "dazuo";
i = "long_dazuo";
}
this.animation = o;
n.setAnimation(0, o, !0);
if (this.fashion) if (e.state == m.State.STATE_STUDY || e.state == m.State.STATE_IDLE) {
this.fashion.active = !0;
this.fashion.getComponent(sp.Skeleton).setAnimation(0, i, !0);
} else this.fashion.active = !1;
this.onRoleAnimCh();
}
};
e.prototype.booatPlayActionName = function() {
var t = this.getComponent(y.Runner), e = this.getComponent(m.PStater), o = "walk_F1", i = this.armatureNode.getComponent(sp.Skeleton);
t.running = 1;
if (e.state == m.State.STATE_IDLE) o = t.direction == y.Direction.UP_LEFT || t.direction == y.Direction.UP_RIGHT ? "stand_A" : t.direction == y.Direction.LEFT || t.direction == y.Direction.RIGHT ? "stand_A" : "stand_B"; else {
if (e.state != m.State.STATE_MOVE) return;
o = t.direction == y.Direction.UP_LEFT || t.direction == y.Direction.UP_RIGHT ? "walk_A" : t.direction == y.Direction.LEFT || t.direction == y.Direction.RIGHT ? "walk_A" : "walk_B";
}
this.animation = o;
i.setAnimation(0, o, !0);
};
e.prototype.addFighttingEffect = function(t) {
var e = this;
void 0 === t && (t = !1);
var o = this;
this.fAct || s.default.prefabs.load("fuben/RoleFighttingAct", cc.Prefab, function(i, n) {
n.addRef();
var r = cc.instantiate(n);
if (cc.isValid(e.node, !0)) {
r.groupIndex = c.LayerMask.map;
r.setPosition(cc.v3(0, e.node.height + 180));
o.node.addChild(r);
r.active = t;
r.setScale(cc.v3(1, 1));
e.fAct = r;
}
});
};
e.prototype.setPlayerFightState = function(t) {
2 == t.stage ? this.isFight = !1 : this.isFight = !0;
this.fAct ? 2 == t.stage && (this.fAct.active = !1) : this.addFighttingEffect();
};
e.prototype.addBallEffect = function(t) {
var e = this;
void 0 === t && (t = !1);
this.ballAct || s.default.prefabs.load("menpai/RoleBallAct", cc.Prefab, function(t, o) {
o.addRef();
var i = cc.instantiate(o);
if (cc.isValid(e.node, !0)) {
i.groupIndex = c.LayerMask.map;
i.setPosition(cc.v3(0, e.node.height + 180));
e.node.addChild(i);
i.active = e.isBall;
i.setScale(cc.v3(1, 1));
e.ballAct = i;
e.isBall && e.ballAct.getComponent("RoleBallAct").playAni();
}
});
};
e.prototype.setPlayerBallState = function(t) {
2 == t.stage ? this.isBall = !1 : this.isBall = !0;
this.ballAct && (2 == t.stage ? this.ballAct.active = !1 : this.ballAct.active = !0);
};
e.prototype.stop = function() {
this.getComponent(m.PStater).state = m.State.STATE_IDLE;
};
e.prototype.cleanPlayer = function() {
this.getComponent("PStater").state = m.State.STATE_IDLE;
var t = this.getComponent("Runner");
t.coe = 1;
t.speed = 200;
t.running = 0;
t.runState = !1;
t.stop();
this.animation = "stand_F";
this.skeleton.setAnimation(0, this.animation, !0);
var e = this.getComponent("PlayerBubble");
e && e.removBubbleUI();
};
e.prototype.update = function() {
if (this.n2ch) {
this.n2ch = !1;
var t = this.getComponent(y.Runner);
this.playAnim();
if (t.direction == y.Direction.RIGHT || t.direction == y.Direction.DOWN_RIGHT || t.direction == y.Direction.UP_RIGHT) if (this.boatID > 0 && 40038 == d.GSceneMgr.getCurSceneID()) this.armatureNode.setScale(cc.v3(this.scale, this.scale, 1)); else {
this.armatureNode.setScale(cc.v3(-this.scale, this.scale, 1));
this.fashion.setScale(-1 * this.scale, 1 * this.scale);
} else if (this.boatID > 0 && 40038 == d.GSceneMgr.getCurSceneID()) this.armatureNode.setScale(cc.v3(-this.scale, this.scale, 1)); else {
this.armatureNode.setScale(cc.v3(this.scale, this.scale, 1));
this.fashion.setScale(1 * this.scale, 1 * this.scale);
}
}
if (this.isFight && this.fAct) {
this.isFight = !1;
this.fAct.active = !0;
this.fAct.getComponent("FighttingAct").playAni();
}
if (this.isBall && this.ballAct) {
this.isBall = !1;
this.ballAct.active = !0;
this.ballAct.getComponent("RoleBallAct").playAni();
}
this.updateFashionB(this.armatureNode.scaleX, this.skeleton.findBone("shenti2"));
};
e.prototype.setFashionAnim = function(t, e, o) {
var i = this, n = 0 === e ? "boy/" : "girl/", r = 100;
27e3 != t && 27001 != t && t > 1e4 && (r = 1e3);
if (o == t - r) {
var s = a.getItem(t, "fashionall");
if (s) {
var l = s.effect;
if (l && "0" != l) {
var c = l.split("|");
if (c.length > 0) for (var p = 0; p < c.length; p++) {
var h = "effect/" + n + c[p].split(",")[1];
this.fashion.active = !0;
v.SpineUtils.setSkeletonData(this.fashion, h, function() {
i.fashion.getComponent(sp.Skeleton).setAnimation(0, "long_stand", !0);
}, cc.assetManager.getBundle("fashion"));
}
} else {
this.fashion.active = !1;
this.cleanFashion();
}
}
} else {
this.fashion.active = !1;
this.cleanFashion();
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
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.node.targetOff(this);
};
return r([ S ], e);
}(_.PlayerBase);
o.PlayerAvatar = M;
cc._RF.pop();
}, {
"../../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../mgrs/BundleMgr": "BundleMgr",
"../../../mgrs/GSceneMgr": "GSceneMgr",
"../../../mgrs/LayerMgr": "LayerMgr",
"../../../models/SchoolSquareModel": "SchoolSquareModel",
"../../../utils/EvName": "EvName",
"../../../utils/LayerMask": "LayerMask",
"../../../utils/MadConst": "MadConst",
"../../../utils/MadUtilsTS": "MadUtilsTS",
"../../../utils/SpineUtils": "SpineUtils",
"../components/PStater": "PStater",
"../components/Runner": "Runner",
"./PlayerBase": "PlayerBase"
} ],