FightDialogueUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "52018AXJQBC+5y6McJfBwZP", "FightDialogueUI");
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
o.FightDialogueUI = void 0;
var a = t("../../mgrs/BattleMgr"), s = t("../../core/ui/mgrs/PopUpMgr"), l = t("./UIComponent"), c = t("../../mgrs/LayerMgr"), p = cc._decorator.ccclass, h = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.message = null;
e.dialogId = 0;
e.time1 = 3;
e.touchNode = null;
e.isTouch = !0;
e.cb = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.message = this.getPathByNode("Label");
this.message.getComponent(cc.Label).string = "";
this.touchNode = new cc.Node();
this.touchNode.setContentSize(cc.view.getVisibleSize());
s.PopUpMgr.addPopUp(this.touchNode, c.LayerMgr.popUpLayer, 0);
};
e.prototype.setData = function(t) {
for (var e = [], o = 1; o < arguments.length; o++) e[o - 1] = arguments[o];
this.data = t;
this.data.hasOwnProperty("type") && (this.dialogId = this.data.type);
this.data.hasOwnProperty("cb") && (this.cb = this.data.cb);
this.data.hasOwnProperty("time") && (this.time1 = this.data.time);
};
e.prototype.resetWords = function(t) {
this.setData(t);
this.initWords();
};
e.prototype.start = function() {
this.data && this.initWords();
};
e.prototype.initWords = function() {
var t = this;
this.unschedule(this.updateWord);
var e = this.data.str.toString(), o = e.split("\n").length, i = this.node.width - 50, n = this.message.getComponent(cc.Label), r = Math.floor(i / n.fontSize);
if (1 == o) {
var a = String(e).replace(/[^\x00-\xff]/g, "aa").length, s = Math.ceil(a / 2);
if (s < r) {
this.node.width = s * n.fontSize + 60;
this.message.width = s * n.fontSize + n.fontSize;
}
}
n.string = this.data.str;
0 == this.dialogId ? this.touchNode && this.touchNode.on(cc.Node.EventType.TOUCH_END, function(e) {
e.stopPropagation();
t.enterFight();
t.isTouch = !1;
}, this) : 99 == this.dialogId && this.touchNode && this.touchNode.on(cc.Node.EventType.TOUCH_END, function(t) {
t.stopPropagation();
}, this);
this.scheduleOnce(this.updateWord, this.time1);
};
e.prototype.updateWord = function() {
this.unschedule(this.updateWord);
if (0 == this.dialogId) {
this.onFight();
this.isTouch = !1;
}
if (this.touchNode) {
if (this.cb) {
this.cb();
this.cb = null;
}
s.PopUpMgr.removePopUp(this.touchNode);
}
this.touchNode = null;
this.node.removeFromParent();
this.node.destroy();
};
e.prototype.enterFight = function() {
this.unschedule(this.updateWord);
this.onFight();
this.touchNode && s.PopUpMgr.removePopUp(this.touchNode);
this.touchNode = null;
this.node.removeFromParent();
this.node.destroy();
};
e.prototype.getWidth = function() {
var t = 0;
if (this.message) {
var e = this.message.getComponent(cc.Label);
this.data && (e.string = this.data.str);
e._forceUpdateRenderData();
t = e.node.width;
}
return t;
};
e.prototype.getHeight = function() {
var t = 0;
if (this.message) {
this.message.getComponent(cc.Label)._forceUpdateRenderData();
t = this.message.height + 40;
}
return t;
};
e.prototype.onFight = function() {
this.isTouch && a.BattleMgr.startNpcFight(this.data.fightData);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.unschedule(this.updateWord);
if (this.touchNode) {
if (this.cb) {
this.cb();
this.cb = null;
}
s.PopUpMgr.removePopUp(this.touchNode);
}
this.touchNode = null;
};
return r([ p ], e);
}(l.UIComponent);
o.FightDialogueUI = h;
cc._RF.pop();
}, {
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../mgrs/BattleMgr": "BattleMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"./UIComponent": "UIComponent"
} ],