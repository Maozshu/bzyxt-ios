FindGirlModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6024bVSvw9Jtq6TjSj7BfV5", "FindGirlModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.FindGirlModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../net/HttpConst"), r = t("../mgrs/StoryDialogMgr"), a = t("../utils/EvName"), s = t("../gui/uicomponents/Alert"), l = t("../gameconfigs/LangMgr"), c = t("../gameconfigs/CFMgr"), p = t("./IntimacyModel"), h = t("../mgrs/BundleMgr"), u = t("../core/ui/mgrs/PopUpMgr"), f = t("../mgrs/LayerMgr"), d = t("./vos/RoleBaseInfo"), g = t("../net/NetMgr"), m = t("./UserModel"), y = t("../mgrs/TimeMgr"), v = t("./RumorModel"), _ = t("../mgrs/GSceneMgr"), S = t("./TaskModel"), M = function() {
function t() {
this.npcId = 0;
this.curState = 0;
this.progressIndex = 0;
this.girlState = 0;
this.curIndex = 0;
this.girlData = {};
this.girlInfo = {};
this.randomGirl = {};
this.randomIndex = 0;
this.randomAy = [];
this.randomDialogInfo = {};
this.tempMakeId = 0;
this.inviteEventObj = {};
}
t.prototype.init = function() {
var t = this;
this.npcId = 0;
this.curState = 0;
this.progressIndex = 0;
this.girlState = 0;
this.curIndex = 0;
this.girlData = {};
this.girlInfo = {};
this.randomGirl = {};
this.randomIndex = 0;
this.randomAy = [];
this.randomDialogInfo = {};
this.tempMakeId = 0;
var e = this;
i.MessageCenter.on(n.HttpConst.WHORING_GIRL_EVENT, function(t, o) {
if (1 == o.eRet) {
e.resetGirlData();
o.hasOwnProperty("girlData") && (e.girlData = o.girlData);
r.default.addDialogEvent(1101e3, e.npcId, function() {
i.MessageCenter.dispatch(a.EvName.BROTHEL_EVENT, 0);
e.setCurrentState(1);
});
} else {
v.RumorModel.spType = 0;
s.default.show(l.getText(1e3));
}
}, this);
i.MessageCenter.on(n.HttpConst.CHOOSE_GIRL_EVENT, function(o, n) {
if (1 == n.eRet) {
var p = Math.floor(Math.random() * t.girlInfo.plots.length);
t.randomIndex = t.girlInfo.plots[p];
var h = c.getItem(t.randomIndex, "wench_random");
t.randomDialogInfo = h;
t.randomDialogAy(h);
r.default.addDialogEvent(t.girlInfo.ondialog, t.npcId, function() {
var t, o = {};
o[e.npcId] = {
x: h.inplace[0],
y: h.inplace[1]
};
null === (t = _.GSceneMgr.go2Scene(h.endmap)) || void 0 === t || t.then(function() {
i.MessageCenter.dispatch(a.EvName.ADD_FING_GIRL_EVENT, o);
});
});
t.girlData[n.npcID] = n.eTime;
} else s.default.show(l.getText(1088));
}, this);
i.MessageCenter.on(n.HttpConst.WHORING_EVENT, function(e, o) {
if (1 == o.eRet) {
var i = o.makeID, n = c.getItem(i, "make"), r = t.randomGirl[t.npcId], a = r.reality, s = r.picture;
a > 0 && p.default.setNcpIntimacy(r.reality, Math.floor(n.feeling));
if (s.length) {
t.tempMakeId = i;
t.showPlayPic(s);
} else t.showBrothelEndUI(i);
}
}, this);
i.MessageCenter.on(n.HttpConst.INVITE_NPC_GETLIKE, function(t, o) {
if (1 == o.eRet) {
var i = c.getItem(o.eventId, "like_event");
e.inviteEventObj = i;
r.default.addDialogEvent(i.dialogue, e.npcId, null, e.reqGetInviteReward.bind(e));
} else if (4 == o.eRet) {
e.inviteEventObj = {};
r.default.addDialogEvent(1810121, 0);
}
}, this);
i.MessageCenter.on(n.HttpConst.INVITE_NPC_OPTION, function(t, o) {
var i;
if (1 == o.eRet) {
var n = o.npcId, r = o.feel;
p.default.setNcpIntimacy(n, r);
o.hasOwnProperty("delTaskIds") && S.TaskModel.clearRogueTaskData(o.delTaskIds);
null === (i = _.GSceneMgr.go2Scene(e.inviteEventObj.map)) || void 0 === i || i.then(function() {
e.checkLikeReward(r);
});
} else 6 == o.eRet ? s.default.show(l.getText("9223")) : s.default.show(l.getText("1455"));
}, this);
};
t.prototype.checkLikeReward = function(t) {
for (var e = this.inviteEventObj.text.split("|"), o = "", i = 0; i < e.length; i++) {
var n = e[i].split(",");
if (t == Number(n[0])) {
o = n[1].toString();
break;
}
}
s.default.show(l.getText(o));
};
t.prototype.showBrothelEndUI = function(t, e) {
void 0 === e && (e = 0);
var o = {
data: {
type: e,
makeId: t
}
};
h.default.prefabs.load("comUI/BrothelUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
u.PopUpMgr.addPopUp(i, f.LayerMgr.popUpLayer);
var n = i.addComponent("BrothelUI");
n.setData(o);
n.setLabelTitle("");
});
};
t.prototype.showPlayPic = function(t) {
var e = this;
h.default.prefabs.load("comUI/PlayCartoonUI", cc.Prefab, function(o, i) {
var n = cc.instantiate(i);
u.PopUpMgr.addPopUp(n, f.LayerMgr.popUpLayer);
n.addComponent("PlayCartoonUI").setData(t, function() {
e.showBrothelEndUI(e.tempMakeId);
});
});
};
t.prototype.randomDialogAy = function(t) {
this.randomAy = t.indialog;
};
t.prototype.setCurrentState = function(t) {
this.curState = t;
};
t.prototype.getCurrentState = function() {
return this.curState;
};
t.prototype.reqGirlAllData = function(t) {
this.npcId = t;
var e = {
roleID: d.RoleBaseInfo.roleID
};
g.NetMgr.http.sendRequest(n.HttpConst.WHORING_GIRL_EVENT, e);
};
t.prototype.resetGirlData = function() {
this.curState = 0;
this.progressIndex = 0;
this.girlState = 0;
this.curIndex = 0;
this.girlData = {};
this.girlInfo = {};
this.randomGirl = {};
this.randomIndex = 0;
this.randomAy = [];
this.randomDialogInfo = {};
};
t.prototype.reqChooseGirl = function(t) {
this.npcId = t;
var e = {
npcID: t
};
g.NetMgr.http.sendRequest(n.HttpConst.CHOOSE_GIRL_EVENT, e);
};
t.prototype.reqWhoringMsg = function(t, e) {
var o = {
npcID: t,
flag: e,
hglmt: m.UserModel.entity.hunger.limit
};
this.npcId = t;
g.NetMgr.http.sendRequest(n.HttpConst.WHORING_EVENT, o);
};
t.prototype.setWhoringLogic = function(t) {
var e = this.randomGirl[t];
this.girlInfo = e;
this.npcId = t;
if (this.randomIndex > 0) this.girlState > 0 ? this.talkNpcThreeDialog() : this.dialogStart(); else {
this.girlState = 0;
var o = y.TimeMgr.getSTimestamp();
if (1 == c.getTable("wench")[t].famous && this.girlData.hasOwnProperty(t) && o <= this.girlData[t][1] && 1 == this.girlData[t][0]) this.reqChooseGirl(t); else {
var i = this;
r.default.addSpecialDialog(e.stdialog, t, null, function() {
i.reqChooseGirl(t);
}, null, null, e.nameStr);
}
}
};
t.prototype.dialogStart = function() {
var t = this;
if (this.curIndex < this.randomAy.length) {
var e = this.randomAy[this.curIndex];
r.default.addDialogEvent(e, this.npcId, null, function() {
t.selectOneCallBack();
}, function() {
t.selectTwoCallBack();
}, function() {
t.jumpDialogTalk();
});
} else this.selectThreeCallBack();
this.progressIndex = 0;
};
t.prototype.selectOneCallBack = function() {
var t = this;
r.default.addDialogEvent(this.randomDialogInfo.answer1[this.curIndex], this.npcId, function() {
t.dialogStart();
});
this.curIndex++;
};
t.prototype.selectTwoCallBack = function() {
var t = this;
r.default.addDialogEvent(this.randomDialogInfo.answer2[this.curIndex], this.npcId, function() {
t.dialogStart();
});
this.curIndex++;
};
t.prototype.selectThreeCallBack = function() {
this.moveGirlPox();
this.girlState = 1;
};
t.prototype.jumpDialogTalk = function() {
var t = this;
r.default.addDialogEvent(this.randomDialogInfo.answer3, this.npcId, function() {
t.selectThreeCallBack();
});
};
t.prototype.talkNpcThreeDialog = function() {
var t = this, e = this.randomDialogInfo["dialogs" + Math.floor(this.progressIndex + 1)], o = Math.floor(Math.random() * e.length);
r.default.addDialogEvent(e[o], this.npcId, function() {
t.moveGirlPox();
});
this.progressIndex++;
};
t.prototype.moveGirlPox = function() {
var t = this.randomDialogInfo, e = t.x.length, o = {
x: t.x[this.progressIndex],
y: t.y[this.progressIndex]
};
i.MessageCenter.dispatch(a.EvName.MOVE_GIRL_POX_EVENT, o);
if (this.progressIndex >= e) {
i.MessageCenter.dispatch(a.EvName.CLEAR_UP_GIRL_EVENT, 0);
if (d.RoleBaseInfo.getItemNum(4206) > 0) {
var n = this;
s.default.show(l.getText(994), [ {
flag: 0,
name: l.getText("579")
}, {
flag: 1,
name: l.getText("580")
} ], function(t) {
0 == t ? n.reqWhoringMsg(n.npcId, 1) : n.reqWhoringMsg(n.npcId, 0);
}, "", !1);
} else this.reqWhoringMsg(this.npcId, 0);
}
};
t.prototype.randomProduceGirl = function() {
var t = c.getTable("wench"), e = [];
for (var o in t) 1 != t[o].famous ? e.push(o) : this.girlData.hasOwnProperty(o) && 0 != this.girlData[o][0] ? e.push(o) : 1 != t[o].famous || this.girlData.hasOwnProperty(o) || e.push(o);
var i = [ 1420001, 1420002, 1420003, 1420004, 1420005, 1420006, 1420007, 1420008, 1420009, 1420010, 1420011, 1420012, 1420013, 1420014, 1420015, 1420016, 1420017, 1420018, 1420019, 1420020, 1420021, 1420022, 1420023, 1420024, 1420025, 1420026, 1420027, 1420028, 1420029, 1420030 ], n = [ 1430001, 1430002, 1430003, 1430004, 1430005, 1430006, 1430007, 1430008, 1430009, 1430010, 1430011, 1430012, 1430013, 1430014, 1430015, 1430016, 1430017, 1430018, 1430019, 1430020, 1430021, 1430022, 1430023, 1430024, 1430025, 1430026, 1430027, 1430028, 1430029, 1430030 ];
this.randomGirl = {};
for (var r = 0; r < 4; r++) {
var a = Math.floor(Math.random() * e.length);
this.randomGirl[e[a]] = t[e[a]];
var s = Math.floor(Math.random() * i.length), p = Math.floor(Math.random() * n.length);
this.randomGirl[e[a]].nameStr = l.getText(i[s]) + l.getText(n[p]);
e.splice(a, 1);
i.splice(s, 1);
n.splice(p, 1);
}
};
t.prototype.reqInviteLeave = function(t) {
this.npcId = t;
g.NetMgr.http.sendRequest(n.HttpConst.INVITE_NPC_GETLIKE, {});
};
t.prototype.reqGetInviteReward = function() {
var t = this;
if (d.RoleBaseInfo.gold >= this.inviteEventObj.gold) {
var e = l.getText("6003634"), o = this.inviteEventObj.itemlike, i = c.getItem(o[0], "item"), n = e.replace(/\[1\]/, l.getText(i.Name));
s.default.show(n, [ {
flag: 0,
name: l.getText("579")
}, {
flag: 1,
name: l.getText("580")
} ], function(e) {
0 == e ? t.reqSelectOption(1) : t.reqSelectOption(0);
}, "", !1);
} else s.default.show(l.getText("9223"));
};
t.prototype.reqSelectOption = function(t) {
g.NetMgr.http.sendRequest(n.HttpConst.INVITE_NPC_OPTION, {
isDelItem: t
});
};
return t;
}();
o.FindGirlModel = new M();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/GSceneMgr": "GSceneMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../mgrs/TimeMgr": "TimeMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./IntimacyModel": "IntimacyModel",
"./RumorModel": "RumorModel",
"./TaskModel": "TaskModel",
"./UserModel": "UserModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],