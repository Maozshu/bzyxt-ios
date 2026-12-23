DivorceBookUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b7969902rNB7qDFsRwgzzG7", "DivorceBookUI");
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
o.DivorceBookUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/vos/RoleBaseInfo"), c = t("../../../scripts/models/MarryModel"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/gameconfigs/LangMgr"), h = t("../../../scripts/mgrs/LogOutMgr"), d = cc._decorator, u = d.ccclass, g = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "marrySystem/xiushu";
e.isComplete = !1;
e.currentShowStr = "";
e.timeIdAy = [];
e.wordIndex = 0;
e.showText = null;
e.backBtn = null;
e.writeBtn = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
};
e.prototype.onCloseCallBack = function() {
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.onWriteCallBack = function() {
this.backBtn.node.active = !1;
this.writeBtn.node.active = !1;
this.typerEffect(this.showText, p.getText("jh19"), 100);
a.RoleBaseInfo.getItemNum(4278) <= 0 && c.MarryModel.reqWriteBook();
};
e.prototype.typerEffect = function(t, e, o) {
for (var i = e.split(""), s = i.length, n = this, r = 0; r < s; ++r) {
var a = setTimeout(function() {
t.string = t.string + i[n.wordIndex++];
if (n.wordIndex > s - 1) {
h.default.log("--------finish--------");
n.backFun();
}
}.bind(this), o * r);
this.timeIdAy.push(a);
}
};
e.prototype.backFun = function() {
this.isComplete = !0;
this.backBtn.node.active = !0;
for (var t = this.currentShowStr.split("").length, e = 0; e < t; e++) clearTimeout(this.timeIdAy[e]);
this.wordIndex = 0;
this.timeIdAy = [];
};
n([ g(cc.Label) ], e.prototype, "showText", void 0);
n([ g(cc.Button) ], e.prototype, "backBtn", void 0);
n([ g(cc.Button) ], e.prototype, "writeBtn", void 0);
return n([ u ], e);
}(r.UIComponent);
o.DivorceBookUI = f;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/LogOutMgr": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],