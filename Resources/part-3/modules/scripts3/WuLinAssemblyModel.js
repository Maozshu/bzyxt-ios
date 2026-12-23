WuLinAssemblyModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a3c92mLMjJJEq1S8QaeZyVd", "WuLinAssemblyModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.WuLinAssemblyModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/core/ui/mgrs/PopUpMgr"), n = t("../../scripts/gui/uicomponents/Alert"), r = t("../../scripts/mgrs/BundleMgr"), a = t("../../scripts/mgrs/LayerMgr"), c = t("../../scripts/models/SServerFightModel"), p = t("../../scripts/models/vos/RoleBaseInfo"), l = t("../../scripts/net/HttpConst"), h = t("../../scripts/net/Net"), u = t("../../scripts/net/NetMgr"), d = t("../../scripts/utils/EvName"), g = t("../../scripts/gameconfigs/LangMgr"), m = t("../../scripts/models/WorldChatModel"), f = t("../mgrs3/WuLinAssemblyMgr"), y = t("../../scripts/models/SkillTable"), v = t("../../scripts/mgrs/BattleMgr"), _ = function() {
function t() {
this.applied = !1;
this.matchStep = 0;
this.rematch = 0;
this.matching = !1;
this.chatStr = "";
this.cleaned = !1;
this.callback = null;
this.showed = !1;
this.itemId = 0;
this.targetId = 0;
this.settling = !1;
this.mapId = 40037;
}
t.prototype.init = function() {
this.addEventListeners();
};
t.prototype.addEventListeners = function() {
var t = this;
i.MessageCenter.on(l.HttpConst.WULIN_ASSEMBLY_APPLY_REQ, function(e, o) {
if (1 == o.eRet) {
if (t.callback) {
t.callback(o);
t.callback = null;
return;
}
t.reqSignAssemblyCTS(o);
} else 2 == o.eRet && n.default.show(g.getText(6011566));
}, this);
i.MessageCenter.on(l.HttpConst.STC_WULIN_ASSEMBLY_APPLY_RES, function(t, e) {
e.hasOwnProperty("error") || i.MessageCenter.dispatch(d.EvName.WULIN_APPLY_SUCCESS);
}, this);
i.MessageCenter.on(l.HttpConst.STC_WULIN_RANK_MATCH_RES, function(e, o) {
if (o.hasOwnProperty("error")) {
t.matching = !1;
if (10435 == o.error) {
n.default.show(g.getText(9139));
cc.log("Not in score stage!");
}
i.MessageCenter.dispatch(d.EvName.ARENA_MATCH_ENDED);
} else {
if (o.hasOwnProperty("target") && o.target) {
if (t.matching) i.MessageCenter.dispatch(d.EvName.ARENA_MATCH_ENDED, o); else if (!v.BattleMgr.inBattle) {
i.MessageCenter.dispatch(d.EvName.CHANGE_PAGE, "close");
r.default.wulinBundle.load("arenaMatchUI/RankViewUI", cc.Prefab, function(t, e) {
if (v.BattleMgr.inBattle) r.default.wulinBundle.release("arenaMatchUI/RankViewUI"); else {
var i = cc.instantiate(e), n = i.addComponent("RankViewUI");
s.PopUpMgr.addPopUp(i, a.LayerMgr.popUpLayer);
n.setData(o);
}
});
}
} else if (t.matching) {
var c = o.Score - (o.OldScore ? o.OldScore : 0);
n.default.show(g.getText(9127).replace(/\[1\]/, c));
i.MessageCenter.dispatch(d.EvName.ARENA_MATCH_ENDED);
} else n.default.show(g.getText(9134));
t.matching = !1;
}
}, this);
i.MessageCenter.on(l.HttpConst.STC_WULIN_RANK_MATCH_CANCLE_RES, function() {
t.matching = !1;
i.MessageCenter.dispatch(d.EvName.ARENA_MATCH_CANCLED);
}, this);
i.MessageCenter.on(l.HttpConst.REQ_WULIN_ASSEMBLY_INFO, function(e, o) {
o.hasOwnProperty("match_step") && (t.matchStep = o.match_step);
3 == t.matchStep && n.default.show(g.getText(6013315));
t.applied = o.applied;
f.WuLinAssemblyMgr.setSTimestamp(o.now_ts);
var s = f.WuLinAssemblyMgr.getCurStateData();
t.rematch = o.reMatch ? s.MatchType : 0;
i.MessageCenter.dispatch(d.EvName.GET_ASSEMBLY_INFO_EVENT, o);
}, this);
i.MessageCenter.on(l.HttpConst.REQ_WULIN_SCORE_RANK, function(t, e) {
e.roleID > 0 && i.MessageCenter.dispatch(d.EvName.GET_RANK_LIST_EVENT, e);
}, this);
i.MessageCenter.on(l.HttpConst.REQ_WULIN_ASSEMBLY_ELIMINATE, function(t, e) {
e.hasOwnProperty("queue") && i.MessageCenter.dispatch(d.EvName.GET_ELIMINATION_INFO_EVENT, e.queue);
}, this);
i.MessageCenter.on(l.HttpConst.STC_ROOM_SEND_MSG_RES, function(t, e) {
f.WuLinAssemblyMgr.showWatchMsg(!e.hasOwnProperty("error"), e.Content);
}, this);
i.MessageCenter.on(l.HttpConst.STC_ROOM_USE_ITEM_RES, function(t, e) {
f.WuLinAssemblyMgr.showSelfUseItem(!e.hasOwnProperty("error"));
}, this);
};
t.prototype.reqAssemblyInfo = function() {
if (u.NetMgr.wulinHttp.checkConnected() && f.WuLinAssemblyMgr.checkConnected()) {
u.NetMgr.wulinHttp.sendRequest(l.HttpConst.REQ_WULIN_ASSEMBLY_INFO, {}, null, !0, !0);
return !0;
}
return !1;
};
t.prototype.reqRankList = function(t) {
if (u.NetMgr.wulinHttp.checkConnected()) {
u.NetMgr.wulinHttp.sendRequest(l.HttpConst.REQ_WULIN_SCORE_RANK, t, null, !0, !0);
return !0;
}
return !1;
};
t.prototype.reqEliminate = function(t) {
if (u.NetMgr.wulinHttp.checkConnected()) {
u.NetMgr.wulinHttp.sendRequest(l.HttpConst.REQ_WULIN_ASSEMBLY_ELIMINATE, t, null, !0, !0);
return !0;
}
return !1;
};
t.prototype.reqSignAssembly = function(t, e) {
void 0 === e && (e = 1);
t && (this.callback = t);
u.NetMgr.http.sendRequest(l.HttpConst.WULIN_ASSEMBLY_APPLY_REQ, {
type: e
});
};
t.prototype.reqCancleWulinType = function(t) {
u.NetMgr.http.sendRequest(l.HttpConst.CANCLE_WULIN_PK, {
type: t
});
};
t.prototype.reqSignAssemblyCTS = function(t) {
var e = {
RoleUniqueId: t.uid,
Sign: t.sign,
awardUrl: t.awardUrl,
RoleName: t.roleName,
RoleLevel: t.roleLevel,
AvgPower: t.zhrhLevel,
RoleLunHui: t.roleRound,
LookFace: f.WuLinAssemblyMgr.getLookFaceStr()
};
t.newAcc && (e.Account = t.newAcc);
h.Net.sendMsg(l.HttpConst.CTS_WULIN_ASSEMBLY_APPLY_REQ, e);
};
t.prototype.reqSendWatchMsg = function(t, e) {
h.Net.sendMsg(l.HttpConst.CTS_ROOM_SEND_MSG_REQ, {
Content: t,
RoomId: e
});
};
t.prototype.reqUseWatchingItem = function(t, e, o) {
h.Net.sendMsg(l.HttpConst.CTS_ROOM_USE_ITEM_REQ, {
TargetId: e,
UsedItemId: t,
RoomId: o
});
};
t.prototype.reqStartMatching = function() {
this.matching = !0;
var t = f.WuLinAssemblyMgr.getSignData();
if (t.roleUniqueId) {
var e = {
linkId: t.linkId,
serverId: t.serverId,
roleUniqueId: t.roleUniqueId,
roleName: t.roleName,
roleSex: t.roleSex,
roleLunHui: t.roleRound,
roleLevel: t.roleLevel,
avgPower: t.avgPower,
awardUrl: t.awardUrl,
timeStamp: t.timeStamp,
sign: t.sign,
lookFace: f.WuLinAssemblyMgr.getLookFaceStr()
};
h.Net.sendMsg(l.HttpConst.CTS_WULIN_RANK_MATCH_REQ, e);
}
};
t.prototype.reqCancleMatching = function() {
if (this.matching) {
h.Net.sendMsg(l.HttpConst.CTS_WULIN_RANK_MATCH_CANCLE_REQ, {
roleUniqueId: f.WuLinAssemblyMgr.roleUniqueId
});
this.matching = !1;
} else i.MessageCenter.dispatch(d.EvName.ARENA_MATCH_CANCLED);
};
t.prototype.reqUploadAwardUrl = function(t) {
var e = {
RoleUniqueId: t.uid,
awardUrl: t.awardUrl,
Sign: t.sign,
lookFace: f.WuLinAssemblyMgr.getLookFaceStr(),
serverId: c.SServerFightModel.curSeverID,
roleName: t.roleName,
roleSex: p.RoleBaseInfo.sexId,
roleLevel: t.roleLevel,
avgPower: y.SkillTable.getMySkEvalLv(),
account: t.newAcc,
roleLunHui: t.roleRound
};
h.Net.sendMsg(l.HttpConst.CTS_UPLOAD_AWARD_URL_REQ, e);
};
t.prototype.reqSeeVideo = function(t, e) {
m.WorldChatModel.reqLookVideo(t, e, -1);
};
t.prototype.reqLeaveWulinScene = function() {
h.Net.sendMsg(l.HttpConst.CTS_LEAVE_WULIN_SCENE_REQ, {});
f.WuLinAssemblyMgr.setConnectType(0);
c.SServerFightModel.reqBackSelfServer();
};
t.prototype.isPlayer = function() {
return this.applied && 1 == this.matchStep;
};
t.prototype.cleanPeople = function() {
if (!this.cleaned) {
this.cleaned = !0;
h.Net.sendMsg(l.HttpConst.CTS_LEAVE_MAP, {
roleId: p.RoleBaseInfo.roleID
});
c.SServerFightModel.reqBackSelfServer();
}
};
t.prototype.destroy = function() {
this.matching = !1;
this.cleaned = !1;
};
return t;
}();
o.WuLinAssemblyModel = new _();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/BattleMgr": void 0,
"../../scripts/mgrs/BundleMgr": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/models/SServerFightModel": void 0,
"../../scripts/models/SkillTable": void 0,
"../../scripts/models/WorldChatModel": void 0,
"../../scripts/models/vos/RoleBaseInfo": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/Net": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0,
"../mgrs3/WuLinAssemblyMgr": "WuLinAssemblyMgr"
} ],