SkillModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "35e6eFOk5xCHLNQXDe6tO9/", "SkillModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SkillModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../net/HttpConst"), r = t("../net/NetMgr"), a = t("../utils/EvName"), s = t("./SkillTable"), l = t("./UserModel"), c = t("../gameconfigs/CFMgr"), p = t("../gameconfigs/LangMgr"), h = t("./vos/RoleBaseInfo"), u = t("../gui/uicomponents/Alert"), f = function() {
function t() {
this.skillType = -1;
this.skillA = 0;
this.skillB = 0;
}
t.prototype.init = function() {
this.skillType = -1;
this.skillA = 0;
this.skillB = 0;
var t = this;
i.MessageCenter.on(n.HttpConst.SKILL_CHANGE, function(t, e) {
for (var o in e) {
var n = parseInt(o);
if (e[o][0] > 0) {
s.SkillTable.setSkill(n, e[o][0]);
s.SkillTable.setUpgrdPgr(n, e[o][1]);
s.SkillTable.setBrLv(n, e[o][2]);
} else 0 == e[o][0] && s.SkillTable.abolishSkill(n);
i.MessageCenter.dispatch(a.EvName.SELECT_SKILL_CALL_BACK, {
skillId: n,
data: e
});
}
}, this);
i.MessageCenter.on(n.HttpConst.UPGRADE_SKILL_LV, function(t, e) {
i.MessageCenter.dispatch(a.EvName.SYNC_UPGRADE_RES, e.eRet);
e.hasOwnProperty("returnPro") && u.default.show(p.getText("6003371").replace(/\[1\]/, e.returnPro));
}, this);
i.MessageCenter.on(n.HttpConst.SWAP_SKILL_PROGRESS, function(e, o) {
if (1 == o.eRet) {
i.MessageCenter.dispatch(a.EvName.ON_SWAP_SKILLS, o);
i.MessageCenter.dispatch(a.EvName.SHOW_SKILL_CHILD_UI, {
viewName: "MartialAartsUI",
scriptName: "MartialAartsUI"
});
} else if (4 == o.eRet) {
var n = c.getConstByID("176"), r = c.getItem(n, "item");
u.default.show(p.getText(4420).replace(/\[1\]/, p.getText(r.Name)));
} else if (14 == o.eRet) {
var s = c.getConstByID([ 252, 240, 253 ][t.skillType]);
(y = o.changeCD + 864e5 * s - o.serverTime) < 0 && (y = 0);
var l = Math.floor(y / 864e5), h = Math.floor((y - 864e5 * l) / 36e5), f = Math.floor((y - 864e5 * l - 36e5 * h) / 6e4), d = Math.floor((y - 864e5 * l - 36e5 * h - 6e4 * f) / 1e3);
u.default.show(p.getText([ 6155, 6154, 6156 ][t.skillType]).replace(/\[1\]/, l).replace(/\[2\]/, h).replace(/\[3\]/, f).replace(/\[4\]/, d));
i.MessageCenter.dispatch(a.EvName.REFRESH_SWAP_CD, o.changeCD);
} else if (16 == o.eRet) u.default.show(p.getText(3582)); else if (17 == o.eRet || 18 == o.eRet) {
var g = 17 == o.eRet ? t.skillA : t.skillB, m = c.getItem(g, "skill"), y = (s = m.newCD, 
o.changeCD + 864e5 * s - o.serverTime), v = (l = Math.floor(y / 864e5), h = Math.floor((y - 864e5 * l) / 36e5), 
f = Math.floor((y - 864e5 * l - 36e5 * h) / 6e4), p.getText(6152).replace(/\[1\]/, p.getText(m.Name)));
l > 0 && (v += l + p.getText(3784));
v += h + p.getText(3785);
v += f + p.getText(1414);
u.default.show(v);
}
}, this);
};
t.prototype.reqChangeSkillLv = function(t, e, o, i, a, s) {
var l = {
skillID: t,
skillArr: [ e, Math.floor(o), i ],
NPCID: a,
flag: s
};
r.NetMgr.http.sendRequest(n.HttpConst.UPGRADE_SKILL_LV, l);
};
t.prototype.reqUploadHeal = function() {
var t = l.UserModel.entity, e = {
attArr: [ t.hp.remaining, t.hp.limit, t.hp.finalValue, t.mp.remaining, t.mp.limit ]
};
r.NetMgr.http.sendRequest(n.HttpConst.UPLOAD_HEAL, e, null, !1, !1);
};
t.prototype.isSkillReplaced = function(t) {
for (var e = c.getItem(t, "skill"); e.Replace; ) {
if (s.SkillTable.getSkillLevel(e.Replace) > 0) return !0;
e = c.getItem(e.Replace, "skill");
}
return !1;
};
t.prototype.reqSwapSkills = function(t, e, o) {
this.skillType = o;
this.skillA = t;
this.skillB = e;
var i = {
roleID: h.RoleBaseInfo.roleID,
skillA: t,
skillB: e,
skillType: o
};
r.NetMgr.http.sendRequest(n.HttpConst.SWAP_SKILL_PROGRESS, i);
};
t.prototype.destroy = function() {};
return t;
}();
o.SkillModel = new f();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./SkillTable": "SkillTable",
"./UserModel": "UserModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],