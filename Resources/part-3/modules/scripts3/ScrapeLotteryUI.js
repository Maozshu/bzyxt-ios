ScrapeLotteryUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d2cfcVLjKROsb01+kLk9Vnp", "ScrapeLotteryUI");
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
var r = t("../../../../scripts/gui/uicomponents/Alert"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/models/ActiveModel"), l = t("../../../../scripts/core/events/MessageCenter"), h = t("../../../../scripts/utils/EvName"), u = t("../../../../scripts/mgrs/LocalStorageMgr"), d = t("../../../../scripts/models/vos/RoleBaseInfo"), g = t("../../../../scripts/gameconfigs/CFMgr"), m = t("../../../../scripts/mgrs/StoryDialogMgr"), f = t("../../../../scripts/models/StoreModel"), y = t("../../../../scripts/models/InventoryModel"), v = t("../../../../scripts/mgrs/SoundMgr"), _ = t("../../../../scripts/models/RumorModel"), M = t("../../../../scripts/mgrs/TimeMgr"), C = cc._decorator.ccclass, I = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/ScrapeLotteryUI";
e.btn_0 = null;
e.btn_1 = null;
e.anim = null;
e.boxes = [];
e.gNum = null;
e.ticketCount = null;
e.spatula = null;
e.timeLabel = null;
e.freeCount = 0;
e.buyNum = 0;
e.hiding = !1;
e.mask_1 = null;
e.touchLayer = null;
e.maxY = 0;
e.rewardArr = null;
e.maskH = 0;
e.autoScraping = !1;
e.endT = 0;
e._speed = 0;
e.initS = 50;
e._a = 2500;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = 0; e < 5; e++) {
var o = this.getPathByNode("bg/box_" + e);
this.addButtonListen(o.getChildByName("reward"), this, this.onClickRewardIcon);
this.boxes.push(o);
}
this.timeLabel = this.getPathByNode("bg/time").getComponent(cc.Label);
this.ticketCount = this.getPathByNode("count").getComponent(cc.Label);
this.gNum = this.getPathByNode("MoneyBack/MoneyNum").getComponent(cc.Label);
var i = this.getPathByNode("bg/TipBtn");
this.btn_0 = this.getPathByNode("btn_0");
this.btn_1 = this.getPathByNode("btn_1");
this.addButtonListen(i, this, this.onClickBtn, 0);
this.addButtonListen(this.btn_0, this, this.onClickBtn, 1);
this.addButtonListen(this.btn_1, this, this.onClickBtn, 2);
var s = this.getPathByNode("MoneyBack/spriteAdd");
this.addButtonListen(s, this, this.onClickAddGold);
this.getPathByNode("btn_1/layout/price").getComponent(cc.Label).string = "" + g.getConstByID(498);
this.spatula = this.getPathByNode("tool");
this.spatula.active = !1;
this.mask_1 = this.getPathByNode("mask_1");
this.maskH = this.mask_1.height;
this.maxY = -this.maskH;
this.getPathByNode("mask_1/spr");
this.touchLayer = this.getPathByNode("touchLayer");
this.touchLayer.active = !1;
};
e.prototype.clearMask = function(t) {
t > this.maxY && (this.maxY = t);
if (this.maxY > -10) {
this.maxY = 0;
this.onScrapeOver();
}
};
e.prototype.autoScrape = function(t) {
this.maxY += this._speed * t;
this._speed += t * this._a;
this.spatula.setPosition(0, this.maxY + this.mask_1.y - 250);
if (this.maxY >= 0) {
this.maxY = 0;
this.onScrapeOver();
}
};
e.prototype.onScrapeStart = function() {
this._speed = this.initS;
this.maxY = -this.maskH;
this.autoScraping = !0;
this.btn_0.active = !1;
this.btn_1.active = !1;
this.spatula.active = !0;
this.ticketCount.node.active = !1;
v.SoundMgr.playEffect("lotus");
};
e.prototype.onScrapeOver = function() {
var t = this;
this.autoScraping = !1;
this.spatula.active = !1;
this.scheduleOnce(function() {
t.btn_0.active = !1;
t.btn_1.active = !0;
t.hiding = !1;
t.ticketCount.node.active = !0;
t.refresh();
if (t.rewardArr) {
m.default.addShowRewardUI1(t.rewardArr, 0, null);
t.rewardArr = null;
}
}, 1);
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(h.EvName.GET_SCRAPE_EVENT, this.onGetScrapeEvent, this);
l.MessageCenter.on(h.EvName.SCRAPE_SUCCESS_EVENT, this.onScrapeSuccess, this);
l.MessageCenter.on(h.EvName.BUY_ITEM_SUCCESS, this.onBuyTicket, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(h.EvName.GET_SCRAPE_EVENT, this.onGetScrapeEvent, this);
l.MessageCenter.off(h.EvName.SCRAPE_SUCCESS_EVENT, this.onScrapeSuccess, this);
l.MessageCenter.off(h.EvName.BUY_ITEM_SUCCESS, this.onBuyTicket, this);
};
e.prototype.onGetScrapeEvent = function(t, e) {
var o = e.scratchLottoData;
this.freeCount = e.freeCount;
this.buyNum = e.buyCount;
this.refresh();
if (this.freeCount > 0) this.reTry(); else {
this.maxY = 0;
this.hiding = !1;
this.btn_0.active = !1;
this.btn_1.active = !0;
this.mask_1.active = !1;
var i = this.getShowData(!1, o);
this.initIcons(i);
}
e.hasOwnProperty("endTime") && (this.endT = e.endTime);
};
e.prototype.onScrapeSuccess = function(t, e) {
var o = this, i = e.scratchLottoData;
this.freeCount = e.freeCount;
this.rewardArr = e.rewardArray;
var s = this.getShowData(!0, i);
this.btn_0.active = !1;
this.btn_1.active = !1;
this.initIcons(s).then(function() {
o.onScrapeStart();
});
};
e.prototype.onBuyTicket = function(t, e) {
this.buyNum = e.buyCount;
this.refresh();
this.reTry();
};
e.prototype.start = function() {
this.mask_1.active = !0;
p.ActiveModel.reqScrathData();
this.refresh();
};
e.prototype.update = function(t) {
this.autoScraping && this.maxY < 0 && this.autoScrape(t);
this.mask_1.height = -this.maxY;
var e = Math.floor((this.endT - M.TimeMgr.getSTimestamp()) / 1e3);
e = e < 0 ? 0 : e;
var o = _.RumorModel.showSecond2DayTime(e), i = c.getText(6000296).replace(/\[1\]/, o);
this.timeLabel && (this.timeLabel.string = i);
};
e.prototype.refresh = function() {
var t = d.RoleBaseInfo.getItemNum(9501);
this.gNum.string = "" + d.RoleBaseInfo.gold;
this.ticketCount.string = this.freeCount > 0 ? c.getText(7597) : c.getText(5871) + ":" + t;
var e = t <= 0 && this.freeCount <= 0, o = this.getPathByNode("btn_1/title");
"LbNode" == o.parent.name && (o = o.parent);
this.btn_1.getChildByName("layout").active = e;
o.y = e ? 20 : 0;
};
e.prototype.onClickRewardIcon = function(t) {
var e = t.node.tag1;
if (!this.hiding) {
var o = g.getItem(e, "RewardProbability"), i = g.getItem(o.Itemid, "item");
i && r.default.show(c.getText(i.Description) + y.InventoryModel.getCycleNotRemainDes(i), null, null, c.getText(i.Name) + "x" + o.number);
}
};
e.prototype.onClickBtn = function(t) {
switch (t.node.tag1) {
case 0:
var e = 6001800;
this.data.tips && (e = this.data.tips);
r.default.show(c.getText(e));
break;

case 1:
p.ActiveModel.reqScrapLottery();
break;

case 2:
d.RoleBaseInfo.getItemNum(9501) > 0 || this.freeCount > 0 ? this.reTry() : this.showBuyTicketUI();
}
};
e.prototype.onClickAddGold = function() {
f.StoreModel.reqStoreList({
type: 2,
back: 1
});
};
e.prototype.getShowData = function(t, e) {
var o;
if (!t && (o = u.LocalStorageMgr.getItem(d.RoleBaseInfo.roleID + "scrape"))) return JSON.parse(o);
o = [];
for (var i = 0; i < e.length; i++) {
for (var s = [ 1, 2, 3, 4, 5 ], n = e[i][1], r = {
icons: [],
reward: e[i][0],
num: n,
amount: e[i][3]
}, a = Math.floor(3 * Math.random()), c = 0; c < 3; c++) {
var p;
p = 3 == n ? 0 : c == a ? 1 == n ? 0 : this.getRand1FromArr(s) : 2 == n ? 0 : this.getRand1FromArr(s);
r.icons.push(p);
}
o.push(r);
}
u.LocalStorageMgr.setItem(d.RoleBaseInfo.roleID + "scrape", JSON.stringify(o));
return o;
};
e.prototype.getRand1FromArr = function(t) {
var e = Math.floor(Math.random() * t.length);
return t.splice(e, 1)[0];
};
e.prototype.initIcons = function(t) {
var e = this, o = cc.assetManager.getBundle("store"), i = 4 * this.boxes.length;
return new Promise(function(s) {
for (var n = function() {
--i <= 0 && s();
}, r = 0; r < e.boxes.length; r++) {
for (var a = e.boxes[r], c = 0; c < 3; c++) {
var p = a.getChildByName("icon_" + c), l = t[r].icons[c], h = "ui/luckyticket/" + (0 == l ? "FishIcon" : "luckicon_" + l);
e.setSpriteFrame(p, h, !0, n);
}
var u = g.getItem(t[r].reward, "RewardProbability");
e.changButtonTag(a.getChildByName("reward"), t[r].reward);
var d = a.getChildByName("multi");
d.active = t[r].num > 1;
t[r].num > 1 && e.setSpriteFrame(d, "ui/luckyticket/icon_x" + t[r].num);
a.getChildByName("hitBg").active = t[r].num > 0;
a.getChildByName("amount").getComponent(cc.Label).string = "" + t[r].amount;
e.setSpriteFrameName(a.getChildByName("icon"), "storeUI", u.iconname, n, o);
}
});
};
e.prototype.reTry = function() {
this.maxY = -this.maskH;
this.hiding = !0;
this.btn_0.active = !0;
this.btn_1.active = !1;
this.mask_1.active = !0;
};
e.prototype.showBuyTicketUI = function() {
var t = g.getConstByID(498), e = g.getConstByID(499);
d.RoleBaseInfo.gold < t ? f.StoreModel.openChargeList() : this.buyNum >= e ? r.default.show(c.getText(6001805)) : m.default.addBuyItemUI({
itemId: 9501,
leftCount: e - this.buyNum,
price: g.getConstByID(498)
}, 27);
};
return n([ C ], e);
}(a.UIComponent);
o.default = I;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/LocalStorageMgr": void 0,
"../../../../scripts/mgrs/SoundMgr": void 0,
"../../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/ActiveModel": void 0,
"../../../../scripts/models/InventoryModel": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0
} ],