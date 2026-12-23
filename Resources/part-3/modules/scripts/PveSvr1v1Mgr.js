PveSvr1v1Mgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f448ck/jZ5ImqNMBnw6Pbn2", "PveSvr1v1Mgr");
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
o.PveSvr1v1Mgr = void 0;
var r = t("../../core/events/MessageCenter"), a = t("../../net/HttpConst"), s = t("./B1v1Base"), l = t("../../utils/MadUtils"), c = t("../../gameconfigs/CFMgr"), p = t("../../battlesystem/NpcBattleEntity"), h = t("../../utils/BtActionType"), u = t("../../utils/EvName"), f = t("../../models/vos/RoleBaseInfo"), d = t("../../models/TowerModel"), g = t("../../net/NetMgr"), m = function(e) {
n(o, e);
function o() {
var t = e.call(this) || this;
t.syncData = null;
t.reviveCost = 0;
r.MessageCenter.on(a.HttpConst.REQ_LANGHUAN_COMBAT, function(e, o) {
if (1 === o.eRet) {
t.syncData = o.attArr;
t.reviveCost = o.gold;
var i = o.AttckData;
if (i.hasOwnProperty("veinObj")) {
var n = i.veinObj[1];
for (var r in n) {
var a = c.getItem(r, "acupoint");
1 != a.meridians && 2 != a.meridians || c.getItem(a.meridians, "meridians").acupoint6.indexOf(parseInt(r)) >= 0 && (n[r] = 0);
}
}
l.parsePlayerData(o.AttckData);
var s = l.createPlayerBattleEntity(o.AttckData), h = t.generateNpcData(o.npcArr, o.npcID), u = new p();
l.initRivalEntity(u, h);
o.npcID != s.battleID ? u.battleID = o.npcID : u.battleID = o.npcID + 1;
t.initBattleSystem(s, u, o.randSeed);
}
}, t);
r.MessageCenter.on(a.HttpConst.PVE_ACTION, function(e, o) {
if (1 === o.eRet) {
t.syncData = o.attArr;
if (o.attArr && o.attArr.length > 0) {
if (t.bs.entityA.battleID == o.attArr[8]) {
t.bs.entityA.serverHp = o.attArr[0];
t.bs.entityA.serverHpLimt = o.attArr[1];
}
if (t.bs.entityB.battleID == o.attArr[9]) {
t.bs.entityB.serverHp = o.attArr[3];
t.bs.entityB.serverHpLimt = o.attArr[4];
}
} else {
t.bs.entityA.serverHp = 0;
t.bs.entityA.serverHpLimt = 1;
t.bs.entityB.serverHp = 0;
t.bs.entityB.serverHpLimt = 1;
}
var i = f.RoleBaseInfo.roleID;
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
t.btPanel.emit(u.EvName.PLAY_BATTLE_ITEM);
}
}, t);
return t;
}
o.prototype.reduceItem = function(e) {
Promise.resolve().then(function() {
return t("../../models/InventoryDB");
}).then(function(t) {
if (t.InventoryDB.getItemQuantity(e) > 0) t.InventoryDB.reduceItem(e, 1); else if (c.getItem(e, "lh_temporary")) {
var o = d.TowerModel.getTowerItemNum(e);
d.TowerModel.setItem(e, o - 1);
}
});
};
o.prototype.listen4Action = function(t) {
if (this.bs) switch (t.t) {
case h.BtActionType.SKILL:
this.sendAction(1, t.skillID, t.useMp ? 1 : 0);
break;

case h.BtActionType.ITEM:
this.sendAction(2, t.itemID);
break;

case h.BtActionType.BREATHE:
this.sendAction(3);
break;

case h.BtActionType.CONCEDE:
break;

case h.BtActionType.SWITCH:
this.sendAction(6, t.id, t.newId);
break;

default:
this.sendAction(0);
}
};
o.prototype.sendAction = function(t, e, o) {
g.NetMgr.http.sendRequest(a.HttpConst.PVE_ACTION, {
action: t,
paramID: e,
paramID1: o,
paramID2: this.bs.entityA.battleID
}, null, !0, !1, !1);
};
o.prototype.getPanelScript = function() {
return "PveSvrBtPanel";
};
o.prototype.getFightSceneID = function() {
var t = c.getItem(this.bs.entityB.npcID, "npc");
return "" != t.FightScene ? t.FightScene : e.prototype.getFightSceneID.call(this);
};
return o;
}(s.B1v1Base);
o.PveSvr1v1Mgr = m;
cc._RF.pop();
}, {
"../../battlesystem/NpcBattleEntity": "NpcBattleEntity",
"../../core/events/MessageCenter": "MessageCenter",
"../../gameconfigs/CFMgr": "CFMgr",
"../../models/InventoryDB": "InventoryDB",
"../../models/TowerModel": "TowerModel",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../net/HttpConst": "HttpConst",
"../../net/NetMgr": "NetMgr",
"../../utils/BtActionType": "BtActionType",
"../../utils/EvName": "EvName",
"../../utils/MadUtils": "MadUtils",
"./B1v1Base": "B1v1Base"
} ],