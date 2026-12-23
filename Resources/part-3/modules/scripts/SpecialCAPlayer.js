SpecialCAPlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7c55ah7Tp5DoL6z6h1pRx9g", "SpecialCAPlayer");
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
});
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SpecialCAPlayer = void 0;
var r = t("../../../../core/events/MessageCenter"), a = t("../../../../utils/EvName"), s = function(t) {
n(e, t);
function e(e, o, i, n, r, a) {
var s = t.call(this, e, o, i, n, a) || this;
s.ca = null;
s.ca = r;
return s;
}
e.prototype.action = function() {
this.setupListeners();
return Promise.all([ this.sc1.specialCAA(this.skillID, this.sc2.getAvailableSkill(), this.index, this.isCommon), this.sc2.specialCAB(this.skillID, this.index, this.isCommon) ]);
};
e.prototype.setupListeners = function() {
var t = this;
this.defender.on(a.EvName.SINGLE_ANIM_EVT, function(e) {
if (e.indexOf("on") >= 0) {
r.MessageCenter.dispatch(a.EvName.BATTLE_UPDATE_STATUS, t.ca.endStatus);
r.MessageCenter.dispatch(a.EvName.DISPLAY_DMG, {
dmg: t.ca.dmg,
id: t.sc1.entity.battleID
});
t.ca.hasOwnProperty("sdState") && t.ca.sdState && r.MessageCenter.dispatch(a.EvName.DISPLAY_SD_DMG, {
sdState: !0,
id: t.sc1.entity.battleID
});
if (t.ca.hasOwnProperty("extraDmg") && t.ca.extraDmg) {
r.MessageCenter.dispatch(a.EvName.DISPLAY_DMG, {
dmg: t.ca.extraDmg,
id: t.sc1.entity.battleID
});
t.sc1.hp -= t.ca.extraDmg;
}
t.playHitEf();
}
}, this);
};
return e;
}(t("./ParryCaBase").ParryCaBase);
o.SpecialCAPlayer = s;
cc._RF.pop();
}, {
"../../../../core/events/MessageCenter": "MessageCenter",
"../../../../utils/EvName": "EvName",
"./ParryCaBase": "ParryCaBase"
} ],