SchoolShopUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b0f51Hmq85DfJE//d74iYMt", "SchoolShopUI");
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
o.SchoolShopUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/mgrs/BundleMgr"), h = t("../../../scripts/mgrs/LayerMgr"), d = t("../../../scripts/models/SchoolModel"), u = t("../../../scripts/utils/EvName"), g = t("../../../scripts/gui/uicomponents/UIComponent"), f = t("../../../scripts/models/InventoryModel"), m = cc._decorator.ccclass, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "menpai/MenpaiShopUI";
e.backBtn = null;
e.titleLabel = null;
e.icon = null;
e.tipsBtn = null;
e.desLabel = null;
e.content = null;
e.btns = [];
e.numLabel = null;
e.moneylabel = null;
e.buyIcon = null;
e.totalLabel = null;
e.buyBtn = null;
e.button = null;
e.item = null;
e.svList = [];
e.itemNum = 0;
e._currentSelectItem = null;
e.currentScrollIndex = -1;
e.maxNum = 0;
e.numName = "";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.backBtn = this.getPathByNode("bg1/button");
this.addButtonListen(this.backBtn, this, this.onBackClick);
this.titleLabel = this.getPathByNode("background/bg_002/label");
this.icon = this.getPathByNode("background/bg_002/icon");
this.moneylabel = this.getPathByNode("background/bg_002/moneyback/Label");
this.desLabel = this.getPathByNode("background/Bg/TopBg/ScrollView/view/content/DesLabel");
this.content = this.getPathByNode("background/Bg/SelectNode/ScrollView/view/content");
for (var e = 0; e < 4; e++) {
var o = this.getPathByNode("background/Bg/DownBg/Button_" + (e + 1));
this.addButtonListen(o, this, this.onAddClick, e);
this.btns.push(o);
}
this.numLabel = this.getPathByNode("background/Bg/DownBg/NumLabel");
this.buyIcon = this.getPathByNode("background/Bg/DownBg/sprite");
this.totalLabel = this.getPathByNode("background/Bg/DownBg/CostNum");
this.buyBtn = this.getPathByNode("background/Bg/DownBg/BuyButton");
this.addButtonListen(this.buyBtn, this, this.onBuyClick);
this.button = this.getPathByNode("background/Bg/button");
this.addButtonListen(this.button, this, this.onClick);
this.item = this.getPathByNode("Item");
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(u.EvName.SELECT_SCHOOL_SHOP_ITEM_EVENT, this.selectItemEvent, this);
c.MessageCenter.on(u.EvName.REFRESH_SCHOOL_CONTRIBUTION, this.refreshSchoolContribution, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(u.EvName.SELECT_SCHOOL_SHOP_ITEM_EVENT, this.selectItemEvent, this);
c.MessageCenter.off(u.EvName.REFRESH_SCHOOL_CONTRIBUTION, this.refreshSchoolContribution, this);
};
e.prototype.start = function() {
this.setSpriteFrame(this.buyIcon, "ui/menpai/sect_" + d.SchoolModel.othenSchool);
var t = a.getSchool(d.SchoolModel.othenSchool);
this.titleLabel.getComponent(cc.Label).string = t + a.getText(90);
this.setSpriteFrame(this.icon, "ui/menpai/sect_" + d.SchoolModel.othenSchool);
this.addItem(this.data);
this.currentScrollIndex = 0;
this.data = r.getSectShopData(d.SchoolModel.othenSchool);
var e = d.SchoolModel.schoolTaskData.schoolContribution[d.SchoolModel.othenSchool];
if (e && e.length > 0) {
this.moneylabel.getComponent(cc.Label).string = e[0];
this.maxNum = Math.floor(e[0] / this.data[this.currentScrollIndex].price);
} else {
this.moneylabel.getComponent(cc.Label).string = "0";
this.maxNum = Math.floor(0 / this.data[this.currentScrollIndex].price);
}
var o = r.getItem(this.data[0].item, "item");
this.desLabel.getComponent(cc.Label).string = a.getText(this.data[0].item_describe) + f.InventoryModel.getCycleNotRemainDes(o);
0 == this.maxNum && (this.itemNum = 0);
this.totalLabel.getComponent(cc.Label).string = this.data[this.currentScrollIndex].price * this.itemNum + " " + this.numName;
this.numLabel.getComponent(cc.Label).string = this.itemNum.toString();
};
e.prototype.selectItemEvent = function(t, e) {
this.itemNum = 0;
this._currentSelectItem && this._currentSelectItem.selectEvent(!1);
this.currentScrollIndex = e;
this._currentSelectItem = this.svList[e].getComponent("SchoolShopRenderUI");
this._currentSelectItem.selectEvent(!0);
var o = r.getItem(this.data[e].item, "item");
this.desLabel.getComponent(cc.Label).string = a.getText(this.data[e].item_describe) + f.InventoryModel.getCycleNotRemainDes(o);
var i = d.SchoolModel.schoolTaskData.schoolContribution[d.SchoolModel.othenSchool];
i && i.length > 0 ? this.maxNum = Math.floor(i[0] / this.data[this.currentScrollIndex].price) : this.maxNum = Math.floor(0 / this.data[this.currentScrollIndex].price);
this.maxNum > 0 ? this.itemNum = 1 : this.itemNum = 0;
this.totalLabel.getComponent(cc.Label).string = this.data[this.currentScrollIndex].price * this.itemNum + " " + this.numName;
this.numLabel.getComponent(cc.Label).string = this.itemNum.toString();
};
e.prototype.refreshSchoolContribution = function() {
var t = d.SchoolModel.schoolTaskData.schoolContribution[d.SchoolModel.othenSchool];
if (t && t.length > 0) {
this.moneylabel.getComponent(cc.Label).string = t[0];
this.maxNum = Math.floor(t[0] / this.data[this.currentScrollIndex].price);
if (this.itemNum > this.maxNum) {
this.itemNum = this.maxNum;
this.totalLabel.getComponent(cc.Label).string = this.data[this.currentScrollIndex].price * this.itemNum + " " + this.numName;
this.numLabel.getComponent(cc.Label).string = this.itemNum.toString();
}
} else {
this.moneylabel.getComponent(cc.Label).string = "0";
this.maxNum = Math.floor(0 / this.data[this.currentScrollIndex].price);
if (this.itemNum > this.maxNum) {
this.itemNum = this.maxNum;
this.totalLabel.getComponent(cc.Label).string = this.data[this.currentScrollIndex].price * this.itemNum + " " + this.numName;
this.numLabel.getComponent(cc.Label).string = this.itemNum.toString();
}
}
this._currentSelectItem && this._currentSelectItem.start();
};
e.prototype.onBackClick = function() {
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.onAddClick = function(t) {
if (!(this.currentScrollIndex < 0)) {
var e = t.node.tag1;
0 == e && this.itemNum >= 10 ? this.itemNum -= 10 : 0 == e && this.itemNum < 10 ? this.itemNum = 0 : 1 == e && this.itemNum >= 1 ? this.itemNum-- : 2 == e ? this.itemNum++ : 3 == e && (this.itemNum += 10);
this.maxNum < this.itemNum && (this.itemNum = this.maxNum);
this.totalLabel.getComponent(cc.Label).string = this.data[this.currentScrollIndex].price * this.itemNum + " " + this.numName;
this.numLabel.getComponent(cc.Label).string = this.itemNum.toString();
}
};
e.prototype.onBuyClick = function() {
this.itemNum > 0 && d.SchoolModel.reqBuySchoolShop(this.data[this.currentScrollIndex].ID, this.itemNum);
};
e.prototype.onClick = function() {
p.default.prefabs.load("menpai/MyGongxian", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
l.PopUpMgr.addPopUp(o, h.LayerMgr.popUpLayer, 2, !0);
o.addComponent("MyContributionUI");
});
};
e.prototype.addItem = function(t) {
for (var e = 0; e < t.length; e++) {
var o = cc.instantiate(this.item);
o.active = !0;
this.content.addChild(o);
o.addComponent("SchoolShopRenderUI").setData(t[e], e);
this.svList.push(o);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
return n([ m ], e);
}(g.UIComponent);
o.SchoolShopUI = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/SchoolModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],