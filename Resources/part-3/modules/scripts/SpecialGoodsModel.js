SpecialGoodsModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ea770Lhp61NNaLzJMouPlV6", "SpecialGoodsModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SpecialGoodsModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../net/HttpConst"), r = t("../net/NetMgr"), a = t("../utils/EvName"), s = function() {
function t() {}
t.prototype.init = function() {
i.MessageCenter.on(n.HttpConst.GET_SPGOODS_LIST, function(t, e) {
i.MessageCenter.dispatch(a.EvName.ON_GET_SPECIAL_GOODS, e);
}, this);
i.MessageCenter.on(n.HttpConst.BUY_SPECIAL_GOODS, function(t, e) {
i.MessageCenter.dispatch(a.EvName.REFRESH_SP_SHOP, e);
}, this);
};
t.prototype.reqGetSpGoods = function(t) {
var e = {
npcid: t
};
r.NetMgr.http.sendRequest(n.HttpConst.GET_SPGOODS_LIST, e);
};
t.prototype.reqBuy = function(t, e, o) {
var i = {
npcid: t,
itemID: e,
itemNum: o
};
r.NetMgr.http.sendRequest(n.HttpConst.BUY_SPECIAL_GOODS, i);
};
return t;
}();
o.SpecialGoodsModel = new s();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName"
} ],