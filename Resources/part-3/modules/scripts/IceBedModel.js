IceBedModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9489d04GzBE9KI8VuWG3jD8", "IceBedModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.IceBedModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../net/HttpConst"), r = t("./MarryModel"), a = t("../gui/uicomponents/Alert"), s = t("../gameconfigs/LangMgr"), l = t("../gameconfigs/CFMgr"), c = t("../utils/EvName"), p = t("./StoreModel"), h = t("./InhertEquipModel"), u = t("../net/NetMgr"), f = t("./vos/RoleBaseInfo"), d = function() {
function t() {
this.useIceBed = 0;
this.popingItem = 0;
this.useIceBed = 0;
}
t.prototype.init = function() {
var t = this;
i.MessageCenter.on(n.HttpConst.UPGRADE_BED, function(t, e) {
if (1 == e.eRet) {
r.MarryModel.bedLevel = e.bedLevel;
a.default.show(s.getText("1208"));
i.MessageCenter.dispatch(c.EvName.UPGRADE_BED_EVENT);
} else 2 == e.eRet ? p.StoreModel.openChargeList() : 3 == e.eRet && a.default.show(s.getText("1213"));
}, this);
i.MessageCenter.on(n.HttpConst.UPGRADE_STORAGE, function(t, e) {
if (1 == e.eRet) {
r.MarryModel.storageLevel = e.level;
a.default.show(s.getText(1196));
i.MessageCenter.dispatch(c.EvName.UPGRADE_STORAGE_EVENT);
} else 2 == e.eRet ? p.StoreModel.openChargeList() : 3 == e.eRet && a.default.show(s.getText("1213"));
}, this);
i.MessageCenter.on(n.HttpConst.PUSH_EQUIP_STORAGE, function(t, e) {
if (1 == e.eRet) {
h.InhertEquipModel.allInhertEquips = r.MarryModel.tempInhertEquips;
r.MarryModel.tempInhertEquips = {};
var o = r.MarryModel.parseStorageEq(e.ItemID, e.storageItem);
o.num = e.ItemNum;
var n = r.MarryModel.storageEquip;
n.hasOwnProperty(e.ItemID) ? n[e.ItemID].num = n[e.ItemID].num + o.num : r.MarryModel.storageEquip[e.ItemID] = o;
var l = f.RoleBaseInfo.itemSort.indexOf(e.ItemID);
l >= 0 && f.RoleBaseInfo.itemSort.splice(l, 1);
i.MessageCenter.dispatch(c.EvName.CONTROLE_EQUIP_EVENT, e);
} else 4 == e.eRet ? a.default.show(s.getText(1222)) : 6 == e.eRet ? a.default.show(s.getText(5033)) : 10 == e.eRet ? cc.log("获取装备锁定数据出错") : 11 == e.eRet && a.default.show(s.getText(8156));
}, this);
i.MessageCenter.on(n.HttpConst.POP_EQUIP_STORAGE, function(e, o) {
if (1 == o.eRet) {
h.InhertEquipModel.allInhertEquips = r.MarryModel.tempInhertEquips;
r.MarryModel.tempInhertEquips = {};
var n = r.MarryModel.storageEquip;
n.hasOwnProperty(o.ItemID) && (n[o.ItemID].num == o.ItemNum ? delete n[o.ItemID] : n[o.ItemID].num = n[o.ItemID].num - o.ItemNum);
i.MessageCenter.dispatch(c.EvName.CONTROLE_EQUIP_EVENT, o);
} else 3 == o.eRet && a.default.show(s.getText(1221));
t.popingItem = 0;
}, this);
};
t.prototype.sendUpgradeBed = function() {
u.NetMgr.http.sendRequest(n.HttpConst.UPGRADE_BED, {});
};
t.prototype.setIceBed = function(t) {
this.useIceBed = t;
};
t.prototype.getIceBed = function() {
return this.useIceBed;
};
t.prototype.getIceBedSp = function() {
if (0 == this.useIceBed) return 0;
var t = r.MarryModel.bedLevel;
if (0 == t) return 0;
var e = l.getItem(t, "bedlevel");
return parseInt(e.capacity);
};
t.prototype.getIceBedObj = function() {
var t = r.MarryModel.bedLevel;
return l.getItem(t, "bedlevel");
};
t.prototype.reqUpgradeStorage = function() {
u.NetMgr.http.sendRequest(n.HttpConst.UPGRADE_STORAGE, {});
};
t.prototype.reqPopEquip = function(t, e) {
this.popingItem = t;
u.NetMgr.http.sendRequest(n.HttpConst.POP_EQUIP_STORAGE, {
ItemID: t,
ItemNum: e
});
};
t.prototype.reqPushEquip = function(t, e) {
u.NetMgr.http.sendRequest(n.HttpConst.PUSH_EQUIP_STORAGE, {
ItemID: t,
ItemNum: e
});
};
t.prototype.destroy = function() {
this.useIceBed = 0;
};
return t;
}();
o.IceBedModel = new d();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./InhertEquipModel": "InhertEquipModel",
"./MarryModel": "MarryModel",
"./StoreModel": "StoreModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],