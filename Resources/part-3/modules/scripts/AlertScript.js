AlertScript: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d1011HMS+pH6qUaNgDaWW6J", "AlertScript");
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
o.AlertScript = void 0;
var a = t("../../gameconfigs/AppData"), s = t("../../core/ui/mgrs/PopUpMgr"), l = t("./UIComponent"), c = cc._decorator.ccclass, p = function(t) {
n(e, t);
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
e.sv = null;
e.svLabel = null;
e.btnHeight = 0;
e.callback = null;
e.isShowTitle = !1;
e.height = 0;
e.closeCallback = null;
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
this.combtn.removeFromParent(!1);
this.sv = this.getPathByNode("Bg/ScrollView");
this.svLabel = this.getPathByNode("Bg/ScrollView/view/content/msg");
this.sv.active = !1;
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
var e = this.contentLabel.getComponent(cc.Label), o = t.split("\n"), i = !1, n = new cc.Node(), r = n.addComponent(cc.Label);
r.fontSize = 26;
r.lineHeight = 30;
for (var a = 0; a < o.length; a++) {
r.string = o[a];
r._forceUpdateRenderData();
if (n.width > 480) {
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
var s = this.contentLabel.height + 20;
if (s > 150) {
this.height = this.height + s - 150;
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
for (var n = 120, r = 0; r < i; ++r) {
var l = cc.instantiate(this.combtn);
l.active = !0;
this.btnNode.addChild(l);
this.addButtonListen(l, this, function(t) {
o.callback && o.callback(t.node.tag1);
s.PopUpMgr.removePopUp(o.node);
}, t[r].flag);
var c = l.getChildByName("Background"), p = c.getChildByName("Label"), h = null == p ? void 0 : p.getComponent(cc.Label);
t[r].hasOwnProperty("color") && (p.color = cc.color(t[r].color[0], t[r].color[1], t[r].color[2]));
var u = l.getComponent(cc.Button);
t[r].hasOwnProperty("enabled") && (u.interactable = t[r].enabled);
h.string = t[r].name;
h._forceUpdateRenderData();
var f = p.width;
f + 40 > n && (n = f + 40);
"en" == a.lang && (n = 160);
l.width = n;
c.width = n;
l.height = 65;
3 == i ? 0 == r ? l.setPosition(cc.v3(l.position.x - 110, 80, 0)) : 1 == r ? l.setPosition(cc.v3(0, 0, 0)) : 2 == r && l.setPosition(cc.v3(l.position.x + 110, 80, 0)) : l.setPosition(cc.v3(120 * r - (i - r - 1) * (this.bg.width - 360) / 2, 0, 0));
}
var d = this.contentLabel.height + 20;
this.btnNode.y = -d / 2;
this.isShowTitle || (this.content.y = d < 150 ? d > 100 ? this.content.y + 60 : this.content.y + 90 : this.content.y + 30);
}
};
e.prototype.setScrollContent = function(t, e) {
void 0 === e && (e = 500);
this.sv.active = !0;
var o = this.svLabel.getComponent(cc.Label);
o.horizontalAlign = cc.Label.HorizontalAlign.LEFT;
o.overflow = cc.Label.Overflow.RESIZE_HEIGHT;
o.string = t;
this.sv.height = e;
this.bg.height = e + 120;
this.title.active && (this.isShowTitle = !0);
};
e.prototype.setScrollBtns = function(t, e) {
var o = this;
if (null != t) {
this.btnNode.active = !0;
this.callback = e;
var i = t.length;
this.btnHeight = 60;
if (3 == i) {
this.btnHeight = 180;
this.bg.height = this.bg.height + 180;
} else 1 != i && 2 != i || (this.bg.height = this.bg.height + 80);
for (var n = 120, r = 0; r < i; ++r) {
var l = cc.instantiate(this.combtn);
l.active = !0;
this.btnNode.addChild(l);
this.addButtonListen(l, this, function(t) {
o.callback && o.callback(t.node.tag1);
s.PopUpMgr.removePopUp(o.node);
}, t[r].flag);
var c = l.getChildByName("Background"), p = c.getChildByName("Label"), h = null == p ? void 0 : p.getComponent(cc.Label);
t[r].hasOwnProperty("color") && (p.color = cc.color(t[r].color[0], t[r].color[1], t[r].color[2]));
var u = l.getComponent(cc.Button);
t[r].hasOwnProperty("enabled") && (u.interactable = t[r].enabled);
h.string = t[r].name;
h._forceUpdateRenderData();
var f = p.width;
f + 40 > n && (n = f + 40);
"en" == a.lang && (n = 160);
l.width = n;
c.width = n;
l.height = 65;
3 == i ? 0 == r ? l.setPosition(cc.v3(l.position.x - 110, 80, 0)) : 1 == r ? l.setPosition(cc.v3(0, 0, 0)) : 2 == r && l.setPosition(cc.v3(l.position.x + 110, 80, 0)) : l.setPosition(cc.v3(120 * r - (i - r - 1) * (this.bg.width - 360) / 2, 0, 0));
}
var d = this.sv.height + 20;
this.btnNode.y = -d / 2;
this.isShowTitle || (this.sv.y = d < 150 ? d > 100 ? this.sv.y + 60 : this.sv.y + 90 : this.sv.y + 30);
}
};
e.prototype.setCloseCB = function(t) {
this.closeCallback = t;
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.combtn.destroy();
this.closeCallback && this.closeCallback();
};
return r([ c ], e);
}(l.UIComponent);
o.AlertScript = p;
cc._RF.pop();
}, {
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/AppData": "AppData",
"./UIComponent": "UIComponent"
} ],