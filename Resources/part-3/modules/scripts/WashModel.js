WashModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "706a5juWhFBR4BksB9YnBKu", "WashModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.WashModel = void 0;
var i = t("../gameconfigs/LangMgr"), n = t("../core/events/MessageCenter"), r = t("../net/HttpConst"), a = t("../utils/EvName"), s = t("../gui/uicomponents/Alert"), l = t("./vos/RoleBaseInfo"), c = t("../net/NetMgr"), p = t("./MarryModel"), h = t("./UserModel"), u = t("./JinmaiModel"), f = t("../models/StoreModel"), d = t("../mgrs/BundleMgr"), g = t("../core/ui/mgrs/PopUpMgr"), m = t("../mgrs/LayerMgr"), y = t("./RoleOtherInfo"), v = function() {
function t() {
this.upgradeObj = {};
}
t.prototype.init = function() {
var t = this;
this.upgradeObj = {};
n.MessageCenter.on(r.HttpConst.WASH_MEDICINE, this.onWashMedicneBackCall, this);
n.MessageCenter.on(r.HttpConst.REQ_CHANGEBLOOD, function(e, o) {
if (1 == o.eRet) {
n.MessageCenter.dispatch(a.EvName.CHANGE_BLOOD_SUCCESS);
t.showUpgradeCartoon(1);
} else 2 == o.eRet ? s.default.show(i.getText(1064)) : 3 == o.eRet && f.StoreModel.openChargeList();
}, this);
n.MessageCenter.on(r.HttpConst.ADD_CHANGE_BLOOD, function(e, o) {
if (1 == o.eRet) {
n.MessageCenter.dispatch(a.EvName.CHANGE_BLOOD_SUCCESS);
t.showUpgradeCartoon(1);
} else 2 == o.eRet ? s.default.show(i.getText(1064)) : 3 == o.eRet && f.StoreModel.openChargeList();
}, this);
n.MessageCenter.on(r.HttpConst.WASH_ADDITION, function(t, e) {
if (1 == e.eRet) {
var o = p.MarryModel.cycleData, i = l.RoleBaseInfo.armStrong, r = l.RoleBaseInfo.shenFa, c = l.RoleBaseInfo.bone, v = l.RoleBaseInfo.understanding;
e.hasOwnProperty("bloodArr") && (p.MarryModel.cycleData[8] = e.bloodArr);
e.hasOwnProperty("maxWuxin") && (p.MarryModel.maxWuxin = e.maxWuxin);
for (var _ in h.UserModel.entity.equipments) h.UserModel.entity.equipments[_] && (l.RoleBaseInfo.equipments[_] = h.UserModel.entity.equipments[_].id);
y.RoleOtherInfo.setAllHpAndMp2();
h.UserModel.setupEntity();
if (o.length >= 5) {
h.UserModel.entity.strength.baseValue = i + e.bloodArr[0] + o[7][0];
h.UserModel.entity.shenfa.baseValue = r + e.bloodArr[1] + o[7][1];
h.UserModel.entity.gengu.baseValue = c + e.bloodArr[2] + o[7][2];
h.UserModel.entity.perception.baseValue = v + e.bloodArr[3] + o[7][3];
}
u.JinmaiModel.parseMeridianInfo(u.JinmaiModel.acupoint2Lv);
h.UserModel.entity.hp.init();
h.UserModel.entity.mp.init();
h.UserModel.entity.hp.limit = l.RoleBaseInfo.hpLimit;
h.UserModel.entity.hp.remaining = l.RoleBaseInfo.hpRemaining;
h.UserModel.entity.mp.remaining = l.RoleBaseInfo.mpRemaining;
n.MessageCenter.dispatch(a.EvName.CHANGE_ADDTION_SUCCESS, e);
} else 3 == e.eRet ? f.StoreModel.openChargeList() : 4 == e.eRet ? d.default.prefabs.load("marrySystem/ChildWashUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
i.addComponent("SetWashUI").setData(e.attrList);
g.PopUpMgr.addPopUp(i, m.LayerMgr.popUpLayer);
}) : 6 == e.eRet ? s.default.show("等级未达到要求无法洗髓") : 7 == e.eRet && s.default.show("上一世无附加属性无法洗髓");
});
};
t.prototype.showUpgradeCartoon = function(t) {
d.default.prefabs.load("uispineAct/UpgradeActionUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.getComponent("UpgradeActionUI").setData(t);
g.PopUpMgr.addPopUp(i, m.LayerMgr.popUpLayer);
});
};
t.prototype.requireWash = function(t, e, o) {
for (var i = [], n = [], a = 1; a < e.length; a++) i.push(e[a]);
for (var s = 1; s < o.length; s++) n.push(o[s]);
var p = {
roleID: l.RoleBaseInfo.roleID,
armStrong: t[1] - 10,
shenFa: t[2] - 10,
bone: t[3] - 10,
understanding: t[4] - 10,
addArr: i,
fosterArr: n
};
c.NetMgr.http.sendRequest(r.HttpConst.WASH_MEDICINE, p);
};
t.prototype.onWashMedicneBackCall = function(t, e) {
if (1 == e.eRet) {
l.RoleBaseInfo.baseArmStrong = e.armStrong;
l.RoleBaseInfo.baseShenFa = e.shenFa;
l.RoleBaseInfo.baseBone = e.bone;
l.RoleBaseInfo.baseUnderstanding = e.understanding;
l.RoleBaseInfo.armStrong = e.armStrong;
l.RoleBaseInfo.shenFa = e.shenFa;
l.RoleBaseInfo.bone = e.bone;
l.RoleBaseInfo.understanding = e.understanding;
e.hasOwnProperty("bloodArr") && (p.MarryModel.cycleData[8] = e.bloodArr);
e.hasOwnProperty("fosterArr") && (p.MarryModel.cycleData[7] = e.fosterArr);
e.hasOwnProperty("maxWuxin") && (p.MarryModel.maxWuxin = e.maxWuxin);
var o = p.MarryModel.cycleData;
for (var n in h.UserModel.entity.equipments) h.UserModel.entity.equipments[n] && (l.RoleBaseInfo.equipments[n] = h.UserModel.entity.equipments[n].id);
y.RoleOtherInfo.setAllHpAndMp2();
h.UserModel.setupEntity();
if (o.length >= 5) {
h.UserModel.entity.strength.baseValue = e.armStrong + o[7][0] + o[8][0];
h.UserModel.entity.shenfa.baseValue = e.shenFa + o[7][1] + o[8][1];
h.UserModel.entity.gengu.baseValue = e.bone + o[7][2] + o[8][2];
h.UserModel.entity.perception.baseValue = e.understanding + o[7][3] + o[8][3];
}
u.JinmaiModel.parseMeridianInfo(u.JinmaiModel.acupoint2Lv);
h.UserModel.entity.hp.init();
h.UserModel.entity.mp.init();
h.UserModel.entity.hp.limit = l.RoleBaseInfo.hpLimit;
h.UserModel.entity.hp.remaining = l.RoleBaseInfo.hpRemaining;
h.UserModel.entity.mp.remaining = l.RoleBaseInfo.mpRemaining;
l.RoleBaseInfo.gold = e.curGold;
l.RoleBaseInfo.washTime = e.washTimes;
this.showUpgradeCartoon(0);
} else 2 == e.eRet ? f.StoreModel.openChargeList() : s.default.show(i.getText("910"));
};
t.prototype.reqUpgrade = function(t, e) {
var o = {
cID: t
};
0 == e ? c.NetMgr.http.sendRequest(r.HttpConst.REQ_CHANGEBLOOD, o) : c.NetMgr.http.sendRequest(r.HttpConst.ADD_CHANGE_BLOOD, o);
};
t.prototype.buyUpgrade = function(t, e) {
var o = this;
this.upgradeObj = t;
var n = e > 0 ? t.price2 : t.price, r = i.getText(1063).replace(/\[1\]/, n).replace(/\[2\]/, i.getText(t.name));
s.default.show(r, [ {
name: i.getText("332"),
flag: 0
}, {
name: i.getText("333"),
flag: 1
} ], function(i) {
0 == i && o.reqUpgrade(t.id, e);
});
};
t.prototype.reqWishAddtion = function(t) {
void 0 === t && (t = 0);
0 == t ? c.NetMgr.http.sendRequest(r.HttpConst.WASH_ADDITION) : c.NetMgr.http.sendRequest(r.HttpConst.WASH_ADDITION, {
attrID: t
});
};
return t;
}();
o.WashModel = new v();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../models/StoreModel": "StoreModel",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./JinmaiModel": "JinmaiModel",
"./MarryModel": "MarryModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./UserModel": "UserModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],