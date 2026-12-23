SFPackUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "51b1fMzAWVIUb+rpxFfLnCb", "SFPackUI");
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
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/mgrs/TimeMgr"), p = t("../../../utils3/EvName3"), l = t("../../../../scripts/gameconfigs/LangMgr"), h = t("../../../../scripts/gameconfigs/CFMgr"), u = t("../../../model3/SpreadFirePackModel"), d = t("../../../../scripts/models/RumorModel"), g = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.timer = null;
e.pv = null;
e.pageTemplate = null;
e.itemTemplate = null;
e.lArrow = null;
e.rArrow = null;
e._pages = [];
e._pageMap = {};
e._itemMap = new Map();
e._pIdx = 0;
e._t0 = .2;
e.prefabName = "active/SFPackUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.timer = this.getPathByNode("timer").getComponent(cc.Label);
this.lArrow = this.getPathByNode("lArrow");
this.rArrow = this.getPathByNode("rArrow");
this.pv = this.getPathByNode("pageView").getComponent(cc.PageView);
this.pageTemplate = this.getPathByNode("box/pageTemplate");
this.itemTemplate = this.getPathByNode("box/itemTemplate");
this.addButtonListen(this.lArrow, this, this.onClickLeft);
this.addButtonListen(this.rArrow, this, this.onClickRight);
var e = new cc.Component.EventHandler();
e.target = this.node;
e.component = "SFPackUI";
e.handler = "onChangePageEvent";
this.pv.pageEvents.push(e);
};
e.prototype.start = function() {
this.initialize();
u.SpreadFirePackModel.reqGetPackData();
};
e.prototype.initialize = function() {
var t = h.getTable("trans_gift");
for (var e in t) {
var o = t[e];
if (!(n = this._pageMap[o.page])) {
n = [];
this._pageMap[o.page] = n;
}
n.push(o.id);
}
this._pages.length = 0;
for (var e in this._pageMap) {
this._pages.push(parseInt(e));
(n = this._pageMap[e]).sort(function(t, e) {
return t > e ? 1 : t < e ? -1 : 0;
});
}
this._pages.sort(function(t, e) {
return t > e ? 1 : t < e ? -1 : 0;
});
for (var i = 0; i < this._pages.length; i++) {
var s = this._pages[i], n = this._pageMap[s], r = cc.instantiate(this.pageTemplate);
this.pv.addPage(r);
for (var a = 0; a < n.length; a++) {
var c = r.getChildByName("root_" + a), p = cc.instantiate(this.itemTemplate);
this._itemMap.set(n[a], p);
var l = p.addComponent("SFPackItem");
c.addChild(p);
l.init(n[a]);
}
var u = r.getChildByName("nextBtn"), d = i < this._pages.length - 1;
if (d) {
u.color = cc.color(255, 255, 255);
this.addButtonListen(u, this, this.onClickNext, i);
}
r.getChildByName("a5").active = d;
u.active = d;
r.getChildByName("tip").active = !1;
}
this.updateArrows();
};
e.prototype.updateData = function() {
this._itemMap.forEach(function(t) {
t.getComponent("SFPackItem").updateShow();
});
for (var t = this.pv.getPages(), e = 0; e < t.length; e++) {
this._pages[e];
t[e].getChildByName("tip").active = this.checkPageLock(e);
t[e].getChildByName("nextBtn").color = this.checkPageAllBought(e) ? cc.color(255, 255, 255) : cc.color(155, 155, 155);
}
};
e.prototype.checkPageLock = function(t) {
var e = !0, o = this._pages[t], i = this._pageMap[o];
if (i) for (var s = 0; s < i.length; s++) if (u.SpreadFirePackModel.checkState(i[s]) > 0) {
e = !1;
break;
}
return e;
};
e.prototype.checkPageAllBought = function(t) {
var e = !0, o = this._pages[t], i = this._pageMap[o];
if (i) for (var s = 0; s < i.length; s++) if (u.SpreadFirePackModel.checkState(i[s]) < 2) {
e = !1;
break;
}
return e;
};
e.prototype.scrollToPage = function(t) {
if (!(t < 0 || t >= this.pv.getPages().length || t == this._pIdx)) {
this._pIdx = t;
this.pv.scrollToPage(t, this._t0);
this.updateArrows();
}
};
e.prototype.onChangePageEvent = function(t) {
var e = t.getCurrentPageIndex();
this._pIdx = e;
this.updateArrows();
};
e.prototype.updateArrows = function() {
this.lArrow.active = this._pIdx > 0;
this.rArrow.active = this._pIdx < this.pv.getPages().length - 1;
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(p.EvName3.GET_SFPACK_DATA, this.onGetActiveData, this);
r.MessageCenter.on(p.EvName3.BUY_SFPACK_EVT, this.onBuyActivePack, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(p.EvName3.GET_SFPACK_DATA, this.onGetActiveData, this);
r.MessageCenter.off(p.EvName3.BUY_SFPACK_EVT, this.onBuyActivePack, this);
};
e.prototype.onGetActiveData = function() {
this.updateData();
var t = 0;
t: for (var e = 0; e < this._pages.length; e++) {
t = e;
for (var o = this._pageMap[this._pages[e]], i = 0; i < o.length; i++) if (1 == u.SpreadFirePackModel.checkState(o[i])) break t;
}
this.scrollToPage(t);
};
e.prototype.onBuyActivePack = function() {
this.updateData();
};
e.prototype.update = function() {
var t = u.SpreadFirePackModel.endT;
if (this.timer && !(t <= 0)) {
var e = c.TimeMgr.getSTimestamp(), o = "";
e < t && (o = l.getText(6007128).replace(/\[1\]/, d.RumorModel.showSecond2DayTime((t - e) / 1e3)));
this.timer.string = o;
}
};
e.prototype.onClickLeft = function() {
this.scrollToPage(this._pIdx - 1);
};
e.prototype.onClickRight = function() {
this.scrollToPage(this._pIdx + 1);
};
e.prototype.onClickNext = function(t) {
var e = t.node.tag1;
this.checkPageAllBought(e) && this.scrollToPage(this._pIdx + 1);
};
return n([ g ], e);
}(a.UIComponent);
o.default = m;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../model3/SpreadFirePackModel": "SpreadFirePackModel",
"../../../utils3/EvName3": "EvName3"
} ],