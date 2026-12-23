RogueInvestSilverUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "29ac5X6CAtCUI8TOE2UnLjB", "RogueInvestSilverUI");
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
o.RogueInvestSilverUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/core/events/MessageCenter"), p = t("../../../../scripts/utils/EvName"), l = t("../../../mgrs3/RogueMgr"), h = t("../../../model3/vos/RogueRoleInfo"), u = cc._decorator, d = u.ccclass, g = u.property, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/cast/RogueInvestSilverUI";
e.btnClose = null;
e.btnClear = null;
e.btnMinus10 = null;
e.numLabel = null;
e.btnPlus10 = null;
e.btnMax = null;
e.btnConfirm = null;
e.num = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.numLabel = this.getPathByNode("bg/num").getComponent(cc.Label);
this.addButtonListen(this.btnClose, this, this.onClickClose);
this.addButtonListen(this.btnClear, this, this.onClickChangeNum, 0);
this.addButtonListen(this.btnMinus10, this, this.onClickChangeNum, 1);
this.addButtonListen(this.btnPlus10, this, this.onClickChangeNum, 2);
this.addButtonListen(this.btnMax, this, this.onClickChangeNum, 3);
this.addButtonListen(this.btnConfirm, this, this.onClickConfirm);
};
e.prototype.onClickConfirm = function() {
l.RogueMgr.investSilver += this.num;
c.MessageCenter.dispatch(p.EvName.ROGUE_INVEST);
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickChangeNum = function(t) {
var e = t.node.tag1, o = Math.min(h.RogueRoleInfo.coins - l.RogueMgr.investSilver, l.RogueMgr.getMaxCastNum() - l.RogueMgr.getCastNum());
switch (e) {
case 0:
this.num = 0;
break;

case 1:
this.num = Math.max(0, this.num - 10);
break;

case 2:
this.num = Math.min(o, this.num + 10);
break;

case 3:
this.num = o;
}
this.numLabel.string = this.num.toString();
};
e.prototype.onClickClose = function() {
a.PopUpMgr.removePopUp(this.node);
};
n([ g(cc.Node) ], e.prototype, "btnClose", void 0);
n([ g(cc.Node) ], e.prototype, "btnClear", void 0);
n([ g(cc.Node) ], e.prototype, "btnMinus10", void 0);
n([ g(cc.Node) ], e.prototype, "btnPlus10", void 0);
n([ g(cc.Node) ], e.prototype, "btnMax", void 0);
n([ g(cc.Node) ], e.prototype, "btnConfirm", void 0);
return n([ d ], e);
}(r.UIComponent);
o.RogueInvestSilverUI = m;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../mgrs3/RogueMgr": "RogueMgr",
"../../../model3/vos/RogueRoleInfo": "RogueRoleInfo"
} ],