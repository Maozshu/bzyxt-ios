IceBedUse: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "897b8frGJpDAalCETdi34be", "IceBedUse");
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
o.IceBedUse = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/utils/EvName"), c = t("../../../scripts/gui/uiComSCript/ComBgUI"), l = t("../../../scripts/mgrs/BundleMgr"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.useBedUI = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.downNode.active = !1;
};
e.prototype.addEventListeners = function() {
t.prototype.addEventListeners.call(this);
r.MessageCenter.on(a.EvName.SHOW_SKILL_CHILD_UI, this.showChildLayerUI, this);
r.MessageCenter.on(a.EvName.SHOW_USE_BED_UI, this.showUseBedUI, this);
};
e.prototype.removeEventListeners = function() {
t.prototype.removeEventListeners.call(this);
r.MessageCenter.off(a.EvName.SHOW_SKILL_CHILD_UI, this.showChildLayerUI, this);
r.MessageCenter.off(a.EvName.SHOW_USE_BED_UI, this.showUseBedUI, this);
};
e.prototype.setBedDatas = function() {
var t = this;
l.default.prefabs.load("checkNpc/UserBedUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
t.midleNode.addChild(i);
t.useBedUI = i;
i.addComponent("UseBedUI");
});
};
e.prototype.showChildLayerUI = function(t, e) {
var o = this;
l.default.prefabs.load("skillsUI/SkillHealmpUI", cc.Prefab, function(t, i) {
r.MessageCenter.dispatch(a.EvName.ON_COMUI_BG_BACK_BUTTON_STATE, !1);
var s = cc.instantiate(i);
p.PopUpMgr.addPopUp(s, o.midleNode, 2);
o.useBedUI.opacity = 0;
s.getComponent(e.scriptName).setData({
useBed: 1,
type: 0
});
});
};
e.prototype.showUseBedUI = function() {
this.useBedUI.opacity = 255;
r.MessageCenter.dispatch(a.EvName.ON_COMUI_BG_BACK_BUTTON_STATE, !0);
};
return n([ h ], e);
}(c.ComBgUI);
o.IceBedUse = d;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uiComSCript/ComBgUI": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/utils/EvName": void 0
} ],