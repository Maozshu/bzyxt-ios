FightToKillUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "026d49wi/JD36nSM74u5wE7", "FightToKillUI");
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
o.FightToKillUI = void 0;
var a = t("../../core/ui/mgrs/PopUpMgr"), s = t("../../mgrs/TimeMgr"), l = t("../../models/InventoryDB"), c = t("../uicomponents/UIComponent"), p = cc._decorator.ccclass, h = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "checkNpc/DeadNpc";
e.title = null;
e.content = null;
e.currentTime = 0;
e.endTime = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.title = this.getPathByNode("chairmandeath");
this.content = this.getPathByNode("countdown");
for (var e = 0; e < 2; e++) {
var o = this.getPathByNode("button/Button" + (e + 1));
this.addButtonListen(o, this, this.onClick, e);
}
this.node.on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
};
e.prototype.start = function() {
this.getPathByNode("button/Button1").getComponentInChildren(cc.Label).string = this.data.str1;
this.getPathByNode("button/Button2").getComponentInChildren(cc.Label).string = this.data.str2;
this.title.getComponent(cc.Label).string = this.data.str3;
this.data.hasOwnProperty("time") ? this.setResetTime(this.data.time) : this.content.getComponent(cc.Label).string = this.data.str;
};
e.prototype.onClick = function(t) {
if (0 == t.node.tag1 && this.data.hasOwnProperty("callBack")) {
this.data.callBack();
this.data.callBack = null;
}
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.setResetTime = function(t) {
var e = s.TimeMgr.getSTimestamp();
this.endTime = t;
this.currentTime = t - e;
this.content.getComponent(cc.Label).string = this.data.str + "\n" + l.InventoryDB.getDurationTime(this.currentTime);
};
e.prototype.update = function() {
var t = s.TimeMgr.getSTimestamp();
if (this.endTime - 1e3 > t) {
this.currentTime = Math.floor(this.endTime - t);
this.content.getComponent(cc.Label).string = this.data.str + "\n" + l.InventoryDB.getDurationTime(this.currentTime);
}
};
return r([ p ], e);
}(c.UIComponent);
o.FightToKillUI = h;
cc._RF.pop();
}, {
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../mgrs/TimeMgr": "TimeMgr",
"../../models/InventoryDB": "InventoryDB",
"../uicomponents/UIComponent": "UIComponent"
} ],