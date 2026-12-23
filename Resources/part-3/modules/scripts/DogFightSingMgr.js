DogFightSingMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "41a8dAVXYVOyoUxVPY+Yjlt", "DogFightSingMgr");
var i, n = this && this.__extends || (i = function(t, e) {
return (i = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
})(t, e);
}, function(t, e) {
i(t, e);
function o() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (o.prototype = e.prototype, new o());
});
Object.defineProperty(o, "__esModule", {
value: !0
});
o.DogFightSingMgr = void 0;
var r = t("../../utils/MadUtils"), a = t("../../gameconfigs/LangMgr"), s = t("../../models/vos/PlayerInfo"), l = t("../../net/HttpConst"), c = t("./Local1v1Mgr"), p = t("../../net/NetMgr"), h = t("../../utils/MadUtilsTS"), u = t("../../gui/battle/resultscripts/rewardscripts/NormalRewards"), f = t("../../core/events/MessageCenter"), d = function(t) {
n(e, t);
function e(e) {
var o = t.call(this, e) || this;
f.MessageCenter.on(l.HttpConst.REQ_DOG_PARTNER_PVE_BATTLE, function(t, e) {
1 === e.eRet && o.prepareForBattle(e);
}, o);
return o;
}
e.prototype.startBattle = function(t, e) {
var o = s.playerInfo.entity;
this.pID = t;
p.NetMgr.http.sendRequest(l.HttpConst.REQ_DOG_PARTNER_PVE_BATTLE, {
pID: t,
fRoleID: e,
mp: o.mp.remaining,
gTime: o.totalGameTime.gameTime,
hgtimes: o.numStuffed
});
};
e.prototype.prepareForBattle = function(t) {
var e = t.pID;
r.parsePlayerData(t);
this.itemSkills = t.itemSkill;
var o = r.createPlayerBattleEntity(t);
o.itemSkills = t.itemSkill;
o.name = a.getText("10562");
var i = h.MadUtilsTS.getPartner({
partner2Id: e,
partner2lv: t.partner2lv
});
i.auto = !0;
this.initBattleSystem(o, i, Date.now());
};
e.prototype.endBattle = function(t, e) {
e && e.addComponent(u.NormalRewards);
var o = t.data[0], i = t.esc, n = s.playerInfo.entity, r = {
pID: this.pID,
mplimit: n.mp.limit,
mp: t.mp,
hp: t.hp,
hplimit: t.hplmt,
loss: 0 == o && 0 == i,
hg: n.hungerConsumingSpeed.finalValue,
hgtimes: n.numStuffed,
gTime: n.totalGameTime.gameTime,
hpmax: n.hp.finalValue,
win: o,
actionArr: this.actionArr,
seed: t.seed,
aDmgReceived: t.data[4],
bDmgReceived: t.data[5],
itemSkill: this.itemSkills
};
p.NetMgr.http.sendRequest(l.HttpConst.REQ_DOG_PARTNER_END_BATTLE, r);
};
return e;
}(c.Local1v1Mgr);
o.DogFightSingMgr = d;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/battle/resultscripts/rewardscripts/NormalRewards": "NormalRewards",
"../../models/vos/PlayerInfo": "PlayerInfo",
"../../net/HttpConst": "HttpConst",
"../../net/NetMgr": "NetMgr",
"../../utils/MadUtils": "MadUtils",
"../../utils/MadUtilsTS": "MadUtilsTS",
"./Local1v1Mgr": "Local1v1Mgr"
} ],