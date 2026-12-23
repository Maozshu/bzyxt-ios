GoodEvilHelpUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6f178HvEn1KA5vOOSb+wvOf", "GoodEvilHelpUI");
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
o.GoodEvilHelpUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../model3/GoodEvilModel"), p = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../gamescenes3/maputils3/GoodEvilUtil"), u = cc._decorator, d = u.ccclass, g = u.property, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "goodEvil/goodEvilChief/GoodEvilHelpUI";
e.time = null;
e.btnCancel = null;
e.btnConfirm = null;
e.num = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.time = this.getPathByNode("bg/time").getComponent(cc.Label);
this.num = this.getPathByNode("bg/layout/btnConfirm/Background/num").getComponent(cc.Label);
this.addButtonListen(this.btnCancel, this, this.onClickCancel);
this.addButtonListen(this.btnConfirm, this, this.onClickConfirm);
var e = c.GoodEvilModel.helpInfo, o = a.getText(6000995);
o = (o = o.replace(/\[1\]/g, (e.helpNum - e.useNum).toString())).replace(/\[2\]/g, e.helpNum.toString());
this.time.string = o;
this.num.string = e.price.toString();
};
e.prototype.setConfirmCall = function(t) {
this.confirmCall = t;
};
e.prototype.onClickConfirm = function() {
l.RoleBaseInfo.gold < c.GoodEvilModel.helpInfo.price ? h.GoodEvilUtil.showCharge() : this.confirmCall && this.confirmCall();
p.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickCancel = function() {
p.PopUpMgr.removePopUp(this.node);
};
n([ g(cc.Node) ], e.prototype, "btnCancel", void 0);
n([ g(cc.Node) ], e.prototype, "btnConfirm", void 0);
return n([ d ], e);
}(r.UIComponent);
o.GoodEvilHelpUI = m;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../gamescenes3/maputils3/GoodEvilUtil": "GoodEvilUtil",
"../../../model3/GoodEvilModel": "GoodEvilModel"
} ],