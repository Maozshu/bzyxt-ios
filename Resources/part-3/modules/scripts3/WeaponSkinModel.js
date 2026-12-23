WeaponSkinModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "fd003x4Ra9N+K23fFsJmEag", "WeaponSkinModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.WeaponSkinModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/core/ui/mgrs/PopUpMgr"), n = t("../../scripts/gui/uicomponents/Alert"), r = t("../../scripts/mgrs/BundleMgr"), a = t("../../scripts/mgrs/LayerMgr"), c = t("../../scripts/models/StoreModel"), p = t("../../scripts/models/vos/RoleBaseInfo"), l = t("../../scripts/net/NetMgr"), h = t("../../scripts/utils/EvName"), u = t("../net3/HttpConst3"), d = t("../utils3/EvName3"), g = t("../../scripts/gameconfigs/LangMgr"), m = t("../../scripts/models/InventoryModel"), f = t("../../scripts/models/UserModel"), y = t("../../scripts/battlesystem/Equipment"), v = function() {
function t() {
this.skinData = {};
this.curSelectIdx = -1;
this.weaponID = 0;
this.skinShopAllData = {};
}
t.prototype.init = function() {
i.MessageCenter.on(u.HttpConst3.GETWEAPONSKINDATA, this.onGetWeaponData, this);
i.MessageCenter.on(u.HttpConst3.UNLOCK_WEAPONSKIN, this.onUnLockWeapon, this);
i.MessageCenter.on(u.HttpConst3.EQUIPWEAPONSKIN, this.onEquipWeapon, this);
i.MessageCenter.on(u.HttpConst3.CLEAR_WEAPON_SKIN, this.onReverWeapon, this);
};
t.prototype.reqGetWeaponSkin = function() {
l.NetMgr.http.sendRequest(u.HttpConst3.GETWEAPONSKINDATA);
};
t.prototype.reqOpenWeaponSkin = function(t, e) {
this.curSelectIdx = e;
l.NetMgr.http.sendRequest(u.HttpConst3.UNLOCK_WEAPONSKIN, {
skinId: t
});
};
t.prototype.reqEquipWeaponSkin = function(t, e) {
this.weaponID = t;
l.NetMgr.http.sendRequest(u.HttpConst3.EQUIPWEAPONSKIN, {
skinId: e,
equipId: t
});
};
t.prototype.reqReverWeaponSkin = function(t) {
this.weaponID = t;
l.NetMgr.http.sendRequest(u.HttpConst3.CLEAR_WEAPON_SKIN, {
equipId: t
});
};
t.prototype.onReverWeapon = function(t, e) {
if (1 == e.eRet) {
if (e.hasOwnProperty("replaceWeapon")) {
var o = e.replaceWeapon;
f.UserModel.entity.putOffEquipment(1);
var s = m.InventoryModel.getEquipmentInfo(o);
if (s) {
var n = {
id: s.id,
type: s.type,
itemID: s.itemID,
attrs: s.attrs,
numAttr: s.numAttr,
crystalIds: s.crystalIds
};
f.UserModel.entity.putOnEquipment(new y(n, 0), 1);
i.MessageCenter.dispatch(h.EvName.UPDATE_PLAYER_EVENT);
}
}
var r = m.InventoryModel.getEquipmentInfo(e.equipId);
i.MessageCenter.dispatch(d.EvName3.EQIP_WEAPON_SKIN_REVER, r);
var a = p.RoleBaseInfo.equipments[1];
a && a == e.equipId && i.MessageCenter.dispatch(h.EvName.UPDATE_PLAYER_EVENT);
}
};
t.prototype.onGetWeaponData = function(t, e) {
if (1 == e.eRet) {
this.skinData = e.weaponSkins;
this.skinShopAllData = {};
for (var o = 0; o < e.weaponSkinShows.length; o++) {
var i = e.weaponSkinShows[o];
Array.isArray(i) ? this.skinShopAllData[i[0]] = i[1] : this.skinShopAllData[i] = 0;
}
cc.log("-------获取武器外观数据成功---------");
r.default.prefabs.load("weaponAppearanceUI/WAppearanceUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
i.addComponent("WeapAppearanUI").setData(e.weaponSkins);
s.PopUpMgr.addPopUp(i, a.LayerMgr.popUpLayer);
});
}
};
t.prototype.onUnLockWeapon = function(t, e) {
if (1 == e.eRet) {
this.skinData = e.weaponSkins;
i.MessageCenter.dispatch(d.EvName3.UNLOCK_WEAPON_SKIN, this.curSelectIdx);
} else 5 == e.eRet ? n.default.show(g.getText(3589)) : 6 == e.eRet ? c.StoreModel.openChargeList() : 7 == e.eRet && c.StoreModel.openChargeYuanbaoUI();
};
t.prototype.onEquipWeapon = function(t, e) {
if (1 == e.eRet) {
var o = p.RoleBaseInfo.equipments[1];
if (o && e.hasOwnProperty("replaceWeapon")) {
f.UserModel.entity.putOffEquipment(1);
p.RoleBaseInfo.putOnEquipment(1, null);
i.MessageCenter.dispatch(h.EvName.UPDATE_PLAYER_EVENT);
} else o && o == this.weaponID && i.MessageCenter.dispatch(h.EvName.UPDATE_PLAYER_EVENT);
i.MessageCenter.dispatch(d.EvName3.EQIP_WEAPON_SKIN_FINISH);
} else 7 == e.eRet ? n.default.show(g.getText(6016283)) : 8 == e.eRet ? n.default.show(g.getText(3589)) : 9 == e.eRet ? c.StoreModel.openChargeList() : 10 == e.eRet && c.StoreModel.openChargeYuanbaoUI();
};
t.prototype.destroy = function() {
this.skinShopAllData = {};
};
return t;
}();
o.WeaponSkinModel = new v();
cc._RF.pop();
}, {
"../../scripts/battlesystem/Equipment": void 0,
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/BundleMgr": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/models/InventoryModel": void 0,
"../../scripts/models/StoreModel": void 0,
"../../scripts/models/UserModel": void 0,
"../../scripts/models/vos/RoleBaseInfo": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0,
"../net3/HttpConst3": "HttpConst3",
"../utils3/EvName3": "EvName3"
} ],