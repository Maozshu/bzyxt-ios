DigginggridsUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "046634jS2VCFb7Oavybtw0a", "DigginggridsUI");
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
o.DigginggridsUI = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../../scripts/gui/uicomponents/Alert"), h = t("../../../../scripts/models/HalloweenShopModel"), u = t("../../../../scripts/models/ActiveModel"), d = t("../../../net3/HttpConst3"), g = t("../../../../scripts/mgrs/TimeMgr"), m = t("../../../../scripts/models/vos/RoleBaseInfo"), f = t("../../../../scripts/mgrs/BundleMgr"), y = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), v = t("../../../../scripts/mgrs/LayerMgr"), _ = t("../../../../scripts/models/StoreModel"), M = t("../../../utils3/EvName3"), C = t("../../../../scripts/models/RoleOtherInfo"), I = t("../../../../scripts/utils/EvName"), b = t("../../../../scripts/models/RumorModel"), N = t("../../../../scripts/mgrs/LoginMgr"), T = cc._decorator, R = T.ccclass, P = (T.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/DigginggridsUI";
e.bgItems1 = [];
e.bgItems2 = [];
e.geItems = {};
e.timeText = null;
e.labelStory = null;
e.nextLabelStory = null;
e.nextBtn = null;
e.rareText = null;
e.shapeSp = null;
e.shapeText = null;
e.shapeDes = null;
e.numText = null;
e.itemBtn = null;
e.cellDatas = [];
e.initSelect = 0;
e.rareGrids = [];
e.storyNum = 0;
e.nextNum = 0;
e.keyID = 0;
e.rareDatas = [];
e.commonDataAlls = [];
e.commonDatas = [];
e.isRare = !1;
e.maxNum = 0;
e.sw = [];
e.itemId = 0;
e.duihuanBtn = null;
e.taskTip = null;
e.taskTimer = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.addButtonListen(this.getPathByNode("frame/TipBtn"), this, this.onTips);
this.timeText = this.getPathByNode("frame/timeText");
this.labelStory = this.getPathByNode("frame/bg1/label3");
this.nextLabelStory = this.getPathByNode("frame/bg1/label4");
for (var e = 1; e < 6; e++) {
(i = this.getPathByNode("frame/bg1/Item" + e)).getChildByName("Icon").active = !1;
i.getChildByName("Item").active = !0;
i.getChildByName("Label2").getComponent(cc.Label).string = "";
i.getChildByName("Label").getComponent(cc.Label).string = "";
this.bgItems1.push(i);
this.addButtonListen(i, this, this.onBgItem1Click, e - 1);
}
for (e = 1; e < 5; e++) {
(i = this.getPathByNode("frame/bg1/Item" + e + e)).getChildByName("Icon").active = !1;
i.getChildByName("Label2").getComponent(cc.Label).string = "";
i.getChildByName("Label").getComponent(cc.Label).string = "";
this.bgItems2.push(i);
this.addButtonListen(i, this, this.onBgItem2Click, e - 1);
}
this.nextBtn = this.getPathByNode("frame/cardNode/nextBtn");
this.addButtonListen(this.nextBtn, this, this.onNextBtn, 1);
this.nextBtn.active = !1;
for (e = 1; e < 4; e++) {
var o = this.getPathByNode("frame/Btn" + e);
if (1 == e) {
o.active = !1;
this.duihuanBtn = o;
} else 2 == e && (this.taskTip = o.getChildByName("tip"));
this.addButtonListen(o, this, this.onBtnClick, e);
}
this.rareText = this.getPathByNode("frame/cardNode/Label");
this.shapeSp = this.getPathByNode("frame/cardNode/shapeSp");
this.shapeSp.active = !1;
this.shapeText = this.getPathByNode("frame/cardNode/shapeText");
this.shapeText.getComponent(cc.Label).string = "";
this.shapeDes = this.getPathByNode("frame/cardNode/shapeDes").getComponent(cc.Label);
this.shapeDes.string = "";
this.numText = this.getPathByNode("frame/cardNode/numText");
this.itemBtn = this.getPathByNode("frame/cardNode/ItemBtn");
this.addButtonListen(this.itemBtn, this, this.onItemBtnClick);
for (e = 1; e < 26; e++) {
var i = this.getPathByNode("frame/cardNode/Item" + e);
this.addButtonListen(i, this, this.onClickFlipCard, e);
i.getChildByName("Icon").active = !0;
i.getChildByName("Label").getComponent(cc.Label).string = "";
i.getChildByName("Item").active = !0;
i.addComponent("FlipGrid").changeFlip(!1);
this.geItems[e] = i;
}
this.taskTimer = this.getPathByNode("frame/taskTimer").getComponent(cc.Label);
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(d.HttpConst3.GET_FLIP_DIG_GRID, this.flipCardCellDataEvent, this);
r.MessageCenter.on(d.HttpConst3.GET_CONFIRM_RARE_DIG_GRID, this.onCofirmRareDiggingGrid, this);
r.MessageCenter.on(d.HttpConst3.GET_NEXT_DIGGING_GRIDS, this.onNextDiggingGrid, this);
r.MessageCenter.on(d.HttpConst3.GET_DAILY_TASKS, this.onDailyTask, this);
r.MessageCenter.on(M.EvName3.REQ_DAILY_TASKS, this.onReqDailyTask, this);
r.MessageCenter.on(I.EvName.REFRESH_ACTIVE_TIP, this.onHideTip, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(d.HttpConst3.GET_FLIP_DIG_GRID, this.flipCardCellDataEvent, this);
r.MessageCenter.off(d.HttpConst3.GET_CONFIRM_RARE_DIG_GRID, this.onCofirmRareDiggingGrid, this);
r.MessageCenter.off(d.HttpConst3.GET_NEXT_DIGGING_GRIDS, this.onNextDiggingGrid, this);
r.MessageCenter.off(d.HttpConst3.GET_DAILY_TASKS, this.onDailyTask, this);
r.MessageCenter.off(M.EvName3.REQ_DAILY_TASKS, this.onReqDailyTask, this);
r.MessageCenter.off(I.EvName.REFRESH_ACTIVE_TIP, this.onHideTip, this);
};
e.prototype.start = function() {
this.timeText.getComponent(cc.Label).string = "";
this.keyID = this.data.digData.k;
this.storyNum = this.data.digData.c;
this.sw = this.data.digData.sw;
this.getRewardData();
if (Object.keys(this.data.digData.r).length >= 0 && this.data.digData.sw.length > 0) {
this.setBgItems1Card(this.data);
this.setCards(this.data);
} else {
this.initBgItems1Card();
this.initCard(this.data);
}
this.taskTip.active = C.RoleOtherInfo.getActivityData(79) > 0;
};
e.prototype.getRewardData = function() {
var t = p.getItem(this.storyNum, "digcell_reward");
this.itemId = t.cost.split(",")[0];
if (p.getItem(this.itemId, "item")) {
this.changButtonTag(this.itemBtn, this.itemId);
this.setItemSprite(this.itemBtn, this.itemId);
}
this.isRare = 1 == t.type;
this.rareDatas = t.rare.split("|");
var e = t.common.split("|");
this.commonDataAlls = [];
for (var o = 0; o < e.length; o++) for (var i = 0; i < e[o].split(",")[2]; i++) this.commonDataAlls.push(e[o]);
this.commonDatas = e;
var s = p.getTable("digcell_reward");
this.maxNum = Object.keys(s).length;
for (var n in s) {
var r = s[n];
if (1 == r.type && r.id > this.storyNum) {
this.nextNum = r.id;
break;
}
}
};
e.prototype.initCard = function() {
var t = 0;
for (var e in this.geItems) {
var o = this.geItems[e];
o.getChildByName("Label").getComponent(cc.Label).string = "";
var i = o.getComponent("FlipGrid");
i.closeCard();
var s = null;
if (Number(e) < 11) {
o.getChildByName("Item").active = !1;
s = this.rareDatas[Number(e) - 1].split(",");
i.changeFlip(!0);
i.isFlip = !0;
} else {
o.getChildByName("Item").active = !0;
s = this.commonDataAlls[t].split(",");
t++;
}
var n = p.getItem(parseInt(s[0]), "item");
i.setCard(n.icon_item);
i.setNum(s[1]);
}
this.nextBtn.active = !0;
this.nextBtn.getComponentInChildren(cc.Label).string = c.getText(634);
this.changButtonTag(this.nextBtn, 2);
this.nextBtn.active = !1;
this.initSelect = 1;
this.shapeText.getComponent(cc.Label).string = "";
this.shapeDes.string = "";
};
e.prototype.setCards = function(t) {
var e = 0;
for (var o in this.geItems) {
var i = t.digData.r[o], s = this.geItems[o].getComponent("FlipGrid");
if (i) {
var n = null;
if (1 == i[1]) {
s.changeSp("cell2");
e++;
n = this.rareDatas[i[0]].split(",");
} else {
s.changeSp("cell1");
n = this.commonDatas[i[0]].split(",");
}
s.changeFlip(!1);
var r = p.getItem(parseInt(n[0]), "item");
s.showCard(r.icon_item);
s.setNum(n[1]);
s.isFlip = !0;
} else s.changeFlip(!0);
}
this.nextBtn.getComponentInChildren(cc.Label).string = c.getText(6015527);
this.changButtonTag(this.nextBtn, 1);
if (e == t.digData.sw.length) {
this.nextBtn.active = !0;
this.shapeText.getComponent(cc.Label).string = "";
this.shapeDes.string = "";
this.shapeSp.active = !1;
} else {
this.nextBtn.active = !1;
var a = c.getText(6015526), l = p.getItem(this.storyNum, "digcell_reward");
if (l) {
var h = l.des.split(","), u = 1 == h[0];
this.shapeSp.active = u;
this.shapeDes.string = u ? "" : c.getText(6015526) + c.getText(h[1]);
N.LoginMgr.checkMiniGame() && (this.shapeDes.string = u ? "" : c.getText(6015526) + c.getText(h[1] + "_xyx"));
u ? this.setSpriteFrameName(this.shapeSp, "cell/cell", h[1], null, cc.assetManager.getBundle("active")) : a = "";
}
this.shapeText.getComponent(cc.Label).string = a;
}
if (this.storyNum == this.maxNum) {
this.nextBtn.active = !1;
e >= t.digData.sw.length && (this.duihuanBtn.active = !0);
}
this.initSelect = 0;
};
e.prototype.setBgItems1Card = function(t) {
this.labelStory.getComponent(cc.Label).string = c.getText(6015521).replace(/\[1\]/, this.storyNum);
this.isRare ? this.nextLabelStory.getComponent(cc.Label).string = c.getText(6015530) : this.nextLabelStory.getComponent(cc.Label).string = c.getText(6015529).replace(/\[1\]/, this.nextNum);
this.rareText.getComponent(cc.Label).string = c.getText(6015525);
for (var e = 0; e < t.digData.sw.length; e++) {
var o = this.bgItems1[e];
if ((i = this.rareDatas[t.digData.sw[e]].split(",")) && (s = p.getItem(parseInt(i[0]), "item"))) {
o.getChildByName("Icon").active = !0;
o.getChildByName("Item").active = !1;
this.setSpriteFrameName(o.getChildByName("Icon"), "icon_item", s.icon_item, null, cc.assetManager.getBundle("item"));
o.getChildByName("Label2").getComponent(cc.Label).string = i[1];
o.getChildByName("Label").getComponent(cc.Label).string = c.getText(s.Name);
}
}
for (e = 0; e < this.commonDatas.length; e++) {
var i;
o = this.bgItems2[e];
if (i = this.commonDatas[e].split(",")) {
var s;
if (s = p.getItem(parseInt(i[0]), "item")) {
o.getChildByName("Icon").active = !0;
this.setSpriteFrameName(o.getChildByName("Icon"), "icon_item", s.icon_item, null, cc.assetManager.getBundle("item"));
o.getChildByName("Label2").getComponent(cc.Label).string = i[1];
o.getChildByName("Label").getComponent(cc.Label).string = c.getText(s.Name);
}
}
}
};
e.prototype.initBgItems1Card = function() {
this.labelStory.getComponent(cc.Label).string = c.getText(6015521).replace(/\[1\]/, this.storyNum);
this.isRare ? this.nextLabelStory.getComponent(cc.Label).string = c.getText(6015530) : this.nextLabelStory.getComponent(cc.Label).string = c.getText(6015529).replace(/\[1\]/, this.nextNum);
this.rareText.getComponent(cc.Label).string = c.getText(6015524);
for (var t = 0; t < this.bgItems1.length; t++) {
(e = this.bgItems1[t]).getChildByName("Icon").active = !1;
e.getChildByName("Item").active = !0;
e.getChildByName("Label2").getComponent(cc.Label).string = "";
e.getChildByName("Label").getComponent(cc.Label).string = "";
}
for (t = 0; t < this.commonDatas.length; t++) {
var e = this.bgItems2[t], o = this.commonDatas[t].split(",");
if (o) {
var i = p.getItem(parseInt(o[0]), "item");
if (i) {
e.getChildByName("Icon").active = !0;
this.setSpriteFrameName(e.getChildByName("Icon"), "icon_item", i.icon_item, null, cc.assetManager.getBundle("item"));
e.getChildByName("Label2").getComponent(cc.Label).string = o[1];
e.getChildByName("Label").getComponent(cc.Label).string = c.getText(i.Name);
}
}
}
};
e.prototype.moveCard = function(t) {
var e = this, o = 0;
for (var i in this.geItems) {
var s = this.geItems[i].getComponent("FlipGrid");
s.changeFlip(!1);
if (this.sw.indexOf(Number(i) - 1) < 0) {
s.isFlip = !1;
var n = this.commonDataAlls[o].split(",");
s.flipCard(n, 0);
o++;
}
}
this.scheduleOnce(function() {
var t = 0;
for (var o in e.geItems) {
var i = e.geItems[o].getPosition(), s = e.geItems[o].getComponent("FlipGrid");
s.changeFlip(!1);
s.moveAction(i, function() {
if (++t == Object.keys(e.geItems).length) for (var o in e.geItems) e.geItems[o].getComponent("FlipGrid").changeFlip(!0);
});
s.closeCard();
}
e.nextBtn.getComponentInChildren(cc.Label).string = c.getText(6015527);
e.nextBtn.active = !1;
e.changButtonTag(e.nextBtn, 1);
var n = c.getText(6015526), r = p.getItem(e.storyNum, "digcell_reward");
if (r) {
var a = r.des.split(","), l = 1 == a[0];
e.shapeSp.active = l;
e.shapeDes.string = l ? "" : c.getText(6015526) + c.getText(a[1]);
N.LoginMgr.checkMiniGame() && (e.shapeDes.string = l ? "" : c.getText(6015526) + c.getText(a[1] + "_xyx"));
l ? e.setSpriteFrameName(e.shapeSp, "cell/cell", a[1], null, cc.assetManager.getBundle("active")) : n = "";
}
e.shapeText.getComponent(cc.Label).string = n;
e.initSelect = 0;
}, t / 1e3);
};
e.prototype.onNextBtn = function(t) {
var e = this, o = t.node.tag1;
if (1 == o) l.default.show(c.getText("6015665"), [ {
flag: 0,
name: c.getText("579")
}, {
flag: 1,
name: c.getText("580")
} ], function(t) {
if (0 == t) {
u.ActiveModel.reqGetNextDiggingGrids();
e.nextBtn.active = !1;
}
}); else if (2 == o) {
u.ActiveModel.cofirmRareDiggingGrid(this.rareGrids);
this.nextBtn.active = !1;
this.rareGrids = [];
}
};
e.prototype.onClickFlipCard = function(t) {
var e = t.node.tag1;
if (this.initSelect) {
e = Number(e) - 1;
var o = t.node.getComponent("FlipGrid"), i = this.rareGrids.indexOf(e);
if (i >= 0) {
o.changeSp("cell1");
this.rareGrids.splice(i, 1);
for (var s = 0; s < this.bgItems1.length; s++) {
var n = this.bgItems1[s];
if (this.rareGrids[s] >= 0) {
if ((r = this.rareDatas[this.rareGrids[s]].split(",")) && (a = p.getItem(parseInt(r[0]), "item"))) {
n.getChildByName("Icon").active = !0;
n.getChildByName("Item").active = !1;
this.setSpriteFrameName(n.getChildByName("Icon"), "icon_item", a.icon_item, null, cc.assetManager.getBundle("item"));
n.getChildByName("Label2").getComponent(cc.Label).string = r[1];
n.getChildByName("Label").getComponent(cc.Label).string = c.getText(a.Name);
}
} else {
n.getChildByName("Label2").getComponent(cc.Label).string = "";
n.getChildByName("Label").getComponent(cc.Label).string = "";
n.getChildByName("Icon").active = !1;
n.getChildByName("Item").active = !0;
}
}
} else if (this.rareGrids.length < 5) {
o.changeSp("cell2");
this.rareGrids.push(e);
var r;
n = this.bgItems1[this.rareGrids.length - 1];
if (r = this.rareDatas[e].split(",")) {
var a;
if (a = p.getItem(parseInt(r[0]), "item")) {
n.getChildByName("Icon").active = !0;
n.getChildByName("Item").active = !1;
this.setSpriteFrameName(n.getChildByName("Icon"), "icon_item", a.icon_item, null, cc.assetManager.getBundle("item"));
n.getChildByName("Label2").getComponent(cc.Label).string = r[1];
n.getChildByName("Label").getComponent(cc.Label).string = c.getText(a.Name);
}
}
}
this.nextBtn.active = 5 == this.rareGrids.length;
} else u.ActiveModel.flipDiggingGrid(e);
};
e.prototype.onBtnClick = function(t) {
var e = t.node.tag1;
1 == e ? h.HalloweenShopModel.reqExchangeItemDatas(79) : 2 == e ? u.ActiveModel.reqGetDailyTask() : 3 == e && _.StoreModel.reqStoreList({
type: 7,
back: 1
});
};
e.prototype.onBgItem1Click = function(t) {
var e = t.node.tag1;
if (this.sw.length > e || this.rareGrids.length > e) {
var o = 0;
this.sw.length > e && (o = this.sw[e]);
this.rareGrids.length > e && (o = this.rareGrids[e]);
var i = this.rareDatas[o].split(","), s = this.bgItems1[e];
if (i) {
var n = p.getItem(parseInt(i[0]), "item");
n && f.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.getComponent("CheckItem").showDetail(n, s.getChildByName("Icon").getComponent(cc.Sprite).spriteFrame);
y.PopUpMgr.addPopUp(o, v.LayerMgr.popUpLayer, 1, !0);
});
}
}
};
e.prototype.onBgItem2Click = function(t) {
var e = t.node.tag1, o = this.bgItems2[e], i = this.commonDatas[e].split(",");
if (i) {
var s = p.getItem(parseInt(i[0]), "item");
s && f.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
i.getComponent("CheckItem").showDetail(s, o.getChildByName("Icon").getComponent(cc.Sprite).spriteFrame);
y.PopUpMgr.addPopUp(i, v.LayerMgr.popUpLayer, 1, !0);
});
}
};
e.prototype.onTips = function() {
l.default.show(c.getText(6015528));
};
e.prototype.onCofirmRareDiggingGrid = function(t, e) {
if (1 == e.eRet) {
this.sw = e.digData.sw;
this.setBgItems1Card(e);
this.moveCard(2e3, e);
}
};
e.prototype.onNextDiggingGrid = function(t, e) {
1 == e.eRet && this.nextDigGridData(e.digData);
};
e.prototype.nextDigGridData = function(t) {
var e = this;
this.keyID = t.k;
this.storyNum = t.c;
this.sw = t.sw;
this.getRewardData();
this.initBgItems1Card();
for (var o in this.geItems) {
var i = this.geItems[o].getComponent("FlipGrid");
i.changeFlip(!1);
i.closeCard();
i.flipCard(null, 0);
}
this.scheduleOnce(function() {
e.initCard(t);
}, 1);
};
e.prototype.flipCardCellDataEvent = function(t, e) {
var o = this;
if (1 == e.eRet) {
r.MessageCenter.dispatch(I.EvName.REFRESH_ACTIVE_TIP);
this.showRewardD(e.rewardArray);
var i = 0;
for (var s in e.digData.r) {
var n = e.digData.r[s], a = this.geItems[s].getComponent("FlipGrid");
if (n) {
var p = null;
if (1 == n[1]) {
i++;
p = this.rareDatas[n[0]].split(",");
} else p = this.commonDatas[n[0]].split(",");
a.changeFlip(!1);
a.isFlip || a.flipCard(p, n[1]);
}
}
if (i == e.digData.sw.length && this.storyNum < this.maxNum) {
this.nextBtn.active = !0;
this.shapeText.getComponent(cc.Label).string = "";
this.shapeDes.string = "";
this.shapeSp.active = !1;
}
if (this.storyNum == this.maxNum) {
this.nextBtn.active = !1;
i >= e.digData.sw.length && (this.duihuanBtn.active = !0);
}
if (25 == Object.keys(e.digData.r).length && e.hasOwnProperty("nextDigData")) {
this.nextBtn.active = !1;
this.scheduleOnce(function() {
o.nextBtn.active = !1;
o.nextDigGridData(e.nextDigData);
}, 1.5);
}
} else 8 == e.eRet && l.default.show(c.getText(6015566));
};
e.prototype.onItemBtnClick = function(t) {
var e = this, o = t.node.tag1, i = p.getItem(o, "item");
i && f.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(t, o) {
var s = cc.instantiate(o);
s.getComponent("CheckItem").showDetail(i, e.itemBtn.getComponent(cc.Sprite).spriteFrame);
y.PopUpMgr.addPopUp(s, v.LayerMgr.popUpLayer, 1, !0);
});
};
e.prototype.showRewardD = function(t) {
var e = this, o = 0;
for (var i in t) {
var s = p.getItem(i, "item"), n = new cc.Node();
n.color = new cc.Color(0, 0, 0, 255);
this.node.addChild(n);
n.addComponent(cc.Label).string = c.getText(s.Name) + "*" + t[i] + "\n";
n.getComponent(cc.Label).fontSize = 30;
n.setPosition(0, -30 * o);
cc.tween(n).to(1.5 + .25 * o, {
position: cc.v3(0, 180, 0),
opacity: 0
}, {
easing: "quadOut"
}).call(function(t) {
e.node.removeChild(t);
}, n).start();
o += 1;
}
};
e.prototype.onDailyTask = function(t, e) {
1 == e.eRet && f.default.prefabs.load("activeUI/DailyTaskUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
y.PopUpMgr.addPopUp(i, v.LayerMgr.popUpLayer, 1, !0);
i.addComponent("DailyTaskUI").setData(e.digData.ts);
});
};
e.prototype.onReqDailyTask = function() {
u.ActiveModel.reqGetDailyTask();
};
e.prototype.onHideTip = function() {
this.taskTip && (this.taskTip.active = C.RoleOtherInfo.getActivityData(79) > 0);
};
e.prototype.update = function() {
var t = g.TimeMgr.getSTimestamp(), e = 0;
this.data.endTime && this.data.endTime > t && (e = .001 * Math.floor(this.data.endTime - t));
var o = Math.floor(e / 86400), i = Math.floor(e % 86400 / 3600), s = Math.floor(e % 86400 % 3600 / 60), n = Math.floor(e % 86400 % 3600 % 60), r = i > 9 ? i : "0" + i, a = s > 9 ? s : "0" + s, p = n > 9 ? n : "0" + n;
this.timeText.getComponent(cc.Label).string = o > 0 ? c.getText(7377) + ": " + o + c.getText(4740) + " " + r + ":" + a + ":" + p : c.getText(7377) + ": " + r + ":" + a + ":" + p;
this.numText.getComponent(cc.Label).string = m.RoleBaseInfo.getItemNum(this.itemId) + "";
var l = 0, h = this.data.endTimeThree && this.data.endTimeThree > t;
h && (l = .001 * Math.floor(this.data.endTimeThree - t));
this.taskTip && (this.taskTip.parent.active = h);
this.taskTimer && (this.taskTimer.string = l > 0 ? b.RumorModel.showSecond2DayTime(l, !1) : "");
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
return n([ R ], e);
}(a.UIComponent));
o.DigginggridsUI = P;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/LoginMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/ActiveModel": void 0,
"../../../../scripts/models/HalloweenShopModel": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../net3/HttpConst3": "HttpConst3",
"../../../utils3/EvName3": "EvName3"
} ],