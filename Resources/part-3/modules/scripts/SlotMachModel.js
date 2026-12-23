SlotMachModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4c005iAcnVDcaA+KeA0byls", "SlotMachModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SlotMachModel = void 0;
var i = t("../gameconfigs/LangMgr"), n = t("../core/events/MessageCenter"), r = t("../gui/uicomponents/Alert"), a = t("../net/HttpConst"), s = t("../net/NetMgr"), l = t("../utils/EvName"), c = t("../mgrs/BundleMgr"), p = t("../core/ui/mgrs/PopUpMgr"), h = t("../mgrs/LayerMgr"), u = function() {
function t() {
this.currentNPC = 0;
this.useTime = 0;
}
t.prototype.init = function() {
n.MessageCenter.on(a.HttpConst.REQ_INSERT_COINS, function(t, e) {
1 == e.eRet || 5 == e.eRet || (4 == e.eRet ? r.default.show(i.getText(1455)) : 6 == e.eRet && r.default.show(i.getText(4283)));
n.MessageCenter.dispatch(l.EvName.ON_GET_SLOT_RESULT, e);
}, this);
n.MessageCenter.on(a.HttpConst.OPEN_TIGER, function(t, e) {
o.SlotMachModel.useTime = e.hasOwnProperty("num") ? e.num : 0;
c.default.prefabs.load("fuben/TigerMachine", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
p.PopUpMgr.addPopUp(o, h.LayerMgr.popUpLayer);
o.addComponent("TigerMachine").setData(0);
});
}, this);
n.MessageCenter.on(a.HttpConst.CLEAEING_TIGER, function(t, e) {
1 == e.eRet && (o.SlotMachModel.useTime = 0);
}, this);
};
t.prototype.reqInsertCoins = function(t) {
s.NetMgr.http.sendRequest(a.HttpConst.REQ_INSERT_COINS, {
NPCid: t
});
};
t.prototype.reqOpenTiger = function() {
s.NetMgr.http.sendRequest(a.HttpConst.OPEN_TIGER);
};
t.prototype.reqCleanTiger = function() {};
return t;
}();
o.SlotMachModel = new u();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName"
} ],