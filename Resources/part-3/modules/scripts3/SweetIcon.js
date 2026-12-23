SweetIcon: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a242abrZLdAEYuZ3N2uJY6T", "SweetIcon");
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
o.SweetIcon = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/mgrs/BundleMgr"), c = cc._decorator, p = c.ccclass, l = (c.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.gridSprite = null;
e.numTxt = null;
e.curIndex = 0;
e.curGridData = {};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.gridSprite = this.getPathByNode("rewardTip1");
this.numTxt = this.getPathByNode("rewardTip1/numTxt").getComponent(cc.Label);
};
e.prototype.start = function() {
var t = Math.floor(4 * Math.random()) + 1, e = this;
this.setSpriteFrameName(this.gridSprite, "dafuweng/trade", "giftbag" + t.toString(), function() {
e.gridSprite.active = e.curGridData[3][1] > 0;
}, a.default.monolopBundle);
var o = cc.tween().by(.6, {
position: cc.v3(0, 6, 0)
}), i = cc.tween().by(.6, {
position: cc.v3(0, -6, 0)
});
cc.tween(this.gridSprite).sequence(o, i).repeatForever().start();
this.numTxt.string = " x" + this.curGridData[3][1].toString();
};
e.prototype.setData = function(t, e) {
this.curIndex = t;
this.curGridData = e;
};
e.prototype.getRewards = function() {
this.gridSprite.active = !1;
};
e.prototype.finishReward = function(t) {
this.gridSprite.active = !0;
this.numTxt.string = " x" + t.toString();
};
return n([ p ], e);
}(r.UIComponent));
o.SweetIcon = l;
cc._RF.pop();
}, {
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0
} ],