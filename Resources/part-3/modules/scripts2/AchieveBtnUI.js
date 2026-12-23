AchieveBtnUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "60e76hh5lxB4pJrw1qOZP9n", "AchieveBtnUI");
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
o.AchieveBtnUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/utils/EvName"), l = cc._decorator.ccclass, p = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "achieveUI/AchieveBtnUI";
e.toggles = [];
e.selectIndex = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.selectIndex = 0;
for (var e = 0; e < 2; e++) {
var o = this.getPathByNode("toggleContainer/toggle" + (e + 1));
this.addButtonListen(o, this, this.onToggle, e);
this.toggles.push(o);
}
this.selectIndex = this.data.tage;
this.toggles[this.data.tage].getComponent(cc.Toggle).isChecked = !0;
};
e.prototype.start = function() {};
e.prototype.onToggle = function(t) {
var e = t.node.tag1;
if (this.selectIndex != e) {
r.MessageCenter.dispatch(c.EvName.ACHIEVE_CHANGE_PAGE, {
tage: e
});
this.selectIndex = e;
}
};
return n([ l ], e);
}(a.UIComponent);
o.AchieveBtnUI = p;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/utils/EvName": void 0
} ],