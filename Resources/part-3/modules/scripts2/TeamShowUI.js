TeamShowUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0fb83gsT7JGBa4dgbX/bDPm", "TeamShowUI");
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
o.TeamShowUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/CopyTeamModel"), c = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/mgrs/LayerMgr"), h = t("../../../scripts/gui/uicomponents/Alert"), d = t("../../../scripts/gameconfigs/LangMgr"), u = t("../../../scripts/gameconfigs/CFMgr"), g = t("../../../scripts/core/events/MessageCenter"), f = t("../../../scripts/utils/EvName"), m = t("../../../scripts/models/vos/RoleBaseInfo"), v = t("../../../scripts/models/SwornModel"), y = t("../../../scripts/mgrs/GSceneMgr"), I = t("../../../scripts/models/UserModel"), b = t("../../../scripts/models/RoleOtherInfo"), C = cc._decorator.ccclass, _ = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "fuben/myteam";
e.allBtn = [];
e.teamPlayerAy = [];
e.playerReadyState = [];
e.teamNodeAy = [];
e.createBtn = null;
e.createTeamLayer = null;
e.teamLayer = null;
e.startBtn = null;
e.memberNodeMap = {};
e.nameAy = [];
e.schoolAy = [];
e.tip = null;
e.teamRoleMap = {};
e.LabelArray = [];
e.roleMapLabel = {};
e.roleBoatList = [];
e.boatArray = [];
e.cont = 0;
e.btPox = [];
e.state = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.cont = 0;
this.state = !1;
this.createBtn = this.getPathByNode("frame0/frame2");
this.createTeamLayer = this.getPathByNode("frame0");
this.teamLayer = this.getPathByNode("frame1");
this.startBtn = this.getPathByNode("frame1/toggle");
this.tip = this.getPathByNode("frame1/b2/tip");
this.addButtonListen(this.createBtn, this, this.onCreateTeamEvent);
this.startBtn.on("click", this.onStartReadyCallBack, this);
for (var e = 0; e < 5; e++) {
var o = this.getPathByNode("frame1/b" + Math.ceil(e + 1));
this.addButtonListen(o, this, this.onSelectCallEvent, e);
this.allBtn.push(o);
this.btPox.push(o.position);
}
for (var i = 1; i < 5; i++) {
var s = this.getPathByNode("frame1/player" + i + "/sprite" + i);
this.addButtonListen(s, this, this.onClickRoleCallEvent.bind(this), i - 1);
this.teamPlayerAy.push(s);
var n = this.getPathByNode("frame1/player" + i + "/team" + i);
this.playerReadyState.push(n);
var r = this.getPathByNode("frame1/player" + i);
this.teamNodeAy.push(r);
var a = this.getPathByNode("frame1/player" + i + "/name" + i), c = this.getPathByNode("frame1/player" + i + "/school" + i);
this.nameAy.push(a);
this.schoolAy.push(c);
var l = this.getPathByNode("frame1/player" + i + "/Label" + i);
this.LabelArray.push(l.getComponent(cc.Label));
var p = this.getPathByNode("frame1/player" + i + "/boat" + i);
this.addButtonListen(p, this, this.showBoatUIEvent.bind(this), i - 1);
this.roleBoatList.push(p);
}
};
e.prototype.setData = function() {
this.showTeamMemberSlot();
this.onApply();
};
e.prototype.onClickRoleCallEvent = function(t) {
var e = t.node.tag1, o = a.CopyTeamModel.myTeamAy, i = a.CopyTeamModel.teamBrief, s = m.RoleBaseInfo.roleID, n = o[e].RoleId;
n != s && v.SwornModel.reqFindTeamPlayer(n, i.TeamLeaderId != s ? 6 : 4);
};
e.prototype.showTeamMemberSlot = function() {
var t = a.CopyTeamModel.teamBrief;
if (t.hasOwnProperty("TeamId")) {
this.createTeamLayer.active = !1;
this.teamLayer.active = !0;
this.setReadBtn();
var e = t.TeamLeaderId, o = m.RoleBaseInfo.roleID;
if (e != o) {
this.allBtn[0].active = !1;
this.allBtn[1].active = !1;
this.allBtn[2].active = !1;
} else {
this.allBtn[0].active = !0;
this.allBtn[1].active = !0;
this.allBtn[2].active = !0;
}
this.showAllTeamMem();
this.hideBtn(e == o);
} else {
this.createTeamLayer.active = !0;
this.teamLayer.active = !1;
for (var i = 0; i < 4; i++) this.teamPlayerAy[i].removeAllChildren();
}
};
e.prototype.hideBtn = function(t) {
var e = y.GSceneMgr.getCurSceneID();
if (u.getCopyMap(e)) {
this.allBtn[0].active = t;
this.allBtn[1].active = !1;
this.allBtn[2].active = !1;
this.allBtn[3].active = !0;
this.allBtn[4].active = !1;
this.startBtn.active = !1;
}
};
e.prototype.onSelectCallEvent = function(t) {
switch (t.node.tag1) {
case 0:
c.default.prefabs.load("mpbattleui/mpteam", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
l.PopUpMgr.addPopUp(o, p.LayerMgr.popUpLayer);
});
break;

case 1:
c.default.prefabs.load("fuben/shenqing", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
l.PopUpMgr.addPopUp(o, p.LayerMgr.popUpLayer, 1, !0);
o.addComponent("ApplyListUI");
});
break;

case 2:
c.default.prefabs.load("fuben/TeamWord", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
l.PopUpMgr.addPopUp(o, p.LayerMgr.popUpLayer);
o.addComponent("TeamDeclarationUI");
});
break;

case 3:
c.default.prefabs.load("fuben/chat", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
l.PopUpMgr.addPopUp(o, p.LayerMgr.popUpLayer);
o.getComponent("TeamChatUI").setData(2);
});
break;

case 4:
h.default.show(d.getText("3377"), [ {
flag: 0,
name: d.getText("332")
}, {
flag: 1,
name: d.getText("333")
} ], function(t) {
0 == t && a.CopyTeamModel.reqLeaveTeam();
}.bind(this));
}
};
e.prototype.showAllTeamMem = function() {
if (cc.isValid(this.node, !0)) {
for (var t = 0; t < this.teamNodeAy.length; ++t) this.teamNodeAy[t].active = !1;
this.memberNodeMap = {};
this.teamRoleMap = {};
this.roleMapLabel = {};
this.boatArray = [];
for (var e = 0; e < 4; e++) this.teamPlayerAy[e].removeAllChildren();
this.cont = 0;
}
};
e.prototype.onCreateTeamEvent = function() {
a.CopyTeamModel.reqCreateTeam();
};
e.prototype.onTeamStateCallBack = function() {
this.showTeamMemberSlot();
};
e.prototype.onStartReadyCallBack = function(t) {
t.isChecked = !t.isChecked;
a.CopyTeamModel.reqReadyTem();
};
e.prototype.onTeamReadyCallBack = function() {
this.setReadBtn();
};
e.prototype.setReadBtn = function() {
this.startBtn.getComponent(cc.Toggle).isChecked = a.CopyTeamModel.getRoleReadyState();
};
e.prototype.onTeamChangeCallBack = function(t, e) {
var o = a.CopyTeamModel.myTeamAy;
switch (parseInt(e.UpdateType)) {
case 1:
this.cont += 1;
var i = o.length - 1;
this.teamNodeAy[i].active = !0;
this.nameAy[i].getComponent(cc.Label).string = b.RoleOtherInfo.changeInputWordStr(e.TeamMember.RoleName);
var s = d.getSchool(e.TeamMember.MemberExtendData.roleSchool), n = e.TeamMember.MemberExtendData.roleSkillLevel > 0 ? e.TeamMember.MemberExtendData.roleSkillLevel : 1, r = u.getItem(n, "level"), c = e.TeamMember.MemberExtendData.SeniorSchool, l = c > 0 ? "[" + d.getSchool(c) + "]" : "";
this.schoolAy[i].getComponent(cc.Label).string = "[" + s + "]" + l + d.getText(r.abbreviation);
this.memberNodeMap[o[i].RoleId] = {
root: this.playerReadyState[i],
role: this.teamPlayerAy[i]
};
var p = I.UserModel.getTeamFormationAvatar(), h = p.getComponent("TeamPeople");
h.setPlayerOnlineState(e);
h.refreshLook(a.CopyTeamModel.getRoleMembersData(e.TeamMember.MemberExtendData, "", e.TeamMember.RoleId));
this.teamPlayerAy[i].addChild(p);
this.teamRoleMap[o[i].RoleId] = p;
this.roleMapLabel[o[i].RoleId] = this.LabelArray[i];
if (e.TeamMember.hasOwnProperty("RoleBoatId") && e.TeamMember.RoleBoatId) {
this.setColorSpriteFrame(this.roleBoatList[i], "npcs/" + e.TeamMember.RoleBoatId.toString());
this.boatArray.push(e.TeamMember.RoleBoatId);
} else this.roleBoatList[i].active = !1;
break;

case 2:
case 5:
case 7:
case 10:
case 11:
this.showAllTeamMem();
break;

case 3:
case 4:
case 8:
case 13:
if (e.TeamMember.hasOwnProperty("RoleId")) {
var g = e.TeamMember.RoleId;
if (this.teamRoleMap.hasOwnProperty(g)) {
var f = a.CopyTeamModel.getTeamMembersMapInfo(g);
this.teamRoleMap[g].getComponent("TeamPeople").setPlayerOnlineState(f);
this.setOtherReadyState(g);
}
}
this.setReadBtn();
break;

case 6:
this.showAllTeamMem();
var v = m.RoleBaseInfo.roleID;
if (e.TeamMember.RoleId == v) {
this.allBtn[0].active = !0;
this.allBtn[1].active = !0;
this.allBtn[2].active = !0;
this.allBtn[3].active = !0;
this.hideBtn(e.TeamMember.RoleId == v);
}
a.CopyTeamModel.teamBrief.TeamLeaderId = e.TeamMember.RoleId;
}
};
e.prototype.setTeamRoleInfo = function(t, e) {
if (a.CopyTeamModel.teamBrief.hasOwnProperty("TeamId")) {
var o = t[e];
this.teamNodeAy[e].active = !0;
this.nameAy[e].getComponent(cc.Label).string = b.RoleOtherInfo.changeInputWordStr(o.RoleName);
var i = Math.max(o.MemberExtendData.roleSkillLevel, 1), s = u.getItem(i, "level"), n = d.getSchool(o.MemberExtendData.roleSchool), r = o.MemberExtendData.SeniorSchool > 0 ? "[" + d.getSchool(o.MemberExtendData.SeniorSchool) + "]" : "";
this.schoolAy[e].getComponent(cc.Label).string = "[" + n + "]" + r + d.getText(s.abbreviation);
this.memberNodeMap[t[e].RoleId] = {
root: this.playerReadyState[e],
role: this.teamPlayerAy[e]
};
var c = I.UserModel.getTeamFormationAvatar();
if (c) {
var l = c.getComponent("TeamPeople");
l.setPlayerOnlineState(o);
l.refreshLook(a.CopyTeamModel.getRoleMembersData(o.MemberExtendData, "", o.RoleId));
this.teamPlayerAy[e].addChild(c);
this.teamRoleMap[o.RoleId] = c;
this.roleMapLabel[o.RoleId] = this.LabelArray[e];
this.setOtherReadyState(o.RoleId);
if (o.hasOwnProperty("RoleBoatId") && o.RoleBoatId) {
this.setColorSpriteFrame(this.roleBoatList[e], "npcs/" + o.RoleBoatId.toString());
this.boatArray.push(o.RoleBoatId);
} else this.roleBoatList[e].active = !1;
}
}
};
e.prototype.update = function() {
if (!this.state) {
var t = a.CopyTeamModel.myTeamAy;
if (this.cont != t.length && 0 != t.length) {
this.setTeamRoleInfo(t, this.cont);
this.cont += 1;
}
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.state = !0;
};
e.prototype.setOtherReadyState = function(t) {
var e = a.CopyTeamModel.getTeamMembersMapInfo(t), o = "";
1 == e.Ready && 1 == e.Online ? o = d.getText(3383) : 0 == e.Online && (o = d.getText(3384));
this.roleMapLabel[t].string = o;
};
e.prototype.onApply = function() {
this.tip.active = a.CopyTeamModel.isTipApply;
};
e.prototype.addEventListeners = function() {
g.MessageCenter.on(f.EvName.TEAM_STATE_EVENT, this.onTeamStateCallBack, this);
g.MessageCenter.on(f.EvName.TEAM_READY_EVENT, this.onTeamReadyCallBack, this);
g.MessageCenter.on(f.EvName.TEAM_CHANGE_EVENT, this.onTeamChangeCallBack, this);
g.MessageCenter.on(f.EvName.TEAM_APPLY_EVENT, this.onApply, this);
g.MessageCenter.on(f.EvName.FINDS_TEAM_MEMBER_INFO, this.findFriendCallBack, this);
g.MessageCenter.on(f.EvName.CLOSE_TEAM_UI_EVENT, this.closeCallBack, this);
};
e.prototype.removeEventListeners = function() {
g.MessageCenter.off(f.EvName.TEAM_STATE_EVENT, this.onTeamStateCallBack, this);
g.MessageCenter.off(f.EvName.TEAM_READY_EVENT, this.onTeamReadyCallBack, this);
g.MessageCenter.off(f.EvName.TEAM_CHANGE_EVENT, this.onTeamChangeCallBack, this);
g.MessageCenter.off(f.EvName.TEAM_APPLY_EVENT, this.onApply, this);
g.MessageCenter.off(f.EvName.FINDS_TEAM_MEMBER_INFO, this.findFriendCallBack, this);
g.MessageCenter.off(f.EvName.CLOSE_TEAM_UI_EVENT, this.closeCallBack, this);
};
e.prototype.closeCallBack = function() {
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.findFriendCallBack = function(t, e) {
var o = e.obj, i = e.type;
1 == o.eRet && c.default.prefabs.load("comUI/RoleInfoUI", cc.Prefab, function(t, e) {
var s = cc.instantiate(e);
l.PopUpMgr.addPopUp(s, p.LayerMgr.popUpLayer, 1, !0);
4 == i ? s.addComponent("TeamLeaderCheckPlayer").setBtns(o, i) : s.addComponent("TeamMemberCheckRole").setBtns(o, i);
});
};
e.prototype.showBoatUIEvent = function(t) {
var e = t.node.tag1;
cc.log("-----------" + e);
var o = this;
c.default.prefabs.load("fuben/BoatInfoUI", cc.Prefab, function(t, i) {
var s = cc.instantiate(i);
l.PopUpMgr.addPopUp(s, p.LayerMgr.popUpLayer, 1, !0);
s.addComponent("BoatInfoUI").setBoatData(o.boatArray[e]);
});
};
return n([ C ], e);
}(r.UIComponent);
o.TeamShowUI = _;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/CopyTeamModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SwornModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],