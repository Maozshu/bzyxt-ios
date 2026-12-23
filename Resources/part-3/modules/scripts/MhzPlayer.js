MhzPlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2e06bs5ZUJOmpzz0q5PIknh", "MhzPlayer");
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
o.MhzPlayer = void 0;
var a = t("../../../mgrs/SoundMgr"), s = t("../TouchableObj"), l = cc._decorator.ccclass, c = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nonPic = null;
e.armatureNode = null;
e.skeleton = null;
e.pt = cc.v3(0, 0);
e.scale = 1.3;
e.roleData = null;
e.startActName = "stand_F";
e.vx = 0;
e.vy = 0;
e.g = 0;
e._state = 0;
e.upStage = 0;
e.LttlAvatar = {
IDLE: 0,
JUMP_UP: 1,
JUMP_LEFT: 2,
JUMP_RIGHT: 3,
STAND_UP: 4,
DEAD: 5,
ACT_JUMP_UP: 0,
ACT_JUMP_L: 1,
ACT_JUMP_R: 2
};
return e;
}
e.prototype.onLoad = function() {
this.skeleton = this.node.getComponent(sp.Skeleton);
this.skeleton.setEndListener(this.spineEventCallback);
};
e.prototype.onCollisionEnter = function(t) {
if (1 == t.tag) {
this.hit();
a.SoundMgr.playEffect("dodge_hit", !1);
} else 10 == t.tag && this.cry();
};
e.prototype.getState = function() {
return this._state;
};
e.prototype.setState = function(t) {
this._state = t;
};
e.prototype.spineEventCallback = function(t, e, o) {
o == sp.AnimationEventType.COMPLETE && e.animation && "zhanli" === e.animation.name && this.idle();
};
e.prototype.reset = function() {
this.vx = 0;
this.vy = 0;
this.g = 0;
this.upStage = 0;
this.idle();
};
e.prototype.idle = function() {
this.setState(this.LttlAvatar.IDLE);
this.skeleton.setAnimation(0, "zhanli", !0);
};
e.prototype.hit = function() {
this.vx = 0;
this.vy = -500;
this.g = -400;
this.setState(this.LttlAvatar.DEAD);
this.skeleton.setAnimation(0, "shouji1", !1);
};
e.prototype.cry = function() {
this.skeleton.setAnimation(0, "daku", !1);
};
e.prototype.refreshLook = function(t, e) {
this.roleData = t;
this.startActName = e;
};
e.prototype.jumpLeft = function() {
this.setState(this.LttlAvatar.JUMP_LEFT);
this.vy = 1300;
this.g = -4300;
this.vx = -340;
this.skeleton.setAnimation(0, "zuotiao", !1);
a.SoundMgr.playEffect("dodge_jump", !1);
};
e.prototype.jumpRight = function() {
this.setState(this.LttlAvatar.JUMP_RIGHT);
this.vy = 1300;
this.g = -4300;
this.vx = 340;
this.skeleton.setAnimation(0, "youtiao", !1);
a.SoundMgr.playEffect("dodge_jump", !1);
};
e.prototype.jumpUp = function() {
this.setState(this.LttlAvatar.JUMP_UP);
++this.upStage;
this.vy = 1300;
this.g = -4300;
this.skeleton.setAnimation(0, "shangtiao", !1);
a.SoundMgr.playEffect("dodge_jump", !1);
};
e.prototype.act = function(t) {
if (this.getState() == this.LttlAvatar.IDLE || this.getState() == this.LttlAvatar.STAND_UP || this.getState() == this.LttlAvatar.JUMP_UP && 1 == this.upStage) {
switch (t) {
case this.LttlAvatar.ACT_JUMP_L:
this.jumpLeft();
break;

case this.LttlAvatar.ACT_JUMP_R:
this.jumpRight();
break;

default:
this.jumpUp();
}
return !0;
}
return !1;
};
e.prototype.updateTick = function(t) {
this.vy += this.g * t;
var e = this.vx * t, o = this.vy * t, i = this.node.getPosition();
i.x += e;
i.y += o;
this.node.setPosition(i);
};
return r([ l ], e);
}(s.TouchableObj);
o.MhzPlayer = c;
cc._RF.pop();
}, {
"../../../mgrs/SoundMgr": "SoundMgr",
"../TouchableObj": "TouchableObj"
} ],