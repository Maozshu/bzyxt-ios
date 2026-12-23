WarmUpBuyTimeUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "70eceEjS8xKGqaJa3WqO0c7", "WarmUpBuyTimeUI");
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
o.WarmUpBuyTimeUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../model3/WarmUpModel"), h = t("../../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../../scripts/gui/uicomponents/Alert"), d = cc._decorator, g = d.ccclass, m = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/warmUp/WarmUpBuyTimeUI";
e.btnMinus1 = null;
e.time = null;
e.btnPlus1 = null;
e.btnMax = null;
e.btnConfirm = null;
e.goldNum = null;
e.btnCancel = null;
e.canBuyTime = null;
e.num = 1;
e.max = 1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.time = this.getPathByNode("bg/time").getComponent(cc.Label);
this.goldNum = this.getPathByNode("bg/btnConfirm/Background/goldNum").getComponent(cc.Label);
this.canBuyTime = this.getPathByNode("bg/canBuyTime").getComponent(cc.Label);
this.addButtonListen(this.btnMinus1, this, this.onClickChange, 0);
this.addButtonListen(this.btnPlus1, this, this.onClickChange, 1);
this.addButtonListen(this.btnMax, this, this.onClickChange, 2);
this.addButtonListen(this.btnConfirm, this, this.onClickConfirm);
this.addButtonListen(this.btnCancel, this, this.onClickCancel);
var e = Math.min(Math.floor(h.RoleBaseInfo.gold / p.getConstByID(487)), l.WarmUpModel.canBuyTime);
this.max = Math.max(e, 1);
this.setGoldNum();
this.canBuyTime.string = a.getText(6001133).replace(/\[1\]/g, l.WarmUpModel.canBuyTime.toString());
};
e.prototype.onClickConfirm = function() {
h.RoleBaseInfo.gold < this.getGoldNum() ? u.default.show(a.getText(9223)) : l.WarmUpModel.buyTime(this.num);
c.PopUpMgr.removePopUp(this.node);
};
e.prototype.getGoldNum = function() {
return this.num * p.getConstByID(487);
};
e.prototype.setGoldNum = function() {
this.goldNum.string = this.getGoldNum().toString();
};
e.prototype.onClickCancel = function() {
c.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickChange = function(t) {
switch (t.node.tag1) {
case 0:
this.num = Math.max(this.num - 1, 1);
break;

case 1:
this.num = Math.min(this.num + 1, this.max);
break;

case 2:
this.num = this.max;
}
this.time.string = this.num.toString();
this.setGoldNum();
};
n([ m(cc.Node) ], e.prototype, "btnMinus1", void 0);
n([ m(cc.Node) ], e.prototype, "btnPlus1", void 0);
n([ m(cc.Node) ], e.prototype, "btnMax", void 0);
n([ m(cc.Node) ], e.prototype, "btnConfirm", void 0);
n([ m(cc.Node) ], e.prototype, "btnCancel", void 0);
return n([ g ], e);
}(r.UIComponent);
o.WarmUpBuyTimeUI = f;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../model3/WarmUpModel": "WarmUpModel"
} ],