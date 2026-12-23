RogueGloryUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "66ba3T7J2NNCKQnwTxe1+sI", "RogueGloryUI");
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
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../model3/RogueModel"), h = t("../../../../scripts/core/events/MessageCenter"), u = t("../../../../scripts/utils/EvName"), d = t("../../../../scripts/mgrs/TimeMgr"), g = t("../../../../scripts/models/RumorModel"), m = t("./RGItem"), f = t("../../../../scripts/mgrs/BundleMgr"), y = (t("../../../../scripts/models/RoleOtherInfo"), 
t("../../../../scripts/gui/uicomponents/Alert")), v = cc._decorator.ccclass, _ = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/glory/RogueGloryUI";
e.pv = null;
e.content = null;
e.itemCell = null;
e.pageCell = null;
e.lineCell = null;
e.dItemCell = null;
e.weekBtn = null;
e.noRankTip = null;
e.titleLabel = null;
e._scMap = {};
e.arrow_L = null;
e.arrow_R = null;
e.tip_L = null;
e.tip_R = null;
e.dItemBox = null;
e.dDes = null;
e.dBox = null;
e.bottomNode = null;
e.pageCount = 0;
e.rank = 0;
e.receiveState = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = this.getPathByNode("UINode/back");
this.titleLabel = this.getPathByNode("time").getComponent(cc.Label);
this.pv = this.getPathByNode("pageView").getComponent(cc.PageView);
this.content = this.getPathByNode("pageView/view/content");
this.itemCell = this.getPathByNode("box/Item");
this.pageCell = this.getPathByNode("box/rankItem");
this.lineCell = this.getPathByNode("box/line");
this.dItemCell = this.getPathByNode("box/dItem");
this.weekBtn = this.getPathByNode("bottomBox/receive");
this.arrow_L = this.getPathByNode("pageView/left");
this.arrow_R = this.getPathByNode("pageView/right");
this.tip_L = this.getPathByNode("pageView/tip_l");
this.tip_R = this.getPathByNode("pageView/tip_r");
this.dItemBox = this.getPathByNode("bottomBox/layout/itemBox");
this.dDes = this.getPathByNode("bottomBox/layout/str");
this.dBox = this.getPathByNode("bottomBox/layout");
this.bottomNode = this.getPathByNode("bottomBox");
this.noRankTip = this.getPathByNode("bottomBox/noRank");
this.addButtonListen(e, this, this.onClose);
this.addButtonListen(this.weekBtn, this, this.onClickWeekBtn);
this.addButtonListen(this.arrow_L, this, this.onClickArrow, 0);
this.addButtonListen(this.arrow_R, this, this.onClickArrow, 1);
var o = new cc.Component.EventHandler();
o.target = this.node;
o.component = "RogueGloryUI";
o.handler = "onChangePageEvent";
o.customEventData = "";
this.pv.pageEvents.push(o);
};
e.prototype.start = function() {
this.updateArrows();
this.updateBottomView(!0);
this.data || l.RogueModel.reqGetHonorData();
};
e.prototype.update = function() {
if (this.data) {
var t = this.data.endTime, e = d.TimeMgr.getSTimestamp(), o = t - e > 0 ? (t - e) / 1e3 : 0;
this.titleLabel.string = p.getText(6003457).replace(/\[1\]/, g.RumorModel.showSecond2DayTime(o));
}
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(u.EvName.GET_ROGUE_HONOR_REWARD, this.onGetHonorReward, this);
h.MessageCenter.on(u.EvName.ROGUE_GOT_WEEK_REWARD, this.onGotWeekReward, this);
h.MessageCenter.on(u.EvName.GET_ROGUE_HONOR_DATA, this.onGetHonorData, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(u.EvName.GET_ROGUE_HONOR_REWARD, this.onGetHonorReward, this);
h.MessageCenter.off(u.EvName.ROGUE_GOT_WEEK_REWARD, this.onGotWeekReward, this);
h.MessageCenter.off(u.EvName.GET_ROGUE_HONOR_DATA, this.onGetHonorData, this);
};
e.prototype.onGetHonorData = function(t, e) {
this.data = e;
this.loadPages();
this.updateBottomView();
};
e.prototype.onGetHonorReward = function(t, e) {
var o = e.reward;
for (var i in o) {
this.data.reward[i] = o[i];
this.updatePage(i);
}
};
e.prototype.onGotWeekReward = function(t, e) {
this.data.weekReward = e.weekReward;
this.updateBottomView();
};
e.prototype.onChangePageEvent = function() {
this.updateArrows();
};
e.prototype.updateArrows = function(t) {
void 0 === t && (t = this.pv.getCurrentPageIndex());
this.tip_L.active = this.getPageTipState(t - 1, 0);
this.tip_R.active = this.getPageTipState(t + 1, 1);
this.arrow_L.active = t > 0;
this.arrow_R.active = t < this.pageCount - 1;
};
e.prototype.getPageTipState = function(t, e) {
if (!this.data) return !1;
if (t < 0) return !1;
var o = this.pv.getPages();
if (t >= o.length) return !1;
var i = this, s = function(t) {
var e = t.getComponent(m.default).id;
return 2 == i.data.reward[e];
};
if (0 == e) {
for (var n = 0; n <= t; n++) if (s(o[n])) return !0;
} else for (n = t; n < o.length; n++) if (s(o[n])) return !0;
return !1;
};
e.prototype.loadPages = function() {
var t = this.getTableArr(), e = 0, o = 0;
this._scMap = {};
for (var i = this.data ? this.data.reputation : -1, s = 0; s < t.length; s++) {
var n = t[s], r = n.id;
if (!this.data || !this.data.reward || this.data.reward.hasOwnProperty(r)) {
var a = n.reputation, c = cc.instantiate(this.pageCell), p = c.addComponent(m.default);
this.pv.addPage(c);
p.lineCell = this.lineCell;
p.itemCell = this.itemCell;
p.setData(r, e);
i >= 0 && p.updateView(this.data.reward[r], i);
this._scMap[r] = p;
a < i && (o = s + 1);
e = a;
}
}
this.pageCount = t.length;
if (this.data) {
var l = this.pv.getPages();
this.updateArrows(o);
o >= l.length && (o = l.length - 1);
this.pv.scrollToPage(o, .2);
}
};
e.prototype.updatePages = function() {
for (var t = 0, e = this.data.reputation, o = this.pv.getPages(), i = 0; i < o.length; i++) {
var s = o[i].getComponent(m.default), n = s.id, r = c.getItem(n, "rogue_reputation");
s.updateView(this.data.reward[n], e);
r.reputation < e && (t = i + 1);
}
this.updateArrows(t);
t >= o.length && (t = o.length - 1);
this.pv.scrollToPage(t, .2);
};
e.prototype.updatePage = function(t) {
this._scMap.hasOwnProperty(t) && this._scMap[t].updateView(this.data.reward[t], this.data.reputation);
};
e.prototype.cleanPageView = function() {
var t = this.content.children.concat();
this.pv.removeAllPages();
t.forEach(function(t) {
t.destroy();
});
};
e.prototype.updateBottomView = function(t) {
void 0 === t && (t = !1);
if (!this.data && t) {
this.updateWeekReward();
this.updateWeekBtn();
} else if (this.data) {
var e = this.data.weekReward;
for (var o in e) {
var i = parseInt(o), s = e[o];
if (this.rank != i) {
this.rank = i;
this.updateWeekReward();
}
if (this.receiveState != s) {
this.receiveState = s;
this.updateWeekBtn();
}
}
}
};
e.prototype.updateWeekBtn = function() {
var t = 593;
1 == this.receiveState && (t = 791);
this.weekBtn.getChildByName("title").getComponent(cc.Label).string = p.getText(t);
this.weekBtn.active = this.rank > 0;
};
e.prototype.updateWeekReward = function() {
var t = this, e = 1, o = this.dBox.getComponent(cc.Widget);
if (this.rank > 0) {
e = this.rank;
o.horizontalCenter = -.15;
} else o.horizontalCenter = 0;
o.updateAlignment();
var i = c.getItem(e, "rogue_reputation"), s = i.task_reward.split("|"), n = this.rank > 0 ? p.getText(i.name) : p.getText(6003582), r = p.getText(6003458) + "(" + n + ")", a = cc.assetManager.getBundle("store");
this.noRankTip.active = !1;
this.dDes.getComponent(cc.Label).string = r;
this.dItemBox.destroyAllChildren();
for (var l = function(e) {
var o = s[e].split(","), i = c.getItem(o[0], "item"), n = cc.instantiate(h.dItemCell), r = n.getChildByName("Icon"), p = n.getChildByName("Amount"), l = r.getComponent(cc.Button);
l.interactable = !1;
p.getComponent(cc.Label).string = o[1];
h.dItemBox.addChild(n);
h.addButtonListen(r, h, h.onClickDayRewardIcon, o[0]);
h.setSpriteFrameName(r, "storeUI", "shop" + i.Name, function(e) {
e ? l.interactable = !0 : t.setSpriteFrame(r, "ui/rogue/repu_reward", !0, function() {
l.interactable = !0;
});
}, a);
}, h = this, u = 0; u < s.length; u++) l(u);
};
e.prototype.onClickDayRewardIcon = function(t) {
var e = t.node.tag1, o = c.getItem(e, "item");
f.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(e, i) {
var s = cc.instantiate(i);
s.getComponent("CheckItem").showDetail(o, t.node.getComponent(cc.Sprite).spriteFrame);
r.PopUpMgr.addPopUp(s, void 0, 1, !0);
});
};
e.prototype.getTableArr = function() {
var t = [], e = c.getTable("rogue_reputation");
for (var o in e) t.push(e[o]);
t.sort(function(t, e) {
return t.id > e.id ? 1 : t.id < e.id ? -1 : 0;
});
return t;
};
e.prototype.onClickArrow = function(t) {
var e = t.node.tag1;
this.pv.scrollToPage(this.pv.getCurrentPageIndex() + (0 == e ? -1 : 1), .2);
};
e.prototype.onClickWeekBtn = function() {
if (2 == this.receiveState) {
var t = this.rank, e = c.getItem(t, "rogue_reputation");
y.default.show(p.getText(6003723).replace(/\[1\]/g, p.getText(e.name)), [ {
name: p.getText(332),
flag: 0
}, {
name: p.getText(333),
flag: 1
} ], function(t) {
0 == t && l.RogueModel.reqReceiveWeekReward();
});
}
};
e.prototype.onClose = function() {
r.PopUpMgr.removePopUp(this.node);
};
return n([ v ], e);
}(a.UIComponent);
o.default = _;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/RogueModel": "RogueModel",
"./RGItem": "RGItem"
} ],