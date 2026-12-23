TeamShowPlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "93739eFv99FBot1uMMseveY", "TeamShowPlayer");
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
o.TeamShowPlayer = void 0;
var r = t("../../../scripts/gui/uiComSCript/RoleInfoUI"), a = t("../../../scripts/models/MultiPlayerModel"), c = t("../../../scripts/models/SwornModel"), l = t("../../../scripts/models/CopyTeamModel"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.curType = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
};
e.prototype.setNewDatas = function(e, o, i) {
t.prototype.setData.call(this, e, o);
this.curType = i;
};
e.prototype.onBtn0 = function() {
p.PopUpMgr.removePopUp(this.node);
0 == this.curType ? l.CopyTeamModel.reqTeamInvite(this.roleInfo.ohterInfo.id) : c.SwornModel.reqApplyFriend(this.roleInfo.ohterInfo.name);
};
e.prototype.onBtn1 = function() {
p.PopUpMgr.removePopUp(this.node);
0 == this.curType ? c.SwornModel.reqApplyFriend(this.roleInfo.ohterInfo.name) : a.MultiPlayerModel.reqRolePvp(this.roleInfo.ohterInfo.id);
};
e.prototype.onBtn2 = function() {
p.PopUpMgr.removePopUp(this.node);
a.MultiPlayerModel.reqRolePvp(this.roleInfo.ohterInfo.id);
};
return n([ h ], e);
}(r.RoleInfoUI);
o.TeamShowPlayer = d;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uiComSCript/RoleInfoUI": void 0,
"../../../scripts/models/CopyTeamModel": void 0,
"../../../scripts/models/MultiPlayerModel": void 0,
"../../../scripts/models/SwornModel": void 0
} ],