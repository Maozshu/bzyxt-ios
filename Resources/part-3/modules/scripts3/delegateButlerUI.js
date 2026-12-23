delegateButlerUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0c324y78ARJBLmsZTeaPVzY", "delegateButlerUI");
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
o.delegateButlerUI = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/models/vos/RoleBaseInfo"), p = t("../../model3/DelegateModel"), l = t("../../../scripts/gameconfigs/CFMgr"), h = t("../../../scripts/core/events/MessageCenter"), u = t("../../../scripts/utils/EvName"), d = cc._decorator, g = d.ccclass, m = (d.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabMap = {
bd: "delegateBundle",
prefab: "prefabs/delegateButlerUI"
};
e.monthBtn = null;
e.yearBtn = null;
e.closeBtn = null;
e.price = null;
e.monthPrice = null;
e.yearPrice = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.price = this.getPathByNode("Bg/yuanbaoNode/price");
this.monthBtn = this.getPathByNode("Bg/monthBtn");
this.addButtonListen(this.monthBtn, this, this.onClickMonthBtn);
this.monthPrice = this.getPathByNode("Bg/monthBtn/costNode/price");
this.yearBtn = this.getPathByNode("Bg/yearBtn");
this.addButtonListen(this.yearBtn, this, this.onClickYearBtn);
this.yearPrice = this.getPathByNode("Bg/yearBtn/costNode/price");
this.closeBtn = this.getPathByNode("Bg/backBtn");
this.addButtonListen(this.closeBtn, this, this.onClickCloseBtn);
};
e.prototype.start = function() {
this.price.getComponent(cc.Label).string = c.RoleBaseInfo.yuanbao.toString();
var t = l.getConstByID(425), e = l.getConstByID(434);
this.monthPrice.getComponent(cc.Label).string = t;
this.yearPrice.getComponent(cc.Label).string = e;
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(u.EvName.DELEGATE_AUTO_CLEAN_UI, this.delegateCleanNode, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(u.EvName.DELEGATE_AUTO_CLEAN_UI, this.delegateCleanNode, this);
};
e.prototype.delegateCleanNode = function() {
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickMonthBtn = function() {
p.DelegateModel.reqBuyButlerVip(0);
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickYearBtn = function() {
p.DelegateModel.reqBuyButlerVip(1);
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickCloseBtn = function() {
r.PopUpMgr.removePopUp(this.node);
};
return n([ g ], e);
}(a.UIComponent));
o.delegateButlerUI = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0,
"../../model3/DelegateModel": "DelegateModel"
} ],