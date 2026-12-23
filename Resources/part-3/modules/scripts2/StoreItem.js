StoreItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5a7acI7WQZOW7F9TCjFmeAA", "StoreItem");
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
o.StoreItem = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/mgrs/BundleMgr"), p = t("../../../scripts/mgrs/LayerMgr"), h = t("../../../scripts/mgrs/StoryDialogMgr"), d = t("../../../scripts/models/InventoryDB"), u = t("../../../scripts/models/RoleOtherInfo"), g = t("../../../scripts/models/StoreModel"), f = t("../../../scripts/models/vos/RoleBaseInfo"), m = t("../../../scripts/gui/uicomponents/Alert"), v = t("../../../scripts/gui/uicomponents/UIComponent"), y = t("../../../scripts/utils/EvName"), I = t("../../../scripts/models/RumorModel"), b = t("../../../scripts/mgrs/TimeMgr"), C = cc._decorator.ccclass, _ = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btns = [];
e.labels = [];
e.label1s = [];
e.label4s = [];
e.label5s = [];
e.label6s = [];
e.label7s = [];
e.label8s = [];
e.saleLabels = [];
e.boardSps = [];
e.shopgoldSps = [];
e.shopgoldSp1s = [];
e.shopgoldSp2s = [];
e.saleSps = [];
e.lineSps = [];
e.golsSps = [];
e.extraGolds = [];
e.doubleNodes = [];
e.index = 0;
e.listLength = 0;
e.back = 0;
e.rewardStateMap = {};
e.limitTimes = [];
e.timeLimits = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = 1; e < 4; e++) {
var o = this.getPathByNode("sprite" + e);
o.active = !1;
this.addButtonListen(o, this, this.oncClick, void 0, 400);
this.btns.push(o);
var i = this.getPathByNode("sprite" + e + "/label");
i.active = !1;
this.labels.push(i);
var s = this.getPathByNode("sprite" + e + "/label1");
s.active = !1;
this.label1s.push(s);
var n = this.getPathByNode("sprite" + e + "/label8");
n.active = !1;
this.label8s.push(n);
var r = this.getPathByNode("sprite" + e + "/label4");
r.active = !1;
this.label4s.push(r);
var a = this.getPathByNode("sprite" + e + "/label5");
a.active = !1;
this.label5s.push(a);
var c = this.getPathByNode("sprite" + e + "/label6");
c.active = !1;
this.label6s.push(c);
var l = this.getPathByNode("sprite" + e + "/label7");
l.active = !1;
this.label7s.push(l);
var p = this.getPathByNode("sprite" + e + "/sale/label");
this.saleLabels.push(p);
var h = this.getPathByNode("sprite" + e + "/sale");
h.active = !1;
this.saleSps.push(h);
var d = this.getPathByNode("sprite" + e + "/line_discount");
d.active = !1;
this.lineSps.push(d);
var u = this.getPathByNode("sprite" + e + "/gold");
u.active = !1;
this.golsSps.push(u);
var g = this.getPathByNode("sprite" + e + "/extraGold");
g.active = !1;
this.extraGolds.push(g);
var f = this.getPathByNode("sprite" + e + "/board");
this.boardSps.push(f);
var m = this.getPathByNode("sprite" + e + "/label1/shopgold");
m.active = !1;
this.shopgoldSps.push(m);
var v = this.getPathByNode("sprite" + e + "/shopgold1");
v.active = !1;
this.shopgoldSp1s.push(v);
var y = this.getPathByNode("sprite" + e + "/shopgold2");
y.active = !1;
this.shopgoldSp2s.push(y);
var I = this.getPathByNode("sprite" + e + "/double");
this.doubleNodes.push(I);
this.limitTimes.push(this.getPathByNode("sprite" + e + "/limitTime"));
this.timeLimits.push(this.getPathByNode("timelimit" + e.toString()));
}
};
e.prototype.start = function() {
for (var t = 0; t < 3; t++) {
this.btns[t].active = !1;
this.labels[t].active = !1;
this.label1s[t].active = !1;
this.label4s[t].active = !1;
this.label5s[t].active = !1;
this.label6s[t].active = !1;
this.label7s[t].active = !1;
this.label8s[t].active = !1;
this.boardSps[t].active = !1;
this.shopgoldSps[t].active = !1;
this.shopgoldSp1s[t].active = !1;
this.shopgoldSp2s[t].active = !1;
this.saleSps[t].active = !1;
this.lineSps[t].active = !1;
this.golsSps[t].active = !1;
this.extraGolds[t].active = !1;
this.doubleNodes[t].active = !1;
this.limitTimes[t].active = !1;
this.timeLimits[t].active = !1;
}
a.MessageCenter.on(y.EvName.REFRESH_GIFT_STATE, this.onUpdateState, this);
this.showShopUI();
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(y.EvName.REFRESH_GIFT_DATA, this.refreshGiftData, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(y.EvName.REFRESH_GIFT_DATA, this.refreshGiftData, this);
};
e.prototype.setData = function(t, e) {
this.data = t;
this.index = e;
t.hasOwnProperty("back") && (this.back = t.back);
this.listLength = t.length;
};
e.prototype.oncClick = function(t) {
var e = t.node.tag1;
this.onTapEnterShop(this.data[e]);
};
e.prototype.update = function() {
for (var t = 0; t < 3; t++) {
var e = 3 * this.index + t;
if (e < this.listLength) {
var o = this.data[e];
if (o.hasOwnProperty("Type") && 7 == o.Type && o.endTime > 0) {
this.limitTimes[t].active = !0;
var i = Math.floor(Math.max(o.endTime - b.TimeMgr.getSTimestamp(), 0) / 1e3);
this.limitTimes[t].getComponent(cc.Label).string = I.RumorModel.showSecond2DayTime(i);
this.timeLimits[t].active = !0;
}
}
}
};
e.prototype.showShopUI = function() {
for (var t, e = this, o = function(o) {
var s = 3 * i.index + o;
if (s < i.listLength) {
var n = i.data[s];
i.btns[o].active = !0;
i.btns[o].tag1 = s;
var a = "", c = !1;
if (!n.hasOwnProperty("Type") || 7 != n.Type && 11 != n.Type) {
if (n.hasOwnProperty("nameID")) {
a = "shop" + n.nameID;
i.label5s[o].active = !0;
i.label5s[o].getComponent(cc.Label).string = r.getText(n.nameID);
i.label8s[o].active = !0;
i.label8s[o].getComponent(cc.Label).string = "￥" + n.money;
if ("gold30" != n.ID && "30gold" != n.ID) {
i.labels[o].active = !0;
i.labels[o].getComponent(cc.Label).string = n.yuanbao > 0 ? n.yuanbao : n.getGold;
i.shopgoldSp1s[o].active = !0;
n.hasOwnProperty("up") && 1 == n.up && (i.saleSps[o].active = !0);
}
var l = [ i.golsSps[o], i.shopgoldSps[o], i.shopgoldSp1s[o], i.shopgoldSp2s[o] ];
if (n.yuanbao > 0) {
var p = cc.assetManager.getBundle("store");
l.forEach(function(t) {
e.setSpriteFrame(t, "jinyuanbao", t.active, null, p);
});
n.extraGold > 0 && (i.extraGolds[o].getChildByName("num").getComponent(cc.Label).string = n.extraGold.toString());
}
if (n.upTimes > 0) {
i.doubleNodes[o].active = !0;
i.doubleNodes[o].getChildByName("des").getComponent(cc.Label).string = r.getText(6001148).replace(/\[1\]/, "" + n.upTimes);
} else if (2 == n.up) {
i.doubleNodes[o].active = !0;
i.doubleNodes[o].getChildByName("des").active = !1;
i.doubleNodes[o].getChildByName("label").y = 0;
}
} else if (n.hasOwnProperty("Name")) {
a = "shop" + n.Name;
c = !0;
if (n.icon && 0 != n.icon) {
a = n.icon;
c = !1;
}
i.labels[o].active = !0;
i.labels[o].getComponent(cc.Label).string = r.getText(n.Name);
i.label1s[o].active = !0;
i.label1s[o].getComponent(cc.Label).string = n.price;
i.shopgoldSps[o].active = !0;
if (1 == n.limitType) {
t = (t = r.getText(5074).replace(/\[1\]/g, n.num - n.buyCount)).replace(/\[2\]/g, n.num);
i.label7s[o].active = !0;
i.label7s[o].getComponent(cc.Label).string = t;
}
}
} else {
a = n.imgname;
i.labels[o].active = !0;
i.labels[o].getComponent(cc.Label).string = r.getText(n.Name);
i.label1s[o].active = !0;
i.label1s[o].getComponent(cc.Label).string = 11 == n.Type ? n.money : n.money[1];
i.label7s[o].active = !0;
11 == n.Type || 2 == n.money[0] ? i.setSpriteFrame(i.shopgoldSps[o], "jinyuanbao", !0, null, cc.assetManager.getBundle("store")) : i.shopgoldSps[o].active = !0;
i.saleLabels[o].getComponent(cc.Label).string = r.getText(1020);
i.rewardStateMap[n.ID] = i.saleSps[o];
i.saleSps[o].active = n.isPay > 0;
var h = r.getText(5074).replace(/\[1\]/g, n.limitnum - n.num);
h = h.replace(/\[2\]/g, n.limitnum);
i.label7s[o].active = !0;
i.label7s[o].getComponent(cc.Label).string = h;
}
i.boardSps[o].active = !0;
c ? i.setItemSprite(i.boardSps[o], n.Data[0]) : i.setSpriteFrameName(i.boardSps[o], "storeUI", a, null, cc.assetManager.getBundle("store"));
if (1 == i.data.openState) {
var d = n.hasOwnProperty("nameID") && n.yuanbao > 0 && n.extraGold > 0;
i.extraGolds[o].active = d;
} else i.extraGolds[o].active = !1;
} else i.btns[o].active = !1;
}, i = this, s = 0; s < 3; s++) o(s);
};
e.prototype.onUpdateState = function(t, e) {
for (var o = 0; o < e.length; o++) {
var i = e[o];
if (this.rewardStateMap.hasOwnProperty(parseInt(i[0]))) {
this.saleLabels[parseInt(i[0])].getComponent(cc.Label).string = r.getText(1020);
this.rewardStateMap[parseInt(i[0])].active = !0;
}
}
};
e.prototype.refreshGiftData = function(t, e) {
var o = 0, i = 0, s = 0;
for (var n in e.giftData) {
o = n;
i = e.giftData[n];
}
for (var a = 0; a < this.data.length; a++) if (this.data[a].ID == o) {
s = a;
if (Math.floor(s / 3) == this.index) {
var c = s % 3;
this.data[s].num = i;
var l = r.getText(5074).replace(/\[1\]/g, this.data[s].limitnum - i);
l = l.replace(/\[2\]/g, this.data[s].limitnum);
this.label7s[c].getComponent(cc.Label).string = l;
break;
}
}
};
e.prototype.onTapEnterShop = function(t) {
if (!t.hasOwnProperty("Type") || 7 != t.Type && 11 != t.Type) {
if (t.hasOwnProperty("nameID")) {
var e = t.ID;
g.StoreModel.buyItem(e, t.nameID, t.yuanbao > 0 ? t.yuanbao : t.getGold, t.money);
} else if (t.hasOwnProperty("Name")) {
if (1 == t.limitType && t.num <= t.buyCount) {
m.default.show(r.getText("5077"));
return;
}
if (3 == t.Type) if (d.InventoryDB.judgeTransferOrder()) m.default.show(r.getText("550")); else {
if (!f.RoleBaseInfo.finishTaskObj.hasOwnProperty("L1000")) {
m.default.show(r.getText("696"));
return;
}
l.default.prefabs.load("transport/BuyHorseUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
c.PopUpMgr.addPopUp(o, p.LayerMgr.popUpLayer, 1, !0);
});
} else if (1 == t.Type) {
u.RoleOtherInfo.getCurChipTime();
h.default.addBuyItemUI(t, 20);
} else h.default.addBuyItemUI(t, 19);
}
} else l.default.prefabs.load("storeUI/DailyGiftUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o), s = i.addComponent("StoreDailyGiftUI");
7 == t.Type && (t.timeLimit = !0);
s.setData(t);
c.PopUpMgr.addPopUp(i, p.LayerMgr.topLayer);
});
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
a.MessageCenter.off(y.EvName.REFRESH_GIFT_STATE, this.onUpdateState, this);
};
return n([ C ], e);
}(v.UIComponent);
o.StoreItem = _;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/InventoryDB": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/RumorModel": void 0,
"../../../scripts/models/StoreModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],