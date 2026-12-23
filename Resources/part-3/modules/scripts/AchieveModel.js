AchieveModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d1826zGxkBKlooXbc6EEkAW", "AchieveModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.AchieveModel = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../gameconfigs/LangMgr"), r = t("../core/events/MessageCenter"), a = t("../net/HttpConst"), s = t("../utils/EvName"), l = t("../models/UserModel"), c = t("../net/NetMgr"), p = t("../gui/uicomponents/Alert"), h = t("./timebasedbuffs/TimeBasedBuffFactory"), u = t("./NonBattleBuffModel"), f = t("../mgrs/TimeMgr"), d = function() {
function t() {
this.playerTitle = {};
this.curIndex = 0;
}
t.prototype.init = function() {
var t = this;
r.MessageCenter.on(a.HttpConst.EQUIP_TITLE, function(e, o) {
if (1 == o.eRet) {
1 == o.flag ? t.playerTitle.e = o.id : t.playerTitle.e = 0;
l.UserModel.entity.setTitle(t.playerTitle.e);
r.MessageCenter.dispatch(s.EvName.SELECT_ACHIEVE_EVENT, t.curIndex);
r.MessageCenter.dispatch(s.EvName.UPDATA_TITLE_NAME);
}
}, this);
r.MessageCenter.on(s.EvName.GET_TITLE_EVENT, function(e, o) {
t.showTitleReward(o);
}, this);
r.MessageCenter.on(a.HttpConst.TITLE_DEL, function(e, o) {
var i = parseInt(o);
i > 0 && t.deleteTitle(i);
}, this);
};
t.prototype.setAchieveData = function(t) {
for (var e in t) this.playerTitle[e] = t[e];
this.playerTitle.hasOwnProperty("e") && 2001 == this.playerTitle.e && (this.playerTitle.e = 0);
this.checkTitleBuff();
l.UserModel.entity.setTitle(this.playerTitle.e ? this.playerTitle.e : 0);
};
t.prototype.getAchieveData = function() {
return this.playerTitle;
};
t.prototype.getAchieveEndT = function(t) {
return this.playerTitle[t] > 1 ? this.playerTitle[t] : -1;
};
t.prototype.deleteTitle = function(t) {
if (this.playerTitle[t] > 1 && this.playerTitle.e && this.playerTitle.e > 0) {
delete this.playerTitle[t];
if (this.playerTitle.e && this.playerTitle.e == t) {
this.playerTitle.e = 0;
l.UserModel.entity.setTitle(0);
r.MessageCenter.dispatch(s.EvName.UPDATA_TITLE_NAME);
}
}
};
t.prototype.reqEquipTitle = function(t, e, o) {
this.curIndex = o;
c.NetMgr.http.sendRequest(a.HttpConst.EQUIP_TITLE, {
id: t,
flag: e
});
};
t.prototype.showTitleReward = function(t) {
for (var e = "", o = 0; o < t.length; o++) {
var r = i.getItem(t[o], "player_title");
e = e + "\n" + n.getText(r.name);
this.playerTitle.hasOwnProperty(t[o]) || (this.playerTitle[t[o]] = 0);
}
p.default.show(e, [], null, n.getText(1451));
};
t.prototype.checkTitleBuff = function(t) {
void 0 === t && (t = 0);
var e = {};
if (t) {
var o = i.getItem(t, "player_title"), n = o.title_buff > 0 ? o.title_buff : 0;
(a = u.NonBattleBuffModel.getStatus(n)) && u.NonBattleBuffModel.removeStatus(a);
}
for (var r in this.playerTitle) if ("e" != r && (l = i.getItem(r, "player_title").title_buff) > 0) {
var a;
(a = u.NonBattleBuffModel.getStatus(l)) && u.NonBattleBuffModel.removeStatus(a);
e.hasOwnProperty(l) || (e[l] = 0);
var s = this.playerTitle[r] > 1 ? this.playerTitle[r] : -1;
-1 != e[l] && s > e[l] && (e[l] = s);
}
for (var r in e) {
var l = parseInt(r), c = h.default.getTimeBasedBuff(l);
if (e[r] > 0) {
var p = f.TimeMgr.getSTimestamp(), d = e[r] - p;
if (d < 0) continue;
c.startTimestamp = Date.now();
c.duration = d;
} else c.unlimited = !0;
u.NonBattleBuffModel.addStatus(c);
}
};
t.prototype.destroy = function() {
this.playerTitle = {};
this.curIndex = 0;
r.MessageCenter.off(a.HttpConst.EQUIP_TITLE, function() {}, this);
};
return t;
}();
o.AchieveModel = new d();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/TimeMgr": "TimeMgr",
"../models/UserModel": "UserModel",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./NonBattleBuffModel": "NonBattleBuffModel",
"./timebasedbuffs/TimeBasedBuffFactory": "TimeBasedBuffFactory"
} ],