SevendayActiveUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "308c76fjKtJ5KghVylVCnth", "SevendayActiveUI");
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
o.SevendayActiveUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/utils/EvName"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/gui/uicomponents/Alert"), d = t("../../../scripts/models/RoleOtherInfo"), u = cc._decorator, g = u.ccclass, f = u.property, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.titleLabel = null;
e.labelList = [];
e.content = null;
e.itemTemplate = null;
e.sevenData = null;
e.curDay = null;
e.tip = null;
e.dayInfo = null;
e.curDayList = [];
e.prefabName = "activeUI/SevendayActiveUI";
return e;
}
e.prototype.addEventListeners = function() {
c.MessageCenter.on(l.EvName.SEVEN_REWARD_EVENT, this.seventRewardEvent, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(l.EvName.SEVEN_REWARD_EVENT, this.seventRewardEvent, this);
};
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemTemplate.removeFromParent(!1);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemTemplate.destroy();
for (var e = !1, o = 0; o < this.curDayList.length; o++) if (1 == this.curDayList[o].state[0]) {
e = !0;
break;
}
e && d.RoleOtherInfo.canGetActiveIds.indexOf(99) < 0 ? d.RoleOtherInfo.canGetActiveIds.push(99) : !e && d.RoleOtherInfo.canGetActiveIds.indexOf(99) >= 0 && d.RoleOtherInfo.deleteActiveId(99);
c.MessageCenter.dispatch(l.EvName.UPDATA_MAIN_TITLE);
};
e.prototype.start = function() {
this.sevenData = this.data.taskObj;
this.data.hasOwnProperty("curDay") && (this.curDay = parseInt(this.data.curDay) > 7 ? 7 : this.data.curDay);
this.showEveryDayUI();
};
e.prototype.setData = function(t, e) {
this.data = t;
this.tip = e;
};
e.prototype.showEveryDayUI = function() {
this.dayInfo = r.getItem(this.curDay, "sevenday");
this.titleLabel.string = a.getText(this.dayInfo.main);
this.labelList[0].string = 1 == this.curDay ? "" : a.getText(7771e3 + this.curDay - 1);
this.labelList[1].string = a.getText(7771e3 + this.curDay);
this.labelList[2].string = 7 == this.curDay ? "" : a.getText(7771e3 + this.curDay + 1);
this.content.removeAllChildren();
this.setCurrentDayInfoList();
for (var t = 0; t < this.curDayList.length; t++) {
var e = cc.instantiate(this.itemTemplate);
e.getComponent("DayActiveCell").setData(this.curDayList[t]);
this.content.addChild(e);
}
};
e.prototype.setCurrentDayInfoList = function() {
this.curDayList = [];
for (var t = this.dayInfo.target, e = 0; e < t.length; e++) if (this.sevenData.hasOwnProperty(t[e])) {
var o = {
id: t[e],
state: this.sevenData[t[e]]
};
this.curDayList.push(o);
}
};
e.prototype.onBtnCallback = function(t, e) {
var o = parseInt(e);
if (0 == o) {
if (this.curDay <= 1) return;
this.curDay--;
} else if (2 == o) {
if (this.curDay >= 7) return;
this.curDay++;
}
this.showEveryDayUI();
};
e.prototype.seventRewardEvent = function(t, e) {
this.sevenData[e][0] = 2;
};
e.prototype.onTipBtn = function() {
h.default.show(a.getText(this.tip));
};
n([ f(cc.Label) ], e.prototype, "titleLabel", void 0);
n([ f([ cc.Label ]) ], e.prototype, "labelList", void 0);
n([ f(cc.Node) ], e.prototype, "content", void 0);
n([ f(cc.Node) ], e.prototype, "itemTemplate", void 0);
return n([ g ], e);
}(p.UIComponent);
o.SevendayActiveUI = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],