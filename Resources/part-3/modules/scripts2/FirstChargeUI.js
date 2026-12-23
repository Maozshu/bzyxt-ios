FirstChargeUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f07a6jm8fpDFJQRDpfp5yj3", "FirstChargeUI");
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
o.FirstChargeUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/models/RoleOtherInfo"), p = t("../../../scripts/models/HomeActiveModel"), h = t("../../../scripts/models/StoreModel"), d = t("../../../scripts/core/events/MessageCenter"), u = t("../../../scripts/utils/EvName"), g = t("../../../scripts/models/ActiveModel"), f = cc._decorator, m = f.ccclass, v = (f.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btnLabel = null;
e.btnBg = null;
e.lock = !1;
e.gotReward = !1;
e.prefabName = "activeUI/FirstChargeUI";
e.chargeBtn1 = null;
e.chargeBtnLabel1 = null;
e.chargeBtn2 = null;
e.chargeBtnLabel2 = null;
e.content = null;
e.itemNode = null;
e.priceArr = [];
e.idArr1 = [];
e.idArr2 = [];
e.itemData = [];
e.price1Index = 0;
e.price2Index = 0;
e.btnMask = null;
e.iconArr1 = [];
e.iconLabelArr1 = [];
e.iconNumArr1 = [];
e.iconArr2 = [];
e.iconLabelArr2 = [];
e.iconNumArr2 = [];
e.caishen = null;
e.bg2 = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.caishen = this.getPathByNode("caishen");
this.caishen.active = !0;
this.btnLabel = this.getPathByNode("GetBtn/BtnLabel");
this.btnBg = this.getPathByNode("GetBtn");
this.btnMask = this.getPathByNode("GetBtn/mask");
this.addButtonListen(this.btnBg, this, this.onFirstReward);
this.chargeBtn1 = this.getPathByNode("scrollview/view/content/bg1/chargeGetBtn");
this.addButtonListen(this.chargeBtn1, this, this.onChargeAwardBtn1);
this.chargeBtnLabel1 = this.getPathByNode("scrollview/view/content/bg1/chargeGetBtn/BtnLabel");
for (var e = 1; e < 4; e++) for (var o = 1; o < 4; o++) {
var i = this.getPathByNode("scrollview/view/content/bg1/item" + e + "/objframe" + o + "/obj"), s = this.getPathByNode("scrollview/view/content/bg1/item" + e + "/objframe" + o + "/label"), n = this.getPathByNode("scrollview/view/content/bg1/item" + e + "/objframe" + o + "/num");
this.iconArr1.push(i);
this.iconLabelArr1.push(s);
this.iconNumArr1.push(n);
}
this.chargeBtn2 = this.getPathByNode("scrollview/view/content/bg2/chargeGetBtn");
this.addButtonListen(this.chargeBtn2, this, this.onChargeAwardBtn2);
this.chargeBtnLabel2 = this.getPathByNode("scrollview/view/content/bg2/chargeGetBtn/BtnLabel");
for (e = 1; e < 4; e++) for (o = 1; o < 4; o++) {
i = this.getPathByNode("scrollview/view/content/bg2/item" + e + "/objframe" + o + "/obj"), 
s = this.getPathByNode("scrollview/view/content/bg2/item" + e + "/objframe" + o + "/label"), 
n = this.getPathByNode("scrollview/view/content/bg2/item" + e + "/objframe" + o + "/num");
this.iconArr2.push(i);
this.iconLabelArr2.push(s);
this.iconNumArr2.push(n);
}
this.bg2 = this.getPathByNode("scrollview");
};
e.prototype.start = function() {
this.itemData = this.data.rechargedData;
var t = l.RoleOtherInfo.activeObj[1];
if (0 == t) {
this.btnLabel.getComponent(cc.Label).string = a.getText(1021);
this.btnBg.getComponent(cc.Button).interactable = !1;
this.btnMask.active = !0;
this.gotReward = !0;
} else if (1 == t) {
this.btnLabel.getComponent(cc.Label).string = a.getText(289);
this.btnBg.getComponent(cc.Button).interactable = !0;
this.btnMask.active = !1;
} else {
this.btnLabel.getComponent(cc.Label).string = a.getText(593);
this.btnBg.getComponent(cc.Button).interactable = !0;
this.btnMask.active = !1;
}
if (this.data.rechargedData) {
this.bg2.active = !0;
this.getPriceArr();
this.checkOpenState();
this.showPrice1Btn();
this.showPrice2Btn();
this.showIconList();
} else this.bg2.active = !1;
};
e.prototype.addEventListeners = function() {
d.MessageCenter.on(u.EvName.FIRST_RECHARGE_REWRAD, this.onFirstChargeReward, this);
d.MessageCenter.on(u.EvName.GET_RECHARGED_REWARD, this.onAccReChargedReward, this);
d.MessageCenter.on(u.EvName.UPDATE_RECHARGED_BUTTON, this.onUpdateChargeState, this);
d.MessageCenter.on(u.EvName.UPDATE_RECHARGED_DATA, this.onUpdateChargeData, this);
};
e.prototype.removeEventListeners = function() {
d.MessageCenter.off(u.EvName.FIRST_RECHARGE_REWRAD, this.onFirstChargeReward, this);
d.MessageCenter.off(u.EvName.GET_RECHARGED_REWARD, this.onAccReChargedReward, this);
d.MessageCenter.off(u.EvName.UPDATE_RECHARGED_BUTTON, this.onUpdateChargeState, this);
d.MessageCenter.off(u.EvName.UPDATE_RECHARGED_DATA, this.onUpdateChargeData, this);
};
e.prototype.showIconList = function() {
for (var t = c.getTable("acc_recharged"), e = 1; e < 4; e++) this.showIconUI1(t[e], e - 1);
for (var o = 4; o < 7; o++) this.showIconUI2(t[o], o - 4);
};
e.prototype.onUpdateChargeState = function() {
g.ActiveModel.reqGetRecharged(1);
};
e.prototype.onUpdateChargeData = function(t, e) {
this.itemData = e.rechargedData;
this.getPriceArr();
this.checkOpenState();
this.showPrice1Btn();
this.showPrice2Btn();
};
e.prototype.showIconUI1 = function(t, e) {
for (var o = t.reward.split("|"), i = [], s = 0; s < o.length; s++) {
i = o[s].split(",");
var n = c.getItem(i[0], "item");
this.setSpriteFrameName(this.iconArr1[3 * e + s], "precious", "precious" + i[0], null, cc.assetManager.getBundle("store"));
this.iconNumArr1[3 * e + s].getComponent(cc.Label).string = i[1];
this.iconLabelArr1[3 * e + s].getComponent(cc.Label).string = a.getText(n.Name);
}
};
e.prototype.showIconUI2 = function(t, e) {
for (var o = t.reward.split("|"), i = [], s = 0; s < o.length; s++) {
i = o[s].split(",");
var n = c.getItem(i[0], "item");
this.setSpriteFrameName(this.iconArr2[3 * e + s], "precious", "precious" + i[0], null, cc.assetManager.getBundle("store"));
this.iconNumArr2[3 * e + s].getComponent(cc.Label).string = i[1];
this.iconLabelArr2[3 * e + s].getComponent(cc.Label).string = a.getText(n.Name);
}
};
e.prototype.getPriceArr = function() {
for (var t in this.itemData) this.priceArr.push(t);
for (var t in this.itemData[this.priceArr[0]].id) this.idArr1.push(t);
for (var t in this.itemData[this.priceArr[1]].id) this.idArr2.push(t);
};
e.prototype.checkOpenState = function() {
var t = this.itemData[this.priceArr[0]].id, e = this.itemData[this.priceArr[1]].id;
2 == t[this.idArr1[this.idArr1.length - 1]] && 2 == e[this.idArr2[this.idArr2.length - 1]] && (g.ActiveModel.rechargedIsEnd = 1);
};
e.prototype.showPrice1Btn = function() {
var t = this.itemData[this.priceArr[0]].id;
if (0 != t[this.idArr1[0]]) for (var e = 0; e < this.idArr1.length; e++) {
if (0 == t[this.idArr1[e]]) return;
if (1 == t[this.idArr1[e]]) {
this.price1Index = this.idArr1[e];
this.chargeBtnLabel1.getComponent(cc.Label).string = a.getText(593);
this.chargeBtn1.getComponent(cc.Button).interactable = !0;
break;
}
if (2 == t[this.idArr1[e]]) {
this.chargeBtnLabel1.getComponent(cc.Label).string = a.getText(1021);
this.chargeBtn1.getComponent(cc.Button).interactable = !1;
}
} else {
this.chargeBtnLabel1.getComponent(cc.Label).string = a.getText(289);
this.chargeBtn1.getComponent(cc.Button).interactable = !0;
}
};
e.prototype.showPrice2Btn = function() {
var t = this.itemData[this.priceArr[1]].id;
if (0 != t[this.idArr2[0]]) for (var e = 0; e < this.idArr2.length; e++) {
if (0 == t[this.idArr2[e]]) return;
if (1 == t[this.idArr2[e]]) {
this.price2Index = this.idArr2[e];
this.chargeBtnLabel2.getComponent(cc.Label).string = a.getText(593);
this.chargeBtn2.getComponent(cc.Button).interactable = !0;
break;
}
if (2 == t[this.idArr2[e]]) {
this.chargeBtnLabel2.getComponent(cc.Label).string = a.getText(1021);
this.chargeBtn2.getComponent(cc.Button).interactable = !1;
}
} else {
this.chargeBtnLabel2.getComponent(cc.Label).string = a.getText(289);
this.chargeBtn2.getComponent(cc.Button).interactable = !0;
}
};
e.prototype.onFirstChargeReward = function(t, e) {
if (0 == e) {
this.btnLabel.getComponent(cc.Label).string = a.getText(1021);
this.btnBg.getComponent(cc.Button).interactable = !1;
this.btnMask.active = !0;
this.gotReward = !0;
} else if (1 == e) {
this.btnLabel.getComponent(cc.Label).string = a.getText(289);
this.btnBg.getComponent(cc.Button).interactable = !0;
this.btnMask.active = !1;
} else {
this.btnLabel.getComponent(cc.Label).string = a.getText(593);
this.btnBg.getComponent(cc.Button).interactable = !0;
this.btnMask.active = !1;
}
};
e.prototype.onFirstReward = function() {
var t = this;
if (!this.gotReward && !this.lock) {
this.lock = !0;
this.scheduleOnce(function() {
t.lock = !1;
}, 1);
var e = l.RoleOtherInfo.activeObj[1];
2 == e ? p.HomeActiveModel.reqFirstPayReward() : 1 == e && h.StoreModel.reqStoreList({
back: 0
});
}
};
e.prototype.onChargeAwardBtn1 = function() {
0 == this.price1Index ? h.StoreModel.reqStoreList({
back: 0
}) : g.ActiveModel.reqRechargedAward(parseInt(this.price1Index));
};
e.prototype.onChargeAwardBtn2 = function() {
0 == this.price2Index ? h.StoreModel.reqStoreList({
back: 0
}) : g.ActiveModel.reqRechargedAward(parseInt(this.price2Index));
};
e.prototype.onAccReChargedReward = function(t, e) {
this.itemData = e.rechargedData;
this.getPriceArr();
this.checkOpenState();
this.showPrice1Btn();
this.showPrice2Btn();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
g.ActiveModel.destroy();
};
return n([ m ], e);
}(r.UIComponent));
o.FirstChargeUI = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/ActiveModel": void 0,
"../../../scripts/models/HomeActiveModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/StoreModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],