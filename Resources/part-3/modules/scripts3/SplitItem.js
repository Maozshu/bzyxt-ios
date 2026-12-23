SplitItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e263czeuD1Pjo9zoUUktnNN", "SplitItem");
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
o.SplitItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = cc._decorator, p = c.ccclass, l = c.property, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.toggle = null;
e.attr1 = null;
e.attr2 = null;
e.attr = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.attr1 = this.getPathByNode("attr1").getComponent(cc.Label);
this.attr2 = this.getPathByNode("attr2").getComponent(cc.Label);
this.attr = this.data[0];
var e = this.data[1];
this.attr1.string = e;
this.attr2.string = a.getText(9679);
};
e.prototype.onToggleCheck = function(t) {
0 == t.isChecked ? this.attr2.string = a.getText(9679) : this.attr2.string = this.attr1.string;
};
n([ l(cc.Toggle) ], e.prototype, "toggle", void 0);
return n([ p ], e);
}(r.UIComponent);
o.SplitItem = h;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0
} ],