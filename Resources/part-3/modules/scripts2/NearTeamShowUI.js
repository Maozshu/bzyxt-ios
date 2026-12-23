NearTeamShowUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a99dfXUOBlPOZT8jHlP7VIz", "NearTeamShowUI");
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
o.NearTeamShowUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = cc._decorator, c = a.ccclass, l = (a.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nearArray = [];
e.list = null;
e.itemRender = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nearArray = [];
this.list = this.getPathByNode("frame1/scrollview1/view/content");
this.itemRender = this.getPathByNode("frame1/scrollview1/view/content/frame");
this.itemRender.removeFromParent(!1);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemRender.destroy();
};
e.prototype.setData = function(t) {
this.nearArray = t;
this.list.removeAllChildren();
for (var e = 0; e < this.nearArray.length; e++) {
var o = cc.instantiate(this.itemRender);
this.list.addChild(o);
o.addComponent("NearTeamRender").setData(this.nearArray[e]);
}
};
return n([ c ], e);
}(r.UIComponent));
o.NearTeamShowUI = l;
cc._RF.pop();
}, {
"../../../scripts/gui/uicomponents/UIComponent": void 0
} ],