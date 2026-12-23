RogueMainAvatar: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7344bvXz8FLkrB+sNeQM59V", "RogueMainAvatar");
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
var r = t("../../../../scripts/gamescenes/objects/roles/Player"), a = t("../../../model3/vos/RogueRoleInfo"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../scripts/core/events/MessageCenter"), l = t("../../../../scripts/utils/EvName"), h = t("../../../../scripts/models/UserModel"), u = t("../../../../scripts/models/DriverModel"), d = t("../../../../scripts/gamescenes/objects/components/Runner"), g = t("../../../../scripts/gamescenes/objects/components/PStater"), m = t("../../../../scripts/mgrs/GSceneMgr"), f = t("../../../../scripts/mgrs/BundleMgr"), y = cc._decorator.ccclass, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.spShow = !1;
return e;
}
e.prototype.start = function() {
this.entity = a.RogueRoleInfo.entity;
this.refreshLook(a.RogueRoleInfo.getRoleCoatData());
t.prototype.start.call(this);
this.getComponent(d.Runner).speed = this.entity.speed.finalValue;
};
e.prototype.playAnim = function() {
if (this.spShow) {
var e = this.getComponent(d.Runner), o = this.getComponent(g.PStater), i = "stand", s = this.armatureNode.getComponent(sp.Skeleton);
e.running = 1;
o.state == g.State.STATE_IDLE ? i = "stand" : o.state == g.State.STATE_MOVE ? i = "walk" : o.state == g.State.STATE_STUDY && (i = "stand");
s.setAnimation(0, i, !0);
} else t.prototype.playAnim.call(this);
};
e.prototype.doRefresh = function() {
this.entity = a.RogueRoleInfo.entity;
this.refreshLook(a.RogueRoleInfo.getRoleCoatData());
};
e.prototype.changePlayer = function(t, e) {
var o = this;
void 0 === t && (t = !1);
void 0 === e && (e = null);
var i = "", s = a.RogueRoleInfo.precious;
for (var n in s) {
var r = c.getItem(n, "rogue_item").buff.split(",");
21 == r[0] && (i = "friend/" + r[1]);
}
if (i.length > 0) {
this.scale = 1;
this.nodeScale = .7;
this.nonPic.active = !1;
this.armatureNode.active = !0;
1e3 != m.GSceneMgr.curSceneID && 5e3 != m.GSceneMgr.curSceneID || (this.scale = .8);
this.armatureNode.setScale(cc.v3(this.scale * this.nodeScale, this.scale * this.nodeScale, 1));
this.addSpineAction(this.armatureNode, i, this.scale, "stand", void 0, f.default.colorAvatars, !0, function() {
o.nonPic.active = !1;
o.playAnim();
});
} else {
var p = this.getComponent("Costumes"), l = a.RogueRoleInfo.getRoleCoatData(), h = l.equip;
0 == h && (h = l.weapnDisplayID);
t && (p.hash = "");
p.getRefreshDisplayPromise(l.sex, l.coat, l.fashi, h, l.faceStr, l.head, l.sexState, l.weaponskinId, this.startActName).then(function() {
o.skeleton && o.skeleton.setAnimation(0, o.startActName, !0);
o.addFashionBAnim(l.sex, l.backOrnament, o.startActName);
});
}
this.spShow = i.length > 0;
};
e.prototype.update = function() {
var t = this.getComponent(d.Runner), e = this.getComponent(g.PStater), o = 1;
t.running > 0 && !u.DriverModel.getLocationMountState() ? o = 1 + .01 * this.getHasteModeBonus() : !u.DriverModel.getLocationMountState() && t.runState && 0 == t.running && (o = 1.5);
if (e.state == g.State.STATE_MOVE && !u.DriverModel.getLocationMountState() && 1 == h.UserModel.moveMode && a.RogueRoleInfo.entity.mp.remaining <= 0) {
p.MessageCenter.dispatch(l.EvName.ON_USINGQG_CHANGE, !1);
o = 1;
t.running = 0;
this.turnOffShadow();
p.MessageCenter.dispatch(l.EvName.ON_RESET_CHANGE, !1);
}
if (o !== t.coe) {
t.coe = o;
this.n2ch = !0;
}
if (this.n2ch) {
this.n2ch = !1;
this.playAnim();
t.direction == d.Direction.RIGHT || t.direction == d.Direction.DOWN_RIGHT || t.direction == d.Direction.UP_RIGHT ? this.armatureNode.setScale(-this.scale * this.nodeScale, this.scale * this.nodeScale) : this.armatureNode.setScale(this.scale * this.nodeScale, this.scale * this.nodeScale);
}
for (var i = 0; i < this.onStageShadows.length; ++i) {
var s = this.onStageShadows[i], n = this.node.convertToNodeSpaceAR(s.pos);
s.node.setPosition(n);
}
if (this.isBall && this.ballAct) {
this.isBall = !1;
this.ballAct.active = !0;
this.ballAct.getComponent("RoleBallAct").playAni();
}
this.updateFashionB(this.armatureNode.scaleX, this.skeleton.findBone("shenti2"));
};
e.prototype.getHasteModeBonus = function() {
if (this.entity.mp.remaining <= 0) return 0;
var t = this.entity.getEquippedSkill(2), e = a.RogueRoleInfo.getSkillLevel(t), o = c.getConstByID("56") * (1 + .01 * e);
o > 200 && (o = 200);
return o;
};
return n([ y ], e);
}(r.Player);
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
"../../../../scripts/models/DriverModel": void 0,
"../../../../scripts/models/UserModel": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/vos/RogueRoleInfo": "RogueRoleInfo"
} ],