AGroupUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "417d3fDZ1RByZVC/SFqWkQp", "AGroupUI");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/utils/EvName"), h = t("../../model3/AchievementModel"), u = t("../../../scripts/gui/uicomponents/UISuperLayout"), d = t("../../../scripts/core/ui/mgrs/PopUpMgr"), g = t("../../../scripts/mgrs/BundleMgr"), m = t("../../../scripts/mgrs/LayerMgr"), f = t("../../../scripts/mgrs/TimeMgr"), y = t("../../../scripts/models/RumorModel"), v = cc._decorator.ccclass, _ = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.receiveBtn = null;
e.scrollview = null;
e.content = null;
e.pageContent = null;
e.iconItem = null;
e.pageItem = null;
e.lineItem = null;
e.frameItem = null;
e.achieveItem = null;
e.title = null;
e.prgLabel = null;
e.prgBox = null;
e.prgTip = null;
e.finish = null;
e.groupId = 0;
e.curLayout = null;
e._pageH = 0;
e._frameH = 0;
e._curIdx = -1;
e._pages = [];
e._type = 0;
e._rId = 0;
e._pCounter = {};
e._achieveMap = new Map();
e._orderMap = new Map();
e._groupIdArr = [];
e.prefabName = "network/achievement/AGroupUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.getPathByNode("box").active = !1;
this.receiveBtn = this.getPathByNode("receiveBtn");
this.scrollview = this.getPathByNode("box/ssv");
this.content = this.getPathByNode("box/ssv/view/content");
this.pageContent = this.getPathByNode("UINode/main");
this.iconItem = this.getPathByNode("box/icon");
this.pageItem = this.getPathByNode("box/page");
this.lineItem = this.getPathByNode("box/line");
this.frameItem = this.getPathByNode("box/frame");
this.achieveItem = this.getPathByNode("box/item");
this.title = this.getPathByNode("UINode/title").getComponent(cc.Label);
this.prgLabel = this.getPathByNode("UINode/prgBox/prg").getComponent(cc.Label);
this.prgBox = this.getPathByNode("UINode/prgBox/bako");
this.prgTip = this.getPathByNode("UINode/prgBox/bako/tip");
this.finish = this.getPathByNode("UINode/prgBox/bako/fin");
var e = this.getPathByNode("UINode/back");
this.addButtonListen(e, this, this.onClickBack);
this.addButtonListen(this.prgBox, this, this.onClickPrgBox);
this.addButtonListen(this.receiveBtn, this, this.onClickReceive);
var o = this.getPathByNode("bg"), i = this.getPathByNode("UINode"), s = cc.sys.getSafeAreaRect(), n = o.getComponent(cc.Sprite).spriteFrame.getOriginalSize(), r = s.width > n.width ? n.width : s.width, a = s.height > n.height ? n.height : s.height;
i.setContentSize(r, a);
};
e.prototype.setData = function(t, e) {
if (1 == e) this._groupIdArr.push(t); else {
this.groupId = t;
h.AchievementModel.getGroupIdArray(this.groupId, this._groupIdArr);
f.TimeMgr.getSTimestamp();
for (var o = this._groupIdArr.length - 1; o >= 0; o--) {
var i = a.getItem(this._groupIdArr[o], "achieve_group");
if ("0" != i.time) if (h.AchievementModel.checkGroupOpen(this._groupIdArr[o])) {
var s = i.time.split("|"), n = s[0], r = s[1];
this._pCounter[this._groupIdArr[o]] = [ n, r ];
} else this._groupIdArr.splice(o, 1);
}
}
this.initData();
};
e.prototype.start = function() {
this.groupId > 0 ? this.initPages() : this.initPage();
this.updatePrgBox();
this.updateTabTips();
};
e.prototype.update = function() {
this.updatePageTime();
};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(l.EvName.ACHV_ITEM_REWARD, this.onGetAchievementReward, this);
p.MessageCenter.on(l.EvName.ACHV_GROUP_REWARD, this.onGetRateReward, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(l.EvName.ACHV_ITEM_REWARD, this.onGetAchievementReward, this);
p.MessageCenter.off(l.EvName.ACHV_GROUP_REWARD, this.onGetRateReward, this);
};
e.prototype.onGetAchievementReward = function() {
var t = this, e = h.AchievementModel.receivedIds, o = h.AchievementModel.awardIds;
this._orderMap.forEach(function(i) {
for (var s = i.cur, n = 0; n < i.arr.length; n++) {
i.cur = i.arr[n];
if (o.includes(i.cur) || !e.includes(i.cur)) break;
}
var r = a.getItem(s, "achieve_list").group, c = t._achieveMap.get(r);
c.splice(c.indexOf(s), 1, i.cur);
});
this.refreshCurPage();
this.updateReceiveBtn();
this.updateTabTips();
this.updatePrgBox();
};
e.prototype.onGetRateReward = function() {
this.updatePrgBox();
};
e.prototype.updateReceiveBtn = function() {
if (!(this.groupId > 0)) {
var t = !0, e = h.AchievementModel.awardIds, o = this._achieveMap.get(this._groupIdArr[0]);
if (t) for (var i = 0; i < o.length; i++) {
if (e.includes(o[i])) {
t = !1;
break;
}
var s = a.getItem(o[i], "achieve_list").order;
if (s.length > 1) for (var n = this._orderMap.get(s[0]), r = 0; r < n.arr.length; r++) if (e.includes(n.arr[i])) {
t = !1;
break;
}
}
this.receiveBtn.active = !t;
}
};
e.prototype.refreshCurPage = function() {
for (var t = this, e = this.curLayout.children, o = this._achieveMap.get(this._groupIdArr[this._curIdx]), i = 0; i < e.length; i++) {
var s = e[i].getComponent("AchievementCellContainer"), n = e[i].index, r = void 0;
if (this.groupId > 0) r = o[n]; else {
r = [];
for (var p = 0; p < 3; p++) r.push(o[3 * n + p]);
}
s.callRefresh(r);
}
if (this.groupId > 0) {
var l = h.AchievementModel.receivedIds, u = 0, d = o.length;
o.forEach(function(e) {
var o = a.getItem(e, "achieve_list");
if (o.order.length > 1) {
var i = t._orderMap.get(o.order[0]);
d += i.arr.length - 1;
for (var s = 0; s < i.arr.length; s++) l.includes(i.arr[s]) && u++;
} else l.includes(e) && u++;
});
this._pages[this._curIdx].getChildByName("prg").getComponent(cc.Label).string = "" + c.getText(c.getText(6380)) + Math.floor(u / d * 100) + "%";
}
};
e.prototype.updatePageTime = function() {
var t = f.TimeMgr.getSTimestamp();
for (var e in this._pCounter) {
var o = parseInt(e), i = this._groupIdArr.indexOf(o);
if (this._pages[i]) {
var s = this._pCounter[e][1], n = this._pages[i];
n.getChildByName("icon").active = !0;
var r = n.getChildByName("limit"), a = s > t ? Math.floor((s - t) / 1e3) : 0;
r.getComponent(cc.Label).string = y.RumorModel.showSecond2DayTime(a);
}
}
};
e.prototype.updateTabTips = function() {
var t = this, e = h.AchievementModel.awardIds;
this.groupId > 0 && this._pages.forEach(function(o, i) {
var s = !0, n = t._achieveMap.get(t._groupIdArr[i]);
if (n) for (var r = 0; r < n.length; r++) {
var a = n[r];
if (e.includes(a)) {
s = !1;
break;
}
}
o.getChildByName("lbox").getChildByName("tip").active = !s;
});
};
e.prototype.updatePrgBox = function() {
this._rId = 0;
for (var t = this._groupIdArr[this._curIdx], e = a.getTable("achieve_rate"), o = [], i = Object.keys(e), s = 0; s < i.length; s++) {
var n = i[s];
e[n].group == t && o.push(Number(n));
}
o.sort(function(t, o) {
var i = e[t].points, s = e[o].points;
return i < s ? -1 : i > s ? 1 : 0;
});
var r = h.AchievementModel.rateIds, p = !0;
for (s = 0; s < o.length; s++) {
this._rId = o[s];
if (!r.includes(o[s])) {
p = !1;
break;
}
}
this.prgBox.parent.active = this._rId > 0;
if (this._rId > 0) {
var l = e[this._rId], u = h.AchievementModel.getPoints(t), d = u >= l.points && !r.includes(this._rId);
this.prgLabel.string = p ? c.getText(6010788) : c.getText(l.des).replace(/\[1\]/, "" + l.points) + "(" + u + "/" + l.points + ")";
var g = "#000000";
p ? g = "#FF0000" : d && (g = "#00740C");
this.prgLabel.node.color = cc.color().fromHEX(g);
this.prgTip.active = !p && d;
this.finish.active = p;
}
};
e.prototype.initPage = function() {
var t = !0, e = h.AchievementModel.awardIds, o = this._achieveMap.get(this._groupIdArr[0]);
if (t) for (var i = 0; i < o.length; i++) {
if (e.includes(o[i])) {
t = !1;
break;
}
var s = a.getItem(o[i], "achieve_list").order;
if (s.length > 1) for (var n = this._orderMap.get(s[0]), r = 0; r < n.arr.length; r++) if (e.includes(n.arr[i])) {
t = !1;
break;
}
}
this.receiveBtn.active = !t;
var p = a.getItem(this._groupIdArr[0], "achieve_group");
this.title.string = c.getText(p.title);
this.scrollview.removeFromParent(!1);
this.pageContent.addChild(this.scrollview);
this.scrollview.getComponent(cc.Widget).updateAlignment();
this.initScrollEvt(this.content, 0);
this.changePage(0);
};
e.prototype.initPages = function() {
var t = this;
this.receiveBtn.active = !1;
var e = a.getItem(this.groupId, "achieve_group");
this.title.string = c.getText(e.title);
this.pageContent.getComponent(cc.Widget).updateAlignment();
this._pageH = this.pageContent.height - (this._groupIdArr.length - 1) * this._frameH;
this._pages.length = 0;
this.pageContent.destroyAllChildren();
for (var o = h.AchievementModel.receivedIds, i = function(e) {
var i = a.getItem(s._groupIdArr[e], "achieve_group"), n = s._achieveMap.get(s._groupIdArr[e]), r = 0, p = n.length;
n.forEach(function(e) {
if (e > 0) {
var i = a.getItem(e, "achieve_list");
if (i.order.length > 1) {
var s = t._orderMap.get(i.order[0]);
p += s.arr.length - 1;
for (var n = 0; n < s.arr.length; n++) o.includes(s.arr[n]) && r++;
} else o.includes(e) && r++;
}
});
var l = cc.instantiate(s.pageItem);
l.getChildByName("icon").active = !1;
l.height = s._frameH;
l.y = -s._frameH * e;
l.getChildByName("sv").height = s._pageH - s._frameH;
var h = l.getChildByName("lbox");
h.getChildByName("title").getComponent(cc.Label).string = c.getText(i.title);
h.getChildByName("arrow").angle = 90;
l.getChildByName("prg").getComponent(cc.Label).string = "" + c.getText(c.getText(6380)) + Math.floor(r / p * 100) + "%";
s.pageContent.addChild(l);
s.initScrollEvt(l.getChildByName("sv").getChildByName("view").getChildByName("content"), e);
s._pages.push(l);
s.addButtonListen(l.getChildByName("frame"), s, s.onClickTag, e);
}, s = this, n = 0; n < this._groupIdArr.length; n++) i(n);
this.changePage(0);
};
e.prototype.initScrollEvt = function(t, e) {
var o = t.getComponent(u.default);
o.prefab = this.lineItem;
var i = new cc.Component.EventHandler();
i.target = this.node;
i.component = "AGroupUI";
i.handler = "onRefreshEvt";
i.customEventData = "" + e;
o.refreshItemEvents.push(i);
};
e.prototype.onRefreshEvt = function(t, e, o) {
var i = "AchievementCellContainer", s = t.getComponent(i);
s || (s = t.addComponent(i));
var n, r = this._groupIdArr[parseInt(o)], a = this._achieveMap.get(r);
if (1 == this._type) {
n = [];
for (var c = 0; c < 3; c++) n.push(a[3 * e + c]);
} else n = a[e];
s.showItem(n, this.achieveItem, this.frameItem, this.iconItem);
};
e.prototype.changePage = function(t) {
this._type = 0;
var e = this._curIdx;
this._curIdx = t;
var o = this._groupIdArr[t], i = this._achieveMap.get(o);
if (i) for (var s = 0; s < i.length; s++) {
var n = a.getItem(i[s], "achieve_list"), r = parseInt(n.type1.split(",")[0]);
if (3 == n.type && [ 1, 2, 3, 4, 5, 11 ].includes(r)) {
this._type = 1;
break;
}
}
this.lineItem.height = this.groupId > 0 ? this.achieveItem.height : this.frameItem.height;
this.showContentAnim(e, t);
};
e.prototype.hidePages = function() {
var t = this;
this.setPageTouchable(!1);
var e = this._curIdx;
this._curIdx = -1;
for (var o = 0; o < this._pages.length; o++) {
var i = this._pages[o];
if (o == e) {
i.getChildByName("lbox").getChildByName("arrow").angle = 90;
cc.tween(i).to(.2, {
height: this._frameH
}).start();
} else if (o < e) i.height = this._frameH; else {
i.height = this._frameH;
cc.tween(i).to(.2, {
y: -o * this._frameH
}).start();
}
}
this.scheduleOnce(function() {
var e;
null === (e = t.curLayout) || void 0 === e || e.total(0);
t.setPageTouchable(!0);
}, .2);
};
e.prototype.showContentAnim = function(t, e) {
var o = this, i = this.groupId > 0 ? this._pages[e].getChildByName("sv").getChildByName("view").getChildByName("content").getComponent(u.default) : this.content.getComponent(u.default);
this.curLayout = i;
var s, n = this._achieveMap.get(this._groupIdArr[e]);
s = this.groupId > 0 ? n ? n.length : 0 : n ? Math.ceil(n.length / 3) : 0;
i.total(s);
if (this.groupId > 0) {
this.setPageTouchable(!1);
t >= 0 && (this._pages[t].getChildByName("lbox").getChildByName("arrow").angle = 90);
this._pages[e].getChildByName("lbox").getChildByName("arrow").angle = 0;
cc.tween(this._pages[e]).to(.2, {
y: -e * this._frameH,
height: this._pageH
}).start();
for (var r = 0; r < this._pages.length; r++) this.hidePage(r);
this.scheduleOnce(function() {
o.setPageTouchable(!0);
}, .2);
}
};
e.prototype.hidePage = function(t) {
if (t != this._curIdx && !(t >= this._pages.length)) {
var e = this._pages[t], o = e.getChildByName("sv").getChildByName("view").getChildByName("content").getComponent(u.default), i = t < this._curIdx ? -t * this._frameH : (this._pages.length - t) * this._frameH - this.pageContent.height;
cc.tween(e).to(.2, {
y: i,
height: this._frameH
}).call(function() {
return o.total(0);
}).start();
}
};
e.prototype.showContent = function(t, e) {
if (t < e) for (var o = t + 1; o < e; o++) {
var i = o * this._frameH;
this._pages[o].y = i;
} else for (o = e + 1; o < t; o++) {
i = (this._pages.length - o) * this._frameH - this.pageContent.height;
this._pages[o].y = i;
}
};
e.prototype.initData = function() {
var t = this, e = f.TimeMgr.getSTimestamp(), o = h.AchievementModel.awardIds, i = h.AchievementModel.receivedIds;
this._achieveMap.clear();
this._orderMap.clear();
var s = a.getTable("achieve_list");
for (var n in s) {
var r = s[n];
if (this._groupIdArr.includes(r.group)) {
if ("0" != r.time) {
var c = r.time.split("|");
if (e < parseInt(c[0]) || e >= parseInt(c[1])) continue;
}
if (!(r.opentime > 0 && e < r.opentime)) {
var p = parseInt(n), l = this._achieveMap.get(r.group);
if (!l) {
l = [];
this._achieveMap.set(r.group, l);
}
l.push(p);
var u = r.order;
if (u[0] > 0) {
var d = this._orderMap.get(u[0]);
if (!d) {
d = {
cur: 0,
arr: []
};
this._orderMap.set(u[0], d);
}
d.arr.push(p);
}
}
}
}
this._orderMap.forEach(function(e) {
e.arr.sort(function(t, e) {
var o = a.getItem(t, "achieve_list").order[1], i = a.getItem(e, "achieve_list").order[1];
return o > i ? 1 : o < i ? -1 : 0;
});
for (var s = 0; s < e.arr.length; s++) {
e.cur = e.arr[s];
if (o.includes(e.cur) || !i.includes(e.cur)) break;
}
for (s = 0; s < e.arr.length; s++) if (e.arr[s] != e.cur) {
var n = a.getItem(e.arr[s], "achieve_list"), r = t._achieveMap.get(n.group), c = r.indexOf(e.arr[s]);
r.splice(c, 1);
}
});
this._achieveMap.forEach(function(t) {
t.sort(function(t, e) {
var s = i.includes(t), n = i.includes(e), r = o.includes(t), a = o.includes(e);
return s && !n ? 1 : n && !s ? -1 : r && !a ? -1 : a && !r ? 1 : t < e ? -1 : t > e ? 1 : 0;
});
});
this._frameH = this.pageItem.getChildByName("frame").height;
};
e.prototype.onClickTag = function(t) {
var e = t.node.tag1;
this._curIdx != e ? this.changePage(e) : this.hidePages();
};
e.prototype.onClickPrgBox = function() {
var t = this;
if (!(this._rId <= 0)) {
this._groupIdArr[this._curIdx], a.getItem(this._rId, "achieve_rate");
g.default.prefabs.load("network/achievement/AchievementTakarabako", cc.Prefab, function(e, o) {
var i = cc.instantiate(o), s = i.addComponent("AchievementTakarabako");
d.PopUpMgr.addPopUp(i, m.LayerMgr.popUpLayer, 1, !0);
s.setData(t._rId);
});
}
};
e.prototype.onClickReceive = function() {
this.groupId > 0 || h.AchievementModel.reqReceiveAchieveReward(void 0, this._groupIdArr[0]);
};
e.prototype.onClickBack = function() {
d.PopUpMgr.removePopUp(this.node);
};
return n([ v ], e);
}(r.UIComponent);
o.default = _;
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
"../../../scripts/models/RumorModel": void 0,
"../../../scripts/utils/EvName": void 0,
"../../model3/AchievementModel": "AchievementModel"
} ],