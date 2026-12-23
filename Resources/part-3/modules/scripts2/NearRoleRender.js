NearRoleRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "018c1hhFehHT63ygd3p3UL9", "NearRoleRender");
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
o.NearRoleRender = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/models/SwornModel"), p = t("../../../scripts/models/RoleOtherInfo"), h = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._data = {};
e.roleName = null;
e.schoolName = null;
e.lvName = null;
e.isFriend = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.roleName = this.getPathByNode("label1");
this.schoolName = this.getPathByNode("label2");
this.lvName = this.getPathByNode("label3");
this.isFriend = this.getPathByNode("friend");
this.addButtonListen(this.node, this, this.onSelectCallBack);
};
e.prototype.onSelectCallBack = function() {
l.SwornModel.reqFriendIdFind(this._data.sceneRoleInfo.roleID);
};
e.prototype.dataChanged = function(t) {
console.log(t);
this._data = t;
var e = this._data.sceneRoleInfo;
this.roleName.getComponent(cc.Label).string = p.RoleOtherInfo.changeInputWordStr(e.roleName);
this.schoolName.getComponent(cc.Label).string = r.getSchool(e.roleSchool);
var o = e.roleSkillLevel > 0 ? e.roleSkillLevel : 1, i = a.getItem(o, "level");
this.lvName.getComponent(cc.Label).string = i ? r.getText(i.abbreviation) : "";
this.isFriend.active = t.isFriend;
if (e.SeniorSchool > 0) {
this.schoolName.getComponent(cc.Label).string = r.getSchool(e.roleSchool) + "|" + r.getSchool(e.SeniorSchool);
this.schoolName.getComponent(cc.Label).fontSize = 20;
}
};
return n([ h ], e);
}(c.UIComponent);
o.NearRoleRender = d;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SwornModel": void 0
} ],