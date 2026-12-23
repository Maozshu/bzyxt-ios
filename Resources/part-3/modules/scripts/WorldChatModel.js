WorldChatModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "edcc9G1h+VPcY/Pct6m16bD", "WorldChatModel");
var i = this && this.__awaiter || function(t, e, o, i) {
return new (o || (o = Promise))(function(n, r) {
function a(t) {
try {
l(i.next(t));
} catch (t) {
r(t);
}
}
function s(t) {
try {
l(i.throw(t));
} catch (t) {
r(t);
}
}
function l(t) {
t.done ? n(t.value) : (e = t.value, e instanceof o ? e : new o(function(t) {
t(e);
})).then(a, s);
var e;
}
l((i = i.apply(t, e || [])).next());
});
}, n = this && this.__generator || function(t, e) {
var o, i, n, r, a = {
label: 0,
sent: function() {
if (1 & n[0]) throw n[1];
return n[1];
},
trys: [],
ops: []
};
return r = {
next: s(0),
throw: s(1),
return: s(2)
}, "function" == typeof Symbol && (r[Symbol.iterator] = function() {
return this;
}), r;
function s(t) {
return function(e) {
return l([ t, e ]);
};
}
function l(r) {
if (o) throw new TypeError("Generator is already executing.");
for (;a; ) try {
if (o = 1, i && (n = 2 & r[0] ? i.return : r[0] ? i.throw || ((n = i.return) && n.call(i), 
0) : i.next) && !(n = n.call(i, r[1])).done) return n;
(i = 0, n) && (r = [ 2 & r[0], n.value ]);
switch (r[0]) {
case 0:
case 1:
n = r;
break;

case 4:
a.label++;
return {
value: r[1],
done: !1
};

case 5:
a.label++;
i = r[1];
r = [ 0 ];
continue;

case 7:
r = a.ops.pop();
a.trys.pop();
continue;

default:
if (!(n = a.trys, n = n.length > 0 && n[n.length - 1]) && (6 === r[0] || 2 === r[0])) {
a = 0;
continue;
}
if (3 === r[0] && (!n || r[1] > n[0] && r[1] < n[3])) {
a.label = r[1];
break;
}
if (6 === r[0] && a.label < n[1]) {
a.label = n[1];
n = r;
break;
}
if (n && a.label < n[2]) {
a.label = n[2];
a.ops.push(r);
break;
}
n[2] && a.ops.pop();
a.trys.pop();
continue;
}
r = e.call(t, a);
} catch (t) {
r = [ 6, t ];
i = 0;
} finally {
o = n = 0;
}
if (5 & r[0]) throw r[1];
return {
value: r[0] ? r[1] : void 0,
done: !0
};
}
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.WorldChatModel = void 0;
var r = t("../core/libs/lz-string"), a = t("../utils/MadUtils"), s = t("../gameconfigs/CFMgr"), l = t("../gameconfigs/LangMgr"), c = t("../battlesystem/BattleSystem"), p = t("../gameconfigs/AppData"), h = t("../core/events/MessageCenter"), u = t("../net/HttpConst"), f = t("../net/NetMgr"), d = t("./vos/RoleBaseInfo"), g = t("../net/Net"), m = t("../utils/EvName"), y = t("./RoleOtherInfo"), v = t("../gui/uicomponents/Alert"), _ = t("./SkillTable"), S = t("./ChatVSFightModel"), M = t("../mgrs/GSceneMgr"), I = t("./CopyFightModel"), E = t("./wSocket/WebSocketModel"), T = t("../mgrs/LogOutMgr"), b = t("./wSocket/WebSocketFactory"), C = t("../gamescenes/maputils/MapUtils"), A = t("../mgrs/battlemodes/SBattleResLoader"), k = t("../mgrs/BundleMgr"), N = t("../gui/battle/panelscripts/ReplayPanelMediator"), R = t("../core/ui/mgrs/PopUpMgr"), D = t("../mgrs/LayerMgr"), P = t("../mgrs/UIMgr"), O = t("../mgrs/GameSettings"), B = t("../mgrs/battlemodes/AncBattleResLoader"), w = t("../mgrs/battlemodes/StaticFigResLoader"), L = t("../mgrs/BattleMgr"), U = t("../mgrs/LoginMgr"), x = t("../mgrs/battlemodes/AncBattleRes3V3Loader"), F = t("../mgrs/battlemodes/SBattleRes3V3Loader"), H = t("./WeiXinQQModel"), j = t("./SwornModel"), G = t("../utils/MadUtilsTS"), q = t("./HangUpModel"), V = function() {
function e() {
this.chatStr = "";
this.curChatType = 0;
this.friendChatData = {};
this.curFriendId = 0;
this.tempListNum = {};
this.fightVideoUrl = "";
this.fightTime = 0;
this.battleId = 0;
this.countNum = 0;
this.roleAchieve = [];
this.lookType = 0;
this.addSubtitleData = {};
this.lookVideoType = 0;
this.battle3v3Data = {};
this.pvp3DataLog = {};
this.btPanel = null;
}
e.prototype.init = function() {
var e = this;
this.chatStr = "";
this.curChatType = 0;
this.friendChatData = {};
this.curFriendId = 0;
this.tempListNum = {};
this.fightVideoUrl = "";
this.fightTime = 0;
this.battleId = 0;
this.countNum = 0;
this.roleAchieve = [];
this.lookType = 0;
this.addSubtitleData = {};
this.lookVideoType = 0;
this.battle3v3Data = {
randSeed: 0,
battleData: []
};
this.pvp3DataLog = {};
var p = this;
h.MessageCenter.on(u.HttpConst.STC_CHAT_CHANNEL_RES, function(i, n) {
if (0 == n.ret) {
e.curChatType = n.chatChannel;
var r = g.Net.getMessageEnumValue("ChatChannel");
if (n.hasOwnProperty("TextProperty")) {
var a = n.TextProperty.split(",");
if (a.length) for (var c = 0; c < a.length; c++) e.roleAchieve.push(a[c]);
}
n.chatChannel != r.WorldChannel && n.chatChannel != r.DoubleMajorChannel || h.MessageCenter.dispatch(m.EvName.CHATMSGLISTEVENT, n.chatHistory);
n.chatChannel != r.WorldChannel || b.WebSocketFactory.isCrossChat() || Promise.resolve().then(function() {
return t("../../scripts3/model3/RedPacketModel");
}).then(function(t) {
t.RedPacketModel.openWorldChat();
});
var p = {
chatHistory: n.chatHistory,
type: n.chatChannel
};
h.MessageCenter.dispatch(m.EvName.STC_WORLD_HISTORY_CHAT_EVENT, p);
if (n.chatChannel != r.WorldChannel) return;
var u = !0;
if (n.hasOwnProperty("chatHistory") && n.chatHistory) for (var f = 0; f < n.chatHistory.length; f++) if (n.chatHistory[f].hasOwnProperty("SenderId") && n.chatHistory[f].SenderId == d.RoleBaseInfo.roleID) {
u = !1;
break;
}
if (u && n.hasOwnProperty("TextProperty")) {
var y = n.TextProperty.split(",");
if (y.length) for (var v = 0; v < y.length; v++) {
var _ = s.getItem(y[v], "fight_score");
if (parseInt(_.intext) > 0) {
o.WorldChatModel.reqChannelChatMsg(0, l.getText(_.intext));
break;
}
}
}
}
}, this);
h.MessageCenter.on(u.HttpConst.SET_CHAT_RED_DOT_NOTIFY, function() {
y.RoleOtherInfo.isFriendChatRed = !0;
h.MessageCenter.dispatch(m.EvName.SET_FRIEND_CHAT_RED);
}, this);
h.MessageCenter.on(u.HttpConst.STC_CHAT_NOTIFY, function(t, i) {
var n = {
SenderId: i.chatMessageItem.SenderId,
SenderName: i.chatMessageItem.SenderName,
SendContext: i.chatMessageItem.SendContext,
SenderTitle: i.chatMessageItem.SenderTitle,
channelValue: 0,
school: i.chatMessageItem.school,
sendTime: i.chatMessageItem.sendTime
};
i.chatMessageItem.hasOwnProperty("TextProperty") ? n.TextProperty = i.chatMessageItem.TextProperty : n.TextProperty = "";
var r = g.Net.getMessageEnumValue("ChatChannel");
if (e.curChatType != r.WorldChannel && e.curChatType != r.DoubleMajorChannel || e.curChatType != i.chatChannel) if (e.curChatType == r.PrivateChannel && i.chatChannel == r.PrivateChannel) {
if (e.curFriendId == i.chatMessageItem.SenderId) {
j.SwornModel.setChatRedData(o.WorldChatModel.curFriendId, 1);
h.MessageCenter.dispatch(m.EvName.CHATMSGEVENT, n);
}
n.SendContext = [ n.SendContext ];
n.sendTime = [ n.sendTime ];
e.saveFriendChatData(n.SenderId, n);
} else {
e.curChatType == i.chatChannel && e.curChatType == r.SceneChannel ? h.MessageCenter.dispatch(m.EvName.STC_CHANNEL_CHAT_EVENT, n) : e.curChatType == i.chatChannel && e.curChatType == r.TeamChannel ? h.MessageCenter.dispatch(m.EvName.STC_CHANNEL_CHAT_EVENT, n) : e.curChatType == i.chatChannel && e.curChatType == r.WuLinTeamChannel && h.MessageCenter.dispatch(m.EvName.STC_CHANNEL_CHAT_EVENT, n);
if (!d.RoleBaseInfo.forbbidentMap.hasOwnProperty(n.SenderName)) {
h.MessageCenter.dispatch(m.EvName.STC_ROLE_TALK_EVENT, n);
if (y.RoleOtherInfo.judgeResTeamState(n.SendContext)) {
var a = y.RoleOtherInfo.regTeamStringToJsonFunc(n.SendContext), c = a.TeamEventType, p = y.RoleOtherInfo.changeInputWordStr(a.TeamEventParam), u = "";
if (1 == parseInt(c)) u = l.getText("3637"); else if (7 == parseInt(c) || 2 == parseInt(c) || 11 == parseInt(c)) u = l.getText("3635"); else if (6 == parseInt(c)) u = l.getText("3636"); else if (5 == parseInt(c)) u = l.getText("3638"); else if (12 == parseInt(c)) u = l.getText("4240"); else if (14 == parseInt(c)) {
var f = JSON.parse(a.TeamEventParam);
p = f.RoleName;
var v = s.getItem(f.ItemId, "item");
u = l.getText(6015540).replace(/\[2\]/, l.getText(v.Name));
} else 15 == parseInt(c) && (u = l.getText(6015543));
n.SendContext = u.replace(/\[1\]/, p);
n.channelValue = 2;
h.MessageCenter.dispatch(m.EvName.ADD_DANMU_MESSAGE_EVENT, n);
} else {
i.chatChannel == r.TeamChannel && (n.channelValue = 1);
h.MessageCenter.dispatch(m.EvName.ADD_DANMU_MESSAGE_EVENT, n);
}
}
} else {
h.MessageCenter.dispatch(m.EvName.CHATMSGEVENT, n);
e.curChatType == r.WorldChannel && h.MessageCenter.dispatch(m.EvName.STC_CHANNEL_CHAT_EVENT, n);
}
}, this);
h.MessageCenter.on(u.HttpConst.STC_CHAT_SEND_RES, function(t, o) {
if (0 == o.ret) {
var i = {
SenderId: d.RoleBaseInfo.roleID,
SenderName: d.RoleBaseInfo.userName,
SendContext: e.chatStr,
SenderTitle: C.MapUtils.getSchoolTitleValue(),
TextProperty: e.roleAchieve,
channelValue: 0,
school: d.RoleBaseInfo.school
};
o.hasOwnProperty("sendTime") && (i.sendTime = o.sendTime);
o.hasOwnProperty("content") && (i.SendContext = o.content);
var n = g.Net.getMessageEnumValue("ChatChannel");
if (o.chatChannel == n.WorldChannel) h.MessageCenter.dispatch(m.EvName.CHATMSGEVENT, i); else if (o.chatChannel == n.PrivateChannel) {
e.curFriendId > 0 && h.MessageCenter.dispatch(m.EvName.CHATMSGEVENT, i);
i.SendContext = [ i.SendContext ];
i.sendTime && (i.sendTime = [ i.sendTime ]);
e.saveFriendChatData(e.curFriendId, i);
h.MessageCenter.dispatch(m.EvName.FRIEND_MESSAGE_NOTIFY, e.curFriendId);
}
if (o.chatChannel == n.SceneChannel || o.chatChannel == n.WorldChannel || o.chatChannel == n.TeamChannel || o.chatChannel == n.WuLinTeamChannel) {
h.MessageCenter.dispatch(m.EvName.STC_CHANNEL_CHAT_EVENT, i);
if (o.chatChannel == n.SceneChannel || o.chatChannel == n.TeamChannel) {
h.MessageCenter.dispatch(m.EvName.STC_ROLE_TALK_EVENT, i);
if (y.RoleOtherInfo.judgeResTeamState(i.SendContext)) {
var r = y.RoleOtherInfo.regTeamStringToJsonFunc(i.SendContext), a = r.TeamEventType, c = y.RoleOtherInfo.changeInputWordStr(r.TeamEventParam), p = "";
if (1 == parseInt(a)) p = l.getText("3637"); else if (2 == parseInt(a) || 11 == parseInt(a) || 7 == parseInt(a)) p = l.getText("3635"); else if (6 == parseInt(a)) p = l.getText("3636"); else if (5 == parseInt(a)) p = l.getText("3638"); else if (12 == parseInt(a) || 10 == parseInt(a)) p = l.getText("4240"); else if (14 == parseInt(a)) {
var u = JSON.parse(r.TeamEventParam);
c = u.RoleName;
var f = s.getItem(u.ItemId, "item");
p = l.getText(6015540).replace(/\[2\]/, l.getText(f.Name));
} else 15 == parseInt(a) && (p = l.getText(6015543));
i.SendContext = p.replace(/\[1\]/, c);
i.channelValue = 2;
h.MessageCenter.dispatch(m.EvName.ADD_DANMU_MESSAGE_EVENT, i);
} else {
o.chatChannel == n.TeamChannel && (i.channelValue = 1);
h.MessageCenter.dispatch(m.EvName.ADD_DANMU_MESSAGE_EVENT, i);
}
}
}
}
}, this);
h.MessageCenter.on(u.HttpConst.STC_PRIVATE_CHAT_RES, function(t, o) {
var i = g.Net.getMessageEnumValue("ChatChannel");
0 == o.ret && (e.curChatType = i.PrivateChannel);
}, this);
h.MessageCenter.on(u.HttpConst.STC_PRIVATE_CHAT_NOTIFY, function(t, o) {
e.saveFriendChatData(o.SenderId, o);
p.tempListNum.hasOwnProperty(o.SenderId) ? p.tempListNum[o.SenderId] += o.SendContext.length : p.tempListNum[o.SenderId] = o.SendContext.length;
p.tempListNum[o.SenderId] > 99 && (p.tempListNum[o.SenderId] = 99);
h.MessageCenter.dispatch(m.EvName.FRIEND_MESSAGE_NOTIFY, o.SenderId);
}, this);
h.MessageCenter.on(u.HttpConst.TIP_OFF_USER, function(t, e) {
1 == e.eRet && v.default.show(l.getText(1548));
}, this);
h.MessageCenter.on(u.HttpConst.STC_SUBTITLE_POST_ADDR, function(t, o) {
if (o.hasOwnProperty("postAddr")) {
e.fightVideoUrl = o.postAddr;
f.NetMgr.chatFightHttp.initSetServerUrl(o.postAddr, 1);
f.NetMgr.chatPkHttp.initSetServerUrl(o.worldPostAddr, 0);
}
}, this);
h.MessageCenter.on(u.HttpConst.STC_WULIN_POST_ADDR, function(e, o) {
if (o.hasOwnProperty("wuLinPostAddr")) {
f.NetMgr.wulinHttp.initSetServerUrl(o.wuLinPostAddr, 2);
h.MessageCenter.dispatch(m.EvName.WULIN_HTTP_CONNECTED);
Promise.resolve().then(function() {
return t("../../scripts3/mgrs3/WuLinAssemblyMgr");
}).then(function(t) {
t.WuLinAssemblyMgr.onGetKeyUrl();
});
}
}, this);
h.MessageCenter.on(u.HttpConst.STC_WULIN_TEAM_POST_ADDR, function(e, o) {
if (o.hasOwnProperty("wuLinTeamPostAddr")) {
f.NetMgr.wulinHttp.initSetServerUrl(o.wuLinTeamPostAddr, 2);
h.MessageCenter.dispatch(m.EvName.WULIN_HTTP_CONNECTED);
Promise.resolve().then(function() {
return t("../../scripts3/mgrs3/WuLinAssemblyMgr");
}).then(function(t) {
t.WuLinAssemblyMgr.onGetKeyUrl();
});
}
}, this);
h.MessageCenter.on(u.HttpConst.RES_SUBTITLE_NEW, function(t, e) {
e.data && h.MessageCenter.dispatch(m.EvName.CHAT_PK_VIDEO_EVENT, e.data);
}, this);
h.MessageCenter.on(u.HttpConst.RES_SUBTITLE_HOT, function(t, e) {
e.data && h.MessageCenter.dispatch(m.EvName.CHAT_PK_VIDEO_EVENT, e.data);
}, this);
h.MessageCenter.on(u.HttpConst.RES_SUBTITLE_SEE, function(t, o) {
e.pvp3DataLog = {};
o && o.data && o.data.logs || cc.log("video is Error!");
o.data.logs = JSON.parse(r.decompressFromBase64(o.data.logs));
var l, h, u = o.data.logs[0].JsonData, f = {}, d = {};
p.battle3v3Data = {
randSeed: 0,
battleData: []
};
var g = 11 == u.battleType || 12 == u.battleType;
if (g) {
if (!u.hasOwnProperty("PlayersDatas")) return;
f = JSON.parse(u.PlayersDatas[0]).AttckData;
d = JSON.parse(u.PlayersDatas[0]).EnemyData;
p.battle3v3Data.randSeed = u.RandSeed;
for (var m = 1; m < u.PlayersDatas.length; m++) p.battle3v3Data.battleData.push(u.PlayersDatas[m]);
for (var y = o.data.logs, v = 1; v < y.length; ++v) {
var _ = y[v].JsonData, S = y[v].ActionType;
p.pvp3DataLog.hasOwnProperty(S) || (p.pvp3DataLog[S] = []);
p.pvp3DataLog[S].push(_.battleData);
}
o.data.hasOwnProperty("chats") && (p.pvp3DataLog.chats = o.data.chats);
o = p.pvp3DataLog;
} else {
f = u.AttckData;
d = u.EnemyData;
}
a.parsePlayerData(f);
a.parsePlayerData(d);
var I = f;
I.pvpType = 1;
l = a.createPlayerBattleEntity(I);
(I = d).pvpType = 1;
h = a.createPlayerBattleEntity(I);
var E = new c(u.RandSeed, l, h, 2), T = M.GSceneMgr.getCurSceneID(), b = s.getItem(T, "map").FightScene;
P.uiMgr.showNetworkUI();
var C = G.MadUtilsTS.getPartner(l), L = G.MadUtilsTS.getPartner(h);
if (C || L) {
var U = [ l ], H = [ h ];
C && U.push(C);
L && H.push(L);
E.addEntityAs(U);
E.addEntityBs(H);
}
var j = null;
(function(t, e, o, r, a, s) {
return i(this, void 0, void 0, function() {
return n(this, function(i) {
switch (i.label) {
case 0:
switch (O.default.actionMode) {
case 1:
return [ 3, 1 ];

case 2:
return [ 3, 3 ];
}
return [ 3, 5 ];

case 1:
return [ 4, (j = g ? new x.AncBattleRes3V3Loader() : new B.AncBattleResLoader()).checkPartnerRes(t, e, a, s) ];

case 2:
i.sent();
return [ 2, j.loadBattleRes(t, e, o, r).catch(function() {
return (j = new w.StaticFigResLoader()).checkPartnerRes(t, e, a, s).then(function() {
return j.loadBattleRes(t, e, o);
});
}) ];

case 3:
return [ 4, (j = g ? new F.SBattleRes3V3Loader() : new A.SBattleResLoader()).checkPartnerRes(t, e, a, s) ];

case 4:
i.sent();
return [ 2, j.loadBattleRes(t, e, o, r).catch(function() {
return (j = new w.StaticFigResLoader()).checkPartnerRes(t, e, a, s).then(function() {
return j.loadBattleRes(t, e, o);
});
}) ];

case 5:
return [ 4, (j = new w.StaticFigResLoader()).checkPartnerRes(t, e, a, s) ];

case 6:
i.sent();
return [ 2, j.loadBattleRes(t, e, o) ];
}
});
});
})(l, h, "battle/BattleReplay", b, C, L).then(function() {
P.uiMgr.hideNetworkUI();
var t = k.default.prefabs.get("battle/BattleReplay", cc.Prefab), e = cc.instantiate(t);
p.btPanel = e;
var i = e.getComponent(N.ReplayPanelMediator);
i.battleResLoader = j;
R.PopUpMgr.addPopUp(e, D.LayerMgr.popUpLayer);
i.setBattleSystem(E);
i.setReplayData(o, u.battleType);
i.setFightSceneID(b);
i.setFightTime(p.fightTime);
i.battleDisplay.setFightScene(j.createFightScene());
});
}, this);
h.MessageCenter.on(u.HttpConst.RES_SUBTITLE_ADD, function(t, o) {
if (-1 == o.count) v.default.show(l.getText(3138)); else if (o.count > 0) {
e.countNum = o.count;
v.default.show(l.getText(3145));
o.hasOwnProperty("insert_content") && o.insert_content.length > 0 && (e.chatStr = o.insert_content);
h.MessageCenter.dispatch(m.EvName.BARRAGE_MESSAGE_EVENT, e.chatStr);
} else v.default.show(l.getText(3137));
}, this);
h.MessageCenter.on(u.HttpConst.RES_SUBTITLE_HIGHT, function(t, e) {
e.data && h.MessageCenter.dispatch(m.EvName.FIGHT_RANK_EVENT, e);
}, this);
h.MessageCenter.on(u.HttpConst.RES_SUBTITLE_LOW, function(t, e) {
e.data && h.MessageCenter.dispatch(m.EvName.FIGHT_RANK_EVENT, e);
}, this);
h.MessageCenter.on(u.HttpConst.CHAT_PROPERTY_CHANGE, function(t, o) {
if (0 != o.TextProperty.length) {
var i = o.TextProperty.split(",");
e.roleAchieve = [];
if (i.length) for (var n = 0; n < i.length; n++) e.roleAchieve.push(i[n]);
}
}, this);
h.MessageCenter.on(u.HttpConst.ADD_SUBTITLEREQ, function(t, e) {
p.reqAddSubtitle(e);
}, this);
h.MessageCenter.on(u.HttpConst.STC_ROOM_RECEIVE_MSG_RES, function(t, e) {
var o = e.BattleRoomChatMessage, i = {
SenderName: o.SenderName,
SendContext: o.Content,
SenderTitle: "",
type: 0,
priority: 3
};
h.MessageCenter.dispatch(m.EvName.WULIN_CHAT_MSG, i);
}, this);
h.MessageCenter.on(u.HttpConst.STC_ROOM_RECEIVE_USE_ITEM_RES, function(t, e) {
e.type = 1;
e.priority = 2;
h.MessageCenter.dispatch(m.EvName.WULIN_CHAT_MSG, e);
}, this);
};
e.prototype.tipOff = function(t) {
var e = {
limitID: t
};
f.NetMgr.http.sendRequest(u.HttpConst.TIP_OFF_USER, e);
};
e.prototype.readFriendChatData = function(t) {
var e = d.RoleBaseInfo.roleID;
if (cc.sys.localStorage.getItem("fChat" + e)) {
var o = cc.sys.localStorage.getItem("fChat" + e), i = JSON.parse(o);
for (var n in i) if (t.hasOwnProperty(n)) this.friendChatData[n] = i[n]; else {
this.friendChatData.hasOwnProperty(n) && delete this.friendChatData[n];
delete i[n];
}
var r = JSON.stringify(i);
cc.sys.localStorage.setItem("fChat" + e, r);
}
};
e.prototype.saveFriendChatData = function(t, e) {
this.friendChatData.hasOwnProperty(t) || (this.friendChatData[t] = {
id: t,
chatAy: []
});
for (var o = 0; o < e.SendContext.length; o++) {
var i = {
SenderId: e.SenderId,
SenderName: e.SenderName,
SenderTitle: e.SenderTitle,
SendContext: e.SendContext[o],
school: e.school ? e.school : 0,
sendTime: e.sendTime[o]
};
this.friendChatData[t].chatAy.push(i);
}
var n = JSON.stringify(this.friendChatData);
cc.sys.localStorage.setItem("fChat" + d.RoleBaseInfo.roleID, n);
};
e.prototype.deleteFriendChat = function(t) {
if (cc.sys.localStorage.getItem("fChat" + d.RoleBaseInfo.roleID)) {
var e = cc.sys.localStorage.getItem("fChat" + d.RoleBaseInfo.roleID), o = JSON.parse(e);
o.hasOwnProperty(t) && delete o[t];
this.friendChatData.hasOwnProperty(t) && delete this.friendChatData[t];
var i = JSON.stringify(o);
cc.sys.localStorage.setItem("fChat" + d.RoleBaseInfo.roleID, i);
}
};
e.prototype.reqChannelChatMsg = function(t, e, o) {
void 0 === o && (o = "");
this.chatStr = e;
o.length > 0 && y.RoleOtherInfo.hasAllBadWords(o) && "zh" == p.lang ? g.Net.sendMsg(u.HttpConst.CTS_CHATMESG, {
toRoleId: t,
content: e,
contentExt: o
}) : g.Net.sendMsg(u.HttpConst.CTS_CHATMESG, {
toRoleId: t,
content: e
});
H.WeiXinQQModel.isWeiXinGame() && H.WeiXinQQModel.checkContent(e);
};
e.prototype.reqOpenChatChannel = function(t) {
var e = g.Net.getMessageEnumValue("ChatChannel"), o = {
chatChannel: e[t]
};
o.IsOnHook = q.HangUpModel.isBreaking;
if ("DoubleMajorChannel" === t && q.HangUpModel.isBreaking && q.HangUpModel.crossData) {
o.IsOnHook = !0;
Object.assign(o, q.HangUpModel.crossData);
}
g.Net.sendMsg(u.HttpConst.CTS_OPEN_CHANNEL, o);
this.curChatType = e[t];
};
e.prototype.reqCloseAllChat = function() {
if (this.curChatType > 0) {
g.Net.sendMsg(u.HttpConst.CTS_CLOSE_ALL_CHANNEL, {});
this.curChatType = 0;
}
};
e.prototype.selectPrivateChatId = function(t) {
this.curFriendId = t;
this.tempListNum.hasOwnProperty(t) && delete this.tempListNum[t];
};
e.prototype.openChatUI = function() {
var t = M.GSceneMgr.getCurSceneID();
T.default.log("sceneID = " + t.toString());
if (40001 == t) {
b.WebSocketFactory.setConnectStateValue(2);
h.MessageCenter.dispatch(m.EvName.OPEN_NORMAL_CHAT_EVENT, 1);
} else if (7 == M.GSceneMgr.mode) {
b.WebSocketFactory.setConnectStateValue(2);
h.MessageCenter.dispatch(m.EvName.OPEN_NORMAL_CHAT_EVENT, 4);
} else if (t == I.CopyFightModel.getCurCopySceneId() || s.getCopyMap(t)) {
b.WebSocketFactory.setConnectStateValue(2);
h.MessageCenter.dispatch(m.EvName.OPEN_NORMAL_CHAT_EVENT, 2);
} else E.WebSocketModel.openSocketNet("chat");
};
e.prototype.fightChatUI = function(t) {
void 0 === t && (t = null);
k.default.prefabs.load("fuben/chat", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
R.PopUpMgr.addPopUp(o, D.LayerMgr.topLayer);
o.getComponent("TeamChatUI").setData(2);
});
};
e.prototype.destroy = function() {
this.chatStr = "";
this.curFriendId = 0;
this.curChatType = 0;
this.friendChatData = {};
this.tempListNum = {};
this.fightVideoUrl = "";
this.fightTime = 0;
this.battleId = 0;
this.roleAchieve = [];
this.lookType = 0;
};
e.prototype.reqVideoList = function(t) {
if (0 == t) f.NetMgr.chatFightHttp.sendRequest(u.HttpConst.REQ_SUBTITLE_NEW, {}, null, !0); else if (1 == t) f.NetMgr.chatFightHttp.sendRequest(u.HttpConst.REQ_SUBTITLE_HOT, {}, null, !0); else if (2 == t) {
var e = _.SkillTable.getMaxSkillLv();
parseInt(e) >= 300 || y.RoleOtherInfo.reBirthTime > 0 ? f.NetMgr.chatFightHttp.sendRequest(u.HttpConst.REQ_SUBTITLE_HIGH, {}, null, !0) : f.NetMgr.chatFightHttp.sendRequest(u.HttpConst.REQ_SUBTITLE_LOW, {}, null, !0);
}
};
e.prototype.reqChatVideoList = function(t, e) {
void 0 === e && (e = {});
void 0 === e && (e = {});
0 == t ? f.NetMgr.chatPkHttp.sendRequest(u.HttpConst.REQ_SUBTITLE_NEW, {}, null, !0) : 1 == t ? f.NetMgr.chatPkHttp.sendRequest(u.HttpConst.REQ_SUBTITLE_HOT, {}, null, !0) : 2 == t && f.NetMgr.chatPkHttp.sendRequest(u.HttpConst.REQ_WORLD_RANK, e, null, !0);
};
e.prototype.reqAddSubtitle = function(t) {
this.chatStr = this.addSubtitleData.insert_content;
t = {
battle_id: this.addSubtitleData.battle_id,
insert_offset: this.addSubtitleData.insert_offset,
insert_content: this.addSubtitleData.insert_content,
user_id: t.user_id,
user_name: t.user_name,
unique_user_id: t.unique_user_id,
unique_user_name: t.unique_user_name,
sign: t.sign
};
1 == this.lookType ? f.NetMgr.chatPkHttp.sendRequest(u.HttpConst.REQ_SUBTITLE_ADD, t, null, !0) : -1 == this.lookType ? f.NetMgr.wulinHttp.sendRequest(u.HttpConst.REQ_SUBTITLE_ADD, t, null, !0) : f.NetMgr.chatFightHttp.sendRequest(u.HttpConst.REQ_SUBTITLE_ADD, t, null, !0);
};
e.prototype.reqGetAddSubtitle = function(t, e, o) {
this.addSubtitleData = {
battle_id: t,
insert_offset: e,
insert_content: o
};
f.NetMgr.http.sendReqWithMask(u.HttpConst.ADD_SUBTITLEREQ, {});
};
e.prototype.reqLookVideo = function(t, e, o) {
if (L.BattleMgr.inBattle) v.default.show(l.getText(3143)); else {
this.fightTime = e;
this.battleId = t;
this.lookType = o;
1 == o ? 0 != S.ChatVSFightModel.roleUniqueId ? f.NetMgr.chatPkHttp.sendRequest(u.HttpConst.REQ_SUBTITLE_SEE, {
battle_id: t
}, null, !0) : v.default.show(l.getText("4520")) : -1 == o ? f.NetMgr.wulinHttp.sendRequest(u.HttpConst.REQ_SUBTITLE_SEE, {
battle_id: t
}, null, !0) : f.NetMgr.chatFightHttp.sendRequest(u.HttpConst.REQ_SUBTITLE_SEE, {
battle_id: t
}, null, !0);
}
};
e.prototype.reqWulinChannelChatMsg = function(t) {
g.Net.sendMsg(u.HttpConst.CTS_ROOM_SEND_MSG_REQ, {
Content: t
});
};
e.prototype.removeBlockStringFunc = function(t) {
return U.LoginMgr.judgeLangEn() ? t : t.replace(/[ ]|[\r\n]/g, "");
};
e.prototype.gmcheckLookVideo = function(t, e) {
0 == e ? f.NetMgr.chatFightHttp.sendRequest(u.HttpConst.REQ_SUBTITLE_SEE, {
battle_id: t
}, null, !0) : f.NetMgr.chatPkHttp.sendRequest(u.HttpConst.REQ_SUBTITLE_SEE, {
battle_id: t
}, null, !0);
};
e.prototype.initNextVideo = function() {
return i(this, void 0, void 0, function() {
var t, e, o, i, r, s, l, p, h, u, f, d, g, y, v, _ = this;
return n(this, function(n) {
switch (n.label) {
case 0:
if (this.battle3v3Data.battleData.length <= 0) return [ 2, !0 ];
t = this.battle3v3Data.battleData.shift();
e = JSON.parse(t).AttckData;
o = JSON.parse(t).EnemyData;
i = this.battle3v3Data.randSeed;
a.parsePlayerData(e);
a.parsePlayerData(o);
(r = e).pvpType = 1;
s = a.createPlayerBattleEntity(r);
(r = o).pvpType = 1;
l = a.createPlayerBattleEntity(r);
p = new c(i, s, l, 2);
h = this.btPanel;
u = h.getComponent(N.ReplayPanelMediator);
return (f = u.battleDisplay.getFightScene()) ? [ 4, f.moveOffscreen() ] : [ 3, 2 ];

case 1:
n.sent();
n.label = 2;

case 2:
d = G.MadUtilsTS.getPartner(s);
g = G.MadUtilsTS.getPartner(l);
if (d || g) {
y = [ s ];
v = [ l ];
d && y.push(d);
g && v.push(g);
p.addEntityAs(y);
p.addEntityBs(v);
}
return [ 4, u.battleResLoader.checkPartnerRes(s, l, d, g) ];

case 3:
n.sent();
return [ 4, u.battleResLoader.nextLoadBattleRes(s, l) ];

case 4:
n.sent();
u.setBattleSystem(p);
u.setFightTime(this.fightTime);
return [ 4, u.battleDisplay.setNextFightScene().then(function() {
_.btPanel.emit(m.EvName.PLAY_BATTLE_ITEM);
}) ];

case 5:
n.sent();
return [ 2, !1 ];
}
});
});
};
e.prototype.pvp3v3BattleLookVideo = function() {
var t = this, e = JSON.parse(this.battle3v3Data.battleData[0]).AttckData, r = JSON.parse(this.battle3v3Data.battleData[0]).EnemyData, l = o.WorldChatModel.battle3v3Data.randSeed, p = 3 - this.battle3v3Data.battleData.length + 1;
a.parsePlayerData(e);
a.parsePlayerData(r);
var h = e;
h.pvpType = 1;
var u = a.createPlayerBattleEntity(h);
(h = r).pvpType = 1;
var f = a.createPlayerBattleEntity(h), d = new c(l, u, f, 2), g = G.MadUtilsTS.getPartner(u), m = G.MadUtilsTS.getPartner(f);
if (g || m) {
var y = [ u ], v = [ f ];
g && y.push(g);
m && v.push(m);
d.addEntityAs(y);
d.addEntityBs(v);
}
var _ = M.GSceneMgr.getCurSceneID(), S = s.getItem(_, "map").FightScene;
P.uiMgr.showNetworkUI();
var I = this.pvp3DataLog[p], E = null;
(function(t, e, o, r, a, s) {
return i(this, void 0, void 0, function() {
return n(this, function(i) {
switch (i.label) {
case 0:
switch (O.default.actionMode) {
case 1:
return [ 3, 1 ];

case 2:
return [ 3, 3 ];
}
return [ 3, 5 ];

case 1:
return [ 4, (E = new B.AncBattleResLoader()).checkPartnerRes(t, e, a, s) ];

case 2:
i.sent();
return [ 2, E.loadBattleRes(t, e, o, r).catch(function() {
return (E = new w.StaticFigResLoader()).checkPartnerRes(t, e, a, s).then(function() {
return E.loadBattleRes(t, e, o);
});
}) ];

case 3:
return [ 4, (E = new A.SBattleResLoader()).checkPartnerRes(t, e, a, s) ];

case 4:
i.sent();
return [ 2, E.loadBattleRes(t, e, o, r).catch(function() {
return (E = new w.StaticFigResLoader()).checkPartnerRes(t, e, a, s).then(function() {
return E.loadBattleRes(t, e, o);
});
}) ];

case 5:
return [ 4, (E = new w.StaticFigResLoader()).checkPartnerRes(t, e, a, s) ];

case 6:
i.sent();
return [ 2, E.loadBattleRes(t, e, o) ];
}
});
});
})(u, f, "battle/BattleReplay", S, g, m).then(function() {
t.battle3v3Data.battleData.splice(0, 1);
P.uiMgr.hideNetworkUI();
var e = k.default.prefabs.get("battle/BattleReplay", cc.Prefab), o = cc.instantiate(e), i = o.getComponent(N.ReplayPanelMediator);
i.battleResLoader = E;
R.PopUpMgr.addPopUp(o, D.LayerMgr.popUpLayer);
i.setBattleSystem(d);
i.setReplayData(I, 11);
i.setFightSceneID(S);
i.setFightTime(t.fightTime);
i.battleDisplay.setFightScene(E.createFightScene());
});
};
e.prototype.getTimeStr = function(t) {
return (t > 9 ? "" : "0") + t;
};
e.prototype.setTime = function(t, e) {
if (t && t > 0) {
t *= 1e3;
var o = new Date(t), i = o.getMonth() + 1, n = o.getDate(), r = o.getHours(), a = o.getMinutes(), s = this.getTimeStr(i) + "/" + this.getTimeStr(n) + " " + this.getTimeStr(r) + ":" + this.getTimeStr(a);
e.string = s;
e.node.getComponent(cc.Widget).updateAlignment();
} else e.string = "";
};
return e;
}();
o.WorldChatModel = new V();
cc._RF.pop();
}, {
"../../scripts3/mgrs3/WuLinAssemblyMgr": void 0,
"../../scripts3/model3/RedPacketModel": void 0,
"../battlesystem/BattleSystem": "BattleSystem",
"../core/events/MessageCenter": "MessageCenter",
"../core/libs/lz-string": "lz-string",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/AppData": "AppData",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gamescenes/maputils/MapUtils": "MapUtils",
"../gui/battle/panelscripts/ReplayPanelMediator": "ReplayPanelMediator",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BattleMgr": "BattleMgr",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/GSceneMgr": "GSceneMgr",
"../mgrs/GameSettings": "GameSettings",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/LogOutMgr": "LogOutMgr",
"../mgrs/LoginMgr": "LoginMgr",
"../mgrs/UIMgr": "UIMgr",
"../mgrs/battlemodes/AncBattleRes3V3Loader": "AncBattleRes3V3Loader",
"../mgrs/battlemodes/AncBattleResLoader": "AncBattleResLoader",
"../mgrs/battlemodes/SBattleRes3V3Loader": "SBattleRes3V3Loader",
"../mgrs/battlemodes/SBattleResLoader": "SBattleResLoader",
"../mgrs/battlemodes/StaticFigResLoader": "StaticFigResLoader",
"../net/HttpConst": "HttpConst",
"../net/Net": "Net",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"../utils/MadUtils": "MadUtils",
"../utils/MadUtilsTS": "MadUtilsTS",
"./ChatVSFightModel": "ChatVSFightModel",
"./CopyFightModel": "CopyFightModel",
"./HangUpModel": "HangUpModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./SkillTable": "SkillTable",
"./SwornModel": "SwornModel",
"./WeiXinQQModel": "WeiXinQQModel",
"./vos/RoleBaseInfo": "RoleBaseInfo",
"./wSocket/WebSocketFactory": "WebSocketFactory",
"./wSocket/WebSocketModel": "WebSocketModel"
} ],