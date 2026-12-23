RankRoleInfo: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5d87b7If1VMJ7luJ5glEwQi", "RankRoleInfo");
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
o.RankRoleInfo = void 0;
var a = t("../../../gameconfigs/LangMgr"), s = t("../../../models/UserModel"), l = t("../../uicomponents/Alert"), c = t("../../uiComSCript/RoleInfoUI"), p = t("../../../mgrs/GSceneMgr"), h = t("../../../models/MultiPlayerModel"), u = t("../../../core/ui/mgrs/PopUpMgr"), f = t("../../../mgrs/BattleMgr"), d = t("../../../mgrs/TimeMgr"), g = t("../../../models/RumorModel"), m = cc._decorator.ccclass, y = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.pkCDTime = 0;
return e;
}
e.prototype.showRoleInfo = function(t, e, o) {
this.setData(t);
this.pkCDTime = 0;
0 == e && this.setBtnsTitle([ 339 ]);
o && (this.pkCDTime = o);
};
e.prototype.onBtn0 = function() {
if (s.UserModel.entity.hunger.remaining <= 0) l.default.show(a.getText(386)); else if (h.MultiPlayerModel.studyMapId > 0) l.default.show(a.getText(1489)); else if (2 != p.GSceneMgr.mode) {
u.PopUpMgr.removePopUp(this.node);
f.BattleMgr.startRankFight({
rid: this.roleInfo.ohterInfo.id,
flag: 1
}).then(function() {});
} else l.default.show(a.getText(1627));
};
e.prototype.update = function() {
var t = d.TimeMgr.getSTimestamp();
if (this.pkCDTime > t) {
this.titleArr[0].string = g.RumorModel.showMinuSecond(this.pkCDTime - t);
this.btn_0.getComponent(cc.Button).interactable = !1;
} else {
this.titleArr[0].string = a.getText(339);
this.btn_0.getComponent(cc.Button).interactable = !0;
}
};
return r([ m ], e);
}(c.RoleInfoUI);
o.RankRoleInfo = y;
cc._RF.pop();
}, {
"../../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../mgrs/BattleMgr": "BattleMgr",
"../../../mgrs/GSceneMgr": "GSceneMgr",
"../../../mgrs/TimeMgr": "TimeMgr",
"../../../models/MultiPlayerModel": "MultiPlayerModel",
"../../../models/RumorModel": "RumorModel",
"../../../models/UserModel": "UserModel",
"../../uiComSCript/RoleInfoUI": "RoleInfoUI",
"../../uicomponents/Alert": "Alert"
} ],