BMConsTaskUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0e292o1XV1GTq3LheiUT6kU", "BMConsTaskUI");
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
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/core/events/MessageCenter"), p = t("../../../net3/HttpConst3"), l = t("../../../../scripts/mgrs/StoryDialogMgr"), h = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.content1 = null;
e.content2 = null;
e.itemTemplate = null;
e.rewardTemplate = null;
e.dayNum = 0;
e.totalNum = 0;
e.taskCounts = null;
e.taskNodes = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.content1 = this.getPathByNode("sv/view/content/c1");
this.content2 = this.getPathByNode("sv/view/content/c2");
this.itemTemplate = this.getPathByNode("box/item");
this.rewardTemplate = this.getPathByNode("box/reward");
var e = r.getTable("bookmark_task"), o = Object.keys(e).map(function(t) {
return parseInt(t);
});
o.sort(function(t, e) {
return t - e;
});
for (var i = 0; i < o.length; i++) {
var s = o[i], n = cc.instantiate(this.itemTemplate);
(1 == e[s].condition[0] ? this.content2 : this.content1).addChild(n);
this.taskNodes.push(n);
n.addComponent("BMConsTaskRender").initShow(s, this);
}
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(p.HttpConst3.GET_BOOKMARK_TASK_AWARDS, this.onReceiveAwards, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(p.HttpConst3.GET_BOOKMARK_TASK_AWARDS, this.onReceiveAwards, this);
};
e.prototype.showPrg = function(t) {
this.dayNum = t.dn;
this.totalNum = t.tn;
this.taskCounts = t.ts;
for (var e = 0; e < this.taskNodes.length; e++) {
var o = this.taskNodes[e].getComponent("BMConsTaskRender");
o.updateShow(this.dayNum, this.totalNum, this.taskCounts[o.taskId]);
}
};
e.prototype.onReceiveAwards = function(t, e) {
if (1 == e.eRet) {
var o = e.bookmarkData;
this.taskCounts = o.ts;
for (var i = 0; i < this.taskNodes.length; i++) {
var s = this.taskNodes[i].getComponent("BMConsTaskRender");
s.updateShow(this.dayNum, this.totalNum, this.taskCounts[s.taskId]);
}
l.default.addShowRewardUI1(e.rewardArray);
}
};
e.prototype.getRewardItem = function() {
return cc.instantiate(this.rewardTemplate);
};
return n([ h ], e);
}(a.UIComponent);
o.default = u;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../net3/HttpConst3": "HttpConst3"
} ],