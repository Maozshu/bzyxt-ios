InstDgEnPortal: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b0777Xrz89Ge7OkjOwK+UnD", "InstDgEnPortal");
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
o.InstDgEnPortal = void 0;
var r = t("../../mgrs/GSceneMgr"), a = t("../../models/InstDungeonModel"), s = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.execute = function() {
var t = this._name.split(":")[0];
a.InstDungeonModel.completeMap.hasOwnProperty(t) || r.GSceneMgr.go2Scene(t);
};
return e;
}(t("./EventTrigger").EventTrigger);
o.InstDgEnPortal = s;
cc._RF.pop();
}, {
"../../mgrs/GSceneMgr": "GSceneMgr",
"../../models/InstDungeonModel": "InstDungeonModel",
"./EventTrigger": "EventTrigger"
} ],