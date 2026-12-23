FriendCellRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8a6f6TSQDtLH65uFpfdozMw", "FriendCellRender");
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
o.FriendCellRender = void 0;
var a = t("../../../gameconfigs/LangMgr"), s = t("../../../mgrs/TimeMgr"), l = t("../../../models/RoleOtherInfo"), c = t("../../../models/SchoolModel"), p = t("../../../models/SwornModel"), h = t("../../../models/vos/RoleBaseInfo"), u = t("../../uicomponents/UIComponent"), f = cc._decorator, d = f.ccclass, g = f.property, m = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameTxt = null;
e.artTxt = null;
e.descTxt = null;
e.timeTxt = null;
e.spFlag = null;
e.curIndex = -1;
e.obj = null;
e.pageType = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameTxt = this.getPathByNode("ItemBg/Label_0").getComponent(cc.Label);
this.artTxt = this.getPathByNode("ItemBg/Label_1").getComponent(cc.Label);
this.descTxt = this.getPathByNode("ItemBg/Label_2").getComponent(cc.Label);
this.timeTxt = this.getPathByNode("ItemBg/Label_3").getComponent(cc.Label);
};
e.prototype.setData = function(t, e, o, i) {
void 0 === o && (o = 0);
void 0 === i && (i = 0);
this.node.active = !0;
this.curIndex = e;
var n = 0;
this.pageType = o;
if (0 == o) {
this.obj = t;
this.nameTxt.string = l.RoleOtherInfo.changeInputWordStr(this.obj.friendName);
this.descTxt.string = h.RoleBaseInfo.getSkillArt(this.obj.friendLevel);
n = parseInt(this.obj.loginTime);
this.obj.seniorSchool > 0 ? this.artTxt.string = a.getSchool(this.obj.friendRace) + "|" + a.getSchool(this.obj.seniorSchool) : this.artTxt.string = a.getSchool(this.obj.friendRace);
this.artTxt.string.length > 5 && (this.artTxt.fontSize = 20);
} else {
this.obj = t[0];
1 == i && this.obj.isMaster && (this.spFlag.active = !0);
var r = t[1];
this.obj.onlineTime && (n = parseInt(this.obj.onlineTime));
this.nameTxt.string = this.obj.ohterNickName;
if (1 == c.SchoolModel.idType) {
this.artTxt.string = a.getText(r);
this.obj && this.obj.hasOwnProperty("noexist") && this.obj.noexist && (this.artTxt.string = "");
} else this.artTxt.string = a.getSchool(this.obj.schoolId);
this.descTxt.string = h.RoleBaseInfo.getSkillArt(this.obj.artLevel);
}
if (0 == n) this.timeTxt.string = ""; else {
var p = s.TimeMgr.getSTimestamp() - n;
if (p <= 864e5) this.timeTxt.string = a.getText("1182"); else if (p > 864e5 && p <= 85536e5) {
var u = Math.floor(p / 864e5);
this.timeTxt.string = a.getText("1183").replace(/\[1\]/, u);
} else this.timeTxt.string = a.getText("1185");
}
};
e.prototype.onSelected = function() {
if (0 == this.pageType) p.SwornModel.reqFriendIdFind(this.obj.friendId); else {
this.obj.isMaster && (this.spFlag.active = !1);
c.SchoolModel.pageType = 4;
c.SchoolModel.removeRoleId = this.obj.roleId;
c.SchoolModel.isPupil = this.obj.isMaster;
c.SchoolModel.reqGetSchoolRoleInfo({
schoolId: h.RoleBaseInfo.school,
otherPlayerId: this.obj.roleId
});
}
};
e.prototype.onRegistration = function() {
0 == this.pageType && p.SwornModel.reqRegistrationPlayer(this.obj.friendId);
};
r([ g(cc.Label) ], e.prototype, "nameTxt", void 0);
r([ g(cc.Label) ], e.prototype, "artTxt", void 0);
r([ g(cc.Label) ], e.prototype, "descTxt", void 0);
r([ g(cc.Label) ], e.prototype, "timeTxt", void 0);
r([ g(cc.Node) ], e.prototype, "spFlag", void 0);
return r([ d ], e);
}(u.UIComponent);
o.FriendCellRender = m;
cc._RF.pop();
}, {
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../mgrs/TimeMgr": "TimeMgr",
"../../../models/RoleOtherInfo": "RoleOtherInfo",
"../../../models/SchoolModel": "SchoolModel",
"../../../models/SwornModel": "SwornModel",
"../../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../uicomponents/UIComponent": "UIComponent"
} ],