delegateNode: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a148a9///dPX5kY2yZQ2c7c", "delegateNode");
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
o.delegateNode = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/models/InventoryDB"), l = t("../../../scripts/core/events/MessageCenter"), h = t("../../../scripts/utils/EvName"), u = cc._decorator, d = u.ccclass, g = (u.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.itemIndex = null;
e.taskName = null;
e.taskNum = null;
e.taskTime = null;
e.cancelBtn = null;
e.taskCost = null;
e.taskIcon = null;
e.index = 0;
e.dueTime = null;
e.type = 0;
e.noticeNum = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemIndex = this.getPathByNode("numSprite/num");
this.taskName = this.getPathByNode("taskName");
this.taskNum = this.getPathByNode("taskNum");
this.taskTime = this.getPathByNode("taskTime");
this.cancelBtn = this.getPathByNode("cancelBtn");
this.taskCost = this.getPathByNode("price");
this.taskIcon = this.getPathByNode("icon");
this.addButtonListen(this.cancelBtn, this, this.onCancelBtn);
};
e.prototype.setData = function(t, e, o, i, s) {
this.data = t;
this.index = e;
this.dueTime = o;
this.type = i;
this.noticeNum = s;
this.itemIndex.getComponent(cc.Label).string = String(e + 1);
var n = this.checkText();
this.taskName.getComponent(cc.Label).string = a.getText(n);
var r = 10;
2 == this.data.data[0] && 2 == this.type ? r = 14 : 2 == this.data.data[0] && 1 == this.type ? r = this.noticeNum : 3 == this.data.data[0] && (r = 1);
this.taskNum.getComponent(cc.Label).string = (this.data.itemNum * r).toString() + a.getText("6000401");
var l = c.getItem(this.data.data[1], "AutoDailyTask");
this.taskCost.getComponent(cc.Label).string = (this.data.itemNum * l.cost).toString();
this.taskTime.getComponent(cc.Label).string = p.InventoryDB.getDayDurationTime(l.timecost * this.data.itemNum * 60);
if (this.dueTime) {
this.taskIcon.active = !1;
this.taskCost.active = !1;
}
};
e.prototype.onCancelBtn = function() {
l.MessageCenter.dispatch(h.EvName.DELETE_DELEGATE_NODE, this.index);
};
e.prototype.checkText = function() {
return 3 == this.data.data[0] ? "trname" + this.data.data[2] : 1 == this.data.data[1] ? "6000326" : 2 == this.data.data[1] ? "6000328" : 3 == this.data.data[1] ? "6000327" : (this.data.data[1], 
"6000325");
};
return n([ d ], e);
}(r.UIComponent));
o.delegateNode = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/InventoryDB": void 0,
"../../../scripts/utils/EvName": void 0
} ],