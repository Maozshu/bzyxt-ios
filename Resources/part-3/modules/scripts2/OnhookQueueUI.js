OnhookQueueUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3d4ffvp2m9CQLMLGE5SWTUc", "OnhookQueueUI");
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
o.OnhookQueueUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/mgrs/TimeMgr"), p = t("../../../scripts/models/NonBattleBuffModel"), h = t("../../../scripts/models/RumorModel"), d = t("../../../scripts/models/SkillUpgradeModel"), u = t("../../../scripts/utils/EvName"), g = t("../../../scripts/gui/uicomponents/Alert"), f = t("../../../scripts/gui/uicomponents/UIComponent"), m = cc._decorator.ccclass, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "skillsUI/OnhookQueueUI";
e.label1 = null;
e.label2 = null;
e.label3 = null;
e.content = null;
e.totalLabel = null;
e.maxTimeLabel = null;
e.timeLabel = null;
e.buttonQuestion = null;
e.ItemCell5 = null;
e._currentSelectItem = null;
e.currentScrollIndex = -1;
e._itemDataList = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.label1 = this.getPathByNode("Label1");
this.label2 = this.getPathByNode("Label2");
this.label3 = this.getPathByNode("Label3");
this.content = this.getPathByNode("scrollview/view/content");
this.totalLabel = this.getPathByNode("TotalLabel");
this.maxTimeLabel = this.getPathByNode("MaxTimeLabel");
this.timeLabel = this.getPathByNode("TimeLabel");
this.buttonQuestion = this.getPathByNode("UINode/buttonQuestion");
this.addButtonListen(this.buttonQuestion, this, this.onClick);
this.ItemCell5 = this.getPathByNode("ItemCell5");
this.ItemCell5.removeFromParent(!1);
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(u.EvName.SELECT_QUEUE_SKILL, this.selectQueueSkillEvent, this);
c.MessageCenter.on(u.EvName.SELECTED_ITEM_OR_EQUIP_EVENT, this.selectedItemEvent, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(u.EvName.SELECT_QUEUE_SKILL, this.selectQueueSkillEvent, this);
c.MessageCenter.off(u.EvName.SELECTED_ITEM_OR_EQUIP_EVENT, this.selectedItemEvent, this);
};
e.prototype.start = function() {
this.maxTimeLabel.getComponent(cc.Label).string = a.getText(3952) + h.RumorModel.showSecondTime(r.getConstByID(158));
this.timeLabel.getComponent(cc.Label).string = a.getText(3953) + this.showHanYuTime();
this.selectQueueSkillEvent();
};
e.prototype.onClick = function() {
g.default.show(a.getText(4257));
};
e.prototype.selectQueueSkillEvent = function(t, e) {
void 0 === t && (t = null);
void 0 === e && (e = null);
this._currentSelectItem = null;
this.currentScrollIndex = -1;
this._itemDataList = [];
this._itemDataList = d.SkillUpgradeModel.getSkillQueueAy();
this.showTotalNeedTime();
this.load_recode();
};
e.prototype.selectedItemEvent = function(t, e) {
if (this.currentScrollIndex != e.tag) {
this._currentSelectItem && this._currentSelectItem.selectEvent(!1);
this.currentScrollIndex = e.tag;
this._currentSelectItem = e.target;
this._currentSelectItem.selectEvent(!0);
}
};
e.prototype.showHanYuTime = function() {
var t = "00:00:00";
if (p.NonBattleBuffModel.tbbByID.hasOwnProperty(1043)) {
var e = p.NonBattleBuffModel.tbbByID[1043].duration, o = p.NonBattleBuffModel.tbbByID[1043].startTimestamp, i = (e - (l.TimeMgr.getSTimestamp() - o)) / 1e3;
i > 0 && (t = h.RumorModel.showSecondTime(i));
}
return t;
};
e.prototype.showTotalNeedTime = function() {
for (var t = d.SkillUpgradeModel.skillQueue, e = d.SkillUpgradeModel.estimateTime(t), o = 0, i = 0; i < e.length; i++) o += e[i];
this.totalLabel.getComponent(cc.Label).string = a.getText(3951) + h.RumorModel.showSecondTime(o);
};
e.prototype.load_recode = function() {
this._currentSelectItem = null;
this.currentScrollIndex = -1;
this.content.getComponent("UISuperLayout").total(this._itemDataList.length);
};
e.prototype.onRefreshEvent = function(t, e) {
if (this._itemDataList[e]) {
t.active = !0;
var o = t.getComponent("ItemCell5");
if (o) {
o.setData(this._itemDataList[e], e);
o.start();
} else (o = t.addComponent("ItemCell5")).setData(this._itemDataList[e], e);
this.currentScrollIndex == o.tag ? o.selectEvent(!0) : o.selectEvent(!1);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
return n([ m ], e);
}(f.UIComponent);
o.OnhookQueueUI = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/NonBattleBuffModel": void 0,
"../../../scripts/models/RumorModel": void 0,
"../../../scripts/models/SkillUpgradeModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],