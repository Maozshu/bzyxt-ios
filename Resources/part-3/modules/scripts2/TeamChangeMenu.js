TeamChangeMenu: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1ac98FcdapFq5QFz1Ueai0p", "TeamChangeMenu");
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
o.TeamChangeMenu = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/utils/EvName"), l = cc._decorator.ccclass, p = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.curIndex = 0;
e.toggleContainer_toggle1 = null;
e.toggleContainer_toggle2 = null;
e.toggleContainer_toggle3 = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.curIndex = 0;
this.toggleContainer_toggle1 = this.getPathByNode("toggleContainer/toggle1");
this.addButtonListen(this.toggleContainer_toggle1, this, this.onSelceCallback, 0);
this.toggleContainer_toggle2 = this.getPathByNode("toggleContainer/toggle2");
this.addButtonListen(this.toggleContainer_toggle2, this, this.onSelceCallback, 1);
this.toggleContainer_toggle3 = this.getPathByNode("toggleContainer/toggle3");
this.addButtonListen(this.toggleContainer_toggle3, this, this.onSelceCallback, 2);
};
e.prototype.onSelceCallback = function(t) {
var e = t.node.tag1;
a.MessageCenter.dispatch(c.EvName.NEAR_TEAM_CHANGE_EVENT, e);
};
return n([ l ], e);
}(r.UIComponent);
o.TeamChangeMenu = p;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/utils/EvName": void 0
} ],