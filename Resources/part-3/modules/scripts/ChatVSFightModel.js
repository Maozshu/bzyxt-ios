ChatVSFightModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "eef194TpxtCLpOdKJX7FnPL", "ChatVSFightModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ChatVSFightModel = void 0;
var i = t("../battlesystem/SkillTypes"), n = t("../gameconfigs/CFMgr"), r = t("../gameconfigs/LangMgr"), a = t("../core/events/MessageCenter"), s = t("../net/HttpConst"), l = t("../models/vos/RoleBaseInfo"), c = t("./UserModel"), p = t("../net/Net"), h = t("../net/NetMgr"), u = t("./RoleOtherInfo"), f = t("./InventoryModel"), d = t("./InhertEquipModel"), g = t("./SkillTable"), m = t("../utils/EvName"), y = t("../gui/uicomponents/Alert"), v = t("./wSocket/WebSocketModel"), _ = t("./SServerFightModel"), S = t("./MakeUpModel"), M = t("./SelectSkillHelper"), I = t("../mgrs/StoryDialogMgr"), E = t("../mgrs/BundleMgr"), T = t("../core/ui/mgrs/PopUpMgr"), b = t("../mgrs/LayerMgr"), C = t("../mgrs/BattleMgr"), A = function() {
function t() {
this.signData = {};
this.roleUniqueId = 0;
this.newAccount = "";
this.chatPkState = 0;
this.chatPKReward = {};
this.hungData = {};
this.scoreArray = [];
this.winTime = 0;
this.powerNum = 0;
this.scoreState = !1;
this.startPkFight = !1;
this.canMatchTimeAy = [];
this.inBattle = !1;
this.pkStartTime = 0;
this.pkEndTime = 0;
this.officeMatch = !1;
this.ponitArray = [];
this.cancelPkState = 0;
this.chatPkOption = 0;
this.BattleResultflag = -1;
}
t.prototype.init = function() {
this.signData = {};
this.roleUniqueId = 0;
this.newAccount = "";
this.chatPkState = 0;
this.chatPKReward = {};
this.hungData = {};
this.scoreArray = [];
this.winTime = 0;
this.powerNum = 0;
this.scoreState = !1;
var t = this;
a.MessageCenter.on(s.HttpConst.JOIN_CHATPK_SERVER, function(e, o) {
if (1 == o.eRet) {
t.signData = o.signData;
t.roleUniqueId = o.signData.roleUniqueId;
t.newAccount = o.newAcc;
t.officeMatch = o.agreeOfflineMatch;
t.getFirstEnterAward();
t.reqOpenWorldMatch();
}
}, this);
a.MessageCenter.on(s.HttpConst.STC_CHATPK_MATCHRES, function(e, o) {
if (0 == o.ret) {
t.powerNum = o.PowerLevel;
t.scoreArray = [];
o.hasOwnProperty("target") && a.MessageCenter.dispatch(m.EvName.CHATVS_FIGHT_EVENT, o.target);
}
}, this);
a.MessageCenter.on(s.HttpConst.STC_BATTLEAWARD_SHOW, function(e, o) {
t.chatPKReward = {};
t.scoreArray = [ 0, 0 ];
t.ponitArray = [ 0, 0 ];
t.winTime = 0;
t.BattleResultflag = 1;
o.hasOwnProperty("oldScore") && (t.scoreArray[0] = o.oldScore);
o.hasOwnProperty("newScore") && (t.scoreArray[1] = o.newScore);
o.hasOwnProperty("PersistWinCount") && (t.winTime = o.PersistWinCount);
o.hasOwnProperty("oldTournamentPoint") && (t.ponitArray[0] = o.oldTournamentPoint);
o.hasOwnProperty("newTournamentPoint") && (t.ponitArray[1] = o.newTournamentPoint);
if (o.SpoilShow.length) {
t.chatPKReward = JSON.parse(o.SpoilShow);
for (var i in t.chatPKReward) if (1 == parseInt(i)) {
var n = Math.floor(t.chatPKReward[i]);
l.RoleBaseInfo.potentials += n;
} else if (2 == parseInt(i)) {
var r = Math.floor(t.chatPKReward[i]);
l.RoleBaseInfo.coins += r;
} else if (3 == parseInt(i)) {
var s = Math.floor(t.chatPKReward[i]);
c.UserModel.entity.exp += s;
} else if (4 == parseInt(i)) {
var p = t.chatPKReward[i];
l.RoleBaseInfo.setItem(p[0], p[1]);
} else if (5 == parseInt(i)) ; else if (6 == parseInt(i)) {
var h = Math.floor(t.chatPKReward[i]);
l.RoleBaseInfo.gold += h;
}
}
a.MessageCenter.dispatch(m.EvName.PK_SCROE_UPDATE_EVENT);
}, this);
a.MessageCenter.on(s.HttpConst.RES_WORLD_RANK_RES, function(t, e) {
e.hasOwnProperty("self") && e.self && a.MessageCenter.dispatch(m.EvName.FIGHT_RANK_EVENT, e);
}, this);
a.MessageCenter.on(s.HttpConst.SYCNPLAYERITEAMDATA, function(t, e) {
if (1 == e.eRet) {
l.RoleBaseInfo._itemObj = {};
l.RoleBaseInfo.type2Items = {};
for (var o in e.itemObj) parseInt(o) > 0 && parseInt(e.itemObj[o]) > 0 && l.RoleBaseInfo.setItem(parseInt(o), e.itemObj[o]);
}
}, this);
a.MessageCenter.on(s.HttpConst.CANCEL_CHAT_PK, function(e, o) {
if (1 == o.eRet && 0 == t.cancelPkState) {
t.reqCloseWorldMatch();
t.startPkFight = !1;
}
}, this);
a.MessageCenter.on(s.HttpConst.CHAT_PK_ACTIVITY, function(t, e) {
if (1 == e.eRet) {
this.chatPkOption = e.option;
a.MessageCenter.dispatch(m.EvName.CHAT_MATCH_NPC_EVENT, e.NpcId);
} else 2 == e.eRet && y.default.show(r.getText(5933));
}, this);
a.MessageCenter.on(s.HttpConst.RECEIVE_CHAT_PK_POINTAWARD, function(t, e) {
e.hasOwnProperty("rewardArray") && I.default.addShowRewardUI1(e.rewardArray, 0, {});
}, this);
a.MessageCenter.on(s.HttpConst.STC_ADDED_MATCH_INFONOTIFY, function(e, o) {
n.getChatPkScoreData(o.Score).id >= 4 && (t.scoreState = !0);
t.startPkFight = !0;
}, this);
a.MessageCenter.on(s.HttpConst.STC_OPEN_MATCH_INTERFACERES, function(e, o) {
t.pkStartTime = o.NowSystemTime;
t.pkEndTime = o.SeasonEndTime;
o.hasOwnProperty("canMatchTime") && o.canMatchTime.length > 1 && (t.canMatchTimeAy = o.canMatchTime);
E.default.prefabs.load("chats/BattleMatch", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("ReadyPkUI");
T.PopUpMgr.addPopUp(o, b.LayerMgr.popUpLayer, 1, !0);
});
}, this);
a.MessageCenter.on(s.HttpConst.STC_UPDATE_ROLE_SCORE_NOTIFY, function(e, o) {
o.hasOwnProperty("RoleScore") && (t.scoreArray[1] = o.RoleScore);
}, this);
a.MessageCenter.on(s.HttpConst.STC_WORLD_MATCH_TIP, function(t, e) {
e.hasOwnProperty("UniqueRoleId") && a.MessageCenter.dispatch(m.EvName.CHAT_PK_BURROR_EVENT, e);
}, this);
a.MessageCenter.on(s.HttpConst.RES_WORLD_OFFLINE_MATCH_REC, function(t, e) {
e.hasOwnProperty("show_world_offline_match_battle_record_list") ? a.MessageCenter.dispatch(m.EvName.SHOW_OFFLINE_REC, e.show_world_offline_match_battle_record_list) : cc.log("聊天跨服PK离线对战记录没有收到数据！！！");
}, this);
};
t.prototype.getFirstEnterAward = function() {
h.NetMgr.http.sendRequest(s.HttpConst.RECEIVE_CHAT_PK_POINTAWARD, {});
};
t.prototype.isEnterConnect = function() {
var t = !1;
if (1 == this.chatPkState) {
t = !0;
v.WebSocketModel.openSocketNet("chat");
}
return t;
};
t.prototype.setNewServerUID = function(t) {
if (t.length) {
this.roleUniqueId = t[0];
this.newAccount = t[1];
this.chatPkState = t[2];
}
};
t.prototype.reqChatPkSrver = function() {
if (C.BattleMgr.inBattle) y.default.show(r.getText(3143)); else {
var t = u.RoleOtherInfo.reBirthTime, e = l.RoleBaseInfo.getItemNum(4170);
if (t <= 0 && 0 == e) y.default.show(r.getText(4516)); else if (v.WebSocketModel.linkData && v.WebSocketModel.linkData.hasOwnProperty("linkID")) {
var o = {
linkId: v.WebSocketModel.linkData.linkID,
avgPower: g.SkillTable.getMySkEvalLv(),
inser: _.SServerFightModel.curSeverID,
channel: cc.sys.isNative ? 1 : 2
};
h.NetMgr.http.sendReqWithMask(s.HttpConst.JOIN_CHATPK_SERVER, o);
} else y.default.show("跨服网络不稳定");
}
};
t.prototype.reqStartCheckRole = function() {
var t = c.UserModel.entity, e = Math.floor(t.age.finalValue) - u.RoleOtherInfo.buyAgeTime, o = 0, r = 0, a = 0, h = 0, m = 0;
if (t.getEquipment(3)) {
var y = t.getEquipment(3).id;
o = f.InventoryModel.getEquipmentInfo(y).itemID;
d.InhertEquipModel.allInhertEquips.hasOwnProperty(y) && (o = d.InhertEquipModel.allInhertEquips[y]);
}
if (t.getEquipment(2)) {
var v = t.getEquipment(2).id;
r = f.InventoryModel.getEquipmentInfo(v).itemID;
d.InhertEquipModel.allInhertEquips.hasOwnProperty(v) && (r = d.InhertEquipModel.allInhertEquips[v]);
}
if (t.getEquipment(1)) {
var _ = t.getEquipment(1).id;
a = f.InventoryModel.getEquipmentInfo(_).itemID;
d.InhertEquipModel.allInhertEquips.hasOwnProperty(_) && (a = d.InhertEquipModel.allInhertEquips[_]);
}
if (t.getEquipment(8)) {
var I = t.getEquipment(8).id;
h = f.InventoryModel.getEquipmentInfo(I).itemID;
}
if (t.getEquipment(9)) {
var E = t.getEquipment(9).id;
m = f.InventoryModel.getEquipmentInfo(E).itemID;
}
var T = i.FIST, b = c.UserModel.entity.getEquippedSkill(i.FIST), C = c.UserModel.entity.getEquipment(1);
if (C) {
var A = f.InventoryModel.equipmentDic[C.id];
switch (n.getItem(A.itemID, "item").WeaponType) {
case 1:
T = i.SWORD;
break;

case 2:
T = i.BLADE;
break;

case 3:
T = i.STICK;
break;

case 4:
T = i.WHIP;
break;

case 5:
T = i.HIDDEN_WEAPON;
break;

default:
T = i.FIST;
}
var k = new M.SelectSkillHelper();
k.parseData(g.SkillTable.dic);
for (var N = k.getDataByType(T), R = N.length - 1; R >= 0; --R) if (N[R].on) {
b = N[R].id;
break;
}
}
var D = c.UserModel.entity.getEquippedSkill(i.QINGONG), P = c.UserModel.entity.getEquippedSkill(i.NEIGONG), O = {
age: e,
school: t.school,
sex: l.RoleBaseInfo.sexState,
bValue: c.UserModel.entity.getBodyType(),
fValue: c.UserModel.entity.getAppearance(),
roleHeadValue: o,
roleCoatId: r,
roleEquipId: a,
roleWig: h,
roleFashion: m,
makeInfo: S.MakeUpModel.getRoleMakeInfo(),
level: g.SkillTable.getMySkEvalLv(),
qingID: D,
neiID: P,
fistID: b,
exp: t.exp
};
this.signData.lookFace = JSON.stringify(O);
this.signData.UseAccurateMatch = 1 == this.chatPkOption;
p.Net.sendMsg(s.HttpConst.CTS_CHATPK_MATCH_REQ, this.signData);
};
t.prototype.reqCancelCheckPKRole = function() {
this.cancelPkState = 0;
p.Net.sendMsg(s.HttpConst.CTS_CHATPK_MATCH_CANCEL_REQ, {
roleUniqueId: this.roleUniqueId
});
h.NetMgr.http.sendRequest(s.HttpConst.CANCEL_CHAT_PK, {});
};
t.prototype.reqConnectServer = function() {
this.cancelPkState = 1;
h.NetMgr.http.sendRequest(s.HttpConst.CANCEL_CHAT_PK, {});
};
t.prototype.reqLoadRoleWorldData = function(t) {
0 != t && p.Net.sendMsg(s.HttpConst.CTS_CHATPK_MATCH_CANCEL_REQ, {
roleUniqueId: t
});
};
t.prototype.reqCancelPk = function() {
p.Net.sendMsg(s.HttpConst.CTS_CHAT_DOWN_POWER_REQ, {});
};
t.prototype.reqChatVideoList = function(t, e) {
void 0 === e && (e = {});
0 == t ? h.NetMgr.chatPkHttp.sendRequest(s.HttpConst.REQ_SUBTITLE_NEW, {}, null) : 1 == t ? h.NetMgr.chatPkHttp.sendRequest(s.HttpConst.REQ_SUBTITLE_HOT, {}, null) : 2 == t && h.NetMgr.chatPkHttp.sendRequest(s.HttpConst.REQ_WORLD_RANK, e, null);
};
t.prototype.reqOpenWorldMatch = function() {
p.Net.sendMsg(s.HttpConst.CTS_OPEN_MATCH_INTERFACE_REQ, {});
};
t.prototype.reqCloseWorldMatch = function() {
p.Net.sendMsg(s.HttpConst.CTS_CLOSE_MATCH_INTERFACE_REQ, {});
};
t.prototype.reqQuickWorldMatch = function(t) {
p.Net.sendMsg(s.HttpConst.CTS_SHORTOUT_WORLD_MATCH_INTERFACE_REQ, {
TargetUniqueRoleId: t
});
};
t.prototype.reqMatchNpcOrRole = function() {
h.NetMgr.http.sendReqWithMask(s.HttpConst.CHAT_PK_ACTIVITY, {});
};
t.prototype.getPkEndTime = function() {
var t = 0;
this.pkEndTime >= this.pkStartTime && (t = Math.floor(this.pkEndTime - this.pkStartTime));
var e = t / 60, o = Math.floor(e / 1440), i = Math.floor(e % 1440 / 60), n = Math.floor(e % 1440 % 60);
n = Math.max(1, n);
var a = r.getText(5973).replace(/\[1\]/, o.toString());
return (a = a.replace(/\[1\]/, i.toString())).replace(/\[1\]/, n.toString());
};
t.prototype.reqOfflineMatchRec = function() {
h.NetMgr.chatPkHttp.sendRequest(s.HttpConst.REQ_WORLD_OFFLINE_MATCH_REC, o.ChatVSFightModel.roleUniqueId, null, !0);
};
t.prototype.destroy = function() {
this.chatPKReward = {};
this.hungData = {};
this.scoreArray = [];
this.chatPkState = 0;
this.cancelPkState = 0;
};
return t;
}();
o.ChatVSFightModel = new A();
cc._RF.pop();
}, {
"../battlesystem/SkillTypes": "SkillTypes",
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BattleMgr": "BattleMgr",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../net/HttpConst": "HttpConst",
"../net/Net": "Net",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./InhertEquipModel": "InhertEquipModel",
"./InventoryModel": "InventoryModel",
"./MakeUpModel": "MakeUpModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./SServerFightModel": "SServerFightModel",
"./SelectSkillHelper": "SelectSkillHelper",
"./SkillTable": "SkillTable",
"./UserModel": "UserModel",
"./wSocket/WebSocketModel": "WebSocketModel"
} ],