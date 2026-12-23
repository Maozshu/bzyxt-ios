MeihuaRank: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4af5eeRonZBV6FLmCaVtHb8", "MeihuaRank");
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
o.MeihuaRank = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../scripts/utils/EvName"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/models/HolidayActiveMoel"), d = t("../../../scripts/net/HttpConst"), u = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "meihuaPile/MeihuaRank";
e.backBtn = null;
e.content = null;
e.meihuaRankRender = null;
e.tabBar = null;
e.labels = [];
e.buttonItem = [];
e.rankList = [];
e.curMaxScore = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.rankList = [];
for (var e = 0; e < 4; e++) {
var o = this.getPathByNode("buttonNode/button" + (e + 1));
this.addButtonListen(o, this, this.onClick, e);
this.buttonItem.push(o);
}
for (e = 1; e < 5; e++) {
var i = this.getPathByNode("PageBg/TopList/view/Item/Label" + e);
this.labels.push(i);
}
this.tabBar = this.getPathByNode("buttonNode/tabBar");
this.content = this.getPathByNode("PageBg/TopList/view/content");
this.meihuaRankRender = this.getPathByNode("MeihuaRender");
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(d.HttpConst.GET_ACTIVITY_RANK, this.updateAddItem, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(d.HttpConst.GET_ACTIVITY_RANK, this.updateAddItem, this);
};
e.prototype.start = function() {
h.HolidayActiveModel.reqRankList(this.data);
this.setSelectedIndex(this.data - 1);
};
e.prototype.updateAddItem = function(t, e) {
if (1 == e.eRet && e.hasOwnProperty("rankArr")) {
this.rankList = e.rankArr;
this.curMaxScore = e.score;
this.addItem(this.rankList);
}
};
e.prototype.onClick = function(t) {
if (this.data.type != t.node.tag1 + 1) switch (t.node.tag1) {
case 0:
case 1:
case 2:
h.HolidayActiveModel.reqRankList(t.node.tag1 + 1);
this.setSelectedIndex(t.node.tag1);
break;

case 3:
r.MessageCenter.dispatch(l.EvName.SHOW_CHILDREN_EVENT);
a.PopUpMgr.removePopUp(this.node);
}
};
e.prototype.setSelectedIndex = function(t) {
this.tabBar.setPosition(this.buttonItem[t].x, this.buttonItem[t].y);
};
e.prototype.checkOnselfRank = function() {
for (var t = 100, e = this.rankList, o = 0; o < e.length; o++) if (e[o][0] == c.RoleBaseInfo.roleID) {
t = o;
break;
}
return t;
};
e.prototype.addItem = function(t) {
this.content.removeAllChildren();
t.length > 10 && (t.length = 10);
for (var e = 0; e < t.length; e++) {
var o = cc.instantiate(this.meihuaRankRender);
o.active = !0;
this.content.addChild(o);
o.addComponent("MeihuaRankRender").setData(t[e], e);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
return n([ u ], e);
}(p.UIComponent);
o.MeihuaRank = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/HolidayActiveMoel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/net/HttpConst": void 0,
"../../../scripts/utils/EvName": void 0
} ],