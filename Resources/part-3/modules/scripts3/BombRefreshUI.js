BombRefreshUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "66422GiuStMp5nk2IM8MI7b", "BombRefreshUI");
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
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../../scripts/models/StoreModel"), h = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/warmUp/WarmUpRefreshUI";
e.goldNum = null;
e.canBuyTime = null;
e.callback = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.goldNum = this.getPathByNode("bg/btnConfirm/Background/goldNum").getComponent(cc.Label);
this.canBuyTime = this.getPathByNode("bg/canBuyTime").getComponent(cc.Label);
var e = this.getPathByNode("bg/btnConfirm"), o = this.getPathByNode("bg/btnCancel");
this.addButtonListen(e, this, this.onClickBtn, 0);
this.addButtonListen(o, this, this.onClickBtn, 1);
};
e.prototype.setData = function(t, e) {
this.callback = e;
this.goldNum.string = a.getConstByID(563).toString();
this.canBuyTime.string = "";
};
e.prototype.onClickBtn = function(t) {
0 == t.node.tag1 && (a.getConstByID(563) <= p.RoleBaseInfo.gold ? this.callback() : l.StoreModel.openChargeList());
c.PopUpMgr.removePopUp(this.node);
};
return n([ h ], e);
}(r.UIComponent);
o.default = u;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0
} ],