BuildUpgradeUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "61478aJdFxN079akE59+JaB", "BuildUpgradeUI");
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
o.BuildUpgradeUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/mgrs/BundleMgr"), l = t("../../../model3/MonopoModel"), h = cc._decorator, u = h.ccclass, d = (h.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.level = 0;
e.upgradeBtnTxt = null;
e.titleTxt = null;
e.moneyTxt = null;
e.upgradeBtn = null;
e.desTxt = null;
e.txtList = [];
e.txtList1 = [];
e.iconNodeone = null;
e.iconNodeArr = [];
e.newNodeAy = [];
e.moneyNode = null;
e.rewardiconList = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.titleTxt = this.getPathByNode("title").getComponent(cc.Label);
this.upgradeBtn = this.getPathByNode("Button");
this.upgradeBtnTxt = this.getPathByNode("Button/Background/Label").getComponent(cc.Label);
this.desTxt = this.getPathByNode("bsp/label3").getComponent(cc.Label);
this.moneyNode = this.getPathByNode("dice_lpq");
this.moneyTxt = this.getPathByNode("numbers");
var e = this.getPathByNode("bsp/newNode1/label1").getComponent(cc.Label), o = this.getPathByNode("bsp/newNode1/label2").getComponent(cc.Label);
this.txtList1.push(e);
this.txtList1.push(o);
this.iconNodeone = this.getPathByNode("bsp/newNode1/icon");
var i = this.getPathByNode("bsp/newNode2/label1_0").getComponent(cc.Label), s = this.getPathByNode("bsp/newNode2/label2_0").getComponent(cc.Label), n = this.getPathByNode("bsp/newNode2/label1_1").getComponent(cc.Label), r = this.getPathByNode("bsp/newNode2/label2_1").getComponent(cc.Label);
this.txtList.push(i);
this.txtList.push(s);
this.txtList.push(n);
this.txtList.push(r);
this.newNodeAy.push(this.getPathByNode("bsp/newNode1"));
this.newNodeAy.push(this.getPathByNode("bsp/newNode2"));
this.iconNodeArr.push(this.getPathByNode("bsp/newNode2/icon0"));
this.iconNodeArr.push(this.getPathByNode("bsp/newNode2/icon1"));
var a = this.getPathByNode("bsp/newNode1/dice_xxb"), c = this.getPathByNode("bsp/newNode2/dice_xxb0"), p = this.getPathByNode("bsp/newNode2/dice_xxb1");
this.rewardiconList.push(a);
this.rewardiconList.push(c);
this.rewardiconList.push(p);
};
e.prototype.start = function() {
this.titleTxt.string = c.getText(this.level > 0 ? 4813 : 4880);
this.addButtonListen(this.upgradeBtn, this, this.onUpgradeLevel);
this.level > 0 && this.level < 5 ? this.upgradeBtnTxt.string = c.getText(4820) : this.level >= 5 ? this.upgradeBtn.active = !1 : this.upgradeBtnTxt.string = c.getText(634);
var t = this.level;
0 == this.level && (t = 1);
var e = a.getItem(t, "dicebuilding"), o = a.getItem(e.box, "item"), i = c.getText(4821).replace(/\[1\]/, c.getText(o.Name));
this.desTxt.string = i;
this.showUpgradeUI();
};
e.prototype.setData = function(t) {
this.level = t;
};
e.prototype.showUpgradeUI = function() {
var t = this.level;
0 == t && (t = 1);
var e = a.getItem(t, "dicebuilding");
if (this.level > 0 && this.level < 5) {
this.newNodeAy[0].active = !1;
this.newNodeAy[1].active = !0;
this.txtList[0].string = "LV." + t + "  " + c.getText(e.name);
this.txtList[1].string = c.getText(4812).replace(/\[1\]/, e.capacity);
var o = a.getItem(this.level + 1, "dicebuilding");
this.txtList[2].string = "LV." + Math.ceil(this.level + 1) + "  " + c.getText(o.name);
this.txtList[3].string = c.getText(4812).replace(/\[1\]/, o.capacity);
this.setSpriteFrameName(this.iconNodeArr[0], "dafuweng/dice_ui", e.picture, null, p.default.monolopBundle);
this.setSpriteFrameName(this.iconNodeArr[1], "dafuweng/dice_ui", o.picture, null, p.default.monolopBundle);
} else {
this.newNodeAy[0].active = !0;
this.newNodeAy[1].active = !1;
this.txtList1[0].string = "LV." + t + "  " + c.getText(e.name);
this.txtList1[1].string = c.getText(4812).replace(/\[1\]/, e.capacity);
this.setSpriteFrameName(this.iconNodeone, "dafuweng/dice_ui", e.picture, null, p.default.monolopBundle);
}
this.showChangeReward(this.level);
if (t < 5) this.showCostNum(); else {
this.moneyNode.active = !1;
this.moneyTxt.active = !1;
}
};
e.prototype.showCostNum = function() {
var t = a.getItem(this.level + 1, "dicebuilding");
this.moneyTxt.getComponent(cc.Label).string = t.price.toString();
};
e.prototype.onUpgradeLevel = function() {
if (this.level < 5) {
var t = a.getItem(this.level + 1, "dicebuilding");
l.MonopoModel.buildGrid(this.level, t.price);
}
};
e.prototype.showChangeReward = function(t) {
if (l.MonopoModel.getMonolopActiveState()) if (t > 0 && t < 5) {
this.setSpriteFrameName(this.rewardiconList[1], "dafuweng/dice_ui", "dice_xxb", null, p.default.monolopBundle);
this.setSpriteFrameName(this.rewardiconList[2], "dafuweng/dice_ui", "dice_xxb", null, p.default.monolopBundle);
} else this.setSpriteFrameName(this.rewardiconList[0], "dafuweng/dice_ui", "dice_xxb", null, p.default.monolopBundle);
};
return n([ u ], e);
}(r.UIComponent));
o.BuildUpgradeUI = d;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../model3/MonopoModel": "MonopoModel"
} ],