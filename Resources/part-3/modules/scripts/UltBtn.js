UltBtn: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9cb07dwoDpD0KhN2aFYOwfG", "UltBtn");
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
o.UltBtn = void 0;
var a = t("../../../core/events/CustomEvent"), s = t("../../../utils/EvName"), l = t("../../uicomponents/UIComponent"), c = cc._decorator, p = c.ccclass, h = c.property, u = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.skillName = null;
e.infoTxt = null;
e.skillData = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.skillName = this.getPathByNode("Label").getComponent(cc.Label);
};
e.prototype.setSkillData = function(t) {
this.skillData = t;
};
e.prototype.onUltClick = function() {
var t = new a.CustomEvent(s.EvName.ULTSKILL_CLICK, !0);
t.data = this.skillData;
this.node.dispatchEvent(t);
};
r([ h(cc.Label) ], e.prototype, "skillName", void 0);
r([ h(cc.Label) ], e.prototype, "infoTxt", void 0);
return r([ p ], e);
}(l.UIComponent);
o.UltBtn = u;
cc._RF.pop();
}, {
"../../../core/events/CustomEvent": "CustomEvent",
"../../../utils/EvName": "EvName",
"../../uicomponents/UIComponent": "UIComponent"
} ],