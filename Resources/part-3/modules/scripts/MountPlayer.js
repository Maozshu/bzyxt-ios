MountPlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6b546ugRsJA6LQphDwO8jLz", "MountPlayer");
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
o.MountPlayer = void 0;
var a = t("../../../gameconfigs/CFMgr"), s = t("../../../core/events/MessageCenter"), l = t("../../../mgrs/GSceneMgr"), c = t("../../../models/DriverModel"), p = t("../../../models/RoleOtherInfo"), h = t("../../../models/TowerModel"), u = t("../../../models/UserModel"), f = t("../../../utils/EvName"), d = t("../../../utils/MadConst"), g = t("../components/Runner"), m = t("../components/PStater"), y = t("../../../models/SkillTable"), v = t("../../../utils/SpineUtils"), _ = t("../../../net/HttpConst"), S = t("../../../mgrs/SoundMgr"), M = t("./PlayerBase"), I = cc._decorator.ccclass, E = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nonPic = null;
e.armatureNode = null;
e.skeleton = null;
e.actName = "";
e.roleData = {};
e.aniCompleteCB = [];
e.n2ch = !1;
e.scale = d.madConst.AVATAR_SCALE;
e.nodeScale = 1;
e.mountID = 1001;
e.startActName = "qi_stand_F";
e.longStartActName = "long_stand";
e.isOnScene = 0;
e.anima = "";
e.entity = null;
e.ngSpine = null;
e.fashion = null;
e._eId = 0;
e._playable = !0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nonPic = this.node.getChildByName("non");
this.armatureNode = this.node.getChildByName("spine1");
this.skeleton = this.armatureNode.getComponent(sp.Skeleton);
this.ngSpine = this.node.getChildByName("ngSpine").getComponent(sp.Skeleton);
this.fashion = this.node.getChildByName("fashion1");
this.nonPic.active = !1;
this.mountID = p.RoleOtherInfo.mountObj.e;
this.scale = d.madConst.AVATAR_SCALE;
this.setPlayer();
this.setNGAnim();
};
e.prototype.addEventListeners = function() {
var t = this;
this.node.on(f.EvName.MOVE_STATE_CHANGED, function() {
t.n2ch = !0;
t._playable = !0;
var e = t.getComponent(g.Runner);
t.getComponent(m.PStater).state = e.isMoving ? m.State.STATE_MOVE : m.State.STATE_IDLE;
}, this);
this.node.on(f.EvName.DIRECTION_CHANGED, function() {
t.n2ch = !0;
}, this);
s.MessageCenter.on(f.EvName.ON_RESET_CHANGE, this.onSetSpeedBack, this);
s.MessageCenter.on(_.HttpConst.FASHION_EFFECT, this.onFashionEffect, this);
};
e.prototype.removeEventListeners = function() {
s.MessageCenter.off(f.EvName.ON_RESET_CHANGE, this.onSetSpeedBack, this);
s.MessageCenter.off(_.HttpConst.FASHION_EFFECT, this.onFashionEffect, this);
};
e.prototype.onSetSpeedBack = function() {
var t = this.getComponent(g.Runner);
if (!c.DriverModel.getLocationMountState() && 0 == u.UserModel.moveMode) {
t.running = 0;
t.coe = 1;
this.n2ch = !1;
}
};
e.prototype.start = function() {
this.addEventListeners();
var t = p.RoleOtherInfo.getRoleCoatBaseData();
t.isShowName = !0;
var e = this.getComponent("PlayerTitle");
if (e) {
e.isMount = !0;
e.RoleId = t.roleID;
e.showRoleBaseUI(t);
}
var o = this.getComponent("PlayerBubble");
o && (o.isMount = !0);
};
e.prototype.testMethod = function(t) {
var e = this.nonPic.convertToNodeSpaceAR(t, this.out), o = cc.rect(-30, 0, 60, 150);
this.outV2.x = e.x;
this.outV2.y = e.y;
return o.contains(this.outV2);
};
e.prototype.touchStart = function() {
p.RoleOtherInfo.isRoleTouch = !0;
s.MessageCenter.dispatch(f.EvName.STOP_PLAYER);
return !0;
};
e.prototype.touchEnd = function() {
if (this.onTouch && this.touchEndTime - this.touchStartTime >= 1e3 && p.RoleOtherInfo.isRoleTouch) {
p.RoleOtherInfo.isRoleTouch = !1;
s.MessageCenter.dispatch(f.EvName.OPEN_HURT_EVENT);
return !0;
}
return !1;
};
e.prototype.setPlayer = function() {
var t = this;
this.armatureNode.active = !0;
1 == a.getItem(l.GSceneMgr.curSceneID, "map").type1 && this.setMoveScale(.8);
this.armatureNode.setScale(cc.v3(this.scale, this.scale, 1));
var e = a.getItem(this.mountID, "mount"), o = this.getComponent("MountCostumes");
if (c.DriverModel.getLocationMountState()) this.changePlayer(); else {
1008 == this.mountID && (this.startActName = "qi_stand_F2");
var i = e[this.startActName].split(",");
o.getRefreshADisplayPromise(i[0], this.mountID).then(function() {
t.skeleton && t.skeleton.setAnimation(0, i[0], !0);
});
}
};
e.prototype.changePlayer = function(t, e) {
var o = this;
void 0 === t && (t = !1);
void 0 === e && (e = null);
var i = a.getTable("body");
if (i && u.UserModel.entity) {
var n = i[p.RoleOtherInfo.getRealBodyNum()];
n && 1 == n.body && c.DriverModel.getLocationMountState(e) ? this.startActName = "qi_zhong" : this.startActName = "qi_stand_F";
}
var r = p.RoleOtherInfo.getRoleCoatBaseData(), s = a.getItem(this.mountID, "mount"), l = this.getComponent("MountCostumes");
t && (l.hashAB = "");
l.mountId = this.mountID;
var h = r.equip;
0 == h && (h = r.weapnDisplayID);
var f, d = s[this.startActName].split(",");
f = d.length > 1 && r.sex ? d[1] : d[0];
l.getRefreshABDisplayPromise(f, this.mountID, r.sex, r.coat, r.fashi, h, r.faceStr, r.head, r.sexState, r.weaponskinId).then(function() {
if (o.skeleton) {
o.skeleton.setAnimation(0, f, !0);
o.registerAnimEvtHandler();
o.getComponent(g.Runner).direction = g.Direction.LEFT;
o.setFashionAnim(e, r.coat, r.sex);
o.addFashionBAnim(r.sex, r.backOrnament);
}
});
};
e.prototype.getDirAniName = function() {
var t = this.getComponent(g.Runner);
return t.direction == g.Direction.UP_LEFT || t.direction == g.Direction.UP_RIGHT ? "_B" : "_F";
};
e.prototype.setNGAnim = function() {
var t = this, e = p.RoleOtherInfo.getDegreeLv();
if (this.getComponent(m.PStater).state != m.State.STATE_IDLE || !c.DriverModel.getLocationMountState() || 4 != e && 5 != e) this.ngSpine.node.active = !1; else {
this.ngSpine.node.setScale(cc.v3(this.scale * this.nodeScale * 1.5, this.scale * this.nodeScale * 1.5, 1));
var o = a.getItem(e, "degree").performance1;
if (this.ngSpine.skeletonData && this.ngSpine.skeletonData.name == o) {
this.ngSpine.node.active = !0;
return;
}
var i = "ui/degree/" + o + "/" + o;
v.SpineUtils.setSkeletonData(this.ngSpine.node, i, function() {
t.ngSpine.node.active = !0;
t.ngSpine.setAnimation(0, "1", !0);
});
}
};
e.prototype.setFashionAnim = function(t, e, o) {
var i = this;
void 0 === t && (t = null);
var n = a.getItem(e, "fashionall"), r = 100;
27e3 != e && 27001 != e && e > 1e4 && (r = 1e3);
var s = p.RoleOtherInfo.getRoleCoatBaseData();
if (Number(s.fashi) == e - r) {
var l = a.getItem(this.mountID, "mount"), h = "long_qi";
l && (h = l.fashionact);
var u = 0 === o ? "boy/" : "girl/";
if (n) {
var f = n.effect;
if (f && "0" != f && c.DriverModel.getLocationMountState(t)) {
var d = f.split("|");
if (d.length > 0) for (var g = 0; g < d.length; g++) {
var m = "effect/" + u + d[g].split(",")[1];
this.fashion.active = !0;
v.SpineUtils.setSkeletonData(this.fashion, m, function() {
i.fashion.getComponent(sp.Skeleton).setAnimation(0, h, !0);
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
var t = p.RoleOtherInfo.getRoleCoatBaseData(), e = a.getItem(this.mountID, "mount"), o = !1, i = a.getTable("body"), n = this.getComponent(g.Runner), r = this.getComponent(m.PStater);
if (u.UserModel.entity) {
var s = i[p.RoleOtherInfo.getRealBodyNum()];
s && 1 == s.body && (o = !0);
var l, f = "qi_stand_F", d = this.armatureNode.getComponent(sp.Skeleton);
if (r.state == m.State.STATE_IDLE) if (o && c.DriverModel.getLocationMountState()) {
f = "qi_zhong";
var y = n.direction;
y == g.Direction.UP_RIGHT ? n.direction = g.Direction.DOWN_RIGHT : y != g.Direction.UP && y != g.Direction.UP_LEFT || (n.direction = g.Direction.DOWN);
} else f = n.direction == g.Direction.UP_LEFT || n.direction == g.Direction.UP_RIGHT ? c.DriverModel.getLocationMountState() ? "qi_stand_B" : "qi_stand_B2" : c.DriverModel.getLocationMountState() ? "qi_stand_F" : "qi_stand_F2"; else if (r.state == m.State.STATE_MOVE) {
1 == h.TowerModel.challeageState && (n.running = 1);
n.direction == g.Direction.UP_LEFT || n.direction == g.Direction.UP_RIGHT ? f = 0 == n.running ? "qi_walk_B" : "qi_run_B" : n.direction == g.Direction.RIGHT || n.direction == g.Direction.LEFT ? f = 0 == n.running ? "qi_walk_F2" : "qi_run_F2" : n.direction != g.Direction.DOWN_LEFT && n.direction != g.Direction.DOWN_RIGHT || (f = 0 == n.running ? "qi_walk_F1" : "qi_run_F1");
}
l = e.fashionact;
var v, _ = e[f].split(",");
v = _.length > 1 && t.sex ? _[1] : _[0];
if (this.startActName != f && d.setAnimation(0, v, !0)) {
this.startActName = f;
this.onAnimAutoCh();
}
this.fashion && this.longStartActName != l && this.fashion.getComponent(sp.Skeleton).setAnimation(0, l, !0) && (this.longStartActName = l);
this.setNGAnim();
this.onRoleAnimCh();
}
};
e.prototype.refreshLook = function(t) {
void 0 === t && (t = {});
t.age;
t.isShowName = !0;
this.roleData = t;
this.isOnScene = 0;
};
e.prototype.setActionName = function(t) {
this.startActName = t;
};
Object.defineProperty(e.prototype, "isFloating", {
get: function() {
if (!c.DriverModel.getLocationMountState()) return !1;
if (c.DriverModel.getLocationMountState() && c.DriverModel.isMapShowMount()) {
var t = p.RoleOtherInfo.mountObj.e, e = a.getItem(t, "mount");
if (parseInt(e.special) > 0) return !0;
}
return !(!u.UserModel.entity || !u.UserModel.entity.isFlying) && u.UserModel.entity.isFlying;
},
enumerable: !1,
configurable: !0
});
e.prototype.setActionState = function(t) {
var e = p.RoleOtherInfo.getRoleCoatBaseData();
this.actName = t;
var o = this.armatureNode.getComponent(sp.Skeleton);
this.armatureNode.active = !0;
var i, n = p.RoleOtherInfo.mountObj.e, r = a.getItem(n, "mount")[t].split(",");
i = r.length > 1 && e.sex ? r[1] : r[0];
o.setAnimation(0, i, !0);
this.changeAnim(t);
};
e.prototype.setMountActionState = function(t) {
if (this.actName != t) {
var e = p.RoleOtherInfo.getRoleCoatBaseData();
this.actName = t;
var o = this.armatureNode.getComponent(sp.Skeleton);
this.armatureNode.active = !0;
var i, n = p.RoleOtherInfo.mountObj.e, r = a.getItem(n, "mount")[t].split(",");
i = r.length > 1 && e.sex ? r[1] : r[0];
o.setAnimation(0, i, !0);
}
};
e.prototype.stop = function() {
if (!c.DriverModel.isShopState) {
this.getComponent(m.PStater).state = m.State.STATE_IDLE;
u.UserModel.setPlayerPos(cc.v2(this.node.position.x, this.node.position.y));
}
};
e.prototype.setMountID = function(t) {
this.mountID = t;
};
e.prototype.setMoveScale = function(t) {
this.scale = this.scale * t;
this.armatureNode && this.armatureNode.setScale(this.scale, this.scale);
};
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
e.prototype.setMapIsUI = function(t) {
this.isOnScene = 1;
this.mountID = t;
};
e.prototype.clearStates = function() {
this.getComponent(m.PStater).state = m.State.STATE_IDLE;
};
e.prototype.getHasteModeBonus = function() {
if (null == u.UserModel.entity) return 0;
if (u.UserModel.entity.mp.remaining <= 0) return 0;
var t = u.UserModel.entity.getEquippedSkill(2), e = y.SkillTable.getSkillLevel(t), o = a.getConstByID("56") * (1 + .01 * e);
o > 200 && (o = 200);
return o;
};
e.prototype.cleanPlayer = function() {
var t = p.RoleOtherInfo.getRoleCoatBaseData(), e = a.getItem(this.mountID, "mount");
this.startActName = "qi_stand_F";
this.skeleton.setEventListener(function() {});
var o, i = e[this.startActName].split(",");
o = i.length > 1 && t.sex ? i[1] : i[0];
this.skeleton.setAnimation(0, o, !0);
var n = this.getComponent("PlayerBubble");
n && n.removBubbleUI();
};
e.prototype.update = function() {
var t = this.getComponent(g.Runner), e = 1;
t.running > 0 && !c.DriverModel.getLocationMountState() ? e = 1 + .01 * this.getHasteModeBonus() : !c.DriverModel.getLocationMountState() && t.runState && 0 == t.running && (e = 1.5);
if (e !== t.coe) {
t.coe = e;
this.n2ch = !0;
}
if (this.n2ch) {
this.n2ch = !1;
this.playAnim();
if (t.direction == g.Direction.RIGHT || t.direction == g.Direction.DOWN_RIGHT || t.direction == g.Direction.UP_RIGHT) {
this.armatureNode.setScale(-this.scale, this.scale);
1017 == this.mountID ? this.fashion.setScale(1 * this.scale, 1 * this.scale) : this.fashion.setScale(-1 * this.scale, 1 * this.scale);
} else {
this.armatureNode.setScale(this.scale, this.scale);
1017 == this.mountID ? this.fashion.setScale(-1 * this.scale, 1 * this.scale) : this.fashion.setScale(1 * this.scale, 1 * this.scale);
}
}
t.direction == g.Direction.UP_LEFT || t.direction == g.Direction.UP_RIGHT ? 1017 == this.mountID ? this.fashion.setSiblingIndex(0) : this.fashion.setSiblingIndex(10) : 1017 == this.mountID ? this.fashion.setSiblingIndex(10) : this.fashion.setSiblingIndex(0);
var o = this.skeleton.findBone("qima");
if (o) {
var i = cc.v3();
i.x = o.worldX;
i.y = o.worldY;
var n = this.skeleton.node.convertToWorldSpaceAR(i, cc.v3(0, 0, 0)), r = this.node.convertToNodeSpaceAR(n, i);
this.ngSpine.node.position = r;
this.fashion.setPosition(r.x, r.y);
}
this.updateFashionB(this.armatureNode.scaleX, this.skeleton.findBone("shenti2"));
};
e.prototype.onFashionEffect = function(t, e) {
if (1 == e.eRet) {
this.fashion.active = 0 != e.fashionEffect;
p.RoleOtherInfo.fashionEffect = e.fashionEffect;
}
};
e.prototype.registerAnimEvtHandler = function() {
this.armatureNode.getComponent(sp.Skeleton).setEventListener(this.onAnimEvt.bind(this));
};
e.prototype.onAnimEvt = function(t, e) {
var o, i = this;
if (this._playable && c.DriverModel.isVoiceOpen(this.mountID)) {
this._playable = !1;
var n = e.data.name;
null === (o = S.SoundMgr.playEffect(n)) || void 0 === o || o.then(function(t) {
t > 0 && S.SoundMgr.stopEffectById(i._eId);
i._eId = t;
});
}
};
e.prototype.onAnimAutoCh = function() {
this._eId > 0 && S.SoundMgr.stopEffectById(this._eId);
this._eId = 0;
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.removeEventListeners();
};
return r([ I ], e);
}(M.PlayerBase);
o.MountPlayer = E;
cc._RF.pop();
}, {
"../../../core/events/MessageCenter": "MessageCenter",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../mgrs/GSceneMgr": "GSceneMgr",
"../../../mgrs/SoundMgr": "SoundMgr",
"../../../models/DriverModel": "DriverModel",
"../../../models/RoleOtherInfo": "RoleOtherInfo",
"../../../models/SkillTable": "SkillTable",
"../../../models/TowerModel": "TowerModel",
"../../../models/UserModel": "UserModel",
"../../../net/HttpConst": "HttpConst",
"../../../utils/EvName": "EvName",
"../../../utils/MadConst": "MadConst",
"../../../utils/SpineUtils": "SpineUtils",
"../components/PStater": "PStater",
"../components/Runner": "Runner",
"./PlayerBase": "PlayerBase"
} ],