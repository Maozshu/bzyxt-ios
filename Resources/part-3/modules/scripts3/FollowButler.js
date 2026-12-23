FollowButler: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4b1047KYgNDU5D1+HlzlHHr", "FollowButler");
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
o.FollowButler = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/utils/EvName"), p = t("../../../scripts/core/events/CustomEvent"), l = t("../../model3/DelegateModel"), h = t("../../../scripts/mgrs/GSceneMgr"), u = t("../../../scripts/gamescenes/objects/components/Runner"), d = t("../../../scripts/gamescenes/objects/components/PStater"), g = t("../../../scripts/models/UserModel"), m = t("../../../scripts/models/DriverModel"), f = t("../../../scripts/models/RoleOtherInfo"), y = t("../../../scripts/models/SkillTable"), v = t("../../ui3/delegateSystem/FollowerDialogueUI"), _ = t("../../../scripts/gamescenes/objects/components/PlayerTitle"), M = t("../../../scripts/models/vos/RoleBaseInfo"), C = t("./ButlerAvatar"), I = cc._decorator, b = I.ccclass, N = (I.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._speed = 0;
e.actionTime = 0;
e.dialogJS = null;
e.destP = null;
e.curP = {
x: 0,
y: 0
};
e.curDest = cc.v2();
e.master = null;
e.masterName = null;
e.masterId = 0;
e.mountId = 0;
return e;
}
Object.defineProperty(e.prototype, "helperId", {
get: function() {
return this._hId > 0 ? this._hId : l.DelegateModel.followId;
},
set: function(t) {
this._hId = t;
},
enumerable: !1,
configurable: !0
});
e.prototype.reuse = function(t) {
var e = this;
this.changePlayer(t);
this.setScale();
this.dialogJS ? this.dialogJS.reuse() : cc.assetManager.getBundle("delegateBundle").load("prefabs/delegateDialogueUI", cc.Prefab, function(t, o) {
if (t) cc.log(t); else {
var i = cc.instantiate(o);
e.dialogJS = i.addComponent(v.FollowerDialogueUI);
e.dialogJS.setData(e);
i.setPosition(cc.v3(0, 125));
e.node && e.node.addChild(i);
}
});
};
e.prototype.changePlayer = function(t) {
this.master = t;
this.updateSpeed();
};
e.prototype.updateTitle = function() {
var t = "";
if (0 != h.GSceneMgr.mode) {
var e = this.masterId > 0 ? this.masterName : M.RoleBaseInfo.userName;
t = r.getText(6003722).replace(/\[1\]/, e);
}
var o = this.getComponent(_.PlayerTitle);
if (o) {
o.RoleId = this.masterId;
o.showFollowTitle(t);
}
};
e.prototype.updateSpeed = function() {
var t = this.getComponent(u.Runner);
if (this.masterId > 0) if (this.mountId > 0 && m.DriverModel.getLocationMountState()) {
var e = a.getItem(this.mountId, "mount");
t.speed = 200 * e.speed;
} else {
var o = this.master.getComponent(u.Runner);
t.speed = .6 * o.speed;
} else {
var i = 1;
m.DriverModel.getLocationMountState() && (e = a.getItem(f.RoleOtherInfo.mountObj.e, "mount")) && (i = e.speed);
t.speed = g.UserModel.entity.speed.finalValue * i * .6;
}
};
e.prototype.unuse = function() {};
e.prototype.setMaster = function(t, e, o, i) {
this.masterId = t;
this.helperId = e;
this.masterName = o;
this.mountId = i;
};
e.prototype.start = function() {
this.armatureNode.active = !0;
this.setPlayer();
this.updateTitle();
};
e.prototype.changeButlerColor = function() {
this.setPlayer();
};
e.prototype.onClickButler = function() {
h.GSceneMgr.getCurSceneID();
};
e.prototype.playAction = function() {};
e.prototype.playAnim = function() {
var t = this.getComponent(d.PStater), e = "stand", o = this.armatureNode.getComponent(sp.Skeleton);
t.state == d.State.STATE_MOVE && (e = "move");
this.animation = e;
o.setAnimation(0, e, !0);
};
e.prototype.update = function(e) {
var o = this.master;
if (cc.isValid(o, !0)) {
var i = (this.node.position.x - o.x) * (this.node.position.x - o.x), s = (this.node.position.y - o.y) * (this.node.position.y - o.y);
if (Math.floor(Math.sqrt(i + s)) > 240 && this.destP) {
var n = this.destP, r = new p.CustomEvent(c.EvName.CALL_BUTlER_FOLLOW, !0);
this.masterId > 0 && (n.m = this.masterId);
r.data = n;
this.node.dispatchEvent(r);
this.curP.x = this.destP.x;
this.curP.y = this.destP.y;
this.destP = null;
}
if (this.masterId <= 0 && this.getComponent(d.PStater).state == d.State.STATE_MOVE) {
var a = this.getComponent(u.Runner), l = 1;
m.DriverModel.getLocationMountState() || (a.running > 0 ? l = 1 + .01 * this.getHasteModeBonus() : a.runState && (l = 1.5));
l != a.coe && (a.coe = l);
}
t.prototype.update.call(this, e);
}
};
e.prototype.getHasteModeBonus = function() {
var t = g.UserModel.entity;
if (t.mp.remaining <= 0) return 0;
var e = t.getEquippedSkill(2), o = y.SkillTable.getSkillLevel(e), i = a.getConstByID("56") * (1 + .01 * o);
i > 200 && (i = 200);
return i;
};
e.prototype.setDest = function(t) {
this.destP = t;
};
e.prototype.checkSetDest = function() {
if (this.getComponent(d.PStater).state == d.State.STATE_MOVE && m.DriverModel.isMountDest(this.curDest) && this.curP.x > 0) {
var t = {
x: this.curP.x,
y: this.curP.y
};
this.curP.x = 0;
this.curP.y = 0;
this.curDest.x = 0;
this.curDest.y = 0;
var e = new p.CustomEvent(c.EvName.CALL_BUTlER_FOLLOW, !0);
this.masterId > 0 && (t.m = this.masterId);
e.data = t;
this.node.dispatchEvent(e);
}
};
e.prototype.setCurDest = function(t) {
this.curDest.x = t.x;
this.curDest.y = t.y;
};
e.prototype.onWeatherCh = function(t) {
this.dialogJS && this.dialogJS.AIaction(2, t);
};
e.prototype.onFightEnd = function(t) {
this.dialogJS && this.dialogJS.AIaction(t ? 6 : 4, t);
};
e.prototype.getRunState = function() {
return this.getComponent(d.PStater).state;
};
e.prototype.forceAct = function() {};
return n([ b ], e);
}(C.ButlerAvatar));
o.FollowButler = N;
cc._RF.pop();
}, {
"../../../scripts/core/events/CustomEvent": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gamescenes/objects/components/PStater": void 0,
"../../../scripts/gamescenes/objects/components/PlayerTitle": void 0,
"../../../scripts/gamescenes/objects/components/Runner": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/models/DriverModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0,
"../../model3/DelegateModel": "DelegateModel",
"../../ui3/delegateSystem/FollowerDialogueUI": "FollowerDialogueUI",
"./ButlerAvatar": "ButlerAvatar"
} ],