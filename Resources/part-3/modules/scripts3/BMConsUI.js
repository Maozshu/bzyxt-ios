BMConsUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2d32aJRQalPk6rZJyRWIfKH", "BMConsUI");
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
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gui/uicomponents/Alert"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../scripts/models/HalloweenShopModel"), l = t("../../../../scripts/models/ActiveModel"), h = t("../../../../scripts/mgrs/TimeMgr"), u = t("../../../../scripts/models/RumorModel"), d = t("../../../../scripts/core/events/MessageCenter"), g = t("../../../net3/HttpConst3"), m = cc._decorator.ccclass, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.activeNode = null;
e.endNode = null;
e.exchNode = null;
e.taskNode = null;
e.toggles = [];
e.toggleBg = null;
e.endTimer = null;
e.actEndTimer = null;
e.exEndT = 0;
e.actEndT = 0;
e._curPageIdx = 0;
e.prefabName = "activeUI/BMConsUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.activeNode = this.getPathByNode("active");
this.endNode = this.getPathByNode("end");
this.exchNode = this.getPathByNode("active/ExchNode");
this.taskNode = this.getPathByNode("active/TaskNode");
this.taskNode.addComponent("BMConsTaskUI");
this.exchNode.addComponent("BMConsExchUI");
this.endTimer = this.getPathByNode("end/timer").getComponent(cc.Label);
this.actEndTimer = this.getPathByNode("active/redTip").getComponent(cc.Label);
for (var e = 0; e < 2; e++) {
var o = this.getPathByNode("active/toggles/btn_" + e);
this.toggles.push(o);
this.addButtonListen(o, this, this.onClickToggle, e);
}
this.toggleBg = this.getPathByNode("active/toggles/bg");
var i = this.getPathByNode("tip"), s = this.getPathByNode("end/btn");
this.addButtonListen(i, this, this.onClickTip);
this.addButtonListen(s, this, this.onClickExShop);
this.showPage(-1);
};
e.prototype.start = function() {
l.ActiveModel.reqGetBMCons();
};
e.prototype.showPage = function(t) {
if (!(t > 2)) {
this._curPageIdx = t;
t >= 0 && t < this.toggles.length && (this.toggleBg.x = this.toggles[t].x);
this.taskNode.active = 0 == t;
this.exchNode.active = 1 == t;
this.activeNode.active = t < 2;
this.endNode.active = 2 == t;
this.exchNode.active && l.ActiveModel.reqGetBMExchangeShop();
}
};
e.prototype.update = function() {
if (this.endNode && this.endNode.active && this.exEndT > 0) {
var t = h.TimeMgr.getSTimestamp();
(e = this.exEndT - t) < 0 && (e = 0);
this.endTimer.string = u.RumorModel.showSecond2DayTime(Math.floor(e / 1e3));
} else if (this.actEndT > 0) {
var e;
t = h.TimeMgr.getSTimestamp();
(e = this.actEndT - t) < 0 && this.changePage(2);
this.actEndTimer.string = r.getText(6000553) + u.RumorModel.showSecond2DayTime(Math.floor(e / 1e3));
}
};
e.prototype.addEventListeners = function() {
d.MessageCenter.on(g.HttpConst3.GET_BOOKMARK_DATA, this.onGetBMData, this);
d.MessageCenter.on(g.HttpConst3.GET_BOOKMARK_EXCHANGE_SHOP, this.onGetBMShopData, this);
};
e.prototype.removeEventListeners = function() {
d.MessageCenter.off(g.HttpConst3.GET_BOOKMARK_DATA, this.onGetBMData, this);
d.MessageCenter.off(g.HttpConst3.GET_BOOKMARK_EXCHANGE_SHOP, this.onGetBMShopData, this);
};
e.prototype.onGetBMData = function(t, e) {
if (1 == e.eRet) {
this.changePage(0);
this.exEndT = e.endtime;
this.actEndT = e.endtime1;
this.taskNode.getComponent("BMConsTaskUI").showPrg(e.bookmarkData);
}
};
e.prototype.onGetBMShopData = function(t, e) {
if (1 == e.eRet) {
this.changePage(1);
this.exchNode.getComponent("BMConsExchUI").setData(e.shopData, e.maxUnlockType);
}
};
e.prototype.onClickTip = function() {
a.default.show(r.getText(this.data.tips));
};
e.prototype.onClickToggle = function(t) {
var e = t.node.tag1;
this.changePage(e);
};
e.prototype.changePage = function(t) {
this._curPageIdx != t && this.showPage(t);
};
e.prototype.onClickExShop = function() {
p.HalloweenShopModel.reqExchangeItemDatas(82);
};
return n([ m ], e);
}(c.UIComponent);
o.default = f;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/ActiveModel": void 0,
"../../../../scripts/models/HalloweenShopModel": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../net3/HttpConst3": "HttpConst3"
} ],