SchoolApprentice: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7f46fTIEGZON689jO1Tej+i", "SchoolApprentice");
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
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/models/SchoolModel"), h = t("../../../scripts/net/HttpConst"), d = t("../../../scripts/gui/uicomponents/UIComponent"), u = t("../../../scripts/gui/uicomponents/Alert"), g = t("../../../scripts/gui/uicomponents/UISuperLayout"), f = t("../../../scripts/models/vos/RoleBaseInfo"), m = t("../../../scripts/models/WorldChatModel"), v = t("../../../scripts/models/RankModel"), y = t("../../../scripts/models/RoleOtherInfo"), I = cc._decorator.ccclass, b = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "menpai/SchoolApprentice";
e.titleLb = null;
e.icon = null;
e.pageTitle = null;
e.page1 = null;
e.page2 = null;
e.page1Label10 = null;
e.frame2Title = null;
e.editBoxLb = null;
e.itemTemp = null;
e.content = null;
e.spFlag = null;
e.layout = null;
e.pageBtns = [];
e.pageItems = [];
e.selectIdx = 0;
e.listDatas = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.titleLb = this.getPathByNode("BG/TitleBg/TitleLabel");
this.icon = this.getPathByNode("BG/TitleBg/Icon");
var e = this.getPathByNode("BG/B_explain");
this.addButtonListen(e, this, this.onTips);
var o = this.getPathByNode("UINode/BackBtn");
this.addButtonListen(o, this, this.onBack);
this.pageTitle = this.getPathByNode("BG/frame1/topBg/Label");
this.page1 = this.getPathByNode("BG/frame1/Page1");
this.page2 = this.getPathByNode("BG/frame1/Page2");
this.page1Label10 = this.getPathByNode("BG/frame1/Page1/label10");
this.frame2Title = this.getPathByNode("BG/frame2/title_frame_1/title1");
this.itemTemp = this.getPathByNode("BG/frame2/scrollview/Item");
this.itemTemp.removeFromParent(!1);
this.editBoxLb = this.getPathByNode("BG/frame1/Page1/EditBox");
var i = this.getPathByNode("BG/frame1/Page1/button1");
this.addButtonListen(i, this, this.onRegister);
for (var s = 1; s < 4; s++) {
var n = this.getPathByNode("BG/frame1/button" + s);
3 == s && (this.spFlag = n.getChildByName("spFlag"));
this.addButtonListen(n, this, this.onPage, s - 1, 300);
this.pageBtns.push(n);
var r = this.getPathByNode("BG/frame1/Page2/Item" + s);
this.pageItems.push(r);
}
this.content = this.getPathByNode("BG/frame2/scrollview/view/content");
this.layout = this.content.getComponent(g.default);
var a = new cc.Component.EventHandler();
a.target = this.node;
a.component = "SchoolApprentice";
a.handler = "onRefreshEvent";
this.layout.refreshItemEvents.push(a);
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(h.HttpConst.GET_SCHOOL_MASTER_LIST, this.onSchoolMasterList, this);
c.MessageCenter.on(h.HttpConst.GET_SCHOOL_PUPIL_LIST, this.onSchoolPupilList, this);
c.MessageCenter.on(h.HttpConst.GET_APPLY_LIST, this.onApplyList, this);
c.MessageCenter.on(h.HttpConst.REGISTER_PUPIL, this.onRegisterPupil, this);
c.MessageCenter.on(h.HttpConst.REGISTER_MASTER, this.onRegisterMaster, this);
c.MessageCenter.on(h.HttpConst.CANCEL_APPLY, this.onCancelApply, this);
c.MessageCenter.on(h.HttpConst.CONFIRM_APPLY, this.onConfirmApply, this);
c.MessageCenter.on(h.HttpConst.GET_MASTER_PUPIL_LIST, this.onGetMasterPupilList, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(h.HttpConst.GET_SCHOOL_MASTER_LIST, this.onSchoolMasterList, this);
c.MessageCenter.off(h.HttpConst.GET_SCHOOL_PUPIL_LIST, this.onSchoolPupilList, this);
c.MessageCenter.off(h.HttpConst.GET_APPLY_LIST, this.onApplyList, this);
c.MessageCenter.off(h.HttpConst.REGISTER_PUPIL, this.onRegisterPupil, this);
c.MessageCenter.off(h.HttpConst.REGISTER_MASTER, this.onRegisterMaster, this);
c.MessageCenter.off(h.HttpConst.CANCEL_APPLY, this.onCancelApply, this);
c.MessageCenter.off(h.HttpConst.CONFIRM_APPLY, this.onConfirmApply, this);
c.MessageCenter.off(h.HttpConst.GET_MASTER_PUPIL_LIST, this.onGetMasterPupilList, this);
};
e.prototype.start = function() {
p.SchoolModel.menpaiSchool = this.data.school;
p.SchoolModel.reqGetSchoolMasterList(this.data.school);
this.setSpriteFrame(this.icon, "ui/menpai/sect_" + this.data.school);
this.pageTitle.getComponent(cc.Label).string = r.getText(6264);
this.pageBtns[0].getChildByName("Background").active = !0;
this.page1.active = !0;
this.page1Label10.getComponent(cc.Label).string = r.getText(6271);
1 == p.SchoolModel.isSchoolNotice && (this.spFlag.active = !0);
};
e.prototype.onSchoolMasterList = function(t, e) {
this.listDatas = [];
this.frame2Title.getComponent(cc.Label).string = r.getText(7077);
1 == e.eRet ? this.listDatas = e.masterList : e.eRet;
e.hasOwnProperty("idType") && (p.SchoolModel.idType = e.idType);
this.layout.total(this.listDatas.length);
};
e.prototype.onSchoolPupilList = function(t, e) {
this.listDatas = [];
this.frame2Title.getComponent(cc.Label).string = r.getText(7078);
1 == e.eRet ? this.listDatas = e.pupilList : e.eRet;
e.hasOwnProperty("idType") && (p.SchoolModel.idType = e.idType);
this.layout.total(this.listDatas.length);
};
e.prototype.onApplyList = function(t, e) {
p.SchoolModel.reqGetMasterPupilList();
this.listDatas = [];
1 == e.eRet ? this.listDatas = e.roleList : e.eRet;
e.hasOwnProperty("idType") && (p.SchoolModel.idType = e.idType);
e.hasOwnProperty("isMaster") && (p.SchoolModel.idType = e.isMaster ? 2 : 1);
this.layout.total(this.listDatas.length);
};
e.prototype.onRefreshEvent = function(t, e) {
var o = this.listDatas[e];
if (o) {
var i = t.getChildByName("name"), s = t.getChildByName("des"), n = t.getChildByName("button"), r = "", a = "";
o.hasOwnProperty("masterName") && (r = o.masterName);
o.hasOwnProperty("pupilName") && (r = o.pupilName);
o.hasOwnProperty("nickName") && (r = o.nickName);
o.hasOwnProperty("declaration") && (a = o.declaration);
i.getComponent(cc.Label).string = y.RoleOtherInfo.changeInputWordStr(r);
s.getComponent(cc.Label).string = a;
this.addButtonListen(n, this, this.onLookEv, e);
}
};
e.prototype.onRegisterPupil = function(t, e) {
if (1 == e.eRet) {
u.default.show(r.getText(6256));
p.SchoolModel.reqGetSchoolMasterList(this.data.school);
} else if (99 == e.eRet) u.default.show(r.getText("480")); else {
var o = {
4: 6262,
5: 6257,
6: 6257,
7: 6257,
8: 6257,
10: 8940
};
o[e.eRet] && u.default.show(r.getText(o[e.eRet]));
}
};
e.prototype.onRegisterMaster = function(t, e) {
if (1 == e.eRet) {
u.default.show(r.getText(6273));
p.SchoolModel.reqGetSchoolPupilList(this.data.school);
} else if (99 == e.eRet) u.default.show(r.getText("480")); else {
var o = {
5: 6287,
6: 6274,
7: 6274,
8: 6286,
11: 6293
};
o[e.eRet] && u.default.show(r.getText(o[e.eRet]));
}
};
e.prototype.onCancelApply = function(t, e) {
switch (e.eRet) {
case 1:
break;

case 6:
u.default.show(r.getText(3421));
break;

default:
u.default.show(r.getText(6306));
}
p.SchoolModel.reqGetApplyList();
};
e.prototype.onConfirmApply = function(t, e) {
if (1 == e.eRet) ; else {
var o;
(o = 1 == p.SchoolModel.idType ? {
6: 3421,
7: 6280,
9: 6282,
11: 8940,
12: 6289,
13: 3421,
14: 8940,
20: 3421,
22: 6280,
23: 6282
} : {
5: 6287,
6: 3421,
7: 6295,
9: 6293,
11: 8940,
12: 6289,
13: 3421,
14: 8940,
16: 8940,
20: 3421,
22: 6295,
23: 6293
})[e.eRet] ? u.default.show(r.getText(o[e.eRet])) : u.default.show(r.getText(6306));
}
p.SchoolModel.reqGetApplyList();
};
e.prototype.onGetMasterPupilList = function(t, e) {
switch (e.eRet) {
case 1:
for (var o = 0; o < this.pageItems.length; o++) {
var i = this.pageItems[o];
i && (i.active = !1);
}
var s = 0;
for (var n in e.roleList) if (parseInt(n) != f.RoleBaseInfo.roleID) {
var a = e.roleList[n];
if (a) {
if (1 == p.SchoolModel.idType && a.isMaster) {
this.showRoleItem(a, s);
s++;
break;
}
if (2 == p.SchoolModel.idType) {
this.showRoleItem(a, s);
s++;
}
}
}
0 == s ? this.pageTitle.getComponent(cc.Label).string = r.getText(6306) : 1 == p.SchoolModel.idType ? this.pageTitle.getComponent(cc.Label).string = r.getText(8810) : 2 == p.SchoolModel.idType && (this.pageTitle.getComponent(cc.Label).string = r.getText(8809));
}
};
e.prototype.showRoleItem = function(t, e) {
var o = this.pageItems[e];
o.active = !0;
var i = o.getChildByName("name1");
t.hasOwnProperty("ohterNickName") && (i.getComponent(cc.Label).string = t.ohterNickName);
o.getChildByName("name2").getComponent(cc.Label).string = r.getSchool(t.schoolId);
var s = o.getChildByName("name3"), n = a.getItem(t.artLevel, "level");
n && (s.getComponent(cc.Label).string = r.getText(n.SkillEvaluate));
this.addButtonListen(o, this, this.onLookClick, t.roleId);
};
e.prototype.onLookClick = function(t) {
var e = t.node.tag1;
v.RankModel.reqRankLook(e, 1);
};
e.prototype.onRegister = function() {
var t = this.editBoxLb.getComponent(cc.EditBox).string;
t = m.WorldChatModel.removeBlockStringFunc(t);
t = a.filterWords(t);
0 == this.selectIdx ? p.SchoolModel.reqRegisterPupil({
schoolId: this.data.school,
declaration: t
}) : p.SchoolModel.reqRegisterMaster({
schoolId: this.data.school,
declaration: t
});
this.editBoxLb.getComponent(cc.EditBox).string = "";
};
e.prototype.onLookEv = function(t) {
var e = t.node.tag1, o = this.listDatas[e];
if (o) if (o.hasOwnProperty("masterId")) {
p.SchoolModel.pageType = 1;
p.SchoolModel.reqGetSchoolMaster({
schoolId: this.data.school,
masterId: o.masterId
});
} else if (o.hasOwnProperty("pupilId")) {
p.SchoolModel.pageType = 2;
p.SchoolModel.reqGetSchoolPupil({
schoolId: this.data.school,
pupilId: o.pupilId
});
} else if (o.hasOwnProperty("roleId")) {
p.SchoolModel.pageType = 3;
p.SchoolModel.reqGetApplyInfo({
schoolId: this.data.school,
otherPlayerId: o.roleId
});
}
};
e.prototype.onBack = function() {
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.onTips = function() {
u.default.show(r.getText(8152));
};
e.prototype.onPage = function(t) {
var e = t.node.tag1;
if (this.selectIdx != e) {
this.pageBtns[this.selectIdx].getChildByName("Background").active = !1;
this.selectIdx = e;
this.pageBtns[this.selectIdx].getChildByName("Background").active = !0;
this.editBoxLb.getComponent(cc.EditBox).string = "";
if (0 == e) {
p.SchoolModel.reqGetSchoolMasterList(this.data.school);
this.page1.active = !0;
this.page2.active = !1;
this.page1Label10.getComponent(cc.Label).string = r.getText(6271);
this.pageTitle.getComponent(cc.Label).string = r.getText(6264);
} else if (1 == e) {
p.SchoolModel.reqGetSchoolPupilList(this.data.school);
this.page1.active = !0;
this.page2.active = !1;
this.page1Label10.getComponent(cc.Label).string = r.getText(6272);
this.pageTitle.getComponent(cc.Label).string = r.getText(6265);
} else {
p.SchoolModel.reqGetApplyList();
this.page1.active = !1;
this.page2.active = !0;
this.spFlag.active = !1;
p.SchoolModel.isSchoolNotice = 0;
1 == p.SchoolModel.idType ? this.pageTitle.getComponent(cc.Label).string = "" : 2 == p.SchoolModel.idType && (this.pageTitle.getComponent(cc.Label).string = "");
this.frame2Title.getComponent(cc.Label).string = r.getText(6263);
}
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemTemp.destroy();
};
return n([ I ], e);
}(d.UIComponent);
o.default = b;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../scripts/models/RankModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SchoolModel": void 0,
"../../../scripts/models/WorldChatModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/net/HttpConst": void 0
} ],