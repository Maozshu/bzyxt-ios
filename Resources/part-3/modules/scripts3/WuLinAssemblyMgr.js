WuLinAssemblyMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c73cfLl9thAMrGeU/GzQ8bp", "WuLinAssemblyMgr");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.WuLinAssemblyMgr = void 0;
var i = t("../../scripts/utils/EvName"), s = t("../../scripts/gameconfigs/CFMgr"), n = t("../../scripts/gameconfigs/LangMgr"), r = t("../../scripts/battlesystem/SkillTypes"), a = t("../../scripts/battlesystem/utils/WeaponTypes"), c = t("../../scripts/gui/uicomponents/Alert"), p = t("../../scripts/mgrs/BundleMgr"), l = t("../model3/ArenaTeamModel"), h = t("../../scripts/models/ColorVerModel"), u = t("../../scripts/models/CopyFightModel"), d = t("../../scripts/models/CrossServiceModel"), g = t("../../scripts/net/HttpConst"), m = t("../../scripts/models/InventoryModel"), f = t("../../scripts/models/InhertEquipModel"), y = t("../../scripts/mgrs/LayerMgr"), v = t("../../scripts/core/events/MessageCenter"), _ = t("../../scripts/models/MakeUpModel"), M = t("../../scripts/models/MultiPlayerModel"), C = t("../../scripts/net/Net"), I = t("../../scripts/net/NetMgr"), b = t("../../scripts/models/vos/PlayerInfo"), N = t("../../scripts/core/ui/mgrs/PopUpMgr"), T = t("../../scripts/models/vos/RoleBaseInfo"), R = t("../../scripts/models/RoleOtherInfo"), P = t("../../scripts/models/SkillTable"), S = t("../../scripts/models/SServerFightModel"), E = t("../../scripts/mgrs/TimeMgr"), L = t("../../scripts/models/UserModel"), k = t("../../scripts/mgrs/UIMgr"), B = t("../../scripts/models/wSocket/WebSocketModel"), A = t("../../scripts/models/wSocket/WebSocketFactory"), w = t("../model3/WuLinAssemblyModel"), U = function() {
function t() {
this.curType = 0;
this.roleUniqueId = 0;
this.newAccount = "";
this.wulinState = 0;
this.signData = null;
this.st = -1;
this.mainPage = null;
this.matchType = 0;
this.season = 0;
this.table = null;
this.curStateData = null;
this.startTime = 0;
this.sserverT = 0;
this.curEquips = {};
this.curSkills = {};
this.curKnacks = {};
this.KnackObjs = [];
this.showed = !1;
this.scoreArray = [ 0, 0 ];
this.settling = !1;
this.roomId = 0;
this.itemId = 0;
this.targetId = 0;
this.chatStr = "";
this.interval = 1;
this.popDatas = {};
this.idx = 0;
this.callback = null;
this.audienceNpcs = [];
}
t.prototype.init = function() {
this.addEventListeners();
};
t.prototype.addEventListeners = function() {
var t = this;
v.MessageCenter.on(g.HttpConst.JOIN_WULIN_PK_SERVER, function(e, o) {
if (1 == o.eRet) {
t.signData = o.signData;
var s = T.RoleBaseInfo.userAccount;
!d.CrossServiceModel.isEnterCrossServer(!1) && o.hasOwnProperty("newAcc") && (s = o.newAcc);
t.setNewServerUID([ t.signData.roleUniqueId, s, 0 ]);
v.MessageCenter.dispatch(i.EvName.JOIN_WULIN_PK_EVENT);
if (t.callback) {
var n = o.signData.roleUniqueId;
t.callback(n && n > 0);
t.callback = null;
}
} else if (t.callback) {
t.callback(!1);
t.callback = null;
}
}, this);
v.MessageCenter.on(g.HttpConst.GET_WULIN_ARENA_DATA, function(e, o) {
if (1 == o.eRet) {
var n = o.playerArenaData;
t.curSkills = {};
t.curEquips = {};
var r = n.PlayerWeapToSkill;
for (var a in r) if (r[a]) {
var c = s.getItem(r[a], "skill");
c.Type == a && (t.curSkills[c.Type] = r[a]);
}
var p = n.PlayerEquipments, l = m.InventoryModel.equipmentDic;
for (var a in p) parseInt(a) < 8 && p[a] && l.hasOwnProperty(p[a]) ? s.getItem(l[p[a]].itemID, "item").EquipType == a && (t.curEquips[a] = p[a]) : t.curEquips[a] = null;
var h = n.skillGraspData;
t.curKnacks = h.skillGrasp;
t.KnackObjs = h.knackBag;
v.MessageCenter.dispatch(i.EvName.GET_ADJUST_DATA_EVENT, o);
}
}, this);
v.MessageCenter.on(g.HttpConst.UPLOAD_PLAYER_ARENA_DATA, function(e, o) {
if (1 == o.eRet) {
v.MessageCenter.dispatch(i.EvName.ASSEMBLY_ADJUST_SUCCESS);
2 == t.matchType && l.ArenaTeamModel.reqUpdateRoleInfo();
} else c.default.show(n.getText(9130));
}, this);
v.MessageCenter.on(g.HttpConst.REQ_WULIN_ASSEMBLY_MATCHTIME, function(e, o) {
var i = !1;
t.table = null;
t.matchType = o.type;
if (o.WuLinMatchConfigList && o.WuLinMatchConfigList.length > 0) {
i = !0;
t.table = o.WuLinMatchConfigList;
t.curStateData = null;
t.table.sort(function(t, e) {
return t.OpMatchttime > e.OpMatchttime ? 1 : -1;
});
for (var s = t.table.length - 1; s >= 0; s--) {
var r = t.table[s];
r.hasOwnProperty("ReEdMatchtime") || (r.ReEdMatchtime = 0);
r.hasOwnProperty("ReOpMatchtime") || (r.ReOpMatchtime = 0);
r._idx = s;
}
}
if (d.CrossServiceModel.isEnterCrossServer(!1) || i && !(t.matchType <= 0)) t.onEnterSystem(); else {
c.default.show(n.getText(6013481));
t.cancleConnect();
}
});
v.MessageCenter.on(g.HttpConst.STC_START_WATCH_BATTLE_RES, function(e, o) {
if (o.hasOwnProperty("error")) {
t.roomId = 0;
cc.log("Join watch room error. --Akasaka");
} else cc.log("Join watch room success. --Akasaka");
});
v.MessageCenter.on(g.HttpConst.STC_WULIN_BATTLE_TEAM_END_AWARD_SHOW, this.onReceiveBattleEndAwardEvent, this);
v.MessageCenter.on(g.HttpConst.STC_WULIN_BATTLE_AWARD_SHOW, this.onReceiveBattleEndAwardEvent, this);
};
t.prototype.reqStartWatch = function(t) {
if (T.RoleBaseInfo.watching) cc.log("Now is watching! --Akasaka"); else {
this.roomId = t;
C.Net.sendMsg(g.HttpConst.CTS_START_WATCH_BATTLE_REQ, {
RoomId: t
});
}
};
t.prototype.reqEndWatch = function() {
if (T.RoleBaseInfo.watching) {
this.roomId = 0;
this.chatStr = "";
C.Net.sendMsg(g.HttpConst.CTS_END_WATCH_BATTLE_REQ, {});
} else cc.log("Now is not watching! --Akasaka");
};
t.prototype.sendWatchMsg = function(t) {
if (this.chatStr.length > 0) c.default.show(n.getText(924)); else if (this.roomId <= 0) cc.log("Error, curRoomId can't be 0!"); else {
this.chatStr = t;
1 == this.matchType ? w.WuLinAssemblyModel.reqSendWatchMsg(t, this.roomId) : 2 == this.matchType && l.ArenaTeamModel.reqSendWatchMsg(t, this.roomId);
}
};
t.prototype.showWatchMsg = function(t, e) {
if (t && this.chatStr.length > 0) {
var o = {
type: 0,
SenderId: T.RoleBaseInfo.roleID,
SenderName: T.RoleBaseInfo.userName,
SendContext: e || this.chatStr,
SenderTitle: "",
priority: 1
};
v.MessageCenter.dispatch(i.EvName.WULIN_CHAT_MSG, o);
} else cc.log("Error, send message failed. --Akasaka");
this.chatStr = "";
};
t.prototype.useWatchingItem = function(t, e) {
if (!this.settling) if (this.roomId <= 0) cc.log("Error, curRoomid can't be 0!"); else {
var o = s.getItem(t, "MatchGift"), i = o.type, r = o.Price;
if (1 == i && T.RoleBaseInfo.gold < r) c.default.show(n.getText(9223)); else if (2 == i && T.RoleBaseInfo.coins < r) c.default.show(n.getText(3589)); else {
this.itemId = t;
this.targetId = e;
this.settling = !0;
1 == this.matchType ? w.WuLinAssemblyModel.reqUseWatchingItem(t, e, this.roomId) : 2 == this.matchType && l.ArenaTeamModel.reqUseWatchingItem(t, e, this.roomId);
}
}
};
t.prototype.showSelfUseItem = function(t) {
if (t && this.itemId > 0) {
var e = s.getItem(this.itemId, "MatchGift"), o = e.Price;
1 == e.type ? T.RoleBaseInfo.gold -= o : T.RoleBaseInfo.coins -= o;
var r = {
type: 1,
SenderName: T.RoleBaseInfo.userName,
TargetId: this.targetId,
UsedItemId: this.itemId,
priority: 0
};
this.itemId = 0;
this.settling = !1;
v.MessageCenter.dispatch(i.EvName.WULIN_CHAT_MSG, r);
} else {
this.itemId = 0;
this.settling = !1;
c.default.show(n.getText(9242));
}
};
t.prototype.onReceiveBattleEndAwardEvent = function(t, e) {
this.scoreArray = [ 0, 0 ];
this.scoreArray[0] = e.oldScore && e.oldScore > 0 ? e.oldScore : 0;
this.scoreArray[1] = e.newScore && e.newScore > 0 ? e.newScore : 0;
v.MessageCenter.dispatch(i.EvName.WULINPK_SCORE_UPDATE_EVENT, e);
};
t.prototype.setNewServerUID = function(t) {
if (t.length && 0 != t[1]) {
this.roleUniqueId = t[0];
this.newAccount = t[1];
this.wulinState = t[2];
v.MessageCenter.dispatch(i.EvName.WULIN_HTTP_CONNECTED);
}
};
t.prototype.reqJoinPKServer = function(t) {
var e = {
avgPower: P.SkillTable.getMySkEvalLv(),
linkId: B.WebSocketModel.linkData.linkID,
inser: S.SServerFightModel.curSeverID,
channel: cc.sys.isNative ? 1 : 2,
type: this.matchType
};
if (2 == this.matchType) {
e.lookFace = this.getLookFaceStr();
e.adjust = this.getAdjustStr(!0);
}
t && (this.callback = t);
I.NetMgr.http.sendRequest(g.HttpConst.JOIN_WULIN_PK_SERVER, e);
};
t.prototype.reqGetAdjustData = function() {
I.NetMgr.http.sendRequest(g.HttpConst.GET_WULIN_ARENA_DATA, {});
};
t.prototype.reqUploadAdjust = function() {
var t = {};
for (var e in this.curKnacks) t[e] = this.curKnacks[e].slot;
var o = {
skillments: this.curSkills,
equipments: this.curEquips,
skillKnack: t,
type: this.matchType
};
if (2 == this.matchType) {
o.lookFace = this.getLookFaceStr(!1);
o.adjust = this.getAdjustStr();
}
I.NetMgr.http.sendRequest(g.HttpConst.UPLOAD_PLAYER_ARENA_DATA, o);
};
t.prototype.isEnterConnect = function() {
1 == this.wulinState && this.onOpenWulinUI();
};
t.prototype.onOpenWulinUI = function() {
u.CopyFightModel.setSelectCopyModel(1);
B.WebSocketModel.openSocketNet("wulinAssembly");
};
t.prototype.checkConnected = function() {
return this.newAccount.length > 0;
};
t.prototype.openAssemblyEnter = function() {
v.MessageCenter.dispatch(i.EvName.CHECK_WULIN_CROSS);
h.ColorVerModel.changeColorBeforeEnter(function() {
u.CopyFightModel.setSelectCopyModel(99);
S.SServerFightModel.reqAllServerListCount(u.CopyFightModel.getCurCopySceneId(), 2);
}, 1);
};
t.prototype.checkCurState = function(t) {
var e = this.getCurStateData(), o = this.getSTimestamp();
return t == e.MatchType && o > 1e3 * e.OpMatchttime && o < 1e3 * e.EdMatchtime;
};
t.prototype.getCurStateData = function(t, e) {
void 0 === e && (e = 0);
var o = this.getSTimestamp();
if (0 == this.matchType || !this.table) return null;
if (t) {
for (var i = null, s = this.season <= 0, n = 0; n < this.table.length; n++) {
var r = this.table[n];
s && o < r.EdMatchtime && (this.season = r.season);
if (!s && r.season == this.season && r.MatchType == t) {
i = r;
break;
}
}
return i;
}
if (this.curStateData && o < 1e3 * this.curStateData.EdMatchtime) {
o < 1e3 * this.curStateData.OpMatchttime && this.checkFormer(e);
return this.curStateData;
}
this.season = 0;
for (n = this.curStateData ? this.table.indexOf(this.curStateData) : 0; n < this.table.length; n++) {
var a = !1;
if (this.season > 0) {
if (o > 1e3 * this.table[n].OpMatchttime && this.season != this.table[n].season) {
a = !0;
this.season = this.table[n].season;
}
} else this.season = this.table[n].season;
if (a && o < 1e3 * this.table[n].OpMatchttime) break;
this.curStateData = this.table[n];
var c = this.table[n].MatchType == e;
if (this.table[n].MatchType > 0 && o < 1e3 * this.table[n][c ? "ReEdMatchtime" : "EdMatchtime"]) break;
}
return this.curStateData;
};
t.prototype.checkFormer = function(t) {
for (var e = this.getSTimestamp(); ;) {
var o = this.table.indexOf(this.curStateData) - 1;
if (o < 0) break;
for (;!(o > 0 && 0 != this.table[o].MatchType); ) {
if (0 == o) return;
o--;
}
var i = this.table[o];
if (!(e < 1e3 * i[i.MatchType == t ? "ReEdMatchtime" : "EdMatchtime"])) break;
this.curStateData = i;
if (e > 1e3 * i.OpMatchttime) break;
}
};
t.prototype.checkTip = function() {
if (!this.showed && this.curStateData.MatchType > 2) {
this.showed = !0;
c.default.show(n.getText(9145));
}
};
t.prototype.getSignData = function() {
return this.signData;
};
t.prototype.getLookFaceStr = function(t) {
void 0 === t && (t = !0);
var e = L.UserModel.entity, o = Math.floor(e.age.finalValue) - R.RoleOtherInfo.buyAgeTime, i = 0, s = 0, n = 0, r = 0, a = 0, c = 0, p = 0, l = 0;
if (t) {
c = e.getEquipment(3) ? e.getEquipment(3).id : 0;
p = e.getEquipment(2) ? e.getEquipment(2).id : 0;
l = e.getEquipment(1) ? e.getEquipment(1).id : 0;
} else {
c = this.getCurEquipment(3) ? this.getCurEquipment(3) : 0;
p = this.getCurEquipment(2) ? this.getCurEquipment(2) : 0;
l = this.getCurEquipment(1) ? this.getCurEquipment(1) : 0;
}
if (c > 0) {
i = m.InventoryModel.getEquipmentInfo(c).itemID;
f.InhertEquipModel.allInhertEquips.hasOwnProperty(c) && (i = f.InhertEquipModel.allInhertEquips[c]);
}
if (p > 0) {
s = m.InventoryModel.getEquipmentInfo(p).itemID;
f.InhertEquipModel.allInhertEquips.hasOwnProperty(p) && (s = f.InhertEquipModel.allInhertEquips[p]);
}
if (l > 0) {
n = m.InventoryModel.getEquipmentInfo(l).itemID;
f.InhertEquipModel.allInhertEquips.hasOwnProperty(l) && (n = f.InhertEquipModel.allInhertEquips[l]);
}
if (e.getEquipment(8)) {
var h = e.getEquipment(8).id;
r = m.InventoryModel.getEquipmentInfo(h).itemID;
}
if (e.getEquipment(9)) {
var u = e.getEquipment(9).id;
a = m.InventoryModel.getEquipmentInfo(u).itemID;
}
var d = {
age: o,
school: e.school,
sex: T.RoleBaseInfo.sexState,
bValue: L.UserModel.entity.getBodyType(),
fValue: L.UserModel.entity.getAppearance(),
roleHeadValue: i,
roleCoatId: s,
roleEquipId: n,
roleWig: r,
roleFashion: a,
makeInfo: _.MakeUpModel.getRoleMakeInfo()
};
return JSON.stringify(d);
};
t.prototype.getAdjustStr = function(t) {
void 0 === t && (t = !1);
var e, o = [];
if (t) {
var i = b.playerInfo.entity, n = [];
e = i.skillTypeEquipped;
n = i.skillTypeEquipped == r.FIST ? [ r.FIST, r.QINGONG, r.NEIGONG ] : [ r.FIST, e, r.QINGONG, r.NEIGONG ];
for (var c = 0; c < n.length; c++) o.push(i.getEquippedSkill(n[c]));
} else {
var p = this.curEquips;
for (var l in p) if (p[l] && 1 == parseInt(l)) {
var h = m.InventoryModel.getEquipmentInfo(p[l]);
switch (s.getItem(h.itemID, "item").WeaponType) {
case a.SWORD:
e = r.SWORD;
break;

case a.BLADE:
e = r.BLADE;
break;

case a.STICK:
e = r.STICK;
break;

case a.WHIP:
e = r.WHIP;
break;

case a.HIDDEN_WEAPON:
e = r.HIDDEN_WEAPON;
break;

default:
e = r.FIST;
}
}
n = [];
n = e == r.FIST ? [ r.FIST, e, r.QINGONG, r.NEIGONG ] : [ r.FIST, r.QINGONG, r.NEIGONG ];
for (c = 0; c < n.length; c++) {
var u = this.curSkills[n[c]];
o.push(u || 0);
}
}
return JSON.stringify(o);
};
t.prototype.setCurrentSkill = function(t, e) {
cc.js.isEmptyObject(this.curSkills) || (this.curSkills[e] = t);
};
t.prototype.setCurrentEquip = function(t, e) {
cc.js.isEmptyObject(this.curEquips) || (this.curEquips[e] = t);
};
t.prototype.putOffEquipment = function(t) {
return this.curEquips.hasOwnProperty(t) && this.curEquips[t] ? m.InventoryModel.getEquipmentInfo(this.curEquips[t]) : null;
};
t.prototype.getCurEquipment = function(t) {
return this.curEquips.hasOwnProperty(t) && this.curEquips[t] ? m.InventoryModel.getEquipmentInfo(this.curEquips[t]) : null;
};
t.prototype.openWulinUI = function() {
var t = this;
if (!this.mainPage || !cc.isValid(this.mainPage)) if (1 == this.matchType) {
var e = new Promise(function(t, e) {
p.default.prefabs.load("comUI/ComBgUI", cc.Prefab, function(o, i) {
o ? e(o) : t(i);
});
}), o = new Promise(function(t, e) {
p.default.wulinBundle.load("arenaMatchUI/ArenaBtnList", cc.Prefab, function(o, i) {
o ? e(o) : t(i);
});
});
Promise.all([ e, o ]).then(function(e) {
var o = cc.instantiate(e[0]);
o.addComponent("ArenaBgUI");
t.mainPage = o;
N.PopUpMgr.addPopUp(o, y.LayerMgr.popUpLayer);
});
} else 2 == this.matchType && p.default.wulinBundle.load("arenaTeam/ArenaTeamBgUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
t.mainPage = i;
N.PopUpMgr.addPopUp(i, y.LayerMgr.popUpLayer);
});
};
t.prototype.reqCloseAssembly = function() {
0 == this.curType && A.WebSocketFactory.closeSocket();
};
t.prototype.onGetKeyUrl = function() {
if (!(this.st <= 0)) {
k.uiMgr.hideNetworkUI();
clearTimeout(this.st);
this.st = 0;
I.NetMgr.wulinHttp.sendRequest(g.HttpConst.REQ_WULIN_ASSEMBLY_MATCHTIME, {});
}
};
t.prototype.onEnterSystem = function() {
var t = this;
if (99 == u.CopyFightModel.copyType) {
this.curType = 1;
M.MultiPlayerModel.reqEnterMapScene(S.SServerFightModel.sceneID, 1);
2 == this.matchType && this.reqJoinPKServer(function(t) {
if (t) l.ArenaTeamModel.reqUploadRoleInfo(); else {
cc.log("场景进入失败");
y.LayerMgr.bulletTitleLayer.destroyAllChildren();
h.ColorVerModel.changeColorBeforeOut(function() {
w.WuLinAssemblyModel.reqLeaveWulinScene();
});
S.SServerFightModel.reqBackSelfServer();
}
});
} else {
this.curType = 0;
this.reqJoinPKServer(function(e) {
if (e) 1 == t.matchType ? t.openWulinUI() : l.ArenaTeamModel.reqUploadRoleInfo(); else {
c.default.show(n.getText(6013481));
cc.log("请求连接失败");
A.WebSocketFactory.closeSocket();
w.WuLinAssemblyModel.reqCancleWulinType(1);
}
});
}
};
t.prototype.onConnectSuccess = function() {
var t = this;
k.uiMgr.showNetworkUI();
this.st = setTimeout(function() {
clearTimeout(t.st);
t.st = 0;
cc.log("超时");
t.cancleConnect();
}, 5e3);
};
t.prototype.cancleConnect = function() {
k.uiMgr.hideNetworkUI();
if (99 == u.CopyFightModel.copyType) {
cc.log("等待超时，返回本服");
y.LayerMgr.bulletTitleLayer.destroyAllChildren();
h.ColorVerModel.changeColorBeforeOut(function() {
w.WuLinAssemblyModel.reqLeaveWulinScene();
});
} else A.WebSocketFactory.closeSocket();
this.destroy();
};
t.prototype.onReconnectSuccess = function() {
this.mainPage && cc.isValid(this.mainPage, !0) || this.openWulinUI();
};
t.prototype.isInTeam = function() {
return !(2 != this.matchType || !l.ArenaTeamModel.getTeamInfo());
};
t.prototype.isPlayer = function() {
return w.WuLinAssemblyModel.isPlayer() || l.ArenaTeamModel.isCanMatch();
};
t.prototype.onCloseConnect = function() {
this.destroy();
};
t.prototype.onEnterScene = function() {
1 == this.matchType && w.WuLinAssemblyModel.reqSignAssembly(function(t) {
w.WuLinAssemblyModel.reqUploadAwardUrl(t);
}, 2);
};
t.prototype.setConnectType = function(t) {
this.curType = t;
};
t.prototype.getConnectType = function() {
return this.curType;
};
t.prototype.getSTimestamp = function() {
return 0 == this.sserverT || 0 == this.startTime ? E.TimeMgr.getSTimestamp() : this.sserverT + Date.now() - this.startTime;
};
t.prototype.setSTimestamp = function(t) {
this.sserverT = 1e3 * t;
this.startTime = Date.now();
};
t.prototype.popText = function(t, e) {
void 0 === e && (e = cc.v2(0, 0));
var o = this.idx, i = this.getPopText(t, e), s = this.doPopAnim(i, o);
this.popDatas[o] = [ i, s ];
this.idx++;
return o;
};
t.prototype.doPopAnim = function(t, e) {
var o = this;
y.LayerMgr.topLayer.addChild(t);
return cc.tween(t).hide().show().by(2, {
position: cc.v3(0, 150, 0)
}).call(function() {
var t = o.popDatas[e];
t[0].removeFromParent();
t[0].destroy();
delete o.popDatas[e];
}).start();
};
t.prototype.getPopText = function(t, e) {
var o = new cc.Node(), i = o.addComponent(cc.Label), s = o.addComponent(cc.LabelOutline);
o.setAnchorPoint(.5, .5);
o.setPosition(e);
o.color = cc.color(0, 0, 0, 255);
i.fontSize = 25;
i.string = t;
s.color = cc.color(255, 255, 255, 255);
s.width = 3;
return o;
};
t.prototype.registerAudience = function(t) {
this.audienceNpcs.push(t);
};
t.prototype.cleanMap = function() {
for (var t = 0; t < this.audienceNpcs.length; t++) {
var e = this.audienceNpcs[t].node;
cc.isValid(e, !0) && e.destroy();
}
this.audienceNpcs.length = 0;
};
t.prototype.callCelebrate = function(t) {
if (this.audienceNpcs.length) for (var e = 0; e < this.audienceNpcs.length; e++) this.audienceNpcs[e].celebrate(t);
};
t.prototype.changeSkillKnacks = function(t, e) {
var o = this.curKnacks[t];
if (o.slot.length == e.length) {
o.slot = e;
v.MessageCenter.dispatch(i.EvName.UPDATE_SKILL_GRASP);
} else cc.error("Error data");
};
t.prototype.getSkillQuality = function(t) {
t = parseInt(t);
return this.curKnacks.hasOwnProperty(t) ? this.curKnacks[t].rare : 0;
};
t.prototype.getSkillKnack = function(t) {
return this.curKnacks.hasOwnProperty(t) ? this.curKnacks[t].slot : [];
};
t.prototype.getSkillHasKnacks = function(t) {
for (var e = [], o = this.getSkillQuality(t), i = this.getSkillKnack(t), n = 0; n < this.KnackObjs.length; n++) {
var r = s.getItem(this.KnackObjs[n], "skill_Trick"), a = r.Trick_use_skill;
if ((0 == a[0] || a.indexOf(parseInt("" + t)) >= 0 || P.SkillTable.getBaseSkillID(t) == a[0]) && !this.checkDownKnack(r)) {
var c = {
knack: r,
isEquip: i.indexOf(parseInt(this.KnackObjs[n])) >= 0,
canEquip: r.Trick_use_quality <= o
};
e.push(c);
}
}
e.sort(function(t, e) {
return t.canEquip && !e.canEquip ? -1 : t.isEquip && !e.isEquip ? -1 : 1;
});
return e;
};
t.prototype.checkDownKnack = function(t) {
for (var e = 0; e < this.KnackObjs.length; e++) {
var o = s.getItem(this.KnackObjs[e], "skill_Trick");
if (o.Trick_des_group == t.Trick_des_group && t.Trick_quality < o.Trick_quality) return !0;
}
return !1;
};
t.prototype.destroy = function() {
this.audienceNpcs.length = 0;
l.ArenaTeamModel.destroy();
w.WuLinAssemblyModel.destroy();
};
return t;
}();
o.WuLinAssemblyMgr = new U();
cc._RF.pop();
}, {
"../../scripts/battlesystem/SkillTypes": void 0,
"../../scripts/battlesystem/utils/WeaponTypes": void 0,
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/BundleMgr": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/mgrs/TimeMgr": void 0,
"../../scripts/mgrs/UIMgr": void 0,
"../../scripts/models/ColorVerModel": void 0,
"../../scripts/models/CopyFightModel": void 0,
"../../scripts/models/CrossServiceModel": void 0,
"../../scripts/models/InhertEquipModel": void 0,
"../../scripts/models/InventoryModel": void 0,
"../../scripts/models/MakeUpModel": void 0,
"../../scripts/models/MultiPlayerModel": void 0,
"../../scripts/models/RoleOtherInfo": void 0,
"../../scripts/models/SServerFightModel": void 0,
"../../scripts/models/SkillTable": void 0,
"../../scripts/models/UserModel": void 0,
"../../scripts/models/vos/PlayerInfo": void 0,
"../../scripts/models/vos/RoleBaseInfo": void 0,
"../../scripts/models/wSocket/WebSocketFactory": void 0,
"../../scripts/models/wSocket/WebSocketModel": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/Net": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0,
"../model3/ArenaTeamModel": "ArenaTeamModel",
"../model3/WuLinAssemblyModel": "WuLinAssemblyModel"
} ],