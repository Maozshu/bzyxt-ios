DollTips: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2516eG8ySlJo4hzrOila7Zu", "DollTips");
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
o.DollTips = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gameconfigs/AppData"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), p = cc._decorator.ccclass, l = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bg = null;
e.title = null;
e.btnNode = null;
e.titleSp = null;
e.titleLabel = null;
e.combtn = null;
e.content = null;
e.contentLabel = null;
e.btnHeight = 0;
e.callback = null;
e.isShowTitle = !1;
e.height = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.bg = this.getPathByNode("Bg");
this.title = this.getPathByNode("Bg/title");
this.content = this.getPathByNode("Bg/content");
this.contentLabel = this.getPathByNode("Bg/content/msg");
this.btnNode = this.getPathByNode("Bg/btnNode");
this.titleSp = this.getPathByNode("Bg/TitleBg");
this.titleSp.active = !1;
this.titleLabel = this.getPathByNode("Bg/TitleBg/TitleLabel");
this.combtn = this.getPathByNode("ComButton");
};
e.prototype.setTitle = function(t) {
this.title.active = "" != t;
var e = this.title.getComponent(cc.Label);
e && (e.string = t);
};
e.prototype.setTitleTopLabel = function(t) {
this.titleSp.active = !0;
this.title.active = !1;
var e = this.titleLabel.getComponent(cc.Label);
e && (e.string = t);
};
e.prototype.setContent = function(t) {
var e = this.contentLabel.getComponent(cc.Label), o = t.split("\n"), i = !1, s = new cc.Node(), n = s.addComponent(cc.Label);
n.fontSize = 26;
n.lineHeight = 30;
for (var r = 0; r < o.length; r++) {
n.string = o[r];
n._forceUpdateRenderData();
if (s.width > 480) {
i = !0;
break;
}
}
e.horizontalAlign = i ? cc.Label.HorizontalAlign.LEFT : cc.Label.HorizontalAlign.CENTER;
e.overflow = cc.Label.Overflow.RESIZE_HEIGHT;
e.string = t;
e._forceUpdateRenderData();
this.height = 350;
this.isShowTitle = !1;
this.titleSp.active && (this.isShowTitle = !0);
this.title.active && (this.isShowTitle = !0);
var a = this.contentLabel.height + 20;
if (a > 150) {
this.height = this.height + a - 150;
this.bg.height = this.height;
}
};
e.prototype.setBtns = function(t, e) {
var o = this;
if (null != t) {
this.btnNode.active = !0;
this.callback = e;
var i = t.length;
this.btnHeight = 60;
3 == i && (this.btnHeight = 180);
for (var s = 120, n = 0; n < i; ++n) {
var c = cc.instantiate(this.combtn);
c.active = !0;
this.btnNode.addChild(c);
this.addButtonListen(c, this, function(t) {
o.callback && o.callback(t.node.tag1);
r.PopUpMgr.removePopUp(o.node);
}, t[n].flag);
var p = c.getChildByName("Background"), l = p.getChildByName("Label"), h = null == l ? void 0 : l.getComponent(cc.Label);
t[n].hasOwnProperty("color") && (l.color = cc.color(t[n].color[0], t[n].color[1], t[n].color[2]));
var u = c.getComponent(cc.Button);
t[n].hasOwnProperty("enabled") && (u.interactable = t[n].enabled);
h.string = t[n].name;
h._forceUpdateRenderData();
var d = l.width;
d + 40 > s && (s = d + 40);
"en" == a.lang && (s = 160);
c.width = s;
p.width = s;
c.height = 65;
3 == i ? 0 == n ? c.setPosition(cc.v3(c.position.x - 110, 80, 0)) : 1 == n ? c.setPosition(cc.v3(0, 0, 0)) : 2 == n && c.setPosition(cc.v3(c.position.x + 110, 80, 0)) : c.setPosition(cc.v3(120 * n - (i - n - 1) * (this.bg.width - 360) / 2, 0, 0));
}
var g = this.contentLabel.height + 20;
this.btnNode.y = -g / 2;
this.bg.on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
this.isShowTitle || (this.content.y = g < 150 ? g > 100 ? this.content.y + 60 : this.content.y + 90 : this.content.y + 30);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
return n([ p ], e);
}(c.UIComponent);
o.DollTips = l;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/AppData": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0
} ],