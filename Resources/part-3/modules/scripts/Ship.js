Ship: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3a3c8s4EUZDJbwDxdmxP9sv", "Ship");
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
o.Ship = void 0;
var a = t("../../../gameconfigs/CFMgr"), s = t("../TouchableObj"), l = t("../../../utils/MadConst"), c = t("../../../core/events/MessageCenter"), p = t("../../../utils/EvName"), h = t("../../../models/RoleOtherInfo"), u = t("../../../models/UserModel"), f = t("../components/Runner"), d = t("../components/PStater"), g = t("../../../mgrs/BundleMgr"), m = t("../../../models/SkillTable"), y = t("../../../models/DriverModel"), v = t("../../../mgrs/TimeMgr"), _ = cc._decorator.ccclass, S = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.armatureNode = null;
e.nonPic = null;
e.skeleton = null;
e.skeletonData = null;
e.n2ch = !1;
e.actName = "";
e.scale = l.madConst.AVATAR_SCALE;
e.nodeScale = 1;
e.curSexId = 0;
e.startActName = "stand_F";
e.roleData = {};
e.rv = 1;
e.entity = null;
return e;
}
e.prototype.onLoad = function() {
this.nonPic = this.node.getChildByName("non");
this.armatureNode = this.node.getChildByName("spine");
this.skeleton = this.armatureNode.getComponent(sp.Skeleton);
this.nonPic.active = !1;
this.setPlayer();
this.addEventListeners();
};
e.prototype.addEventListeners = function() {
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
e.prototype.removeEventListeners = function() {};
e.prototype.start = function() {
var t = h.RoleOtherInfo.getRoleCoatBaseData();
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
e.prototype.setPlayer = function() {
var t = this, e = this.armatureNode.getComponent(sp.Skeleton);
this.nonPic.active = !1;
this.armatureNode.active = !0;
this.scale = 1;
g.default.common.load("ui/uiSpine/boat/boat", sp.SkeletonData, function(o, i) {
i.addRef();
t.skeletonData = i;
e.skeletonData = i;
e.setAnimation(0, "left", !0);
});
this.armatureNode.setScale(cc.v3(this.scale * this.nodeScale, this.scale * this.nodeScale, 1));
};
e.prototype.getDirAniName = function() {
var t = this.getComponent(f.Runner);
return t.direction == f.Direction.UP_LEFT || t.direction == f.Direction.UP_RIGHT ? "_B" : "_F";
};
e.prototype.playAnim = function() {
var t = "left", e = this.armatureNode.getComponent(sp.Skeleton), o = this.getComponent(f.Runner);
o.direction == f.Direction.UP_LEFT || o.direction == f.Direction.UP_RIGHT ? t = "up" : o.direction == f.Direction.LEFT ? t = "left" : o.direction == f.Direction.DOWN_LEFT || o.direction == f.Direction.DOWN_RIGHT ? t = "down" : o.direction == f.Direction.RIGHT && (t = "right");
e.setAnimation(0, t, !0);
};
e.prototype.stop = function() {
u.UserModel.setPlayerPos(cc.v2(this.node.position.x, this.node.position.y));
};
e.prototype.clearStates = function() {
this.getComponent(d.PStater).state = d.State.STATE_IDLE;
};
e.prototype.refreshLook = function(t) {
var e = t.sex;
t.age;
this.curSexId = e;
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
e.prototype.setActionPlay = function(t) {
this.startActName = t;
};
e.prototype.getHasteModeBonus = function() {
if (this.entity.mp.remaining <= 0) return 0;
var t = this.entity.getEquippedSkill(2), e = m.SkillTable.getSkillLevel(t), o = a.getConstByID("56") * (1 + .01 * e);
o > 200 && (o = 200);
return o;
};
e.prototype.cleanPlayer = function() {
this.startActName = "stand_F";
this.skeleton.setAnimation(0, this.startActName, !0);
};
e.prototype.update = function(t) {
var e = this.getComponent(f.Runner), o = this.getComponent(d.PStater), i = 1;
e.running > 0 && !y.DriverModel.getLocationMountState() ? i = 1 + .01 * this.getHasteModeBonus() : !y.DriverModel.getLocationMountState() && e.runState && 0 == e.running && (i = 1.5);
if (o.state == d.State.STATE_MOVE && 1 == u.UserModel.moveMode) {
var n = u.UserModel.entity, r = v.TimeMgr.getSTimestamp(), s = h.RoleOtherInfo.supplyPackageTime - r;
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
this.armatureNode.setScale(this.scale * this.nodeScale, this.scale * this.nodeScale);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.removeEventListeners();
if (this.skeletonData) {
this.skeletonData.decRef();
this.skeletonData = null;
}
};
return r([ _ ], e);
}(s.TouchableObj);
o.Ship = S;
cc._RF.pop();
}, {
"../../../core/events/MessageCenter": "MessageCenter",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../mgrs/BundleMgr": "BundleMgr",
"../../../mgrs/TimeMgr": "TimeMgr",
"../../../models/DriverModel": "DriverModel",
"../../../models/RoleOtherInfo": "RoleOtherInfo",
"../../../models/SkillTable": "SkillTable",
"../../../models/UserModel": "UserModel",
"../../../utils/EvName": "EvName",
"../../../utils/MadConst": "MadConst",
"../TouchableObj": "TouchableObj",
"../components/PStater": "PStater",
"../components/Runner": "Runner"
} ],