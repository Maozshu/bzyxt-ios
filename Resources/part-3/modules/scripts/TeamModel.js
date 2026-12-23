TeamModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "64427bVjfpC3bRGFRsY/kTM", "TeamModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.TeamModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../gameconfigs/CFMgr"), r = t("../mgrs/StoryDialogMgr"), a = t("../utils/EvName"), s = t("./GuestModel"), l = function() {
function e() {
this.welcomeState = !1;
this.welcomePath = 0;
this.welcomeTeamCurPox = 0;
this.pathAy = null;
this.guestsMap = null;
this.robbersAy = [];
this.teamPathInfo = null;
this.marryNpcId = 0;
}
e.prototype.init = function() {
this.welcomeState = !1;
this.welcomePath = 0;
this.welcomeTeamCurPox = 0;
this.pathAy = [];
this.guestsMap = {};
this.robbersAy = [];
this.teamPathInfo = {};
this.marryNpcId = 0;
};
e.prototype.setWelcomeTeam = function(e) {
this.welcomePath = e;
this.teamPathInfo = n.getItem(e, "bridalline");
for (var o = this.teamPathInfo.Road.split("|"), i = this.teamPathInfo.Guest.split("|"), r = this.teamPathInfo.Robber.split("|"), a = 0; a < o.length; a++) {
var s = o[a].split(","), l = cc.v2(parseInt(s[0]), parseInt(s[1]));
this.pathAy.push(l);
}
var c = this;
Promise.resolve().then(function() {
return t("./MarryModel");
}).then(function(t) {
1 == t.MarryModel.weddingType ? c.pathAy.push(cc.v2(2345, 1150)) : c.pathAy.push(cc.v2(2345, 1710));
for (var e = 0; e < i.length; e++) {
var n = i[e].split(","), a = cc.v2(parseInt(o[0]), parseInt(n[1]));
c.guestsMap[n[2]] = a;
}
for (var s = 0; s < r.length; s++) {
var l = r[s].split(","), p = cc.v2(parseInt(l[0]), l[1]);
c.robbersAy.push(p);
}
});
};
e.prototype.setCurrentPath = function(t) {
this.welcomeTeamCurPox = t;
};
e.prototype.getMovePosition = function() {
return this.pathAy[this.welcomeTeamCurPox];
};
e.prototype.getMoveNextPosition = function() {
return this.welcomeTeamCurPox + 1 < this.pathAy.length ? this.pathAy[this.welcomeTeamCurPox + 1] : this.pathAy[this.welcomeTeamCurPox];
};
e.prototype.getWelcomeTeam = function() {
return this.welcomePath;
};
e.prototype.getWelcomeMarryId = function() {
return this.marryNpcId;
};
e.prototype.setTeamState = function(t) {
if (parseInt(t) > 0) {
this.welcomeState = !0;
this.marryNpcId = t;
var e = n.getItem(t, "propose");
this.setWelcomeTeam(e.Menpai);
}
};
e.prototype.getTeamState = function() {
return this.welcomeState;
};
e.prototype.setTeamCurPox = function() {
this.welcomeTeamCurPox < this.pathAy.length && (this.welcomeTeamCurPox += 1);
};
e.prototype.getTeamCurPox = function() {
return this.welcomeTeamCurPox;
};
e.prototype.judgeTeamPoxEvent = function() {
var t = this.getMoveNextPosition();
this.setTeamCurPox();
if (this.welcomeTeamCurPox >= this.pathAy.length - 1) r.default.addDialogEvent(207, 0, this.startMarryEvent.bind(this)); else if (this.judgeSchoolManEvent(t) > -1) {
var e = this.judgeSchoolManEvent(t);
s.GuestModel.getGuestNpcInfo(e) && r.default.addDialogEvent(206, 0, function() {
i.MessageCenter.dispatch(a.EvName.MOVE_WELCOME_TEAM);
});
} else if (this.judgeRobberManEvent(t) > -1) {
var o = this.judgeRobberManEvent(t);
i.MessageCenter.dispatch(a.EvName.ROBBER_MAN_EVENT, o);
} else i.MessageCenter.dispatch(a.EvName.MOVE_WELCOME_TEAM);
};
e.prototype.judgeSchoolManEvent = function(t) {
var e = -1;
for (var o in this.guestsMap) {
var i = this.guestsMap[o];
if (parseInt(i.x) == parseInt(t.x) && parseInt(i.y) == parseInt(t.y)) {
e = parseInt(o);
break;
}
}
return e;
};
e.prototype.judgeRobberManEvent = function(t) {
for (var e = -1, o = 0; o < this.robbersAy.length; o++) {
var i = this.robbersAy[o];
if (i.x == t.x && i.y == t.y) {
e = o;
break;
}
}
return e;
};
e.prototype.startMarryEvent = function() {
i.MessageCenter.dispatch(a.EvName.CLEAR_TEAM_EVENT);
var e = this;
Promise.resolve().then(function() {
return t("./MarryModel");
}).then(function(t) {
t.MarryModel.reqMarryNpc(e.marryNpcId, 1);
});
};
e.prototype.destroy = function() {
this.welcomeState = !1;
this.welcomePath = 0;
this.welcomeTeamCurPox = 0;
this.pathAy = [];
this.guestsMap = {};
this.robbersAy = [];
this.teamPathInfo = {};
this.marryNpcId = 0;
};
return e;
}();
o.TeamModel = new l();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../utils/EvName": "EvName",
"./GuestModel": "GuestModel",
"./MarryModel": "MarryModel"
} ],