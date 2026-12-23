ShowFriendInfo: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "22b1dpjpVZDe5dh0+b0UtXM", "ShowFriendInfo");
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
o.ShowFriendInfo = void 0;
var a = t("../../../core/ui/mgrs/PopUpMgr"), s = t("../../../models/SwornModel"), l = t("../../uiComSCript/RoleInfoUI"), c = t("../../../gameconfigs/LangMgr"), p = t("../../../models/MultiPlayerModel"), h = t("../../uicomponents/Alert"), u = t("../../../mgrs/BattleMgr"), f = cc._decorator, d = f.ccclass, g = (f.property, 
function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.setBtns = function(t) {
this.setData(t);
this.setBtnsTitle([ 494, 339 ]);
};
e.prototype.onBtn0 = function() {
s.SwornModel.reqFriendDelete(this.roleInfo.ohterInfo.id, this.roleInfo.ohterInfo.name);
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onBtn1 = function() {
p.MultiPlayerModel.studyMapId > 0 ? h.default.show(c.getText(1517)) : u.BattleMgr.startRankFight({
rid: this.roleInfo.ohterInfo.id,
isFriendPk: 1
}).then(function() {});
};
return r([ d ], e);
}(l.RoleInfoUI));
o.ShowFriendInfo = g;
cc._RF.pop();
}, {
"../../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../mgrs/BattleMgr": "BattleMgr",
"../../../models/MultiPlayerModel": "MultiPlayerModel",
"../../../models/SwornModel": "SwornModel",
"../../uiComSCript/RoleInfoUI": "RoleInfoUI",
"../../uicomponents/Alert": "Alert"
} ],