DodgeAction: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8a539omJ1RK0qJ8fIPKPGe/", "DodgeAction");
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
o.DodgeAction = void 0;
var r = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.createReactionPromise = function() {
this._lastHitReactionPromise || (this._lastHitReactionPromise = this._dfder.dodge());
};
return e;
}(t("./ParryDodgeActionBase").ParryDodgeActionBase);
o.DodgeAction = r;
cc._RF.pop();
}, {
"./ParryDodgeActionBase": "ParryDodgeActionBase"
} ],