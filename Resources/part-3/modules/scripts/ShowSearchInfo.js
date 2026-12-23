ShowSearchInfo: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d7f33Ils4lFWZEf07e8GsGV", "ShowSearchInfo");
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ShowSearchInfo = void 0;
var a = t("../../uiComSCript/RoleInfoUI"), s = t("../../../models/SwornModel"), l = t("../../../core/ui/mgrs/PopUpMgr"), c = t("../../../models/vos/RoleBaseInfo"), p = cc._decorator, h = p.ccclass, u = (p.property, 
function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.setBtns = function(t) {
this.setData(t);
this.roleInfo.ohterInfo.id != c.RoleBaseInfo.roleID && this.setBtnsTitle([ 377 ]);
};
e.prototype.onBtn0 = function() {
s.SwornModel.reqApplyFriend(this.roleInfo.ohterInfo.name);
l.PopUpMgr.removePopUp(this.node);
};
return r([ h ], e);
}(a.RoleInfoUI));
o.ShowSearchInfo = u;
cc._RF.pop();
}, {
"../../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../../models/SwornModel": "SwornModel",
"../../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../uiComSCript/RoleInfoUI": "RoleInfoUI"
} ],