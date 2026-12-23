PushItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "cac66/Rlz5CUqXApEHuhy5k", "PushItem");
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
o.PushItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../model3/MPushModel"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = cc._decorator, l = p.ccclass, h = p.property, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.title = null;
e.toggle1 = null;
e.toggle2 = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.title = this.getPathByNode("name").getComponent(cc.Label);
var e = this.data;
this.title.string = c.getText([ 0, 6000218, 6000219, 6000220, 6000221, 6000222 ][e]);
var o = a.MPushModel.pushIsOpen[e.toString()];
this.toggle1.isChecked = 1 == o;
this.toggle2.isChecked = 0 == o;
};
n([ h(cc.Toggle) ], e.prototype, "toggle1", void 0);
n([ h(cc.Toggle) ], e.prototype, "toggle2", void 0);
return n([ l ], e);
}(r.UIComponent);
o.PushItem = u;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../model3/MPushModel": "MPushModel"
} ],