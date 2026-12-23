TaskTrigger: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "fa681is4nxNjbQPXgYU+SDG", "TaskTrigger");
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
o.TaskTrigger = void 0;
var r = t("./EventTrigger"), a = t("../../models/TaskSystemMgr"), s = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.execute = function() {
a.default.checkMapTask(this._name, 0);
};
return e;
}(r.EventTrigger);
o.TaskTrigger = s;
cc._RF.pop();
}, {
"../../models/TaskSystemMgr": "TaskSystemMgr",
"./EventTrigger": "EventTrigger"
} ],