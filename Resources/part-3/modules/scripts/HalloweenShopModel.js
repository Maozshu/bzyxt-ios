HalloweenShopModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7ecfc8BcX5MUKqJwyoT4sCg", "HalloweenShopModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.HalloweenShopModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../core/ui/mgrs/PopUpMgr"), r = t("../gui/uicomponents/Alert"), a = t("../net/HttpConst"), s = t("../gameconfigs/LangMgr"), l = t("../net/NetMgr"), c = t("../mgrs/BundleMgr"), p = t("../mgrs/LayerMgr"), h = t("../gameconfigs/CFMgr"), u = t("../utils/EvName"), f = t("../gameconfigs/AppData"), d = function() {
function t() {
this.npcID = 0;
this.curItemObj = [];
this.curItemId = 0;
}
t.prototype.init = function() {
this.npcID = 0;
i.MessageCenter.on(a.HttpConst.GET_HLEX_CHANGESHOP, this.onGetExchangeData, this);
i.MessageCenter.on(a.HttpConst.GET_HLEX_CHANGEITEMDATA, this.onGetExchangeItemsData, this);
i.MessageCenter.on(a.HttpConst.EXCHANGE_HLEX_CHANGEITEM, this.onBuyExchangeData, this);
};
t.prototype.onGetExchangeData = function(t, e) {
var o = this;
if (1 == e.eRet && e.hasOwnProperty("shopObj") && !cc.js.isEmptyObject(e.shopObj)) c.default.prefabs.load("homeSim/InnManage/InnExchangeShop", cc.Prefab, function(t, i) {
var r = cc.instantiate(i);
r.addComponent("HalloweenChangeShop").setDatas(e.shopObj, o.npcID);
n.PopUpMgr.addPopUp(r, p.LayerMgr.popUpLayer);
}); else {
this.npcID = 0;
r.default.show(s.getText(1093));
}
};
t.prototype.onGetExchangeItemsData = function(t, e) {
if (1 == e.eRet) {
var o = this;
c.default.prefabs.load("comUI/tanchuang/SelectItem", cc.Prefab, function(t, i) {
var r = cc.instantiate(i);
n.PopUpMgr.addPopUp(r, p.LayerMgr.popUpLayer, 1, !0);
r.addComponent("ExchangeBuyUI").setDatas(o.curItemObj, e.limit, 1);
});
}
};
t.prototype.onBuyExchangeData = function(t, e) {
if (1 == e.eRet) {
i.MessageCenter.dispatch(u.EvName.EXCHANGE_ITEM_SHOP);
i.MessageCenter.dispatch(u.EvName.EXCHANFE_JETTON);
i.MessageCenter.dispatch(u.EvName.HALLOWEEN_EXCHANGE_SHOP_EVENT);
i.MessageCenter.dispatch(u.EvName.WARM_UP_REFRESH_TICKET);
var o = h.getItem(e.itemID, "item"), n = s.getText(123);
"en" == f.lang && (n += " ");
r.default.show(n + s.getText(o.Name) + "x" + e.itemNum);
} else 3 == e.eRet && r.default.show(s.getText(1455));
};
t.prototype.reqExchangeItemDatas = function(t) {
this.npcID = t;
l.NetMgr.http.sendReqWithMask(a.HttpConst.GET_HLEX_CHANGESHOP, {
npcid: t
});
};
t.prototype.reqGetExchangeItem = function(t) {
this.curItemObj = t;
l.NetMgr.http.sendReqWithMask(a.HttpConst.GET_HLEX_CHANGEITEMDATA, {
itemID: t[0]
});
};
t.prototype.reqExchangeItem = function(t, e) {
this.curItemId = t;
l.NetMgr.http.sendReqWithMask(a.HttpConst.EXCHANGE_HLEX_CHANGEITEM, {
npcid: this.npcID,
itemID: t,
itemNum: e
});
};
t.prototype.getNpcType = function() {
var t = h.getItem(this.npcID, "npc");
return t ? t.Type : 0;
};
return t;
}();
o.HalloweenShopModel = new d();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/AppData": "AppData",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName"
} ],