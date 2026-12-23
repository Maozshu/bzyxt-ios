EquipSplitModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9cdd08jEQZM6J5g8yAPyAlP", "EquipSplitModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.EquipSplitModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/mgrs/StoryDialogMgr"), n = t("../../scripts/mgrs/TimeMgr"), r = t("../../scripts/models/InhertEquipModel"), a = t("../../scripts/models/InventoryModel"), c = t("../../scripts/net/HttpConst"), p = t("../../scripts/net/NetMgr"), l = t("../../scripts/utils/EvName"), h = t("../../scripts/gameconfigs/CFMgr"), u = t("../../scripts/gameconfigs/LangMgr"), d = function() {
function t() {
this.sqlitTime = 0;
}
t.prototype.init = function() {
i.MessageCenter.on(c.HttpConst.EQUIP_INHERIT_SPLIT, this.onEquipInheritSplit, this);
};
t.prototype.reqEquipInheritSplit = function(t, e) {
p.NetMgr.http.sendRequest(c.HttpConst.EQUIP_INHERIT_SPLIT, {
id: t,
attrTypes: e
});
};
t.prototype.onEquipInheritSplit = function(t, e) {
if (1 == e.eRet) {
this.sqlitTime = e.equipSqlitTime;
var o = Object.assign(e.playerEquip, e.equipObj);
s.default.addShowRewardUI1(null, 0, o);
r.InhertEquipModel.deleteInhertEquipData(e.delEquipInherit);
var n = Object.getOwnPropertyNames(e.playerEquip);
a.InventoryModel.updateEquipItem(e.playerEquip[n[0]], parseInt(n[0]));
a.InventoryModel.signNewItems([ n[0] ], 1);
i.MessageCenter.dispatch(l.EvName.EQUIP_SPLIT_FINISH);
}
};
t.prototype.isInCD = function() {
return 0 != this.sqlitTime && this.sqlitTime + 864e5 * h.getItem(411, "constant").Date > n.TimeMgr.getSTimestamp();
};
t.prototype.getRemainTime = function() {
var t = o.EquipSplitModel.sqlitTime + 864e5 * h.getItem(411, "constant").Date;
return Math.floor((t - n.TimeMgr.getSTimestamp()) / 1e3);
};
t.prototype.getCountdownText = function(t) {
var e = Math.floor(t / 3600), o = Math.floor(t % 3600 / 60), i = Math.floor(t % 3600 % 60), s = (e > 9 ? e : "0" + e) + ":" + (o > 9 ? o : "0" + o) + ":" + (i > 9 ? i : "0" + i);
return u.getText(9677) + s;
};
return t;
}();
o.EquipSplitModel = new d();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/mgrs/TimeMgr": void 0,
"../../scripts/models/InhertEquipModel": void 0,
"../../scripts/models/InventoryModel": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0
} ],