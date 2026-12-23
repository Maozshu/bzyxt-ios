FriendCellNode: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "57bf2pozqZEbIdzzAFYa9Qs", "FriendCellNode");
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
o.FriendCellNode = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/models/RoleOtherInfo"), p = t("../../../scripts/models/SwornModel"), h = t("../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../scripts/utils/EvName"), u = cc._decorator, g = u.ccclass, f = u.property, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "chats/FriendCellNode";
e.bg_label0 = null;
e.bg_label1 = null;
e.bg_label2 = null;
e.bg_tip = null;
e.curData = {};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.bg_label0 = this.getPathByNode("bg/label0");
this.bg_label1 = this.getPathByNode("bg/label1");
this.bg_label2 = this.getPathByNode("bg/label2");
this.bg_tip = this.getPathByNode("bg/tip");
this.addButtonListen(this.node, this, this.onCallBack);
};
e.prototype.setDatas = function(t, e) {
void 0 === e && (e = !1);
this.curData = t;
this.bg_tip.active = e;
this.bg_label0.getComponent(cc.Label).string = l.RoleOtherInfo.changeInputWordStr(t.friendName);
this.bg_label1.getComponent(cc.Label).string = a.getSchool(t.friendRace);
this.bg_label2.getComponent(cc.Label).string = h.RoleBaseInfo.getSkillArt(t.friendLevel);
this.setShowTip();
};
e.prototype.onCallBack = function() {
this.bg_tip.active = !1;
r.MessageCenter.dispatch(d.EvName.SELECT_FRIEND_CHAT, this.curData);
r.MessageCenter.dispatch(d.EvName.CHANGE_CHAT_TYPE, 3);
p.SwornModel.setChatRedData(this.curData.friendId, 1);
};
e.prototype.setShowTip = function() {
p.SwornModel.friendChatRedUIds.includes(this.curData.friendId) && (this.bg_tip.active = !0);
};
n([ f ], e.prototype, "prefabName", void 0);
return n([ g ], e);
}(c.UIComponent);
o.FriendCellNode = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SwornModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],