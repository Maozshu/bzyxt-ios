OnlineCellRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9378dhBR3hCZIgjAvLqQsU0", "OnlineCellRender");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.OnlineCellRender = void 0;
var a = t("../../../../gameconfigs/LangMgr"), s = t("../../../../mgrs/TimeMgr"), l = t("../../../uicomponents/UIComponent"), c = cc._decorator, p = c.ccclass, h = c.property, u = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.itemBg = null;
e.nameTxt = null;
e.timeTxt = null;
e.objReward = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameTxt = this.getPathByNode("ItemBg/NameText").getComponent(cc.Label);
this.timeTxt = this.getPathByNode("ItemBg/TimeText").getComponent(cc.Label);
};
e.prototype.setData = function(t) {
this.node.active = !0;
this.objReward = t;
var e = new Date(s.TimeMgr.getSTimestamp());
e.setTime(this.objReward.rewardMap.time);
var o = e.getFullYear(), i = e.getMonth() + 1, n = e.getDate(), r = e.getHours() > 9 ? e.getHours() : "0" + e.getHours(), l = e.getMinutes() > 9 ? e.getMinutes() : "0" + e.getMinutes();
this.timeTxt.string = o + ". " + i + ". " + n + "  " + r + ":" + l;
if (this.objReward.rewardMap.state) {
this.nameTxt.string = a.getText(this.objReward.rewardMap.msg) + "(" + a.getText(791) + ")";
this.setCurrentState();
} else this.nameTxt.string = a.getText(this.objReward.rewardMap.msg);
};
e.prototype.setCurrentState = function() {
this.itemBg.node.color = cc.color(224, 223, 219, 255);
this.nameTxt.string = a.getText(this.objReward.rewardMap.msg) + "\n" + a.getText(791);
this.nameTxt.node.color = cc.color(150, 150, 150, 255);
this.timeTxt.node.color = cc.color(150, 150, 150, 255);
};
r([ h(cc.Sprite) ], e.prototype, "itemBg", void 0);
r([ h(cc.Label) ], e.prototype, "nameTxt", void 0);
r([ h(cc.Label) ], e.prototype, "timeTxt", void 0);
return r([ p ], e);
}(l.UIComponent);
o.OnlineCellRender = u;
cc._RF.pop();
}, {
"../../../../gameconfigs/LangMgr": "LangMgr",
"../../../../mgrs/TimeMgr": "TimeMgr",
"../../../uicomponents/UIComponent": "UIComponent"
} ],