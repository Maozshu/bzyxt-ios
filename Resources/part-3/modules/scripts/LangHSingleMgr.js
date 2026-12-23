LangHSingleMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c5535xj889NeJFsUDRRmugs", "LangHSingleMgr");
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
o.LangHSingleMgr = void 0;
var r = t("../../core/events/MessageCenter"), a = t("../../net/HttpConst"), s = t("../../utils/EvName"), l = t("../BundleMgr"), c = t("./PveSvr1v1Mgr"), p = t("../../gameconfigs/LangMgr"), h = t("../../core/ui/mgrs/PopUpMgr"), u = t("../LayerMgr"), f = t("../../net/NetMgr"), d = t("../../models/StoreModel"), g = t("../../gui/battle/resultscripts/rewardscripts/LangHRwds"), m = t("../../models/MPBattleModel"), y = t("../../models/vos/PlayerInfo"), v = function(e) {
n(o, e);
function o() {
var t = e.call(this) || this;
t.revivePanel = null;
t.reviveUsed = !1;
r.MessageCenter.on(a.HttpConst.LANGH_REVIVE, function(e, o) {
switch (o.eRet) {
case 1:
if (o.hasOwnProperty("battleID")) {
t.bs.switchPlayerTow(o.battleID, o.roleID);
t.btPanel.emit(s.EvName.PLAY_BATTLE_ITEM);
}
t.bs.revive(t.bs.entityA);
t.removeRevivePanel();
t.btPanel.emit(s.EvName.BUY_REVIVE_RESULT);
t.btPanel.emit(s.EvName.PLAY_BATTLE_ITEM);
t.reviveUsed = !0;
break;

case 2:
d.StoreModel.openChargeList();
break;

default:
t.removeRevivePanel();
t.doComplete();
}
}, t);
return t;
}
o.prototype.removeRevivePanel = function() {
h.PopUpMgr.removePopUp(this.revivePanel);
l.default.prefabs.release("towerUI/RevivePanel", cc.Prefab);
this.revivePanel = null;
};
o.prototype.checkComplete = function() {
var t = this.bs, e = t.esced, o = t.finTarget, i = t.entityA;
t.entityAs && t.entityAs.length > 0 && (i = t.entityAs[0]);
var n = e && o != i.battleID || !e && o == i.battleID;
return e || n || this.reviveUsed;
};
o.prototype.donotComplete = function() {
var e = this;
l.default.prefabs.load("towerUI/RevivePanel", cc.Prefab, function(o, i) {
Promise.resolve().then(function() {
return t("../../../scripts2/ui/towerSystem/RevivePanel");
}).then(function(t) {
var o = t.RevivePanel, n = cc.instantiate(i);
e.revivePanel = n;
var r = n.getComponent(o);
r.description.string = p.getText(1625).replace(/\[1\]/g, e.reviveCost);
r.setCb(function(t) {
f.NetMgr.http.sendRequest(a.HttpConst.LANGH_REVIVE, {
flag: t,
battleID: e.bs.entityA.battleID
});
});
h.PopUpMgr.addPopUp(n, u.LayerMgr.popUpLayer);
});
});
};
o.prototype.endBattle = function(t, e) {
null == e || e.addComponent(g.LangHRwds);
m.MPBattleModel.reqTowerEnd(t.npcID, t.data[0]);
var o = t.entityA;
y.playerInfo.entity.hp.limit = o.hp.limit;
y.playerInfo.entity.hp.remaining = o.hp.remaining;
y.playerInfo.entity.mp.remaining = o.mp.remaining;
};
o.prototype.getPanelScript = function() {
return "SPLangHPanel";
};
return o;
}(c.PveSvr1v1Mgr);
o.LangHSingleMgr = v;
cc._RF.pop();
}, {
"../../../scripts2/ui/towerSystem/RevivePanel": void 0,
"../../core/events/MessageCenter": "MessageCenter",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/battle/resultscripts/rewardscripts/LangHRwds": "LangHRwds",
"../../models/MPBattleModel": "MPBattleModel",
"../../models/StoreModel": "StoreModel",
"../../models/vos/PlayerInfo": "PlayerInfo",
"../../net/HttpConst": "HttpConst",
"../../net/NetMgr": "NetMgr",
"../../utils/EvName": "EvName",
"../BundleMgr": "BundleMgr",
"../LayerMgr": "LayerMgr",
"./PveSvr1v1Mgr": "PveSvr1v1Mgr"
} ],