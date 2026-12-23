LimitTaskTrigger: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "70d33P0QK5OtJEHTEtDirDk", "LimitTaskTrigger");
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
o.LimitTaskTrigger = void 0;
var r = t("./EventTrigger"), a = t("../../models/vos/RoleBaseInfo"), s = t("../../models/FishingModel"), l = t("../../models/TaskSystemMgr"), c = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.x = 0;
e.y = 8;
return e;
}
e.prototype.execute = function() {
var t = a.RoleBaseInfo.requireTaskObj, e = a.RoleBaseInfo.finishTaskObj, o = this._name.split(":");
t.hasOwnProperty(o[0]) || e.hasOwnProperty(o[0]) ? l.default.checkMapTask(this._name, 0) : 1 == Math.floor(s.FishingModel.limitHungProcess) && l.default.checkMapTask(this._name, 0);
};
return e;
}(r.EventTrigger);
o.LimitTaskTrigger = c;
cc._RF.pop();
}, {
"../../models/FishingModel": "FishingModel",
"../../models/TaskSystemMgr": "TaskSystemMgr",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"./EventTrigger": "EventTrigger"
} ],