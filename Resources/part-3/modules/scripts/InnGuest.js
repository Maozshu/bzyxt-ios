InnGuest: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b9c5d5l3bVGy6QZNYmzSlQa", "InnGuest");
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
o.InnGuest = void 0;
var a = t("../../../gameconfigs/LangMgr"), s = t("../../../gameconfigs/CFMgr"), l = t("../../../utils/EvName"), c = t("../components/PStater"), p = t("../components/Runner"), h = t("./PlayerAvatar"), u = t("../../../models/InnManageModel"), f = t("../../../gui/uicomponents/Alert"), d = t("../../../mgrs/BundleMgr"), g = t("../components/PlayerBubble"), m = t("../../../mgrs/SoundMgr"), y = cc._decorator.ccclass, v = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.speed = 80;
e.tableID = 0;
e.angryBtn = null;
e.angryAnim = null;
e.redeemObj = null;
e.isAngry = !1;
e.index = 0;
e._state = u.InnGuestState.IDLE;
e._lastState = u.InnGuestState.IDLE;
e.runner = null;
e.popLock = !1;
e.endAngryT = 0;
e.initedStr = "";
e.paused = !1;
e.resumeResolve = null;
e.resumeMove = null;
e.angryS = 1.3;
return e;
}
e.prototype.onLoad = function() {};
e.prototype.setPlayer = function() {
t.prototype.setPlayer.call(this);
};
e.prototype.refreshLook = function(e, o, i, n) {
void 0 === o && (o = !0);
void 0 === i && (i = "stand_F");
t.prototype.refreshLook.call(this, e, o, i, n);
this.setPlayer();
};
e.prototype.testMethod = function(t) {
var e = this.node.convertToNodeSpaceAR(t, this.out), o = cc.rect(-30, 0, 60, 150);
this.outV2.x = e.x;
this.outV2.y = e.y;
var i = o.contains(this.outV2);
if (i && this.isAngry) {
cc.log("Angry guest is touched");
this.onClickAngry();
} else i && this.showPop(5);
return i;
};
e.prototype.initGuest = function() {
this.nonPic = this.node.getChildByName("non");
this.nonPic.active = !1;
this.armatureNode = this.node.getChildByName("spine");
this.skeleton = this.armatureNode.getComponent(sp.Skeleton);
this.addFighttingEffect();
this.addEventListeners();
this.angryAnim = new cc.Node();
var t = this.angryAnim.addComponent(sp.Skeleton);
t.skeletonData = d.default.common.get("ui/uiSpine/sim/shengqi", sp.SkeletonData);
t.premultipliedAlpha = !1;
this.node.addChild(this.angryAnim);
this.angryAnim.setPosition(0, this.node.height + 180);
this.angryAnim.active = !1;
this.angryAnim.setScale(this.angryS, this.angryS);
this.runner = this.getComponent(p.Runner);
};
e.prototype.onClickAngry = function() {
var t = this, e = Date.now();
if (this.endAngryT - e <= 0) f.default.show(a.getText(202201275)); else {
this.stop();
var o = this.redeemObj, i = this.initedStr, n = String(o.popCost);
cc.log("Record is " + (o.tableId == this.index ? "right" : "wrong"));
var r = a.getText(202201090), s = a.getText(202201091), l = d.default.common.get("ui/sim/dice_xxb", cc.SpriteFrame);
u.InnManageModel.showAlert(i, [ {
icon: l,
des: n
} ], [ {
flag: 0,
name: r
}, {
flag: 1,
name: s
} ], function(e) {
if (0 == e) {
var i = Date.now();
if (t.endAngryT - i <= 0) {
f.default.show(a.getText(202201275));
t.resume();
return;
}
u.InnManageModel.reqRedeemTable(t.index, o.reedemId, t.sceneID);
}
t.resume();
}, this.resume.bind(this));
}
};
e.prototype.start = function() {
this.armatureNode.active = !0;
this.getComponent(p.Runner).speed = this.speed;
};
e.prototype.addEventListeners = function() {
var t = this;
this.node.on(l.EvName.MOVE_STATE_CHANGED, function() {
t.n2ch = !0;
var e = t.getComponent(p.Runner);
t.getComponent(c.PStater).state = e.isMoving ? c.State.STATE_MOVE : c.State.STATE_IDLE;
}, this);
this.node.on(l.EvName.DIRECTION_CHANGED, function() {
t.n2ch = !0;
}, this);
};
e.prototype.playAnim = function() {
var t = this.getComponent(p.Runner), e = this.getComponent(c.PStater), o = "walk_F1", i = this.armatureNode.getComponent(sp.Skeleton);
this.boatID > 0 ? o = e.state == c.State.STATE_IDLE ? "stand" : "walk" : e.state == c.State.STATE_IDLE ? o = "stand_F" : e.state == c.State.STATE_MOVE ? t.direction == p.Direction.UP_LEFT || t.direction == p.Direction.UP_RIGHT ? o = "walk_B" : t.direction == p.Direction.RIGHT || t.direction == p.Direction.LEFT ? o = "walk_F2" : t.direction != p.Direction.DOWN_LEFT && t.direction != p.Direction.DOWN_RIGHT || (o = "walk_F1") : e.state == c.State.STATE_STUDY && (o = "dazuo");
this.animation = o;
i.setAnimation(0, o, !0);
};
e.prototype.move = function(t, e) {
var o = this;
if (this.paused) {
this.resumeMove = {
pos: t,
path: e
};
return new Promise(function(t) {
o.resumeResolve = t;
});
}
this.resumeMove = null;
return this.runner.headTo(t.x, t.y, e).then();
};
e.prototype.stop = function() {
t.prototype.stop.call(this);
this.state = u.InnGuestState.IDLE;
this.runner.pause();
this.paused = !0;
};
e.prototype.resume = function() {
var t = this;
if (this.state != u.InnGuestState.IDLE) return !1;
this.state = this.lastState;
this.runner.resume();
this.paused = !1;
this.resumeMove && this.move(this.resumeMove.pos, this.resumeMove.path).then(function() {
t.resumeResolve();
t.resumeResolve = null;
});
};
e.prototype.showPop = function(t) {
var e = this;
if (!this.popLock) {
if (5 == t) {
this.popLock = !0;
this.scheduleOnce(function() {
e.popLock = !1;
}, .35);
}
var o = s.getItem(t, "sim_talk"), i = o.talk_lang;
if (i.length <= 0) cc.log("文本呢？文本呢？文本呢？"); else if (Math.floor(100 * Math.random()) < o.name) {
var n = Math.floor(Math.random() * i.length), r = a.getText(i[n]);
this.initedStr = r;
var l = this.getComponent(g.PlayerBubble), c = 0;
this.state == u.InnGuestState.EATING && (c = 100);
l.showChatContentUI({
SendContext: r
}, c);
}
}
};
e.prototype.showAngry = function(t) {
this.angryBtn.active = !0;
this.tableID = t;
};
e.prototype.onDealWithAngry = function() {
this.angryBtn.active && f.default.show(a.getText([ 202201092, 202201093, 202201094 ][Math.floor(3 * Math.random())]), [ {
name: a.getText(202201090),
flag: 0
}, {
name: a.getText(202201091),
flag: 1
} ], function() {});
};
e.prototype.startEat = function(t) {
var e = this;
this.state = u.InnGuestState.EATING;
this.index = t;
this.scheduleOnce(function() {
e.setAnimation("stand_F");
});
};
e.prototype.endEat = function() {
this.state = u.InnGuestState.IDLE;
};
e.prototype.showPopularChange = function(t) {
var e = t.eventId;
this.isAngry = 1 != e;
this.isAngry && (this.endAngryT = Date.now() + 2e4);
this.redeemObj = t;
this.angryAnim.active = this.isAngry;
if (this.isAngry) {
cc.log("Guest is angry.");
m.SoundMgr.playEffect("sim_bad");
this.angryAnim.getComponent(sp.Skeleton).setAnimation(0, "shengqi", !0);
u.InnManageModel.updateMainMenu();
}
};
e.prototype.calmDown = function() {
this.isAngry = !1;
this.angryAnim.active = !1;
};
Object.defineProperty(e.prototype, "state", {
get: function() {
return this._state;
},
set: function(t) {
if (this._state != t) {
this._lastState = this._state;
this._state = t;
}
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "lastState", {
get: function() {
return this._lastState;
},
enumerable: !1,
configurable: !0
});
e.prototype.unuse = function() {
this.angryAnim.active = !1;
this.node.active = !1;
this.skeleton.skeletonData = null;
this.callback = null;
};
e.prototype.reuse = function() {
this.isAngry = !1;
this.state = u.InnGuestState.IDLE;
this._lastState = u.InnGuestState.IDLE;
var t = this.getComponent(p.Runner), e = this.getComponent(c.PStater);
t.direction = p.Direction.DOWN_RIGHT;
e.state = c.State.STATE_IDLE;
this.n2ch = !0;
this.paused = !1;
this.node.active = !0;
this.index = 0;
this.tableID = 0;
};
return r([ y ], e);
}(h.PlayerAvatar);
o.InnGuest = v;
cc._RF.pop();
}, {
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../gui/uicomponents/Alert": "Alert",
"../../../mgrs/BundleMgr": "BundleMgr",
"../../../mgrs/SoundMgr": "SoundMgr",
"../../../models/InnManageModel": "InnManageModel",
"../../../utils/EvName": "EvName",
"../components/PStater": "PStater",
"../components/PlayerBubble": "PlayerBubble",
"../components/Runner": "Runner",
"./PlayerAvatar": "PlayerAvatar"
} ],