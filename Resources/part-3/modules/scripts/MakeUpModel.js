MakeUpModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ea2d9HrtppHiJL95rjCwFdM", "MakeUpModel");
var i = this && this.__read || function(t, e) {
var o = "function" == typeof Symbol && t[Symbol.iterator];
if (!o) return t;
var i, n, r = o.call(t), a = [];
try {
for (;(void 0 === e || e-- > 0) && !(i = r.next()).done; ) a.push(i.value);
} catch (t) {
n = {
error: t
};
} finally {
try {
i && !i.done && (o = r.return) && o.call(r);
} finally {
if (n) throw n.error;
}
}
return a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MakeUpModel = void 0;
var n = t("../gameconfigs/LangMgr"), r = t("../gameconfigs/CFMgr"), a = t("../battlesystem/Equipment"), s = t("../core/events/MessageCenter"), l = t("../net/HttpConst"), c = t("../gui/uicomponents/Alert"), p = t("./UserModel"), h = t("./InventoryModel"), u = t("../utils/EvName"), f = t("./StoreModel"), d = t("./vos/RoleBaseInfo"), g = t("../mgrs/TimeMgr"), m = t("../net/NetMgr"), y = t("../mgrs/BundleMgr"), v = t("../core/ui/mgrs/PopUpMgr"), _ = t("../mgrs/LayerMgr"), S = t("./RoleOtherInfo"), M = function() {
function t() {
this.roleMakeUpItem = {
1: 0,
2: 0,
3: 0,
4: 0,
5: 0
};
this.currentMakeUp = {};
this.currentFashion = {};
this.tempData = {};
this.fashionShopMainUI = null;
this.tableType = 0;
this.curYpID = 0;
this.fashionTimeType = {
sellOut: 0,
hotSell: 1,
coming: 2
};
this.fashionTimeMap = {};
this.roleMakeUpItem = {
1: 0,
2: 0,
3: 0,
4: 0,
5: 0
};
this.currentMakeUp = {};
this.currentFashion = {};
this.tempData = {};
}
t.prototype.init = function() {
var t = this;
s.MessageCenter.on(l.HttpConst.GET_FASHION_LIST, this.onGetFashionList, this);
s.MessageCenter.on(l.HttpConst.REQ_BEGINTITIVATE, function(e, o) {
if (1 == o.eRet) {
t.read(t.currentMakeUp);
s.MessageCenter.dispatch(u.EvName.MAKE_UP_FASHION_SUCCESS, t.currentMakeUp);
c.default.show(n.getText("967"));
} else c.default.show(n.getText("968"));
t.currentMakeUp = {};
}, this);
s.MessageCenter.on(u.EvName.GET_FASHION_DATA_EVENT, function(t, e) {
var o = new Promise(function(t) {
y.default.prefabs.load("shopUI/FashionShopUI", cc.Prefab, function(e, o) {
t(o);
});
}), n = new Promise(function(t) {
y.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(e, o) {
t(o);
});
});
Promise.all([ o, n ]).then(function(t) {
var o = i(t, 2), n = (o[0], o[1]), r = cc.instantiate(n);
v.PopUpMgr.addPopUp(r, _.LayerMgr.popUpLayer);
r.addComponent("FashionShopMainUI").showFashionShop(e);
});
});
s.MessageCenter.on(l.HttpConst.REQ_BUY_FASHION, function(e, o) {
if (1 == o.eRet) {
o.hasOwnProperty("titivateObj") && t.read(o.titivateObj);
for (var i in t.tempData) {
var r = i, l = 0;
p.UserModel.entity.putOffEquipment(i);
if (t.tempData[i][0] > 0) {
var g = h.InventoryModel.getEquipmentInfo(t.tempData[i][0]), m = {
id: g.id,
type: g.type,
itemID: g.itemID,
attrs: g.attrs,
numAttr: g.numAttr,
crystalIds: g.crystalIds
};
l = g.itemID;
d.RoleBaseInfo.equipments[i] = g.id;
p.UserModel.entity.putOnEquipment(new a(m), i);
}
s.MessageCenter.dispatch(u.EvName.UPDATE_PLAYER_EVENT, {
type: r,
itemId: l
});
}
c.default.show(n.getText("980"));
s.MessageCenter.dispatch(u.EvName.BUY_FASHION_SUCCESS, t.tempData);
t.tempData = {};
t.currentFashion = {};
0 == t.tableType || (1 == t.tableType ? s.MessageCenter.dispatch(u.EvName.CHANGE_FASHION_SHOP_MONEY_NUM_EVENT, d.RoleBaseInfo.getItemNum(7298)) : s.MessageCenter.dispatch(u.EvName.CHANGE_FASHION_SHOP_MONEY_NUM_EVENT, d.RoleBaseInfo.getItemNum(7851)));
} else 2 == o.eRet ? c.default.show(n.getText("968")) : 3 == o.eRet ? f.StoreModel.openChargeList() : 4 == o.eRet ? c.default.show(n.getText("1161")) : 7 == o.eRet && c.default.show(n.getText("1455"));
}, this);
s.MessageCenter.on(l.HttpConst.REQ_BEGIN_CHANGEFACE, function(t, e) {
if (1 == e.eRet) {
c.default.show(n.getText(1053));
s.MessageCenter.dispatch(u.EvName.CHANGE_FACE_SUCESS, 0);
} else c.default.show(n.getText(1051));
}, this);
s.MessageCenter.on(l.HttpConst.ADD_CHANGE_FACE, function(t, e) {
if (1 == e.eRet) {
c.default.show(n.getText(1053));
s.MessageCenter.dispatch(u.EvName.CHANGE_FACE_SUCESS, 0);
} else c.default.show(n.getText(1051));
}, this);
s.MessageCenter.on(l.HttpConst.SET_PLAYER_WING_ID, function(t, e) {
if (1 == e.eRet) {
S.RoleOtherInfo.wId = e.wId;
s.MessageCenter.dispatch(u.EvName.FASHION_BACK_CHANGE);
s.MessageCenter.dispatch(u.EvName.UPDATE_PLAYER_EVENT);
}
}, this);
s.MessageCenter.on(l.HttpConst.SET_YP_EFFECT_STATE, function(e, o) {
if (1 == o.eRet) {
o.hasOwnProperty("titivateObj") && t.read(o.titivateObj);
s.MessageCenter.dispatch("changeYpState");
s.MessageCenter.dispatch(u.EvName.UPDATE_PLAYER_EVENT);
}
}, this);
};
t.prototype.setFashionTime = function(t) {
for (var e in t) for (var o = t[e], i = 0; i < o.length; i++) {
var n = e.split("_");
this.fashionTimeMap[o[i]] = [ parseInt(n[0]), parseInt(n[1]) ];
}
};
t.prototype.getFashionTime = function(t) {
return this.fashionTimeMap[t.toString()];
};
t.prototype.getFashionTimeType = function(t) {
var e = this.getFashionTime(t);
return g.TimeMgr.getSTimestamp() > e[1] ? this.fashionTimeType.sellOut : e[0] <= g.TimeMgr.getSTimestamp() && g.TimeMgr.getSTimestamp() <= e[1] ? this.fashionTimeType.hotSell : g.TimeMgr.getSTimestamp() < e[0] ? this.fashionTimeType.coming : -1;
};
t.prototype.onGetFashionList = function(t, e) {
var o = this;
if (this.fashionShopMainUI) {
1 == e.type && this.setFashionTime(e.FashionTimeMap);
s.MessageCenter.dispatch(u.EvName.CHANGE_PAGE_MAKE_UP_EVENT, e);
} else {
var n = new Promise(function(t) {
y.default.prefabs.load("shopUI/FashionShopNewUI", cc.Prefab, function(e, o) {
t(o);
});
}), r = new Promise(function(t) {
y.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(e, o) {
t(o);
});
});
Promise.all([ n, r ]).then(function(t) {
var n = i(t, 2), r = (n[0], n[1]), a = cc.instantiate(r);
v.PopUpMgr.addPopUp(a, _.LayerMgr.popUpLayer);
a.addComponent("FashionShopMainUI").showFashionNewShop(e);
o.fashionShopMainUI = a;
});
}
};
t.prototype.read = function(t) {
var e = 0;
for (var o in t) {
this.roleMakeUpItem[o] = t[o];
parseInt(o) < 5 && e++;
}
if (e > 0) {
var i = new Date(g.TimeMgr.getSTimestamp());
i.setHours(23);
i.setMinutes(59);
i.setSeconds(59);
cc.sys.localStorage.setItem(d.RoleBaseInfo.roleID + "ccM", i.getTime().toString());
} else cc.sys.localStorage.removeItem(d.RoleBaseInfo.roleID + "ccM");
};
t.prototype.freshMakeUp = function() {
var t = new Date(g.TimeMgr.getSTimestamp());
if (cc.sys.localStorage.getItem(d.RoleBaseInfo.roleID + "ccM")) {
var e = new Date(Math.floor(cc.sys.localStorage.getItem(d.RoleBaseInfo.roleID + "ccM")));
if (t.getTime() > e.getTime()) {
var o = this.roleMakeUpItem.hasOwnProperty(5) ? this.roleMakeUpItem[5] : 0;
this.roleMakeUpItem = {
1: 0,
2: 0,
3: 0,
4: 0,
5: o
};
cc.sys.localStorage.removeItem(d.RoleBaseInfo.roleID + "ccM");
}
}
};
t.prototype.reqMakeUp = function() {
var t = [], e = this.currentMakeUp;
for (var o in e) {
var i = e[o], r = this.roleMakeUpItem[o];
if (parseInt(o) < 5 && i != r) {
t.push(i);
parseInt(o);
}
}
t.length > 0 ? this.judgeCostItem(this.currentMakeUp) ? m.NetMgr.http.sendReqWithMask(l.HttpConst.REQ_BEGINTITIVATE, {
itemObj: this.currentMakeUp
}) : c.default.show(n.getText("968")) : c.default.show(n.getText(964));
};
t.prototype.getypFaceID = function() {
return this.roleMakeUpItem.hasOwnProperty(5) && this.roleMakeUpItem[5] > 0 ? this.roleMakeUpItem[5] : 0;
};
t.prototype.judgeCostItem = function(t) {
var e = !0;
for (var o in t) if (t[o] > 0) {
var i = r.getTable("titivate")[t[o]].deduction;
if (d.RoleBaseInfo.getItemNum(i[0]) < i[1]) {
e = !1;
break;
}
}
return e;
};
t.prototype.getRoleMakeInfo = function() {
return this.roleMakeUpItem;
};
t.prototype.setMakeId = function(t, e) {
this.currentMakeUp[t] = e;
};
t.prototype.getMakeId = function() {
return this.currentMakeUp;
};
t.prototype.clearMakeUp = function() {
this.currentMakeUp = {};
};
t.prototype.getFashionAttribute = function(t) {
var e = [ 41, 42, 43, 44, 2, 3, 46, 47, 48, 49 ], o = n.getText(t.Description) + "\n";
t.Property1 > 0 && t.Property1 <= 10 && (o = o + n.getText(e[t.Property1 - 1]) + (t.Data1 > 0 ? "+" + t.Data1 : t.Data1).toString() + "\n");
t.Property2 > 0 && t.Property2 <= 10 && (o = o + n.getText(e[t.Property2 - 1]) + (t.Data2 > 0 ? "+" + t.Data2 : t.Data2).toString() + "\n");
t.Property3 > 0 && t.Property3 <= 10 && (o = o + n.getText(e[t.Property3 - 1]) + (t.Data3 > 0 ? "+" + t.Data3 : t.Data3).toString() + "\n");
t.Property4 > 0 && t.Property4 <= 10 && (o = o + n.getText(e[t.Property4 - 1]) + (t.Data4 > 0 ? "+" + t.Data4 : t.Data4).toString() + "\n");
t.Property5 > 0 && (o = o + n.getText(e[t.Property5 - 1]) + (t.Data5 > 0 ? "+" + t.Data5 : t.Data5).toString());
return o;
};
t.prototype.setFashionData = function(t, e) {
this.currentFashion[t] = e;
};
t.prototype.getFashionData = function() {
return this.currentFashion;
};
t.prototype.clearFashionData = function() {
this.currentFashion = {};
};
t.prototype.reqBuyFashion = function(t, e) {
void 0 === t && (t = 0);
void 0 === e && (e = {
8: 0,
9: 0
});
this.tableType = t;
var o = {};
for (var i in this.currentFashion) {
var r = p.UserModel.entity.getEquipment(i);
(!r || r && r.id != this.currentFashion[i]) && (o[i] = [ this.currentFashion[i], t, e[i] ]);
}
if (o.hasOwnProperty(8) || o.hasOwnProperty(9)) {
this.tempData = o;
var a = {
itemObj: o
};
m.NetMgr.http.sendReqWithMask(l.HttpConst.REQ_BUY_FASHION, a);
} else c.default.show(n.getText(979));
};
t.prototype.reqChangeFace = function(t) {
var e = {
type: t
};
m.NetMgr.http.sendReqWithMask(l.HttpConst.REQ_BEGIN_CHANGEFACE, e);
};
t.prototype.reqGetFashionList = function(t) {
void 0 === t && (t = 0);
m.NetMgr.http.sendReqWithMask(l.HttpConst.GET_FASHION_LIST, {
type: t
});
};
t.prototype.unLoadCoatAndFa = function() {
var t = p.UserModel.entity.getEquipment(8);
if (t && (2634 == t.id || 2635 == t.id)) {
this.tempData = {
8: 0
};
m.NetMgr.http.sendReqWithMask(l.HttpConst.REQ_BUY_FASHION, {
itemObj: {
8: 0
}
});
}
};
t.prototype.reqAddChangeFace = function(t) {
var e = {
type: t
};
m.NetMgr.http.sendReqWithMask(l.HttpConst.ADD_CHANGE_FACE, e);
};
t.prototype.reqFashionEffect = function(t) {
var e = {
id: t
};
m.NetMgr.http.sendRequest(l.HttpConst.FASHION_EFFECT, e);
};
t.prototype.reqSetWingId = function(t) {
var e = {
wId: t
};
m.NetMgr.http.sendRequest(l.HttpConst.SET_PLAYER_WING_ID, e);
};
t.prototype.reqSetYpEffect = function(t) {
m.NetMgr.http.sendRequest(l.HttpConst.SET_YP_EFFECT_STATE, {
state: t
});
};
t.prototype.getNewFashionID = function(t) {
void 0 === t && (t = {});
var e = 0;
for (var o in this.currentFashion) if (parseInt(this.currentFashion[o]) > 0) {
e = this.checkTitivateValue(parseInt(this.currentFashion[o]), t);
break;
}
return e;
};
t.prototype.curCoatFashionID = function() {
for (var t = [ 8, 9 ], e = 0, o = 0; o < t.length; o++) {
var i = p.UserModel.entity.getEquipment(t[o]);
if (i) {
e = this.checkTitivateValue(parseInt(i.id));
break;
}
}
return e;
};
t.prototype.checkTitivateValue = function(t, e) {
void 0 === e && (e = {});
if (0 == t) return 0;
var o = r.getItem(t, "fashionall"), i = 0;
if (o && o.hasOwnProperty("titivate") && "0" != o.titivate) {
var n = o.titivate.split("&");
if (1 == n.length) this.checkFashionState(n[0], e) && (i = parseInt(n[0])); else if (2 == n.length) {
var a = n[0].split(","), s = n[1].split(",");
this.checkSexState(s) && this.checkFashionState(a, e) && (i = parseInt(a[0]));
}
}
return i;
};
t.prototype.checkFashionState = function(t, e) {
void 0 === e && (e = {});
var o = !1, i = p.UserModel.entity.getEquipment(8), n = p.UserModel.entity.getEquipment(9);
e.hasOwnProperty(8) && (i = e[8]);
e.hasOwnProperty(9) && (n = e[9]);
for (var r = 0, a = 1; a < t.length; a++) i && i.id == parseInt(t[a]) ? r += 1 : n && n.id == parseInt(t[a]) && (r += 1);
t.length - 1 == r && (o = !0);
return o;
};
t.prototype.checkSexState = function(t) {
for (var e = !1, o = 0; o < t.length; o++) if (parseInt(t[o]) == d.RoleBaseInfo.sexId) {
e = !0;
break;
}
return e;
};
t.prototype.setStartFashion = function(t) {
this.curYpID = t;
};
t.prototype.isChangeFashion = function() {
var t = {};
for (var e in this.currentFashion) {
var o = p.UserModel.entity.getEquipment(e);
(!o || o && o.id != this.currentFashion[e]) && (t[e] = [ this.currentFashion[e] ]);
}
return !(!t.hasOwnProperty(8) && !t.hasOwnProperty(9));
};
t.prototype.checkRoleFashionSame = function(t) {
void 0 === t && (t = {});
var e = p.UserModel.entity.getEquipment(8), o = p.UserModel.entity.getEquipment(9);
return !(!e || e.id != t[8] || !o || o.id != t[9]);
};
t.prototype.destroy = function() {
this.roleMakeUpItem = {
1: 0,
2: 0,
3: 0,
4: 0,
5: 0
};
};
return t;
}();
o.MakeUpModel = new M();
cc._RF.pop();
}, {
"../battlesystem/Equipment": "Equipment",
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/TimeMgr": "TimeMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./InventoryModel": "InventoryModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./StoreModel": "StoreModel",
"./UserModel": "UserModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],