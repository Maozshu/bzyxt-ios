TeamChatRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b342d8jiEFO5pJzESbxeCfW", "TeamChatRender");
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
o.TeamChatRender = void 0;
var r = t("./ChatCellBase"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/models/RoleOtherInfo"), l = t("../../../scripts/models/WorldChatModel"), p = t("../../../scripts/gameconfigs/CFMgr"), h = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.chatObj = {};
return e;
}
e.prototype.setDatas = function(t, e, o) {
this.chatObj = e;
this.NameNode_label0.getComponent(cc.Label).string = t;
this.NameNode_label1.active = !1;
this.setSendContextStr(this.setContenStr());
l.WorldChatModel.setTime(o.sendTime, this.time);
};
e.prototype.setContenStr = function() {
var t = this.chatObj.TeamEventType, e = c.RoleOtherInfo.changeInputWordStr(this.chatObj.TeamEventParam), o = "";
if (1 == parseInt(t)) o = a.getText("3637"); else if (2 == parseInt(t) || 7 == parseInt(t) || 11 == parseInt(t)) o = a.getText("3635"); else if (6 == parseInt(t)) o = a.getText("3636"); else if (5 == parseInt(t)) o = a.getText("3638"); else if (12 == parseInt(t) || 10 == parseInt(t)) o = a.getText("4240"); else if (14 == parseInt(t)) {
var i = JSON.parse(this.chatObj.TeamEventParam);
e = i.RoleName;
var s = p.getItem(i.ItemId, "item");
o = a.getText(6015540).replace(/\[2\]/, a.getText(s.Name));
} else 15 == parseInt(t) && (o = a.getText(6015543));
return o.replace(/\[1\]/, e);
};
return n([ h ], e);
}(r.ChatCellBase);
o.TeamChatRender = d;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/WorldChatModel": void 0,
"./ChatCellBase": "ChatCellBase"
} ],