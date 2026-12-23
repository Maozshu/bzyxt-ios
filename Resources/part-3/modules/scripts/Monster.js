Monster: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "501beg4fIhH25ZE92QId6AL", "Monster");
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
o.Monster = void 0;
var a = t("../TouchableObj"), s = t("../components/PStater"), l = t("../../../utils/MadConst"), c = t("../../../utils/EvName"), p = t("../../../core/events/MessageCenter"), h = t("../components/Runner"), u = t("../../../mgrs/GSceneMgr"), f = cc._decorator.ccclass, d = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.n2ch = !1;
e.nonPic = null;
e.spine = null;
e.scale = l.madConst.AVATAR_SCALE;
return e;
}
e.prototype.onLoad = function() {
this.nonPic = this.node.getChildByName("non");
this.spine = this.node.getChildByName("spine");
this.addEventListeners();
};
e.prototype.addEventListeners = function() {
var t = this, e = this.getComponent("Runner");
e.speed = 150;
this.node.on(c.EvName.MOVE_STATE_CHANGED, function() {
t.n2ch = !0;
t.getComponent(s.PStater).state = e.isMoving ? s.State.STATE_MOVE : s.State.STATE_IDLE;
}, this);
this.node.on(c.EvName.DART_MOVE_STATE_CHANGED, function() {
p.MessageCenter.dispatch(c.EvName.PRODUCE_MONSTER_EVENT);
}, this);
this.node.on(c.EvName.DIRECTION_CHANGED, function() {
t.n2ch = !0;
}, this);
};
e.prototype.removeEventListeners = function() {};
e.prototype.start = function() {
1e3 != u.GSceneMgr.curSceneID && 5e3 != u.GSceneMgr.curSceneID || .6 != this.scale && (this.scale = .8 * l.madConst.AVATAR_SCALE);
this.spine.scale = cc.v3(this.scale, this.scale, 1);
this.nonPic.active = !1;
this.addSpineAction(this.spine, "ui/uiSpine/biaoche/biaoche", this.scale, "c_running", function() {
p.MessageCenter.dispatch(c.EvName.DART_MOVE_EVENT);
});
};
e.prototype.stop = function() {
this.n2ch = !1;
var t = this.spine.getComponent(sp.Skeleton), e = this.getAniName() + this.getStateName();
t.setAnimation(0, e, !1);
};
e.prototype.getAniName = function() {
var t = this.getComponent("Runner");
return t.direction == h.Direction.DOWN ? "z" : t.direction == h.Direction.UP ? "b" : (t.direction, 
h.Direction.RIGHT, "c");
};
e.prototype.getStateName = function() {
return this.getComponent(s.PStater).state == s.State.STATE_IDLE ? "_standing" : "_running";
};
e.prototype.clearStates = function() {};
e.prototype.update = function() {
if (this.n2ch) {
this.n2ch = !1;
var t = this.getComponent("Runner");
t.direction == h.Direction.RIGHT ? this.spine.scale = cc.v3(-this.scale, this.scale, 1) : t.direction == h.Direction.LEFT && (this.spine.scale = cc.v3(this.scale, this.scale, 1));
var e = this.spine.getComponent(sp.Skeleton), o = this.getAniName() + this.getStateName();
e.setAnimation(0, o, !0);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.node.targetOff(this);
};
return r([ f ], e);
}(a.TouchableObj);
o.Monster = d;
cc._RF.pop();
}, {
"../../../core/events/MessageCenter": "MessageCenter",
"../../../mgrs/GSceneMgr": "GSceneMgr",
"../../../utils/EvName": "EvName",
"../../../utils/MadConst": "MadConst",
"../TouchableObj": "TouchableObj",
"../components/PStater": "PStater",
"../components/Runner": "Runner"
} ],