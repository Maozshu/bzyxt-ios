RedPacketRecordUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5db18pkAGNDlbSEdTJ3rvvO", "RedPacketRecordUI");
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
o.RedPacketRecordUI = void 0;
var r = t("../../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../../model3/RedPacketModel"), l = t("../../../../../scripts/core/events/MessageCenter"), h = t("../../../../../scripts/utils/EvName"), u = t("../../../../../scripts/gui/uicomponents/UISuperLayout"), d = cc._decorator, g = d.ccclass, m = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/redPacket/RedPacketRecordUI";
e.btnBack = null;
e.btnRank = null;
e.title = null;
e.getNode = null;
e.getScroll = null;
e.notGetLabel = null;
e.getNum = null;
e.getContent = null;
e.sendNode = null;
e.sendScroll = null;
e.notSendLabel = null;
e.sendContent = null;
e.index = 1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.title = this.getPathByNode("bg/title").getComponent(cc.Label);
this.notGetLabel = this.getPathByNode("bg/getNode/notGet").getComponent(cc.Label);
this.getNum = this.getPathByNode("bg/getNode/getNum").getComponent(cc.Label);
this.notSendLabel = this.getPathByNode("bg/sendNode/notSend").getComponent(cc.Label);
this.addButtonListen(this.btnBack, this, this.onClickBack);
this.addButtonListen(this.btnRank, this, this.onClickRank);
this.refresh();
this.getContent.getComponent(u.default).total(p.RedPacketModel.getData.length);
this.getNum.string = this.getGetStr();
};
e.prototype.setTitle = function() {
this.title.string = 1 == this.index ? a.getText(6000734) : a.getText(6000652);
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(h.EvName.GET_RED_PACKET_SEND_DATA, this.onGetSendData, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(h.EvName.GET_RED_PACKET_SEND_DATA, this.onGetSendData, this);
};
e.prototype.onGetSendData = function() {
this.index = 2;
this.refresh();
this.sendContent.getComponent(u.default).total(p.RedPacketModel.sendData.length);
};
e.prototype.onClickRank = function() {
p.RedPacketModel.getRedPacketRank(this.index);
};
e.prototype.refresh = function() {
this.setTitle();
this.getNode.active = 1 == this.index;
this.getNode.active && (this.notGetLabel.node.active = 0 == p.RedPacketModel.getData.length);
this.sendNode.active = 2 == this.index;
this.sendNode.active && (this.notSendLabel.node.active = 0 == p.RedPacketModel.sendData.length);
};
e.prototype.checkEvent = function(t) {
var e = parseInt(t.checkEvents[0].customEventData);
if (2 != e || p.RedPacketModel.sendData) {
this.index = e;
this.refresh();
} else p.RedPacketModel.getRedPacketRecord(2);
};
e.prototype.getGetStr = function() {
var t = a.getText(6000653);
return (t = t.replace(/\[1\]/g, p.RedPacketModel.getNum)).replace(/\[2\]/g, p.RedPacketModel.getLimit);
};
e.prototype.refreshGetItemEvent = function(t, e) {
if (p.RedPacketModel.getData[e]) {
t.active = !0;
t.getComponent("RedPacketGetItem").setData(p.RedPacketModel.getData[e]);
}
};
e.prototype.refreshSendItemEvent = function(t, e) {
if (p.RedPacketModel.sendData[e]) {
t.active = !0;
t.getComponent("RedPacketSendItem").setData(p.RedPacketModel.sendData[e]);
}
};
e.prototype.onClickBack = function() {
c.PopUpMgr.removePopUp(this.node);
};
n([ m(cc.Node) ], e.prototype, "btnBack", void 0);
n([ m(cc.Node) ], e.prototype, "btnRank", void 0);
n([ m(cc.Node) ], e.prototype, "getNode", void 0);
n([ m(cc.Node) ], e.prototype, "getScroll", void 0);
n([ m(cc.Node) ], e.prototype, "getContent", void 0);
n([ m(cc.Node) ], e.prototype, "sendNode", void 0);
n([ m(cc.Node) ], e.prototype, "sendScroll", void 0);
n([ m(cc.Node) ], e.prototype, "sendContent", void 0);
return n([ g ], e);
}(r.UIComponent);
o.RedPacketRecordUI = f;
cc._RF.pop();
}, {
"../../../../../scripts/core/events/MessageCenter": void 0,
"../../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../../../scripts/utils/EvName": void 0,
"../../../../model3/RedPacketModel": "RedPacketModel"
} ],