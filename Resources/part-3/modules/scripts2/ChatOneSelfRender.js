ChatOneSelfRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f9734o00i9Lfoj0ya656iSg", "ChatOneSelfRender");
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
o.ChatOneSelfRender = void 0;
var r = t("../../../scripts/core/libs/GIFSprite"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/AppData"), l = t("../../../scripts/gamescenes/maputils/MapUtils"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/mgrs/BundleMgr"), d = t("../../../scripts/models/RoleOtherInfo"), u = t("../../../scripts/models/vos/RoleBaseInfo"), g = t("../../../scripts/models/WorldChatModel"), f = cc._decorator, m = f.ccclass, v = f.property, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "chats/ChatOneSelfRender";
e.nameNode = null;
e.NameNode_label0 = null;
e.NameNode_label1 = null;
e.richtext = null;
e.sprite1 = null;
e.newText = null;
e.gif = null;
e.titleSpr = null;
e.defaultH = 60;
e.time = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameNode = this.getPathByNode("NameNode");
this.NameNode_label0 = this.getPathByNode("NameNode/label0");
this.NameNode_label1 = this.getPathByNode("NameNode/label1");
this.sprite1 = this.getPathByNode("sprite1");
this.richtext = this.getPathByNode("sprite1/richtext");
this.newText = this.getPathByNode("sprite1/text");
this.gif = this.getPathByNode("sprite1/gif");
this.time = this.getPathByNode("sprite1/time").getComponent(cc.Label);
this.titleSpr = this.getPathByNode("NameNode/spr");
this.newText.getComponent(cc.RichText).maxWidth = .72 * cc.view.getVisibleSize().width - 30;
};
e.prototype.setDatas = function(t) {
this.onLoad();
this.NameNode_label0.getComponent(cc.Label).string = d.RoleOtherInfo.changeInputWordStr(t.SenderName);
var e = l.MapUtils.getSchoolTitleData(t.SenderTitle, t.school ? t.school : u.RoleBaseInfo.school);
if (e.title && e.title.length) if (3 == e.type && this.titleSpr) {
var o = "tw" == c.lang ? "_tw" : "en" == c.lang ? "_en" : "";
this.setSpriteFrame(this.titleSpr, "ui/playerTitle/" + e.path + o, !0, function() {});
this.NameNode_label1.active = !1;
} else {
this.NameNode_label1.active = !0;
this.NameNode_label1.getComponent(cc.Label).string = "[" + e.title + "]";
e.color.length ? this.NameNode_label1.color = cc.color(e.color[0], e.color[1], e.color[2], 255) : this.NameNode_label1.color = cc.color(0, 0, 0, 255);
} else this.NameNode_label1.active = !1;
for (var i = g.WorldChatModel.roleAchieve, s = 0; s < i.length; s++) if (i[s] > 0) {
var n = a.getItem(i[s], "fight_score");
if (1 == n.show[0]) this.NameNode_label0.color = cc.color(255); else if (2 == n.show[0]) {
this.NameNode_label0.getComponent(cc.Label).enableBold = !0;
this.NameNode_label0.getComponent(cc.Label).fontSize = 24;
}
}
this.checkRichText(t.SendContext);
var r = this.sprite1.getContentSize().height + 20;
this.node.height = r;
this.nameNode.y = this.sprite1.height / 2 - 23;
this.NameNode_label1.active || (this.NameNode_label0.y = 0);
g.WorldChatModel.setTime(t.sendTime, this.time);
this.node.height += this.time.node.height;
};
e.prototype.checkGIF = function(t) {
var e = -1, o = h.default.common.getDirWithPath("ui/chat/gifs").length;
if (0 == t.indexOf("g/#") && t.length > 3) {
var i = parseInt(t.slice(3));
i >= 0 && i < o && (e = i);
}
return e;
};
e.prototype.checkRichText = function(t) {
var e = .7 * cc.view.getVisibleSize().width, o = this.checkGIF(t);
if (o >= 0) {
this.gif.active = !0;
this.richtext.active = !1;
var i = this.gif.getComponent(r.default);
i || (i = this.gif.addComponent(r.default));
var s = "tw" == c.lang ? "_tw" : "en" == c.lang ? "_en" : "";
i.setPath("ui/chat/gifs" + s + "/g_" + o);
this.sprite1.setContentSize(this.gif.width + 30, this.gif.height + 5);
} else {
0 == t.indexOf("s/") && (t = t.slice(2));
for (var n = d.RoleOtherInfo.setRegStrFunc(t).split("|"), a = d.RoleOtherInfo.setExpressionState(n), l = !1, p = 0; p < a.length; p++) -1 != a[p].index && (l = !0);
1 == a.length && (l = !1);
if (l) {
this.newText.active = !0;
this.richtext.active = !1;
var h = this.newText.getComponent(cc.RichText), u = this.turnToRichTxt(a);
h.string = u;
var g = h._labelSegments, f = 0;
for (p = 0; p < g.length; p++) {
if (f + g[p].width > e - 30) {
f = e - 30;
break;
}
f += g[p].width;
}
h.maxWidth = f;
this.sprite1.setContentSize(f + 30, this.newText.height + 5);
g = h._labelSegments;
for (p = 0; p < g.length; p++) {
var m = g[p].getComponent(cc.Label);
m && (m.verticalAlign = cc.Label.VerticalAlign.BOTTOM);
}
this.newText.height > this.defaultH && (h.horizontalAlign = cc.macro.TextAlignment.LEFT);
} else {
this.richtext.getComponent(cc.Label).string = t;
this.richtext.getComponent(cc.Label)._forceUpdateRenderData();
if (this.richtext.width > e - 30) {
this.richtext.width = e - 30;
this.richtext.getComponent(cc.Label).overflow = cc.Label.Overflow.RESIZE_HEIGHT;
this.richtext.getComponent(cc.Label)._forceUpdateRenderData();
}
this.sprite1.setContentSize(this.richtext.width + 30, this.richtext.height);
this.richtext.height;
this.richtext.active = !0;
this.newText.active = !1;
this.richtext.height > this.defaultH && (this.richtext.getComponent(cc.Label).horizontalAlign = cc.Label.HorizontalAlign.LEFT);
}
}
};
e.prototype.turnToRichTxt = function(t) {
for (var e = "", o = 0; o < t.length; o++) try {
var i = -1 == t[o].index ? t[o].SendContext : "<img src='express_" + t[o].index + "' height=40 width=40 align = 'bottom'/>";
-1 == t[o].index && (i = this.checkGreaterSign(t[o].SendContext));
e += i;
} catch (t) {
cc.log("err json");
}
return e;
};
e.prototype.checkGreaterSign = function(t) {
for (var e = t.split(""), o = "", i = "", s = 0; s < e.length; s++) {
if (">" == e[s]) i += ">"; else {
if (i.length > 0) {
o += "<color=#000000>" + i + "</color>";
i = "";
}
o += e[s];
}
i.length > 0 && s == e.length - 1 && (o += "<color=#000000>" + i + "</color>");
}
return o;
};
n([ v ], e.prototype, "prefabName", void 0);
return n([ m ], e);
}(p.UIComponent);
o.ChatOneSelfRender = y;
cc._RF.pop();
}, {
"../../../scripts/core/libs/GIFSprite": void 0,
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gamescenes/maputils/MapUtils": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/WorldChatModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],