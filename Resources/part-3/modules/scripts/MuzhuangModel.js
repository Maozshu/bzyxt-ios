MuzhuangModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6b116qKNd5PUIuO9NUOGse6", "MuzhuangModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MuzhuangModel = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../gameconfigs/LangMgr"), r = t("../core/events/MessageCenter"), a = t("../net/HttpConst"), s = t("../utils/EvName"), l = t("./vos/RoleBaseInfo"), c = t("./UserModel"), p = t("./SkillTable"), h = t("./InventoryDB"), u = t("../net/NetMgr"), f = t("../mgrs/TimeMgr"), d = t("../mgrs/BundleMgr"), g = t("../core/ui/mgrs/PopUpMgr"), m = t("../mgrs/LayerMgr"), y = t("../gui/uicomponents/Alert"), v = t("./RoleOtherInfo"), _ = t("./FishingModel"), S = function() {
function t() {
this.expGot = 0;
this.potGot = 0;
this.timeElapsed = 0;
this.remainingFatigue = 0;
this.beginTime = 0;
this.serverTime = 0;
this.suprises = null;
this.isPracticing = !1;
this.maxTime = 0;
this.boxLayer = null;
this.expGot = 0;
this.potGot = 0;
this.timeElapsed = 0;
this.remainingFatigue = 0;
this.beginTime = 0;
this.serverTime = 0;
this.suprises = null;
this.isPracticing = !1;
this.maxTime = 0;
}
t.prototype.init = function() {
r.MessageCenter.on(a.HttpConst.BEGIN_WOOD_TRAINING, this.onReqWoodTr, this);
r.MessageCenter.on(a.HttpConst.END_WOOD_TRAINING, this.onEndWoodTr, this);
r.MessageCenter.on(a.HttpConst.PAUSE_WOOD_TRAINING, this.onPauseWoodTr, this);
r.MessageCenter.on(s.EvName.REQ_END_WOOD_RET, this.onReqEndWoodRet, this);
r.MessageCenter.on(s.EvName.BEGIN_HITTING_WOOD, this.onBeginHittingWoodEvent, this);
};
t.prototype.onPauseWoodTr = function(t, e) {
if (this.isPracticing && 1 == e.eRet) {
this.isPracticing = !1;
r.MessageCenter.dispatch(s.EvName.REQ_END_WOOD_RET, !1);
_.FishingModel.setAutoStartHung({});
}
};
t.prototype.onReqWoodTr = function(t, e) {
0 != e.eRet && (this.isPracticing = !0);
r.MessageCenter.dispatch(s.EvName.ON_HOOK_BG_CLOSE);
var o = i.getItem(l.RoleBaseInfo.isvip ? 2 : 1, "wood");
this.beginTime = e.beginTime;
this.serverTime = e.serverTime;
e.hasOwnProperty("maxTime") && (this.maxTime = e.maxTime);
this.setRemainingFatigue(Math.floor(o.Hp - 5e-4 * (e.serverTime - e.beginTime)));
r.MessageCenter.dispatch(s.EvName.BEGIN_HITTING_WOOD, e.eRet);
};
t.prototype.onEndWoodTr = function(t, e) {
r.MessageCenter.dispatch(s.EvName.ON_HOOK_BG_CLOSE);
if (this.isPracticing) {
if (1 == e.eRet) {
this.isPracticing = !1;
i.getItem(l.RoleBaseInfo.isvip ? 2 : 1, "wood").Hp;
var o = .001 * (e.serverTime - e.beginTime);
this.timeElapsed = Math.min(this.maxTime, o);
c.UserModel.entity.totalGameTime.gameTime = e.gTime;
c.UserModel.entity.hunger.remaining = e.hg;
c.UserModel.entity.numStuffed = e.hgtimes;
this.potGot = e.potential;
this.expGot = e.exp;
c.UserModel.entity.exp += this.expGot;
l.RoleBaseInfo.potentials += this.potGot;
this.suprises = [];
for (var n = e.specialAny, a = 0; a < n.length; ++a) {
switch (n[a].type) {
case 1:
p.SkillTable.setSkill(n[a].number[0], p.SkillTable.getSkillLevel(n[a].number[0]) + n[a].number[1]);
break;

case 2:
l.RoleBaseInfo.potentials += n[a].number;
break;

case 3:
h.InventoryDB.addItem(1, n[a].number);
break;

case 4:
l.RoleBaseInfo.coins += n[a].number;
break;

case 5:
c.UserModel.entity.hp.baseValue += n[a].number;
break;

case 6:
c.UserModel.entity.mp.baseValue += n[a].number;
break;

case 7:
c.UserModel.entity.exp += n[a].number;
}
switch (n[a].type) {
case 1:
this.suprises.push({
type: n[a].type,
val: n[a].number[1],
id: n[a].number[0]
});
break;

default:
this.suprises.push({
type: n[a].type,
val: n[a].number
});
}
}
_.FishingModel.setAutoStartHung({});
}
r.MessageCenter.dispatch(s.EvName.REQ_END_WOOD_RET, 1 == e.eRet);
}
};
t.prototype.reqWoodTr = function() {
var t = c.UserModel.entity, e = {
artLevel: p.SkillTable.skillEvaluation(),
hg: t.hunger.remaining,
gTime: t.totalGameTime.gameTime,
hgtimes: t.numStuffed
};
u.NetMgr.http.sendRequest(a.HttpConst.BEGIN_WOOD_TRAINING, e);
};
t.prototype.reqEndWoodTr = function() {
var t = c.UserModel.entity, e = {
artLevel: p.SkillTable.skillEvaluation(),
maxHP: t.hp.finalValue,
maxMP: t.mp.finalValue,
hglmt: t.hunger.limit,
speed: t.hungerConsumingSpeed.finalValue
};
u.NetMgr.http.sendRequest(a.HttpConst.END_WOOD_TRAINING, e);
};
t.prototype.reqPauseWoodTr = function() {
u.NetMgr.http.sendRequest(a.HttpConst.PAUSE_WOOD_TRAINING, {});
};
t.prototype.setRemainingFatigue = function(t) {
this.remainingFatigue = t;
this.remainingFatigue < 0 && (this.remainingFatigue = 0);
};
t.prototype.checkWoodTime = function() {
var t = !1, e = l.RoleBaseInfo.endMonthCardTime, o = f.TimeMgr.getSTimestamp();
l.RoleBaseInfo.isvip && e > o && .001 * (e - o) < 86400 && (t = !0);
return t;
};
t.prototype.onReqEndWoodRet = function(t, e) {
r.MessageCenter.dispatch(s.EvName.ON_HOOK_BG_CLOSE);
e && (v.RoleOtherInfo.isStayState || d.default.prefabs.load("comUI/MZONHookEndUI", cc.Prefab, function(t, e) {
if (!t) {
var o = cc.instantiate(e);
g.PopUpMgr.addPopUp(o, m.LayerMgr.popUpLayer);
o.addComponent("MuzhuangEndUI").setLabelTitle(n.getText(569));
}
}));
};
t.prototype.onBeginHittingWoodEvent = function(t, e) {
0 != e ? d.default.prefabs.load("comUI/MZONHookUI", cc.Prefab, function(t, e) {
if (!t) {
var o = cc.instantiate(e);
g.PopUpMgr.addPopUp(o, m.LayerMgr.popUpLayer);
o.addComponent("MuzhuangIngUI").setLabelTitle(n.getText(263));
}
}) : y.default.show("request failed!");
};
t.prototype.openEndWoodBox = function() {
var t = this;
null == this.boxLayer && (this.boxLayer = y.default.show(n.getText(914), [ {
name: n.getText(915),
flag: 0
}, {
name: n.getText(916),
flag: 1
} ], function(e) {
0 == e ? o.MuzhuangModel.reqEndWoodTr() : o.MuzhuangModel.reqPauseWoodTr();
t.removeEndWoodBox();
}));
};
t.prototype.removeEndWoodBox = function() {
this.boxLayer && g.PopUpMgr.removePopUp(this.boxLayer);
this.boxLayer = null;
};
return t;
}();
o.MuzhuangModel = new S();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/TimeMgr": "TimeMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./FishingModel": "FishingModel",
"./InventoryDB": "InventoryDB",
"./RoleOtherInfo": "RoleOtherInfo",
"./SkillTable": "SkillTable",
"./UserModel": "UserModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],