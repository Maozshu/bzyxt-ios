InstDungeonModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "56554w6y3lF9ILlTA6DI+ST", "InstDungeonModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.InstDungeonModel = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../gameconfigs/LangMgr"), r = t("../core/events/MessageCenter"), a = t("../net/HttpConst"), s = t("../utils/EvName"), l = t("../gui/uicomponents/Alert"), c = t("./StoreModel"), p = t("../mgrs/GSceneMgr"), h = t("./GameStates"), u = t("./UserModel"), f = t("../net/NetMgr"), d = t("./SpecialAdventureModel"), g = t("../mgrs/LoginMgr"), m = function() {
function t() {
this.dungeonID = 0;
this.level = 0;
this.entrX = 0;
this.entrY = 0;
this.killedNpc = null;
this.killedNpcTmp = null;
this.perfect = !1;
this.completeMap = {};
this._started = !1;
this.entrMap = 0;
this.buyCount = 0;
this.dungeonID = 0;
this.level = 0;
this.entrX = 0;
this.entrY = 0;
this.killedNpc = null;
this.killedNpcTmp = null;
this.perfect = !1;
this.completeMap = {};
this._started = !1;
this.entrMap = 0;
}
t.prototype.init = function() {
var t = this;
r.MessageCenter.on(a.HttpConst.GET_DUNGEON_INFO, function(t, e) {
var o = e.copyArr;
r.MessageCenter.dispatch(s.EvName.INIT_DUNGEON_ENTR, o);
}, this);
r.MessageCenter.on(a.HttpConst.ENTER_DUNGEON, function(e, o) {
if (1 == o.eRet) {
t.dungeonID = o.copyID;
t.level = o.state - 1;
t.start(o.copyID);
} else if (5 == o.eRet) {
var r = i.getItem(o.copyID, "fuben").exp[o.state - 1];
l.default.show(n.getText(1242).replace(/\[1\]/, r));
} else l.default.show("error!");
}, this);
r.MessageCenter.on(a.HttpConst.BUY_DG_CHALLENGE, function(e, o) {
if (2 == o.eRet) {
t.buyCount = 0;
c.StoreModel.openChargeList();
} else if (1 == o.eRet) {
r.MessageCenter.dispatch(s.EvName.BUY_DG_CHALLENGE_SUCCEED, t.buyCount);
t.buyCount = 0;
}
}, this);
r.MessageCenter.on(a.HttpConst.END_DUNGEON_ADVENTURE, function(e, o) {
t.showRewards(o.rewardArray, o.liveness);
t.end();
}, this);
r.MessageCenter.on(a.HttpConst.SWEEP_DUNGEON, function(e, o) {
if (1 == o.eRet) t.showRewards(o.rewardArray, o.liveness); else if (3 == o.eRet) g.LoginMgr.isMiniIos(1) ? l.default.show(n.getText(591)) : l.default.show(n.getText(1180) + "\n" + n.getText(1043), [ {
flag: 0,
name: n.getText("930")
} ], function(t) {
0 == t && c.StoreModel.reqStoreList();
}); else if (5 == o.eRet) {
var r = i.getItem(o.copyID, "fuben").exp[o.state - 1];
l.default.show(n.getText(1242).replace(/\[1\]/, r));
}
}, this);
};
t.prototype.start = function(t) {
if (!this._started) {
this._started = !0;
p.GSceneMgr.mode = 1;
this.killedNpc = {};
this.killedNpcTmp = {};
var e = i.getItem(t, "fuben").Spawn[this.level];
this.entrMap = h.GameStates.getLastMapID();
this.entrX = u.UserModel.player.position.x;
this.entrY = u.UserModel.player.position.y;
p.GSceneMgr.go2Scene(e);
}
};
t.prototype.end = function() {
p.GSceneMgr.mode = 0;
p.GSceneMgr.go2Scene(this.entrMap, cc.v3(this.entrX, this.entrY, 0));
this.clear();
};
t.prototype.clear = function() {
this.killedNpc = null;
this.killedNpcTmp = null;
this.dungeonID = 0;
this.level = 0;
this.entrMap = 0;
this.entrX = 0;
this.entrY = 0;
this._started = !1;
this.perfect = !1;
this.completeMap = {};
this.buyCount = 0;
};
t.prototype.reqDungeonData = function(t) {
var e = {
copyID: t
};
f.NetMgr.http.sendRequest(a.HttpConst.GET_DUNGEON_INFO, e);
};
t.prototype.reqEnterDungeon = function(t, e) {
var o = {
copyID: t,
state: e
};
f.NetMgr.http.sendRequest(a.HttpConst.ENTER_DUNGEON, o);
};
t.prototype.reqBuyChallenge = function(t, e) {
var o = {
copyID: t,
buyCount: e
};
this.buyCount = e;
f.NetMgr.http.sendRequest(a.HttpConst.BUY_DG_CHALLENGE, o);
};
t.prototype.reqLeaveDungeon = function(t) {
var e = [];
for (var o in this.killedNpc) {
e.push(o);
e.push(this.killedNpc[o]);
}
var i = {
copyID: t,
npcArr: e,
flag: this.perfect
};
f.NetMgr.http.sendRequest(a.HttpConst.END_DUNGEON_ADVENTURE, i);
};
t.prototype.reqSweep = function(t, e, o) {
void 0 === o && (o = 1);
f.NetMgr.http.sendRequest(a.HttpConst.SWEEP_DUNGEON, {
copyID: t,
state: e + 1,
sweepCount: o
});
};
t.prototype.showRewards = function(t, e) {
var o = "", r = 0;
for (var a in t) {
var s = i.getItem(a, "item");
0 != r && (o += "\n");
o += n.getText(s.Name) + " x" + t[a];
++r;
}
if (e) {
0 != r && (o += "\n");
o += n.getText(6010809) + "x" + e;
}
1 == this.level ? d.SpecialAdventureModel.reqSpecialAdventure(2, null, o) : "" != o && l.default.show(o, null, null, n.getText(123));
};
t.prototype.destroy = function() {
p.GSceneMgr.mode = 0;
this.clear();
};
return t;
}();
o.InstDungeonModel = new m();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/GSceneMgr": "GSceneMgr",
"../mgrs/LoginMgr": "LoginMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./GameStates": "GameStates",
"./SpecialAdventureModel": "SpecialAdventureModel",
"./StoreModel": "StoreModel",
"./UserModel": "UserModel"
} ],