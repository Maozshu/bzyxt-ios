EscCtrlr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "59f79SzMkBHgaX/EjJotjRp", "EscCtrlr");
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
o.EscCtrlr = void 0;
var r = t("./actionplayers/EscPlayer"), a = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.playContent = function() {
return new r.EscPlayer(this.attacker, this.defender, this.action.succeed).play();
};
return e;
}(t("./PlayerCtrlerBase").PlayerCtrlerBase);
o.EscCtrlr = a;
cc._RF.pop();
}, {
"./PlayerCtrlerBase": "PlayerCtrlerBase",
"./actionplayers/EscPlayer": "EscPlayer"
} ],