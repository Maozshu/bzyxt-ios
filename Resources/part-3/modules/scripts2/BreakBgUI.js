BreakBgUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ba4ceiCUHRJN6ld94Y9VU7P", "BreakBgUI");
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
o.BreakBgUI = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/gui/uiComSCript/ONhookBgUI"), c = t("../../../../scripts/mgrs/BundleMgr"), l = t("../../../../scripts/utils/EvName"), p = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = this, o = cc.assetManager.getBundle("popLimitGift");
c.default.loadFrom(o, "prefabs/popIngUI", cc.Prefab).then(function(t) {
var o = cc.instantiate(t);
e.node.addChild(o);
e.node.addComponent("popIngUI");
r.MessageCenter.dispatch(l.EvName.GET_GIFT_ING_STATE);
});
};
e.prototype.start = function() {
this.showChildLayer({
pathName: this.data.pathName,
scriptName: this.data.scriptName
});
};
return n([ p ], e);
}(a.ONhookBgUI);
o.BreakBgUI = h;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gui/uiComSCript/ONhookBgUI": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/utils/EvName": void 0
} ],