RogueButlerPop: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "36464QOyGhN2rDpXL/xafXg", "RogueButlerPop");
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
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/utils/EvName"), p = cc._decorator.ccclass, l = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.label = null;
e.txt = "";
e.bg = null;
e._max = 0;
e._dif = 0;
e.prefabName = "rogue/home/RogueButlerPop";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.bg = this.getPathByNode("bg");
this.label = this.getPathByNode("bg/label").getComponent(cc.Label);
this._max = this.node.width;
this._dif = this._max - this.label.node.width;
this.hide();
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(c.EvName.CLOSE_ROGUE_AUTO_COLLECT, this.onCloseRogueAutoCollect, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(c.EvName.CLOSE_ROGUE_AUTO_COLLECT, this.onCloseRogueAutoCollect, this);
};
e.prototype.onCloseRogueAutoCollect = function() {
this.hide();
};
e.prototype.showStr = function(t) {
this.bg.active = !0;
this.txt = t;
this.label.overflow = cc.Label.Overflow.NONE;
this.label.string = t;
this.label._forceUpdateRenderData();
if (this.label.node.width > this._max - this._dif) {
this.label.overflow = cc.Label.Overflow.RESIZE_HEIGHT;
this.label.node.width = this._max - this._dif;
}
};
e.prototype.hide = function() {
this.txt = "";
this.bg.active = !1;
};
return n([ p ], e);
}(a.UIComponent);
o.default = l;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/utils/EvName": void 0
} ],