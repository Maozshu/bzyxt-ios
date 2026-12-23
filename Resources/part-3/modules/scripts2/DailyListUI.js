DailyListUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bb15a9dg0xGD6kbhFfz+WA9", "DailyListUI");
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
o.DailyListUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/models/vos/RoleBaseInfo"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/mgrs/GameSettings"), h = t("../../../scripts/gui/uicomponents/Alert"), d = t("../../../scripts/gui/uicomponents/UISuperLayout"), u = t("../../../scripts/models/TaskSystemMgr"), g = cc._decorator.ccclass, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.sv = null;
e.container = null;
e.dailyItem = null;
e.title = null;
e.ScrollViewJS = null;
e.layout = null;
e.datalist = null;
e.count = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.title = this.getPathByNode("SkillInfoBg/PotentialLabel");
this.container = this.getPathByNode("SkillInfoBg/scrollview-FriendList-001/view/content");
this.dailyItem = this.getPathByNode("SkillInfoBg/item");
this.dailyItem.addComponent("DailyCellRender");
this.dailyItem.removeFromParent(!1);
var e = this.getPathByNode("SkillInfoBg/toggle");
e.getComponent(cc.Toggle).isChecked = !p.default.getTaskGuideState();
e.on("toggle", this.onClickTaskGuide, this);
this.count = a.RoleBaseInfo.taskLog.length - 1;
this.layout = this.container.getComponent(d.default);
var o = new cc.Component.EventHandler();
o.target = this.node;
o.component = "DailyListUI";
o.handler = "onRefreshEvent";
this.layout.refreshItemEvents.push(o);
};
e.prototype.start = function() {
this.title.getComponent(cc.Label).string = r.getText("576");
this.addDailyList();
};
e.prototype.onRefreshEvent = function(t, e) {
var o = this.datalist[e];
t.show(o, e, this.onRemove.bind(this));
};
e.prototype.onRemove = function(t) {
this.datalist.splice(t, 1);
this.layout.total(this.datalist.length);
this.layout.resetScrollView();
};
e.prototype.addScrollView = function() {};
e.prototype.addDailyList = function() {
if (null != a.RoleBaseInfo.taskLog) {
var t = a.RoleBaseInfo.taskLog;
this.datalist = [];
for (var e = t.length - 1; e >= 0; e--) {
var o = t[e].split(",");
if (1 == o[0]) {
var i = l.getTask(o[1]);
i && 0 != i.Record && u.default.judgeBranchId(i.branchid) && this.datalist.push({
taskId: 0,
taskDes: r.getText(i.Record)
});
}
}
this.layout.total(this.datalist.length);
}
};
e.prototype.onClickTaskGuide = function(t) {
if (t.isChecked) {
p.default.setTaskGuideState();
h.default.show(r.getText("4713"));
} else {
p.default.setTaskGuideState();
h.default.show(r.getText("4712"));
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
return n([ g ], e);
}(c.UIComponent);
o.DailyListUI = f;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../scripts/mgrs/GameSettings": void 0,
"../../../scripts/models/TaskSystemMgr": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],