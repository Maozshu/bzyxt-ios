BreathAction: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ff3f2T+yKdOgZqizBWb9AgI", "BreathAction");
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
o.BreathAction = void 0;
var r = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.takeActions = function() {
return this.performer.breathe(this.item[4], this.item[5]);
};
return e;
}(t("./ActionBase").ActionBase);
o.BreathAction = r;
cc._RF.pop();
}, {
"./ActionBase": "ActionBase"
} ],