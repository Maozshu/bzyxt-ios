SettlementShowBg: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1fa29rHciVANKc+DHlm8Eyv", "SettlementShowBg");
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
o.SettlementShowBg = void 0;
var r = t("../../../scripts/gui/uiComSCript/ComBgUI"), a = t("../../../scripts/mgrs/BundleMgr"), c = cc._decorator, l = c.ccclass, p = (c.property, 
function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.start = function() {
var t = this;
a.default.prefabs.load("chats/SettlementShowUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.addComponent("SettlementShowUI");
t.midleNode.addChild(i);
});
};
return n([ l ], e);
}(r.ComBgUI));
o.SettlementShowBg = p;
cc._RF.pop();
}, {
"../../../scripts/gui/uiComSCript/ComBgUI": void 0,
"../../../scripts/mgrs/BundleMgr": void 0
} ],