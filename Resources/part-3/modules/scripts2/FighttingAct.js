FighttingAct: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1b44b+YvGlBvpZu7XGC+QdF", "FighttingAct");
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
o.FighttingAct = void 0;
var r = t("../../../scripts/mgrs/BundleMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = cc._decorator, l = c.ccclass, p = c.property, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.armatureNode = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
};
e.prototype.playAni = function() {
this.armatureNode.getComponent(sp.Skeleton).setAnimation(0, "atk_01", !0);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
var e = r.default.prefabs.get("fuben/RoleFighttingAct", cc.Prefab);
null == e || e.decRef();
};
n([ p(cc.Node) ], e.prototype, "armatureNode", void 0);
return n([ l ], e);
}(a.UIComponent);
o.FighttingAct = h;
cc._RF.pop();
}, {
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0
} ],