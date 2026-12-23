butlerUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a06e6G76KZLnYuulHJS5K9/", "butlerUI");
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
o.butlerUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../model3/DelegateModel"), c = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../scripts/core/events/MessageCenter"), u = t("../../../scripts/utils/EvName"), d = t("../../../scripts/gui/uicomponents/Alert"), g = cc._decorator, m = g.ccclass, f = (g.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabMap = {
bd: "delegateBundle",
prefab: "prefabs/butlerUI"
};
e.leftBtn = null;
e.rightBtn = null;
e.confirmBtn = null;
e.confirmLabel = null;
e.abandonLabel = null;
e.helpId = 0;
e.helpIndex = 0;
e.helpArr = [];
e.pageView = null;
e.pv = null;
e.pageItem = null;
e.helpInit = 0;
e.isPrice = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.leftBtn = this.getPathByNode("bg/leftBtn");
this.addButtonListen(this.leftBtn, this, this.onScrollowBtn, 1);
this.rightBtn = this.getPathByNode("bg/rightBtn");
this.addButtonListen(this.rightBtn, this, this.onScrollowBtn, 2);
this.confirmBtn = this.getPathByNode("bg/button3");
this.addButtonListen(this.confirmBtn, this, this.onConfirmBtn);
this.confirmLabel = this.getPathByNode("bg/button3/Background/Label");
this.abandonLabel = this.getPathByNode("bg/aLabel");
this.pageView = this.getPathByNode("bg/pageView");
this.pv = this.pageView.getComponent(cc.PageView);
this.pageItem = this.getPathByNode("bg/pageView/page");
this.pageItem.removeFromParent(!1);
this.pageView.on("scroll-ended", this.scrollEndedEvent, this);
this.pageView.on("scroll-began", this.scrollBeganEvent, this);
};
e.prototype.start = function() {
this.setHelpArr();
var t = 0, e = this.helpArr.length;
this.leftBtn.active = 1 != e;
this.rightBtn.active = 1 != e;
for (var o = 0; o < e; o++) {
var i = cc.instantiate(this.pageItem);
i.active = !0;
i.addComponent("butlerNode").setData(this.helpArr[o], this.data.evaluateData[this.helpArr[o].id]);
this.pv.addPage(i);
if (this.helpId == this.helpArr[o].id) {
this.helpIndex = t;
this.helpInit = this.helpIndex;
this.confirmBtn.active = !1;
}
t++;
}
1 != e && this.showScrollowBtn(e);
this.pv.setCurrentPageIndex(this.helpIndex);
this.pv.scrollToPage(this.helpIndex, .03);
this.checkIsPrice();
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(u.EvName.DELEGATE_AUTO_CLEAN_UI, this.delegateCleanNode, this);
h.MessageCenter.on(u.EvName.BUY_DELEGATE_BUTLER, this.buyButlerData, this);
h.MessageCenter.on(u.EvName.CHANGE_DELEGATE_BUTLER, this.changeButlerData, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(u.EvName.DELEGATE_AUTO_CLEAN_UI, this.delegateCleanNode, this);
h.MessageCenter.off(u.EvName.BUY_DELEGATE_BUTLER, this.buyButlerData, this);
h.MessageCenter.off(u.EvName.CHANGE_DELEGATE_BUTLER, this.changeButlerData, this);
};
e.prototype.delegateCleanNode = function() {
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.setData = function(t) {
this.data = t;
};
e.prototype.buyButlerData = function() {
this.checkIsPrice();
var t = this.pv.getPages()[this.helpIndex];
t && t.getComponent("butlerNode").updateCost();
};
e.prototype.changeButlerData = function() {
this.helpInit = this.helpIndex;
this.confirmBtn.active = !1;
};
e.prototype.setHelpArr = function() {
var t = c.getTable("helper");
for (var e in t) t[e].show && 1 == t[e].show[0] && !a.DelegateModel.checkBought(e) || this.helpArr.push(t[e]);
this.helpArr.sort(function(t, e) {
return t.id < e.id ? -1 : t.id > e.id ? 1 : 0;
});
this.helpId = a.DelegateModel.helperId;
};
e.prototype.checkIsPrice = function() {
var t = this.helpIndex, e = this.helpArr[t], o = a.DelegateModel.checkBought(e.id);
if (e.show && 2 == e.show[0] && !o) {
this.abandonLabel.active = !0;
this.confirmBtn.active = !1;
this.abandonLabel.getComponent(cc.Label).string = p.getText(e.show[1]);
} else {
this.confirmBtn.active = !0;
this.abandonLabel.active = !1;
e.price && !o ? this.isPrice = !0 : this.isPrice = !1;
this.confirmLabel.getComponent(cc.Label).string = p.getText(this.isPrice ? 118 : 6061);
}
};
e.prototype.onScrollowBtn = function(t) {
var e = t.node.tag1, o = this.helpArr.length;
if (1 == e) {
if (0 == this.helpIndex) return;
this.helpIndex--;
} else {
if (this.helpIndex == o - 1) return;
this.helpIndex++;
}
1 != o && this.showScrollowBtn(o);
this.confirmBtn.active = this.helpIndex != this.helpInit;
this.pv.scrollToPage(this.helpIndex, .3);
this.checkIsPrice();
};
e.prototype.showScrollowBtn = function(t) {
var e = t.length - 1;
if (0 == this.helpIndex) {
this.rightBtn.active = !0;
this.leftBtn.active = !1;
} else if (this.helpIndex == e) {
this.rightBtn.active = !1;
this.leftBtn.active = !0;
} else {
this.rightBtn.active = !0;
this.leftBtn.active = !0;
}
};
e.prototype.scrollEndedEvent = function() {
var t = this.pv.getPages().length, e = this.pv.getCurrentPageIndex();
this.helpIndex = e;
if (this.pv.getPages().length > 1) if (0 == e) {
this.rightBtn.active = !0;
this.leftBtn.active = !1;
} else if (e == t - 1) {
this.rightBtn.active = !1;
this.leftBtn.active = !0;
} else {
this.leftBtn.active = !0;
this.rightBtn.active = !0;
} else {
this.leftBtn.active = !1;
this.rightBtn.active = !1;
}
this.confirmBtn.active = this.helpIndex != this.helpInit;
this.checkIsPrice();
};
e.prototype.scrollBeganEvent = function() {
this.confirmBtn.active = !1;
};
e.prototype.onConfirmBtn = function() {
var t = this;
if (this.isPrice) {
var e = this.helpIndex, o = this.helpArr[e];
o.price > 0 ? d.default.show(p.getText(6001255).replace(/\[1\]/, "" + o.price), [ {
name: p.getText(332),
flag: 0
}, {
name: p.getText(333),
flag: 1
} ], function(e) {
0 == e && a.DelegateModel.reqBuyButler(t.helpArr[t.helpIndex].id);
}) : a.DelegateModel.reqBuyButler(this.helpArr[this.helpIndex].id);
} else a.DelegateModel.reqSetButler(this.helpArr[this.helpIndex].id);
};
return n([ m ], e);
}(r.UIComponent));
o.butlerUI = f;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/utils/EvName": void 0,
"../../model3/DelegateModel": "DelegateModel"
} ],