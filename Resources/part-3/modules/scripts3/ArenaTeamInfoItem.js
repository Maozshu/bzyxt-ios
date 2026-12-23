ArenaTeamInfoItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "47a86p++G9Mu7FljeGRc0zK", "ArenaTeamInfoItem");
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
o.ArenaTeamInfoItem = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gui/uicomponents/Alert"), p = t("../../model3/ArenaTeamModel"), l = t("../../mgrs3/WuLinAssemblyMgr"), h = t("../../../scripts/gameconfigs/CFMgr"), u = t("../../../scripts/models/SkillTable"), d = t("../../../scripts2/ui/teamSystem/CheckOtherDressUI"), g = cc._decorator, m = g.ccclass, f = g.property, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.place = null;
e.btnLeave = null;
e.btnKickOut = null;
e.memberName = null;
e.skillLabel = null;
e.btnAdjust = null;
e.lfNode = null;
e.leaderIcon = null;
e.selfIcon = null;
e.index = -1;
return e;
}
e.prototype.setSkillTexts = function(t) {
for (var e = JSON.parse(t), o = "", i = 0; i < e.length; i++) {
var s = h.getItem(e[i], "skill");
o += u.SkillTable.getSkillTypeDes(s.Type) + ": " + a.getText(s.Name);
i != e.length - 1 && (o += "\r\n");
}
this.skillLabel.string = o;
};
e.prototype.onClickLeave = function() {
c.default.showPrompt(a.getText(3377), function() {
p.ArenaTeamModel.reqLeave();
});
};
e.prototype.onClickAdjust = function() {
l.WuLinAssemblyMgr.reqGetAdjustData();
};
e.prototype.onClickKickOut = function() {
var t = this.data.TeamMembers[this.index];
cc.js.isEmptyObject(t) ? cc.log("这个人已经不在了哦！") : c.default.showPrompt(a.getText(6000234), function() {
p.ArenaTeamModel.reqKickMember(t.UniqueId);
});
};
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.place = this.getPathByNode("place").getComponent(cc.Label);
this.memberName = this.getPathByNode("memberName").getComponent(cc.Label);
this.skillLabel = this.getPathByNode("skills").getComponent(cc.Label);
this.lfNode = this.getPathByNode("RoleDressUI");
this.leaderIcon = this.getPathByNode("leader");
this.selfIcon = this.getPathByNode("self");
this.addButtonListen(this.btnLeave, this, this.onClickLeave);
this.addButtonListen(this.btnAdjust, this, this.onClickAdjust);
this.addButtonListen(this.btnKickOut, this, this.onClickKickOut);
this.lfNode.addComponent(d.CheckOtherDressUI);
};
e.prototype.start = function() {
var t = this.index, e = p.ArenaTeamModel.applied;
this.place.string = p.ArenaTeamModel.getPlaceTextByPos(t);
var o = this.data, i = o.TeamMembers[t], s = i.UniqueId == l.WuLinAssemblyMgr.roleUniqueId, n = l.WuLinAssemblyMgr.roleUniqueId == o.TeamLeaderId;
this.btnLeave.active = s && !e;
this.btnKickOut.active = n && !s && !e;
this.memberName.string = i.FullName;
this.setSkillTexts(i.Adjust);
this.btnAdjust.active = 1 == l.WuLinAssemblyMgr.getConnectType() && s && p.ArenaTeamModel.applied;
this.lfNode.getComponent(d.CheckOtherDressUI).setDressData(JSON.parse(i.LookFace));
this.leaderIcon.active = i.UniqueId == o.TeamLeaderId;
this.selfIcon.active = s;
};
e.prototype.setData = function(t, e) {
this.data = t;
this.index = e;
};
n([ f(cc.Node) ], e.prototype, "btnLeave", void 0);
n([ f(cc.Node) ], e.prototype, "btnKickOut", void 0);
n([ f(cc.Node) ], e.prototype, "btnAdjust", void 0);
return n([ m ], e);
}(r.UIComponent);
o.ArenaTeamInfoItem = y;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../../scripts2/ui/teamSystem/CheckOtherDressUI": void 0,
"../../mgrs3/WuLinAssemblyMgr": "WuLinAssemblyMgr",
"../../model3/ArenaTeamModel": "ArenaTeamModel"
} ],