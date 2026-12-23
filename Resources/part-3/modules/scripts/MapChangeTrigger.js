MapChangeTrigger: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "260a7MIWeBNQIcFHYDcB8cJ", "MapChangeTrigger");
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
o.MapChangeTrigger = void 0;
var r = t("./EventTrigger"), a = t("../../mgrs/GSceneMgr"), s = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.x = 0;
e.y = 0;
return e;
}
e.prototype.execute = function() {
var t = Number(this._name.split(":")[0]);
a.GSceneMgr.go2Scene(t, cc.v3(this.x, this.y, 0));
};
return e;
}(r.EventTrigger);
o.MapChangeTrigger = s;
cc._RF.pop();
}, {
"../../mgrs/GSceneMgr": "GSceneMgr",
"./EventTrigger": "EventTrigger"
} ],