FashionShopNewUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8efbcuV3F1OyKaQ3QNFhhY0", "FashionShopNewUI");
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
o.FashionShopNewUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/mgrs/BundleMgr"), h = t("../../../scripts/mgrs/LayerMgr"), d = t("../../../scripts/models/InventoryModel"), u = t("../../../scripts/models/MakeUpModel"), g = t("../../../scripts/models/UserModel"), f = t("../../../scripts/utils/EvName"), m = t("../../../scripts/gui/uicomponents/Alert"), v = t("../../../scripts/gui/uicomponents/UIComponent"), y = t("../../../scripts/models/vos/RoleBaseInfo"), I = t("../../../scripts/mgrs/TimeMgr"), b = t("../../../scripts/core/resmgr/ResMgr"), C = t("../../../scripts/models/RoleOtherInfo"), _ = t("../../../scripts/models/RumorModel"), M = t("../../../scripts/utils/MadUtilsTS"), B = cc._decorator.ccclass, N = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/FashionShopNewUI";
e.descText = null;
e.tipBtn = null;
e.button = null;
e.buybtn = null;
e.priceTxt = null;
e.priceTxt1 = null;
e.priceTxt2 = null;
e.priceTxt11 = null;
e.priceTxt22 = null;
e.actionRole = null;
e.produceLabel = null;
e.sprite5 = null;
e.timeLabel = null;
e.itemRender = null;
e.hair = null;
e.btns = [];
e.wingBtn = null;
e.fashionDataList1 = [];
e.fashionDataList2 = [];
e.roleNode = null;
e.haved = {};
e.addPrice = 0;
e.curSelectType = 0;
e.timeId = 0;
e.curTableType = 0;
e.buyMode = {
8: 0,
9: 0
};
e.player = null;
e.selectId1 = -1;
e._currentSelectItem1 = null;
e.selectId2 = -1;
e._currentSelectItem2 = null;
e.togBtns = [];
e.ypBtn = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.descText = this.getPathByNode("frame1/label2");
this.tipBtn = this.getPathByNode("frame1/tipBtn");
this.addButtonListen(this.tipBtn, this, this.onClickWen);
this.button = this.getPathByNode("frame1/button");
this.addButtonListen(this.button, this, this.onChangeDirection);
this.buybtn = this.getPathByNode("frame1/button2");
this.addButtonListen(this.buybtn, this, this.onClickKeep);
this.priceTxt = this.getPathByNode("frame1/label3/label4");
this.priceTxt1 = this.getPathByNode("frame1/label4/label4");
this.priceTxt2 = this.getPathByNode("frame1/label4/label5");
this.priceTxt11 = this.getPathByNode("frame1/label5/label4");
this.priceTxt22 = this.getPathByNode("frame1/label5/label5");
this.hair = this.getPathByNode("frame2/svHair");
this.roleNode = this.getPathByNode("frame1/sprite4/RoleDressUI");
this.actionRole = this.getPathByNode("frame1/sprite3");
this.sprite5 = this.getPathByNode("frame1/label3/sprite5");
this.produceLabel = this.getPathByNode("frame1/produceLabel");
this.produceLabel.active = !1;
this.timeLabel = this.getPathByNode("frame2/timeLabel").getComponent(cc.Label);
this.itemRender = this.getPathByNode("FashionItemUI");
this.itemRender.removeFromParent(!1);
u.MakeUpModel.clearFashionData();
for (var e = 0; e < 2; e++) {
var o = this.getPathByNode("frame2/toggleContainer/toggle" + (e + 1));
this.addButtonListen(o, this, this.onToggle, e);
this.togBtns.push(o);
}
for (var i = 0; i < 3; i++) {
o = this.getPathByNode("ToggleGroup/Toggle" + (i + 1));
this.addButtonListen(o, this, this.onClickPage, i);
this.btns.push(o);
}
this.roleNode.addComponent("RoleDressUI").setDressData({}, 0, 0);
g.UserModel.entity.getEquipment(8) && u.MakeUpModel.setFashionData(8, g.UserModel.entity.getEquipment(8).id);
g.UserModel.entity.getEquipment(9) && u.MakeUpModel.setFashionData(9, g.UserModel.entity.getEquipment(9).id);
this.setGlodPrice();
this.player = g.UserModel.getFashionPlayerRole();
this.actionRole.addChild(this.player);
this.getPathByNode("frame1/label").active = !0;
this.togBtns[0].getChildByName("checkmark").active = !0;
this.togBtns[1].getChildByName("checkmark").active = !1;
this.wingBtn = this.getPathByNode("frame1/wing");
this.wingBtn.active = C.RoleOtherInfo.wId >= 0;
this.wingBtn.getChildByName("checkmark").active = C.RoleOtherInfo.wId > 0;
this.addButtonListen(this.wingBtn, this, this.onClickWing);
this.ypBtn = this.getPathByNode("frame1/ypEffect");
this.addButtonListen(this.ypBtn, this, this.onSetYpEffect);
this.ypBtn.active = u.MakeUpModel.curCoatFashionID() > 0;
this.ypBtn.getComponent(cc.Toggle).isChecked = u.MakeUpModel.getypFaceID() > 0;
u.MakeUpModel.setStartFashion(u.MakeUpModel.curCoatFashionID());
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(f.EvName.BUY_FASHION_SUCCESS, this.buyFashionCallBack, this);
c.MessageCenter.on(f.EvName.CHANGE_PAGE_MAKE_UP_EVENT, this.changePageMakeUpEvent, this);
c.MessageCenter.on(f.EvName.BUTTON_FASHION_SHOP_MONEY_ICON_EVENT, this.buttonFashionShopMoneyIconEvent, this);
c.MessageCenter.on(f.EvName.SELECT_ITEM_EVENT, this.selectItemEvent, this);
c.MessageCenter.on(f.EvName.FASHION_BACK_CHANGE, this.onFashionBackCh, this);
c.MessageCenter.on("changeYpState", this.onChangeYpBackCh, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(f.EvName.BUY_FASHION_SUCCESS, this.buyFashionCallBack, this);
c.MessageCenter.off(f.EvName.CHANGE_PAGE_MAKE_UP_EVENT, this.changePageMakeUpEvent, this);
c.MessageCenter.off(f.EvName.BUTTON_FASHION_SHOP_MONEY_ICON_EVENT, this.buttonFashionShopMoneyIconEvent, this);
c.MessageCenter.off(f.EvName.SELECT_ITEM_EVENT, this.selectItemEvent, this);
c.MessageCenter.off(f.EvName.FASHION_BACK_CHANGE, this.onFashionBackCh, this);
c.MessageCenter.off("changeYpState", this.onChangeYpBackCh, this);
};
e.prototype.start = function() {
var t = this;
this.selectId1 = -1;
this.selectId2 = -1;
cc.assetManager.getBundle("fashion").load([ "coatIcon/icon_toushi", "coatIcon/icon_yifu" ], cc.SpriteAtlas, function(e) {
if (!e && cc.isValid(t.node, !0)) {
t.showItem();
t.btns[0].getChildByName("Checkmark").active = !0;
}
});
};
e.prototype.showItem = function() {
var t, e, o = d.InventoryModel.equipmentDic;
for (var i in o) {
var s = o[i].itemID;
!(m = r.getItem(s, "item")) || 8 != m.EquipType && 9 != m.EquipType || (this.haved[s] = !0);
}
this.fashionDataList1 = [];
this.fashionDataList2 = [];
if (this.data.hasOwnProperty("type")) {
this.curSelectType = this.data.type;
if (0 == this.data.type) {
this.priceTxt.getComponent(cc.Label).string = "0";
this.sprite5.getComponent(cc.Sprite).spriteFrame = b.ResMgr.commonAtlas.getSpriteFrame("shopgold");
this.getPathByNode("frame1/label3").active = !0;
this.getPathByNode("frame1/label4").active = !1;
this.getPathByNode("frame1/label5").active = !1;
} else if (1 == this.data.type) {
this.priceTxt1.getComponent(cc.Label).string = "0";
this.priceTxt2.getComponent(cc.Label).string = "0";
this.priceTxt11.getComponent(cc.Label).string = "0";
this.priceTxt22.getComponent(cc.Label).string = "0";
this.getPathByNode("frame1/label3").active = !1;
this.getPathByNode("frame1/label4").active = !0;
this.getPathByNode("frame1/label5").active = !0;
} else if (2 == this.data.type) {
this.priceTxt.getComponent(cc.Label).string = "0";
this.getPathByNode("frame1/label3").active = !0;
this.setSpriteFrame(this.sprite5, "ui/zhounianqing/quan_zhanling");
this.getPathByNode("frame1/label4").active = !1;
this.getPathByNode("frame1/label5").active = !1;
}
}
var n = [], a = [], c = 0, l = [], p = [], h = 0;
if (this.data.hasOwnProperty("FashionArr")) for (var u = 0; u < this.data.FashionArr.length; u++) {
var f = this.data.FashionArr[u][0], m = r.getItem(f, "item"), v = r.getItem(f, "fashionall");
if (m && v) {
m.price = v.price;
m.icon = v.icon;
m.period = 0;
m.produce = v.produce;
m.limit = v.limit;
m.pass = v.pass;
m.isChecked = !1;
m.haved = !1;
m.curType = this.curSelectType;
this.haved[m.ID] && (m.haved = !0);
if (8 == m.EquipType) {
if ((null === (t = g.UserModel.entity.getEquipment(8)) || void 0 === t ? void 0 : t.id) == m.ID) {
m.isChecked = !0;
this.selectId1 = c;
}
if (m.haved) {
n.push(m);
c++;
} else if (1 == this.curSelectType) if (this.data.FashionArr[u][1]) {
m.period = this.data.FashionArr[u][1];
c++;
this.fashionDataList1.push(m);
} else {
a.push(m);
c++;
} else {
c++;
this.fashionDataList1.push(m);
}
} else if (9 == m.EquipType) {
if ((null === (e = g.UserModel.entity.getEquipment(9)) || void 0 === e ? void 0 : e.id) == m.ID) {
m.isChecked = !0;
this.selectId2 = h;
}
if (m.haved) {
l.push(m);
h++;
} else if (1 == this.curSelectType) if (this.data.FashionArr[u][1]) {
m.period = this.data.FashionArr[u][1];
h++;
this.fashionDataList2.push(m);
} else {
p.push(m);
h++;
} else {
h++;
this.fashionDataList2.push(m);
}
}
}
}
this.fashionDataList1 = this.fashionDataList1.concat(a, n);
this.fashionDataList2 = this.fashionDataList2.concat(p, l);
this.onShowHairOrCoat(0 == this.curTableType ? 8 : 9);
};
e.prototype.buyFashionCallBack = function(t, e) {
this.addPrice = 0;
this.priceTxt.getComponent(cc.Label).string = "0";
this.priceTxt1.getComponent(cc.Label).string = "0";
this.priceTxt2.getComponent(cc.Label).string = "0";
this.priceTxt11.getComponent(cc.Label).string = "0";
this.priceTxt22.getComponent(cc.Label).string = "0";
for (var o in e) if (8 == parseInt(o)) for (var i = 0; i < this.fashionDataList1.length; i++) if (this.fashionDataList1[i].ID == e[o][0]) {
this.fashionDataList1[i].haved = !0;
this.fashionDataList1[i].isChecked = !0;
} else this.fashionDataList1[i].isChecked = !1; else if (9 == parseInt(o)) for (i = 0; i < this.fashionDataList2.length; i++) if (this.fashionDataList2[i].ID == e[o][0]) {
this.fashionDataList2[i].haved = !0;
this.fashionDataList2[i].isChecked = !0;
} else this.fashionDataList2[i].isChecked = !1;
if (0 == this.curTableType) this.selectId1 >= 0 && (s = this.getPathByNode("frame2/svHair/view/content").getComponent("UISuperLayout")).notifyRefreshItem(s.childrenByIndex(this.selectId1)); else if (this.selectId2 >= 0) {
var s;
(s = this.getPathByNode("frame2/svHair/view/content").getComponent("UISuperLayout")).notifyRefreshItem(s.childrenByIndex(this.selectId2));
}
var n = 0, r = u.MakeUpModel.getypFaceID();
if (r > 0) {
this.roleNode.getComponent("RoleDressUI").setMakeUp(5, r);
u.MakeUpModel.setStartFashion(r);
var a = u.MakeUpModel.getFashionData();
this.changModelPlayer(a);
n = r;
} else {
n = u.MakeUpModel.curCoatFashionID();
u.MakeUpModel.setStartFashion(n);
}
this.ypBtn.active = n > 0;
this.ypBtn.getComponent(cc.Toggle).isChecked = r > 0;
};
e.prototype.changePageMakeUpEvent = function(t, e) {
this.data = e;
this.selectId1 = -1;
this.selectId2 = -1;
this.showItem();
};
e.prototype.buttonFashionShopMoneyIconEvent = function() {
if (0 == this.curSelectType) ; else if (1 == this.curSelectType) {
var t = r.getItem("7298", "item");
m.default.show(a.getText(t.Description) + d.InventoryModel.getCycleNotRemainDes(t), null, null, a.getText(t.Name));
} else {
t = r.getItem("7851", "item");
m.default.show(a.getText(t.Description) + d.InventoryModel.getCycleNotRemainDes(t), null, null, a.getText(t.Name));
}
};
e.prototype.onClickKeep = function() {
var t = this;
if (0 == this.curSelectType) {
this.buyMode = {
8: 0,
9: 0
};
0 == this.addPrice ? u.MakeUpModel.reqBuyFashion(this.curSelectType, this.buyMode) : m.default.show(a.getText("991").replace(/\[1\]/, this.addPrice.toString() + a.getText(506)), [ {
flag: 0,
name: a.getText("332")
}, {
flag: 1,
name: a.getText("333")
} ], function(e) {
0 == e && u.MakeUpModel.reqBuyFashion(t.curSelectType, t.buyMode);
});
} else if (1 == this.curSelectType) 0 == this.addPrice ? u.MakeUpModel.reqBuyFashion(this.curSelectType, this.buyMode) : p.default.prefabs.load("shopUI/FashionShopAlertUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("FashionShopAlertUI");
l.PopUpMgr.addPopUp(o, h.LayerMgr.popUpLayer);
}); else {
this.buyMode = {
8: 1,
9: 1
};
0 == this.addPrice ? u.MakeUpModel.reqBuyFashion(this.curSelectType, this.buyMode) : m.default.show(a.getText("991").replace(/\[1\]/, this.addPrice.toString() + a.getText(2103074)), [ {
flag: 0,
name: a.getText("332")
}, {
flag: 1,
name: a.getText("333")
} ], function(e) {
0 == e && u.MakeUpModel.reqBuyFashion(t.curSelectType, t.buyMode);
});
}
};
e.prototype.onClickWen = function() {
m.default.show(a.getText(978));
};
e.prototype.onChangeDirection = function() {
var t = u.MakeUpModel.getFashionData(), e = this.player.getComponent("FashionPlayer");
"stand_F" == e.startActName ? e.startActName = "stand_B" : e.startActName = "stand_F";
this.changModelPlayer(t);
};
e.prototype.changModelPlayer = function(t) {
t.hasOwnProperty(8) && t.hasOwnProperty(9) ? this.onUpdatePlayerEvent(t[8], t[9]) : t.hasOwnProperty(8) && !t.hasOwnProperty(9) ? this.onUpdatePlayerEvent(t[8], -1) : !t.hasOwnProperty(8) && t.hasOwnProperty(9) ? this.onUpdatePlayerEvent(-1, t[9]) : this.onUpdatePlayerEvent(-1, -1);
};
e.prototype.onUpdatePlayerEvent = function(t, e, o) {
void 0 === t && (t = 0);
void 0 === e && (e = 0);
void 0 === o && (o = null);
var i = C.RoleOtherInfo.getRoleCoatBaseData(), s = this.player.getComponent("FashionPlayer"), n = r.getItem(parseInt(i.school + 1), "schooluniform");
0 == t ? t = n.uniform1 : -1 == t && (t = 0);
0 == e ? e = n.uniform2 : -1 == e && (e = 0);
var a = {};
a.sex = i.sex;
a.coat = e || i.coat;
a.fashi = t || i.fashi;
a.equip = i.equip;
a.faceStr = i.faceStr;
a.head = C.RoleOtherInfo.getRealBodyNum();
a.sexState = i.sexState;
a.backOrnament = i.backOrnament;
a.weaponskinId = i.weaponskinId;
var c = u.MakeUpModel.curYpID, l = {
5: c
};
a.titivateObj = l;
a.faceStr = M.MadUtilsTS.getAppearanceValueImage(a.sex, i.age, i.face, a);
a.head = a.head.toString() + "," + c.toString();
s.changeModelPlayer(a, o);
};
e.prototype.selectItemEvent = function(t, e) {
var o = (0 == this.curTableType ? this.fashionDataList1 : this.fashionDataList2)[e];
1 == this.curSelectType && (this.timeId = o.ID);
var i = e, s = o.isChecked ? 0 : o.ID, n = o.EquipType, r = u.MakeUpModel.getFashionData();
this.fashionDataList1[this.selectId1] || (this.selectId1 = -1);
this.fashionDataList2[this.selectId2] || (this.selectId2 = -1);
if (s || r[n] == o.ID) {
u.MakeUpModel.setFashionData(n, s);
if (8 == n) {
var c = this.getPathByNode("frame2/svHair/view/content").getComponent("UISuperLayout");
if (this.selectId1 >= 0) {
this.fashionDataList1[this.selectId1].isChecked = !1;
c.notifyRefreshItem(c.childrenByIndex(this.selectId1));
}
this.selectId1 = i;
this.fashionDataList1[i].isChecked = !0;
c.notifyRefreshItem(c.childrenByIndex(this.selectId1));
} else if (9 == n) {
c = this.getPathByNode("frame2/svHair/view/content").getComponent("UISuperLayout");
if (this.selectId2 >= 0) {
this.fashionDataList2[this.selectId2].isChecked = !1;
c.notifyRefreshItem(c.childrenByIndex(this.selectId2));
}
this.selectId2 = i;
this.fashionDataList2[i].isChecked = !0;
c.notifyRefreshItem(c.childrenByIndex(this.selectId2));
}
}
if (0 == s) {
r[n] = 0;
if (8 == n) {
c = this.getPathByNode("frame2/svHair/view/content").getComponent("UISuperLayout");
this.selectId1 = -1;
this.fashionDataList1[i].isChecked = !1;
c.notifyRefreshItem(c.childrenByIndex(i));
} else if (9 == n) {
c = this.getPathByNode("frame2/svHair/view/content").getComponent("UISuperLayout");
this.selectId2 = -1;
this.fashionDataList2[i].isChecked = !1;
c.notifyRefreshItem(c.childrenByIndex(i));
}
}
this.descText.getComponent(cc.Label).string = u.MakeUpModel.getFashionAttribute(o);
if (o.produce) {
this.produceLabel.active = !0;
this.produceLabel.getComponent(cc.Label).string = a.getText(o.produce);
} else this.produceLabel.active = !1;
var l = this.roleNode.getComponent("RoleDressUI");
l.changeRoleCoat(n, s);
0 == this.curSelectType ? this.setGlodPrice() : 1 == this.curSelectType ? this.setXianshiPrice() : 2 == this.curSelectType && this.setZhanlinPrice();
var p = 0;
if (0 == s) {
u.MakeUpModel.setStartFashion(0);
l.setMakeUp(5, p);
this.ypBtn.active = !1;
} else {
u.MakeUpModel.isChangeFashion() ? p = 0 : (p = u.MakeUpModel.curCoatFashionID()) > 0 && (p = u.MakeUpModel.getypFaceID());
u.MakeUpModel.setStartFashion(p);
l.setMakeUp(5, p);
this.showPySwitchBtn();
}
this.changModelPlayer(r);
};
e.prototype.showPySwitchBtn = function() {
if (u.MakeUpModel.isChangeFashion()) this.ypBtn.active = !1; else {
var t = u.MakeUpModel.curCoatFashionID();
this.ypBtn.active = t > 0;
this.ypBtn.getComponent(cc.Toggle).isChecked = u.MakeUpModel.getypFaceID() > 0;
}
};
e.prototype.setGlodPrice = function() {
var t = u.MakeUpModel.getFashionData(), e = 0;
for (var o in t) if (t[o] && !this.haved[t[o]]) {
var i = y.RoleBaseInfo.getItemNum(t[o]), s = r.getItem(t[o], "fashionall");
s.price > 0 && i <= 0 && (e += s.price);
}
this.addPrice = e;
this.priceTxt.getComponent(cc.Label).string = String(e);
};
e.prototype.setXianshiPrice = function() {
var t = u.MakeUpModel.getFashionData(), e = this.fashionDataList1[this.selectId1], o = 0, i = 0, s = this.fashionDataList2[this.selectId2], n = 0, a = 0;
for (var c in t) if (t[c] && !this.haved[t[c]]) {
var l = y.RoleBaseInfo.getItemNum(t[c]), p = r.getItem(t[c], "fashionall"), h = r.getItem(t[c], "item");
if (p) {
var d = p.limit.split("|");
if (2 == d.length) {
d[0].split(",")[1] > 0 && l <= 0 && (8 == h.EquipType ? o += parseInt(d[0].split(",")[1]) : n += parseInt(d[0].split(",")[1]));
d[1].split(",")[1] > 0 && l <= 0 && (8 == h.EquipType ? i += parseInt(d[1].split(",")[1]) : a += parseInt(d[1].split(",")[1]));
}
}
if (!e || 0 == e.period) {
o = 0;
i = 0;
}
if (!s || 0 == s.period) {
n = 0;
a = 0;
}
}
if (e) {
var g = u.MakeUpModel.getFashionTimeType(e.ID);
if (g == u.MakeUpModel.fashionTimeType.coming || g == u.MakeUpModel.fashionTimeType.sellOut) {
o = 0;
i = 0;
}
}
if (s) {
var f = u.MakeUpModel.getFashionTimeType(s.ID);
if (f == u.MakeUpModel.fashionTimeType.coming || f == u.MakeUpModel.fashionTimeType.sellOut) {
n = 0;
a = 0;
}
}
this.addPrice = o + n;
this.priceTxt1.getComponent(cc.Label).string = String(o) + " 或";
this.priceTxt2.getComponent(cc.Label).string = String(i);
this.priceTxt11.getComponent(cc.Label).string = String(n) + " 或";
this.priceTxt22.getComponent(cc.Label).string = String(a);
};
e.prototype.setZhanlinPrice = function() {
var t = u.MakeUpModel.getFashionData(), e = 0;
for (var o in t) if (t[o] && !this.haved[t[o]]) {
var i = y.RoleBaseInfo.getItemNum(t[o]), s = r.getItem(t[o], "fashionall");
if (s) {
var n = s.pass.split(",");
n[1] > 0 && i <= 0 && (e += parseInt(n[1]));
}
}
this.addPrice = e;
this.priceTxt.getComponent(cc.Label).string = String(e);
};
e.prototype.onShowHairOrCoat = function(t) {
if (8 == t) {
var e = g.UserModel.entity.getEquipment(8);
if (e) {
var o = r.getItem(e.id, "item");
o && (this.descText.getComponent(cc.Label).string = u.MakeUpModel.getFashionAttribute(o));
}
this.setHairView();
} else this.setDudSView();
};
e.prototype.onToggle = function(t) {
if (this.curTableType != t.node.tag1) {
this.togBtns[this.curTableType].getChildByName("checkmark").active = !1;
this.togBtns[t.node.tag1].getChildByName("checkmark").active = !0;
this.curTableType = t.node.tag1;
if (0 == this.curTableType) {
(e = g.UserModel.entity.getEquipment(8)) && (o = r.getItem(e.id, "item")) && (this.descText.getComponent(cc.Label).string = u.MakeUpModel.getFashionAttribute(o));
this.setHairView();
} else {
var e;
if (e = g.UserModel.entity.getEquipment(9)) {
var o;
(o = r.getItem(e.id, "item")) && (this.descText.getComponent(cc.Label).string = u.MakeUpModel.getFashionAttribute(o));
}
this.setDudSView();
}
}
};
e.prototype.setHairView = function() {
this.getPathByNode("frame2/svHair/view/content").getComponent("UISuperLayout").total(this.fashionDataList1.length);
for (var t = 0; t < this.fashionDataList1.length; t++) if (this.fashionDataList1[t].isChecked) {
this.selectId1 = t;
this.descText.getComponent(cc.Label).string = u.MakeUpModel.getFashionAttribute(this.fashionDataList1[t]);
break;
}
};
e.prototype.setDudSView = function() {
this.getPathByNode("frame2/svHair/view/content").getComponent("UISuperLayout").total(this.fashionDataList2.length);
for (var t = 0; t < this.fashionDataList2.length; t++) if (this.fashionDataList2[t].isChecked) {
this.selectId2 = t;
this.descText.getComponent(cc.Label).string = u.MakeUpModel.getFashionAttribute(this.fashionDataList2[t]);
break;
}
};
e.prototype.onRefreshEvent = function(t, e) {
t.active = !0;
var o = t.getComponent("FashionShopNewItemUI");
o || (o = t.addComponent("FashionShopNewItemUI"));
0 == this.curTableType ? o.setData(this.fashionDataList1[e], e) : o.setData(this.fashionDataList2[e], e);
};
e.prototype.onClickPage = function(t) {
if (this.curSelectType != t.node.tag1) {
this.btns[this.curSelectType].getChildByName("Checkmark").active = !1;
this.curSelectType = t.node.tag1;
this.btns[this.curSelectType].getChildByName("Checkmark").active = !0;
u.MakeUpModel.clearFashionData();
if (0 == this.curSelectType) {
c.MessageCenter.dispatch(f.EvName.CHANGE_FASHION_SHOP_MONEY_NUM_EVENT, y.RoleBaseInfo.coins);
c.MessageCenter.dispatch(f.EvName.CHANGE_FASHION_SHOP_MONEY_ICON_EVENT, {
type: 2,
name: "silver"
});
this.addPrice = 0;
} else if (1 == this.curSelectType) {
c.MessageCenter.dispatch(f.EvName.CHANGE_FASHION_SHOP_MONEY_NUM_EVENT, y.RoleBaseInfo.getItemNum(7298));
c.MessageCenter.dispatch(f.EvName.CHANGE_FASHION_SHOP_MONEY_ICON_EVENT, {
type: 0,
path: "ui/zhounianqing/quan_xianshi"
});
this.addPrice = 0;
} else {
c.MessageCenter.dispatch(f.EvName.CHANGE_FASHION_SHOP_MONEY_NUM_EVENT, y.RoleBaseInfo.getItemNum(7851));
c.MessageCenter.dispatch(f.EvName.CHANGE_FASHION_SHOP_MONEY_ICON_EVENT, {
type: 0,
path: "ui/zhounianqing/quan_zhanling"
});
this.addPrice = 0;
}
var e = this.roleNode.getComponent("RoleDressUI");
if (g.UserModel.entity.getEquipment(8)) {
u.MakeUpModel.setFashionData(8, g.UserModel.entity.getEquipment(8).id);
e.changeRoleCoat(8, g.UserModel.entity.getEquipment(8).id);
}
if (g.UserModel.entity.getEquipment(9)) {
u.MakeUpModel.setFashionData(9, g.UserModel.entity.getEquipment(9).id);
e.changeRoleCoat(9, g.UserModel.entity.getEquipment(9).id);
}
this.ypBtn.active = u.MakeUpModel.curCoatFashionID() > 0;
this.ypBtn.getComponent(cc.Toggle).isChecked = u.MakeUpModel.getypFaceID() > 0;
u.MakeUpModel.setStartFashion(u.MakeUpModel.curCoatFashionID());
e.setMakeUp(5, u.MakeUpModel.getypFaceID());
var o = u.MakeUpModel.getFashionData();
this.changModelPlayer(o);
u.MakeUpModel.reqGetFashionList(this.curSelectType);
}
};
e.prototype.update = function() {
if (1 == this.curSelectType && this.timeId > 0) {
var t = u.MakeUpModel.getFashionTime(this.timeId);
if (I.TimeMgr.getSTimestamp() < t[0]) {
var e = Math.floor(Math.max(t[0] - I.TimeMgr.getSTimestamp(), 0) / 1e3);
this.timeLabel.string = a.getText(6011452) + _.RumorModel.showSecond2DayTime(e);
} else if (t[0] <= I.TimeMgr.getSTimestamp() && I.TimeMgr.getSTimestamp() <= t[1]) {
e = Math.floor(Math.max(t[1] - I.TimeMgr.getSTimestamp(), 0) / 1e3);
this.timeLabel.string = a.getText(7377) + "：" + _.RumorModel.showSecond2DayTime(e);
} else this.timeLabel.string = "";
} else this.timeLabel.string = "";
};
e.prototype.onClickWing = function() {
p.default.prefabs.load("shopUI/CosmeticAlertUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("CosmeticAlertUI");
l.PopUpMgr.addPopUp(o, h.LayerMgr.popUpLayer, 1, !0);
});
};
e.prototype.onFashionBackCh = function() {
this.wingBtn.getChildByName("checkmark").active = C.RoleOtherInfo.wId > 0;
var t = u.MakeUpModel.getFashionData();
this.changModelPlayer(t);
};
e.prototype.onSetYpEffect = function() {
cc.log("-----set yp effect-----");
var t = this.ypBtn.getComponent(cc.Toggle).isChecked;
u.MakeUpModel.reqSetYpEffect(t ? 0 : 1);
};
e.prototype.onChangeYpBackCh = function() {
var t = u.MakeUpModel.getypFaceID();
this.roleNode.getComponent("RoleDressUI").setMakeUp(5, t);
u.MakeUpModel.curCoatFashionID();
u.MakeUpModel.setStartFashion(t);
var e = u.MakeUpModel.getFashionData();
this.changModelPlayer(e);
this.ypBtn.active = !0;
this.ypBtn.getComponent(cc.Toggle).isChecked = t > 0;
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemRender.destroy();
};
return n([ B ], e);
}(v.UIComponent);
o.FashionShopNewUI = N;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/resmgr/ResMgr": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/MakeUpModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/RumorModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/MadUtilsTS": void 0
} ],