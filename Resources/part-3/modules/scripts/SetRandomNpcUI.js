SetRandomNpcUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "dc732ebKZVE8rckfYaxoQJW", "SetRandomNpcUI");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SetRandomNpcUI = void 0;
var a = t("../../../models/RoleOtherInfo"), s = t("../../uicomponents/Alert"), l = t("../../../gameconfigs/LangMgr"), c = t("../../../models/DartModel"), p = t("../../../core/ui/mgrs/PopUpMgr"), h = t("../../../gui/uicomponents/UIComponent"), u = cc._decorator, f = u.ccclass, d = u.property, g = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.toggleList = [];
e.curIndex = null;
e.prefabName = "network/SetRandomNpcUI";
return e;
}
e.prototype.start = function() {
var t = a.RoleOtherInfo.randomNpcLevel;
this.curIndex = t;
this.toggleList[t].isChecked = !0;
};
e.prototype.onTipBtn = function() {
s.default.show(l.getText(3652));
};
e.prototype.onToggled = function(t, e) {
parseInt(e) != this.curIndex && (this.curIndex = parseInt(e));
};
e.prototype.onEnterBtn = function() {
c.DartModel.reqSetRandomNpcLevel(this.curIndex);
p.PopUpMgr.removePopUp(this.node);
};
r([ d([ cc.Toggle ]) ], e.prototype, "toggleList", void 0);
return r([ f ], e);
}(h.UIComponent);
o.SetRandomNpcUI = g;
cc._RF.pop();
}, {
"../../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../gui/uicomponents/UIComponent": "UIComponent",
"../../../models/DartModel": "DartModel",
"../../../models/RoleOtherInfo": "RoleOtherInfo",
"../../uicomponents/Alert": "Alert"
} ],