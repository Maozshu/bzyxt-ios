ShowMultiTalk: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "52737rWYOxJWogZLtqTuvKJ", "ShowMultiTalk");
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
o.ShowMultiTalk = void 0;
var a = t("../../mgrs/BundleMgr"), s = t("./UIComponent"), l = cc._decorator.ccclass, c = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.message = null;
e.gif = null;
e.time1 = 3;
e.bg = null;
e.max = 260;
e.min = 180;
e.sp = 40;
e.str = "";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.bg = this.getPathByNode("Bg");
this.message = this.getPathByNode("Bg/Label");
this.message.getComponent(cc.Label).string = "";
this.gif = this.getPathByNode("Bg/gif");
this.gif.active = !1;
};
e.prototype.start = function() {
this.changeStr(this.str);
this.scheduleOnce(this.updateWord, this.time1);
};
e.prototype.setDataStr = function(t) {
this.str = t;
};
e.prototype.updaetStr = function(t) {
var e = this;
this.str = t;
this.changeStr(this.str);
this.unschedule(this.updateWord);
cc.director.once(cc.Director.EVENT_AFTER_UPDATE, function() {
e.scheduleOnce(e.updateWord, e.time1);
});
};
e.prototype.checkGIF = function(t) {
var e = -1, o = a.default.common.getDirWithPath("ui/chat/gifs").length;
if (0 == t.indexOf("g/#") && t.length > 3) {
var i = parseInt(t.slice(3));
i >= 0 && i < o && (e = i);
}
return e;
};
e.prototype.changeStr = function(t) {
var e = this, o = this.checkGIF(t);
if (o >= 0) {
this.gif.active = !0;
this.message.active = !1;
var i = this.gif.getComponent("GIFSprite");
i || (i = this.gif.addComponent("GIFSprite"));
i.setPath("ui/chat/gifs/g_" + o).then(function() {
var t = e.gif.width + e.sp;
e.bg.width = Math.max(t, e.min);
});
} else {
0 == t.indexOf("s/") && (t = t.slice(2));
var n = this.message.getComponent(cc.Label);
n.string = t;
n._forceUpdateRenderData();
if (this.message.width > this.max) {
this.message.width = this.max - this.sp;
n.overflow = cc.Label.Overflow.RESIZE_HEIGHT;
n._forceUpdateRenderData();
}
var r = this.message.width + this.sp;
this.bg.width = r > this.min ? r : this.min;
}
};
e.prototype.updateWord = function() {
this.unschedule(this.updateWord);
this.node.destroy();
};
return r([ l ], e);
}(s.UIComponent);
o.ShowMultiTalk = c;
cc._RF.pop();
}, {
"../../mgrs/BundleMgr": "BundleMgr",
"./UIComponent": "UIComponent"
} ],