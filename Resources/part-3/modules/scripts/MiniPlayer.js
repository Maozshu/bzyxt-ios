MiniPlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "65e5crwgkFCU6jf517Ww1mh", "MiniPlayer");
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
o.MiniPlayer = void 0;
var a = t("../../gamescenes/objects/TouchableObj"), s = t("../../mgrs/BundleMgr"), l = t("../../utils/EvName"), c = t("../../gamescenes/objects/components/Runner"), p = t("../../gamescenes/objects/components/PStater"), h = cc._decorator.ccclass, u = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.n2ch = !1;
e._moveScale = 0;
return e;
}
e.prototype.onLoad = function() {
var t = new cc.Node();
t.setAnchorPoint(.5, 0);
this.node.addChild(t);
var e = t.addComponent(cc.Sprite);
s.default.common.load("ui/other/mini_mark", cc.SpriteFrame, function(t, o) {
e.spriteFrame = o;
});
cc.tween(t).by(.5, {
position: cc.v3(0, 30, 0)
}).by(.5, {
position: cc.v3(0, -30, 0)
}).union().repeatForever().start();
this.addEventListeners();
};
e.prototype.addEventListeners = function() {
var t = this;
this.node.on(l.EvName.MOVE_STATE_CHANGED, function() {
t.n2ch = !0;
var e = t.getComponent(c.Runner);
t.getComponent(p.PStater).state = e.isMoving ? p.State.STATE_MOVE : p.State.STATE_IDLE;
}, this);
this.node.on(l.EvName.DIRECTION_CHANGED, function() {
t.n2ch = !0;
}, this);
};
e.prototype.removeEventListeners = function() {};
e.prototype.start = function() {};
e.prototype.refreshLook = function(t) {
var e = t.age;
this._moveScale = e >= 16 ? 1.08 : 1;
};
e.prototype.stop = function() {
this.getComponent(p.PStater).state = p.State.STATE_IDLE;
};
e.prototype.update = function() {
this.n2ch && (this.n2ch = !1);
};
e.prototype.onDestroy = function() {
s.default.common.release("ui/other/mini_mark", cc.SpriteFrame);
};
return r([ h ], e);
}(a.TouchableObj);
o.MiniPlayer = u;
cc._RF.pop();
}, {
"../../gamescenes/objects/TouchableObj": "TouchableObj",
"../../gamescenes/objects/components/PStater": "PStater",
"../../gamescenes/objects/components/Runner": "Runner",
"../../mgrs/BundleMgr": "BundleMgr",
"../../utils/EvName": "EvName"
} ],