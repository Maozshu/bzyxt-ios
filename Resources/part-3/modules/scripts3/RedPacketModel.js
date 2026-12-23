RedPacketModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "75e485H3PNGZbERP6DHuCM+", "RedPacketModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.RedPacketModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/gui/uicomponents/Alert"), n = t("../../scripts/net/HttpConst"), r = t("../../scripts/net/NetMgr"), a = t("../../scripts/utils/EvName"), c = t("../../scripts/gameconfigs/LangMgr"), p = t("../../scripts/mgrs/StoryDialogMgr"), l = t("../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../scripts/mgrs/LayerMgr"), u = t("../../scripts/models/WorldChatModel"), d = t("../../scripts/models/vos/RoleBaseInfo"), g = t("../../scripts/utils/SpineUtils"), m = t("../../scripts/mgrs/SoundMgr"), f = t("../../scripts/models/CrossServiceModel"), y = function() {
function t() {
this.endTime = 0;
this.consumePro = 0;
this.consumeProLimit = 0;
this.costId = 0;
this.redPacketState = 0;
this.getNum = 0;
this.getLimit = 0;
this.thankStr = "";
}
t.prototype.init = function() {
i.MessageCenter.on(n.HttpConst.GET_PACKET_REWARD_DATA, this.onGetConsumeData, this);
i.MessageCenter.on(n.HttpConst.RECEIVE_PACKET_REWARD_REWARD, this.onGetConsumeReward, this);
i.MessageCenter.on(n.HttpConst.SEND_RED_PACKET, this.onSendRedPacket, this);
i.MessageCenter.on(n.HttpConst.GET_PACKET_INFO, this.onGetRedPacketInfo, this);
i.MessageCenter.on(n.HttpConst.RECEIVE_PACKET, this.onOpenRedPacket, this);
i.MessageCenter.on(n.HttpConst.GET_PACKET_HISTORY, this.onGetRedPacketRecord, this);
i.MessageCenter.on(n.HttpConst.GET_PACKET_DETAIL_INFO, this.onGetRedPacketDetail, this);
i.MessageCenter.on(n.HttpConst.GET_PACKET_RANK_DATA, this.onGetRedPacketRank, this);
i.MessageCenter.on(a.EvName.RED_PACKET_STATE, this.onRedPacketState, this);
};
t.prototype.openWorldChat = function() {
r.NetMgr.http.sendRequest(n.HttpConst.OPEN_CHAT_PACKET_RED, {}, null, !1);
};
t.prototype.moveRedPacket = function(t) {
var e = cc.tween().by(.05, {
angle: 10
}).by(.1, {
angle: -20
}).by(.1, {
angle: 20
}).by(.1, {
angle: -20
}).by(.05, {
angle: 10
}).delay(1);
cc.tween(t).repeatForever(e).start();
};
t.prototype.setRedPacket = function(t) {
if (t) {
if (f.CrossServiceModel.isEnterCrossServer(!1)) {
t.active = !1;
return;
}
switch (this.redPacketState) {
case 0:
t.active = !1;
break;

case 1:
t.active = !0;
cc.Tween.stopAllByTarget(t);
t.angle = -15;
break;

case 2:
t.active = !0;
cc.Tween.stopAllByTarget(t);
t.angle = -15;
this.moveRedPacket(t);
}
}
};
t.prototype.onRedPacketState = function(t, e) {
if (e != this.redPacketState) {
this.redPacketState = e;
i.MessageCenter.dispatch(a.EvName.SET_RED_PACKET);
}
};
t.prototype.getRedPacketRank = function(t) {
r.NetMgr.http.sendRequest(n.HttpConst.GET_PACKET_RANK_DATA, {
type: t
});
};
t.prototype.onGetRedPacketRank = function(t, e) {
if (1 == e.eRet) {
1 == e.type ? this.luckData = e.rankData : 2 == e.type && (this.richData = e.rankData);
cc.assetManager.getBundle("prefabs").load("activeUI/redPacket/RedPacketRankUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
i.getComponent("RedPacketRankUI").setData(e.type);
l.PopUpMgr.addPopUp(i, h.LayerMgr.popUpLayer, l.Modal.Translucent, !0);
});
}
};
t.prototype.setRedPacketOpen = function(t) {
var e = this.getRedPacketOpen();
if (!e.includes(t)) {
e.push(t);
e.length > 120 && e.splice(0, 1);
}
cc.sys.localStorage.setItem("RedPacketOpenedEmptyArr", JSON.stringify(e));
};
t.prototype.getRedPacketOpen = function() {
var t = cc.sys.localStorage.getItem("RedPacketOpenedEmptyArr");
return t && "" != t ? JSON.parse(t) : [];
};
t.prototype.getRedPacketDetail = function(t) {
r.NetMgr.http.sendRequest(n.HttpConst.GET_PACKET_DETAIL_INFO, {
packetId: t
});
};
t.prototype.refreshData = function(t) {
if (this.getData) for (var e = 0; e < this.getData.length; e++) if (this.getData[e][0] == t.packetId) {
this.getData[e][1] = t.useNum;
break;
}
if (this.sendData) for (e = 0; e < this.sendData.length; e++) if (this.sendData[e][0] == t.packetId) {
this.sendData[e][1] = t.useNum;
break;
}
};
t.prototype.onGetRedPacketDetail = function(t, e) {
if (1 == e.eRet) {
this.openDetail(e.packageData);
this.refreshData(e.packageData);
i.MessageCenter.dispatch(a.EvName.GET_RED_PACKET_DETAIL, e.packageData);
}
};
t.prototype.getRedPacketRecord = function(t) {
r.NetMgr.http.sendRequest(n.HttpConst.GET_PACKET_HISTORY, {
type: t
});
};
t.prototype.onGetRedPacketRecord = function(t, e) {
if (1 == e.eRet) if (1 == e.type) {
this.getNum = e.packeyNum;
this.getLimit = e.packeyLimit;
this.getData = e.historyData;
this.sendData = null;
cc.assetManager.getBundle("prefabs").load("activeUI/redPacket/RedPacketRecordUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
l.PopUpMgr.addPopUp(o, h.LayerMgr.popUpLayer);
});
} else if (2 == e.type) {
this.sendData = e.historyData;
i.MessageCenter.dispatch(a.EvName.GET_RED_PACKET_SEND_DATA);
}
};
t.prototype.getThankStr = function(t) {
var e = [ 6000662, 6000663, 6000664 ], o = e[Math.floor(Math.random() * e.length)];
return c.getText(o).replace(/\[1\]/g, t);
};
t.prototype.openRedPacket = function(t) {
r.NetMgr.http.sendRequest(n.HttpConst.RECEIVE_PACKET, {
packetId: t
});
};
t.prototype.onOpenRedPacket = function(t, e) {
if (1 == e.eRet) {
if (d.RoleBaseInfo.userName != e.packageData.name) {
this.thankStr = this.getThankStr(e.packageData.name);
u.WorldChatModel.reqChannelChatMsg(0, this.thankStr);
}
p.default.addShowRewardUI1(e.rewardArray);
this.openDetail(e.packageData);
m.SoundMgr.playEffect("ge_reward");
i.MessageCenter.dispatch(a.EvName.OPEN_RED_PACKET, e.packageData.packetId);
} else 3 == e.eRet && this.getRedPacketInfo(e.packageData.packetId);
};
t.prototype.getRedPacketInfo = function(t) {
r.NetMgr.http.sendRequest(n.HttpConst.GET_PACKET_INFO, {
packetId: t
});
};
t.prototype.onGetRedPacketInfo = function(t, e) {
if (1 == e.eRet) {
if (e.packeyNum <= 0) {
s.default.show(c.getText(6000723));
return;
}
if (e.isDone) {
this.setRedPacketOpen(e.packetId);
i.MessageCenter.dispatch(a.EvName.OPEN_RED_PACKET, e.packetId);
}
e.isReceive ? this.getRedPacketDetail(e.packetId) : cc.assetManager.getBundle("prefabs").load("chats/redPacket/RedPacketUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
i.getComponent("RedPacketUI").setData(e);
l.PopUpMgr.addPopUp(i, h.LayerMgr.topLayer, l.Modal.Translucent, !0);
});
}
};
t.prototype.getConsumeData = function() {
r.NetMgr.http.sendRequest(n.HttpConst.GET_PACKET_REWARD_DATA);
};
t.prototype.onGetConsumeData = function(t, e) {
if (1 == e.eRet) {
this.endTime = e.endTime;
this.consumeRewardArr = e.rewardArr;
this.consumePro = e.costNum;
this.consumeProLimit = e.costTarget;
this.costId = e.itemId;
}
i.MessageCenter.dispatch(a.EvName.GET_RED_PACKET_CONSUME_DATA, e);
};
t.prototype.getConsumeReward = function() {
r.NetMgr.http.sendRequest(n.HttpConst.RECEIVE_PACKET_REWARD_REWARD);
};
t.prototype.onGetConsumeReward = function(t, e) {
if (1 == e.eRet) {
this.consumePro = e.costNum;
this.consumeRewardArr = e.rewardArr;
p.default.addShowRewardUI1(e.rewardArray);
i.MessageCenter.dispatch(a.EvName.RED_PACKET_GET_CONSUME_REWARD);
}
};
t.prototype.sendRedPacket = function() {
r.NetMgr.http.sendRequest(n.HttpConst.SEND_RED_PACKET);
};
t.prototype.onSendRedPacket = function(t, e) {
1 == e.eRet && i.MessageCenter.dispatch(a.EvName.SEND_RED_PACKET);
};
t.prototype.getTimeStr = function(t) {
var e = new Date(t), o = e.getFullYear(), i = e.getMonth() + 1, s = e.getDate(), n = e.getHours(), r = e.getMinutes();
return o + "/" + i + "/" + s + " " + (n > 9 ? "" : "0") + n + ":" + (r > 9 ? "" : "0") + r;
};
t.prototype.openDetail = function(t) {
cc.assetManager.getBundle("prefabs").load("chats/redPacket/RedPacketDetailUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.getComponent("RedPacketDetailUI").setData(t);
l.PopUpMgr.addPopUp(i, h.LayerMgr.topLayer, l.Modal.Translucent, !0);
});
};
t.prototype.showSendAni = function() {
var t = new cc.Node();
t.setPosition(cc.v3(0, -431.592));
h.LayerMgr.topLayer.addChild(t);
var e = t.addComponent(sp.Skeleton);
g.SpineUtils.setSkeletonData(t, "packet/redpacket", function() {
e.setAnimation(0, "redpacket", !0);
e.setCompleteListener(function() {
e.clearTracks();
h.LayerMgr.topLayer.removeChild(t);
});
}, cc.assetManager.getBundle("active"));
};
t.prototype.showSendTip = function() {
var t = new cc.Node();
t.addComponent(cc.Label);
t.setPosition(cc.v3(0, 60));
t.color = cc.color(0, 0, 0, 255);
t.getComponent(cc.Label).fontSize = 30;
h.LayerMgr.topLayer.addChild(t, 100);
t.getComponent(cc.Label).string = c.getText(6000642);
cc.tween(t).by(1, {
position: cc.v3(0, 150, 0)
}).call(function() {
h.LayerMgr.topLayer.removeChild(t);
}).start();
};
return t;
}();
o.RedPacketModel = new y();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/mgrs/SoundMgr": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/models/CrossServiceModel": void 0,
"../../scripts/models/WorldChatModel": void 0,
"../../scripts/models/vos/RoleBaseInfo": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0,
"../../scripts/utils/SpineUtils": void 0
} ],