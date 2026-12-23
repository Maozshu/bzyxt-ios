AGGroupUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bb364cuci1N5av5tFv8nzPG", "AGGroupUI");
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
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/gui/uicomponents/UISuperLayout"), l = t("../../model3/AchievementModel"), h = t("../../../scripts/gameconfigs/LangMgr"), u = t("../../../scripts/gameconfigs/CFMgr"), d = t("../../../scripts/mgrs/BundleMgr"), g = t("../../../scripts/mgrs/LayerMgr"), m = t("../../../scripts/utils/EvName"), f = t("../../../scripts/mgrs/TimeMgr"), y = cc._decorator.ccclass, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.tabBg = null;
e.tabItem = null;
e.tabContent = null;
e.packItem = null;
e.rLayout = null;
e.finish = null;
e.prgTip = null;
e.tLabel = null;
e._rId = 0;
e._tabs = [];
e._curIdx = 0;
e._groupIdArr = [];
e._achieveMap = new Map();
e.prefabName = "network/achievement/AGGroupUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.tabBg = this.getPathByNode("UINode/left/view/tabBg");
this.tabItem = this.getPathByNode("box/tab");
this.tabContent = this.getPathByNode("UINode/left/view/content");
this.packItem = this.getPathByNode("box/pack");
this.rLayout = this.getPathByNode("UINode/right/view/content").getComponent(p.default);
this.finish = this.getPathByNode("UINode/tLayout/box/finish");
this.prgTip = this.getPathByNode("UINode/tLayout/box/tip");
this.tLabel = this.getPathByNode("UINode/tLayout/des").getComponent(cc.Label);
var e = this.getPathByNode("UINode/tLayout/box");
this.addButtonListen(e, this, this.onClickPrgBox);
var o = this.getPathByNode("UINode/back");
this.addButtonListen(o, this, this.onClickBack);
this.initScrollEvts();
this.autoAdjust();
this.initData();
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(m.EvName.ACHV_GROUP_REWARD, this.onGetRateReward, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(m.EvName.ACHV_GROUP_REWARD, this.onGetRateReward, this);
};
e.prototype.start = function() {
this.rLayout.getComponent(cc.Widget).updateAlignment();
this.initTabs();
this.changePage(this._curIdx);
};
e.prototype.onGetRateReward = function() {
this.updatePrgBox();
};
e.prototype.initTabs = function() {
this.tabContent.destroyAllChildren();
this._tabs.length = 0;
for (var t = 0; t < this._groupIdArr.length; t++) {
var e = u.getItem(this._groupIdArr[t], "achieve_group"), o = cc.instantiate(this.tabItem);
o.getChildByName("title").getComponent(cc.Label).string = h.getText(e.title);
this.tabContent.addChild(o);
this._tabs.push(o);
this.addButtonListen(o, this, this.onClickTab, t);
}
this.tabContent.getComponent(cc.Layout).updateLayout();
this.updateTabTips();
};
e.prototype.updatePrgBox = function() {
this._rId = 0;
var t = [], e = u.getTable("achieve_rate");
for (var o in e) 16 == e[o].group && t.push(Number(o));
t.sort(function(t, o) {
var i = e[t].points, s = e[o].points;
return i < s ? -1 : i > s ? 1 : 0;
});
for (var i = l.AchievementModel.rateIds, s = !0, n = 0; n < t.length; n++) {
this._rId = t[n];
if (!i.includes(t[n])) {
s = !1;
break;
}
}
this.tLabel.node.parent.active = this._rId > 0;
if (this._rId > 0) {
var r = e[this._rId], a = l.AchievementModel.getPoints(16), c = a >= r.points && !i.includes(this._rId);
this.tLabel.string = s ? h.getText(6010788) : "(" + a + "/" + r.points + ")";
var p = "#000000";
c && (p = "#00740C");
this.tLabel.node.color = cc.color().fromHEX(p);
this.prgTip.active = !s && c;
this.finish.active = s;
}
};
e.prototype.changePage = function(t) {
this._curIdx = t;
this.updatePrgBox();
this.updateBtnBgPosition();
var e = this._groupIdArr[t], o = this._achieveMap.get(e);
this.rLayout.total(o.length);
};
e.prototype.initScrollEvts = function() {
var t = this.getPathByNode("UINode/left").getComponent(cc.ScrollView), e = new cc.Component.EventHandler();
e.target = this.node;
e.component = "AGGroupUI";
e.handler = "onScrollEvt";
e.customEventData = "";
t.scrollEvents.push(e);
this.rLayout.prefab = this.packItem;
var o = new cc.Component.EventHandler();
o.target = this.node;
o.component = "AGGroupUI";
o.handler = "onRefreshEvt";
o.customEventData = "";
this.rLayout.refreshItemEvents.push(o);
};
e.prototype.onScrollEvt = function() {
this.updateBtnBgPosition();
};
e.prototype.onRefreshEvt = function(t, e) {
var o = "AchievementGalleryItem", i = t.getComponent(o);
i || (i = t.addComponent(o));
var s = this._groupIdArr[this._curIdx], n = this._achieveMap.get(s);
i.showItem(n[e]);
};
e.prototype.updateBtnBgPosition = function() {
if (this.tabBg) {
var t = this.tabContent.children[this._curIdx], e = this.tabContent.y + t.y;
this.tabBg.setPosition(0, e);
}
};
e.prototype.autoAdjust = function() {
var t = this.getPathByNode("bg"), e = this.getPathByNode("UINode"), o = cc.sys.getSafeAreaRect(), i = t.getComponent(cc.Sprite).spriteFrame.getOriginalSize(), s = o.width > i.width ? i.width : o.width, n = o.height > i.height ? i.height : o.height;
e.setContentSize(s, n);
};
e.prototype.initData = function() {
var t = f.TimeMgr.getSTimestamp();
l.AchievementModel.getGroupIdArray(16, this._groupIdArr);
this._achieveMap.clear();
var e = u.getTable("achieve_list");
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
e.prototype.updateTabTips = function() {
var t = l.AchievementModel.rateIds, e = new Array(this._groupIdArr.length), o = u.getTable("achieve_rate");
for (var i in o) if (!t.includes(parseInt(i))) {
var s = o[i], n = s.group, r = this._groupIdArr.indexOf(n);
r < 0 || l.AchievementModel.getPoints(n) >= s.points && (e[r] = 1);
}
for (var a = 0; a < this._tabs.length; a++) {
var c = this._tabs[a].getChildByName("tip");
c && (c.active = e[a] > 0);
}
};
e.prototype.onClickPrgBox = function() {
var t = this;
this._rId <= 0 || d.default.prefabs.load("network/achievement/AchievementTakarabako", cc.Prefab, function(e, o) {
var i = cc.instantiate(o), s = i.addComponent("AchievementTakarabako");
a.PopUpMgr.addPopUp(i, g.LayerMgr.popUpLayer, 1, !0);
s.setData(t._rId);
});
};
e.prototype.onClickTab = function(t) {
var e = t.node.tag1;
e != this._curIdx && this.changePage(e);
};
e.prototype.onClickBack = function() {
a.PopUpMgr.removePopUp(this.node);
};
return n([ y ], e);
}(c.UIComponent);
o.default = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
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