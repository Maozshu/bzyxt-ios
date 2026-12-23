TeamLeaderCheckPlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0ed11S1+z5P17MBozVx/iei", "TeamLeaderCheckPlayer");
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
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.TeamLeaderCheckPlayer = void 0;
var r = t("../../../scripts/gui/uiComSCript/RoleInfoUI"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/models/MultiPlayerModel"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/models/SwornModel"), h = t("../../../scripts/gui/uicomponents/Alert"), d = t("../../../scripts/models/CopyTeamModel"), u = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.backBtn.active = !1;
};
e.prototype.setBtns = function(t) {
this.setData(t);
this.setBtnsTitle([ 3378, 1459, 1458 ]);
};
e.prototype.onBtn0 = function() {
l.PopUpMgr.removePopUp(this.node);
var t = a.getText("3379").replace(/\[1\]/, this.roleInfo.ohterInfo.name), e = this.roleInfo.ohterInfo.id;
h.default.show(t, [ {
flag: 0,
name: a.getText("332")
}, {
flag: 1,
name: a.getText("333")
} ], function(t) {
0 == t && d.CopyTeamModel.reqKickOutTeam(e);
}.bind(this));
};
e.prototype.onBtn1 = function() {
l.PopUpMgr.removePopUp(this.node);
p.SwornModel.reqApplyFriend(this.roleInfo.ohterInfo.name);
};
e.prototype.onBtn2 = function() {
l.PopUpMgr.removePopUp(this.node);
c.MultiPlayerModel.reqRolePvp(this.roleInfo.ohterInfo.id);
};
return n([ u ], e);
}(r.RoleInfoUI);
o.TeamLeaderCheckPlayer = g;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uiComSCript/RoleInfoUI": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/models/CopyTeamModel": void 0,
"../../../scripts/models/MultiPlayerModel": void 0,
"../../../scripts/models/SwornModel": void 0
} ],