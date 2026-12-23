MysteriousPrayUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c1d49o3JDdGM5qCp6niyzAD", "MysteriousPrayUI");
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
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../scripts/mgrs/BundleMgr"), l = t("../../../../scripts/models/StoreModel"), h = t("../../../../scripts/gameconfigs/CFMgr"), u = t("../../../../scripts/gameconfigs/LangMgr"), d = t("../../../../scripts/models/vos/RoleBaseInfo"), g = t("../../../../scripts/net/NetMgr"), m = t("../../../net3/HttpConst3"), f = t("../../../../scripts/gui/uicomponents/Alert"), y = t("../../../../scripts/mgrs/StoryDialogMgr"), v = t("../../../../scripts/mgrs/TimeMgr"), _ = t("../../../../scripts/models/RumorModel"), M = t("../../../../scripts/utils/EvName"), C = t("../../../../scripts/models/RoleOtherInfo"), I = cc._decorator.ccclass, b = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.pageView = null;
e.taskTip = null;
e.leftBtn = null;
e.rightBtn = null;
e.indicator = null;
e.iCover = null;
e.pageTemplate = null;
e.rewardTemplate = null;
e.rRoots = [];
e.pointTemplate = null;
e.pointNodes = [];
e.proLabel = null;
e.costLabel = null;
e.numLabel = null;
e.timer = null;
e.receivedArr = [];
e.endTime = 0;
e.buyCounts = 0;
e.rounds = 1;
e.taskMap = null;
e.liveness = 0;
e._anim = null;
e.taskUI = null;
e.prefabName = "activeUI/mysteriousPray/MysteriousPrayUI";
e._atlas = null;
e._curP = 0;
e._pvTimer = 0;
e._pvWaitTime = 4;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.taskTip = this.getPathByNode("taskBtn/tip");
this.pageView = this.getPathByNode("pv").getComponent(cc.PageView);
this.leftBtn = this.getPathByNode("left");
this.rightBtn = this.getPathByNode("right");
this.indicator = this.getPathByNode("pv/indicator");
this.iCover = this.getPathByNode("pv/iCover");
this.pageTemplate = this.getPathByNode("box/pItem");
this.rewardTemplate = this.getPathByNode("box/rItem");
this.pointTemplate = this.getPathByNode("box/point");
this.proLabel = this.getPathByNode("button/counts").getComponent(cc.Label);
this.costLabel = this.getPathByNode("button/lay/num").getComponent(cc.Label);
this.numLabel = this.getPathByNode("charge/num").getComponent(cc.Label);
this.timer = this.getPathByNode("timer").getComponent(cc.Label);
var e = this.getPathByNode("rewards").children;
this.rRoots = e.concat();
this.addButtonListen(this.leftBtn, this, this.onClickPageBtn, 0);
this.addButtonListen(this.rightBtn, this, this.onClickPageBtn, 1);
var o = this.getPathByNode("taskBtn");
this.addButtonListen(o, this, this.onClickBtn, 0);
o = this.getPathByNode("shopBtn");
this.addButtonListen(o, this, this.onClickBtn, 1);
o = this.getPathByNode("button");
this.addButtonListen(o, this, this.onClickBtn, 2);
o = this.getPathByNode("charge/add");
this.addButtonListen(o, this, this.onClickBtn, 3);
o = this.getPathByNode("poolBtn");
this.addButtonListen(o, this, this.onClickBtn, 4);
o = this.getPathByNode("TipBtn");
this.addButtonListen(o, this, this.onClickBtn, 5);
var i = this.getCostItemId(), s = this.getPathByNode("button/lay/item");
this.setItemSprite(s, i);
s = this.getPathByNode("charge/icon");
this.setItemSprite(s, i);
this.addButtonListen(s, this, this.onClickCheckItem, i);
this.initBase();
this.reqGetData();
};
e.prototype.update = function(t) {
this.updateTimer(t);
this.updatePageView(t);
if (this.numLabel) {
var e = this.getCostItemId();
this.numLabel.string = "" + d.RoleBaseInfo.getItemNum(e);
}
};
e.prototype.updateTimer = function() {
if (!(this.endTime <= 0) && this.timer) {
var t = v.TimeMgr.getSTimestamp(), e = this.endTime - t;
e = e <= 0 ? 0 : ~~(e / 1e3);
this.timer.string = u.getText(7377) + "：" + _.RumorModel.showSecond2DayTime(e);
}
};
e.prototype.updatePageView = function(t) {
if (this.pageView) {
this._pvTimer -= t;
if (this._pvTimer <= 0) {
this._pvTimer = this._pvWaitTime;
this.nextPage();
}
}
};
e.prototype.nextPage = function() {
var t = this._curP + 1;
t >= this.pageView.getPages().length && (t = 0);
this.pageView.scrollToPage(t, .7);
};
e.prototype.initBase = function() {
var t = this;
this.taskTip.active = !1;
for (var e = 0; e < this.rRoots.length; e++) {
var o = this.rRoots[e], i = cc.instantiate(this.rewardTemplate), s = i.getChildByName("item");
this.addButtonListen(s, this, this.onClickCheckItem, 0);
i.active = !1;
o.addChild(i);
}
cc.assetManager.getBundle("active").load("mysterywish/fashion", cc.SpriteAtlas, function(e, o) {
if (e) cc.error(e); else {
t._atlas = o;
o.addRef();
t.initPages();
}
});
};
e.prototype.initPages = function() {
this._pvTimer = this._pvWaitTime;
var t = this._atlas.getSpriteFrames();
t.sort(function(t, e) {
var o, i;
return +(null === (o = t.name.match(/\d+/)) || void 0 === o ? void 0 : o[0]) - +(null === (i = e.name.match(/\d+/)) || void 0 === i ? void 0 : i[0]);
});
var e = this, o = this.pageTemplate.getContentSize();
t.forEach(function(t) {
var i = cc.instantiate(e.pageTemplate), s = new cc.Node(), n = s.addComponent(cc.Sprite);
i.addChild(s);
n.trim = !0;
n.sizeMode = cc.Sprite.SizeMode.CUSTOM;
n.spriteFrame = t;
var r = t.getOriginalSize(), a = Math.min(o.width / r.width, o.height / r.height);
s.setContentSize(r.width * a, r.height * a);
e.pageView.addPage(i);
});
for (var i = 0; i < t.length; i++) {
var s = cc.instantiate(this.pointTemplate);
this.indicator.addChild(s);
}
this.indicator.getComponent(cc.Layout).updateLayout();
this.iCover.x = this.indicator.children[0].x;
var n = new cc.Component.EventHandler();
n.target = this.node;
n.component = "MysteriousPrayUI";
n.handler = "onChangePageEvt";
this.pageView.pageEvents.push(n);
(n = new cc.Component.EventHandler()).target = this.node;
n.component = "MysteriousPrayUI";
n.handler = "onScrollEvt";
this.pageView.scrollEvents.push(n);
};
e.prototype.onChangePageEvt = function() {
this.onChangePage();
};
e.prototype.onScrollEvt = function(t, e) {
e == cc.ScrollView.EventType.SCROLL_ENDED && cc.log("ended");
};
e.prototype.onChangePage = function() {
this._pvTimer = this._pvWaitTime;
this._curP = this.pageView.getCurrentPageIndex();
var t = this.indicator.children[this._curP];
this.iCover.x = t.x;
};
e.prototype.getRewardRound = function() {
var t = h.getTable("mysterywish_reward"), e = 1;
for (var o in t) for (var i = 0; i < t[o].round.length; i++) e = Math.max(e, t[o].round[i]);
return Math.min(e, this.rounds);
};
e.prototype.updateShow = function(t) {
void 0 === t && (t = !1);
var e = cc.assetManager.getBundle("active"), o = h.getTable("mysterywish_reward"), i = [], s = this.getRewardRound();
for (var n in o) o[n].round.includes(s) && i.push(o[n]);
for (var r = 0; r < this.rRoots.length; r++) {
var a = this.rRoots[r].children[0];
a.getChildByName("got").active = this.receivedArr.includes(i[r].id);
if (t) {
var c = a.getChildByName("item"), p = i[r].reward[0], l = i[r].pic;
this.setSpriteFrame(a, "mysterywish/" + l, !0, void 0, e);
this.setSpriteFrame(a.getChildByName("highlight"), "mysterywish/" + l, !1, void 0, e);
this.setSpriteFrame(a.getChildByName("highlight").getChildByName("c_0"), "mysterywish/" + l, !1, void 0, e);
this.setSpriteFrame(a.getChildByName("highlight").getChildByName("c_1"), "mysterywish/" + l, !1, void 0, e);
this.setItemSprite(c, p, cc.size(75, 75));
this.changButtonTag(c, p);
}
a.getChildByName("highlight").active = !1;
}
var g = this.receivedArr.length + 1, m = this.getCostItemId(), f = this.getCostNum(), y = d.RoleBaseInfo.getItemNum(m);
this.proLabel.string = u.getText(6017202).replace(/\[1\]/, "" + this.rounds).replace(/\[2\]/, "" + g);
this.costLabel.string = "" + f;
this.costLabel.node.color = f <= y ? cc.Color.BLACK : cc.Color.RED;
var v = !1;
for (var n in this.taskMap) if (1 == this.taskMap[n][1]) {
v = !0;
break;
}
this.taskTip.active = v;
C.RoleOtherInfo.setActivityData(84, v ? 1 : 0);
};
e.prototype.showAnim = function(t, e) {
var o = this, i = 0, s = h.getTable("mysterywish_reward"), n = [], r = this.getRewardRound();
for (var a in s) s[a].round.includes(r) && n.push(+a);
for (var c = n.concat(), p = 0; p < this.receivedArr.length; p++) t.indexOf(+this.receivedArr[p]) < 0 ? i = +this.receivedArr[p] : c.splice(c.indexOf(+this.receivedArr[p]), 1);
var l = [];
for (p = 0; p < 9; p++) {
var u = ~~(Math.random() * (c.length - 1)), d = c[u];
c.splice(u, 1);
c.push(d);
l.push(n.indexOf(d));
}
l.push(n.indexOf(i));
var g = -1;
this._anim = cc.tween(this.node).call(function() {
g >= 0 && (o.rRoots[g].children[0].getChildByName("highlight").active = !1);
var t = l.shift();
if (void 0 !== t && t >= 0) {
o.rRoots[t].children[0].getChildByName("highlight").active = !0;
g = t;
}
}).delay(.2).union().repeat(10).delay(.5).call(function() {
e();
o._anim = null;
}).start();
};
e.prototype.onClickPageBtn = function(t) {
var e = t.node.tag1, o = this._curP;
e > 0 ? o++ : o--;
o < 0 ? o = this.pageView.getPages().length - 1 : o >= this.pageView.getPages().length && (o = 0);
if (this._curP != o) {
this._curP = o;
this.pageView.scrollToPage(this._curP, .2);
}
};
e.prototype.onClickBtn = function(t) {
var e = this;
switch (t.node.tag1) {
case 0:
p.default.prefabs.load("activeUI/mysteriousPray/MysteriousPrayTaskUI", cc.Prefab, function(t, o) {
if (t) cc.error(t); else {
var i = cc.instantiate(o), s = i.addComponent("MysteriousPrayTaskUI");
a.PopUpMgr.addPopUp(i);
e.taskUI = s;
s.setParent(e);
s.addCloseEvent(function() {
e.taskUI = null;
});
}
});
break;

case 1:
l.StoreModel.openDayGiftShop();
break;

case 2:
if (!this._anim) {
var o = this.getCostNum();
d.RoleBaseInfo.getItemNum(this.getCostItemId()) < o ? f.default.show(u.getText(1455)) : this.reqAward();
}
break;

case 3:
y.default.addBuyItemUI(this, 32);
break;

case 4:
p.default.prefabs.load("activeUI/mysteriousPray/MysteriousPrayRateUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o), s = i.addComponent("MysteriousPrayRateUI");
a.PopUpMgr.addPopUp(i, void 0, void 0, !0);
s.setData(e.getRewardRound());
});
break;

case 5:
f.default.show(u.getText(this.data.tips));
}
};
e.prototype.onClickCheckItem = function(t) {
var e = t.node.tag1, o = t.node.getComponent(cc.Sprite), i = h.getItem(e, "item");
i && o && o.spriteFrame && p.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(t, e) {
var s = cc.instantiate(e);
s.getComponent("CheckItem").showDetail(i, o.spriteFrame);
a.PopUpMgr.addPopUp(s, void 0, 1, !0);
});
};
e.prototype.getCostItemId = function() {
return h.getConstByID(588);
};
e.prototype.getCostNum = function() {
var t = 0, e = h.getTable("mysterywish_cost");
for (var o in e) if (e[o].time == this.receivedArr.length + 1) {
t = parseInt(e[o].cost[1]);
break;
}
return t;
};
e.prototype.getTaskArr = function() {
var t = [], e = h.getTable("mysterywish_task");
for (var o in e) 1 != e[o].type && t.push(o);
t.sort(function(t, e) {
return +t - +e;
});
return t;
};
e.prototype.getPrgTaskArr = function() {
var t = [], e = h.getTable("mysterywish_task");
for (var o in e) 1 == e[o].type && t.push(o);
t.sort(function(t, e) {
return +t - +e;
});
return t;
};
e.prototype.getTaskData = function(t) {
return this.taskMap[t] ? this.taskMap[t].concat() : [ 0, 0 ];
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this._atlas && this._atlas.decRef();
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(m.HttpConst3.GET_MYSTERY_WISH_DATA, this.onGetData, this);
r.MessageCenter.on(m.HttpConst3.GET_MYSTERY_WISH_AWARD, this.onAward, this);
r.MessageCenter.on(m.HttpConst3.BUY_MYSTERY_WISH_ITEM, this.onBuyItem, this);
r.MessageCenter.on(m.HttpConst3.MYSTERY_WISH_TASK_AWARD, this.onTaskAward, this);
r.MessageCenter.on(M.EvName.CLOSE_STORE, this.onCloseStore, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(m.HttpConst3.GET_MYSTERY_WISH_DATA, this.onGetData, this);
r.MessageCenter.off(m.HttpConst3.GET_MYSTERY_WISH_AWARD, this.onAward, this);
r.MessageCenter.off(m.HttpConst3.BUY_MYSTERY_WISH_ITEM, this.onBuyItem, this);
r.MessageCenter.off(m.HttpConst3.MYSTERY_WISH_TASK_AWARD, this.onTaskAward, this);
r.MessageCenter.off(M.EvName.CLOSE_STORE, this.onCloseStore, this);
};
e.prototype.onCloseStore = function() {
this.updateShow();
};
e.prototype.onGetData = function(t, e) {
if (1 == e.eRet) {
var o = e.mysterywishData;
this.receivedArr = o.rs;
this.buyCounts = o.bc;
this.taskMap = o.ts;
this.rounds = o.rc;
this.endTime = e.endTime;
this.liveness = o.v;
this.updateShow(!0);
}
};
e.prototype.onAward = function(t, e) {
var o = this;
if (1 == e.eRet) {
var i = e.mysterywishData, s = this.rounds != i.rc;
this.rounds = i.rc;
var n = this.receivedArr;
this.receivedArr = i.rs;
if (this.receivedArr.length <= 0) {
this.updateShow(s);
cc.js.isEmptyObject(e.rewardArray) || y.default.addShowRewardUI1(e.rewardArray);
} else this.showAnim(n, function() {
o.updateShow(s);
cc.js.isEmptyObject(e.rewardArray) || y.default.addShowRewardUI1(e.rewardArray);
});
}
};
e.prototype.onBuyItem = function(t, e) {
if (1 == e.eRet) {
var o = e.mysterywishData;
this.buyCounts = o.bc;
this.taskMap = o.ts;
this.updateShow();
cc.js.isEmptyObject(e.rewardArray) || y.default.addShowRewardUI1(e.rewardArray);
r.MessageCenter.dispatch(M.EvName.REFRESH_ACTIVE_TIP);
}
};
e.prototype.onTaskAward = function(t, e) {
if (1 == e.eRet) {
var o = e.mysterywishData;
this.taskMap = o.ts;
this.liveness = o.v;
this.taskUI && this.taskUI.updateShow();
e.getActiveValue && e.getActiveValue > 0 && f.default.show(u.getText(6017193) + "*" + e.getActiveValue, void 0, void 0, u.getText(123));
cc.js.isEmptyObject(e.rewardArray) || y.default.addShowRewardUI1(e.rewardArray);
this.updateShow();
r.MessageCenter.dispatch(M.EvName.REFRESH_ACTIVE_TIP);
}
};
e.prototype.reqGetData = function() {
g.NetMgr.http.sendRequest(m.HttpConst3.GET_MYSTERY_WISH_DATA, {});
};
e.prototype.reqAward = function() {
g.NetMgr.http.sendRequest(m.HttpConst3.GET_MYSTERY_WISH_AWARD, {});
};
e.prototype.reqBuyWishItem = function(t) {
g.NetMgr.http.sendRequest(m.HttpConst3.BUY_MYSTERY_WISH_ITEM, {
num: t
});
};
e.prototype.reqGetTaskAwards = function(t) {
g.NetMgr.http.sendRequest(m.HttpConst3.MYSTERY_WISH_TASK_AWARD, {
id: t
});
};
return n([ I ], e);
}(c.UIComponent);
o.default = b;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/net/NetMgr": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../net3/HttpConst3": "HttpConst3"
} ],