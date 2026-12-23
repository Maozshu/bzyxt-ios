MonoPullBarUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "cde4a8GWGhEhrOzqcS+dj43", "MonoPullBarUI");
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
o.MonoPullBarUI = void 0;
var r = t("../../../../../scripts/core/events/MessageCenter"), a = t("../../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../../scripts/mgrs/StoryDialogMgr"), l = t("../../../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../../../scripts/utils/EvName"), u = t("./MonoCardStripe"), d = t("../../../../../scripts/gameconfigs/LangMgr"), g = cc._decorator, m = g.ccclass, f = g.property, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "MonoPullBarUI";
e.machineSke = null;
e.btnStop = null;
e.btnClose = null;
e.cardStripes = [];
e.doubleSke = null;
e.tripleSke = null;
e.times = null;
e.stoped = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.addButtonListen(this.btnStop, this, this.onStop);
this.addButtonListen(this.btnClose, this, this.onClickClose);
this.btnClose.active = !1;
this.times = this.getPathByNode("times").getComponent(cc.Label);
this.times.node.active = !1;
this.startRoll();
};
e.prototype.startRoll = function() {
for (var t = 0; t < this.cardStripes.length; t++) this.cardStripes[t].startRoll();
};
e.prototype.onStop = function() {
var t = this;
if (1 != this.stoped) {
this.stoped = !0;
this.machineSke.clearTracks();
this.machineSke.setAnimation(0, "start", !1);
var e = !0;
this.machineSke.setCompleteListener(function() {
if (e) {
t.machineSke.clearTracks();
t.machineSke.setAnimation(0, "rotate", !0);
t.stopNums();
e = !1;
}
});
}
};
e.prototype.stopNums = function() {
var t = this, e = this.data.labaNums;
this.cardStripes[2].stopRoll(e[2], function() {
t.cardStripes[1].stopRoll(e[1], function() {
t.cardStripes[0].stopRoll(e[0], t.stopCall.bind(t));
});
});
};
e.prototype.playAni = function() {
var t = this.data.times;
if (2 == t || 3 == t) {
this.times.string = 2 == t ? d.getText(69183) : d.getText(69184);
this.times.node.active = !0;
var e = 2 == t ? this.doubleSke : this.tripleSke;
e.node.active = !0;
e.clearTracks();
var o = 2 == t ? "rich_double" : "rich_multi";
e.setAnimation(0, o, !0);
}
};
e.prototype.stopCall = function() {
var t = this;
this.playAni();
var e = this.data.award;
this.scheduleOnce(function() {
t.btnClose.active = !0;
for (var o in e) l.RoleBaseInfo.setItem(o, e[o]);
r.MessageCenter.dispatch(h.EvName.MONOLOY_MONEY_EVENT);
p.default.addShowRewardUI1(e);
}, 1);
};
e.prototype.onClickClose = function() {
a.PopUpMgr.removePopUp(this.node);
};
n([ f(sp.Skeleton) ], e.prototype, "machineSke", void 0);
n([ f(cc.Node) ], e.prototype, "btnStop", void 0);
n([ f(cc.Node) ], e.prototype, "btnClose", void 0);
n([ f([ u.MonoCardStripe ]) ], e.prototype, "cardStripes", void 0);
n([ f(sp.Skeleton) ], e.prototype, "doubleSke", void 0);
n([ f(sp.Skeleton) ], e.prototype, "tripleSke", void 0);
return n([ m ], e);
}(c.UIComponent);
o.MonoPullBarUI = y;
cc._RF.pop();
}, {
"../../../../../scripts/core/events/MessageCenter": void 0,
"../../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../../scripts/utils/EvName": void 0,
"./MonoCardStripe": "MonoCardStripe"
} ],