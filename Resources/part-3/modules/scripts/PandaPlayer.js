PandaPlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e9058vgqcdBvJtY9TVwUEQW", "PandaPlayer");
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
o.PandaPlayer = void 0;
var a = t("../../../mgrs/BundleMgr"), s = t("../../../mgrs/GSceneMgr"), l = t("../../../gamescenes/objects/roles/Player"), c = t("../../../gamescenes/objects/components/Runner"), p = t("../../../gamescenes/objects/components/PStater"), h = t("../../../core/events/MessageCenter"), u = t("../../../models/UserModel"), f = t("../../../mgrs/TimeMgr"), d = t("../../../models/RoleOtherInfo"), g = t("../../../gameconfigs/CFMgr"), m = t("../../../utils/EvName"), y = cc._decorator.ccclass, v = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.skeletonData = null;
e.startActName = "idle";
return e;
}
e.prototype.onLoad = function() {
this.nonPic = this.node.getChildByName("non");
this.armatureNode = this.node.getChildByName("spine");
this.skeleton = this.armatureNode.getComponent(sp.Skeleton);
this.nonPic.active = !1;
this.setPlayer();
};
e.prototype.setPlayer = function() {
var t = this;
this.scale = 1;
this.nonPic.active = !1;
this.armatureNode.active = !0;
1e3 != s.GSceneMgr.curSceneID && 5e3 != s.GSceneMgr.curSceneID || (this.scale = .8);
this.armatureNode.setScale(cc.v3(this.scale * this.nodeScale, this.scale * this.nodeScale, 1));
var e = this.armatureNode.getComponent(sp.Skeleton);
a.default.colorBd.load("xiongmaoren/panda", sp.SkeletonData, function(o, i) {
i.addRef();
e.skeletonData = i;
e.setAnimation(0, t.startActName, !0);
t.skeletonData = i;
});
};
e.prototype.refreshLook = function(t) {
t.sex, t.age;
t.isShowName = !0;
this.roleData = t;
};
e.prototype.setAnimation = function(t, e) {
void 0 === e && (e = !0);
this.skeleton.setAnimation(0, t, e);
};
e.prototype.playAnim = function() {
var t = this.getComponent(c.Runner), e = this.getComponent(p.PStater), o = "idle", i = this.armatureNode.getComponent(sp.Skeleton);
t.running = 1;
e.state == p.State.STATE_IDLE ? o = "idle" : e.state == p.State.STATE_MOVE ? o = "run" : e.state == p.State.STATE_STUDY && (o = "dazuo");
i.setAnimation(0, o, !0);
};
e.prototype.addFighttingEffect = function() {};
e.prototype.setPlayerFightState = function() {};
e.prototype.cleanPlayer = function() {
this.startActName = "idle";
this.skeleton.setAnimation(0, this.startActName, !0);
};
e.prototype.update = function(t) {
var e = this.getComponent(c.Runner), o = this.getComponent(p.PStater), i = 1;
e.running > 0 && 1 == u.UserModel.moveMode && o.state == p.State.STATE_MOVE ? i = 1 + .01 * this.getHasteModeBonus() : e.runState && o.state == p.State.STATE_MOVE && (i = 1.5);
if (o.state == p.State.STATE_MOVE && 1 == u.UserModel.moveMode) {
var n = u.UserModel.entity, r = f.TimeMgr.getSTimestamp(), a = d.RoleOtherInfo.supplyPackageTime - r;
n.consumeMp(a > 0 ? 0 : g.getConstByID("57") * t * (1 - .01 * n.qgMpCostRd.finalValue));
if (n.mp.remaining <= 0) {
h.MessageCenter.dispatch(m.EvName.ON_USINGQG_CHANGE, !1);
i = 1;
e.running = 0;
this.turnOffShadow();
h.MessageCenter.dispatch(m.EvName.ON_RESET_CHANGE, !1);
}
}
if (i !== e.coe) {
e.coe = i;
this.n2ch = !0;
}
if (this.n2ch) {
this.n2ch = !1;
this.playAnim();
e.direction == c.Direction.RIGHT || e.direction == c.Direction.DOWN_RIGHT || e.direction == c.Direction.UP_RIGHT ? this.armatureNode.setScale(this.scale * this.nodeScale, this.scale * this.nodeScale) : this.armatureNode.setScale(-this.scale * this.nodeScale, this.scale * this.nodeScale);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
if (this.skeletonData) {
this.skeletonData.decRef();
this.skeletonData = null;
}
};
return r([ y ], e);
}(l.Player);
o.PandaPlayer = v;
cc._RF.pop();
}, {
"../../../core/events/MessageCenter": "MessageCenter",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../gamescenes/objects/components/PStater": "PStater",
"../../../gamescenes/objects/components/Runner": "Runner",
"../../../gamescenes/objects/roles/Player": "Player",
"../../../mgrs/BundleMgr": "BundleMgr",
"../../../mgrs/GSceneMgr": "GSceneMgr",
"../../../mgrs/TimeMgr": "TimeMgr",
"../../../models/RoleOtherInfo": "RoleOtherInfo",
"../../../models/UserModel": "UserModel",
"../../../utils/EvName": "EvName"
} ],