DartTrigger: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e8f62TWT0ZMhbHF+T5Fy7D4", "DartTrigger");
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
o.DartTrigger = void 0;
var r = t("../../models/NewAdventureModel"), a = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.execute = function() {
r.NewAdventureModel.isDeadMonster && r.NewAdventureModel.onExitAdventure();
};
return e;
}(t("./EventTrigger").EventTrigger);
o.DartTrigger = a;
cc._RF.pop();
}, {
"../../models/NewAdventureModel": "NewAdventureModel",
"./EventTrigger": "EventTrigger"
} ],