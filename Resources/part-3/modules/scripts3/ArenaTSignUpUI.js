ArenaTSignUpUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6de00WYHAVPq7/7tIM03grT", "ArenaTSignUpUI");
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
o.ArenaTSignUpUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../model3/ArenaTeamModel"), p = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/utils/EvName"), h = t("../../../scripts/gameconfigs/LangMgr"), u = t("../../../scripts/gui/uicomponents/Alert"), d = t("../../mgrs3/WuLinAssemblyMgr"), g = cc._decorator, m = g.ccclass, f = g.property, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.notInTeamNode = null;
e.timeLabel = null;
e.placeLabel = null;
e.btnCreate = null;
e.btnJoin = null;
e.btnInvitation = null;
e.invitationTipIcon = null;
e.inTeamNode = null;
e.btnInfo = null;
e.btnInvite = null;
e.btnReview = null;
e.btnSignUp = null;
e.reviewTipIcon = null;
e.visitNode = null;
return e;
}
e.prototype.isCanSignUp = function() {
var t = c.ArenaTeamModel.getMyWuGongLevel();
return t >= a.getConstByID(403) && t <= a.getConstByID(408);
};
e.prototype.getTimeText = function() {
var t = d.WuLinAssemblyMgr.getCurStateData(1), e = new Date(1e3 * parseInt(t.OpMatchttime)), o = e.getFullYear(), i = e.getMonth() + 1, s = e.getDate();
return h.getText(8966) + "：" + o + "," + i + "," + s + "-" + ((o = (e = new Date(1e3 * parseInt(t.EdMatchtime))).getFullYear()) + ",") + (i = e.getMonth() + 1) + "," + e.getDate();
};
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.timeLabel = this.getPathByNode("timeLabel").getComponent(cc.Label);
this.placeLabel = this.getPathByNode("notInTeamNode/placeLabel").getComponent(cc.Label);
this.visitNode = this.getPathByNode("signFinishNode");
this.addButtonListen(this.btnCreate, this, this.onClickPage, 0);
this.addButtonListen(this.btnJoin, this, this.onClickPage, 1);
this.addButtonListen(this.btnInvitation, this, this.onClickPage, 2);
this.addButtonListen(this.btnInfo, this, this.onClickPage, 3);
this.addButtonListen(this.btnInvite, this, this.onClickPage, 4);
this.addButtonListen(this.btnReview, this, this.onClickPage, 5);
this.addButtonListen(this.btnSignUp, this, this.onClickSignUp);
this.timeLabel.string = this.getTimeText();
this.refresh();
};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(l.EvName.ARENA_T_SHOW_PAGE, this.onChangePage, this);
p.MessageCenter.on(l.EvName.ARENA_T_REFRESH_TEAM_INFO, this.refresh, this);
p.MessageCenter.on(l.EvName.ARENA_T_SHOW_RED_POINT, this.onShowRedTip, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(l.EvName.ARENA_T_SHOW_PAGE, this.onChangePage, this);
p.MessageCenter.off(l.EvName.ARENA_T_REFRESH_TEAM_INFO, this.refresh, this);
p.MessageCenter.off(l.EvName.ARENA_T_SHOW_RED_POINT, this.onShowRedTip, this);
};
e.prototype.onShowRedTip = function() {
this.checkShowRed();
};
e.prototype.checkShowRed = function() {
this.invitationTipIcon.active = c.ArenaTeamModel.checkRedTip(0);
this.reviewTipIcon.active = c.ArenaTeamModel.checkRedTip(1);
};
e.prototype.onChangePage = function(t, e) {
"ArenaTSignUpUI" == e && this.refresh();
};
e.prototype.refresh = function() {
var t = c.ArenaTeamModel.isInTeam(), e = this.btnSignUp.getChildByName("Background");
this.changeSpriteMaterial(e, !c.ArenaTeamModel.isCanApply());
this.notInTeamNode.active = !t;
this.inTeamNode.active = t;
if (t) this.reviewTipIcon.active = !1; else {
var o = this.isCanSignUp();
this.placeLabel.string = o ? h.getText(9692) + c.ArenaTeamModel.getMyPlaceText() : h.getText(6000865);
this.invitationTipIcon.active = !1;
}
this.checkShowRed();
};
e.prototype.onClickPage = function(t) {
if (this.isCanSignUp()) {
var e = t.node.tag1;
2 != e && 5 != e || c.ArenaTeamModel.setRedChecked();
if (d.WuLinAssemblyMgr.checkCurState(1) || 3 == e) {
if ((4 == e || 5 == e) && c.ArenaTeamModel.getTeamInfo().TeamLeaderId != d.WuLinAssemblyMgr.roleUniqueId) {
u.default.show(h.getText(6000224));
return;
}
this.btnInvitation.active ? this.invitationTipIcon.active = !1 : this.btnReview.active && (this.reviewTipIcon.active = !1);
p.MessageCenter.dispatch(l.EvName.ARENA_T_SHOW_PAGE, [ "ArenaCreateTeamUI", "ArenaJoinTeamUI", "ArenaInvitationUI", "ArenaTeamInfoUI", "ArenaInviteUI", "ArenaReviewUI" ][e]);
} else u.default.show(h.getText(6000603));
} else u.default.show(h.getText(6000865));
};
e.prototype.onClickSignUp = function() {
var t = c.ArenaTeamModel.getTeamInfo();
d.WuLinAssemblyMgr.checkCurState(1) ? 0 != d.WuLinAssemblyMgr.getConnectType() ? t.TeamLeaderId == d.WuLinAssemblyMgr.roleUniqueId ? c.ArenaTeamModel.applied ? u.default.show(h.getText(6000614)) : u.default.show(h.getText(6000226), [ {
name: h.getText(332),
flag: 0
}, {
name: h.getText(333),
flag: 1
} ], function(t) {
0 == t && u.default.showPrompt(h.getText(6000228), function() {
c.ArenaTeamModel.reqStartSignUp();
});
}) : u.default.show(h.getText(6000225)) : u.default.show(h.getText(6000607)) : u.default.show(h.getText(6000603));
};
n([ f(cc.Node) ], e.prototype, "notInTeamNode", void 0);
n([ f(cc.Node) ], e.prototype, "btnCreate", void 0);
n([ f(cc.Node) ], e.prototype, "btnJoin", void 0);
n([ f(cc.Node) ], e.prototype, "btnInvitation", void 0);
n([ f(cc.Node) ], e.prototype, "invitationTipIcon", void 0);
n([ f(cc.Node) ], e.prototype, "inTeamNode", void 0);
n([ f(cc.Node) ], e.prototype, "btnInfo", void 0);
n([ f(cc.Node) ], e.prototype, "btnInvite", void 0);
n([ f(cc.Node) ], e.prototype, "btnReview", void 0);
n([ f(cc.Node) ], e.prototype, "btnSignUp", void 0);
n([ f(cc.Node) ], e.prototype, "reviewTipIcon", void 0);
return n([ m ], e);
}(r.UIComponent);
o.ArenaTSignUpUI = y;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/utils/EvName": void 0,
"../../mgrs3/WuLinAssemblyMgr": "WuLinAssemblyMgr",
"../../model3/ArenaTeamModel": "ArenaTeamModel"
} ],