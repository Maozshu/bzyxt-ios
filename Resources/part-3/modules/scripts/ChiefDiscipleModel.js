ChiefDiscipleModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "fcd60X/yMpP1Ie3UuYTmDhl", "ChiefDiscipleModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ChiefDiscipleModel = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../core/events/MessageCenter"), r = t("../net/HttpConst"), a = t("./vos/RoleBaseInfo"), s = t("../mgrs/TimeMgr"), l = t("./SwornModel"), c = t("./SchoolModel"), p = t("../mgrs/StoryDialogMgr"), h = t("../mgrs/BattleMgr"), u = t("../utils/EvName"), f = function() {
function t() {
this.schoolId = 0;
this.chiefDiscpleRole = {};
this.firstRoleData = {};
this.allSchoolHonor = {};
this.battleCallBack = null;
}
t.prototype.init = function() {
var t = this;
n.MessageCenter.on(r.HttpConst.SCHOOL_FIRST_HONOR, function(e, o) {
if (1 == o.eRet) {
var i = {
school: t.schoolId,
id: o.id
};
if (o.id != a.RoleBaseInfo.roleID) {
if (o.hasOwnProperty("school") && o.school == t.schoolId) {
t.firstRoleData = i;
t.saveChiefDiscipleData(t.schoolId, o.id);
l.SwornModel.reqSchoolFirstRole(o.id);
}
} else o.hasOwnProperty("id") && l.SwornModel.reqSchoolFirstRole(o.id);
}
}, this);
};
t.prototype.reqChiefNpc = function(t) {
var e = i.getChiefDiscipleData(t);
if (e) {
this.schoolId = e.id;
this.read();
c.SchoolModel.reqSchoolSectLeader(this.schoolId);
} else this.destroy();
};
t.prototype.startNpcFight = function(t) {
var e = i.getItem(t, "npc");
if (e && e.menpai > 0) {
var o = i.getChiefSchoolData(e.menpai);
if (o && o.leader == t && this.allSchoolHonor.hasOwnProperty(e.menpai) && 0 == this.allSchoolHonor[e.menpai].s && this.firstRoleData.hasOwnProperty("id") && this.firstRoleData.id != a.RoleBaseInfo.roleID) {
this.dialogStory(o);
return !1;
}
}
return !0;
};
t.prototype.dialogStory = function(t) {
var e = this, o = this;
p.default.addSpecialDialog1(t.dialog, 0, function() {
o.firstRoleData.hasOwnProperty("id") && h.BattleMgr.startRankFight({
isFriendPk: !0,
rid: e.firstRoleData.id
}).then(function(t) {
if (t.win) {
e.setDeadState(e.schoolId, e.firstRoleData.id, 1);
n.MessageCenter.dispatch(u.EvName.ADD_FIRST_SCHOOL_NPC, {});
}
});
});
};
t.prototype.setChiefDiscipleState = function() {
this.setDeadState(this.schoolId, this.firstRoleData.id, 0);
};
t.prototype.setDeadState = function(t, e, o) {
var n = {
id: e,
s: o,
t: 0
};
1 == o && (n.t = s.TimeMgr.getSTimestamp() + parseInt(i.getConstByID(115)));
this.allSchoolHonor[t] = n;
var r = cc.sys.localStorage.getItem(a.RoleBaseInfo.roleID + "chief"), l = JSON.stringify(this.allSchoolHonor);
cc.sys.localStorage.setItem(r + a.RoleBaseInfo.roleID + "first", l);
};
t.prototype.readChiefDiscipleData = function() {
var t = cc.sys.localStorage.getItem(a.RoleBaseInfo.roleID + "chief");
if (cc.sys.localStorage.getItem(t + a.RoleBaseInfo.roleID + "first")) {
var e = cc.sys.localStorage.getItem(t + a.RoleBaseInfo.roleID + "first"), o = JSON.parse(e);
o && (this.allSchoolHonor = o);
} else this.allSchoolHonor = {};
};
t.prototype.saveChiefDiscipleData = function(t, e) {
if (this.allSchoolHonor.hasOwnProperty(t)) {
var o = this.allSchoolHonor[t], i = s.TimeMgr.getSTimestamp();
if (o.id != e || o.t > 0 && i >= o.t) {
o.id = e;
o.s = 0;
o.t = 0;
}
} else {
var n = {
id: e,
s: 0,
t: 0
};
this.allSchoolHonor[t] = n;
}
var r = cc.sys.localStorage.getItem(a.RoleBaseInfo.roleID + "chief"), l = JSON.stringify(this.allSchoolHonor);
cc.sys.localStorage.setItem(r + a.RoleBaseInfo.roleID + "first", l);
};
t.prototype.read = function() {
var t = !0, e = new Date(s.TimeMgr.getSTimestamp());
if (cc.sys.localStorage.getItem(a.RoleBaseInfo.roleID + "chief")) {
var o = Math.floor(cc.sys.localStorage.getItem(a.RoleBaseInfo.roleID + "chief")), i = new Date(o);
e.getTime() <= i.getTime() && (t = !1);
}
if (t) {
e.setHours(23);
e.setMinutes(59);
e.setSeconds(59);
cc.sys.localStorage.setItem(a.RoleBaseInfo.roleID + "chief", e.getTime().toString());
}
this.readChiefDiscipleData();
};
t.prototype.judgeChiefDiscipleState = function(t) {
var e = i.getItem(t, "npc");
if (e && e.menpai > 0) {
var o = i.getChiefSchoolData(e.menpai);
if (o && o.leader == t && this.allSchoolHonor.hasOwnProperty(e.menpai) && 0 == this.allSchoolHonor[e.menpai].s && this.firstRoleData.hasOwnProperty("id") && this.firstRoleData.id != a.RoleBaseInfo.roleID) return !0;
}
return !1;
};
t.prototype.chiefDiscipleBattle = function(t) {
var e = this;
this.battleCallBack = t;
var o = {
isFriendPk: !0,
rid: this.firstRoleData.id
};
h.BattleMgr.startRankFight(o).then(function(t) {
if (t.win) {
e.setDeadState(e.schoolId, e.firstRoleData.id, 1);
n.MessageCenter.dispatch(u.EvName.ADD_FIRST_SCHOOL_NPC);
}
e.battleCallBack && e.battleCallBack(t);
});
};
t.prototype.destroy = function() {
this.schoolId = 0;
this.chiefDiscpleRole = {};
this.firstRoleData = {};
this.allSchoolHonor = {};
};
return t;
}();
o.ChiefDiscipleModel = new f();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../mgrs/BattleMgr": "BattleMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../mgrs/TimeMgr": "TimeMgr",
"../net/HttpConst": "HttpConst",
"../utils/EvName": "EvName",
"./SchoolModel": "SchoolModel",
"./SwornModel": "SwornModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],