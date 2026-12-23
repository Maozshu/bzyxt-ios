ACGroupUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ffe65ZQZrVA541JxLAhrXJ7", "ACGroupUI");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/gameconfigs/AppData"), l = t("../../../scripts/core/events/MessageCenter"), h = t("../../../scripts/utils/EvName"), u = t("../../model3/AchievementModel"), d = t("../../../scripts/gui/uicomponents/UISuperLayout"), g = t("../../../scripts/core/ui/mgrs/PopUpMgr"), m = t("../../../scripts/mgrs/BundleMgr"), f = t("../../../scripts/mgrs/LayerMgr"), y = t("../../../scripts/mgrs/TimeMgr"), v = cc._decorator.ccclass, _ = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._rId = 0;
e.groupId = 0;
e.tabBg = null;
e.tabItem = null;
e.tabContent = null;
e.lineItem = null;
e.frameItem = null;
e.aContent = null;
e.pItem = null;
e.pContent = null;
e.pv = null;
e.lBtn = null;
e.rBtn = null;
e.prgLabel = null;
e.prgBox = null;
e.prgTip = null;
e.finish = null;
e.tpLabel = null;
e.totalLabel = null;
e._tabs = [];
e._pages = [];
e._curIdx = 0;
e._curP = 0;
e._maxP = 0;
e._achieveMap = new Map();
e._groupIdArr = [];
e._lineList = [];
e.len = 3;
e.prefabName = "network/achievement/ACGroupUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.tabBg = this.getPathByNode("UINode/left/view/tabBg");
this.tabItem = this.getPathByNode("box/tab");
this.tabContent = this.getPathByNode("UINode/left/view/content");
this.lineItem = this.getPathByNode("box/line");
this.frameItem = this.getPathByNode("box/frame");
this.aContent = this.getPathByNode("UINode/right/view/content");
this.prgLabel = this.getPathByNode("UINode/prgLayout/prgBox/title").getComponent(cc.Label);
this.tpLabel = this.getPathByNode("UINode/prgLayout/prg").getComponent(cc.Label);
this.totalLabel = this.getPathByNode("UINode/total").getComponent(cc.Label);
this.prgBox = this.getPathByNode("UINode/prgLayout/prgBox/bako");
this.prgTip = this.getPathByNode("UINode/prgLayout/prgBox/bako/tip");
this.finish = this.getPathByNode("UINode/prgLayout/prgBox/bako/fin");
this.pItem = this.getPathByNode("box/titleP");
this.pv = this.getPathByNode("UINode/pv").getComponent(cc.PageView);
this.pContent = this.getPathByNode("UINode/pv/view/content");
this.lBtn = this.getPathByNode("UINode/leftBtn");
this.rBtn = this.getPathByNode("UINode/rightBtn");
var e = this.getPathByNode("UINode/back");
this.addButtonListen(e, this, this.onClickBack);
this.addButtonListen(this.lBtn, this, this.onClickPageBtn, 0);
this.addButtonListen(this.rBtn, this, this.onClickPageBtn, 1);
this.addButtonListen(this.prgBox, this, this.onClickPrgBox);
this.initScrollEvts();
this.initPageEvt();
var o = this.getPathByNode("bg"), i = this.getPathByNode("UINode"), s = cc.sys.getSafeAreaRect(), n = o.getComponent(cc.Sprite).spriteFrame.getOriginalSize(), r = s.width > n.width ? n.width : s.width, a = s.height > n.height ? n.height : s.height;
i.setContentSize(r, a);
this.setSpriteFrameName(this.finish, "ui/achievements/achievements" + ("en" == p.lang ? "_en" : ""), "complete");
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(h.EvName.ACHV_ITEM_REWARD, this.onGetAchievementReward, this);
l.MessageCenter.on(h.EvName.ACHV_GROUP_REWARD, this.onGetRateReward, this);
l.MessageCenter.on(h.EvName.ACHV_TIP_UPDATE, this.onTipChange, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(h.EvName.ACHV_ITEM_REWARD, this.onGetAchievementReward, this);
l.MessageCenter.off(h.EvName.ACHV_GROUP_REWARD, this.onGetRateReward, this);
l.MessageCenter.off(h.EvName.ACHV_TIP_UPDATE, this.onTipChange, this);
};
e.prototype.start = function() {
this.initTitlePages();
this.initTabs();
this.updatePrgBox();
this.changePage(this._curIdx);
};
e.prototype.onTipChange = function() {
this.updateTabTips();
};
e.prototype.onGetRateReward = function() {
this.updatePrgBox();
};
e.prototype.onGetAchievementReward = function() {
this.refreshCurPage();
this.updatePrgBox();
this.updatePages();
};
e.prototype.updateTabTips = function() {
var t = u.AchievementModel.rateIds, e = new Array(this._groupIdArr.length), o = a.getTable("achieve_rate");
for (var i in o) if (!t.includes(parseInt(i))) {
var s = o[i], n = s.group, r = this._groupIdArr.indexOf(n);
r < 0 || u.AchievementModel.getPoints(n) >= s.points && (e[r] = 1);
}
for (var c = 0; c < this._tabs.length; c++) {
var p = this._tabs[c].getChildByName("tip");
p && (p.active = e[c] > 0);
}
};
e.prototype.initTitlePages = function() {
for (var t = [], e = a.getTable("achieve_rate"), o = 0; o < this._groupIdArr.length; o++) u.AchievementModel.getPoints(this._groupIdArr[o]);
for (var i in e) e[i].group == this.groupId && t.push(Number(i));
t.sort(function(t, o) {
var i = e[t].points, s = e[o].points;
return i < s ? -1 : i > s ? 1 : 0;
});
for (o = 0; o < t.length; o++) {
var s = cc.instantiate(this.pItem);
this.pv.addPage(s);
this._pages.push(s);
}
this.updatePages();
this.updateArrows();
this.pv.scrollToPage(this._maxP, .2);
};
e.prototype.updatePages = function() {
for (var t = [], e = 0, o = 0; o < this._groupIdArr.length; o++) e += u.AchievementModel.getPoints(this._groupIdArr[o]);
var i = a.getTable("achieve_rate");
for (var s in i) i[s].group == this.groupId && t.push(Number(s));
t.sort(function(t, e) {
var o = i[t].points, s = i[e].points;
return o < s ? -1 : o > s ? 1 : 0;
});
for (o = 0; o < this._pages.length; o++) {
var n = i[t[o]], r = this._pages[o], l = r.getChildByName("spr"), h = r.getChildByName("sprLock"), d = r.getChildByName("level"), g = r.getChildByName("des");
"0" != n.pic && this.setSpriteFrameName(l, "ui/achievements/achievements" + ("en" == p.lang ? "_en" : ""), n.pic);
h.active = e < n.points;
e < n.points && (d.color = cc.color().fromHEX("#696767"));
d.getComponent(cc.Label).string = c.getText(n.level);
g.getComponent(cc.Label).string = e >= n.points ? c.getText(n.des) : c.getText(6011404).replace(/\[3\]/, n.points - e);
e > n.points && (this._maxP = o);
}
};
e.prototype.updateArrows = function() {
this.lBtn.active = this._curP > 0;
this.rBtn.active = this._curP < this.pv.getPages().length - 1;
};
e.prototype.updatePrgBox = function() {
this._rId = 0;
var t = [], e = this._groupIdArr[this._curIdx], o = a.getTable("achieve_rate");
for (var i in o) o[i].group == e && t.push(Number(i));
t.sort(function(t, e) {
var i = o[t].points, s = o[e].points;
return i < s ? -1 : i > s ? 1 : 0;
});
for (var s = u.AchievementModel.rateIds, n = !0, r = 0; r < t.length; r++) {
this._rId = t[r];
if (!s.includes(t[r])) {
n = !1;
break;
}
}
this.prgBox.parent.active = this._rId > 0;
if (this._rId > 0) {
var p = o[this._rId], l = u.AchievementModel.getPoints(e), h = l >= p.points && !s.includes(this._rId);
this.prgLabel.string = n ? c.getText(6010788) : "(" + l + "/" + p.points + ")";
var d = "#000000";
h && (d = "#00740C");
this.prgLabel.node.color = cc.color().fromHEX(d);
this.prgTip.active = !n && h;
this.finish.active = n;
}
var g = u.AchievementModel.receivedIds, m = 0, f = this._achieveMap.get(this._groupIdArr[this._curIdx]);
for (r = 0; r < f.length; r++) g.includes(f[r]) && m++;
var y = a.getItem(this._groupIdArr[this._curIdx], "achieve_group").title;
this.tpLabel.string = c.getText(y) + c.getText(6011406).replace(/\[1\]/, m).replace(/\[2\]/, f.length);
var v = 0, _ = 0;
this._achieveMap.forEach(function(t) {
v += t.length;
for (var e = 0; e < t.length; e++) g.includes(t[e]) && _++;
});
this.totalLabel.string = c.getText(6011406).replace(/\[1\]/, _).replace(/\[2\]/, v);
};
e.prototype.setData = function(t) {
this.groupId = t;
u.AchievementModel.getGroupIdArray(this.groupId, this._groupIdArr);
this.initData();
};
e.prototype.initData = function() {
var t = y.TimeMgr.getSTimestamp();
this._achieveMap.clear();
var e = a.getTable("achieve_list");
for (var o in e) {
var i = e[o];
if (this._groupIdArr.includes(i.group) && !(i.opentime > 0 && t < i.opentime)) {
var s = parseInt(o), n = this._achieveMap.get(i.group);
if (!n) {
n = [];
this._achieveMap.set(i.group, n);
}
n.push(s);
}
}
this._achieveMap.forEach(function(t) {
t.sort(function(t, e) {
return t < e ? -1 : t > e ? 1 : 0;
});
});
};
e.prototype.initTabs = function() {
this.tabContent.destroyAllChildren();
this._tabs.length = 0;
for (var t = 0; t < this._groupIdArr.length; t++) {
var e = a.getItem(this._groupIdArr[t], "achieve_group"), o = cc.instantiate(this.tabItem);
o.getChildByName("title").getComponent(cc.Label).string = c.getText(e.title);
this.tabContent.addChild(o);
this._tabs.push(o);
this.addButtonListen(o, this, this.onClickTab, t);
}
this.tabContent.getComponent(cc.Layout).updateLayout();
this.updateTabTips();
};
e.prototype.scrollEvt = function() {
this.updateBtnBgPosition();
};
e.prototype.updateBtnBgPosition = function() {
if (this.tabBg) {
var t = this.tabContent.children[this._curIdx], e = this.tabContent.y + t.y;
this.tabBg.setPosition(0, e);
}
};
e.prototype.refreshCurPage = function() {
for (var t = this.aContent.getComponent(d.default).children, e = 0; e < t.length; e++) {
var o = t[e].getComponent("ALineItem"), i = t[e].index, s = this._lineList[i];
o.callRefresh(s);
}
};
e.prototype.changePage = function(t) {
this._curIdx = t;
this.updatePrgBox();
this.aContent.destroyAllChildren();
this.updateBtnBgPosition();
var e = this.aContent.getComponent(d.default), o = this._groupIdArr[t], i = this._achieveMap.get(o);
this._lineList.length = 0;
for (var s = Math.ceil(i.length / this.len), n = 0; n < s; n++) {
for (var r = new Array(this.len), a = 0; a < this.len; a++) {
var c = n * this.len + a;
r[a] = i[c];
}
this._lineList.push(r);
}
e.total(s);
};
e.prototype.onRefreshEvt = function(t, e) {
var o = t.getComponent("ALineItem");
o || (o = t.addComponent("ALineItem"));
var i = this._lineList[e];
o.showItem(i, this.frameItem);
};
e.prototype.initScrollEvts = function() {
var t = this.getPathByNode("UINode/left").getComponent(cc.ScrollView), e = new cc.Component.EventHandler();
e.target = this.node;
e.component = "ACGroupUI";
e.handler = "onScrollEvt";
e.customEventData = "";
t.scrollEvents.push(e);
var o = this.aContent.getComponent("UISuperLayout");
o.prefab = this.lineItem;
var i = new cc.Component.EventHandler();
i.target = this.node;
i.component = "ACGroupUI";
i.handler = "onRefreshEvt";
i.customEventData = "";
o.refreshItemEvents.push(i);
};
e.prototype.initPageEvt = function() {
var t = new cc.Component.EventHandler();
t.target = this.node;
t.component = "ACGroupUI";
t.handler = "onChangePageEvt";
this.pv.pageEvents.push(t);
};
e.prototype.onChangePageEvt = function() {
this._curP = this.pv.getCurrentPageIndex();
this.updateArrows();
};
e.prototype.onClickPrgBox = function() {
var t = this;
if (!(this._rId <= 0)) {
this._groupIdArr[this._curIdx], a.getItem(this._rId, "achieve_rate");
m.default.prefabs.load("network/achievement/AchievementTakarabako", cc.Prefab, function(e, o) {
var i = cc.instantiate(o), s = i.addComponent("AchievementTakarabako");
g.PopUpMgr.addPopUp(i, f.LayerMgr.popUpLayer, 1, !0);
s.setData(t._rId);
});
}
};
e.prototype.onClickPageBtn = function(t) {
var e = t.node.tag1, o = this._curP;
e > 0 ? o++ : o--;
o < 0 ? o = 0 : o >= this._pages.length && (o = this._pages.length - 1);
if (this._curP != o) {
this._curP = o;
this.pv.scrollToPage(this._curP, .2);
}
};
e.prototype.onClickTab = function(t) {
var e = t.node.tag1;
e != this._curIdx && this.changePage(e);
};
e.prototype.onClickBack = function() {
g.PopUpMgr.removePopUp(this.node);
};
return n([ v ], e);
}(r.UIComponent);
o.default = _;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/utils/EvName": void 0,
"../../model3/AchievementModel": "AchievementModel"
} ],