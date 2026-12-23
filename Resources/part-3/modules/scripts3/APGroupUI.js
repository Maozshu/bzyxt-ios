APGroupUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ebc224FRY5MKKrvElg/jLEV", "APGroupUI");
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
o.ScrollState = void 0;
var r, a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../scripts/gui/uicomponents/UIComponent"), u = t("../../../scripts/utils/EvName"), d = t("../../model3/AchievementModel"), g = t("../../../scripts/gui/uicomponents/UISuperLayout"), m = t("../../../scripts/gui/uicomponents/UISuperScrollView");
(function(t) {
t[t.STOP = 0] = "STOP";
t[t.BEGAN = 1] = "BEGAN";
t[t.SCROLL = 2] = "SCROLL";
t[t.RELEASE = 3] = "RELEASE";
})(r = o.ScrollState || (o.ScrollState = {}));
var f = cc._decorator.ccclass, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.tabBg = null;
e.tabItem = null;
e.tabContent = null;
e.packItem = null;
e.frameItem = null;
e.lineItem = null;
e.aContent = null;
e.rLayout = null;
e.rSv = null;
e._tabs = [];
e._packs = [];
e._curIdx = 0;
e._startY = 0;
e._scrollS = 0;
e._orderMap = new Map();
e._groupIdArr = [];
e._achieveMap = new Map();
e._pool = [];
e.prefabName = "network/achievement/APGroupUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.tabBg = this.getPathByNode("UINode/left/view/tabBg");
this.tabItem = this.getPathByNode("box/tab");
this.tabContent = this.getPathByNode("UINode/left/view/content");
this.packItem = this.getPathByNode("box/pack");
this.frameItem = this.getPathByNode("box/frame");
this.lineItem = this.getPathByNode("box/rFrame");
this.rSv = this.getPathByNode("UINode/right").getComponent(m.default);
this.aContent = this.getPathByNode("UINode/right/view/content");
this.rLayout = this.aContent.getComponent(g.default);
var e = this.getPathByNode("UINode/back");
this.addButtonListen(e, this, this.onClickBack);
this.initScrollEvts();
this.autoAdjust();
this._preInstantiateItems();
this.initData();
};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(u.EvName.ACHV_SUIT_REWARD, this.onReceivedReward, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(u.EvName.ACHV_SUIT_REWARD, this.onReceivedReward, this);
};
e.prototype.onReceivedReward = function() {
this.refreshCurPage();
this.updateTabTips();
};
e.prototype.start = function() {
this.aContent.getComponent(cc.Widget).updateAlignment();
this.initTabs();
this.changePage(this._curIdx);
};
e.prototype.updateTabTips = function() {
var t = this, e = d.AchievementModel.suitIds;
this._tabs.forEach(function(o, i) {
var s = !0, n = t._achieveMap.get(t._groupIdArr[i]);
if (n) for (var r = 0; r < n.length; r++) {
for (var c = n[r], p = e.hasOwnProperty(c) ? e[c] : [], l = a.getItem(n[r], "achieve_suit"), h = l.reward.split("&"), u = 0, g = 0; g < l.achieve.length; g++) d.AchievementModel.checkAchieved(l.achieve[g]) && u++;
for (g = 0; g < h.length; g++) {
var m = h[g].split("|"), f = parseInt(m[0]);
if (u >= f && !p.includes(f)) {
s = !1;
break;
}
}
if (!s) break;
}
o.getChildByName("tip").active = !s;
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
e.prototype.refreshCurPage = function() {
var t = this, e = this.aContent.getComponent(g.default).children, o = this._groupIdArr[this._curIdx], i = d.AchievementModel.suitIds, s = !1;
this._orderMap.forEach(function(e) {
if (!e.end) {
for (var o = e.cur, n = !0, r = 0; r < e.arr.length; r++) {
var c = e.arr[r];
e.cur = c;
var p = a.getItem(c, "achieve_suit");
if (i[c]) {
for (var l = p.reward.split("&"), h = 0; h < l.length; h++) if (!i[c].includes(parseInt(l[h].split("|")[0]))) {
n = !1;
break;
}
} else n = !1;
if (!n) break;
}
e.end = n;
n && (s = !0);
if (o != e.cur || n) {
var u = a.getItem(o, "achieve_suit").group, d = t._achieveMap.get(u);
if (n) {
d.splice(d.indexOf(o), 1);
d.push(e.cur);
} else d.splice(d.indexOf(o), 1, e.cur);
}
}
});
if (s) this.changePage(this._curIdx); else for (var n = 0; n < e.length; n++) {
var r = e[n].index, c = e[n].getComponent("APackItem"), p = this._achieveMap.get(o);
c.callRefresh(p[r]);
}
};
e.prototype.changePage = function(t) {
this._curIdx = t;
for (var e = this.rLayout.children, o = 0; o < e.length; o++) {
var i = e[o].getComponent("APackItem");
i && i.recycleNodes();
}
this.updateBtnBgPosition();
var s = this._groupIdArr[t], n = this._achieveMap.get(s), r = {};
for (o = 0; o < n.length; o++) r[n[o]] = this.checkReceived(n[o]) ? -1 : this.checkAchieved(n[o]) ? 1 : 0;
n.sort(function(t, e) {
var o = r[t], i = r[e];
return o > i ? -1 : i > o ? 1 : t < e ? -1 : t > e ? 1 : 0;
});
this.rLayout.total(n.length);
};
e.prototype.onRefreshEvt = function(t, e) {
var o = t.getComponent("APackItem");
o || (o = t.addComponent("APackItem"));
var i = this._groupIdArr[this._curIdx], s = this._achieveMap.get(i);
o.showItem(s[e], [ this.frameItem, this.lineItem ], this);
};
e.prototype.onScrollEvt = function() {
this.updateBtnBgPosition();
};
e.prototype.onScrollRightEvt = function(t, e) {
var o = cc.ScrollView.EventType;
if (e == o.SCROLLING) {
if (this._scrollS == r.BEGAN && Math.abs(this._startY - this.aContent.y) > 5) {
this.rLayout.children.forEach(function(t) {
t.getComponent("APackItem").stopScroll();
});
this._scrollS = r.SCROLL;
}
} else if (e == o.TOUCH_UP || e == o.BOUNCE_TOP || e == o.BOUNCE_BOTTOM) {
this.rLayout.children.forEach(function(t) {
t.getComponent("APackItem").resumeScroll();
});
this._scrollS = r.RELEASE;
} else if (e == o.SCROLL_ENDED) {
this._scrollS != r.RELEASE && this.rLayout.children.forEach(function(t) {
t.getComponent("APackItem").resumeScroll();
});
this._scrollS = r.STOP;
}
};
e.prototype.updateBtnBgPosition = function() {
if (this.tabBg) {
var t = this.tabContent.children[this._curIdx], e = this.tabContent.y + t.y;
this.tabBg.setPosition(0, e);
}
};
e.prototype.initScrollEvts = function() {
var t = this, e = this.getPathByNode("UINode/left").getComponent(cc.ScrollView), o = new cc.Component.EventHandler();
o.target = this.node;
o.component = "APGroupUI";
o.handler = "onScrollEvt";
o.customEventData = "";
e.scrollEvents.push(o);
this.rLayout.prefab = this.packItem;
var i = new cc.Component.EventHandler();
i.target = this.node;
i.component = "APGroupUI";
i.handler = "onRefreshEvt";
i.customEventData = "";
this.rLayout.refreshItemEvents.push(i);
this.rSv.node.on(cc.Node.EventType.TOUCH_START, function() {
t._startY = t.aContent.y;
t._scrollS = r.BEGAN;
}, this, !0);
this.node.on(u.EvName.SCROLL_HORIZONTAL, function(e) {
e.stopPropagation();
t.rSv.enabled = !1;
});
this.node.on(u.EvName.SCROLL_ENDED, function(e) {
e.stopPropagation();
t.rSv.enabled = !0;
});
var s = new cc.Component.EventHandler();
s.target = this.node;
s.component = "APGroupUI";
s.handler = "onScrollRightEvt";
s.customEventData = "";
this.rSv.scrollEvents.push(s);
};
e.prototype.autoAdjust = function() {
var t = this.getPathByNode("bg"), e = this.getPathByNode("UINode"), o = cc.sys.getSafeAreaRect(), i = t.getComponent(cc.Sprite).spriteFrame.getOriginalSize(), s = o.width > i.width ? i.width : o.width, n = o.height > i.height ? i.height : o.height;
e.setContentSize(s, n);
};
e.prototype.onClickTab = function(t) {
var e = t.node.tag1;
e != this._curIdx && this.changePage(e);
};
e.prototype.onClickBack = function() {
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.initData = function() {
var t = this;
d.AchievementModel.getGroupIdArray(13, this._groupIdArr);
this._achieveMap.clear();
this._orderMap.clear();
var e = a.getTable("achieve_suit");
for (var o in e) {
var i = e[o], s = parseInt(o), n = this._achieveMap.get(i.group);
if (!n) {
n = [];
this._achieveMap.set(i.group, n);
}
n.push(s);
var r = i.order;
if (r[0] > 0) {
var c = this._orderMap.get(r[0]);
if (!c) {
c = {
cur: 0,
arr: [],
end: !0
};
this._orderMap.set(r[0], c);
}
c.arr.push(s);
}
}
var p = d.AchievementModel.suitIds;
this._orderMap.forEach(function(e) {
e.arr.sort(function(t, e) {
var o = a.getItem(t, "achieve_suit").order[1], i = a.getItem(e, "achieve_suit").order[1];
return o > i ? 1 : o < i ? -1 : 0;
});
for (var o = 0; o < e.arr.length; o++) {
var i = !0, s = e.arr[o];
e.cur = s;
var n = a.getItem(s, "achieve_suit");
if (p[s]) {
for (var r = n.reward.split("&"), c = 0; c < r.length; c++) if (!p[s].includes(parseInt(r[c].split("|")[0]))) {
i = !1;
break;
}
} else i = !1;
if (!i) {
e.end = !1;
break;
}
}
for (o = 0; o < e.arr.length; o++) if (e.arr[o] != e.cur) {
n = a.getItem(e.arr[o], "achieve_suit");
var l = t._achieveMap.get(n.group), h = l.indexOf(e.arr[o]);
l.splice(h, 1);
}
});
};
e.prototype.checkAchieved = function(t) {
for (var e = !1, o = a.getItem(t, "achieve_suit"), i = 0, s = o.reward.split("&"), n = 0; n < o.achieve.length; n++) d.AchievementModel.checkAchieved(o.achieve[n]) && i++;
for (n = 0; n < s.length; n++) if (i >= s[n].split("|")[0]) {
e = !0;
break;
}
return e;
};
e.prototype.checkReceived = function(t) {
var e = 0, o = d.AchievementModel.suitIds;
o[t] && (e = o[t].length);
return e >= a.getItem(t, "achieve_suit").reward.split("&").length;
};
e.prototype._preInstantiateItems = function() {
this._pool.length = 0;
for (var t = 0; t < 50; t++) {
var e = cc.instantiate(this.frameItem);
this._pool.push(e);
}
};
e.prototype.getFrameItem = function() {
var t, e = this._pool.length - 1, o = "AchievementSuitFrame";
if (e < 0) (t = cc.instantiate(this.frameItem)).addComponent(o); else {
t = this._pool[e];
this._pool.length = e;
t.getComponent(o) || t.addComponent(o);
}
return t;
};
e.prototype.putBackItem = function(t) {
if (t && -1 === this._pool.indexOf(t)) {
t.removeFromParent(!1);
this._pool.push(t);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this._pool.forEach(function(t) {
t.destroy();
});
this._pool.length = 0;
};
return n([ f ], e);
}(h.UIComponent);
o.default = y;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../scripts/gui/uicomponents/UISuperScrollView": void 0,
"../../../scripts/utils/EvName": void 0,
"../../model3/AchievementModel": "AchievementModel"
} ],