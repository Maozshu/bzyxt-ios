AncientEscPlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1c104Pi119D9p/5zUNY3r9b", "AncientEscPlayer");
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
o.AncientEscPlayer = void 0;
var r = t("../AncientActor"), a = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.playContent = function() {
var t = this._attacker.getComponent(r.AncientActor);
if (this.action.succeed) return t.escape(!0);
var e = this._defender.getComponent(r.AncientActor);
return Promise.all([ t.escape(!1), e.chase() ]).then(function() {});
};
return e;
}(t("./AncientPlayerBase").AncientPlayerBase);
o.AncientEscPlayer = a;
cc._RF.pop();
}, {
"../AncientActor": "AncientActor",
"./AncientPlayerBase": "AncientPlayerBase"
} ],