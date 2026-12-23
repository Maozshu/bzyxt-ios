WarmUpRefreshUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "756afV3GltI1oISvx5Plosc", "WarmUpRefreshUI");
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
o.WarmUpRefreshUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../model3/WarmUpModel"), h = cc._decorator, u = h.ccclass, d = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/warmUp/WarmUpRefreshUI";
e.btnConfirm = null;
e.goldNum = null;
e.btnCancel = null;
e.canBuyTime = null;
e.taskId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.goldNum = this.getPathByNode("bg/btnConfirm/Background/goldNum").getComponent(cc.Label);
this.canBuyTime = this.getPathByNode("bg/canBuyTime").getComponent(cc.Label);
this.addButtonListen(this.btnConfirm, this, this.onClickConfirm);
this.addButtonListen(this.btnCancel, this, this.onClickCancel);
var e = Math.max(p.getConstByID(483) - l.WarmUpModel.refreshTime, 0);
this.goldNum.string = e > 0 ? 0 : p.getConstByID(482).toString();
this.canBuyTime.string = a.getText(6001072).replace(/\[1\]/g, e.toString());
};
e.prototype.setMyData = function(t, e) {
this.taskId = t;
this.item = e;
};
e.prototype.onClickConfirm = function() {
l.WarmUpModel.refreshTask(this.taskId, this.item);
c.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickCancel = function() {
c.PopUpMgr.removePopUp(this.node);
};
n([ d(cc.Node) ], e.prototype, "btnConfirm", void 0);
n([ d(cc.Node) ], e.prototype, "btnCancel", void 0);
return n([ u ], e);
}(r.UIComponent);
o.WarmUpRefreshUI = g;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../model3/WarmUpModel": "WarmUpModel"
} ],