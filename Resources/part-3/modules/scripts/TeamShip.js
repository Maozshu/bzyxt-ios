TeamShip: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "be362ca/P5LEZy1nfXPhFX3", "TeamShip");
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
o.TeamShip = void 0;
var a = t("../../../gameconfigs/CFMgr"), s = t("../TouchableObj"), l = t("../../../utils/MadConst"), c = t("../../../core/events/MessageCenter"), p = t("../../../utils/EvName"), h = t("../../../models/RoleOtherInfo"), u = t("../../../models/UserModel"), f = t("../components/Runner"), d = t("../components/PStater"), g = t("../../../mgrs/BundleMgr"), m = t("../../../mgrs/TimeMgr"), y = t("../../../models/SkillTable"), v = cc._decorator.ccclass, _ = function(e) {
n(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.armatureNode = null;
t.nonPic = null;
t.skeleton = null;
t.skeletonData = null;
t.n2ch = !1;
t.actName = "";
t.scale = l.madConst.AVATAR_SCALE;
t.nodeScale = 1;
t.boatScale = -1;
t.curSexId = 0;
t.startActName = "stand_F";
t.roleData = {};
t.rv = 1;
t.entity = null;
return t;
}
o.prototype.onLoad = function() {
this.nonPic = this.node.getChildByName("non");
this.armatureNode = this.node.getChildByName("spine");
this.skeleton = this.armatureNode.getComponent(sp.Skeleton);
this.nonPic.active = !1;
this.setPlayer();
this.addEventListeners();
};
o.prototype.addEventListeners = function() {
var t = this;
this.node.on(p.EvName.MOVE_STATE_CHANGED, function() {
t.n2ch = !0;
var e = t.getComponent("Runner");
t.getComponent(d.PStater).state = e.isMoving ? d.State.STATE_MOVE : d.State.STATE_IDLE;
t.stop();
}, this);
this.node.on(p.EvName.DIRECTION_CHANGED, function() {
t.n2ch = !0;
}, this);
};
o.prototype.removeEventListeners = function() {};
o.prototype.start = function() {
var t = h.RoleOtherInfo.getRoleCoatBaseData();
t.isShowName = !0;
var e = this.getComponent("PlayerTitle");
if (e) {
e.RoleId = t.roleID;
e.showRoleBaseUI(t);
}
};
o.prototype.testMethod = function(t) {
var e = this.node.convertToNodeSpaceAR(t, this.out), o = cc.rect(-30, 0, 60, 150);
this.outV2.x = e.x;
this.outV2.y = e.y;
return o.contains(this.outV2);
};
o.prototype.touchStart = function() {
return !1;
};
o.prototype.touchEnd = function() {
return !1;
};
o.prototype.setPlayer = function() {
var e = this;
this.scale = 1;
var o = this.armatureNode.getComponent(sp.Skeleton);
this.armatureNode.setScale(cc.v3(this.scale * this.nodeScale, this.scale * this.nodeScale, 1));
this.nonPic.active = !1;
this.armatureNode.active = !0;
Promise.resolve().then(function() {
return t("../../../models/CopyTeamModel");
}).then(function(t) {
var i = t.CopyTeamModel.getRoleBoatID();
g.default.common.load("ui/haizhan_chuan/chuan_" + i, sp.SkeletonData, function(t, i) {
i.addRef();
e.skeletonData = i;
o.skeletonData = i;
o.setAnimation(0, "stand_A", !0);
});
});
};
o.prototype.getDirAniName = function() {
var t = this.getComponent(f.Runner);
return t.direction == f.Direction.UP_LEFT || t.direction == f.Direction.UP_RIGHT ? "_B" : "_F";
};
o.prototype.playAnim = function() {
var t = "stand", e = this.armatureNode.getComponent(sp.Skeleton), o = this.getComponent(d.PStater), i = this.getComponent(f.Runner);
t = o.state == d.State.STATE_IDLE ? "stand" : "walk";
i.direction == f.Direction.UP_LEFT || i.direction == f.Direction.UP_RIGHT || i.direction == f.Direction.LEFT || i.direction == f.Direction.RIGHT ? t += "_A" : t += "_B";
e.setAnimation(0, t, !0);
};
o.prototype.stop = function() {
u.UserModel.setPlayerPos(cc.v2(this.node.position.x, this.node.position.y));
};
o.prototype.clearStates = function() {
this.getComponent(d.PStater).state = d.State.STATE_IDLE;
};
o.prototype.refreshLook = function(t) {
var e = t.sex;
t.age;
this.curSexId = e;
t.isShowName = !0;
this.roleData = t;
};
o.prototype.dispose = function() {};
o.prototype.getSpineAction = function() {
return this.armatureNode.getComponent(sp.Skeleton);
};
o.prototype.getAnimation = function() {
return this.armatureNode;
};
o.prototype.changeAnimationScale = function(t) {
this.armatureNode.setScale(cc.v3(this.scale * this.nodeScale * t, this.scale * this.nodeScale, 1));
};
o.prototype.setActionPlay = function(t) {
this.startActName = t;
};
o.prototype.getHasteModeBonus = function() {
if (this.entity.mp.remaining <= 0) return 0;
var t = this.entity.getEquippedSkill(2), e = y.SkillTable.getSkillLevel(t), o = a.getConstByID("56") * (1 + .01 * e);
o > 200 && (o = 200);
return o;
};
o.prototype.cleanPlayer = function() {
this.startActName = "stand_F";
this.skeleton.setAnimation(0, this.startActName, !0);
};
o.prototype.update = function(t) {
var e = this.getComponent(f.Runner), o = this.getComponent(d.PStater), i = 1;
e.running > 0 && (i = 1 + .01 * this.getHasteModeBonus());
if (o.state == d.State.STATE_MOVE && 1 == u.UserModel.moveMode) {
var n = u.UserModel.entity, r = m.TimeMgr.getSTimestamp(), s = h.RoleOtherInfo.supplyPackageTime - r;
n.consumeMp(s > 0 ? 0 : a.getConstByID("57") * t * (1 - .01 * n.qgMpCostRd.finalValue));
if (n.mp.remaining <= 0) {
c.MessageCenter.dispatch(p.EvName.ON_USINGQG_CHANGE, !1);
i = 1;
e.running = 0;
}
}
if (i !== e.coe) {
e.coe = i;
this.n2ch = !0;
}
if (this.n2ch) {
this.n2ch = !1;
this.playAnim();
var l = this.getComponent(f.Runner);
l.direction == f.Direction.RIGHT || l.direction == f.Direction.DOWN_RIGHT || l.direction == f.Direction.UP_RIGHT ? this.armatureNode.setScale(-this.scale * this.boatScale, this.scale) : this.armatureNode.setScale(this.scale * this.boatScale, this.scale);
}
};
o.prototype.onDestroy = function() {
e.prototype.onDestroy.call(this);
this.removeEventListeners();
if (this.skeletonData) {
this.skeletonData.decRef();
this.skeletonData = null;
}
};
return r([ v ], o);
}(s.TouchableObj);
o.TeamShip = _;
cc._RF.pop();
}, {
"../../../core/events/MessageCenter": "MessageCenter",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../mgrs/BundleMgr": "BundleMgr",
"../../../mgrs/TimeMgr": "TimeMgr",
"../../../models/CopyTeamModel": "CopyTeamModel",
"../../../models/RoleOtherInfo": "RoleOtherInfo",
"../../../models/SkillTable": "SkillTable",
"../../../models/UserModel": "UserModel",
"../../../utils/EvName": "EvName",
"../../../utils/MadConst": "MadConst",
"../TouchableObj": "TouchableObj",
"../components/PStater": "PStater",
"../components/Runner": "Runner"
} ],