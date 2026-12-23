AncientSwitchPlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e6843bdkQZDz7x9cZKK0FEq", "AncientSwitchPlayer");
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
o.AncientSwitchPlayer = void 0;
var r = t("../../../../core/events/MessageCenter"), a = t("../../../../utils/EvName"), s = function(t) {
n(e, t);
function e(e, o, i, n, r) {
void 0 === n && (n = null);
var a = t.call(this, e, o, i, n) || this;
a.fScene = r;
return a;
}
e.prototype.playContent = function() {
r.MessageCenter.dispatch(a.EvName.BATTLE_UPDATE_STATUS, this.action.pstatus);
return this.fScene.switchPlayer(this._atker.entity.battleID, this.action.newbID);
};
return e;
}(t("./AncientPlayerBase").AncientPlayerBase);
o.AncientSwitchPlayer = s;
cc._RF.pop();
}, {
"../../../../core/events/MessageCenter": "MessageCenter",
"../../../../utils/EvName": "EvName",
"./AncientPlayerBase": "AncientPlayerBase"
} ],