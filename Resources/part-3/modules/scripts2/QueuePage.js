QueuePage: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "32bef7KxgpHG7Cl/J9Zcm6L", "QueuePage");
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
var r = t("../../../../scripts/gui/uicomponents/Alert"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/models/SkillUpgradeModel"), p = t("../../../../scripts/models/SkillTable"), h = t("../../../../scripts/core/events/MessageCenter"), d = t("../../../../scripts/utils/EvName"), u = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), g = t("../../../../scripts/models/RumorModel"), f = t("../../../../scripts/mgrs/TimeMgr"), m = t("../../../../scripts/utils/MadUtilsTS"), v = cc._decorator, y = v.ccclass, I = (v.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.content = null;
e.alertBtn = null;
e.itemTemplate = null;
e.timeText = null;
e.enterBtn = null;
e.backBtn = null;
e.currentIndex = -1;
e.index = 0;
e.skillList = [];
e.sList = [];
e.breaking = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemTemplate = this.getPathByNode("ItemCell");
this.alertBtn = this.getPathByNode("tipButton");
this.content = this.getPathByNode("scrollview/view/content");
this.timeText = this.getPathByNode("MaxTimeLabel").getComponent(cc.Label);
this.addButtonListen(this.alertBtn, this, this.onClickEvent, 0);
this.enterBtn = this.getPathByNode("confirmButton");
this.addButtonListen(this.enterBtn, this, this.onClickEvent, 1);
this.backBtn = this.getPathByNode("backButton");
this.addButtonListen(this.backBtn, this, this.onBackBtn);
this.showTotalNeedTime(0);
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(d.EvName.ADD_BREAK_QUEUE, this.onAddEvent, this);
h.MessageCenter.on(d.EvName.USE_BREAK_ITEM, this.onUseItemEvent, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(d.EvName.ADD_BREAK_QUEUE, this.onAddEvent, this);
h.MessageCenter.off(d.EvName.USE_BREAK_ITEM, this.onUseItemEvent, this);
};
e.prototype.start = function() {
this.breaking = l.SkillUpgradeModel.breaking;
this.enterBtn.active = !this.breaking;
this.setSource(this.sortArr(l.SkillUpgradeModel.getBreakQueueAy()));
};
e.prototype.onBackBtn = function() {
l.SkillUpgradeModel.refreshCostArr();
u.PopUpMgr.removePopUp(this.node);
};
e.prototype.setData = function() {};
e.prototype.onAddEvent = function(t, e) {
if (e.refresh) u.PopUpMgr.removePopUp(this.node); else {
var o = l.SkillUpgradeModel.getBreakQueueAy();
this.setSource(this.sortArr(o));
this.showTotalNeedTime(e.time);
}
};
e.prototype.onUseItemEvent = function(t, e) {
this.sList[this.currentIndex].updateItem(e);
};
e.prototype.showTotalNeedTime = function(t) {
this.timeText.string = c.getText("3951") + g.RumorModel.showSecondTime(t);
};
e.prototype.setSource = function(t) {
this.content.destroyAllChildren();
this.skillList = t;
this.index = 0;
this.currentIndex = -1;
this.sList = [];
};
e.prototype.onClickEvent = function(t) {
0 == t.target.tag1 ? r.default.show(c.getText(7387)) : l.SkillUpgradeModel.reqBeginBreakQueue();
};
e.prototype.update = function() {
if (this.index < this.skillList.length && this.skillList[this.index]) {
var t = cc.instantiate(this.itemTemplate), e = t.addComponent("QueueRender");
e.setData(this.skillList[this.index], this.index, this.onListItemSelect.bind(this));
this.content.addChild(t);
t.active = !0;
this.sList.push(e);
this.index++;
}
var o = l.SkillUpgradeModel.breakData;
if (o.snt && l.SkillUpgradeModel.breaking) {
var i = f.TimeMgr.getSTimestamp(), s = o.snt - (i - o.serverTime) / 1e3;
this.showTotalNeedTime(s);
}
};
e.prototype.onListItemSelect = function(t) {
if (this.currentIndex != t && !(l.SkillUpgradeModel.checkDoneList(this.skillList[t].id) >= 0)) {
if (this.currentIndex >= 0) {
this.skillList[this.currentIndex].on = !1;
this.sList[this.currentIndex].onSelected(!1);
}
this.currentIndex = t;
this.skillList[this.currentIndex].on = !0;
this.sList[this.currentIndex].onSelected(!0);
}
};
e.prototype.sortArr = function(t) {
var e = p.SkillTable.dic;
t.sort(function(t, o) {
var i = e[t.id].brlv, s = e[o.id].brlv;
return i < s ? -1 : i > s ? 1 : t.lv < o.lv ? -1 : t.lv > o.lv ? 1 : 0;
});
t = m.MadUtilsTS.getSkillSort(t);
for (var o = l.SkillUpgradeModel.breakQueue, i = o.length - 1; i >= 0; i--) {
var s = {};
s.id = o[i];
s.lv = p.SkillTable.getSkillLevel(o[i]);
s.on = !1;
t.splice(0, 0, s);
}
return t;
};
return n([ y ], e);
}(a.UIComponent));
o.default = I;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/models/SkillTable": void 0,
"../../../../scripts/models/SkillUpgradeModel": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../../scripts/utils/MadUtilsTS": void 0
} ],