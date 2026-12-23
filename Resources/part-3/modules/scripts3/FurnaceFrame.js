FurnaceFrame: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4698eW6f59KdJiecxSjYsum", "FurnaceFrame");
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
o.FurnaceFrame = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../../scripts/core/events/MessageCenter"), h = t("../../../../scripts/utils/EvName"), u = t("../../../../scripts/models/ActiveModel"), d = cc._decorator, g = d.ccclass, m = (d.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.titleName = null;
e.bar = null;
e.barLabel = null;
e.refiningNum = null;
e.autoRefiningBtn = null;
e.refiningBtn = null;
e.refiningItem = null;
e.content = null;
e.layout = null;
e.refiningList = {};
e.refiningMap = {};
e.curNum = 0;
e.maxNum = 100;
e.itemMap = {};
e.curRefiningNum = 0;
e.furnaceId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.titleName = this.getPathByNode("bg/titleName");
this.bar = this.getPathByNode("bg/progressBar");
this.barLabel = this.getPathByNode("bg/progressBar/Label");
this.refiningNum = this.getPathByNode("bg/refiningNum");
this.autoRefiningBtn = this.getPathByNode("bg/addBtn");
this.addButtonListen(this.autoRefiningBtn, this, this.onAutoRefiningBtn);
this.refiningBtn = this.getPathByNode("bg/confirmBtn");
this.addButtonListen(this.refiningBtn, this, this.onRefiningBtn);
this.refiningItem = this.getPathByNode("bg/scrollowView/view/itemNode");
this.content = this.getPathByNode("bg/scrollowView/view/content");
this.layout = this.content.getComponent("UISuperLayout");
this.refiningItem.removeFromParent(!1);
var e = new cc.Component.EventHandler();
e.target = this.node;
e.component = "FurnaceFrame";
e.handler = "onRefreshEvent";
this.layout.refreshItemEvents.push(e);
};
e.prototype.start = function() {
this.itemMap = {};
var t = this.data[2].split(","), e = a.getItem(t[0], "item");
this.titleName.getComponent(cc.Label).string = c.getText(e.Name);
this.refiningList = this.data[0];
this.updateRefiningData();
this.curNum = this.data[1];
this.curRefiningNum = this.data[1];
this.updataBar();
this.layout.total(this.refiningList.length);
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(h.EvName.CHANGE_FURNACE_FRAME_NUM, this.changeRefiningNum, this);
l.MessageCenter.on(h.EvName.PUT_REFINING_ITEM_FURNACE, this.putRefiningItem, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(h.EvName.CHANGE_FURNACE_FRAME_NUM, this.changeRefiningNum, this);
l.MessageCenter.off(h.EvName.PUT_REFINING_ITEM_FURNACE, this.putRefiningItem, this);
};
e.prototype.updateRefiningData = function() {
for (var t = this.data[0], e = 0; e < t.length; e++) this.refiningMap[t[e]] = 0;
};
e.prototype.updataBar = function() {
this.bar.getComponent(cc.ProgressBar).progress = this.curNum / this.maxNum;
this.barLabel.getComponent(cc.Label).string = this.curNum + "/" + this.maxNum;
this.refiningNum.getComponent(cc.Label).string = c.getText("6000475").replace(/\[1\]/, this.maxNum - this.curNum);
};
e.prototype.setData = function(t, e) {
this.data = t;
this.furnaceId = e;
};
e.prototype.changeRefiningNum = function(t, e) {
this.refiningMap[e[0]] = e[1];
this.curNum += e[2];
this.layout.changetotal(this.refiningList.length);
};
e.prototype.putRefiningItem = function(t, e) {
this.itemMap = {};
this.updateRefiningData();
this.curNum = e[this.furnaceId];
this.curRefiningNum = e[this.furnaceId];
this.updataBar();
this.layout.total(this.refiningList.length);
};
e.prototype.onRefiningBtn = function() {
for (var t in this.refiningMap) this.refiningMap[t] > 0 && (this.itemMap[t] = this.refiningMap[t]);
u.ActiveModel.reqRefiningItem(this.furnaceId, this.itemMap);
};
e.prototype.onAutoRefiningBtn = function() {
if (!(this.curNum >= 100)) {
for (var t = p.RoleBaseInfo.getStorableItemObj(), e = 0; e < this.refiningList.length; e++) {
var o = this.curNum;
if (o >= 100) break;
var i = t[this.refiningList[e]], s = 0;
i && (s = i.numbers);
if (s > 0) {
var n = this.maxNum - this.curNum, r = this.refiningMap[this.refiningList[e]], a = (o = s >= o ? o += s : s) >= n ? n : s;
a > s && (a = s);
if (this.refiningMap[this.refiningList[e]] > 0) if (s >= r + a) this.refiningMap[this.refiningList[e]] += a; else {
a = s - r;
this.refiningMap[this.refiningList[e]] += a;
} else this.refiningMap[this.refiningList[e]] = a;
this.curNum += a;
}
}
this.layout.total(this.refiningList.length);
}
};
e.prototype.onRefreshEvent = function(t, e) {
if (this.refiningList[e]) {
var o = this.refiningList[e];
t.active = !0;
if (!(i = t.getComponent("AddRefiningNode"))) var i = t.addComponent("AddRefiningNode");
i.setData(this.refiningList[e], this.refiningMap[o], this.maxNum - this.curNum);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
l.MessageCenter.dispatch(h.EvName.CHANGE_FURNACE_UI_NUM, this.curRefiningNum);
};
return n([ g ], e);
}(r.UIComponent));
o.FurnaceFrame = m;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/ActiveModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0
} ],