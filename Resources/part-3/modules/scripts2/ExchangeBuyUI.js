ExchangeBuyUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "39d01kpt8FLZJm+unOHujxM", "ExchangeBuyUI");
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
}, r = this && this.__read || function(t, e) {
var o = "function" == typeof Symbol && t[Symbol.iterator];
if (!o) return t;
var i, s, n = o.call(t), r = [];
try {
for (;(void 0 === e || e-- > 0) && !(i = n.next()).done; ) r.push(i.value);
} catch (t) {
s = {
error: t
};
} finally {
try {
i && !i.done && (o = n.return) && o.call(n);
} finally {
if (s) throw s.error;
}
}
return r;
}, a = this && this.__spread || function() {
for (var t = [], e = 0; e < arguments.length; e++) t = t.concat(r(arguments[e]));
return t;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ExchangeBuyUI = void 0;
var c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/gameconfigs/LangMgr"), h = t("../../../scripts/gui/uicomponents/UIComponent"), d = t("../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../scripts/core/events/MessageCenter"), g = t("../../../scripts/utils/EvName"), f = t("../../../scripts/gui/uicomponents/Alert"), m = t("../../../scripts/models/HalloweenShopModel"), v = t("../../../scripts/models/InventoryModel"), y = t("../../../scripts/utils/EqUtils"), I = cc._decorator.ccclass, b = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.prefabName = "comUI/tanchuang/SelectItem";
t.curtype = 0;
t.limitType = 0;
t.objectItem = [];
t.curNum = 1;
t.itemsArray = [];
t.limitNum = 0;
t.nameTxt = null;
t.itemDesText = null;
t.amountTxt = null;
t.changeNum = null;
t.numTxt = null;
t.listView = null;
t.renderItem = null;
t.BG1_sprite1_minus1 = null;
t.BG1_sprite1_minus0 = null;
t.BG1_sprite1_plus1 = null;
t.BG1_sprite1_plus10 = null;
t.BG1_sprite1_max = null;
t.BG1_button_b_1 = null;
t.curRealType = 0;
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
this.curtype = 0;
this.limitType = 0;
this.objectItem = [];
this.curNum = 1;
this.itemsArray = [];
this.nameTxt = this.getPathByNode("BG1/name");
this.itemDesText = this.getPathByNode("BG1/scrollview/view/content/desTxt");
this.amountTxt = this.getPathByNode("BG1/amount");
this.changeNum = this.getPathByNode("BG1/sprite1/label1");
this.numTxt = this.getPathByNode("BG1/sprite1/label2");
this.listView = this.getPathByNode("BG1/sprite1/scrollview/view/content");
this.renderItem = this.getPathByNode("BG1/sprite1/scrollview/view/content/item");
this.BG1_sprite1_minus1 = this.getPathByNode("BG1/sprite1/minus1");
this.BG1_sprite1_minus0 = this.getPathByNode("BG1/sprite1/minus10");
this.BG1_sprite1_plus1 = this.getPathByNode("BG1/sprite1/plus1");
this.BG1_sprite1_plus10 = this.getPathByNode("BG1/sprite1/plus10");
this.BG1_sprite1_max = this.getPathByNode("BG1/sprite1/max");
this.BG1_button_b_1 = this.getPathByNode("BG1/button_b_1");
this.addButtonListen(this.BG1_sprite1_minus1, this, this.onSubOneEvent);
this.addButtonListen(this.BG1_sprite1_minus0, this, this.onSubTenEvent);
this.addButtonListen(this.BG1_sprite1_plus1, this, this.onAddbOneEvent);
this.addButtonListen(this.BG1_sprite1_plus10, this, this.onAddbTenEvent);
this.addButtonListen(this.BG1_sprite1_max, this, this.onMaxEvent);
this.addButtonListen(this.BG1_button_b_1, this, this.onBuyCallBack);
this.renderItem.removeFromParent(!1);
};
o.prototype.onDestroy = function() {
e.prototype.onDestroy.call(this);
this.renderItem.destroy();
};
o.prototype.addEventListeners = function() {
u.MessageCenter.on(g.EvName.EXCHANGE_ITEM_SHOP, this.onBuySuccessEvent, this);
};
o.prototype.removeEventListeners = function() {
u.MessageCenter.off(g.EvName.EXCHANGE_ITEM_SHOP, this.onBuySuccessEvent, this);
};
o.prototype.onBuySuccessEvent = function() {
c.PopUpMgr.removePopUp(this.node);
};
o.prototype.setDatas = function(t, e, o, i) {
void 0 === i && (i = 0);
this.curtype = o;
this.limitType = t[1];
this.objectItem = t;
this.limitNum = e;
this.curRealType = i;
this.limitNum >= 0 && (this.curNum = Math.min(this.curNum, this.limitNum));
this.itemsArray = t[4].split("|");
var s = l.getItem(this.objectItem[2], "item");
this.nameTxt.getComponent(cc.Label).string = p.getText(s.Name);
this.itemDesText.getComponent(cc.Label).string = p.getText(s.Description) + v.InventoryModel.getCycleNotRemainDes(s);
this.amountTxt.getComponent(cc.Label).string = p.getText("3266") + ":" + d.RoleBaseInfo.getItemNum(this.objectItem[2]);
this.showBaseData();
};
o.prototype.showBaseData = function() {
var t = 1329, e = [ 1329, 5019, 7467 ];
t = e[this.curtype];
1 == this.curtype ? t = (e = [ 1329, 1329, 5913, 5019 ])[this.limitType] : 0 == this.curtype && (1 == this.curRealType ? t = 1329 : 2 == this.curRealType ? t = 7467 : 3 == this.curRealType ? t = 6015893 : 4 == this.curRealType && (t = 6015894));
81 == m.HalloweenShopModel.getNpcType() && (t = (e = [ 1329, 1329, 5913, 5019 ])[this.limitType]);
-1 == this.limitNum ? this.changeNum.getComponent(cc.Label).string = p.getText(t) + ":∞" : this.changeNum.getComponent(cc.Label).string = p.getText(t) + ":" + this.limitNum.toString();
this.numTxt.getComponent(cc.Label).string = this.curNum.toString();
this.setCurrentPay();
};
o.prototype.setCurrentPay = function() {
for (var t = this.objectItem[4].split("|"), e = "", o = 0; o < t.length; o++) {
var i = t[o].split(","), s = l.getItem(i[0], "item"), n = this.getItemNum(i[0]);
e = o == t.length - 1 ? e + p.getText(s.Name) + ":" + parseInt(i[1]) * this.curNum + "/" + n.toString() : e + p.getText(s.Name) + ":" + parseInt(i[1]) * this.curNum + "/" + n.toString() + "\n";
}
this.listView.removeAllChildren();
var r = cc.instantiate(this.renderItem);
r.getComponent(cc.Label).string = e;
this.listView.addChild(r);
};
o.prototype.onSubOneEvent = function() {
this.onEnterCallBack(1);
};
o.prototype.onSubTenEvent = function() {
this.onEnterCallBack(0);
};
o.prototype.onAddbOneEvent = function() {
this.onEnterCallBack(2);
};
o.prototype.onAddbTenEvent = function() {
this.onEnterCallBack(3);
};
o.prototype.onMaxEvent = function() {
this.curNum = Math.min.apply(Math, a(this.objectItem[4].split("|").map(function(t) {
var e = r(t.split(","), 2), o = e[0], i = e[1];
return Math.floor(d.RoleBaseInfo.getItemNum(+o) / +i);
})));
this.limitNum >= 0 && (this.curNum = Math.min(this.limitNum, this.curNum));
this.setCurrentPay();
this.numTxt.getComponent(cc.Label).string = this.curNum.toString();
};
o.prototype.isCostEquipLocked = function() {
for (var t = this.objectItem[4].split("|"), e = 0; e < t.length; e++) {
var o = t[e].split(",")[0], i = l.getItem(o, "item");
if (i && 1 == i.Type && v.InventoryModel.checkEquipLocked(o)) return !0;
}
return !1;
};
o.prototype.onBuyCallBack = function() {
if (this.judgeCostItem()) f.default.show(p.getText("1455")); else if (this.isCostEquipLocked()) f.default.show(p.getText(6000166)); else if (this.curNum > 0 && (-1 == this.limitNum || this.limitNum >= this.curNum)) {
var t = this, e = l.getItem(this.objectItem[2], "item"), o = p.getText(4644).replace(/\[1\]/, this.curNum).replace(/\[2\]/, p.getText(e.Name));
0 == this.curtype && (o += "\n" + p.getText(4645) + d.RoleBaseInfo.getItemNum(this.objectItem[2]));
f.default.show(o, [ {
flag: 0,
name: p.getText("332")
}, {
flag: 1,
name: p.getText("333")
} ], function(e) {
0 == e && t.startBuyReqCallBack();
});
}
};
o.prototype.startBuyReqCallBack = function() {
var e = this;
0 == this.curtype ? Promise.resolve().then(function() {
return t("../../../scripts/models/ExchangeModel");
}).then(function(t) {
t.ExchangeModel.reqExchangeBuy(e.objectItem[0], e.curNum);
}) : 2 == this.curtype ? Promise.resolve().then(function() {
return t("../../../scripts3/model3/MonopoModel");
}).then(function(t) {
t.MonopoModel.reqExchangeItem(e.objectItem[0], e.curNum);
}) : Promise.resolve().then(function() {
return t("../../../scripts/models/HalloweenShopModel");
}).then(function(t) {
t.HalloweenShopModel.reqExchangeItem(e.objectItem[0], e.curNum);
});
};
o.prototype.onEnterCallBack = function(t) {
var e = this.curNum;
0 == t ? this.curNum -= 10 : 1 == t ? this.curNum -= 1 : 2 == t ? this.curNum += 1 : 3 == t && (this.curNum += 10);
-1 != this.limitNum && this.curNum >= this.limitNum && (this.curNum = this.limitNum);
this.curNum <= 0 && (this.curNum = 0);
if (this.judgeCostItem()) this.curNum = e; else {
this.setCurrentPay();
this.numTxt.getComponent(cc.Label).string = this.curNum.toString();
}
};
o.prototype.getItemNum = function(t) {
var e = l.getItem(t, "item");
return e && 1 == e.Type ? y.EqUtils.equipNum(t) : d.RoleBaseInfo.getItemNum(t);
};
o.prototype.judgeCostItem = function() {
for (var t = !1, e = this.objectItem[4].split("|"), o = 0; o < e.length; o++) {
var i = e[o].split(",");
if (this.getItemNum(i[0]) < parseInt(i[1]) * this.curNum) {
t = !0;
break;
}
}
return t;
};
return n([ I ], o);
}(h.UIComponent);
o.ExchangeBuyUI = b;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/ExchangeModel": void 0,
"../../../scripts/models/HalloweenShopModel": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EqUtils": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts3/model3/MonopoModel": void 0
} ],