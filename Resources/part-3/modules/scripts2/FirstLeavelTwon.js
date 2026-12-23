FirstLeavelTwon: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4e6abpjY49GZb4FihSXv9pd", "FirstLeavelTwon");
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
o.FirstLeavelTwon = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/mgrs/GSceneMgr"), c = t("../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../scripts/mgrs/BundleMgr"), p = cc._decorator, h = p.ccclass, d = p.property, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.peopleSprite = null;
e.allRole = [];
e.sket = null;
e.isClick = !1;
e.fareData = null;
return e;
}
e.prototype.onLoad = function() {};
e.prototype.start = function() {
for (var t = [ 101060, 200500, 200020, 200070, 200050, 200030 ], e = c.RoleBaseInfo.finishTaskObj, o = 0; o < t.length; o++) e.hasOwnProperty(t[o]) && (this.allRole[o].active = !0);
cc.tween(this.peopleSprite).delay(2.5).by(0, {
position: cc.v3(25, 10, 0),
scaleX: -.2,
scaleY: -.2
}).delay(5).by(0, {
position: cc.v3(25, 10, 0),
scaleX: -.2,
scaleY: -.2
}).delay(5).by(0, {
position: cc.v3(20, 15, 0),
scaleX: -.2,
scaleY: -.2
}).call(function() {}).start();
var i = this, s = this.sket.getComponent(sp.Skeleton);
l.default.common.load("ui/uiSpine/farewell/farewell", sp.SkeletonData, function(t, e) {
i.fareData = e;
s.skeletonData = e;
s.setAnimation(0, "farewell", !1);
s.setCompleteListener(function() {
i.isClick = !0;
});
});
};
e.prototype.enterNextScene = function() {
if (this.isClick) {
r.PopUpMgr.removePopUp(this.node);
a.GSceneMgr.go2Scene(1e3);
}
};
e.prototype.onDestroy = function() {
if (this.fareData) {
this.fareData.decRef();
this.fareData = null;
}
};
n([ d(cc.Node) ], e.prototype, "peopleSprite", void 0);
n([ d(cc.Node) ], e.prototype, "allRole", void 0);
n([ d(cc.Node) ], e.prototype, "sket", void 0);
return n([ h ], e);
}(cc.Component);
o.FirstLeavelTwon = u;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],