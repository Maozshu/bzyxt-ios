CopyCollectModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a34f7u0qidI0KDWdPaXWzzL", "CopyCollectModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.CopyCollectModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../net/HttpConst"), r = t("../utils/EvName"), a = t("../net/Net"), s = t("./CopyFightModel"), l = t("./vos/RoleBaseInfo"), c = t("../gamescenes/helpers/NpcFactory"), p = t("../gamescenes/maputils/MapUtils"), h = t("../gameconfigs/LangMgr"), u = t("../gameconfigs/CFMgr"), f = t("./RoleOtherInfo"), d = t("./InventoryModel"), g = function() {
function t() {
this.copyCollectItem = {};
this.rewardNodeAy = [];
this.finishCollect = [];
this.copyMapCollectObj = {};
this.copyCollectNpcMap = {};
}
t.prototype.init = function() {
this.copyCollectItem = {};
this.rewardNodeAy = [];
this.finishCollect = [];
this.copyMapCollectObj = {};
this.copyCollectNpcMap = {};
i.MessageCenter.on(n.HttpConst.STC_COLLECT_ROLL_ITEAMIF, this.collectRolleInfo, this);
i.MessageCenter.on(n.HttpConst.STC_COLLECT_ROLL_OPEN_NOTIFY, this.collectRollDiceData, this);
i.MessageCenter.on(n.HttpConst.STC_COLLECT_ROLL_CLOSE_NOTIFY, this.closeCollectRollState, this);
i.MessageCenter.on(n.HttpConst.STC_COLLECT_ROLE_AWARD_NOTIFY, this.collectRollRewardNotify, this);
};
t.prototype.collectRolleInfo = function(t, e) {
if (e.hasOwnProperty("CollectionRollItemInfoList")) for (var o = e.CollectionRollItemInfoList, i = 0; i < o.length; i++) {
var n = Math.floor(o[i].CollectionId) % 8;
this.copyCollectItem[n] = o[i];
}
};
t.prototype.collectRollDiceData = function(t, e) {
var o = e.CollectionId % 8;
if (!e.SilentMode && this.copyCollectItem.hasOwnProperty(o)) {
var n = this.copyCollectItem[o].ItemID;
this.showCollectRollRewarUI(o, n, e);
}
delete this.copyCollectItem[o];
i.MessageCenter.dispatch(r.EvName.CLEAR_COLLECT_NPC_EVENT, o);
};
t.prototype.showCollectRollRewarUI = function(t, e, o) {
this.rewardNodeAy.push(o.CollectionId);
i.MessageCenter.dispatch(r.EvName.ADD_ROLL_EVENT, {
idx: t,
itemID: e,
data: o.CollectionId
});
};
t.prototype.closeCollectRollState = function(t, e) {
if (!e.SilentMode) {
if (this.rewardNodeAy.indexOf(e.CollectionId) >= 0) {
var o = this.rewardNodeAy.indexOf(e.CollectionId);
this.rewardNodeAy.splice(o, 1);
i.MessageCenter.dispatch(r.EvName.CHANGE_ROLL_EVENT, e.CollectionId);
}
var n = Math.floor(e.CollectionId) % 8;
this.copyCollectItem[n] && delete this.copyCollectItem[n];
}
};
t.prototype.collectRollRewardNotify = function(t, e) {
if (e.RoleId == l.RoleBaseInfo.roleID) {
var o = e.GData ? e.GData : {};
d.InventoryModel.parseCrystalData(o);
var n = [ {
ItemID: e.ItemID,
ItemCount: e.ItemCount
} ];
s.CopyFightModel.saveItemData(n);
i.MessageCenter.dispatch(r.EvName.COPY_REWARD_EVENT, n);
}
if (!e.SilentMode) {
var a = h.getText(4575).replace(/\[1\]/, f.RoleOtherInfo.changeInputWordStr(e.RoleName));
a = a.replace(/\[2\]/, 0 == e.RollValue ? 100 : e.RollValue);
var c = u.getItem(e.ItemID, "item");
a = a.replace(/\[3\]/, h.getText(c.Name));
s.CopyFightModel.addTanMu(a);
}
};
t.prototype.reqCopyCollectReward = function(t) {
this.deleteRollReward(t);
a.Net.sendMsg(n.HttpConst.CTS_COLLECT_NPCREQ, {
collectionId: t
});
};
t.prototype.reqRollReward = function(t, e, o) {
this.deleteRollReward(o);
a.Net.sendMsg(n.HttpConst.CTS_COLLECT_ROLL_REQ, {
CollectionId: o,
GiveUp: e
});
};
t.prototype.deleteRollReward = function(t) {
cc.view.getVisibleSize();
if (this.rewardNodeAy.indexOf(t) >= 0) {
var e = this.rewardNodeAy.indexOf(t);
this.rewardNodeAy.splice(e, 1);
i.MessageCenter.dispatch(r.EvName.CHANGE_ROLL_EVENT, t);
}
};
t.prototype.addCopyCollectNpc = function(t, e) {
var o = parseInt(e.name) - 1;
this.copyMapCollectObj[o] = e;
if (this.copyCollectItem.hasOwnProperty(o)) {
var i = this.copyCollectItem[o], n = l.RoleBaseInfo.roleID;
if (s.CopyFightModel.finishCollect.indexOf(parseInt(i.CollectionId)) < 0 && i.CanShowRoleIdList.indexOf(n) >= 0) {
var r = c.NpcFactory.createCollectNpc(i, o), a = p.MapUtils.mapGameCoorConvert(e.x, e.y);
r.setPosition(cc.v3(a.x, a.y));
t.add2Scene(r);
var h = p.MapUtils.gameCoor2Grid(a.x, a.y), u = t.grid.getNode(h.x, h.y);
u && (u.walkable = !1);
this.copyCollectNpcMap[o] = r;
}
}
};
t.prototype.destroy = function() {
this.copyCollectItem = {};
this.rewardNodeAy = [];
this.finishCollect = [];
this.copyMapCollectObj = {};
this.copyCollectNpcMap = {};
};
return t;
}();
o.CopyCollectModel = new g();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gamescenes/helpers/NpcFactory": "NpcFactory",
"../gamescenes/maputils/MapUtils": "MapUtils",
"../net/HttpConst": "HttpConst",
"../net/Net": "Net",
"../utils/EvName": "EvName",
"./CopyFightModel": "CopyFightModel",
"./InventoryModel": "InventoryModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],