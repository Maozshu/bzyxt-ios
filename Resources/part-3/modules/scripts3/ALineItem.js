ALineItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0118bFMgA5PwqR8p2MorN0V", "ALineItem");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = cc._decorator.ccclass, c = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.ps = [];
e.items = [];
e.params = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = 0; e < 4; e++) this.ps.push(this.getPathByNode("p_" + e));
};
e.prototype.showItem = function(t, e) {
this.params = t;
for (var o = 0; o < t.length; o++) {
var i = t[o];
if (i > 0) {
var s = void 0;
if (this.items[o]) s = this.items[o]; else {
var n = this.ps[o];
this.items[o] = s = cc.instantiate(e);
n.addChild(s);
}
var r = s.getComponent("AchievementFrame");
r || (r = s.addComponent("AchievementFrame"));
s.setPosition(0, 0);
r.newInitView(i);
} else {
this.ps[o].destroyAllChildren();
this.items[o] = null;
}
}
};
e.prototype.callRefresh = function(t) {
for (var e, o = 0; o < this.ps.length; o++) {
var i = t[o], s = null === (e = this.items[o]) || void 0 === e ? void 0 : e.getComponent("AchievementFrame");
this.params[o] == i ? null == s || s.newInitView(i) : null == s || s.updateShow(i);
this.params[o] = i;
}
};
return n([ a ], e);
}(r.UIComponent);
o.default = c;
cc._RF.pop();
}, {
"../../../scripts/gui/uicomponents/UIComponent": void 0
} ],