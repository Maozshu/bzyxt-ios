ExchangeModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4e7df7td0hKP5a28+QmBf9T", "ExchangeModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ExchangeModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../net/HttpConst"), r = t("../utils/EvName"), a = t("../mgrs/BundleMgr"), s = t("../core/ui/mgrs/PopUpMgr"), l = t("../mgrs/LayerMgr"), c = t("../gui/uicomponents/Alert"), p = t("../gameconfigs/LangMgr"), h = t("../gameconfigs/CFMgr"), u = t("../net/NetMgr"), f = function() {
function t() {
this.curItemObj = [];
this.exchangeId = 0;
}
t.prototype.init = function() {
this.curItemObj = [];
this.exchangeId = 0;
var t = this;
i.MessageCenter.on(n.HttpConst.GET_CHANGE_SHOP, function(t, e) {
1 == e.eRet && i.MessageCenter.dispatch(r.EvName.EXCHANGE_SHOP_DATA, e.shopObj);
}, this);
i.MessageCenter.on(n.HttpConst.GET_ITEM_DATA, function(e, o) {
if (1 == o.eRet) {
var i = 0;
o.hasOwnProperty("limittype") && (i = o.limittype);
a.default.prefabs.load("comUI/tanchuang/SelectItem", cc.Prefab, function(e, n) {
var r = cc.instantiate(n);
s.PopUpMgr.addPopUp(r, l.LayerMgr.popUpLayer, 1, !0);
r.addComponent("ExchangeBuyUI").setDatas(t.curItemObj, o.limit, 0, i);
});
}
}, this);
i.MessageCenter.on(n.HttpConst.EXCHANGE_ITEM, function(t, e) {
if (1 == e.eRet) {
i.MessageCenter.dispatch(r.EvName.EXCHANGE_ITEM_SHOP);
i.MessageCenter.dispatch(r.EvName.EXCHANGE_UPDATE_SHOP, e.itemID);
var o = h.getItem(e.itemID, "item");
c.default.show(p.getText(123) + p.getText(o.Name) + "x" + e.itemNum);
}
}, this);
};
t.prototype.reqExchangeItemData = function(t) {
this.exchangeId = t;
u.NetMgr.http.sendRequest(n.HttpConst.GET_CHANGE_SHOP, {
npcid: t
});
};
t.prototype.reqExchangeLimit = function(t) {
this.curItemObj = t;
u.NetMgr.http.sendRequest(n.HttpConst.GET_ITEM_DATA, {
itemID: t[0]
});
};
t.prototype.reqExchangeBuy = function(t, e) {
u.NetMgr.http.sendRequest(n.HttpConst.EXCHANGE_ITEM, {
itemID: t,
itemNum: e,
npcid: this.exchangeId
});
};
t.prototype.reqGardenExchange = function() {
u.NetMgr.http.sendRequest(n.HttpConst.GET_GARDEN_SHOP, {});
};
return t;
}();
o.ExchangeModel = new f();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName"
} ],