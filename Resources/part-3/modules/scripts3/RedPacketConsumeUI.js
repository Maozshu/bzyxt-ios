RedPacketConsumeUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4d227Jn9+pFZqsYlz6dubUh", "RedPacketConsumeUI");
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
o.RedPacketConsumeUI = void 0;
var r = t("../../../../../scripts/gui/uicomponents/Alert"), a = t("../../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../../scripts/mgrs/TimeMgr"), l = t("../../../../../scripts/gameconfigs/CFMgr"), h = t("../../../../model3/RedPacketModel"), u = t("../../../../../scripts/models/RumorModel"), d = t("../../../../../scripts/models/vos/RoleBaseInfo"), g = t("../../../../../scripts/core/events/MessageCenter"), m = t("../../../../../scripts/utils/EvName"), f = t("../../../../../scripts/models/WorldChatModel"), y = cc._decorator, v = y.ccclass, _ = y.property, M = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/redPacket/RedPacketConsumeUI";
e.btnTip = null;
e.remainTime = null;
e.progress = null;
e.proLabel = null;
e.layout = null;
e.item = null;
e.btnGet = null;
e.getMask = null;
e.getTip = null;
e.costIcon = null;
e.costNum = null;
e.costDes = null;
e.btnSend = null;
e.btnRecord = null;
e.btnChat = null;
e.redPacket = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.remainTime = this.getPathByNode("remainTime").getComponent(cc.Label);
this.proLabel = this.getPathByNode("proLabel").getComponent(cc.Label);
this.costNum = this.getPathByNode("costBg/costNum").getComponent(cc.Label);
this.costDes = this.getPathByNode("costDes").getComponent(cc.Label);
this.addButtonListen(this.btnTip, this, this.onClickTip);
this.addButtonListen(this.btnGet, this, this.onClickGet);
this.addButtonListen(this.btnSend, this, this.onClickSend);
this.addButtonListen(this.btnRecord, this, this.onClickRecord);
this.addButtonListen(this.btnChat, this, this.onClickChat);
this.refresh();
var e = l.getItem(h.RedPacketModel.costId, "item");
this.costDes.string = c.getText(6000641).replace(/\[1\]/g, c.getText(e.Name));
h.RedPacketModel.setRedPacket(this.redPacket);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
e.prototype.addEventListeners = function() {
g.MessageCenter.on(m.EvName.RED_PACKET_GET_CONSUME_REWARD, this.refresh, this);
g.MessageCenter.on(m.EvName.SEND_RED_PACKET, this.onSend, this);
g.MessageCenter.on(m.EvName.SET_RED_PACKET, this.onSetRedPacket, this);
};
e.prototype.removeEventListeners = function() {
g.MessageCenter.off(m.EvName.RED_PACKET_GET_CONSUME_REWARD, this.refresh, this);
g.MessageCenter.off(m.EvName.SEND_RED_PACKET, this.onSend, this);
g.MessageCenter.off(m.EvName.SET_RED_PACKET, this.onSetRedPacket, this);
};
e.prototype.onSetRedPacket = function() {
h.RedPacketModel.setRedPacket(this.redPacket);
};
e.prototype.onSend = function() {
this.refreshCost();
h.RedPacketModel.showSendAni();
h.RedPacketModel.showSendTip();
};
e.prototype.onClickGet = function() {
h.RedPacketModel.getConsumeReward();
};
e.prototype.onClickChat = function() {
f.WorldChatModel.openChatUI();
};
e.prototype.onClickRecord = function() {
h.RedPacketModel.getRedPacketRecord(1);
};
e.prototype.onClickSend = function() {
if (d.RoleBaseInfo.getItemNum(h.RedPacketModel.costId) < 1) r.default.show(c.getText(6000643)); else {
this.scheduleOnce(function() {
h.RedPacketModel.sendRedPacket();
}, 1);
f.WorldChatModel.openChatUI();
}
};
e.prototype.refreshCost = function() {
var t = d.RoleBaseInfo.getItemNum(h.RedPacketModel.costId);
this.costIcon.opacity = t >= 1 ? 255 : 111;
this.costNum.string = t.toString() + "/1";
};
e.prototype.refresh = function() {
var t = h.RedPacketModel.consumePro, e = h.RedPacketModel.consumeProLimit;
this.progress.progress = t / e;
var o = c.getText(6000638);
o = (o = o.replace(/\[1\]/g, t)).replace(/\[2\]/g, e);
this.proLabel.string = o;
this.loadItems();
this.getMask.active = t < e;
this.getTip.active = t >= e;
this.refreshCost();
};
e.prototype.loadItems = function() {
this.layout.removeAllChildren();
for (var t = 0; t < h.RedPacketModel.consumeRewardArr.length; t++) {
var e = cc.instantiate(this.item);
e.getComponent("RedPacketRewardItem").setData(t);
this.layout.addChild(e);
}
};
e.prototype.update = function() {
var t = Math.floor(Math.max(h.RedPacketModel.endTime - p.TimeMgr.getSTimestamp(), 0) / 1e3);
this.remainTime.string = c.getText(6000296).replace(/\[1\]/g, u.RumorModel.showSecond2DayTime(t));
var e = l.getConstByID(450);
this.btnSend.getChildByName("Background").getChildByName("taskCareful").active = d.RoleBaseInfo.getItemNum(e) > 0;
};
e.prototype.onClickTip = function() {
r.default.show(c.getText(6000661));
};
n([ _(cc.Node) ], e.prototype, "btnTip", void 0);
n([ _(cc.ProgressBar) ], e.prototype, "progress", void 0);
n([ _(cc.Node) ], e.prototype, "layout", void 0);
n([ _(cc.Node) ], e.prototype, "item", void 0);
n([ _(cc.Node) ], e.prototype, "btnGet", void 0);
n([ _(cc.Node) ], e.prototype, "getMask", void 0);
n([ _(cc.Node) ], e.prototype, "getTip", void 0);
n([ _(cc.Node) ], e.prototype, "costIcon", void 0);
n([ _(cc.Node) ], e.prototype, "btnSend", void 0);
n([ _(cc.Node) ], e.prototype, "btnRecord", void 0);
n([ _(cc.Node) ], e.prototype, "btnChat", void 0);
n([ _(cc.Node) ], e.prototype, "redPacket", void 0);
return n([ v ], e);
}(a.UIComponent);
o.RedPacketConsumeUI = M;
cc._RF.pop();
}, {
"../../../../../scripts/core/events/MessageCenter": void 0,
"../../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../../scripts/models/RumorModel": void 0,
"../../../../../scripts/models/WorldChatModel": void 0,
"../../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../../scripts/utils/EvName": void 0,
"../../../../model3/RedPacketModel": "RedPacketModel"
} ],