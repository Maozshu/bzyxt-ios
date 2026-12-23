RogueBattleMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d448bVAum5HNKCCfAIIRK24", "RogueBattleMgr");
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
}), r = this && this.__awaiter || function(t, e, o, i) {
return new (o || (o = Promise))(function(n, r) {
function a(t) {
try {
l(i.next(t));
} catch (t) {
r(t);
}
}
function s(t) {
try {
l(i.throw(t));
} catch (t) {
r(t);
}
}
function l(t) {
t.done ? n(t.value) : (e = t.value, e instanceof o ? e : new o(function(t) {
t(e);
})).then(a, s);
var e;
}
l((i = i.apply(t, e || [])).next());
});
}, a = this && this.__generator || function(t, e) {
var o, i, n, r, a = {
label: 0,
sent: function() {
if (1 & n[0]) throw n[1];
return n[1];
},
trys: [],
ops: []
};
return r = {
next: s(0),
throw: s(1),
return: s(2)
}, "function" == typeof Symbol && (r[Symbol.iterator] = function() {
return this;
}), r;
function s(t) {
return function(e) {
return l([ t, e ]);
};
}
function l(r) {
if (o) throw new TypeError("Generator is already executing.");
for (;a; ) try {
if (o = 1, i && (n = 2 & r[0] ? i.return : r[0] ? i.throw || ((n = i.return) && n.call(i), 
0) : i.next) && !(n = n.call(i, r[1])).done) return n;
(i = 0, n) && (r = [ 2 & r[0], n.value ]);
switch (r[0]) {
case 0:
case 1:
n = r;
break;

case 4:
a.label++;
return {
value: r[1],
done: !1
};

case 5:
a.label++;
i = r[1];
r = [ 0 ];
continue;

case 7:
r = a.ops.pop();
a.trys.pop();
continue;

default:
if (!(n = a.trys, n = n.length > 0 && n[n.length - 1]) && (6 === r[0] || 2 === r[0])) {
a = 0;
continue;
}
if (3 === r[0] && (!n || r[1] > n[0] && r[1] < n[3])) {
a.label = r[1];
break;
}
if (6 === r[0] && a.label < n[1]) {
a.label = n[1];
n = r;
break;
}
if (n && a.label < n[2]) {
a.label = n[2];
a.ops.push(r);
break;
}
n[2] && a.ops.pop();
a.trys.pop();
continue;
}
r = e.call(t, a);
} catch (t) {
r = [ 6, t ];
i = 0;
} finally {
o = n = 0;
}
if (5 & r[0]) throw r[1];
return {
value: r[0] ? r[1] : void 0,
done: !0
};
}
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.RogueBattleMgr = void 0;
var s = t("../../core/events/MessageCenter"), l = t("../../net/HttpConst"), c = t("../../utils/MadUtils"), p = t("../../battlesystem/BattleSystemRogue"), h = t("../../battlesystem/BattleSystem"), u = t("../../battlesystem/NpcBattleEntity"), f = t("../../gameconfigs/CFMgr"), d = t("../../net/NetMgr"), g = t("../TimeMgr"), m = t("../../utils/EvName"), y = t("../../utils/BtActionType"), v = t("./B1v1Base"), _ = t("../BattleMgr"), S = t("../../utils/BattleTypes"), M = t("../LayerMgr"), I = t("../../core/ui/mgrs/PopUpMgr"), E = t("../UIMgr"), T = t("../BundleMgr"), b = t("../../models/vos/RoleBaseInfo"), C = t("../../utils/MadUtilsTS"), A = function(e) {
n(o, e);
function o() {
var t = e.call(this) || this;
t.actionArr = [];
t.syncData = null;
t.itemUseResolve = null;
t.itemSkills = [];
t.creatorRoomData = null;
s.MessageCenter.on(l.HttpConst.REQ_ROGUE_PVP_BATTLE, function(e, o) {
if (1 === o.eRet) {
c.parsePlayerData(o.EnemyData);
c.parsePlayerData(o.AttckData);
if (o.AttckData.floorBuff) {
var i = f.getItem(o.AttckData.floorBuff, "rogue_floorbuff");
if (i) {
o.AttckData.rogueFloorBuffs = i.playerbuff;
o.EnemyData.rogueFloorBuffs = i.enemybuff;
}
}
var n = c.createPlayerBattleEntity(o.AttckData), r = c.createPlayerBattleEntity(o.EnemyData);
n.roguePvpDmg = !0;
r.roguePvpDmg = !0;
r.hp.init();
r.mp.init();
r.initialHp = r.hp.remaining;
r.initialHpLimit = r.hp.limit;
r.auto = !0;
t.initBattleSystem(n, r, Date.now());
}
}, t);
s.MessageCenter.on(m.EvName.USE_NEW_ITEM_EVENT, function() {
if (t.itemUseResolve) {
t.itemUseResolve();
t.itemUseResolve = null;
}
}, t);
s.MessageCenter.on(l.HttpConst.REQ_ROGUE_PVE_COMBAT, function(e, o) {
if (1 === o.eRet) {
t.syncData = o.attArr;
c.parsePlayerData(o.AttckData);
var i = t.generateNpcData(o.npcArr, o.npcID);
if (o.AttckData.floorBuff && (!o.AttckData.hasOwnProperty("isBoss") || 0 == o.AttckData.isBoss)) {
var n = f.getItem(o.AttckData.floorBuff, "rogue_floorbuff");
if (n) {
o.AttckData.rogueFloorBuffs = n.playerbuff;
i.rogueFloorBuffs = n.enemybuff;
}
}
var r = c.createPlayerBattleEntity(o.AttckData), a = new u();
c.initRivalEntity(a, i);
a.battleID = o.npcID;
a.serverNpcID = o.npcID;
a.battleID == r.battleID && (a.battleID += 1);
r.isBoss = 0;
a.isBoss = 0;
if (o.AttckData.hasOwnProperty("isBoss")) {
r.isBoss = o.AttckData.isBoss;
a.isBoss = o.AttckData.isBoss;
}
if (o.AttckData.hasOwnProperty("eliteBuffs") && o.AttckData.eliteBuffs.length > 0) for (var s = o.AttckData.eliteBuffs, l = 0; l < s.length; l++) if (E = f.getItem(s[l], "rogue_elite")) for (var h = E.sect.split("|"), d = 0; d < h.length; d++) 1 == (T = h[d].split(","))[0] ? a.initBuffs.push(T[1]) : 2 == T[0] ? r.initBuffs.push(T[1]) : 3 == T[0] && a.initBuffs.push([ T[1], T[2] ]);
t.bs = new p(o.randSeed, r, a, !1);
var g = C.MadUtilsTS.getPartner(r), m = C.MadUtilsTS.getPartner(a);
if (g || m) {
var y = [ r ], v = [ a ];
g && y.push(g);
m && v.push(m);
t.bs.addEntityAs(y);
t.bs.addEntityBs(v);
}
if (o.hasOwnProperty("exchangeNpcArr") && o.exchangeNpcArr.length > 0) for (l = 0; l < o.exchangeNpcArr.length; l++) {
var _ = o.exchangeNpcArr[l], S = t.generateNpcData(_, _[_.length - 1]);
i.hasOwnProperty("rogueFloorBuffs") && (S.rogueFloorBuffs = i.rogueFloorBuffs);
var M = new u();
c.initRivalEntity(M, S, o.npcID);
M.isBoss = r.isBoss;
if (o.AttckData.hasOwnProperty("eliteBuffs") && o.AttckData.eliteBuffs.length > 0) {
s = o.AttckData.eliteBuffs;
for (var I = 0; I < s.length; I++) {
var E;
if (E = f.getItem(s[I], "rogue_elite")) for (h = E.sect.split("|"), d = 0; d < h.length; d++) {
var T;
1 == (T = h[d].split(","))[0] ? M.initBuffs.push(T[1]) : 3 == T[0] && M.initBuffs.push([ T[1], T[2] ]);
}
}
}
M.battleID = a.battleID;
M.serverNpcID = o.npcID;
M.start(t.bs);
t.bs.npcEntitys[_[_.length - 1]] = M;
}
if (o.attArr && o.attArr.length > 0) {
r.serverHp = o.attArr[0];
r.serverHpLimt = o.attArr[1];
a.serverHp = o.attArr[3];
a.serverHpLimt = o.attArr[4];
}
t.initBattleSystemNew(r, a, o.randSeed);
}
}, t);
s.MessageCenter.on(l.HttpConst.ROGUE_PVE_ACTION, function(e, o) {
if (1 === o.eRet) {
t.syncData = o.attArr;
if (o.attArr && o.attArr.length > 0) {
t.bs.entityA.serverHp = o.attArr[0];
t.bs.entityA.serverHpLimt = o.attArr[1];
t.bs.entityB.serverHp = o.attArr[3];
t.bs.entityB.serverHpLimt = o.attArr[4];
} else {
t.bs.entityA.serverHp = 0;
t.bs.entityA.serverHpLimt = 1;
t.bs.entityB.serverHp = 0;
t.bs.entityB.serverHpLimt = 1;
}
var i = b.RoleBaseInfo.roleID + "";
o.paramID2 && "" != o.paramID2 && (i = o.paramID2);
switch (o.action) {
case 1:
t.bs.castSkill(i, o.paramID, 0, o.paramID1);
break;

case 2:
t.bs.usePotion(i, o.paramID);
t.reduceItem(o.paramID);
break;

case 3:
t.bs.breathe(i);
break;

case 6:
t.bs.switchPlayer(o.paramID, o.paramID1);
break;

case 13:
break;

case 0:
t.bs.escape(i);
}
if (o.attArr && o.attArr.length > 0) {
o.attArr[10] && (t.bs.shapeshiftingNpcID = o.attArr[10]);
o.attArr[11] && (t.bs.shapeState = o.attArr[11]);
t.bs.shapeState && console.log("boss变身");
}
t.btPanel.emit(m.EvName.PLAY_BATTLE_ITEM);
}
}, t);
return t;
}
o.prototype.startBattle = function(e) {
Promise.resolve().then(function() {
return t("../../../scripts3/model3/RogueModel");
}).then(function(t) {
var o = t.RogueModel.entity;
if (o) {
e.hp = o.hp.remaining;
e.hplimit = o.hp.limit;
e.mp = o.mp.remaining;
}
_.BattleMgr.mode == S.BattleTypes.ROGUE_PVE ? d.NetMgr.http.sendRequest(l.HttpConst.REQ_ROGUE_PVE_COMBAT, e) : d.NetMgr.http.sendRequest(l.HttpConst.REQ_ROGUE_PVP_BATTLE, e);
});
};
o.prototype.getPanelScript = function() {
return "RoguePanel";
};
o.prototype.initBattleSystem = function(t, e, o) {
return r(this, void 0, void 0, function() {
var i, n, r, s, l, c, p, u, f;
return a(this, function(a) {
switch (a.label) {
case 0:
cc.log("seed>>>>>>>" + o);
i = new h(Number(o), t, e, !1);
n = C.MadUtilsTS.getPartner(t);
r = C.MadUtilsTS.getPartner(e);
if (n || r) {
s = [ t ];
l = [ e ];
n && s.push(n);
r && l.push(r);
i.addEntityAs(s);
i.addEntityBs(l);
}
this.bs = i;
this.curIds = [ t.battleID, e.battleID ];
c = this;
E.uiMgr.showNetworkUI();
cc.sys.garbageCollect();
return [ 4, this.loadBattleRes(t, e, n, r) ];

case 1:
a.sent();
p = T.default.prefabs.get(this.getPanel(), cc.Prefab);
E.uiMgr.hideNetworkUI();
u = this.battleResLoader.createFightScene();
c.btPanel = cc.instantiate(p);
(f = c.btPanel.addComponent(this.getPanelScript())).setBattleSystem(i);
c.btPanel.on(m.EvName.BATTLE_ACTION, c.listen4Action, c);
c.btPanel.on(m.EvName.GAME_COMPLETE, c.onBattleComplete, c);
I.PopUpMgr.addPopUp(c.btPanel, M.LayerMgr.popUpLayer);
c.btPanel.getComponent("PanelMediatorBase").battleDisplay.setFightScene(u);
i.start();
i.outwit && f.isUltSkillAvailOutwit(i.attacker.outwitSkill, i.attacker) && f.performSkill(i.attacker.battleID, i.attacker.outwitSkill, !1);
return [ 2 ];
}
});
});
};
o.prototype.listen4Action = function(t) {
return r(this, void 0, void 0, function() {
var e;
return a(this, function(o) {
switch (o.label) {
case 0:
if (!this.bs) return [ 2 ];
switch (t.t) {
case y.BtActionType.SKILL:
return [ 3, 1 ];

case y.BtActionType.ITEM:
return [ 3, 2 ];

case y.BtActionType.BREATHE:
return [ 3, 5 ];

case y.BtActionType.CONCEDE:
return [ 3, 6 ];

case y.BtActionType.SWITCH:
return [ 3, 7 ];
}
return [ 3, 8 ];

case 1:
this.bs.castSkill(t.id, t.skillID, 0, t.useMp);
return [ 3, 9 ];

case 2:
if (_.BattleMgr.mode != S.BattleTypes.ROGUE_PVE) return [ 3, 4 ];
e = f.getItem(t.itemID, "item");
return [ 4, this.reqUseItem(t.itemID, e.Effect) ];

case 3:
o.sent();
this.bs.usePotion(t.id, t.itemID);
return [ 3, 9 ];

case 4:
return [ 2 ];

case 5:
this.bs.breathe(t.id);
return [ 3, 9 ];

case 6:
this.bs.concede(t.id);
return [ 3, 9 ];

case 7:
this.bs.switchPlayer(t.id, t.newId);
return [ 3, 9 ];

case 8:
this.bs.escape(t.id);
return [ 3, 9 ];

case 9:
this.actionArr.push(t);
this.btPanel.emit(m.EvName.PLAY_BATTLE_ITEM);
return [ 2 ];
}
});
});
};
o.prototype.initBattleSystemNew = function(t, e, o) {
return r(this, void 0, void 0, function() {
var i, n, r, s, l, c, p, h, u;
return a(this, function(a) {
switch (a.label) {
case 0:
cc.log("seed>>>>>>>" + o);
this.curIds = [ t.battleID, e.battleID ];
i = this;
E.uiMgr.showNetworkUI();
cc.sys.garbageCollect();
return [ 4, this.loadBattleRes(t, e) ];

case 1:
a.sent();
n = [];
for (r in this.bs.npcEntitys) n.push(r);
s = 0;
a.label = 2;

case 2:
if (!(s < n.length)) return [ 3, 5 ];
l = n[s];
c = this.bs.npcEntitys[l];
return [ 4, this.battleResLoader.nextRogueLoadBattleRes(t, c) ];

case 3:
a.sent();
a.label = 4;

case 4:
s++;
return [ 3, 2 ];

case 5:
p = T.default.prefabs.get(this.getPanel(), cc.Prefab);
E.uiMgr.hideNetworkUI();
h = this.battleResLoader.createFightScene();
i.btPanel = cc.instantiate(p);
(u = i.btPanel.addComponent(this.getPanelScript())).setBattleSystem(this.bs);
i.btPanel.on(m.EvName.BATTLE_ACTION, i.listen4ActionNew, i);
i.btPanel.on(m.EvName.GAME_COMPLETE, i.onBattleComplete, i);
I.PopUpMgr.addPopUp(i.btPanel, M.LayerMgr.popUpLayer);
i.btPanel.getComponent("PanelMediatorBase").battleDisplay.setFightScene(h);
this.bs.start();
this.bs.outwit && u.isUltSkillAvailOutwit(this.bs.attacker.outwitSkill, this.bs.attacker) && u.performSkill(this.bs.attacker.battleID, this.bs.attacker.outwitSkill, !1);
return [ 2 ];
}
});
});
};
o.prototype.listen4ActionNew = function(t) {
if (this.bs) switch (t.t) {
case y.BtActionType.SKILL:
this.sendAction(1, t.skillID, t.useMp ? 1 : 0);
break;

case y.BtActionType.ITEM:
if (_.BattleMgr.mode == S.BattleTypes.ROGUE_PVE) {
this.sendAction(2, t.itemID);
break;
}
return;

case y.BtActionType.BREATHE:
this.sendAction(3);
break;

case y.BtActionType.CONCEDE:
break;

case y.BtActionType.SWITCH:
this.sendAction(6, "" + t.id, "" + t.newId);
break;

default:
this.sendAction(0);
}
};
o.prototype.reduceItem = function(e) {
Promise.resolve().then(function() {
return t("../../../scripts3/model3/RogueRoleModel");
}).then(function(t) {
var o = t.RogueRoleModel.itemsGetAllNum(e);
t.RogueRoleModel.setItem(e, o - 1);
});
};
o.prototype.sendAction = function(t, e, o) {
this.actionArr.push({
action: t,
paramID: e,
paramID1: o
});
d.NetMgr.http.sendRequest(l.HttpConst.ROGUE_PVE_ACTION, {
action: t,
paramID: e,
paramID1: o,
paramID2: this.bs.entityA.battleID
}, null, !0, !1, !1);
};
o.prototype.reqUseItem = function(e, o) {
var i = this;
return new Promise(function(n) {
i.itemUseResolve = n;
Promise.resolve().then(function() {
return t("../../../scripts3/model3/RogueRoleModel");
}).then(function(t) {
t.RogueRoleModel.useItemFunc(e, o, 1, !0);
});
});
};
o.prototype.doComplete = function() {
var t = this.bs, e = t.esced, o = t.finTarget, i = t.entityA, n = t.entityB;
t.entityAs && t.entityAs.length > 0 && (i = t.entityAs[0]);
t.entityBs && t.entityBs.length > 0 && (n = t.entityBs[0]);
var r = !e && o == i.battleID, a = r ? i.totalDmgReceived / i.initialHpLimit : n.totalDmgReceived / n.initialHpLimit;
a < 0 && (a = 0);
var s = this.bs.turn, l = [ r, (100 * a).toFixed(2), s, n.name, i.totalDmgReceived, n.totalDmgReceived, g.TimeMgr.getSTimestamp() - this.startT ], c = i.hp, p = i.mp, h = {
target: o,
esc: e,
data: l,
hp: c.remaining,
hplmt: c.limit,
mp: p.remaining,
aID: i.battleID,
bID: n.battleID,
bExp: n.exp,
entityA: t.entityA,
entityB: t.entityB,
seed: this.bs.seed
};
t.entityB instanceof u && (h.npcID = t.entityB.serverNpcID);
this.endBattle(h, null);
this.dispose();
};
o.prototype.endBattle = function(e) {
var o = this, i = e.npcID, n = e.data[0], r = e.esc;
Promise.resolve().then(function() {
return t("../../../scripts3/model3/RogueModel");
}).then(function(t) {
var a = t.RogueModel.entity, s = 0, c = 0, p = 0;
if (a) {
s = a.mp.limit;
c = a.numStuffed;
p = a.totalGameTime.gameTime;
}
var h = {
npcID: i,
mplimit: s,
mp: e.mp,
hp: e.hp,
hplimit: e.hplmt,
loss: 0 == n && 0 == r,
hgtimes: c,
gTime: p,
win: n,
actionArr: o.actionArr,
seed: e.seed,
aDmgReceived: e.data[4],
bDmgReceived: e.data[5],
itemSkill: o.itemSkills
};
if (_.BattleMgr.mode == S.BattleTypes.ROGUE_PVE) {
var u = !1;
if (n) {
e.entityA.serverHp > 0 && e.hp > 0 && (u = !0);
e.entityB.serverHp > 0 && e.hp > 0 && (u = !1);
} else u = !1;
n == u && (o.actionArr = []);
h = {
npcID: i,
win: n,
pass: u,
actionArr: o.actionArr
};
d.NetMgr.http.sendRequest(l.HttpConst.ROGUE_PVE_BATTLE_RESULT, h);
} else d.NetMgr.http.sendRequest(l.HttpConst.ROGUE_PVP_BATTLE_END, h);
});
};
return o;
}(v.B1v1Base);
o.RogueBattleMgr = A;
cc._RF.pop();
}, {
"../../../scripts3/model3/RogueModel": void 0,
"../../../scripts3/model3/RogueRoleModel": void 0,
"../../battlesystem/BattleSystem": "BattleSystem",
"../../battlesystem/BattleSystemRogue": "BattleSystemRogue",
"../../battlesystem/NpcBattleEntity": "NpcBattleEntity",
"../../core/events/MessageCenter": "MessageCenter",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/CFMgr": "CFMgr",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../net/HttpConst": "HttpConst",
"../../net/NetMgr": "NetMgr",
"../../utils/BattleTypes": "BattleTypes",
"../../utils/BtActionType": "BtActionType",
"../../utils/EvName": "EvName",
"../../utils/MadUtils": "MadUtils",
"../../utils/MadUtilsTS": "MadUtilsTS",
"../BattleMgr": "BattleMgr",
"../BundleMgr": "BundleMgr",
"../LayerMgr": "LayerMgr",
"../TimeMgr": "TimeMgr",
"../UIMgr": "UIMgr",
"./B1v1Base": "B1v1Base"
} ],