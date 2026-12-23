EscPlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2f3bftNeYxIZaLuZLdZdmcM", "EscPlayer");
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
o.EscPlayer = void 0;
var r = function(t) {
n(e, t);
function e(e, o, i) {
var n = t.call(this, e, o) || this;
n.succeed = !1;
n.succeed = i;
return n;
}
e.prototype.action = function() {
return this.succeed ? this.sc1.esc(0) : Promise.all([ this.sc1.esc(2), this.sc2.esc(1) ]);
};
return e;
}(t("./ActionPlayerBase").ActionPlayerBase);
o.EscPlayer = r;
cc._RF.pop();
}, {
"./ActionPlayerBase": "ActionPlayerBase"
} ],