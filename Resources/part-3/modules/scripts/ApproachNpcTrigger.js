ApproachNpcTrigger: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "08175lJjYtPyrvm+ilf8gum", "ApproachNpcTrigger");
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
o.ApproachNpcTrigger = void 0;
var r = t("../../core/events/MessageCenter"), a = t("../../utils/EvName"), s = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.execute = function() {
r.MessageCenter.dispatch(a.EvName.APPROACH_BUBBLE_EVENT, this._name);
};
return e;
}(t("./EventTrigger").EventTrigger);
o.ApproachNpcTrigger = s;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../utils/EvName": "EvName",
"./EventTrigger": "EventTrigger"
} ],