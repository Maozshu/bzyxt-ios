ShopCardRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ec6fbYDc2RJ74Mq+5d2d9+G", "ShopCardRender");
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
o.ShopCardRender = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/gui/uicomponents/Alert"), l = t("../../../../scripts/mgrs/BundleMgr"), h = t("./MonoplyStateMgr"), u = cc._decorator, d = u.ccclass, g = (u.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bgQuality = null;
e.curIdx = 0;
e.objData = {};
e.curBuffer = {};
e.cardSpr = null;
e.nameLb = null;
e.des = null;
e.propNums = null;
e.coinCost = null;
e.coinSprite = null;
e.getTextNum = null;
e.salePic = null;
e.upgradeSpr = null;
e.tipLabel1 = null;
e.buffData = {};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.cardSpr = this.getPathByNode("cardspr");
this.nameLb = this.getPathByNode("name").getComponent(cc.Label);
this.des = this.getPathByNode("des").getComponent(cc.Label);
this.propNums = this.getPathByNode("numSprite/num");
this.coinCost = this.getPathByNode("dice_jiage/numtxt");
this.coinSprite = this.getPathByNode("dice_jiage/icon");
this.getTextNum = this.getPathByNode("getTextNum");
this.salePic = this.getPathByNode("dice_sellout");
this.upgradeSpr = this.getPathByNode("dice_price");
this.tipLabel1 = this.getPathByNode("dice_price/numT").getComponent(cc.Label);
};
e.prototype.start = function() {
var t = a.getItem(this.objData.itemId, "dicecardshow");
this.setSpriteFrame(this.node, "dafuweng/dice_quality" + t.quality, !0, null, l.default.monolopBundle);
this.setSpriteFrameName(this.cardSpr, "dafuweng/dice_card", "dice_card" + this.objData.itemId, null, l.default.monolopBundle);
var e = 7427 == this.objData.itemId ? "dice_gold" : "dice_lpq";
this.setSpriteFrameName(this.coinSprite, "dafuweng/dice_ui", e, null, l.default.monolopBundle);
this.nameLb.string = c.getText(t.title);
this.des.string = c.getText(t.text);
this.propNums.getComponent(cc.Label).string = this.objData.surplusTimes;
this.coinCost.getComponent(cc.Label).string = this.objData.cost;
this.getTextNum.getComponent(cc.Label).string = "x" + this.objData.num;
this.addButtonListen(this.node, this, this.onClickEvent);
var o = this.buffData, i = this.objData;
if (this.curIdx > 1) {
if (o.hasOwnProperty("buffid") && o.value < 1) {
var s = Math.ceil(100 * o.value);
this.tipLabel1.string = c.getText({
30: "4783",
40: "4782",
50: "4781",
60: "4780",
70: "4779",
80: "4778",
90: "4777"
}[s]);
this.upgradeSpr.active = !0;
this.setSpriteFrameName(this.upgradeSpr, "dafuweng/dice_ui", "dice_pricedown", null, l.default.monolopBundle);
this.coinCost.getComponent(cc.Label).string = (i.cost * o.value).toString();
} else if (o.hasOwnProperty("buffid") && o.value > 1) {
this.upgradeSpr.active = !0;
this.tipLabel1.string = Number(100 * o.value).toString() + "%";
this.setSpriteFrameName(this.upgradeSpr, "dafuweng/dice_ui", "dice_priceup", null, l.default.monolopBundle);
this.coinCost.getComponent(cc.Label).string = (i.cost * o.value).toString();
}
} else this.upgradeSpr.active = !1;
this.salePic.active = 0 == i.surplusTimes;
};
e.prototype.setData = function(t, e, o) {
void 0 === o && (o = {});
this.curIdx = t;
this.objData = e;
this.buffData = o;
};
e.prototype.onClickEvent = function() {
if (0 != this.objData.surplusTimes) {
var t = this, e = a.getItem(this.objData.itemId, "dicecardshow"), o = "", i = parseInt(this.objData.cost);
this.curIdx > 1 && this.buffData.hasOwnProperty("buffid") && (i = parseInt(this.objData.cost) * this.buffData.value);
o = 7427 == this.objData.itemId ? c.getText(4883).replace(/\[1\]/, i) : (o = (o = c.getText(4882).replace(/\[1\]/, i)).replace(/\[2\]/, c.getText(e.title))).replace(/\[3\]/, this.objData.num.toString());
p.default.show(o, [ {
flag: 0,
name: c.getText("332")
}, {
flag: 1,
name: c.getText("333")
} ], function(e) {
0 == e && h.MonoplyState.reqOpenDiceShopItem(t.curIdx, t.objData.itemId, i);
});
}
};
e.prototype.showRefresh = function(t) {
this.salePic.active = 0 == t.surplusTimes;
this.objData.surplusTimes = t.surplusTimes;
this.propNums.getComponent(cc.Label).string = this.objData.surplusTimes;
};
e.prototype.setCurrentBuff = function(t) {
if (this.curIdx > 1 && 0 == t.surplusRound) {
this.buffData = {};
this.upgradeSpr.active = !1;
this.coinCost.getComponent(cc.Label).string = this.objData.cost.toString();
}
};
return n([ d ], e);
}(r.UIComponent));
o.ShopCardRender = g;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"./MonoplyStateMgr": "MonoplyStateMgr"
} ],