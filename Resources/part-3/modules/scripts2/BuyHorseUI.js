BuyHorseUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "61b86SP2LFAWLkhD44ex3tZ", "BuyHorseUI");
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
o.BuyHorseUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/models/StoreModel"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/mgrs/LoginMgr"), h = cc._decorator, d = h.ccclass, u = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "transport/BuyHorseUI";
e.buyLabel = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.buyLabel.string = "300" + r.getText("506");
this.getPathByNode("Bg").on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
if (p.LoginMgr.isMiniIos(1)) {
this.getPathByNode("Bg/DesLabel1").active = !1;
this.getPathByNode("Bg/DesLabel2").active = !1;
this.getPathByNode("Bg/BottomNode/Money").active = !1;
this.getPathByNode("Bg/BottomNode/Label").active = !1;
}
};
e.prototype.onBuyCallBack = function(t, e) {
0 == parseInt(e) ? a.StoreModel.reqStoreList({
type: 1,
back: 1
}) : a.StoreModel.reqBuyItem(3, 1);
l.PopUpMgr.removePopUp(this.node);
};
n([ u(cc.Label) ], e.prototype, "buyLabel", void 0);
return n([ d ], e);
}(c.UIComponent);
o.BuyHorseUI = g;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/LoginMgr": void 0,
"../../../scripts/models/StoreModel": void 0
} ],