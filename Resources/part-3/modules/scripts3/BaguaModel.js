BaguaModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e787aLnMMhA0qFAbpiZzNtC", "BaguaModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.BaguaModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/models/CopyFightModel"), n = t("../../scripts/net/Net"), r = t("../net3/HttpConst3"), a = t("../utils3/EvName3"), c = t("../../scripts/gameconfigs/LangMgr"), p = t("../../scripts/mgrs/BundleMgr"), l = t("../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../scripts/mgrs/LayerMgr"), u = t("../../scripts/gameconfigs/CFMgr"), d = t("../../scripts/net/HttpConst"), g = t("../../scripts/models/vos/RoleBaseInfo"), m = t("../../scripts/gui/uicomponents/Alert"), f = function() {
function t() {
this.id = 0;
this.mapId = 0;
this.gearId = 0;
this.status = [];
}
t.prototype.init = function() {
i.MessageCenter.on(r.HttpConst3.STC_EightDiagramsActivateNotify, this.onActive, this);
};
t.prototype.setData = function(t) {
for (var e in t) {
this.id = parseInt(e);
this.mapId = t[e].mapId;
this.gearId = t[e].gearId;
this.status = [];
for (var o = t[e].eightDiagramsNpcArr, i = 0; i < o.length; i++) this.status.push(o[i].status);
}
};
t.prototype.onActive = function(t, e) {
this.status[e.formationIdx] = e.status;
var o = 1 == e.status ? 6013584 : 6013585;
s.CopyFightModel.addTanMu(c.getText(o));
if (1 == e.status) {
i.MessageCenter.dispatch(a.EvName3.ACTIVE_BAGUA, e.formationIdx);
if (this.isActive() && e.roleId == g.RoleBaseInfo.roleID) {
s.CopyFightModel.openGearId = this.gearId;
n.Net.sendMsg(d.HttpConst.CTS_OPEN_GEAR_REQ, {
gearId: this.gearId
});
}
} else if (e.roleId == g.RoleBaseInfo.roleID) {
var r = u.getItem(this.gearId, "gear");
m.default.show1(c.getText(r.error));
}
};
t.prototype.active = function(t, e, o) {
n.Net.sendMsg(r.HttpConst3.CTS_EightDiagramsActivateReq, {
id: this.id,
mapId: this.mapId,
formationIdx: t,
itemId: e,
itemCount: o
});
};
t.prototype.isActive = function() {
for (var t = 0; t < this.status.length; t++) if (0 == this.status[t]) return !1;
return !0;
};
t.prototype.getNpcIdByStatus = function(t, e) {
var o = u.getItem(this.id, "eightdiagrams");
return (0 == e ? o.formation : o.formation2)[t];
};
t.prototype.getNpcId = function(t) {
var e = this.status[t];
return this.getNpcIdByStatus(t, e);
};
t.prototype.show = function(t) {
this.isActive() && s.CopyFightModel.levelMap.indexOf(this.gearId) < 0 ? n.Net.sendMsg(d.HttpConst.CTS_OPEN_GEAR_REQ, {
gearId: this.gearId
}) : p.default.prefabs.load("fuben/bagua/BaguaUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.getComponent("BaguaUI").index = t;
l.PopUpMgr.addPopUp(i, h.LayerMgr.popUpLayer, l.Modal.Translucent, !0);
});
};
t.prototype.showChoose = function(t) {
p.default.prefabs.load("fuben/bagua/BaguaChooseUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.getComponent("BaguaChooseUI").setData(t);
l.PopUpMgr.addPopUp(i, h.LayerMgr.popUpLayer, l.Modal.Translucent, !0);
});
};
return t;
}();
o.BaguaModel = new f();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/BundleMgr": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/models/CopyFightModel": void 0,
"../../scripts/models/vos/RoleBaseInfo": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/Net": void 0,
"../net3/HttpConst3": "HttpConst3",
"../utils3/EvName3": "EvName3"
} ],