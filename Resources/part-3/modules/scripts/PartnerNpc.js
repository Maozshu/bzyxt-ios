PartnerNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "250f4COblNP65IHwOJNPFly", "PartnerNpc");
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
var a = t("../../gameconfigs/LangMgr"), s = t("../../gameconfigs/CFMgr"), l = t("./TouchableObj"), c = t("../../mgrs/BundleMgr"), p = t("../../utils/EvName"), h = t("../../models/vos/RoleBaseInfo"), u = t("../../models/UserModel"), f = t("../../models/TowerModel"), d = t("../../core/events/CustomEvent"), g = t("./components/Costumes"), m = t("../../models/DriverModel"), y = t("../../mgrs/GSceneMgr"), v = t("../../utils/MadConst"), _ = t("../../mgrs/SoundMgr"), S = t("./components/MountCostumes"), M = t("./components/PStater"), I = t("./components/Runner"), E = t("../../models/RoleOtherInfo"), T = cc._decorator.ccclass, b = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.isShopState = !1;
e._partnerId = 0;
e.normalNode = null;
e.normalskeleton = null;
e.normalArmatureNode = null;
e.nonPic = null;
e._npcID = 0;
e.npcScale = 1;
e.isMount = !1;
e.movable = !0;
e.mapIndex = 0;
e.nxtPx = 0;
e.nxtPy = 0;
e._vx = 0;
e._vy = 0;
e._moveScale = 1;
e.n2ch = !1;
e._path = [];
e.endPos = null;
e.mountId = 1002;
e.startActName = "P1_stand_F";
e.roleInfoData = {};
e.scale = v.madConst.AVATAR_SCALE;
e.nodeScale = 1;
e.isSpeed = 0;
e.driverNode = null;
e.driverskeleton = null;
e.driverArmatureNode = null;
e.driverPlayName = "qi_stand_F";
e.isOnScene = 0;
e.AIType = 1;
e.waitTime = 0;
e.aniCompleteCB = null;
e.partnerRunner = null;
e.partnerState = null;
return e;
}
Object.defineProperty(e.prototype, "partnerId", {
get: function() {
return this._partnerId;
},
set: function(t) {
this._partnerId = t;
this.n2ch = !0;
},
enumerable: !1,
configurable: !0
});
e.prototype.onLoad = function() {
this.addEventListeners();
var t = s.getItem(this.partnerId, "Friend");
this.startActName = "P" + this.partnerId.toString() + "_stand_F";
this.nodeScale = t.scale;
this.createPartnerNpc();
this.setPlayer();
this.partnerRunner = this.node.addComponent(I.Runner);
this.partnerState = this.node.addComponent(M.PStater);
m.DriverModel.isCanUseMount() && m.DriverModel.getLocationMountState() ? this.partnerRunner.running = 1 : this.partnerRunner.running = u.UserModel.moveMode;
};
e.prototype.addEventListeners = function() {
var t = this;
this.node.on(p.EvName.MOVE_STATE_CHANGED, function() {
t.n2ch = !0;
var e = t.partnerRunner, o = t.partnerState;
o.state = e.isMoving ? M.State.STATE_MOVE : M.State.STATE_IDLE;
o.state == M.State.STATE_IDLE && t.stop();
}, this);
this.node.on(p.EvName.DIRECTION_CHANGED, function() {
t.n2ch = !0;
}, this);
};
e.prototype.createPartnerNpc = function() {
if (!this.normalNode) {
var t = c.default.prefabs.get("Player", cc.Prefab);
this.normalNode = cc.instantiate(t);
this.node.addChild(this.normalNode, 1, "player");
}
};
e.prototype.createDriver = function() {
if (!this.driverNode) {
var t = c.default.prefabs.get("MontPlayer", cc.Prefab);
this.driverNode = cc.instantiate(t);
this.node.addChild(this.driverNode, 0);
this.driverArmatureNode = this.driverNode.getChildByName("spine");
this.driverskeleton = this.driverArmatureNode.getComponent(sp.Skeleton);
this.setDriver();
}
};
e.prototype.testMethod = function(t) {
var e = this.nonPic.convertToNodeSpaceAR(t, this.out), o = this.nonPic.getBoundingBox();
this.outV2.x = e.x;
this.outV2.y = e.y;
return o.contains(this.outV2);
};
e.prototype.start = function() {
this.onDriver(this.isMount);
};
e.prototype.stop = function() {
this.partnerState.state = M.State.STATE_IDLE;
this.endPos = null;
this.waitTime = 4 + 3 * Math.random();
this.checkAIType(this.AIType);
this.AIType = 0;
};
e.prototype.setNodeScale = function(t) {
this.nodeScale = t;
};
e.prototype.setAIType = function(t) {
if (0 === this.AIType) {
this.AIType = t;
this.checkAIType(this.AIType);
}
};
e.prototype.checkAIType = function(t) {
if (0 != t && !this.isShopState) {
this.AIType = 0;
for (var e = s.getItem(this.partnerId, "Friend"), o = Math.floor(100 * Math.random()), i = function(i) {
var r = s.getItem(e.action[i], "FriendAction");
if (r) {
var l = r.requirement.split(",");
if (t === parseInt(l[0])) switch (t) {
case 1:
if (parseInt(l[1]) === y.GSceneMgr.curSceneID && o < r.probability && r.talk > 0) {
a.getText(r.talk).replace(/\[1\]/, E.RoleOtherInfo.changeInputWordStr(h.RoleBaseInfo.userName)).replace(/\[2\]/g, e.name);
return {
value: void 0
};
}
return "continue";

case 5:
case 4:
case 2:
if (o < r.probability) {
r.talk > 0 && a.getText(r.talk).replace(/\[1\]/, E.RoleOtherInfo.changeInputWordStr(h.RoleBaseInfo.userName)).replace(/\[2\]/g, a.getText(e.name));
if (!n.isMount) {
n.normalskeleton.setAnimation(0, "P" + n.partnerId.toString() + "_" + r.action + n.getDirAniName(), !1);
var c = n;
n.aniCompleteCB = function() {
c.n2ch = !0;
};
n.n2ch = !1;
}
return {
value: void 0
};
}
return "continue";
}
}
}, n = this, r = 0; r < e.action.length; ++r) {
var l = i(r);
if ("object" == typeof l) return l.value;
}
}
};
e.prototype.playPerform = function() {
if (this.isShopState && this.normalskeleton.animation != "P" + this.partnerId.toString() + "_action1_F") {
var t = s.getItem(this.partnerId, "Friend");
t.hasOwnProperty("music") && _.SoundMgr.playEffect(t.music);
this.normalskeleton.setAnimation(0, "P" + this.partnerId.toString() + "_action1_F", !1);
this.aniCompleteCB = function() {
this.normalskeleton.setAnimation(0, "P" + this.partnerId.toString() + "_stand_F", !0);
};
}
};
e.prototype.reaction = function() {};
e.prototype.setShopState = function(t) {
this.isShopState = !0;
this.scale = .5;
if (t > 0) if (this.partnerId != t) {
this.partnerId = t;
var e = s.getItem(this.partnerId, "Friend");
e.hasOwnProperty("music") && _.SoundMgr.playEffect(e.music);
this.startActName = "P" + this.partnerId.toString() + "_action1_F";
this.aniCompleteCB = function() {
this.normalskeleton.setAnimation(0, "P" + this.partnerId.toString() + "_stand_F", !0);
};
this.nodeScale = e.scale;
this.setPlayer();
this.normalNode.setPosition(cc.v2(0, 0));
} else {
this.node.active = !0;
this.playPerform();
}
};
e.prototype.setActionState = function(t) {
this.startActName = t;
this.normalNode.getComponent(g.Costumes).setAnimation(!0, t);
};
e.prototype.setMountActionState = function(t) {
if (this.startActName != t) {
this.startActName = t;
this.normalNode.getComponent(g.Costumes).setAnimation(!0, t);
}
};
e.prototype.setActionPlay = function(t) {
this.startActName = t;
};
e.prototype.setMount = function(t) {
this.isMount = t;
};
e.prototype.onDriver = function(t) {
if (!this.isShopState) {
this.startActName = t ? "qi_stand_F" : "P" + this.partnerId.toString() + "_stand_F";
this.n2ch = !0;
this.isMount = t;
if (this.isMount) {
this.normalNode.active && (this.normalNode.active = !1);
this.driverPlayName = "qi_stand_F";
this.startActName = "qi_stand_F";
this.driverNode ? this.setDriver() : this.createDriver();
} else {
this.driverNode && (this.driverNode.active = !1);
this.resetPlayer();
}
}
};
e.prototype.setDriver = function() {
this.driverNode.active = !0;
this.driverArmatureNode.setScale(cc.v3(this.scale, this.scale, 1));
this.refreshDisplay();
this.driverskeleton.setAnimation(0, this.driverPlayName, !0);
};
e.prototype.AIAction = function(t) {
var e = this.partnerState;
if (e.state == M.State.STATE_IDLE) {
if (this.waitTime > 0) {
this.waitTime -= t;
if (this.waitTime < 0 && 0 == this.AIType) {
this.AIType = 5;
e.state = M.State.STATE_MOVE;
var o = u.UserModel.playerPos, i = new d.CustomEvent(p.EvName.PARTNER_RANDOMMOVE, !0);
i.data = {
index: this.mapIndex,
endPos: cc.v2(o.x, o.y)
};
this.node.dispatchEvent(i);
this.waitTime = 0;
}
}
} else this.waitTime = 0;
};
e.prototype.update = function(t) {
if (!this.isShopState) {
this.isMount ? this.driverUpdate() : this.normalUpdate();
var e = this.partnerState, o = this.partnerRunner, i = u.UserModel.playerPos, n = (this.node.position.x - i.x) * (this.node.position.x - i.x), r = (this.node.position.y - i.y) * (this.node.position.y - i.y), a = Math.floor(Math.sqrt(n + r));
if (e.state == M.State.STATE_IDLE && a > 165 && this.endPos) {
e.state = M.State.STATE_MOVE;
var s = new d.CustomEvent(p.EvName.PARTNER_RANDOMMOVE, !0);
s.data = {
index: this.mapIndex,
endPos: this.endPos
};
this.node.dispatchEvent(s);
this.endPos = null;
}
o.coe = 1;
this.AIAction(t);
}
};
e.prototype.normalUpdate = function() {
if (this.n2ch) {
this.n2ch = !1;
this.playNormalAnim();
var t = this.partnerRunner;
t.direction == I.Direction.RIGHT || t.direction == I.Direction.DOWN_RIGHT || t.direction == I.Direction.UP_RIGHT ? 1121 != y.GSceneMgr.curSceneID && 1138 != y.GSceneMgr.curSceneID && 40038 != y.GSceneMgr.curSceneID ? this.normalArmatureNode.setScale(-this.scale * this.nodeScale, this.scale * this.nodeScale) : this.normalArmatureNode.setScale(this.scale * this.nodeScale, this.scale * this.nodeScale) : 40038 == y.GSceneMgr.curSceneID ? this.normalArmatureNode.setScale(-this.scale * this.nodeScale, this.scale * this.nodeScale) : this.normalArmatureNode.setScale(this.scale * this.nodeScale, this.scale * this.nodeScale);
}
};
e.prototype.driverUpdate = function() {
if (this.driverArmatureNode && this.n2ch) {
this.n2ch = !1;
var t = this.partnerRunner;
this.playDriverAnim();
t.direction == I.Direction.RIGHT || t.direction == I.Direction.DOWN_RIGHT || t.direction == I.Direction.UP_RIGHT ? this.driverArmatureNode.setScale(-this.scale, this.scale) : this.driverArmatureNode.setScale(this.scale, this.scale);
}
};
e.prototype.refreshDisplay = function() {
var t = this;
this.driverArmatureNode.setScale(cc.v3(this.scale, this.scale, 1));
this.driverArmatureNode.active = !0;
var e = s.getItem(this.partnerId, "Friend"), o = this.driverNode.getComponent(S.MountCostumes);
e && o.refreshPartnerABDisplay(this.startActName, e.sex, e.body, e.hair, function() {
t.node.active = !0;
});
};
e.prototype.playDriverAnim = function() {
var t = this.partnerState, e = this.partnerRunner, o = "qi_stand_F", i = this.driverArmatureNode.getComponent(sp.Skeleton);
if (t.state == M.State.STATE_IDLE) o = e.direction == I.Direction.UP_LEFT || e.direction == I.Direction.UP_RIGHT ? m.DriverModel.getLocationMountState() ? "qi_stand_B" : "qi_stand_B2" : m.DriverModel.getLocationMountState() ? "qi_stand_F" : "qi_stand_F2"; else if (t.state == M.State.STATE_MOVE) {
1 == f.TowerModel.challeageState && (e.running = 1);
e.direction == I.Direction.UP_LEFT || e.direction == I.Direction.UP_RIGHT ? o = 0 == e.running ? "qi_walk_B" : "qi_run_B" : e.direction == I.Direction.RIGHT || e.direction == I.Direction.LEFT ? o = 0 == e.running ? "qi_walk_F2" : "qi_run_F2" : e.direction != I.Direction.DOWN_LEFT && e.direction != I.Direction.DOWN_RIGHT || (o = 0 == e.running ? "qi_walk_F1" : "qi_run_F1");
}
i.setAnimation(0, o, !0);
};
e.prototype.playNormalAnim = function() {
var t = "left", e = this.partnerState, o = this.partnerRunner, i = this.normalArmatureNode.getComponent(sp.Skeleton);
if (1121 == y.GSceneMgr.curSceneID || 1138 == y.GSceneMgr.curSceneID) o.direction == I.Direction.UP_LEFT || o.direction == I.Direction.UP_RIGHT ? t = "up" : o.direction == I.Direction.LEFT ? t = "left" : o.direction == I.Direction.DOWN_LEFT || o.direction == I.Direction.DOWN_RIGHT ? t = "down" : o.direction == I.Direction.RIGHT && (t = "right"); else if (40038 == y.GSceneMgr.curSceneID) t = e.state == M.State.STATE_IDLE ? "stand" : "walk"; else if (e.state == M.State.STATE_IDLE) t = o.direction == I.Direction.UP_LEFT || o.direction == I.Direction.UP_RIGHT ? "P" + this.partnerId.toString() + "_stand_B" : "P" + this.partnerId.toString() + "_stand_F"; else if (e.state == M.State.STATE_MOVE) {
1 == f.TowerModel.challeageState && (o.running = 1);
if (o.direction == I.Direction.UP_LEFT || o.direction == I.Direction.UP_RIGHT) {
t = 0 == o.running ? "P_walk_B" : "run_B";
0 == o.running && o.runState && (t = "fastwalk_B");
} else if (o.direction == I.Direction.RIGHT || o.direction == I.Direction.LEFT) {
t = 0 == o.running ? "P_walk_F2" : "run_F2";
0 == o.running && o.runState ? t = "fastwalk_side" : 1 == o.running && o.runState && (t = "run_ce");
} else if (o.direction == I.Direction.DOWN_LEFT || o.direction == I.Direction.DOWN_RIGHT) {
t = 0 == o.running ? "P_walk_F1" : "run_F1";
0 == o.running && o.runState && (t = "fastwalk_F1");
}
} else e.state == M.State.STATE_STUDY && (t = "dazuo");
i.setAnimation(0, t, !0);
};
e.prototype.setMoveSpeedState = function(t) {
this.isSpeed = t;
};
e.prototype.getRunner = function() {
return this.partnerRunner;
};
e.prototype.getDirAniName = function() {
var t = this.partnerRunner;
return t.direction == I.Direction.UP_LEFT || t.direction == I.Direction.UP_RIGHT ? "_B" : "_F";
};
e.prototype.resetPlayer = function() {
this.normalNode.active = !0;
this.checkAIType(this.AIType);
};
e.prototype.setPlayer = function() {
var t = this;
this.isShopState || 1e3 != y.GSceneMgr.curSceneID && 5e3 != y.GSceneMgr.curSceneID || (this.scale = .8 * v.madConst.AVATAR_SCALE);
this.normalNode || this.createPartnerNpc();
this.nonPic = this.normalNode.getChildByName("non");
this.normalArmatureNode = this.normalNode.getChildByName("spine");
this.normalskeleton = this.normalArmatureNode.getComponent(sp.Skeleton);
this.normalskeleton.setCompleteListener(function() {
if (null != t.aniCompleteCB) {
t.aniCompleteCB();
t.aniCompleteCB = null;
}
});
this.normalArmatureNode.setScale(cc.v3(this.scale * this.nodeScale, this.scale * this.nodeScale, 1));
this.resetPlayer();
this.isMount && (this.startActName = "qi_stand_F");
var e = s.getItem(this.partnerId, "Friend"), o = this.normalNode.getComponent(g.Costumes);
e && o.refreshPartnerDisplay(e.sex, e.body, e.hair, this.startActName, function() {
t.node.active = !0;
});
};
return r([ T ], e);
}(l.TouchableObj);
o.default = b;
cc._RF.pop();
}, {
"../../core/events/CustomEvent": "CustomEvent",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/GSceneMgr": "GSceneMgr",
"../../mgrs/SoundMgr": "SoundMgr",
"../../models/DriverModel": "DriverModel",
"../../models/RoleOtherInfo": "RoleOtherInfo",
"../../models/TowerModel": "TowerModel",
"../../models/UserModel": "UserModel",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../utils/EvName": "EvName",
"../../utils/MadConst": "MadConst",
"./TouchableObj": "TouchableObj",
"./components/Costumes": "Costumes",
"./components/MountCostumes": "MountCostumes",
"./components/PStater": "PStater",
"./components/Runner": "Runner"
} ],