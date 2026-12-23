Local1v1Mgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b777aroudRK/4zd8XcHYZlH", "Local1v1Mgr");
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
o.Local1v1Mgr = void 0;
var r = t("../../core/events/MessageCenter"), a = t("../../net/HttpConst"), s = t("../../net/NetMgr"), l = t("../../gui/battle/resultscripts/rewardscripts/NormalRewards"), c = t("./Local1v1Base"), p = t("../../models/vos/PlayerInfo"), h = function(t) {
n(e, t);
function e(e) {
var o = t.call(this, e) || this;
o.isRmd = !1;
r.MessageCenter.on(a.HttpConst.REQ_PVE_BATTLE, function(t, e) {
1 === e.eRet && o.prepareForBattle(e);
}, o);
return o;
}
e.prototype.startBattle = function(t, e) {
void 0 === e && (e = !1);
var o = p.playerInfo.entity;
this.isRmd = e;
s.NetMgr.http.sendRequest(a.HttpConst.REQ_PVE_BATTLE, {
npcID: t,
isRmd: e,
mp: o.mp.remaining,
gTime: o.totalGameTime.gameTime,
hgtimes: o.numStuffed
});
};
e.prototype.endBattle = function(t, e) {
e && e.addComponent(l.NormalRewards);
var o = [ Math.floor(1e5 * Math.random()), Math.floor(1e5 * Math.random()) ], i = t.npcID, n = t.data[0], r = t.esc, c = p.playerInfo.entity, h = {
npcID: i,
mplimit: c.mp.limit,
mp: t.mp,
hp: t.hp,
hplimit: t.hplmt,
loss: 0 == n && 0 == r,
hg: c.hungerConsumingSpeed.finalValue,
hgtimes: c.numStuffed,
gTime: c.totalGameTime.gameTime,
hpmax: c.hp.finalValue,
win: n,
actionArr: this.actionArr,
seed: t.seed,
aDmgReceived: t.data[4],
bDmgReceived: t.data[5],
itemSkill: this.itemSkills,
forwards: o
};
this.isRmd ? o.push(Math.floor(1e5 * Math.random())) : Math.random() < .5 && o.shift();
s.NetMgr.http.sendRequest(a.HttpConst.BATTLE_END_REWARD, h);
};
return e;
}(c.Local1v1Base);
o.Local1v1Mgr = h;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../gui/battle/resultscripts/rewardscripts/NormalRewards": "NormalRewards",
"../../models/vos/PlayerInfo": "PlayerInfo",
"../../net/HttpConst": "HttpConst",
"../../net/NetMgr": "NetMgr",
"./Local1v1Base": "Local1v1Base"
} ],