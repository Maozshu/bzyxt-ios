EasyAlert: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "19a3eHNcwpId74tuYK5i5sQ", "EasyAlert");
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
e.frame = null;
e.title = null;
e.label = null;
e.layout = null;
e._minH = 0;
e.prefabName = "EasyAlert";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.frame = this.getPathByNode("frame");
this._minH = this.frame.height;
this.title = this.getPathByNode("frame/title").getComponent(cc.Label);
this.label = this.getPathByNode("frame/label").getComponent(cc.Label);
this.layout = this.frame.getComponent(cc.Layout);
};
e.prototype.setData = function(t, e) {
this.label.string = t;
this.title.string = e || "";
this.resizeHeight();
};
e.prototype.resizeHeight = function() {
var t = this.layout.paddingTop + this.layout.paddingBottom + this.layout.spacingY;
this.label._forceUpdateRenderData();
t += this.label.node.height;
if (this.title.string.length > 0) {
this.title._forceUpdateRenderData();
t += this.title.node.height;
}
this.layout.enabled = t > this._minH;
if (t <= this._minH) {
t = this._minH;
this.frame.height = t;
}
};
return n([ a ], e);
}(r.UIComponent);
o.default = c;
cc._RF.pop();
}, {
"../../../scripts/gui/uicomponents/UIComponent": void 0
} ],