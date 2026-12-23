FireChallengeUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8176cAKlY1KW72TJBGuKoWK", "FireChallengeUI");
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
o.FireChallengeUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../model3/FireModel"), c = t("../../../../scripts/core/events/MessageCenter"), p = t("../../../../scripts/utils/EvName"), l = cc._decorator, h = l.ccclass, u = l.property, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.scroll = null;
e.content = null;
e.isFirst = !0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.setReorderedData();
this.scroll.active = !0;
this.load_recode();
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(p.EvName.FIRE_CHALLENGE_REWARD, this.onGetChallengeReward, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(p.EvName.FIRE_CHALLENGE_REWARD, this.onGetChallengeReward, this);
};
e.prototype.onEnable = function() {
if (!this.isFirst) {
this.setReorderedData();
this.update_Recode();
}
this.isFirst = !1;
};
e.prototype.onGetChallengeReward = function() {
this.setReorderedData();
this.update_Recode();
};
e.prototype.setReorderedData = function() {
var t = a.FireModel.challengeData, e = [], o = [];
t.forEach(function(t) {
2 == t[2] ? o.push(t) : e.push(t);
});
this.reorderedData = e.concat(o);
};
e.prototype.load_recode = function() {
this.content.getComponent("UISuperLayout").total(this.reorderedData.length);
};
e.prototype.onRefreshEvent = function(t, e) {
if (this.reorderedData[e]) {
t.active = !0;
t.getComponent("FireChallengeItem").setData(this.reorderedData[e]);
t.getComponent("FireChallengeItem").refresh();
}
};
e.prototype.update_Recode = function() {
this.content.getComponent("UISuperLayout").changetotal(this.reorderedData.length);
};
n([ u(cc.Node) ], e.prototype, "scroll", void 0);
n([ u(cc.Node) ], e.prototype, "content", void 0);
return n([ h ], e);
}(r.UIComponent);
o.FireChallengeUI = d;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/FireModel": "FireModel"
} ],