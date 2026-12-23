PartnerNewModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c0339m2T4tKUJ4kO73fw5RQ", "PartnerNewModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.PartnerNewModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/gameconfigs/CFMgr"), n = t("../../scripts/mgrs/StoryDialogMgr"), r = t("../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../scripts/gui/uicomponents/Alert"), c = t("../../scripts/mgrs/BundleMgr"), p = t("../../scripts/mgrs/LayerMgr"), l = t("../../scripts/models/vos/RoleBaseInfo"), h = t("../../scripts/net/NetMgr"), u = t("../net3/HttpConst3"), d = t("../utils3/EvName3"), g = t("../../scripts/models/PartnerModel"), m = t("../../scripts/net/Net"), f = t("../../scripts/gameconfigs/LangMgr"), y = t("../../scripts/battlesystem/PlayerBattleEntity"), v = t("../../scripts/utils/MadUtils"), _ = t("../../scripts/utils/MadUtilsTS"), M = t("../../scripts/battlesystem/attributesystem/RawBonus"), C = t("../../scripts/battlesystem/SkillTypes"), I = t("../../scripts/models/CrossServiceModel"), b = function() {
function t() {
this.partnerTaskArray = [];
this.curLvel = 0;
}
t.prototype.init = function() {
i.MessageCenter.on(u.HttpConst3.GET_FRIEND_PARTNER, this.getFriendPartnerCallBack, this);
i.MessageCenter.on(u.HttpConst3.UP_FRIEND_PARTNER_SKILL, this.upFriendPartnerSkillCallBack, this);
i.MessageCenter.on(u.HttpConst3.UP_FRIEND_PARTNER_FOLLOW, this.upFriendPartnerFollowCallBack, this);
i.MessageCenter.on(u.HttpConst3.FINISH_PARTNER_TASK, this.finishPartnerTask, this);
i.MessageCenter.on(u.HttpConst3.CHANGE_PARTNER_STATE, this.onChangePartner, this);
i.MessageCenter.on(u.HttpConst3.PARTNERT_GO_FIGHT, this.onPartnerGoFight, this);
i.MessageCenter.on(u.HttpConst3.PARTNERT_BREAK, this.onPartnerBreak, this);
};
t.prototype.reqPartnerBreak = function(t, e) {
this.curLvel = e;
h.NetMgr.http.sendRequest(u.HttpConst3.PARTNERT_BREAK, {
pId: t
});
};
t.prototype.reqFinishPartnerTask = function(t, e) {
h.NetMgr.http.sendRequest(u.HttpConst3.FINISH_PARTNER_TASK, {
pId: t,
taskId: e
});
};
t.prototype.reqGetFriendPartner = function() {
h.NetMgr.http.sendRequest(u.HttpConst3.GET_FRIEND_PARTNER, {});
};
t.prototype.reqChangeState = function() {
I.CrossServiceModel.needLocalUrlAndPort(function() {
h.NetMgr.http.sendRequest(u.HttpConst3.CHANGE_PARTNER_STATE, {}, null, !1);
});
};
t.prototype.getFriendPartnerCallBack = function(t, e) {
if (1 == e.eRet) {
this.setPartnerTaskData(e);
e.friendPartnerDatas && (g.PartnerModel.partnetDatas = e.friendPartnerDatas);
c.default.loadFrom(c.default.prefabs, "partnerUI/PartnerDetailUI", cc.Prefab).then(function(t) {
var e = cc.instantiate(t);
r.PopUpMgr.addPopUp(e, p.LayerMgr.popUpLayer, r.Modal.Transparent);
e.addComponent("PartnerDetailUI");
});
}
};
t.prototype.reqUpFriendPartnerSkill = function(t, e, o) {
h.NetMgr.http.sendRequest(u.HttpConst3.UP_FRIEND_PARTNER_SKILL, {
roleID: l.RoleBaseInfo.roleID,
fpId: t,
type: e,
skillIds: [ o ]
});
};
t.prototype.upFriendPartnerSkillCallBack = function(t, e) {
if (1 == e.eRet) {
var o = Object.keys(e.friendPartnerData)[0];
g.PartnerModel.partnetDatas[o] && (g.PartnerModel.partnetDatas[o].ws = e.friendPartnerData[o].ws);
i.MessageCenter.dispatch(d.EvName3.UPDATE_PARTNER_SKILL, o);
}
};
t.prototype.onChangePartner = function() {};
t.prototype.reqUpFriendPartnerFollow = function(t) {
h.NetMgr.http.sendRequest(u.HttpConst3.UP_FRIEND_PARTNER_FOLLOW, {
fpId: t
});
};
t.prototype.upFriendPartnerFollowCallBack = function(t, e) {
if (1 == e.eRet) {
for (var o in g.PartnerModel.partnetDatas) o == e.fpId ? g.PartnerModel.partnetDatas[e.fpId].s = e.fps : g.PartnerModel.partnetDatas[o].s = 0;
i.MessageCenter.dispatch(d.EvName3.UPDATE_PARTNER_FOLLOW, {
fpId: e.fpId,
fps: e.fps
});
var s = g.PartnerModel.getPartnerIds();
m.Net.sendMsg(u.HttpConst3.CTS_PARTNERS_CHANGED_REQ, {
roleId: l.RoleBaseInfo.roleID,
FriendPartners: s
});
}
};
t.prototype.reqPartnerGoFight = function(t) {
1 != s.getItem(t, "Friend").type ? h.NetMgr.http.sendRequest(u.HttpConst3.PARTNERT_GO_FIGHT, {
fpId: t
}) : a.default.show(f.getText("6016636"));
};
t.prototype.onPartnerGoFight = function(t, e) {
if (1 == e.eRet) {
for (var o in g.PartnerModel.partnetDatas) o == e.fpId ? g.PartnerModel.partnetDatas[e.fpId].fs = e.fps : g.PartnerModel.partnetDatas[o].fs = 0;
i.MessageCenter.dispatch(d.EvName3.UPDATE_PARTNER_FOLLOW, {
fpId: e.fpId,
fps: e.fps
});
}
};
t.prototype.onPartnerBreak = function(t, e) {
if (1 == e.eRet) {
var o = e.friendPartnerData, s = o.pId;
g.PartnerModel.partnetDatas[s].lv = o.lv;
g.PartnerModel.partnetDatas[s].currentLvLimit = o.currentLvLimit;
g.PartnerModel.partnetDatas[s].nextLvLimit = o.nextLvLimit;
g.PartnerModel.partnetDatas[s].isBreak = o.isBreak;
i.MessageCenter.dispatch(d.EvName3.PARTNET_BREAK_SUCCESS);
var n = this;
c.default.loadFrom(c.default.prefabs, "partnerUI/PartnerUpgrade", cc.Prefab).then(function(t) {
var e = cc.instantiate(t);
r.PopUpMgr.addPopUp(e, p.LayerMgr.popUpLayer, r.Modal.Transparent, !0);
e.addComponent("PartnerUpgrade").setData(n.curLvel, o.lv);
});
} else 6 == e.eRet ? a.default.show(f.getText("6016960")) : 7 == e.eRet && a.default.show(f.getText("1455"));
};
t.prototype.setPartnerTaskData = function(t) {
this.partnerTaskArray = [];
var e = t.friendPartnerDatas;
for (var o in e) for (var i = e[o].ts, s = 0; s < i.length; s++) {
var n = i[s].toString() + ":" + o.toString();
this.partnerTaskArray.push(n);
}
};
t.prototype.getPartnerInfoById = function(t) {
return g.PartnerModel.partnetDatas[t] || null;
};
t.prototype.finishPartnerTask = function(t, e) {
1 == e.eRet ? e.hasOwnProperty("rewardArray") && n.default.addShowRewardUI1(e.rewardArray, 0, null, null, this.deleteFinishTask.bind(this)) : this.deleteFinishTask();
};
t.prototype.checkTaskState = function() {
if (this.partnerTaskArray.length > 0) {
var t = this.partnerTaskArray[0].split(":")[0];
this.taskStartDiaglogue(t);
}
};
t.prototype.taskStartDiaglogue = function(t) {
var e = s.getItem(t, "Friend_task").dialog_start, o = this;
n.default.addDialogEvent(e, 0, function() {
o.taskFinishDiaglogue(t);
}, function() {
o.taskFinishDiaglogue(t);
}, function() {
o.taskFinishDiaglogue(t);
});
};
t.prototype.taskFinishDiaglogue = function(t) {
var e = s.getItem(t, "Friend_task").dialog_end, o = this, i = this.partnerTaskArray[0].split(":")[1];
n.default.addDialogEvent(e, 0, function() {
o.reqFinishPartnerTask(parseInt(i), parseInt(t));
}, function() {
o.reqFinishPartnerTask(parseInt(i), parseInt(t));
}, function() {
o.reqFinishPartnerTask(parseInt(i), parseInt(t));
}, function() {
o.reqFinishPartnerTask(parseInt(i), parseInt(t));
});
};
t.prototype.deleteFinishTask = function() {
this.partnerTaskArray.splice(0, 1);
this.checkTaskState();
};
t.prototype.destroy = function() {
this.partnerTaskArray = [];
};
t.prototype.getPartnerData = function(t) {
var e = s.getItem(t, "Friend"), o = _.MadUtilsTS.getPartnerData(e.content);
o.jineng[1] = g.PartnerModel.partnetDatas[t].lv;
o.qinggong[1] = g.PartnerModel.partnetDatas[t].lv;
o.neigong[1] = g.PartnerModel.partnetDatas[t].lv;
s.getItem(o.jineng[0], "skill").Type == C.FIST ? o.fistSkill = [ o.jineng[0], o.jineng[1] ] : o.fistSkill = [ 1, o.jineng[1] ];
o.skillID2Level = _.MadUtilsTS.getNpcSkLvDic(o);
o.partner2lv = g.PartnerModel.partnetDatas[t].lv;
var i = new y(), n = o.talentId, r = s.getTable("Friend_tree");
if (r) for (var a in r) if (r[a].Group == n && r[a].price <= o.partner2lv) {
var c = r[a].buff;
if ("" != c) for (var p = c.split("|"), l = 0; l < p.length; l++) {
var h = p[l].split(",");
if (3 == h.length) {
var u = h[0];
1 == Number(u) && i.id2AttributeDic[h[1]].addRawBonus(new M(Number(h[2])));
}
}
}
v.initRivalEntity(i, o);
return i;
};
t.prototype.getSkillQuality = function(t) {
void 0 === t && (t = 0);
return {
0: "#000000",
1: "#009f47",
2: "#3c78b8",
3: "#f76b00",
4: "#d81720"
}[t];
};
return t;
}();
o.PartnerNewModel = new b();
cc._RF.pop();
}, {
"../../scripts/battlesystem/PlayerBattleEntity": void 0,
"../../scripts/battlesystem/SkillTypes": void 0,
"../../scripts/battlesystem/attributesystem/RawBonus": void 0,
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/BundleMgr": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/models/CrossServiceModel": void 0,
"../../scripts/models/PartnerModel": void 0,
"../../scripts/models/vos/RoleBaseInfo": void 0,
"../../scripts/net/Net": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/MadUtils": void 0,
"../../scripts/utils/MadUtilsTS": void 0,
"../net3/HttpConst3": "HttpConst3",
"../utils3/EvName3": "EvName3"
} ],