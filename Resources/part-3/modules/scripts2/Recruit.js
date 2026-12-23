Recruit: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1dc64xfa/9Ia7fYYBk5eoeQ", "Recruit");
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
o.Recruit = void 0;
var r = t("../../../scripts/gui/uicomponents/Alert"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/core/events/MessageCenter"), h = t("../../../scripts/net/HttpConst"), d = t("../../../scripts/models/RecruitModel"), u = t("../../../scripts/models/vos/RoleBaseInfo"), g = t("../../../scripts/core/ui/mgrs/PopUpMgr"), f = t("../../../scripts/utils/EvName"), m = t("../../../scripts/gui/uicomponents/Screenshot"), v = t("../../../scripts/mgrs/BundleMgr"), y = t("../../../scripts/mgrs/LayerMgr"), I = t("../../../scripts/models/RoleOtherInfo"), b = cc._decorator, C = b.ccclass, _ = (b.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "active/Recruit";
e.topTitle = null;
e.recruitStep1 = null;
e.recruitStep2 = null;
e.inviteeStep = null;
e.back = null;
e.selectBtn = null;
e.recruitTitleBtn = null;
e.inviteeTitleBtn = null;
e.tipsBtn = null;
e.recruit = null;
e.invitee = null;
e.recruitBound = null;
e.recruitLayout = null;
e.recruitItemNode = null;
e.itemNode = null;
e.recruitContent = null;
e.recruitShareBtn = null;
e.recruitCopyBtn = null;
e.recruitRoleNameLabel = null;
e.recruitBoundNum = null;
e.inviteeEdibox = null;
e.inviteeConfirm = null;
e.inviteeScrollow = null;
e.inviteeLayout = null;
e.inviteeItemNode = null;
e.inviteeContent = null;
e.bindLabel = null;
e.state = 0;
e.roleData = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.topTitle = this.getPathByNode("Bg/common/label");
this.selectBtn = this.getPathByNode("Bg/toggleContainer/selectBtn");
this.recruitTitleBtn = this.getPathByNode("Bg/toggleContainer/recruitTitle");
this.addButtonListen(this.recruitTitleBtn, this, this.onToggleBtn, 0);
this.inviteeTitleBtn = this.getPathByNode("Bg/toggleContainer/inviteeTitle");
this.addButtonListen(this.inviteeTitleBtn, this, this.onToggleBtn, 1);
this.tipsBtn = this.getPathByNode("Bg/common/tips");
this.addButtonListen(this.tipsBtn, this, this.onTipsBtn);
this.recruit = this.getPathByNode("Bg/recruit");
this.recruitStep1 = this.getPathByNode("Bg/recruit/step1");
this.recruitStep2 = this.getPathByNode("Bg/recruit/step2");
this.itemNode = this.getPathByNode("Bg/recruit/item");
this.recruitRoleNameLabel = this.getPathByNode("Bg/recruit/step2/labelName");
this.recruitBound = this.getPathByNode("Bg/recruit/step1/button");
this.addButtonListen(this.recruitBound, this, this.onRecruitBound);
this.recruitBoundNum = this.getPathByNode("Bg/recruit/scrollview/BindNum");
this.recruitCopyBtn = this.getPathByNode("Bg/recruit/step2/copy");
this.addButtonListen(this.recruitCopyBtn, this, this.onRecruitCopyBtn);
this.recruitShareBtn = this.getPathByNode("Bg/recruit/step2/share");
cc.sys.isNative && (this.recruitShareBtn.active = I.RoleOtherInfo.getShareBtnState());
this.addButtonListen(this.recruitShareBtn, this, this.onRecruitShareBtn);
this.recruitContent = this.getPathByNode("Bg/recruit/scrollview/view/content");
this.recruitLayout = this.recruitContent.getComponent("UISuperLayout");
this.recruitLayout.total(this.data.recuit.relationData.roleData.length);
var e = new cc.Component.EventHandler();
e.target = this.node;
e.component = "Recruit";
e.handler = "onRefreshRecruitEvent";
this.recruitLayout.refreshItemEvents.push(e);
this.recruitItemNode = this.getPathByNode("Bg/recruit/scrollview/view/ItemNode");
this.recruitItemNode.removeFromParent(!1);
this.invitee = this.getPathByNode("Bg/invitee");
this.inviteeStep = this.getPathByNode("Bg/invitee/step");
this.inviteeEdibox = this.getPathByNode("Bg/invitee/step/NoBound/EditBox");
this.bindLabel = this.getPathByNode("Bg/invitee/bindLabel");
this.bindLabel.active = !1;
this.inviteeConfirm = this.getPathByNode("Bg/invitee/step/NoBound/button");
this.addButtonListen(this.inviteeConfirm, this, this.onInviteeConfirm);
this.inviteeContent = this.getPathByNode("Bg/invitee/scrollview/view/content");
this.inviteeLayout = this.inviteeContent.getComponent("UISuperLayout");
this.inviteeLayout.total(this.data.recuit.relationData.roleData.length);
var o = new cc.Component.EventHandler();
o.target = this.node;
o.component = "Recruit";
o.handler = "onRefreshInviteeEvent";
this.inviteeLayout.refreshItemEvents.push(o);
this.inviteeItemNode = this.getPathByNode("Bg/invitee/scrollview/view/ItemNode");
this.inviteeItemNode.removeFromParent(!1);
};
e.prototype.start = function() {
this.topTitle.getComponent(cc.Label).string = c.getText("8160");
var t = l.getItem(351, "constant");
this.recruitBoundNum.getComponent(cc.Label).string = c.getText("8163").replace(/\[1\]/, this.data.recuit.relationData.relationNum) + "/" + t.Date;
2 == l.getItem(this.data.recuit.recruitAwardData[0][0], "recruit").type && this.itemNode.addComponent("RecruitNode").setData(this.data.recuit.recruitAwardData);
this.recruit.active = !0;
this.invitee.active = !1;
this.roleData = this.data.recuit.relationData.roleData;
this.recruitShowUI(this.roleData);
if (this.data.recuit.createCode) {
this.recruitStep1.active = !1;
this.recruitStep2.active = !0;
this.recruitRoleNameLabel.getComponent(cc.Label).string = this.data.recuit.createCode;
} else {
this.recruitStep1.active = !0;
this.recruitStep2.active = !1;
}
};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(h.HttpConst.CREATE_RECUIT_CODE, this.createRecruit, this);
p.MessageCenter.on(h.HttpConst.BIND_RECUIT_CODE, this.bindRecruit, this);
p.MessageCenter.on(f.EvName.CHANGE_INIT_RECRUIT, this.initRecruit, this);
p.MessageCenter.on(f.EvName.CHANGE_INIT_INVITE, this.initInvitee, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(h.HttpConst.CREATE_RECUIT_CODE, this.createRecruit, this);
p.MessageCenter.off(h.HttpConst.BIND_RECUIT_CODE, this.bindRecruit, this);
p.MessageCenter.off(f.EvName.CHANGE_INIT_RECRUIT, this.initRecruit, this);
p.MessageCenter.off(f.EvName.CHANGE_INIT_INVITE, this.initInvitee, this);
};
e.prototype.initRecruit = function(t, e) {
this.data = e;
this.topTitle.getComponent(cc.Label).string = c.getText("8160");
var o = l.getItem(351, "constant");
this.recruitBoundNum.getComponent(cc.Label).string = c.getText("8163").replace(/\[1\]/, e.recuit.relationData.relationNum) + "/" + o.Date;
2 == l.getItem(e.recuit.recruitAwardData[0][0], "recruit").type && this.itemNode.addComponent("RecruitNode").setData(e.recuit.recruitAwardData);
this.recruit.active = !0;
this.invitee.active = !1;
this.roleData = e.recuit.relationData.roleData;
var i = this.recruitTitleBtn.getPosition();
this.selectBtn.setPosition(i);
this.state = 0;
this.recruitShowUI(this.roleData);
if (e.recuit.createCode) {
this.recruitStep1.active = !1;
this.recruitStep2.active = !0;
this.recruitRoleNameLabel.getComponent(cc.Label).string = e.recuit.createCode;
} else {
this.recruitStep1.active = !0;
this.recruitStep2.active = !1;
}
};
e.prototype.initInvitee = function(t, e) {
this.data = e;
this.topTitle.getComponent(cc.Label).string = c.getText("8164");
this.recruit.active = !1;
this.invitee.active = !0;
var o = this.inviteeTitleBtn.getPosition();
this.selectBtn.setPosition(o);
this.state = 1;
this.inviteeEdibox.getComponent(cc.EditBox).string = this.inviteeEdibox.getChildByName("TEXT_LABEL").getComponent(cc.Label).string;
1 == l.getItem(e.recuit.recruitAwardData[0][0], "recruit").type && this.inviteeShowUI(e.recuit.recruitAwardData);
if (0 == e.recuit.relationData.relationNum) {
this.inviteeStep.active = !0;
this.bindLabel.active = !1;
} else {
this.bindLabel.active = !0;
this.inviteeStep.active = !1;
var i = c.getText("8165").replace(/\[1\]/, e.recuit.relationData.roleData[0][1]);
this.bindLabel.getComponent(cc.Label).string = i;
}
};
e.prototype.onTipsBtn = function() {
r.default.show(c.getText("8792"));
};
e.prototype.onToggleBtn = function(t) {
this.state != t.node.tag1 && (0 == t.node.tag1 ? d.RecruitModel.requestGetRecuirt(2) : d.RecruitModel.requestGetRecuirt(1));
};
e.prototype.onRecruitBound = function() {
0 == this.data.recuit.relationData.relationNum ? d.RecruitModel.requestBoundRecruit() : r.default.show("你已经绑定了玩家");
};
e.prototype.createRecruit = function(t, e) {
if (1 == e.eRet) {
this.recruitStep1.active = !1;
this.recruitStep2.active = !0;
this.recruitRoleNameLabel.getComponent(cc.Label).string = e.recuit.createCode;
this.updataData(e);
} else 3 == e.eRet && r.default.show(c.getText("8187"));
};
e.prototype.onRecruitCopyBtn = function() {
m.Screenshot.copyToClipBoard(this.data.recuit.createCode);
};
e.prototype.onRecruitShareBtn = function() {
var t = this;
v.default.prefabs.load("activeUI/RecruitShare", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
g.PopUpMgr.addPopUp(i, y.LayerMgr.topLayer);
i.addComponent("RecruitShare").setData({
Data1: [ "ui/multilingual/zh/pic/recruit_share" ],
Name: u.RoleBaseInfo.userName,
Invite: t.data.recuit.createCode
});
});
};
e.prototype.recruitShowUI = function(t) {
this.recruitLayout.changetotal(t.length);
};
e.prototype.onRefreshRecruitEvent = function(t, e) {
if (this.roleData[e]) {
t.active = !0;
var o = t.getComponent("RecruitItem");
if (o) {
o.setData(this.roleData[e], e);
o.setTanhao(this.roleData[e]);
o.start();
} else {
(o = t.addComponent("RecruitItem")).setData(this.roleData[e], e);
o.setTanhao(this.roleData[e]);
}
}
};
e.prototype.onInviteeConfirm = function() {
var t = this.inviteeEdibox.getChildByName("TEXT_LABEL").getComponent(cc.Label).string;
d.RecruitModel.requestBoundInvitee(t);
this.inviteeEdibox.getComponent(cc.EditBox).string = "";
this.inviteeEdibox.getComponent(cc.EditBox).placeholderLabel.string = "";
};
e.prototype.bindRecruit = function(t, e) {
if (1 == e.eRet) {
this.bindLabel.active = !0;
this.inviteeStep.active = !1;
var o = c.getText("8165").replace(/\[1\]/, e.recuit.relationData.roleData[0][1]);
this.bindLabel.getComponent(cc.Label).string = o;
this.inviteeShowUI(e.recuit.recruitAwardData);
this.updataData(e);
d.RecruitModel.requestGetRecuirt(1);
} else 3 == e.eRet ? r.default.show(c.getText("6000152")) : 4 == e.eRet ? r.default.show(c.getText("8188")) : 5 == e.eRet ? r.default.show(c.getText("6000159")) : 6 == e.eRet ? r.default.show(c.getText("6000161")) : 7 == e.eRet ? r.default.show(c.getText("6000160")) : 8 == e.eRet && r.default.show(c.getText("8189"));
};
e.prototype.inviteeShowUI = function(t) {
this.inviteeLayout.changetotal(t.length);
};
e.prototype.onRefreshInviteeEvent = function(t, e) {
if (this.data.recuit.recruitAwardData[e]) {
t.active = !0;
var o = t.getComponent("inviteeItem");
if (o) {
o.setData(this.data.recuit.recruitAwardData[e], e);
this.data.recuit.relationData.relationNum >= 1 && o.setState(this.data.recuit.recruitAwardData[e]);
o.start();
} else {
(o = t.addComponent("inviteeItem")).setData(this.data.recuit.recruitAwardData[e], e);
this.data.recuit.relationData.relationNum >= 1 && o.setState(this.data.recuit.recruitAwardData[e]);
}
}
};
e.prototype.updataData = function(t) {
this.data = t;
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
p.MessageCenter.dispatch(f.EvName.CHANGE_RECRUIT_STATE);
};
return n([ C ], e);
}(a.UIComponent));
o.Recruit = _;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/Screenshot": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/RecruitModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/net/HttpConst": void 0,
"../../../scripts/utils/EvName": void 0
} ],