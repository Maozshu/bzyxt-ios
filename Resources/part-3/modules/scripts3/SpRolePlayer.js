SpRolePlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "17203sWl6VCuo8QHKyYZSRX", "SpRolePlayer");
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
};
Object.defineProperty(o, "__esModule", {
value: !0
});
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/gamescenes/objects/components/PStater"), c = t("../../../../scripts/gamescenes/objects/components/Runner"), p = t("../../../../scripts/gamescenes/objects/roles/Player"), l = t("../../../../scripts/mgrs/BundleMgr"), h = t("../../../../scripts/mgrs/GSceneMgr"), u = t("../../../../scripts/mgrs/TimeMgr"), d = t("../../../../scripts/models/RoleOtherInfo"), g = t("../../../../scripts/models/UserModel"), m = t("../../../../scripts/utils/EvName"), f = t("../../../../scripts/gameconfigs/CFMgr"), y = cc._decorator.ccclass, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.skeletonData = null;
e.formStr = "";
e.startActName = "stand";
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
this.nodeScale = .7;
this.nonPic.active = !1;
this.armatureNode.active = !0;
1e3 != h.GSceneMgr.curSceneID && 5e3 != h.GSceneMgr.curSceneID || (this.scale = .8);
this.armatureNode.setScale(cc.v3(this.scale * this.nodeScale, this.scale * this.nodeScale, 1));
var e = this.armatureNode.getComponent(sp.Skeleton), o = this.formStr.split(",");
1 == parseInt(o[0]) && l.default.colorAvatars.load("friend/" + o[1], sp.SkeletonData, function(o, i) {
if (o) cc.error(o); else if (cc.isValid(e)) {
i.addRef();
e.skeletonData = i;
e.setAnimation(0, t.startActName, !0);
t.skeletonData = i;
}
});
};
e.prototype.playAnim = function() {
var t = this.getComponent(c.Runner), e = this.getComponent(a.PStater), o = "stand", i = this.armatureNode.getComponent(sp.Skeleton);
t.running = 1;
e.state == a.State.STATE_MOVE && (o = "walk");
i.setAnimation(0, o, !0);
};
e.prototype.cleanPlayer = function() {
var t;
this.startActName = "stand";
null === (t = this.skeleton) || void 0 === t || t.setAnimation(0, this.startActName, !0);
};
e.prototype.update = function(t) {
var e = this.getComponent(c.Runner), o = this.getComponent(a.PStater), i = 1;
e.running > 0 && 1 == g.UserModel.moveMode && o.state == a.State.STATE_MOVE ? i = 1 + .01 * this.getHasteModeBonus() : e.runState && o.state == a.State.STATE_MOVE && (i = 1.5);
if (o.state == a.State.STATE_MOVE && 1 == g.UserModel.moveMode) {
var s = g.UserModel.entity, n = u.TimeMgr.getSTimestamp(), p = d.RoleOtherInfo.supplyPackageTime - n;
s.consumeMp(p > 0 ? 0 : f.getConstByID("57") * t * (1 - .01 * s.qgMpCostRd.finalValue));
if (s.mp.remaining <= 0) {
r.MessageCenter.dispatch(m.EvName.ON_USINGQG_CHANGE, !1);
i = 1;
e.running = 0;
this.turnOffShadow();
r.MessageCenter.dispatch(m.EvName.ON_RESET_CHANGE, !1);
}
}
if (i !== e.coe) {
e.coe = i;
this.n2ch = !0;
}
if (this.n2ch) {
this.n2ch = !1;
this.playAnim();
e.direction == c.Direction.RIGHT || e.direction == c.Direction.DOWN_RIGHT || e.direction == c.Direction.UP_RIGHT ? this.armatureNode.setScale(-this.scale * this.nodeScale, this.scale * this.nodeScale) : this.armatureNode.setScale(this.scale * this.nodeScale, this.scale * this.nodeScale);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
if (this.skeletonData) {
this.skeletonData.decRef();
this.skeletonData = null;
}
};
return n([ y ], e);
}(p.Player);
o.default = v;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gamescenes/objects/components/PStater": void 0,
"../../../../scripts/gamescenes/objects/components/Runner": void 0,
"../../../../scripts/gamescenes/objects/roles/Player": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/GSceneMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/UserModel": void 0,
"../../../../scripts/utils/EvName": void 0
} ],