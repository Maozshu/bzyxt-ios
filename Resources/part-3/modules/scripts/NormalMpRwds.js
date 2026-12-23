NormalMpRwds: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "94cc4omIchPiroT/HlP1DAS", "NormalMpRwds");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.NormalMpRwds = void 0;
var a = t("../../../../core/events/MessageCenter"), s = t("../../../../models/vos/PlayerInfo"), l = t("../../../../net/HttpConst"), c = t("../../../../net/NetMgr"), p = t("../BattleResultMediator"), h = cc._decorator.ccclass, u = function(e) {
n(o, e);
function o() {
return null !== e && e.apply(this, arguments) || this;
}
o.prototype.onLoad = function() {
var t = this;
a.MessageCenter.on(l.HttpConst.REQ_MP_RESULT, function(e, o) {
var i = {
pass: 1
};
o.hasOwnProperty("rewardArray") && (i.rewards = o.rewardArray);
o.hasOwnProperty("equipObj") && (i.equips = o.equipObj);
o.hasOwnProperty("gemId") && (i.materias = o.gemId);
t.getComponent(p.BattleResultMediator).setRewards(i);
}, this);
};
o.prototype.onDestroy = function() {
a.MessageCenter.removeAll(this);
};
o.prototype.start = function() {
var e = s.playerInfo.entity, o = {
gTime: e.totalGameTime.gameTime,
speed: e.hungerConsumingSpeed.finalValue,
hgtimes: e.numStuffed
};
Promise.resolve().then(function() {
return t("../../../../../scripts3/model3/MonopoModel");
}).then(function(t) {
t.MonopoModel.monoFightState ? t.MonopoModel.reqDiceFight() : c.NetMgr.http.sendRequest(l.HttpConst.REQ_MP_RESULT, o);
});
};
return r([ h ], o);
}(cc.Component);
o.NormalMpRwds = u;
cc._RF.pop();
}, {
"../../../../../scripts3/model3/MonopoModel": void 0,
"../../../../core/events/MessageCenter": "MessageCenter",
"../../../../models/vos/PlayerInfo": "PlayerInfo",
"../../../../net/HttpConst": "HttpConst",
"../../../../net/NetMgr": "NetMgr",
"../BattleResultMediator": "BattleResultMediator"
} ],