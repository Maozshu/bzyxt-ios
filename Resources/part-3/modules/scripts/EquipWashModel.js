EquipWashModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a670bx9jfRNiKcShvLuBqhd", "EquipWashModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.EquipWashModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../net/HttpConst"), r = t("../utils/EvName"), a = t("../gui/uicomponents/Alert"), s = t("../gameconfigs/LangMgr"), l = t("./StoreModel"), c = t("../net/NetMgr"), p = t("../gameconfigs/CFMgr"), h = function() {
function t() {}
t.prototype.init = function() {
i.MessageCenter.on(n.HttpConst.GET_WASH_EQUIP, function(t, e) {
1 == e.eRet && e.hasOwnProperty("equipObj") && i.MessageCenter.dispatch(r.EvName.GET_WASH_EQUIP, e.equipObj);
}, this);
i.MessageCenter.on(n.HttpConst.EQUIP_WASH, function(t, e) {
if (1 == e.eRet) {
var o = {
itemId: e.itemID,
newAtt: e.newAtt,
addArr: e.addArr
};
i.MessageCenter.dispatch(r.EvName.EQUIP_WASH_EVENT, o);
a.default.show(s.getText(1259));
} else 8 == e.eRet ? a.default.show(s.getText(1261)) : 9 == e.eRet && l.StoreModel.openChargeList();
}, this);
i.MessageCenter.on(n.HttpConst.CHANGE_PROPERTY, function(t, e) {
1 == e.eRet && i.MessageCenter.dispatch(r.EvName.EQUIP_UPDATE_WASH_EVENT);
}, this);
};
t.prototype.reqGetWashEquipData = function() {
c.NetMgr.http.sendRequest(n.HttpConst.GET_WASH_EQUIP, {});
};
t.prototype.reqEquipWash = function(t, e, o, i, r) {
void 0 === r && (r = 0);
var a = {
itemID: t,
type: e,
lockArr: o,
flag: i,
skillId: r
};
c.NetMgr.http.sendRequest(n.HttpConst.EQUIP_WASH, a);
};
t.prototype.reqChangeEquip = function(t) {
c.NetMgr.http.sendRequest(n.HttpConst.CHANGE_PROPERTY, {
itemID: t
});
};
t.prototype.calculationNeedEssence = function(t, e, o, i) {
var n;
n = 1 == p.getItem(t, "item").EquipType ? p.getConstByID(83) : p.getConstByID(84);
var r = p.getItem({
3: "b",
4: "a",
5: "s"
}[o], "luckywash").a;
return Math.ceil(n * (e + r * (i - 1)));
};
t.prototype.calculationNeedGold = function(t, e, o, i) {
var n;
n = 1 == p.getItem(t, "item").EquipType ? p.getConstByID(83) : p.getConstByID(84);
var r = p.getItem({
3: "b",
4: "a",
5: "s"
}[o], "luckywash").b;
return Math.ceil(n * (e + r * (i - 1)));
};
return t;
}();
o.EquipWashModel = new h();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./StoreModel": "StoreModel"
} ],