AchieveBgUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "79665LMWYRJzqy/Ty55uWPg", "AchieveBgUI");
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
o.AchieveBgUI = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uiComSCript/ComBgUI"), c = t("../../../scripts/mgrs/BundleMgr"), l = cc._decorator.ccclass, p = function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
this.topLine.active = !1;
c.default.prefabs.load("achieveUI/AchieveBtnUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
i.addComponent("AchieveBtnUI").setData({
tage: 0
});
e.downNode.addChild(i);
});
c.default.prefabs.load("achieveUI/AchieveUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
i.addComponent("AchieveUI").setData({
tage: 0
});
e.midleNode.addChild(i);
});
};
e.prototype.onBack = function() {
r.PopUpMgr.removePopUp(this.node);
};
return n([ l ], e);
}(a.ComBgUI);
o.AchieveBgUI = p;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uiComSCript/ComBgUI": void 0,
"../../../scripts/mgrs/BundleMgr": void 0
} ],