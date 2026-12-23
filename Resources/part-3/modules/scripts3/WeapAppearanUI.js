WeapAppearanUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "dfd9fcvRDNGyq5UDIN5CGRf", "WeapAppearanUI");
var i, s = this && this.__extends || (i = function(t, e) {
return (i = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
})(t, e);
}, function(t, e) {
i(t, e);
function o() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (o.prototype = e.prototype, new o());
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/mgrs/BundleMgr"), p = t("../../../scripts/mgrs/LayerMgr"), l = t("../../../scripts/models/RoleOtherInfo"), h = t("../../../scripts/models/UserModel"), u = t("../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../scripts/gameconfigs/CFMgr"), g = t("../../../scripts/core/events/MessageCenter"), m = t("../../utils3/EvName3"), f = t("../../../scripts/gui/uicomponents/Alert"), y = t("../../../scripts/gameconfigs/LangMgr"), v = t("../../model3/WeaponSkinModel"), _ = t("../../../scripts/models/InventoryModel"), M = t("../../../scripts/models/InhertEquipModel"), C = cc._decorator, I = C.ccclass, b = (C.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.playerPic = null;
e.playerFace = null;
e.bodyType = 0;
e.roleInfo = {};
e.roundNode = null;
e.silverLabel = null;
e.goldLabel = null;
e.baoLabel = null;
e.iconNode = null;
e.numLabel = null;
e.containerLayout = null;
e.playerAct = null;
e.content = null;
e.itemTemplate = null;
e.weaponSkinTableData = {};
e.weapType = 1;
e.toggleList = [];
e.curListData = [];
e.weaponTypeData = {
1: [],
2: [],
3: [],
4: [],
5: [],
6: []
};
e.curSelectSkinIdx = 0;
e.curSelectItemNode = null;
e.selectWeapData = {};
e.curWeaponSpr = null;
e.roleUIHalf = null;
e.curSkinIdx = -1;
e.reverSkinNode = null;
e.scrollView = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = this.getPathByNode("bgtNode/Button_back");
this.addButtonListen(e, this, this.onTapClose);
var o = this.getPathByNode("BG/bg2/selectButton");
this.addButtonListen(o, this, this.onTapSelectCallback);
var i = this.getPathByNode("BG/bg2/startButton");
this.addButtonListen(i, this, this.onTapStartCallback);
this.playerPic = this.getPathByNode("BG/bg2/playerNodeAll");
this.playerFace = this.getPathByNode("BG/bg2/playerNodehalf");
var s = this.getPathByNode("BG/bg2/NToggle");
this.addButtonListen(s, this, this.changeTapCallBack);
var n = this.getPathByNode("bgtNode/B_explain");
this.addButtonListen(n, this, this.onTipCallBack);
this.roundNode = this.getPathByNode("BG/bg2/circleButton");
this.iconNode = this.getPathByNode("BG/bg2/startButton/iconSprite");
this.silverLabel = this.getPathByNode("bgtNode/coinSprite/Label1").getComponent(cc.Label);
this.goldLabel = this.getPathByNode("bgtNode/goldSprite/Label2").getComponent(cc.Label);
this.baoLabel = this.getPathByNode("bgtNode/baoSprite/Label3").getComponent(cc.Label);
this.numLabel = this.getPathByNode("BG/bg2/startButton/iconSprite/NumLabel").getComponent(cc.Label);
this.addButtonListen(this.roundNode, this, this.onChangeDir);
this.containerLayout = this.getPathByNode("BG/bg2/NewScrollView/view/content/container");
this.content = this.getPathByNode("BG/bg2/NewScrollView/view/content");
this.itemTemplate = this.getPathByNode("BG/bg2/NewScrollView/view/content/container/toggle1");
this.itemTemplate.removeFromParent(!1);
this.scrollView = this.getPathByNode("BG/bg2/NewScrollView").getComponent(cc.ScrollView);
this.curWeaponSpr = this.getPathByNode("BG/bg2/bgSp/icon");
this.curWeaponSpr.active = !1;
this.weaponSkinTableData = d.getTable("weaponskin");
for (var r = 1; r <= 6; r++) {
var a = this.getPathByNode("BG/bg2/ToggleContainer/toggle" + r.toString());
this.addButtonListen(a, this, this.onTapToggle, r);
}
var c = v.WeaponSkinModel.skinShopAllData;
for (var p in c) {
var l = this.weaponSkinTableData[p];
l.cDTime = c[p];
this.weaponTypeData[l.WeaponType].push(l);
}
this.reverSkinNode = this.getPathByNode("BG/bg2/reverButton");
this.addButtonListen(this.reverSkinNode, this, this.onTapReverSkin);
};
e.prototype.onTapReverSkin = function() {
var t = this, e = y.getText(6016374).replace(/\[3\]/, this.selectWeapData.name);
c.default.prefabs.load("weaponAppearanceUI/WeapSkinRever", cc.Prefab, function(o, i) {
var s = cc.instantiate(i);
r.PopUpMgr.addPopUp(s, p.LayerMgr.popUpLayer, 1, !0);
s.addComponent("WeapSkinRever").setData(t.selectWeapData, "", e);
});
};
e.prototype.onTipCallBack = function() {
c.default.prefabs.load("weaponAppearanceUI/WeapSkinInfoUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("WeapSkinInfoUI");
r.PopUpMgr.addPopUp(o, p.LayerMgr.popUpLayer, 1, !0);
});
};
e.prototype.onTapToggle = function(t) {
var e = t.node.tag1;
if (this.weapType != e) {
this.weapType = e;
this.curSelectSkinIdx = 0;
this.showWeapSkinData(this.weapType);
this.showRoleDress();
this.setCurWeaponIcon(this.selectWeapData);
}
};
e.prototype.start = function() {
this.curSelectSkinIdx = 0;
this.roleInfo = l.RoleOtherInfo.getRoleCoatBaseData();
this.updateMoneyNum();
this.showWeapSkinData(this.weapType);
this.setBodyType();
};
e.prototype.addEventListeners = function() {
g.MessageCenter.on(m.EvName3.SELECT_WEAPON_SKIN, this.onSelectSkin, this);
g.MessageCenter.on(m.EvName3.SELECT_WEAPON_ICON, this.onSelectWeaponIcon, this);
g.MessageCenter.on(m.EvName3.UNLOCK_WEAPON_SKIN, this.onUnLockWeaponSkin, this);
g.MessageCenter.on(m.EvName3.EQIP_WEAPON_SKIN_FINISH, this.onWeaponSkinFinish, this);
g.MessageCenter.on(m.EvName3.EQIP_WEAPON_SKIN_REVER, this.onWeaponSkinRever, this);
};
e.prototype.removeEventListeners = function() {
g.MessageCenter.off(m.EvName3.SELECT_WEAPON_SKIN, this.onSelectSkin, this);
g.MessageCenter.off(m.EvName3.SELECT_WEAPON_ICON, this.onSelectWeaponIcon, this);
g.MessageCenter.off(m.EvName3.UNLOCK_WEAPON_SKIN, this.onUnLockWeaponSkin, this);
g.MessageCenter.off(m.EvName3.EQIP_WEAPON_SKIN_FINISH, this.onWeaponSkinFinish, this);
g.MessageCenter.off(m.EvName3.EQIP_WEAPON_SKIN_REVER, this.onWeaponSkinRever, this);
};
e.prototype.onWeaponSkinRever = function(t, e) {
this.selectWeapData.uID = e.id;
this.selectWeapData.weaponSkinId = e.weaponSkinId;
this.setCurWeaponIcon(this.selectWeapData);
};
e.prototype.onWeaponSkinFinish = function() {
this.updateMoneyNum();
this.selectWeapData = {};
this.curWeaponSpr.active = !1;
this.reverSkinNode.active = !1;
this.checkWeaponSkins();
f.default.show(y.getText("6016380"));
};
e.prototype.onUnLockWeaponSkin = function(t, e) {
this.toggleList[e].getComponent("WeaponSkinItem").showBuySuccess();
this.updateMoneyNum();
};
e.prototype.onSelectSkin = function(t, e) {
this.curSkinIdx = e;
this.curSelectItemNode.getComponent("WeaponSkinItem").setCurCheckState(!1);
this.curSelectItemNode = this.toggleList[e];
this.roleInfo.weaponskinId = this.weaponTypeData[this.weapType][e].id;
this.showCostMoneyUI(this.weaponTypeData[this.weapType][e]);
this.showRoleDress();
};
e.prototype.onSelectWeaponIcon = function(t, e) {
this.setCurWeaponIcon(e);
};
e.prototype.setCurWeaponIcon = function(t) {
if (t.hasOwnProperty("uID")) {
this.selectWeapData = t;
var e = t.itemId;
M.InhertEquipModel.allInhertEquips.hasOwnProperty(t.uID) && (e = M.InhertEquipModel.allInhertEquips[t.uID]);
if (t.hasOwnProperty("weaponSkinId") && t.weaponSkinId > 0) {
this.showCurWeaponSkinIcon(t.weaponSkinId);
this.reverSkinNode.active = !0;
} else {
this.changWeapons(e);
this.reverSkinNode.active = !1;
}
this.checkWeaponSkins();
}
};
e.prototype.checkWeaponSkins = function() {
for (var t = 0; t < this.toggleList.length; t++) {
var e = this.toggleList[t].getComponent("WeaponSkinItem"), o = e.getCurData();
this.selectWeapData.hasOwnProperty("weaponSkinId") && this.selectWeapData.weaponSkinId == o.id ? e.showCurTip(!0) : e.showCurTip(!1);
}
};
e.prototype.showRoleDress = function() {
0 == this.bodyType ? this.showPlayerAll() : this.roleUIHalf.getComponent("RoleDressUI").changWeapons(this.roleInfo.weaponskinId);
};
e.prototype.changWeapons = function(t) {
var e = d.getItem(t, "item");
this.showWeaponSkin(e);
};
e.prototype.showCurWeaponSkinIcon = function(t) {
var e = d.getItem(t, "weaponskin");
this.showWeaponSkin(e);
};
e.prototype.showWeaponSkin = function(t) {
var e = this;
if (t) {
var o = "6_0_1000_9";
t.equip > 0 && (o = "6_0_" + t.equip + "_9");
var i = "wuqi/" + o;
this.curWeaponSpr && this.setSpriteFrame(this.curWeaponSpr, i, !0, function() {
e.curWeaponSpr.active = !0;
}, cc.assetManager.getBundle("fashion"));
} else this.curWeaponSpr.active = !1;
};
e.prototype.setData = function(t) {
for (var e = [], o = 1; o < arguments.length; o++) e[o - 1] = arguments[o];
this.data = t;
cc.log("13");
};
e.prototype.onChangeDir = function() {
var t = this.playerAct.getComponent("FashionPlayer");
t.startActName = "stand_F" == t.startActName ? "stand_B" : "stand_F";
this.showPlayerAll();
};
e.prototype.showPlayerAll = function() {
var t = this.roleInfo, e = this.playerAct.getComponent("FashionPlayer"), o = {};
o.sex = t.sex;
o.coat = t.coat;
o.fashi = t.fashi;
o.equip = t.equip;
o.faceStr = t.faceStr;
o.head = t.head;
o.sexState = t.sexState;
o.backOrnament = t.backOrnament;
o.weaponskinId = t.weaponskinId;
e.changeModelPlayer(o, null);
};
e.prototype.updateMoneyNum = function() {
this.silverLabel.string = u.RoleBaseInfo.coins.toString();
this.goldLabel.string = u.RoleBaseInfo.gold.toString();
this.baoLabel.string = u.RoleBaseInfo.yuanbao.toString();
};
e.prototype.changeTapCallBack = function() {
0 == this.bodyType ? this.bodyType = 1 : this.bodyType = 0;
this.setBodyType();
};
e.prototype.onTapClose = function() {
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onTapSelectCallback = function() {
c.default.prefabs.load("weaponAppearanceUI/WeapSelectUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("WeapSelectUI");
r.PopUpMgr.addPopUp(o, p.LayerMgr.popUpLayer, 2, !0, 1);
});
};
e.prototype.onTapStartCallback = function() {
var t = this;
if (!(this.curSkinIdx < 0)) if (this.selectWeapData.hasOwnProperty("uID")) {
var e = this.weaponTypeData[this.weapType][this.curSkinIdx], o = this.selectWeapData.uID, i = this.selectWeapData.itemId;
M.InhertEquipModel.allInhertEquips.hasOwnProperty(o) && (i = M.InhertEquipModel.allInhertEquips[o]);
var s = _.InventoryModel.getEquipmentInfo(o), n = -1;
s && s.weaponSkinId && (n = s.weaponSkinId);
var a = d.getItem(i, "item");
if (n != e.id) if (e.equip != a.equip) {
var l = e.cost, h = "";
h = 0 == l.length ? y.getText(6016279).replace(/\[3\]/, this.selectWeapData.name) : (h = y.getText(6016277).replace(/\[1\]/, l[1]).replace(/\[2\]/, y.getText({
1: 35,
2: 506,
3: 2104111
}[l[0]]))).replace(/\[3\]/, this.selectWeapData.name);
c.default.prefabs.load("weaponAppearanceUI/WeapSkinShow", cc.Prefab, function(o, i) {
var s = cc.instantiate(i);
r.PopUpMgr.addPopUp(s, p.LayerMgr.popUpLayer, 1, !0);
s.addComponent("WeapSkinShow").setData(e, y.getText(6016278), t.reqStartWeaponSkin.bind(t), h);
});
} else f.default.show(y.getText(6016586)); else f.default.show(y.getText(6016286));
} else f.default.show(y.getText(6016274));
};
e.prototype.reqStartWeaponSkin = function() {
var t = this.weaponTypeData[this.weapType][this.curSkinIdx], e = v.WeaponSkinModel.skinData, o = this.selectWeapData.uID, i = _.InventoryModel.getEquipmentInfo(o), s = -1;
i && i.weaponSkinId && (s = i.weaponSkinId);
var n = d.getItem(this.selectWeapData.itemId, "item").WeaponType;
e.indexOf(t.id) < 0 ? f.default.show(y.getText(6016283)) : t.WeaponType != n ? f.default.show(y.getText(6016284)) : s == t.id ? f.default.show(y.getText(6016286)) : v.WeaponSkinModel.reqEquipWeaponSkin(this.selectWeapData.uID, t.id);
};
e.prototype.setBodyType = function() {
this.roundNode.active = 0 == this.bodyType;
this.playerPic.active = 0 == this.bodyType;
this.playerFace.active = 1 == this.bodyType;
this.playerPic.removeAllChildren();
this.playerFace.removeAllChildren();
0 == this.bodyType ? this.showRoleFullFunc() : this.showwRoleHalfFunc();
};
e.prototype.showRoleFullFunc = function() {
var t = h.UserModel.getFashionPlayerRole(this.roleInfo.weaponskinId);
this.playerPic.addChild(t);
this.playerAct = t;
};
e.prototype.showwRoleHalfFunc = function() {
var t = this, e = this;
c.default.prefabs.load("home/RoleDressUI", cc.Prefab, function(o, i) {
var s = cc.instantiate(i);
s.addComponent("RoleDressUI").setDressData({}, 0, 0, t.roleInfo.weaponskinId);
e.playerFace.addChild(s);
e.roleUIHalf = s;
});
};
e.prototype.showWeapSkinData = function(t) {
this.toggleList = [];
this.content.removeAllChildren();
this.scrollView.scrollToTop();
var e = [];
this.curSelectItemNode = null;
var o = this.weaponTypeData[t];
o.sort(function(t, e) {
return t.order >= e.order ? 1 : -1;
});
for (var i = Math.ceil(o.length / 2), s = 0; s < i; s++) {
var n = [], r = 2 * s, a = 2 * s + 1;
n.push(o[r]);
a < o.length && n.push(o[a]);
e.push(n);
}
var c = 0;
for (s = 0; s < e.length; s++) {
var p = cc.instantiate(this.containerLayout);
this.content.addChild(p);
p.active = !0;
p.removeAllChildren();
for (var l = e[s], h = 0; h < e[s].length; h++) {
var u = cc.instantiate(this.itemTemplate);
u.getComponent(cc.Widget).horizontalCenter = 0 == h ? -.25 : .25;
p.addChild(u);
u.active = !0;
u.addComponent("WeaponSkinItem").setData(l[h], c, 0 == c);
c++;
this.toggleList.push(u);
}
}
if (this.toggleList.length > 0) {
this.curSelectItemNode = this.toggleList[0];
this.roleInfo.weaponskinId = this.weaponTypeData[this.weapType][0].id;
this.curSkinIdx = 0;
this.showCostMoneyUI(this.weaponTypeData[this.weapType][0]);
}
};
e.prototype.showCostMoneyUI = function(t) {
var e = t.cost;
if (0 == e.length) {
this.iconNode.active = !1;
this.numLabel.string = "";
} else {
var o = {
1: "silver",
2: "shopgold",
3: "yuanbao"
};
if (3 == t.cost[0]) this.setSpriteFrame(this.iconNode, o[2], !0, null, cc.assetManager.getBundle("store")); else {
var i = cc.assetManager.getBundle("startres");
this.iconNode.active = !0;
this.setSpriteFrameName(this.iconNode, "uires/commonui", o[e[0]], null, i);
}
this.numLabel.string = e[1].toString();
}
};
return n([ I ], e);
}(a.UIComponent));
o.default = b;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/InhertEquipModel": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../model3/WeaponSkinModel": "WeaponSkinModel",
"../../utils3/EvName3": "EvName3"
} ],