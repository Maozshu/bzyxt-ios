NoticeItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "839cat2m5FAuaAx0lWR2xrv", "NoticeItem");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = cc._decorator, c = a.ccclass, l = a.property, p = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.titlelabel = null;
e.titleBtn = null;
e.textlabel = null;
e.jiandoulabel = null;
e.textNode = null;
e.titleNode = null;
e.sv = null;
e.touchPoint = null;
e.titleH = 0;
e.textH = 0;
e.startY = 0;
e.isShow = !1;
return e;
}
e.prototype.onLoad = function() {
this.addButtonListen(this.titleBtn, this, this.onSelecNoticeClick);
this.node.height = this.titleH;
this.textNode.getComponent(cc.Widget).updateAlignment();
this.textlabel.maxWidth = this.textNode.width - 30;
this.textlabel._activeInHierarchy = !0;
this.textlabel._updateRichText();
this.textH = this.textlabel.node.getContentSize().height + 10;
this.addItemTouchEvent();
this.isShow && this.onSelecNoticeClick(null);
};
e.prototype.start = function() {};
e.prototype.setStr = function(t, e, o) {
this.titlelabel.string = t;
this.titlelabel._forceUpdateRenderData();
this.textlabel.string = e;
this.textlabel._activeInHierarchy = !0;
this.textlabel._updateRichText();
this.titleNode.height = this.titleH = this.titlelabel.node.getContentSize().height + 4;
this.textH = this.textlabel.node.getContentSize().height + 10;
this.isShow = o;
};
e.prototype.addItemTouchEvent = function() {
var t = this;
this.node.on(cc.Node.EventType.TOUCH_START, function(e) {
e.stopPropagation();
t.touchPoint = e.getLocation();
if (t.textNode.active) {
t.startY = t.textNode.y;
t.sv.vertical = !1;
}
}, this);
this.node.on(cc.Node.EventType.TOUCH_MOVE, function(e) {
e.stopPropagation();
var o = e.getLocation();
if (t.touchPoint) {
var i = o.y - t.touchPoint.y;
if (t.textNode.active) {
t.textNode.y = t.startY + i;
if (t.textNode.y >= t.textH - t.titleH - 15) {
t.textNode.y = t.textH - t.titleH - 15;
t.node.height = t.titleH + 15;
} else if (t.textNode.y <= -t.titleH) {
t.textNode.y = -t.titleH;
t.node.height = t.titleH + t.textH;
} else t.node.height = t.textH - t.textNode.y;
}
}
}, this);
this.node.on(cc.Node.EventType.TOUCH_END, function(e) {
e.stopPropagation();
t.touchPoint = null;
t.sv.vertical = !0;
}, this);
};
e.prototype.onSelecNoticeClick = function() {
this.textNode.active = !this.textNode.active;
this.textH = this.textlabel.node.getContentSize().height + 10;
var t = this.textNode.active ? this.textH : 0;
this.textNode.y = this.textNode.active ? -this.titleH : 0;
this.startY = this.textNode.y;
this.textNode.height = this.textH;
this.node.height = this.titleH + t;
this.titleNode.getChildByName("sprite").getComponent(cc.Label).string = this.textNode.active ? "◀" : "▼";
};
n([ l(cc.Label) ], e.prototype, "titlelabel", void 0);
n([ l(cc.Node) ], e.prototype, "titleBtn", void 0);
n([ l(cc.RichText) ], e.prototype, "textlabel", void 0);
n([ l(cc.Label) ], e.prototype, "jiandoulabel", void 0);
n([ l(cc.Node) ], e.prototype, "textNode", void 0);
n([ l(cc.Node) ], e.prototype, "titleNode", void 0);
n([ l(cc.ScrollView) ], e.prototype, "sv", void 0);
return n([ c ], e);
}(r.UIComponent);
o.default = p;
cc._RF.pop();
}, {
"../../../scripts/gui/uicomponents/UIComponent": void 0
} ],