TrickPoolUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8331ecamKRIdLMry/Q/EFOK", "TrickPoolUI");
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
o.TrickPoolUI = void 0;
var r = t("../../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../model3/TrickLotteryModel"), p = t("../../../../../scripts/core/events/MessageCenter"), l = t("../../../../../scripts/utils/EvName"), h = t("../../../../../scripts/mgrs/LoginMgr"), u = t("../../../../model3/TrickExModel"), d = t("../../../../../scripts/gui/uicomponents/Alert"), g = t("../../../../../scripts/gameconfigs/LangMgr"), m = t("../../../../utils3/EvName3"), f = cc._decorator, y = f.ccclass, v = f.property, _ = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btnBack = null;
e.btnExplain = null;
e.showNode = null;
e.recordNode = null;
e.lineNode2 = null;
e.toggleContainer = null;
e.prefabMap = {
bd: "skillGrasp",
prefab: "prefabs/TrickLottery/TrickPoolUI"
};
e.needNewRecord = !0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.addButtonListen(this.btnBack, this, this.onClickBack);
this.addButtonListen(this.btnExplain, this, this.onClickExplain);
this.setMiniPos();
if (u.TrickExModel.isWishPool) {
this.btnExplain.active = !0;
this.lineNode2.active = !1;
this.toggleContainer.active = !1;
}
};
e.prototype.onClickExplain = function() {
d.default.show(g.getText(6015211));
};
e.prototype.setMiniPos = function() {
(h.LoginMgr.checkMiniGame() || h.LoginMgr.checkMiniH5()) && (this.btnBack.getComponent(cc.Widget).top -= 120);
};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(l.EvName.GET_TRICK_LOTTERY_RECORD, this.onGetRecord, this);
p.MessageCenter.on(m.EvName3.CLOSE_POOL, this.onClosePool, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(l.EvName.GET_TRICK_LOTTERY_RECORD, this.onGetRecord, this);
p.MessageCenter.off(m.EvName3.CLOSE_POOL, this.onClosePool, this);
};
e.prototype.onClosePool = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onGetRecord = function() {
this.showNode.active = !1;
this.recordNode.active = !0;
this.needNewRecord = !1;
};
e.prototype.onClickBack = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onCheckTypeToggle = function(t) {
var e = parseInt(t.checkEvents[0].customEventData);
if (1 != e || c.TrickLotteryModel.history && !this.needNewRecord) {
this.showNode.active = 0 == e;
this.recordNode.active = 1 == e;
} else c.TrickLotteryModel.getHistory();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
u.TrickExModel.isWishPool = !1;
};
n([ v(cc.Node) ], e.prototype, "btnBack", void 0);
n([ v(cc.Node) ], e.prototype, "btnExplain", void 0);
n([ v(cc.Node) ], e.prototype, "showNode", void 0);
n([ v(cc.Node) ], e.prototype, "recordNode", void 0);
n([ v(cc.Node) ], e.prototype, "lineNode2", void 0);
n([ v(cc.Node) ], e.prototype, "toggleContainer", void 0);
return n([ y ], e);
}(r.UIComponent);
o.TrickPoolUI = _;
cc._RF.pop();
}, {
"../../../../../scripts/core/events/MessageCenter": void 0,
"../../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../../scripts/mgrs/LoginMgr": void 0,
"../../../../../scripts/utils/EvName": void 0,
"../../../../model3/TrickExModel": "TrickExModel",
"../../../../model3/TrickLotteryModel": "TrickLotteryModel",
"../../../../utils3/EvName3": "EvName3"
} ],