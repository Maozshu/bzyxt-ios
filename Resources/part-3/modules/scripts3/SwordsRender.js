SwordsRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f88cdUcIlhFn6iqPqYy/sLO", "SwordsRender");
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
o.SwordsRender = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../model3/SwordsManModel"), l = t("../../../../scripts/models/RumorModel"), h = t("../../../../scripts/mgrs/TimeMgr"), u = t("../../../../scripts/mgrs/BundleMgr"), d = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), g = t("../../../../scripts/mgrs/LayerMgr"), m = t("../../../../scripts/gui/uicomponents/Alert"), f = cc._decorator, y = f.ccclass, v = (f.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.numLabel = null;
e.nameLabel = null;
e.desLabel1 = null;
e.desLabel2 = null;
e.btLabel = null;
e.iconSprite = null;
e.timeLabel = null;
e.itemNodeAy = [];
e.rewardAy = [];
e.itemNameAy = [];
e.itemNumAy = [];
e.itemIconAy = [];
e.buyBtn = null;
e.curID = 0;
e.hotSpri = null;
e.newSpri = null;
e.rewardNode = null;
e.tagSpr = null;
e.moneyIconAy = [];
e.lineSpr = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.tagSpr = this.getPathByNode("bg1/tag1");
this.lineSpr = this.getPathByNode("bg1/line_H");
this.numLabel = this.getPathByNode("bg1/tag1/label1").getComponent(cc.Label);
this.btLabel = this.getPathByNode("bg1/chargeGetBtn/BtnLabel").getComponent(cc.Label);
this.desLabel1 = this.getPathByNode("bg1/desLabel1").getComponent(cc.Label);
this.desLabel2 = this.getPathByNode("bg1/desLabel2").getComponent(cc.RichText);
this.iconSprite = this.getPathByNode("bg1/iconSpr");
this.timeLabel = this.getPathByNode("bg1/tLabel");
for (var e = 0; e < 4; e++) {
var o = this.getPathByNode("bg1/ItemFrame/view/content/Item" + e), i = this.getPathByNode("bg1/ItemFrame/view/content/Item" + e + "/Icon"), s = this.getPathByNode("bg1/ItemFrame/view/content/Item" + e + "/Name"), n = this.getPathByNode("bg1/ItemFrame/view/content/Item" + e + "/Amount");
this.addButtonListen(o, this, this.onSelectItemCallBack, e);
this.itemNodeAy.push(o);
this.itemNameAy.push(s);
this.itemNumAy.push(n);
this.itemIconAy.push(i);
}
this.buyBtn = this.getPathByNode("bg1/chargeGetBtn");
this.addButtonListen(this.buyBtn, this, this.onTapBuyCallBack);
this.hotSpri = this.getPathByNode("bg1/tag1/icon_hot");
this.newSpri = this.getPathByNode("bg1/tag1/icon_new");
this.rewardNode = this.getPathByNode("bg1/reward");
this.addButtonListen(this.rewardNode, this, this.showRewadInfoCallBack);
this.moneyIconAy[2] = this.getPathByNode("bg1/tag1/jinyuanbao");
this.moneyIconAy[1] = this.getPathByNode("bg1/tag1/shopgold");
};
e.prototype.start = function() {
this.desLabel1.string = a.getText(this.data[3]);
this.desLabel2.string = a.getText(this.data[4]);
this.numLabel.string = this.data[6].toString();
this.tagSpr.active = 3 == this.data[1];
this.setSpriteFrame(this.iconSprite, "ui/swords/" + this.data[11].toString());
for (var t = cc.assetManager.getBundle("store"), e = 0; e < this.rewardAy.length; e++) {
this.itemNodeAy[e].active = !0;
var o = c.getItem(this.rewardAy[e][0], "item");
this.itemNameAy[e].getComponent(cc.Label).string = a.getText(o.Name);
this.itemNumAy[e].getComponent(cc.Label).string = this.rewardAy[e][1].toString();
this.setSpriteFrameName(this.itemIconAy[e], "precious", "precious" + this.rewardAy[e][0], null, t);
}
2 == this.data[1] ? this.btLabel.string = a.getText("6002729") : 1 == this.data[1] ? this.btLabel.string = a.getText("6003085") : this.btLabel.string = a.getText("6002727");
this.hotSpri.active = 1 == this.data[12];
this.newSpri.active = 2 == this.data[12];
var i = this.data[13].split("|");
"0" != this.data[13] && i.length > 0 ? this.rewardNode.active = !0 : this.rewardNode.active = !1;
this.moneyIconAy[1].active = 1 == this.data[5];
this.moneyIconAy[2].active = 2 == this.data[5];
this.lineSpr.active = this.rewardAy.length > 0;
0 == this.data[1] ? this.buyBtn.active = !1 : this.buyBtn.active = !0;
};
e.prototype.setData = function(t, e) {
this.data = t;
for (var o = 7; o < 11; o++) t[o].length > 0 && this.rewardAy.push(t[o]);
this.curID = e;
};
e.prototype.update = function() {
if (0 != this.data[0]) {
var t = h.TimeMgr.getSTimestamp();
if (this.data[0] > t) {
var e = this.data[0] - t;
this.timeLabel.active = !0;
this.timeLabel.getComponent(cc.Label).string = a.getText("6002728").replace(/\[1\]/, l.RumorModel.showSecond2DayTime(e / 1e3));
} else this.timeLabel.active = !1;
}
};
e.prototype.onTapBuyCallBack = function() {
if (1 == this.data[1]) p.SwordsManModel.reqRewardGift(this.curID); else if (3 == this.data[1]) {
var t = a.getText("6003089");
2 == this.data[5] && (t = a.getText("6003090"));
var e = this;
m.default.show(t, [ {
flag: 0,
name: a.getText("332")
}, {
flag: 1,
name: a.getText("333")
} ], function(t) {
0 == t && p.SwordsManModel.reqBuyGift(e.curID);
});
}
};
e.prototype.buyStateFunc = function(t) {
this.data[0] = t.time;
this.data[1] = t.state;
this.tagSpr.active = !1;
0 == this.data[1] ? this.buyBtn.active = !1 : this.buyBtn.active = !0;
this.showState();
};
e.prototype.updateBtnState = function(t) {
this.data[1] = t.state;
this.showState();
};
e.prototype.showState = function() {
2 == this.data[1] ? this.btLabel.string = a.getText("6002729") : 1 == this.data[1] ? this.btLabel.string = a.getText("6003085") : this.btLabel.string = a.getText("6002727");
};
e.prototype.showRewadInfoCallBack = function() {
var t = this;
u.default.prefabs.load("storeUI/DailyGiftUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.addComponent("StoreDailyGiftUI").setData({
award: t.data[13],
name2: 6003094,
des: 6003095
}, !1);
d.PopUpMgr.addPopUp(i, g.LayerMgr.topLayer, 1, !0, 1);
});
};
e.prototype.onSelectItemCallBack = function(t) {
var e = this, o = t.node.tag1, i = c.getItem(this.rewardAy[o][0], "item");
i && u.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(t, s) {
var n = cc.instantiate(s);
n.getComponent("CheckItem").showDetail(i, e.itemIconAy[o].getComponent(cc.Sprite).spriteFrame);
d.PopUpMgr.addPopUp(n, g.LayerMgr.topLayer, 1, !0);
});
};
return n([ y ], e);
}(r.UIComponent));
o.SwordsRender = v;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../model3/SwordsManModel": "SwordsManModel"
} ],