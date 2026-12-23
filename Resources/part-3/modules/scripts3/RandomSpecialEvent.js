RandomSpecialEvent: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a060eDmsEpA6aFIpk+FwpDy", "RandomSpecialEvent");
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
o.RandomSpecialEvent = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../model3/MonopoModel"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../../scripts/core/events/MessageCenter"), h = t("../../../../scripts/utils/EvName"), u = cc._decorator, d = u.ccclass, g = (u.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabMap = {
bd: "monolopBundle",
prefab: "monopoly/RandomSpecialEvent"
};
e.spinePlay = null;
e.numTxt = null;
e.dirTxt = null;
e.eventData = {};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.spinePlay = this.getPathByNode("bg");
this.numTxt = this.getPathByNode("bg/world");
this.dirTxt = this.getPathByNode("bg/dirctxt");
};
e.prototype.start = function() {
var t = this, e = this.spinePlay.getComponent(sp.Skeleton);
e.setAnimation(0, "atk01", !1);
e.setCompleteListener(function() {
t.showeffect();
});
};
e.prototype.showeffect = function() {
var t = this, e = this.eventData.value, o = this.eventData.exdata;
this.spinePlay.getComponent(sp.Skeleton).setAnimation(0, 1 == o ? "atk03" : "atk02", !1);
this.numTxt.active = !0;
this.dirTxt.active = !0;
this.numTxt.getComponent(cc.Label).string = e.toString();
this.dirTxt.getComponent(cc.Label).string = c.getText(o > 1 ? "4981" : "4980");
this.scheduleOnce(function() {
p.PopUpMgr.removePopUp(t.node);
l.MessageCenter.dispatch(h.EvName.DICE_ROLE_MOVE_EVENT, {
dice: a.MonopoModel.curDiceData
});
}, 1.5);
};
e.prototype.setData = function(t) {
for (var e = [], o = 1; o < arguments.length; o++) e[o - 1] = arguments[o];
this.eventData = t;
};
return n([ d ], e);
}(r.UIComponent));
o.RandomSpecialEvent = g;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/MonopoModel": "MonopoModel"
} ],