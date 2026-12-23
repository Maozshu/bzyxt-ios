HomeLogRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ee6beqSjhhN+r/YXndh0qRL", "HomeLogRender");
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
o.HomeLogRender = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = cc._decorator.ccclass, l = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.labels = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = 1; e < 4; e++) {
var o = this.getPathByNode("bg/label" + e);
this.labels.push(o);
}
};
e.prototype.start = function() {
this.updateData();
};
e.prototype.updateData = function() {
var t = new Date(1e3 * this.data[1]), e = t.getFullYear() + "-" + (t.getMonth() + 1) + "-" + t.getDate() + " " + (t.getHours() > 9 ? t.getHours() : "0" + t.getHours()) + ":" + (t.getMinutes() > 9 ? t.getMinutes() : "0" + t.getMinutes());
if (this.data.length > 2) {
var o = "";
1 == this.data[2] ? o = r.getText(3172).replace(/\[1\]/, this.data[0]) : 2 == this.data[2] ? o = r.getText(3286).replace(/\[1\]/, this.data[0]) : 3 == this.data[2] && (o = r.getText(3287).replace(/\[1\]/, this.data[0]));
this.labels[0].getComponent(cc.Label).string = e + "\n" + o;
} else this.labels[0].getComponent(cc.Label).string = e + "\n" + r.getText(3225).replace(/\[1\]/, this.data[0]);
};
return n([ c ], e);
}(a.UIComponent);
o.HomeLogRender = l;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0
} ],