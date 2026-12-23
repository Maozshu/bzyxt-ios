TeamLvFightModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7774axgN75I0Ysn+Havh+zU", "TeamLvFightModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.TeamLvFightModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../gui/uicomponents/Alert"), r = t("../mgrs/battlemodes/GroupMPBtMgr"), a = t("../net/HttpConst"), s = t("../net/Net"), l = t("./CopyTeamModel"), c = t("../gameconfigs/LangMgr"), p = t("../gameconfigs/CFMgr"), h = t("./TaskSystemMgr"), u = function() {
function e() {
this.battleRound = 0;
this.mgr = null;
}
e.prototype.init = function() {
var t = this;
i.MessageCenter.on("PVEBattleDataReInit", function(e, o) {
var r = o.hasOwnProperty("JsonData") ? JSON.parse(String.fromCharCode.apply(null, o.JsonData)) : null;
t.cleanup();
if (r) if (1 == r.eRet && l.CopyTeamModel.myTeamAy.length > 0) {
i.MessageCenter.dispatch("closeHurtHungEvent", {});
t.initBattle(r, o.InnerCompetitionData);
} else 0 == r.eRet && n.default.show(c.getText(1515));
}, this);
};
e.prototype.initBattle = function(t, e) {
void 0 === e && (e = null);
this.mgr = new r.GroupMPBtMgr();
this.mgr.parent = this;
this.mgr.initBattle(t, e);
this.mgr.fightEndCb = function(t) {
if (t && t.win) {
var e = p.getItem(t.npcID, "elite_npc");
if (e && e.endTask) {
var o = h.default.judgeNoNpcTask(e.endTask);
2 == o.npcState && h.default.reqTaskCheckUI(o);
}
}
};
};
e.prototype.reqBattle = function(t) {
i.MessageCenter.dispatch("closeRoleHangEvent");
s.Net.sendMsg(a.HttpConst.CTS_CHALLENGE_NPC, {
npcId: t
});
};
e.prototype.cleanup = function() {
if (this.mgr) {
this.mgr.dispose();
this.mgr = null;
}
Promise.resolve().then(function() {
return t("./CopyFightModel");
}).then(function(t) {
t.CopyFightModel.resetFightReward();
});
};
e.prototype.getHeroData = function() {
var t = [];
if (this.mgr) {
var e = this.mgr.state.stats;
for (var o in e) {
var i = {
id: o,
num: e[o].hero
};
"n" != o.toString().substr(0, 1) && t.push(i);
}
t.sort(function(t, e) {
return e.num - t.num;
});
}
return t;
};
e.prototype.getHurtData = function() {
var t = [];
if (this.mgr) {
var e = this.mgr.state.stats;
for (var o in e) {
var i = {
id: o,
num: e[o].receive
};
"n" != o.toString().substr(0, 1) && t.push(i);
}
t.sort(function(t, e) {
return e.num - t.num;
});
}
return t;
};
return e;
}();
o.TeamLvFightModel = new u();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/battlemodes/GroupMPBtMgr": "GroupMPBtMgr",
"../net/HttpConst": "HttpConst",
"../net/Net": "Net",
"./CopyFightModel": "CopyFightModel",
"./CopyTeamModel": "CopyTeamModel",
"./TaskSystemMgr": "TaskSystemMgr"
} ],