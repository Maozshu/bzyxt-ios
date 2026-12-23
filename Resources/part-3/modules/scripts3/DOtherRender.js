DOtherRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4704dpo6exL2ooK97qHwx0E", "DOtherRender");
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
var r = t("../../../../scripts/gameconfigs/AppData"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gamescenes/maputils/MapUtils"), p = t("../../../../scripts/models/RoleOtherInfo"), l = t("../../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../../scripts/models/WorldChatModel"), u = t("../../../../scripts/models/SwornModel"), d = t("../../../model3/ChatModelEx"), g = t("../../../../scripts/models/HangUpModel"), m = t("../../../../scripts/gameconfigs/LangMgr"), f = t("../../../../scripts/gui/uicomponents/Alert"), y = cc._decorator.ccclass, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.richtext = null;
e.sprite1 = null;
e.nameNode = null;
e.NameNode_label0 = null;
e.NameNode_label1 = null;
e.time = null;
e.titleSpr = null;
e.dBtn = null;
e.rateLabel = null;
e.defaultH = 60;
e._inited = !1;
e.dataInfo = {};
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
this.dBtn = this.getPathByNode("sprite1/dBtn").getComponent(cc.Button);
this.rateLabel = this.getPathByNode("sprite1/dRate").getComponent(cc.Label);
this.addButtonListen(this.dBtn.node, this, this.onClickDoubleInvite, void 0, 2e3);
this._inited = !0;
};
e.prototype.setDatas = function(t, e) {
var o;
this.dataInfo = t;
this._inited || this.onLoad();
this.NameNode_label0.getComponent(cc.Label).string = p.RoleOtherInfo.changeInputWordStr(t.SenderName);
null === (o = cc.find("NameNode", this.node)) || void 0 === o || o.on("click", function() {
3 != t.openScene && t.SenderId && u.SwornModel.reqFriendIdFind(t.SenderId);
});
this.checkRichText(e);
var i = this.sprite1.getContentSize().height + 20;
this.node.height = i;
this.nameNode.y = this.sprite1.height / 2 - 23;
var s = c.MapUtils.getSchoolTitleData(t.SenderTitle, t.school);
if (s.title && s.title.length > 0) if (3 == s.type && this.titleSpr) {
var n = "tw" == r.lang ? "_tw" : "en" == r.lang ? "_en" : "";
this.setSpriteFrame(this.titleSpr, "ui/playerTitle/" + s.path + n, !0, function() {});
this.NameNode_label1.active = !1;
} else {
this.NameNode_label1.active = !0;
this.NameNode_label1.getComponent(cc.Label).string = "[" + s.title + "]";
s.color.length ? this.NameNode_label1.color = cc.color(s.color[0], s.color[1], s.color[2], 255) : this.NameNode_label1.color = cc.color(0, 0, 0, 255);
} else {
this.NameNode_label1.active = !1;
this.NameNode_label0.y = 0;
}
if (t.hasOwnProperty("TextProperty") && t.TextProperty.length > 0) for (var l = t.TextProperty.split(","), d = 0; d < l.length; d++) {
var g = a.getItem(l[d], "fight_score");
if (1 == Math.floor(g.show[0])) this.NameNode_label0.color = cc.color(255); else if (2 == g.show[0]) {
this.NameNode_label0.getComponent(cc.Label).enableBold = !0;
this.NameNode_label0.getComponent(cc.Label).fontSize = 24;
}
}
h.WorldChatModel.setTime(t.sendTime, this.time);
this.node.height += this.time.node.height;
};
e.prototype.checkRichText = function(t) {
var e = m.getText(6015406), o = a.getItem(t.skillId, "skill"), i = a.getItem(t.skillLevel, "level");
e = e.replace(/\[1\]/, m.getText(o.Name)).replace(/\[2\]/, m.getText(i.SkillEvaluate));
this.richtext.getComponent(cc.Label).string = e;
this.setState(t.isApply ? 1 : 0);
this.rateLabel.string = g.HangUpModel.isBreaking ? m.getText(6016944).replace(/\[1\]/, t.successRate + "%") : "";
var s = .7 * cc.view.getVisibleSize().width;
this.richtext.getComponent(cc.Label)._forceUpdateRenderData();
if (this.richtext.width > s - 30) {
this.richtext.width = s - 30;
this.richtext.getComponent(cc.Label).overflow = cc.Label.Overflow.RESIZE_HEIGHT;
this.richtext.getComponent(cc.Label)._forceUpdateRenderData();
}
this.sprite1.setContentSize(this.richtext.width + 30, this.richtext.height);
this.richtext.active = !0;
this.richtext.height > this.defaultH && (this.richtext.getComponent(cc.Label).horizontalAlign = cc.Label.HorizontalAlign.LEFT);
};
e.prototype.onInviteResult = function(t) {
t == this.dataInfo.SenderId && this.setState(1);
};
e.prototype.onClickDoubleInvite = function() {
g.HangUpModel.isBreaking && !g.HangUpModel.isDouble ? d.ChatModelEx.reqDoubleApply(this.dataInfo.SenderId) : f.default.show(m.getText(6015411));
};
e.prototype.checkNew = function(t) {
this.dataInfo.SenderId == t && this.setState(2);
};
e.prototype.onReqResult = function() {
this.setState(1);
};
e.prototype.setState = function(t) {
var e = 6015407;
switch (t) {
case 1:
e = 6278;
break;

case 2:
e = 6015564;
break;

default:
e = 6015407;
}
this.dBtn.interactable = 0 == t;
this.dBtn.node.getChildByName("title").getComponent(cc.Label).string = m.getText(e);
};
return n([ y ], e);
}(l.UIComponent);
o.default = v;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/AppData": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gamescenes/maputils/MapUtils": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/HangUpModel": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/SwornModel": void 0,
"../../../../scripts/models/WorldChatModel": void 0,
"../../../model3/ChatModelEx": "ChatModelEx"
} ],