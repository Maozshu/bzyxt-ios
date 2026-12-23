UpgradeEquipModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "52701m/T41Aqrk4nTztXgvU", "UpgradeEquipModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.UpgradeEquipModel = void 0;
var i = t("../gameconfigs/LangMgr"), n = t("../gameconfigs/CFMgr"), r = t("../core/events/MessageCenter"), a = t("../gui/uicomponents/Alert"), s = t("../net/HttpConst"), l = t("../utils/EvName"), c = t("./InhertEquipModel"), p = t("./InventoryModel"), h = t("./StoreModel"), u = t("./vos/RoleBaseInfo"), f = t("../net/NetMgr"), d = function() {
function t() {}
t.prototype.init = function() {
r.MessageCenter.on(s.HttpConst.REQ_EQUIP_UPGRADE, function(t, e) {
switch (e.eRet) {
case 1:
if (e.hasOwnProperty("playerEquip")) {
var o = Object.getOwnPropertyNames(e.playerEquip);
p.InventoryModel.updateEquipItem(e.playerEquip[o[0]], parseInt(o[0]));
e.hasOwnProperty("equipInherit") && c.InhertEquipModel.updateInhertEquipData(e.equipInherit, parseInt(o[0]));
}
r.MessageCenter.dispatch(l.EvName.UPGRADE_EQUIP_SUCCESS);
break;

case 2:
case 3:
case 4:
case 5:
case 6:
case 7:
case 8:
break;

case 9:
a.default.show(i.getText("4844"));
break;

case 10:
a.default.show(i.getText(535), [ {
flag: 0,
name: i.getText(10839)
}, {
flag: 1,
name: i.getText(10840)
} ], function(t) {
0 == t && h.StoreModel.reqStoreList({
type: 2
});
}, "", !1);
}
}, this);
r.MessageCenter.on(s.HttpConst.EUIQP_SUITS_UPGRADE, function(t, e) {
switch (e.eRet) {
case 1:
if (e.hasOwnProperty("playerEquip")) {
var o = Object.getOwnPropertyNames(e.playerEquip);
p.InventoryModel.updateEquipItem(e.playerEquip[o[0]], parseInt(o[0]));
e.hasOwnProperty("equipInherit") && c.InhertEquipModel.updateInhertEquipData(e.equipInherit, parseInt(o[0]));
}
r.MessageCenter.dispatch(l.EvName.UPGRADE_EQUIP_SUCCESS);
break;

case 2:
case 3:
case 4:
break;

case 5:
a.default.show(i.getText(535), [ {
flag: 0,
name: i.getText(10839)
}, {
flag: 1,
name: i.getText(10840)
} ], function(t) {
0 == t && h.StoreModel.reqStoreList({
type: 2
});
}, "", !1);
break;

case 6:
break;

case 7:
a.default.show(i.getText("4844"));
}
}, this);
};
t.prototype.getSType2Bonus = function(t) {
var e = {};
for (var o in t) {
var i = t[o], n = parseInt(o);
switch (i) {
case 19:
e[n] = [ n, this.getFluctdBonusVByType(i) ];
break;

default:
e[n] = this.getFluctdBonusVByType(i);
}
}
return e;
};
t.prototype.getCommonBonus = function(t) {
var e = {};
for (var o in t) {
var i = t[o], n = parseInt(o);
switch (i) {
case 19:
e[n] = [ n, this.getCommonBonusVByType(i) ];
break;

default:
e[n] = this.getCommonBonusVByType(i);
}
}
return e;
};
t.prototype.getCommonBonusVByType = function(t) {
return parseInt(t);
};
t.prototype.getFluctdBonusVByType = function(t) {
return this.getRdAttrType(t);
};
t.prototype.getRdAttrType = function(t) {
switch (t = parseInt(t)) {
case 9:
case 10:
case 11:
return 8;

case 12:
case 13:
case 14:
case 15:
case 16:
case 17:
return 9;

case 18:
return 10;

case 19:
return 11;

default:
return t;
}
};
t.prototype.getBaseRdAttrType = function() {};
t.prototype.getEquipOtherRandAtt = function(t) {
var e = {}, o = n.getItem(t.itemId, "item"), i = "B";
4 == t.numAttr ? i = "A" : 5 == t.numAttr && (i = "S");
var r = n.getItem(o.EquipType, "equip_random"), a = n.getItem(i, "equip_random"), s = {}, l = r.Atk * a.Atk, c = r.Def * a.Def, p = r.BreakDef * a.BreakDef, h = r.HP * a.HP, u = r.Hit * a.Hit, f = r.Dodge * a.Dodge, d = r.Wearable * a.Wearable, g = r.PrimaryAttr * a.PrimaryAttr, m = r.WeaponCoe * a.WeaponCoe, y = r.InterDamRes * a.InterDamRes, v = r.SkillLv * a.SkillLv, _ = r.SkillPassive * a.SkillPassive;
l > 0 && (s[1] = !0);
c > 0 && (s[2] = !0);
p > 0 && (s[3] = !0);
h > 0 && (s[4] = !0);
u > 0 && (s[5] = !0);
f > 0 && (s[6] = !0);
d > 0 && (s[7] = !0);
g > 0 && (s[8] = !0);
m > 0 && (s[9] = !0);
y > 0 && (s[10] = !0);
v > 0 && (s[11] = !0);
_ > 0 && (s[12] = !0);
for (var S in s) s[S] && (e[S] = S);
return e;
};
t.prototype.requestUpgradeEquip = function(t, e) {
var o = {
roleID: u.RoleBaseInfo.roleID,
id: t,
attrTypes: e
};
cc.log("data", o);
f.NetMgr.http.sendRequest(s.HttpConst.REQ_EQUIP_UPGRADE, o);
};
t.prototype.requestEquipSuitsUpgrade = function(t) {
var e = {
roleID: u.RoleBaseInfo.roleID,
id: t
};
cc.log("data", e);
f.NetMgr.http.sendRequest(s.HttpConst.EUIQP_SUITS_UPGRADE, e);
};
return t;
}();
o.UpgradeEquipModel = new d();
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
"./InventoryModel": "InventoryModel",
"./StoreModel": "StoreModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],