CopyModelEx: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "69a723e8FZCB4YjYvDxe728", "CopyModelEx");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.CopyModelEx = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/core/ui/mgrs/PopUpMgr"), n = t("../../scripts/gui/uicomponents/Alert"), r = t("../../scripts/mgrs/BundleMgr"), a = t("../../scripts/models/InventoryModel"), c = t("../../scripts/models/vos/RoleBaseInfo"), p = t("../../scripts/net/Net"), l = t("../net3/HttpConst3"), h = t("../../scripts/gameconfigs/LangMgr"), u = t("../../scripts/mgrs/StoryDialogMgr"), d = t("../utils3/EvName3"), g = function() {
function t() {
this.exMap = {};
}
t.prototype.init = function() {
var t = this;
i.MessageCenter.on(l.HttpConst3.STC_EXCHANGE_INFO_RES, function(t, e) {
r.default.prefabs.load("fuben/shibei", cc.Prefab, function(t, o) {
var i = cc.instantiate(o), n = i.addComponent("ShibeiExchangeUI");
s.PopUpMgr.addPopUp(i);
n.setData(e);
});
}, this);
i.MessageCenter.on(l.HttpConst3.STC_EXCHANGE_RES, function(t, e) {
0 == e.error ? i.MessageCenter.dispatch(d.EvName3.FUBEN_EXCHANGE_SUCCESS) : 10517 != e.error && 10518 != e.error || n.default.show(h.getText(6015541));
}, this);
i.MessageCenter.on(l.HttpConst3.STC_EXCHANGE_NOTIFY, function(e, o) {
if (o.roleId == c.RoleBaseInfo.roleID) {
var i = o.itemNum;
a.InventoryModel.setItem(o.itemId, c.RoleBaseInfo.getItemNum(o.itemId) + i);
var s = {};
s[o.itemId] = i;
u.default.addShowRewardUI1(s);
}
t.exMap[o.exchangeId] = o.exchangeNum;
}, this);
i.MessageCenter.on(l.HttpConst3.STC_EXCHANGE_RESET_RES, function() {}, this);
i.MessageCenter.on(l.HttpConst3.STC_EXCHANGE_RESET_NOTIFY, function(e, o) {
for (var i = 0; i < o.ItemInfoList.length; i++) {
var s = o.ItemInfoList[i].ItemId, r = o.ItemInfoList[i].ItemCount;
a.InventoryModel.setItem(s, c.RoleBaseInfo.getItemNum(s) - r);
}
t.exMap = o.exchangeInfo;
n.default.show1(h.getText(6015543));
}, this);
};
t.prototype.initExchangeData = function(t) {
this.exMap = t;
};
t.prototype.reqGetNpcExInfo = function(t) {
p.Net.sendMsg(l.HttpConst3.CTS_EXCHANGE_INFO_REQ, {
npcId: t
});
};
t.prototype.reqFubenExchange = function(t) {
p.Net.sendMsg(l.HttpConst3.CTS_EXCHANGE_REQ, {
exchangeId: t
});
};
t.prototype.reqFubenExReset = function() {
p.Net.sendMsg(l.HttpConst3.CTS_EXCHANGE_RESET_REQ, {});
};
t.prototype.getExNum = function(t) {
var e = 0;
this.exMap[t] && (e = this.exMap[t]);
return e;
};
t.prototype.destroy = function() {};
return t;
}();
o.CopyModelEx = new g();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/BundleMgr": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/models/InventoryModel": void 0,
"../../scripts/models/vos/RoleBaseInfo": void 0,
"../../scripts/net/Net": void 0,
"../net3/HttpConst3": "HttpConst3",
"../utils3/EvName3": "EvName3"
} ],