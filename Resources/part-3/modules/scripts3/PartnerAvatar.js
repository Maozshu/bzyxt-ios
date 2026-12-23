PartnerAvatar: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "68e60XLcA9JH5y4p4ZPOe5/", "PartnerAvatar");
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
var r = t("../../../scripts/gamescenes/objects/components/PStater"), a = t("../../../scripts/gamescenes/objects/components/Runner"), c = t("../../../scripts/mgrs/GSceneMgr"), p = t("../../../scripts/models/RoleOtherInfo"), l = t("../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../scripts/utils/EvName"), u = t("../../../scripts/gameconfigs/LangMgr"), d = t("../../../scripts/gameconfigs/CFMgr"), g = t("../../../scripts/models/UserModel"), m = t("../../../scripts/models/DriverModel"), f = t("../../../scripts/core/events/CustomEvent"), y = t("../../../scripts/gamescenes/objects/components/PlayerBubble"), v = t("../../../scripts/models/TaskSystemMgr"), _ = t("../../../scripts/mgrs/TimeMgr"), M = t("./PartnerBase"), C = t("../../../scripts/models/MultiPlayerModel"), I = t("../../../scripts/models/PartnerModel"), b = t("../../ui3/delegateSystem/FollowTrigger"), N = t("../../../scripts/gamescenes/objects/components/PlayerTitle"), T = t("../../../scripts/models/SkillTable"), R = cc._decorator.ccclass, P = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.roleId = 0;
e.roleName = null;
e.roleNode = null;
e.bubble = null;
e.runner = null;
e.pState = null;
e.titleSc = null;
e.mapIndex = 0;
e.startT = 0;
e._bubbleTween = null;
e.aniCompleteCB = null;
e.toPos = {
x: 0,
y: 0
};
e._autoTasks = [];
e.endPos = {
x: 0,
y: 0
};
e._triggers = {};
e._area = cc.rect();
e._actCount = 0;
return e;
}
e.prototype.doAct = function(t) {
this._actCount += t ? 1 : -1;
};
e.prototype.checkActing = function() {
return this._actCount > 0;
};
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.addEventListeners();
this.startT = Date.now();
this.bubble = this.addComponent(y.PlayerBubble);
this.runner = this.addComponent(a.Runner);
this.pState = this.addComponent(r.PStater);
this.titleSc = this.addComponent(N.PlayerTitle);
var e = 200;
if (m.DriverModel.getLocationMountState(c.GSceneMgr.curSceneID)) {
var o = 1, i = d.getItem(p.RoleOtherInfo.mountObj.e, "mount");
i && (o = i.speed);
g.UserModel.entity && (e = g.UserModel.entity.speed.finalValue * o);
}
this.runner.speed = e;
this.initActs();
this.updateTitle();
};
e.prototype.updateTitle = function() {
var t = "";
if (0 != c.GSceneMgr.mode) {
var e = this.roleId > 0 ? this.roleName : l.RoleBaseInfo.userName;
t = u.getText(6016863).replace(/\[1\]/, e);
}
if (this.titleSc) {
this.titleSc.RoleId = this.roleId;
this.titleSc.showFollowTitle(t);
}
};
e.prototype.addEventListeners = function() {
var t = this;
this.node.on(h.EvName.MOVE_STATE_CHANGED, function() {
t.n2ch = !0;
var e = t.runner, o = t.pState;
o.state = e.isMoving ? r.State.STATE_MOVE : r.State.STATE_IDLE;
o.state == r.State.STATE_IDLE && t.stop();
}, this);
this.node.on(h.EvName.DIRECTION_CHANGED, function() {
t.n2ch = !0;
}, this);
};
e.prototype.testMethod = function() {
return !1;
};
e.prototype.changeParterId = function(e) {
t.prototype.changeParterId.call(this, e);
this.initActs();
};
e.prototype.setRoleData = function(t, e, o) {
this.roleId = t;
this.roleName = e;
this.roleNode = o;
};
e.prototype.stop = function() {
this.pState.state = r.State.STATE_IDLE;
};
e.prototype.onFightEnd = function(t, e) {
this.checkAIType(2, t, e);
};
e.prototype.onFashionCh = function(t) {
this.checkAIType(3, t);
};
e.prototype.onMountCh = function() {
this.checkAIType(4, p.RoleOtherInfo.mountObj.e);
};
e.prototype.checkLogin = function() {
var t = I.PartnerModel.getStimeSinceLastLogin();
t > 0 && this.checkAIType(5, t);
};
e.prototype.initActs = function() {
this._autoTasks.length = 0;
this._triggers = {};
var t = d.getItem(this.partnerId, "Friend");
if (t) {
for (var e = 0; e < t.act.length; e++) {
var o = d.getItem(t.act[e], "Friend_act");
if (o && 0 == o.type) {
var i = o.condition1;
if (1 == i[0]) this._autoTasks.push({
id: o.id,
wTime: o.condition1[1],
counter: 0
}); else if (6 == i[0] && this.roleId <= 0) {
var s = c.GSceneMgr.scene.getNpcById(i[1]);
if (!s) continue;
s.getPosition(this.out);
var n = 2 * i[2] + 1, r = 80 * n, a = 80 * n, p = this.out.x - r / 2, l = this.out.y - a / 2;
this._triggers[o.id] = new b.FollowTrigger(p, l, r, a);
}
}
}
this.checkAIType(8, c.GSceneMgr.curSceneID);
}
};
e.prototype.checkAIType = function(t) {
for (var e = [], o = 1; o < arguments.length; o++) e[o - 1] = arguments[o];
if (0 != t) {
for (var i = d.getItem(this.partnerId, "Friend"), s = [], n = "", r = 0; r < i.act.length; r++) if ((b = d.getItem(i.act[r], "Friend_act")) && 0 == b.type && t == b.condition1[0] && (b.condition2.length <= 0 || 0 == b.condition2[0] || v.default.checkAttribute1(b.condition2))) {
var a = !1;
switch (t) {
case 2:
if (0 == b.condition1[1] || 1 == b.condition1[1] && e[0] || 2 == b.condition1 && !e[0]) {
n = e[1];
a = !0;
}
break;

case 3:
case 4:
b.condition1[1] == parseInt(e[0]) && (a = !0);
break;

case 5:
if (p.RoleOtherInfo.lastT > 0) {
var h = _.TimeMgr.getSTimestamp() - p.RoleOtherInfo.lastT;
a = h >= 864e5 * b.condition1;
}
break;

case 6:
if (this.roleId > 0) continue;
var g = c.GSceneMgr.getPlayer();
if (g) {
g.getPosition(this.out);
this._area.x = this.out.x;
this._area.y = this.out.y;
this._area.width = 1;
this._area.height = 1;
var m = this._triggers[b.id];
m && m.checkHit(this._area) && (a = !0);
}
break;

case 7:
if (this.roleId > 0) continue;
var f = new Date(), y = f.getHours(), M = b.condition1[1], I = b.condition1[2];
I < M && (I += 24);
(a = y > M && y < I) || (a = (y += 24) > M && y < I);
break;

case 8:
e[0] == b.condition1[1] && (a = !0);
}
a && s.push(b.id);
}
if (s.length > 0) {
var b, N = s[Math.floor(Math.random() * s.length)], T = (b = d.getItem(N, "Friend_act")).text, R = u.getText(T[Math.floor(Math.random() * T.length)]), P = void 0;
P = 1 == b.talkname ? l.RoleBaseInfo.userName : n.length > 0 ? n : C.MultiPlayerModel.getRandomName(this.roleId);
R = R.replace(/\[1\]/, P);
this.showBubble(R);
}
}
};
e.prototype.checkDistance2Follow = function() {
var t = this.roleId > 0 ? this.roleNode : g.UserModel.playerPos, e = (this.node.position.x - t.x) * (this.node.position.x - t.x), o = (this.node.position.y - t.y) * (this.node.position.y - t.y), i = Math.floor(Math.sqrt(e + o));
if (this.endPos && i > 245) {
this.pState.state = r.State.STATE_MOVE;
var s = new f.CustomEvent(h.EvName.PARTNER_RANDOMMOVE, !0);
s.data = {
x: this.endPos.x,
y: this.endPos.y,
pId: this.partnerId,
id: this.roleId
};
this.node.dispatchEvent(s);
this.endPos = null;
}
};
e.prototype.checkAIAction = function(t) {
if (!this.checkActing()) if (this.pState.state == r.State.STATE_IDLE) for (var e = 0; e < this._autoTasks.length; e++) {
var o = this._autoTasks[e];
if (-1 == o.id) {
o.counter += t;
if (o.counter >= o.wTime) {
var i = new f.CustomEvent(h.EvName.PARTNER_RANDOMMOVE, !0), s = this.roleId > 0 ? this.roleNode : g.UserModel.playerPos;
i.data = {
x: s.x,
y: s.y,
pId: this.partnerId,
id: this.roleId,
free: 1
};
this.node.dispatchEvent(i);
o.counter = 0;
}
} else {
var n = d.getItem(o.id, "Friend_act");
if (n.condition2.length <= 0 || 0 == n.condition2[0] || v.default.checkAttribute1(n.condition2)) {
o.counter += t;
if (o.counter >= o.wTime) {
var a, c = n.text, p = u.getText(c[Math.floor(Math.random() * c.length)]);
a = 1 == n.talkname ? l.RoleBaseInfo.userName : C.MultiPlayerModel.getRandomName(this.roleId);
p = p.replace(/\[1\]/, a);
this.showBubble(p);
o.counter = 0;
}
}
}
} else this.checkAIType(6);
};
e.prototype.update = function(t) {
this.updateRunner();
this.checkDistance2Follow();
this.checkAIAction(t);
};
e.prototype.showBubble = function(t) {
var e = this;
this.doAct(!0);
this._clearBubbleTween();
this._bubbleTween = cc.tween(this.node).delay(5).call(function() {
e.doAct(!1);
e._clearBubbleTween();
}).start();
this.bubble.showTalkRoleContent(t);
};
e.prototype._clearBubbleTween = function() {
this._bubbleTween && this._bubbleTween.stop();
this._bubbleTween = null;
};
e.prototype.updateRunner = function() {
var t = this.runner.runState ? 1.5 : 1;
if (this.roleId <= 0) if (m.DriverModel.getLocationMountState(c.GSceneMgr.curSceneID)) t = 1; else {
t = 1.5;
g.UserModel.moveMode && (t = 1 + .01 * this.getHasteModeBonus());
}
if (t != this.runner.coe) {
this.runner.coe = t;
this.n2ch = !0;
}
if (this.n2ch) {
this.n2ch = !1;
var e = this.runner;
this.normalAnimCh();
e.direction == a.Direction.RIGHT || e.direction == a.Direction.DOWN_RIGHT || e.direction == a.Direction.UP_RIGHT ? this.animNode.setScale(-this.scale, this.scale) : this.animNode.setScale(this.scale, this.scale);
}
};
e.prototype.getHasteModeBonus = function() {
if (null == g.UserModel.entity) return 0;
if (g.UserModel.entity.mp.remaining <= 0) return 0;
var t = g.UserModel.entity.getEquippedSkill(2), e = T.SkillTable.getSkillLevel(t), o = d.getConstByID("56") * (1 + .01 * e);
o > 200 && (o = 200);
return o;
};
e.prototype.setEndPos = function(t) {
this.endPos = t;
};
e.prototype.setToPos = function(t) {
this.toPos.x = t.x;
this.toPos.y = t.y;
};
e.prototype.checkToPos = function(t) {
return this.toPos.x == t[0] && this.toPos.y == t[1];
};
e.prototype.normalAnimCh = function() {
var t = this.pState.state == r.State.STATE_MOVE ? "walk" : "stand";
this.aniCompleteCB = t;
this.skeleton.setAnimation(0, t, !0);
};
return n([ R ], e);
}(M.default);
o.default = P;
cc._RF.pop();
}, {
"../../../scripts/core/events/CustomEvent": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gamescenes/objects/components/PStater": void 0,
"../../../scripts/gamescenes/objects/components/PlayerBubble": void 0,
"../../../scripts/gamescenes/objects/components/PlayerTitle": void 0,
"../../../scripts/gamescenes/objects/components/Runner": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/DriverModel": void 0,
"../../../scripts/models/MultiPlayerModel": void 0,
"../../../scripts/models/PartnerModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../../scripts/models/TaskSystemMgr": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0,
"../../ui3/delegateSystem/FollowTrigger": "FollowTrigger",
"./PartnerBase": "PartnerBase"
} ],