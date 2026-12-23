chuochuoAlert: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "30830l9coxHqbfY1hhekZ6Q", "chuochuoAlert");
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
o.chuochuoAlert = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/utils/EvName"), l = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/gameconfigs/LangMgr"), h = t("../../../scripts/models/vos/RoleBaseInfo"), d = cc._decorator, u = d.ccclass, g = (d.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/chuochuoAlert";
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
e.toggleBtn = null;
e.toggleBg = null;
e.toggleLabel = null;
e.isShowBg = !0;
e.isShowTitle = !1;
e.height = 0;
e.AlertTag = 0;
e.skipTigerAnim = null;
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
this.toggleBtn = this.getPathByNode("toggleNode/toggle1");
this.addButtonListen(this.toggleBtn, this, this.clickToggleBtn);
this.toggleBg = this.getPathByNode("toggleNode/toggle1/bgGound");
this.toggleLabel = this.getPathByNode("toggleNode/label");
};
e.prototype.start = function() {
0 == this.AlertTag ? this.skipTigerAnim = JSON.parse(cc.sys.localStorage.getItem(h.RoleBaseInfo.roleID + "skipTigerAnimFlip")) : 1 == this.AlertTag && (this.skipTigerAnim = JSON.parse(cc.sys.localStorage.getItem(h.RoleBaseInfo.roleID + "skipTigerAnimRefresh")));
if (1 == this.skipTigerAnim) {
this.toggleBg.opacity = 255;
this.isShowBg = !1;
} else {
this.toggleBg.opacity = 0;
this.isShowBg = !0;
}
};
e.prototype.clickToggleBtn = function() {
if (0 == this.AlertTag) {
this.skipTigerAnim = JSON.parse(cc.sys.localStorage.getItem(h.RoleBaseInfo.roleID + "skipTigerAnimFlip"));
this.skipTigerAnim = !this.skipTigerAnim;
cc.sys.localStorage.setItem(h.RoleBaseInfo.roleID + "skipTigerAnimFlip", JSON.stringify(this.skipTigerAnim));
} else if (1 == this.AlertTag) {
this.skipTigerAnim = JSON.parse(cc.sys.localStorage.getItem(h.RoleBaseInfo.roleID + "skipTigerAnimRefresh"));
this.skipTigerAnim = !this.skipTigerAnim;
cc.sys.localStorage.setItem(h.RoleBaseInfo.roleID + "skipTigerAnimRefresh", JSON.stringify(this.skipTigerAnim));
}
if (1 == this.skipTigerAnim) {
this.toggleBg.opacity = 255;
this.isShowBg = !1;
} else {
this.toggleBg.opacity = 0;
this.isShowBg = !0;
}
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
e.prototype.setToggleLabel = function(t) {
var e = 0, o = this.toggleLabel.getComponent(cc.Label).fontSize;
if (0 == t) {
this.toggleLabel.getComponent(cc.Label).string = p.getText(7286);
e = p.getText(7286).length;
} else if (1 == t) {
this.toggleLabel.getComponent(cc.Label).string = p.getText(4561);
e = p.getText(4561).length;
}
this.toggleBtn.setPosition(-30 - o / 2 * e, 0);
};
e.prototype.setTag = function(t) {
this.AlertTag = t;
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
for (var s = 120, n = this, l = 0; l < i; ++l) {
var p = cc.instantiate(this.combtn);
p.active = !0;
this.addButtonListen(p, this, function(t) {
if (o.callback) {
o.callback(t.node.tag1);
0 == t.node.tag1 && r.MessageCenter.dispatch(c.EvName.RECEIVE_TOGGLE_SDATE, {
state: o.isShowBg,
tag: o.AlertTag
});
}
a.PopUpMgr.removePopUp(n.node);
}, t[l].flag);
var h = p.getChildByName("Background").getChildByName("Label"), d = null == h ? void 0 : h.getComponent(cc.Label);
t[l].hasOwnProperty("color") && (h.color = cc.color(t[l].color[0], t[l].color[1], t[l].color[2]));
var u = p.getComponent(cc.Button);
t[l].hasOwnProperty("enabled") && (u.interactable = t[l].enabled);
d.string = t[l].name;
var g = String(t[l].name).replace(/[^\x00-\xff]/g, "aa").length, f = Math.ceil(g / 2) * d.fontSize;
f + 40 > s && (s = f + 40);
p.width = s;
p.height = 65;
3 == i ? 0 == l ? p.setPosition(cc.v3(p.position.x - 110, 80, 0)) : 1 == l ? p.setPosition(cc.v3(0, 0, 0)) : 2 == l && p.setPosition(cc.v3(p.position.x + 110, 80, 0)) : p.setPosition(cc.v3(120 * l - (i - l - 1) * (this.bg.width - 360) / 2, 0, 0));
this.btnNode.addChild(p);
}
var m = this.contentLabel.height + 20;
this.btnNode.y = -m / 2;
this.bg.on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
this.isShowTitle || (this.content.y = m < 150 ? m > 100 ? this.content.y + 60 : this.content.y + 90 : this.content.y + 30);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.bg.off(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
};
return n([ u ], e);
}(l.UIComponent));
o.chuochuoAlert = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],