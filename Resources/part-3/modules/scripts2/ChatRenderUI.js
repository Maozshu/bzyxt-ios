ChatRenderUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "257e0zRnzBP9IMC/UsO3ezc", "ChatRenderUI");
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
o.ChatRenderUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gamescenes/maputils/MapUtils"), l = t("../../../scripts/models/RoleOtherInfo"), p = t("../../../scripts/models/SwornModel"), h = t("../../../scripts/utils/EvName"), d = t("./ChatCellBase"), u = t("../../../scripts/gameconfigs/AppData"), g = t("../../../scripts/models/WorldChatModel"), f = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.titleSpr = null;
e.dataInfo = {};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.titleSpr = this.getPathByNode("NameNode/spr");
};
e.prototype.setDatas = function(t) {
var e;
this.dataInfo = t;
this.onLoad();
this.NameNode_label0.getComponent(cc.Label).string = l.RoleOtherInfo.changeInputWordStr(t.SenderName);
null === (e = cc.find("NameNode", this.node)) || void 0 === e || e.on("click", function() {
3 != t.openScene && t.SenderId && p.SwornModel.reqFriendIdFind(t.SenderId);
});
this.setSendContextStr(t.SendContext);
var o = c.MapUtils.getSchoolTitleData(t.SenderTitle, t.school);
if (o.title && o.title.length > 0) if (3 == o.type && this.titleSpr) {
var i = "tw" == u.lang ? "_tw" : "en" == u.lang ? "_en" : "";
this.setSpriteFrame(this.titleSpr, "ui/playerTitle/" + o.path + i, !0, function() {});
this.NameNode_label1.active = !1;
} else {
this.NameNode_label1.active = !0;
this.NameNode_label1.getComponent(cc.Label).string = "[" + o.title + "]";
o.color.length ? this.NameNode_label1.color = cc.color(o.color[0], o.color[1], o.color[2], 255) : this.NameNode_label1.color = cc.color(0, 0, 0, 255);
} else {
this.NameNode_label1.active = !1;
this.NameNode_label0.y = 0;
}
if (t.hasOwnProperty("TextProperty") && t.TextProperty.length > 0) for (var s = t.TextProperty.split(","), n = 0; n < s.length; n++) {
var r = a.getItem(s[n], "fight_score");
if (1 == Math.floor(r.show[0])) this.NameNode_label0.color = cc.color(255); else if (2 == r.show[0]) {
this.NameNode_label0.getComponent(cc.Label).enableBold = !0;
this.NameNode_label0.getComponent(cc.Label).fontSize = 24;
}
}
this.addButtonListen(this.sprite1, this, this.onTapCallBack.bind(this));
var h = this.getPathByNode("Mask/bgs/Button1"), d = this.getPathByNode("Mask/bgs/Button2");
this.addButtonListen(h, this, this.onTapCallBack1.bind(this));
this.addButtonListen(d, this, this.onTapCallBack2.bind(this));
g.WorldChatModel.setTime(t.sendTime, this.time);
this.node.height += this.time.node.height;
};
e.prototype.onTapCallBack = function() {
this.maskLayer && this.maskLayer.active, r.MessageCenter.dispatch(h.EvName.OPEN_FORDDIDENT_EVENT, this.node);
};
e.prototype.setHideMask = function(t) {
this.maskLayer.active = t;
};
e.prototype.onTapCallBack1 = function() {
r.MessageCenter.dispatch(h.EvName.OPEN_FORDDIDENT_EVENT, this.node);
r.MessageCenter.dispatch(h.EvName.FORDDIDENT_EVENT, this.dataInfo.SenderName);
};
e.prototype.onTapCallBack2 = function() {
r.MessageCenter.dispatch(h.EvName.OPEN_FORDDIDENT_EVENT, this.node);
this.dataInfo.SenderId && r.MessageCenter.dispatch(h.EvName.TIP_OFF_EVENT, this.dataInfo.SenderId);
};
return n([ f ], e);
}(d.ChatCellBase);
o.ChatRenderUI = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gamescenes/maputils/MapUtils": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SwornModel": void 0,
"../../../scripts/models/WorldChatModel": void 0,
"../../../scripts/utils/EvName": void 0,
"./ChatCellBase": "ChatCellBase"
} ],