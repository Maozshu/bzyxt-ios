AdvTrigger: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d0e2ap6jWJP1b1UtnT9LBrV", "AdvTrigger");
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
o.AdvTrigger = void 0;
var r = t("../../core/events/MessageCenter"), a = t("../../models/NewAdventureModel"), s = t("../../models/RumorModel"), l = t("../../models/WMapAdvModel"), c = t("../../utils/EvName"), p = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.probability = 0;
return e;
}
e.prototype.execute = function() {
if (!this.triggered) {
this.triggered = !0;
var t = s.RumorModel.getRandomEventID(0);
if (l.WMapAdvModel.started) {
r.MessageCenter.dispatch(c.EvName.STOP_PLAYER);
a.NewAdventureModel.onEnterAdventure(2, t);
}
}
};
return e;
}(t("./EventTrigger").EventTrigger);
o.AdvTrigger = p;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../models/NewAdventureModel": "NewAdventureModel",
"../../models/RumorModel": "RumorModel",
"../../models/WMapAdvModel": "WMapAdvModel",
"../../utils/EvName": "EvName",
"./EventTrigger": "EventTrigger"
} ],