ChatCellBase: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d5559IsKAlLyreFwsGf9hbm", "ChatCellBase");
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
o.ChatCellBase = void 0;
var r = t("../../../scripts/gameconfigs/AppData"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/models/RoleOtherInfo"), l = t("../../../scripts/core/libs/GIFSprite"), p = t("../../../scripts/mgrs/BundleMgr"), h = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.richtext = null;
e.sprite1 = null;
e.nameNode = null;
e.NameNode_label0 = null;
e.NameNode_label1 = null;
e.newText = null;
e.gif = null;
e.maskLayer = null;
e.maskSpr = null;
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
this.maskLayer = this.getPathByNode("Mask");
this.maskSpr = this.getPathByNode("Mask/bgs");
this.gif = this.getPathByNode("sprite1/gif");
this.time = this.getPathByNode("sprite1/time").getComponent(cc.Label);
this.newText.getComponent(cc.RichText).maxWidth = .72 * cc.view.getVisibleSize().width - 30;
};
e.prototype.checkGIF = function(t) {
var e = -1, o = p.default.common.getDirWithPath("ui/chat/gifs").length;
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
var i = this.gif.getComponent(l.default);
i || (i = this.gif.addComponent(l.default));
var s = "tw" == r.lang ? "_tw" : "en" == r.lang ? "_en" : "";
i.setPath("ui/chat/gifs" + s + "/g_" + o);
this.sprite1.setContentSize(this.gif.width + 30, this.gif.height + 5);
} else {
0 == t.indexOf("s/") && (t = t.slice(2));
for (var n = c.RoleOtherInfo.setRegStrFunc(t).split("|"), a = c.RoleOtherInfo.setExpressionState(n), p = !1, h = 0; h < a.length; h++) -1 != a[h].index && (p = !0);
1 == a.length && (p = !1);
if (p) {
this.newText.active = !0;
this.richtext.active = !1;
var d = this.newText.getComponent(cc.RichText), u = this.turnToRichTxt(a);
d.string = u;
var g = d._labelSegments, f = 0;
for (h = 0; h < g.length; h++) {
if (f + g[h].width > e - 30) {
f = e - 30;
break;
}
f += g[h].width;
}
d.maxWidth = f;
this.sprite1.setContentSize(f + 30, this.newText.height + 5);
g = d._labelSegments;
for (h = 0; h < g.length; h++) {
var m = g[h].getComponent(cc.Label);
m && (m.verticalAlign = cc.Label.VerticalAlign.BOTTOM);
}
this.newText.height > this.defaultH && (d.horizontalAlign = cc.macro.TextAlignment.LEFT);
} else {
this.richtext.getComponent(cc.Label).string = t;
this.richtext.getComponent(cc.Label)._forceUpdateRenderData();
if (this.richtext.width > e - 30) {
this.richtext.width = e - 30;
this.richtext.getComponent(cc.Label).overflow = cc.Label.Overflow.RESIZE_HEIGHT;
this.richtext.getComponent(cc.Label)._forceUpdateRenderData();
}
this.sprite1.setContentSize(this.richtext.width + 30, this.richtext.height);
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
e.prototype.setSendContextStr = function(t) {
this.checkRichText(t);
var e = this.sprite1.getContentSize().height + 20;
this.node.height = e;
this.nameNode.y = this.sprite1.height / 2 - 23;
};
return n([ h ], e);
}(a.UIComponent);
o.ChatCellBase = d;
cc._RF.pop();
}, {
"../../../scripts/core/libs/GIFSprite": void 0,
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/RoleOtherInfo": void 0
} ],