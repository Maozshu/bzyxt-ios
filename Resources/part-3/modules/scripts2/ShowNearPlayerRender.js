ShowNearPlayerRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9ce38Dpx2hBDrSJr3fy+Smn", "ShowNearPlayerRender");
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
o.ShowNearPlayerRender = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/models/SwornModel"), p = t("../../../scripts/models/RoleOtherInfo"), h = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._data = {};
e.roleName = null;
e.schoolName = null;
e.lvName = null;
e.teamName = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.roleName = this.getPathByNode("label1").getComponent(cc.Label);
this.schoolName = this.getPathByNode("label2").getComponent(cc.Label);
this.lvName = this.getPathByNode("label3").getComponent(cc.Label);
this.teamName = this.getPathByNode("label4").getComponent(cc.Label);
this.addButtonListen(this.node, this, this.onTapEvent);
};
e.prototype.onTapEvent = function() {
var t = this._data.sceneRoleInfo.roleID;
this._data.sceneRoleInfo.TeamId > 0 ? l.SwornModel.reqFindTeamPlayer(t, 5) : l.SwornModel.reqFindTeamPlayer(t, 3);
};
e.prototype.dataChanged = function(t) {
this._data = t;
var e = this._data.sceneRoleInfo;
this.roleName.string = p.RoleOtherInfo.changeInputWordStr(e.roleName);
var o = e.roleSkillLevel > 0 ? e.roleSkillLevel : 1, i = c.getItem(o, "level");
this.lvName.string = i ? a.getText(i.abbreviation) : "";
this.teamName.string = a.getText(e.TeamId > 0 ? 3370 : 3371);
e.hasOwnProperty("SeniorSchool") && e.SeniorSchool > 0 ? this.schoolName.string = a.getSchool(e.roleSchool) + "|" + a.getSchool(e.SeniorSchool) : this.schoolName.string = a.getSchool(e.roleSchool);
};
return n([ h ], e);
}(r.UIComponent);
o.ShowNearPlayerRender = d;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SwornModel": void 0
} ],