ChatModelEx: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a1026g63JFD/rjHCBwwMGmw", "ChatModelEx");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ChatModelEx = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/core/ui/mgrs/PopUpMgr"), n = t("../../scripts/gui/uicomponents/Alert"), r = t("../../scripts/mgrs/BundleMgr"), a = t("../../scripts/models/CrossServiceModel"), c = t("../../scripts/models/HangUpModel"), p = t("../../scripts/models/WorldChatModel"), l = t("../../scripts/models/vos/RoleBaseInfo"), h = t("../../scripts/net/Net"), u = t("../../scripts/net/NetMgr"), d = t("../../scripts/utils/EvName"), g = t("../net3/HttpConst3"), m = t("../utils3/EvName3"), f = t("../../scripts/gameconfigs/LangMgr"), y = t("../../scripts/gameconfigs/CFMgr"), v = t("../../scripts/mgrs/TimeMgr"), _ = function() {
function t() {
this._lastT = 0;
this._breakList = null;
}
t.prototype.init = function() {
var t = this;
i.MessageCenter.on(g.HttpConst3.STC_DOUBLE_APPLY_RES, function(t, e) {
if (0 == e.error) i.MessageCenter.dispatch(d.EvName.DOUBLE_APPLY_RESULT, e.InviteUniqueId); else if (10510 == e.error) {
n.default.show(f.getText(6015411));
p.WorldChatModel.reqOpenChatChannel("DoubleMajorChannel");
}
}, this);
i.MessageCenter.on(g.HttpConst3.STC_DOUBLE_APPLY_LIST_RES, function(e, o) {
0 == o.error && (t._breakList && cc.isValid(t._breakList.node, !0) ? t._breakList.setData(o.applyList) : r.default.prefabs.load("comUI/DoubleBreakList", cc.Prefab, function(e, i) {
var n = cc.instantiate(i), r = n.addComponent("DoubleBreakList");
t._breakList = r;
s.PopUpMgr.addPopUp(n, void 0, void 0, !0);
r.setData(o.applyList);
}));
}, this);
i.MessageCenter.on(g.HttpConst3.STC_DOUBLE_ACCEPT_RES, function(e, o) {
if (0 == o.error) {
var s = JSON.parse(o.result);
if (1 == s.eRet) {
a.CrossServiceModel.needLocalUrlAndPort(c.HangUpModel.checkBreak);
c.HangUpModel.isDouble = !0;
i.MessageCenter.dispatch(m.EvName3.CHAT_DOUBLE_ACCEPT_SUCCESS);
} else switch (parseInt(s.eRet)) {
case 3:
case 4:
n.default.show(f.getText(6015411));
break;

default:
cc.log("跨服双修返回错误，eRet为：" + s.eRet);
}
} else if (10510 == o.error) {
n.default.show(f.getText(6015411));
t.reqGetApplyList();
}
}, this);
i.MessageCenter.on(g.HttpConst3.STC_DOUBLE_IGNORE_RES, function(e, o) {
if (0 == o.error) i.MessageCenter.dispatch(m.EvName3.CHAT_DOUBLE_IGNORE_SUCCESS, o.ApplyUniqueId); else if (10510 == o.error) {
n.default.show(f.getText(6015411));
t.reqGetApplyList();
}
}, this);
i.MessageCenter.on(g.HttpConst3.STC_DOUBLE_RED_NOTIFY, function() {
i.MessageCenter.dispatch(d.EvName.CHAT_DOUBLE_RED_TIP);
}, this);
i.MessageCenter.on(g.HttpConst3.STC_DOUBLE_ACCEPT_NOTIFY, function(t, e) {
c.HangUpModel.isDouble = !0;
n.default.popText({
str: f.getText(6015565).replace(/\[1\]/, e.InviteRoleName)
});
}, this);
i.MessageCenter.on(g.HttpConst3.DOUBLE_HOOK_CHAT_MSG, function(e, o) {
if (1 == o.eRet) {
t._lastT = v.TimeMgr.getSTimestamp();
n.default.show(f.getText(6015549));
i.MessageCenter.dispatch(m.EvName3.DOUBLE_MSG_SENT_EVENT);
} else n.default.show(f.getText(6015411));
}, this);
};
t.prototype.reqDoubleApply = function(t) {
var e = {
InviteUniqueId: t,
ApplyUniqueId: l.RoleBaseInfo.roleID,
ApplyRoleId: a.CrossServiceModel.oldUID,
ApplyName: l.RoleBaseInfo.userName,
ApplySkillId: c.HangUpModel.id,
ApplySkillLevel: c.HangUpModel.lv,
ApplySendUrl: this.getProtoSvrUrl()
}, o = c.HangUpModel.crossData;
o && Object.assign(e, o);
h.Net.sendMsg(g.HttpConst3.CTS_DOUBLE_APPLY_REQ, e);
};
t.prototype.reqGetApplyList = function() {
h.Net.sendMsg(g.HttpConst3.CTS_DOUBLE_APPLY_LIST_REQ, {
InviteUniqueId: l.RoleBaseInfo.roleID
});
};
t.prototype.reqGetApplyList2 = function() {};
t.prototype.reqAcceptDouble = function(t) {
h.Net.sendMsg(g.HttpConst3.CTS_DOUBLE_ACCEPT_REQ, {
InviteUniqueId: l.RoleBaseInfo.roleID,
ApplyUniqueId: t
});
};
t.prototype.reqIgnoreDouble = function(t) {
h.Net.sendMsg(g.HttpConst3.CTS_DOUBLE_IGNORE_REQ, {
InviteUniqueId: l.RoleBaseInfo.roleID,
ApplyUniqueId: t
});
};
t.prototype.reqSendHookMsg = function() {
u.NetMgr.http.sendReqWithMask(g.HttpConst3.DOUBLE_HOOK_CHAT_MSG);
};
t.prototype.getCdT = function() {
var t = 0;
if (this._lastT > 0) {
var e = v.TimeMgr.getSTimestamp(), o = 6e4 * y.getConstByID(570);
t = Math.max(o - e + this._lastT, 0);
}
return t;
};
t.prototype.getProtoSvrUrl = function() {
return a.CrossServiceModel.crossData.sendurl;
};
t.prototype.cleanBreakListPage = function() {
this._breakList = null;
};
return t;
}();
o.ChatModelEx = new _();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/BundleMgr": void 0,
"../../scripts/mgrs/TimeMgr": void 0,
"../../scripts/models/CrossServiceModel": void 0,
"../../scripts/models/HangUpModel": void 0,
"../../scripts/models/WorldChatModel": void 0,
"../../scripts/models/vos/RoleBaseInfo": void 0,
"../../scripts/net/Net": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0,
"../net3/HttpConst3": "HttpConst3",
"../utils3/EvName3": "EvName3"
} ],