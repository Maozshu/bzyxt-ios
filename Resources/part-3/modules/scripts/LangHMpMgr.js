LangHMpMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5882biDvRxOxqnhICa14d2V", "LangHMpMgr");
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
o.LangHMpMgr = void 0;
var r = t("../../core/events/MessageCenter"), a = t("../../gui/battle/resultscripts/rewardscripts/LangHRwds"), s = t("../../gui/mpbattle/TowerMPBattleUI"), l = t("../../models/MPBattleModel"), c = t("../../models/StoreModel"), p = t("../../net/HttpConst"), h = t("../../net/NetMgr"), u = t("../../utils/EvName"), f = t("../BundleMgr"), d = t("./SPMpBtMgr"), g = t("../../gameconfigs/LangMgr"), m = t("../../core/ui/mgrs/PopUpMgr"), y = t("../LayerMgr"), v = function(e) {
n(o, e);
function o() {
var t = e.call(this) || this;
t.revivePanel = null;
t.revived = !1;
r.MessageCenter.on(p.HttpConst.LANGH_MP_REVIVE, function(e, o) {
if (2 === o.eRet) c.StoreModel.openChargeList(); else if (t.btUI) {
if (t.revivePanel) {
m.PopUpMgr.removePopUp(t.revivePanel);
f.default.prefabs.release("towerUI/RevivePanel", cc.Prefab);
}
t.revivePanel = null;
t.btUI.emit(u.EvName.BUY_REVIVE_RESULT, o.eRet);
t.playWithData(o);
}
}, t);
return t;
}
o.prototype.postProcess = function(o) {
var i = this, n = this;
e.prototype.postProcess.call(this, o);
o.on(u.EvName.BUY_REVIVE, function() {
f.default.prefabs.load("towerUI/RevivePanel", cc.Prefab, function(e, o) {
Promise.resolve().then(function() {
return t("../../../scripts2/ui/towerSystem/RevivePanel");
}).then(function(t) {
var e = t.RevivePanel, r = cc.instantiate(o);
i.revivePanel = r;
var a = r.getComponent(e);
a.description.string = g.getText(1625).replace(/\[1\]/g, i.state.reviveCost);
a.setCb(function(t) {
var e = 0;
n.battleUI && n.battleUI.myActor && n.battleUI.myActor.id && n.battleUI.myActor.isPartner && (e = n.battleUI.myActor.id);
h.NetMgr.http.sendRequest(p.HttpConst.LANGH_MP_REVIVE, {
flag: t,
battleID: e
});
});
m.PopUpMgr.addPopUp(r, y.LayerMgr.popUpLayer);
});
});
});
};
o.prototype.processEnd = function(t, e) {
null == e || e.addComponent(a.LangHRwds);
l.MPBattleModel.reqTowerEnd(t.npcID, t.data[0]);
};
o.prototype.getPanelScript = function() {
return s.TowerMPBattleUI;
};
return o;
}(d.SPMpBtMgr);
o.LangHMpMgr = v;
cc._RF.pop();
}, {
"../../../scripts2/ui/towerSystem/RevivePanel": void 0,
"../../core/events/MessageCenter": "MessageCenter",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/battle/resultscripts/rewardscripts/LangHRwds": "LangHRwds",
"../../gui/mpbattle/TowerMPBattleUI": "TowerMPBattleUI",
"../../models/MPBattleModel": "MPBattleModel",
"../../models/StoreModel": "StoreModel",
"../../net/HttpConst": "HttpConst",
"../../net/NetMgr": "NetMgr",
"../../utils/EvName": "EvName",
"../BundleMgr": "BundleMgr",
"../LayerMgr": "LayerMgr",
"./SPMpBtMgr": "SPMpBtMgr"
} ],