DSelfRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "32767e0gTFM74hDXEkoUYxN", "DSelfRender");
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
var r = t("../../../../scripts/gameconfigs/AppData"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gamescenes/maputils/MapUtils"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../../scripts/models/RoleOtherInfo"), h = t("../../../../scripts/gui/uicomponents/UIComponent"), u = t("../../../../scripts/models/WorldChatModel"), d = t("../../../../scripts/gameconfigs/LangMgr"), g = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameNode = null;
e.NameNode_label0 = null;
e.NameNode_label1 = null;
e.richtext = null;
e.sprite1 = null;
e.titleSpr = null;
e.time = null;
e.defaultH = 60;
e._inited = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameNode = this.getPathByNode("NameNode");
this.NameNode_label0 = this.getPathByNode("NameNode/label0");
this.NameNode_label1 = this.getPathByNode("NameNode/label1");
this.sprite1 = this.getPathByNode("sprite1");
this.richtext = this.getPathByNode("sprite1/richtext");
this.time = this.getPathByNode("sprite1/time").getComponent(cc.Label);
this.titleSpr = this.getPathByNode("NameNode/spr");
this._inited = !0;
};
e.prototype.setDatas = function(t, e) {
this._inited || this.onLoad();
this.NameNode_label0.getComponent(cc.Label).string = l.RoleOtherInfo.changeInputWordStr(t.SenderName);
var o = c.MapUtils.getSchoolTitleData(t.SenderTitle, t.school ? t.school : p.RoleBaseInfo.school);
if (o.title && o.title.length) if (3 == o.type && this.titleSpr) {
var i = "tw" == r.lang ? "_tw" : "en" == r.lang ? "_en" : "";
this.setSpriteFrame(this.titleSpr, "ui/playerTitle/" + o.path + i, !0);
this.NameNode_label1.active = !1;
} else {
this.NameNode_label1.active = !0;
this.NameNode_label1.getComponent(cc.Label).string = "[" + o.title + "]";
o.color.length ? this.NameNode_label1.color = cc.color(o.color[0], o.color[1], o.color[2], 255) : this.NameNode_label1.color = cc.color(0, 0, 0, 255);
} else this.NameNode_label1.active = !1;
for (var s = u.WorldChatModel.roleAchieve, n = 0; n < s.length; n++) if (s[n] > 0) {
var h = a.getItem(s[n], "fight_score");
if (1 == h.show[0]) this.NameNode_label0.color = cc.color(255); else if (2 == h.show[0]) {
this.NameNode_label0.getComponent(cc.Label).enableBold = !0;
this.NameNode_label0.getComponent(cc.Label).fontSize = 24;
}
}
this.checkRichText(e);
var d = this.sprite1.getContentSize().height + 20;
this.node.height = d;
this.nameNode.y = this.sprite1.height / 2 - 23;
this.NameNode_label1.active || (this.NameNode_label0.y = 0);
u.WorldChatModel.setTime(t.sendTime, this.time);
this.node.height += this.time.node.height;
};
e.prototype.checkRichText = function(t) {
var e = d.getText(6015406), o = a.getItem(t.skillId, "skill"), i = a.getItem(t.skillLevel, "level");
e = e.replace(/\[1\]/, d.getText(o.Name)).replace(/\[2\]/, d.getText(i.SkillEvaluate));
this.richtext.getComponent(cc.Label).string = e;
var s = .7 * cc.view.getVisibleSize().width;
this.richtext.getComponent(cc.Label)._forceUpdateRenderData();
if (this.richtext.width > s - 30) {
this.richtext.width = s - 30;
this.richtext.getComponent(cc.Label).overflow = cc.Label.Overflow.RESIZE_HEIGHT;
this.richtext.getComponent(cc.Label)._forceUpdateRenderData();
}
this.sprite1.setContentSize(this.richtext.width + 30, this.richtext.height);
this.richtext.height > this.defaultH && (this.richtext.getComponent(cc.Label).horizontalAlign = cc.Label.HorizontalAlign.LEFT);
};
return n([ g ], e);
}(h.UIComponent);
o.default = m;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/AppData": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gamescenes/maputils/MapUtils": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/WorldChatModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0
} ],