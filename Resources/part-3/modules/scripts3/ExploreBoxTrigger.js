ExploreBoxTrigger: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5bdf5KsGp9MOZDOTCErD0Tu", "ExploreBoxTrigger");
var i, s = this && this.__extends || (i = function(t, e) {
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
o.ExploreBoxTrigger = void 0;
var n = t("../../../scripts/core/events/MessageCenter"), r = t("../../../scripts/gamescenes/eventtriggers/EventTrigger"), a = t("../../utils3/EvName3"), c = function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.execute = function() {
n.MessageCenter.dispatch(a.EvName3.APPROACH_EXPLORE_BOX, this.id);
};
return e;
}(r.EventTrigger);
o.ExploreBoxTrigger = c;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gamescenes/eventtriggers/EventTrigger": void 0,
"../../utils3/EvName3": "EvName3"
} ],