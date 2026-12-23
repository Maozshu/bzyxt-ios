ONHookUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "eadabF1T9ZLLLZ91tR47KgK", "ONHookUI");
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
o.ONHookUI = void 0;
var a = t("../../core/events/MessageCenter"), s = t("../../gameconfigs/CFMgr"), l = t("../../gameconfigs/LangMgr"), c = t("../../models/IceBedModel"), p = t("../../models/NonBattleBuffModel"), h = t("../../models/RoleOtherInfo"), u = t("../../models/SkillTable"), f = t("../../models/vos/RoleBaseInfo"), d = t("../../utils/EvName"), g = t("../uicomponents/UIComponent"), m = cc._decorator.ccclass, y = function(e) {
n(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.prefabName = "comUI/ONHookUI";
t.sitSp = null;
t.spineNode = null;
t.spineNode1 = null;
t.labelSingleDes = null;
t.labelDes = null;
t.labelInfo = null;
t.labelSuss = null;
t.labelLevel = null;
t.labelSkillName = null;
t.labelTime = null;
t.progressBar = null;
t.progress = null;
t.quitBtn = null;
t.tipsBtn = null;
t.btns = [];
t.redPacket = null;
t.LOCATION = null;
t.upButton = null;
t.waterfall = null;
t.woodLay = null;
t.wCheckmark = null;
t.chatRed = null;
return t;
}
o.prototype.onLoad = function() {
var o = this;
e.prototype.onLoad.call(this);
this.sitSp = this.getPathByNode("sit_woman");
this.sitSp.active = !1;
this.spineNode = this.getPathByNode("sit_woman/spineNode");
this.spineNode1 = this.getPathByNode("spineNode");
this.labelSingleDes = this.getPathByNode("midleNode/Label-singleDes");
this.labelSingleDes.getComponent(cc.Label).string = "";
this.labelSingleDes.active = !1;
this.LOCATION = this.getPathByNode("LOCATION");
this.labelInfo = this.getPathByNode("Label-info");
this.labelInfo.active = !1;
this.labelInfo.getComponent(cc.Label).string = "";
this.labelDes = this.getPathByNode("DownNode/Label-des");
this.labelDes.getComponent(cc.Label).string = "";
this.labelDes.active = !1;
this.labelSuss = this.getPathByNode("DownNode/Label-success");
this.labelSuss.getComponent(cc.Label).string = "";
this.labelSuss.active = !1;
this.labelLevel = this.getPathByNode("DownNode/Label-level");
this.labelLevel.getComponent(cc.Label).string = "";
this.labelLevel.active = !1;
this.labelSkillName = this.getPathByNode("DownNode/Label-SkillName");
this.labelSkillName.getComponent(cc.Label).string = "";
this.labelSkillName.active = !1;
this.labelTime = this.getPathByNode("DownNode/Label-time");
this.labelTime.getComponent(cc.Label).string = "";
this.labelTime.active = !1;
this.progressBar = this.getPathByNode("DownNode/progressBar");
this.progressBar.active = !1;
this.progress = this.getPathByNode("DownNode/progressBar/bar");
this.quitBtn = this.getPathByNode("DownNode/QuitButton");
this.quitBtn.active = !1;
this.addButtonListen(this.quitBtn, this, this.onClickQuit);
this.tipsBtn = this.getPathByNode("TipsButton");
this.tipsBtn.active = !1;
this.addButtonListen(this.tipsBtn, this, this.onClickTisp);
for (var i = 1; i <= 7; i++) {
var n = this.getPathByNode("ButtonNode/Button" + i);
this.addButtonListen(n, this, this.onClick, i);
n.active = !1;
this.btns.push(n);
}
this.redPacket = this.btns[2].getChildByName("Background").getChildByName("redPacket");
Promise.resolve().then(function() {
return t("../../../scripts3/model3/RedPacketModel");
}).then(function(t) {
t.RedPacketModel.setRedPacket(o.redPacket);
});
this.upButton = this.getPathByNode("DownNode/UpButton");
this.upButton.active = !1;
this.addButtonListen(this.upButton, this, this.onUpLv);
this.waterfall = this.getPathByNode("waterfall");
this.waterfall.active = !1;
this.chatRed = this.btns[2].getChildByName("Background").getChildByName("taskCareful");
this.chatRed.active = h.RoleOtherInfo.isFriendChatRed;
this.woodLay = this.getPathByNode("DownNode/woodLay");
this.woodLay.active = !1;
this.wCheckmark = this.getPathByNode("DownNode/woodLay/toggle/checkmark");
this.wCheckmark.active = !1;
};
o.prototype.addEventListeners = function() {
a.MessageCenter.on(d.EvName.SET_RED_PACKET, this.onSetRedPacket, this);
a.MessageCenter.on(d.EvName.SET_FRIEND_CHAT_RED, this.onSetFriendChatRed, this);
};
o.prototype.removeEventListeners = function() {
a.MessageCenter.off(d.EvName.SET_RED_PACKET, this.onSetRedPacket, this);
a.MessageCenter.off(d.EvName.SET_FRIEND_CHAT_RED, this.onSetFriendChatRed, this);
};
o.prototype.onSetFriendChatRed = function() {
this.chatRed.active = h.RoleOtherInfo.isFriendChatRed;
};
o.prototype.onSetRedPacket = function() {
var e = this;
Promise.resolve().then(function() {
return t("../../../scripts3/model3/RedPacketModel");
}).then(function(t) {
t.RedPacketModel.setRedPacket(e.redPacket);
});
};
o.prototype.onChangeSitSp = function(t) {
this.setSpriteFrame(this.sitSp, t);
};
o.prototype.onChangeSpineNode = function(t, e, o, i, n, r) {
void 0 === e && (e = 1);
void 0 === i && (i = !0);
void 0 === n && (n = null);
void 0 === r && (r = !0);
this.sitSp.active = !0;
this.setSkeletonData(this.spineNode, t, o, e, 0, n, i, r);
};
o.prototype.playerSpineAction = function(t) {
this.spineNode.getComponent(sp.Skeleton).setAnimation(0, t, !0);
};
o.prototype.addSpNode = function(t, e) {
var o = new cc.Node();
o.setAnchorPoint(cc.v2(.5, .5));
o.addComponent(cc.Sprite);
o.setPosition(e);
this.node.addChild(o);
this.setSpriteFrame(o, t);
};
o.prototype.setBufferState = function() {
var t = "";
for (var e in p.NonBattleBuffModel.tbbByID) {
var o = p.NonBattleBuffModel.tbbByID[e];
23 == (i = s.getItem(o.id, "buff")).Effect && p.NonBattleBuffModel.getBonus(o.id) > 0 && ("" == t ? t = "[" + l.getText(i.Name) + "]" : t += ",[" + l.getText(i.Name) + "]");
}
if (u.SkillTable.getSkillLevel(1113) > 0) {
var i = s.getItem(1062, "buff");
"" == t ? t = "[" + l.getText(i.Name) + "]" : t += ",[" + l.getText(i.Name) + "]";
}
if (c.IceBedModel.getIceBed()) {
var n = c.IceBedModel.getIceBedObj();
"" == t ? t = "[" + l.getText(n.name) + "]" : t += ",[" + l.getText(n.name) + "]";
}
h.RoleOtherInfo.gengudanTime > 0 && ("" == t ? t = "[" + l.getText("2101476") + "]" : t += ",[" + l.getText("2101476") + "]");
f.RoleBaseInfo.isvip && ("" == t ? t = "[" + l.getText("4563") + "]" : t += ",[" + l.getText("4563") + "]");
if ("" != t) {
t = l.getText(62031).replace(/\[\]/, t);
this.labelDes.getComponent(cc.Label).string = t;
}
};
o.prototype.onClick = function() {};
o.prototype.onClickQuit = function() {};
o.prototype.onClickTisp = function() {};
o.prototype.onUpLv = function() {};
o.prototype.onDestroy = function() {
e.prototype.onDestroy.call(this);
};
return r([ m ], o);
}(g.UIComponent);
o.ONHookUI = y;
cc._RF.pop();
}, {
"../../../scripts3/model3/RedPacketModel": void 0,
"../../core/events/MessageCenter": "MessageCenter",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../models/IceBedModel": "IceBedModel",
"../../models/NonBattleBuffModel": "NonBattleBuffModel",
"../../models/RoleOtherInfo": "RoleOtherInfo",
"../../models/SkillTable": "SkillTable",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../utils/EvName": "EvName",
"../uicomponents/UIComponent": "UIComponent"
} ],