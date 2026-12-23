RealTimeMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d39ae7XJulJt6l97OqzDbs/", "RealTimeMgr");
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
o.RealTimeMgr = void 0;
var r = t("../../core/events/MessageCenter"), a = t("../../models/InventoryDB"), s = t("../../models/vos/RoleBaseInfo"), l = t("../../utils/BtActionType"), c = t("./B1v1Base"), p = t("../../utils/EvName"), h = t("../../gui/battle/panelscripts/BtScPanelBase"), u = t("../../gui/battle/PanelMediatorBase"), f = function(t) {
n(e, t);
function e() {
var e = t.call(this) || this;
e.steps = 0;
e.cache = [];
e.myID = "0";
e.syncData = null;
e.seed = 0;
e.pvpType = 2;
r.MessageCenter.on("ActionRes", function(t, o) {
try {
var i = JSON.parse(String.fromCharCode.apply(null, o.JsonData));
cc.log("jsondata>>>>" + JSON.stringify(i));
e.preCheckProtoData(i);
var n = i.battleData;
e.steps++;
if (e.btPanel) {
e.syncData = i;
e.processData(n);
n && 4 == n.Action && e.btPanel.getComponent(e.getPanelScript()).timeOutCall();
} else e.cache.push(n);
} catch (t) {
cc.log(t);
}
}, e);
return e;
}
e.prototype.getMyRoleID = function() {
return s.RoleBaseInfo.roleID;
};
e.prototype.flushCache = function() {
for (var t = 0; t < this.cache.length; ++t) this.processData(this.cache[t]);
this.cache.length = 0;
};
e.prototype.processData = function(t, e) {
void 0 === e && (e = !1);
var o = t.RoleID + "";
t.ParamID2 && (o = t.ParamID2);
switch (t.Action) {
case 1:
this.bs.castSkill(o, t.ParamID, 0, t.ParamID1);
break;

case 2:
this.bs.usePotion(o, t.ParamID);
e || Number(o) !== this.myID || a.InventoryDB.reduceItem(t.ParamID, 1);
break;

case 3:
this.bs.breathe(o);
break;

case 4:
this.bs.attacker.action();
break;

case 6:
this.bs.switchPlayer(t.ParamID, t.ParamID1);
break;

case 13:
this.bs.concede(o);
break;

default:
this.bs.escape(o);
}
e || this.btPanel.emit(p.EvName.PLAY_BATTLE_ITEM);
};
e.prototype.listen4Action = function(t) {
if (this.bs) switch (t.t) {
case l.BtActionType.SKILL:
this.sendAction(1, "" + t.skillID, t.useMp ? "1" : "0");
break;

case l.BtActionType.ITEM:
this.sendAction(2, "" + t.itemID);
break;

case l.BtActionType.BREATHE:
this.sendAction(3);
break;

case l.BtActionType.CONCEDE:
this.sendAction(13);
break;

case l.BtActionType.SWITCH:
this.sendAction(6, "" + t.id, "" + t.newId);
break;

default:
this.sendAction(0);
}
};
e.prototype.sendAction = function() {};
e.prototype.preCheckProtoData = function() {};
e.prototype.catchUp = function(t) {
for (var e = 0; e < t.length; ++e) this.processData(t[e], !0);
this.steps += t.length;
this.bs.flush();
this.btPanel.getComponent(h.BtScPanelBase).flushRecorder();
var o = this.btPanel.getComponent(u.PanelMediatorBase);
o.battleDisplay.refreshStatus();
o.enableBtns(this.bs.entityA.inTurn);
};
e.prototype.getPanelScript = function() {
return "RTBattlePanel";
};
e.prototype.dispose = function() {
t.prototype.dispose.call(this);
this.steps = -1;
this.seed = 0;
this.cache.length = 0;
};
return e;
}(c.B1v1Base);
o.RealTimeMgr = f;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../gui/battle/PanelMediatorBase": "PanelMediatorBase",
"../../gui/battle/panelscripts/BtScPanelBase": "BtScPanelBase",
"../../models/InventoryDB": "InventoryDB",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../utils/BtActionType": "BtActionType",
"../../utils/EvName": "EvName",
"./B1v1Base": "B1v1Base"
} ],