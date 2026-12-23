MPBattleModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6a642+e4jRGjqI76jkHBzIF", "MPBattleModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MPBattleModel = void 0;
var i = t("../net/HttpConst"), n = t("../net/NetMgr"), r = t("./UserModel"), a = function() {
function e() {}
e.prototype.reqTowerEnd = function(e, o) {
Promise.resolve().then(function() {
return t("./TowerModel");
}).then(function(t) {
var a = r.UserModel.entity, s = {
npcID: e,
gTime: a.totalGameTime.gameTime,
hg: a.hunger.remaining,
hgtimes: a.numStuffed,
win: o
};
t.TowerModel.sweepState && (s.lv = t.TowerModel.sweepLv);
n.NetMgr.http.sendRequest(i.HttpConst.SERVER_NPC_BATTLE_END, s);
});
};
return e;
}();
o.MPBattleModel = new a();
cc._RF.pop();
}, {
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"./TowerModel": "TowerModel",
"./UserModel": "UserModel"
} ],