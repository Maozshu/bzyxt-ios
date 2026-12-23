WelcomePlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2caf2j9RUtAU7vNUY0Wb5WU", "WelcomePlayer");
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
o.WelcomePlayer = void 0;
var r = t("../../../scripts/gamescenes/objects/TouchableObj"), a = t("../../../scripts/utils/EvName"), c = t("../../../scripts/models/TeamModel"), l = t("../../../scripts/gamescenes/objects/components/Runner"), p = t("../../../scripts/gamescenes/objects/components/PStater"), h = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nonPic = null;
e.spine = null;
e.n2ch = !0;
return e;
}
e.prototype.onLoad = function() {
this.spine = this.node.getChildByName("spine");
this.addEventListeners();
this.addComponent(l.Runner);
this.addComponent(p.PStater);
};
e.prototype.addEventListeners = function() {
var t = this;
this.node.on(a.EvName.MOVE_STATE_CHANGED, function() {
t.n2ch = !0;
var e = t.getComponent(l.Runner), o = t.getComponent(p.PStater);
o.state = e.isMoving ? p.State.STATE_MOVE : p.State.STATE_IDLE;
o.state == p.State.STATE_IDLE && t.stop();
}, this);
this.node.on(a.EvName.DIRECTION_CHANGED, function() {
t.n2ch = !0;
}, this);
};
e.prototype.removeEventListeners = function() {};
e.prototype.start = function() {
var t = this.spine.getComponent(sp.Skeleton);
this.spine.setScale(cc.v3(.5, .5, 1));
t.setAnimation(0, "walk", !0);
this.getComponent(l.Runner).speed = 50;
};
e.prototype.update = function() {
if (this.n2ch) {
this.n2ch = !1;
var t = this.getComponent(l.Runner);
t.direction == l.Direction.RIGHT || t.direction == l.Direction.UP_RIGHT ? this.spine.setScale(cc.v3(-.5, .5, 1)) : t.direction != l.Direction.LEFT && t.direction != l.Direction.UP_LEFT || this.spine.setScale(cc.v3(.5, .5, 1));
}
};
e.prototype.stop = function() {
c.TeamModel.judgeTeamPoxEvent();
this.getComponent(p.PStater).state = p.State.STATE_IDLE;
};
return n([ h ], e);
}(r.TouchableObj);
o.WelcomePlayer = d;
cc._RF.pop();
}, {
"../../../scripts/gamescenes/objects/TouchableObj": void 0,
"../../../scripts/gamescenes/objects/components/PStater": void 0,
"../../../scripts/gamescenes/objects/components/Runner": void 0,
"../../../scripts/models/TeamModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],