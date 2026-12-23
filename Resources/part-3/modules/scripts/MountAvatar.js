MountAvatar: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "99746DGpDVN7YZEHXF5Wzuj", "MountAvatar");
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
o.MountAvatar = void 0;
var a = t("../../../gameconfigs/CFMgr"), s = t("../../../models/UserModel"), l = t("../../../utils/MadConst"), c = t("../components/PStater"), p = t("../components/Runner"), h = t("../../../utils/EvName"), u = t("../../../utils/SpineUtils"), f = t("../../../mgrs/SoundMgr"), d = t("../../../models/RoleOtherInfo"), g = t("./PlayerBase"), m = cc._decorator.ccclass, y = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nonPic = null;
e.armatureNode = null;
e.skeleton = null;
e.attachNode = null;
e.fashion = null;
e.n2ch = !1;
e.actName = "";
e.playerSize = 1;
e.scale = l.madConst.AVATAR_SCALE;
e.skeletonData = null;
e.mountID = 0;
e.roleSpineAct = null;
e.playName = "qi_stand_F";
e.roleData = {};
e._eId = 0;
e._playable = !1;
e._animName = "";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nonPic = this.node.getChildByName("non");
this.armatureNode = this.node.getChildByName("spine1");
this.skeleton = this.armatureNode.getComponent(sp.Skeleton);
this.fashion = this.node.getChildByName("fashion1");
this.setPlayer();
this.addEventListeners();
this.registerAnimEvtHandler();
};
e.prototype.addEventListeners = function() {
var t = this;
this.node.on(h.EvName.MOVE_STATE_CHANGED, function() {
t.n2ch = !0;
t._playable = !0;
var e = t.getComponent(p.Runner);
t.getComponent(c.PStater).state = e.isMoving ? c.State.STATE_MOVE : c.State.STATE_IDLE;
}, this);
this.node.on(h.EvName.DIRECTION_CHANGED, function() {
t.n2ch = !0;
}, this);
};
e.prototype.removeEventListeners = function() {};
e.prototype.start = function() {
this.setFashionAnim(this.roleData.coat, this.roleData.sex);
this.addFashionBAnim(this.roleData.sex, this.roleData.backOrnament);
var t = this.getComponent("PlayerTitle");
if (t) {
t.isMount = !0;
t.RoleId = this.roleData.roleID;
var e = a.getItem(this.mountID, "mount");
e.hasOwnProperty("height") && (t.addHeight = e.height);
t.showRoleBaseUI(this.roleData);
}
var o = this.getComponent("PlayerBubble");
o && (o.RoleId = this.roleData.roleID);
};
e.prototype.getHash = function() {
return this.getComponent("MountCostumes").hashAB;
};
e.prototype.setActionName = function(t) {
this.playName = t;
};
e.prototype.setPlayer = function() {
this.armatureNode.active = !0;
this.armatureNode.setScale(cc.v3(this.scale, this.scale, 1));
this.nonPic.active = !1;
};
e.prototype.refreshDisplay = function(t) {
var e = this.getComponent("MountCostumes"), o = a.getItem(this.mountID, "mount"), i = this.getComponent(p.Runner);
i.speed = i.speed * o.speed;
var n, r = o[this.playName].split(",");
n = r.length > 1 && t.sex ? r[1] : r[0];
e.refreshABDisplay(n, this.mountID, this.roleData.sex, this.roleData.coat, this.roleData.fashi, this.roleData.weapnDisplayID, this.roleData.faceStr, this.roleData.head, this.roleData.sexState, this.roleData.weaponskinId);
i.direction = p.Direction.LEFT;
};
e.prototype.refreshLook = function(t, e) {
void 0 === t && (t = {});
void 0 === e && (e = 0);
this.nonPic = this.node.getChildByName("non");
this.armatureNode = this.node.getChildByName("spine1");
t.sex;
var o = t.age, i = this.getComponent(p.Runner);
i.speed = i.speed * (o >= 16 ? 1.08 : 1);
this.roleData = t;
this.setMountID(e);
this.refreshDisplay(this.roleData);
};
e.prototype.setFashionAnim = function(t, e) {
var o = this, i = 0 === e ? "boy/" : "girl/", n = a.getItem(t, "fashionall"), r = 100;
27e3 != t && 27001 != t && t > 1e4 && (r = 1e3);
if (Number(this.roleData.fashi) == t - r) {
var s = a.getItem(this.mountID, "mount"), l = "long_qi";
s && (l = s.fashionact);
if (n) {
var c = n.effect;
if (c && "0" != c) {
var p = c.split("|");
if (p.length > 0) for (var h = 0; h < p.length; h++) {
var f = "effect/" + i + p[h].split(",")[1];
this.fashion.active = !0;
u.SpineUtils.setSkeletonData(this.fashion, f, function() {
o.fashion.getComponent(sp.Skeleton).setAnimation(0, l, !0);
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
e.prototype.playAnim = function() {
var t, e = "qi_stand_F", o = a.getItem(this.mountID, "mount"), i = this.armatureNode.getComponent(sp.Skeleton), n = this.getComponent(c.PStater), r = this.getComponent(p.Runner);
n.state == c.State.STATE_IDLE ? e = r.direction == p.Direction.UP_LEFT || r.direction == p.Direction.UP_RIGHT ? "qi_stand_B" : "qi_stand_F" : n.state == c.State.STATE_MOVE && (r.direction == p.Direction.UP_LEFT || r.direction == p.Direction.UP_RIGHT ? e = 0 == r.running ? "qi_walk_B" : "qi_run_B" : r.direction == p.Direction.RIGHT || r.direction == p.Direction.LEFT ? e = 0 == r.running ? "qi_walk_F2" : "qi_run_F2" : r.direction != p.Direction.DOWN_LEFT && r.direction != p.Direction.DOWN_RIGHT || (e = 0 == r.running ? "qi_walk_F1" : "qi_run_F1"));
t = o.fashionact;
if (this._animName != e) {
this._animName = e;
this.onAnimAutoCh();
}
var s, l = o[e].split(",");
s = l.length > 1 && this.roleData.sex ? l[1] : l[0];
i.setAnimation(0, s, !0);
this.fashion && this.fashion.getComponent(sp.Skeleton).setAnimation(0, t, !0);
this.onRoleAnimCh();
};
e.prototype.showActionObject = function() {};
e.prototype.setActionState = function(t) {
this.actName = t;
var e = this.armatureNode.getComponent(sp.Skeleton);
this.armatureNode.active = !0;
var o, i = a.getItem(this.mountID, "mount")[t].split(",");
o = i.length > 1 && this.roleData.sex ? i[1] : i[0];
e.setAnimation(0, o, !0);
this.changeAnim(t);
};
e.prototype.setMountActionState = function(t) {
if (this.actName != t) {
var e = d.RoleOtherInfo.getRoleCoatBaseData();
this.actName = t;
var o = this.armatureNode.getComponent(sp.Skeleton);
this.armatureNode.active = !0;
var i, n = d.RoleOtherInfo.mountObj.e, r = a.getItem(n, "mount")[t].split(",");
i = r.length > 1 && e.sex ? r[1] : r[0];
o.setAnimation(0, i, !0);
}
};
e.prototype.stop = function() {
this.getComponent(c.PStater).state = c.State.STATE_IDLE;
s.UserModel.setPlayerPos(cc.v2(this.node.position.x, this.node.position.y));
};
e.prototype.setMountID = function(t) {
this.mountID = t;
};
e.prototype.getMountID = function() {
return this.mountID;
};
e.prototype.setMoveSpeedState = function(t) {
this.getComponent(p.Runner).running = t;
};
e.prototype.clearStates = function() {
this.getComponent(c.PStater).state = c.State.STATE_IDLE;
};
e.prototype.onChangeActionEvent = function() {
this.setMoveSpeedState(s.UserModel.moveMode);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.removeEventListeners();
this.cleanupRes();
};
e.prototype.cleanupRes = function() {
if (this.skeletonData) {
this.skeletonData.destroy();
this.skeletonData = null;
}
};
e.prototype.cleanPlayer = function() {
this.getComponent("PStater").state = c.State.STATE_IDLE;
var t = this.getComponent("Runner");
t.coe = 1;
t.speed = 200;
t.running = 0;
t.runState = !1;
t.stop();
var e = a.getItem(this.mountID, "mount");
this.skeleton.setAnimation(0, e.qi_stand_F, !0);
var o = this.getComponent("PlayerBubble");
o && o.removBubbleUI();
};
e.prototype.update = function() {
var t = this.getComponent(p.Runner);
if (this.n2ch) {
this.n2ch = !1;
this.playAnim();
if (t.direction == p.Direction.RIGHT || t.direction == p.Direction.DOWN_RIGHT || t.direction == p.Direction.UP_RIGHT) {
this.armatureNode.setScale(-this.scale, this.scale);
this.fashion.setScale(-1 * this.scale, 1 * this.scale);
} else {
this.armatureNode.setScale(this.scale, this.scale);
this.fashion.setScale(1 * this.scale, 1 * this.scale);
}
}
t.direction == p.Direction.UP_LEFT || t.direction == p.Direction.UP_RIGHT ? this.fashion.setSiblingIndex(10) : this.fashion.setSiblingIndex(0);
var e = this.skeleton.findBone("qima");
if (e) {
var o = cc.v3();
o.x = e.worldX;
o.y = e.worldY;
var i = this.skeleton.node.convertToWorldSpaceAR(o, cc.v3(0, 0, 0)), n = this.node.convertToNodeSpaceAR(i, o);
this.fashion.setPosition(n.x, n.y);
}
this.updateFashionB(this.armatureNode.scaleX, this.skeleton.findBone("shenti2"));
};
e.prototype.registerAnimEvtHandler = function() {
this.armatureNode.getComponent(sp.Skeleton).setEventListener(this.onAnimEvt.bind(this));
};
e.prototype.onAnimEvt = function(t, e) {
var o, i = this;
if (this._playable) {
this._playable = !1;
var n = e.data.name;
null === (o = f.SoundMgr.playEffect(n)) || void 0 === o || o.then(function(t) {
t > 0 && f.SoundMgr.stopEffectById(i._eId);
i._eId = t;
});
}
};
e.prototype.onAnimAutoCh = function() {
this._eId > 0 && f.SoundMgr.stopEffectById(this._eId);
this._eId = 0;
};
return r([ m ], e);
}(g.PlayerBase);
o.MountAvatar = y;
cc._RF.pop();
}, {
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../mgrs/SoundMgr": "SoundMgr",
"../../../models/RoleOtherInfo": "RoleOtherInfo",
"../../../models/UserModel": "UserModel",
"../../../utils/EvName": "EvName",
"../../../utils/MadConst": "MadConst",
"../../../utils/SpineUtils": "SpineUtils",
"../components/PStater": "PStater",
"../components/Runner": "Runner",
"./PlayerBase": "PlayerBase"
} ],