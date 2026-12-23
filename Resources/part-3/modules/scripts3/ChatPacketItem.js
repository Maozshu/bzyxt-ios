ChatPacketItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "86826SFWzpAo4p3GM3yD3D5", "ChatPacketItem");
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
o.ChatPacketItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gamescenes/maputils/MapUtils"), c = t("../../../model3/RedPacketModel"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../../scripts/core/events/MessageCenter"), h = t("../../../../scripts/utils/EvName"), u = t("../../../../scripts/gameconfigs/AppData"), d = t("../../../../scripts/gameconfigs/LangMgr"), g = t("../../../../scripts/models/SwornModel"), m = cc._decorator, f = m.ccclass, y = (m.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.title = null;
e.redPacket = null;
e.coverText = null;
e.titleSpr = null;
e.isUnopened = !1;
e.redPacketId = 0;
return e;
}
e.prototype.onLoad = function() {
var e, o = this;
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("nameNode/name").getComponent(cc.Label);
this.title = this.getPathByNode("nameNode/title").getComponent(cc.Label);
this.redPacket = this.getPathByNode("redPacket");
this.coverText = this.getPathByNode("redPacket/coverText").getComponent(cc.Label);
this.addButtonListen(this.redPacket, this, this.onClickPacket);
this.titleSpr = this.getPathByNode("nameNode/spr");
var i = this.data.SendContext.replace("[/red]", "").replace("[red]", ""), s = JSON.parse(i);
this.redPacketId = s.id;
this.isUnopened = !this.isHaveMyId(s.role_id_list) && !this.isOpenDone();
null === (e = cc.find("nameNode", this.node)) || void 0 === e || e.on("click", function() {
3 != o.data.openScene && o.data.SenderId && g.SwornModel.reqFriendIdFind(o.data.SenderId);
});
this.nameLabel.string = this.data.SenderName;
var n = a.MapUtils.getSchoolTitleData(this.data.SenderTitle, this.data.school);
if (n.title && n.title.length > 0) if (3 == n.type && this.titleSpr) {
var r = "tw" == u.lang ? "_tw" : "en" == u.lang ? "_en" : "";
this.setSpriteFrame(this.titleSpr, "ui/playerTitle/" + n.path + r, !0, function() {});
this.title.node.active = !1;
} else {
this.title.node.active = !0;
this.title.string = "[" + n.title + "]";
n.color.length && (this.title.node.color = cc.color(n.color[0], n.color[1], n.color[2], 255));
} else this.nameLabel.node.y = 2;
s.show_id && (this.coverText.string = d.getText(s.show_id));
this.refresh();
};
e.prototype.isOpenDone = function() {
return c.RedPacketModel.getRedPacketOpen().includes(this.redPacketId);
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(h.EvName.OPEN_RED_PACKET, this.onOpenRedPacket, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(h.EvName.OPEN_RED_PACKET, this.onOpenRedPacket, this);
};
e.prototype.onOpenRedPacket = function(t, e) {
if (this.redPacketId == e) {
this.isUnopened = !1;
this.refresh();
}
};
e.prototype.refresh = function() {
var t = this.isUnopened ? "frame_hong1" : "frame_hong2";
this.setSpriteFrame(this.redPacket, "packet/" + t, !0, null, cc.assetManager.getBundle("active"));
this.coverText.node.opacity = this.isUnopened ? 255 : 111;
};
e.prototype.isHaveMyId = function(t) {
for (var e = 0; e < t.length; e++) if (t[e] == p.RoleBaseInfo.roleID) return !0;
return !1;
};
e.prototype.onClickPacket = function() {
c.RedPacketModel.getRedPacketInfo(this.redPacketId);
};
return n([ f ], e);
}(r.UIComponent));
o.ChatPacketItem = y;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/AppData": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gamescenes/maputils/MapUtils": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/SwornModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/RedPacketModel": "RedPacketModel"
} ],