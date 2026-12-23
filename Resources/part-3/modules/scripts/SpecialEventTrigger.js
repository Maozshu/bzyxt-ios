SpecialEventTrigger: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "810f2y/LfVHooqN1tTl3/wL", "SpecialEventTrigger");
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
o.SpecialEventTrigger = void 0;
var r = t("../../models/vos/RoleBaseInfo"), a = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.execute = function() {
if ("0" == this._name) this.action(); else for (var t = this._name.split(":"), e = t.length, o = 0; o < e; ++o) if (r.RoleBaseInfo.requireTaskObj.hasOwnProperty(t[o])) {
this.action();
break;
}
};
e.prototype.markFired = function() {};
e.prototype.action = function() {
this.eventFired = !0;
};
return e;
}(t("./EventTrigger").EventTrigger);
o.SpecialEventTrigger = a;
cc._RF.pop();
}, {
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"./EventTrigger": "EventTrigger"
} ],