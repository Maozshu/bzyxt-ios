OneUnloadModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8cc05/m6SpAHoWwqMC5a/+w", "OneUnloadModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.OneUnloadModel = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../gameconfigs/LangMgr"), r = t("../battlesystem/Equipment"), a = t("../core/events/MessageCenter"), s = t("../net/HttpConst"), l = t("./InhertEquipModel"), c = t("./InventoryModel"), p = t("./UserModel"), h = t("./vos/RoleBaseInfo"), u = t("../net/NetMgr"), f = t("../gui/uicomponents/Alert"), d = t("./TowerModel"), g = t("../utils/EqUtils"), m = t("./TaskSystemMgr"), y = function() {
function t() {}
t.prototype.init = function() {
a.MessageCenter.on(s.HttpConst.UNLOADING_EQUIP_EVENT, function(t, e) {
if (1 == e.eRet) for (var o in h.RoleBaseInfo.equipments) if (parseInt(o) < 8) {
p.UserModel.entity.putOffEquipment(parseInt(o));
1 == parseInt(o) && c.InventoryModel.freshEquipWeap(1, 0);
}
}, this);
a.MessageCenter.on(s.HttpConst.WEAR_EQUIPMENT_ALL, function(t, e) {
if (1 == e.eRet) {
var o = e.equipments;
for (var i in o) {
p.UserModel.entity.putOffEquipment(parseInt(i));
if (o[i]) {
var n = c.InventoryModel.getEquipmentInfo(o[i]);
if (n) {
var a = {
id: n.id,
type: n.type,
itemID: n.itemID,
attrs: n.attrs,
numAttr: n.numAttr,
crystalIds: n.crystalIds
}, s = l.InhertEquipModel.allInhertEquips, h = s.hasOwnProperty(n.id) ? s[n.id] : 0;
p.UserModel.entity.putOnEquipment(new r(a, h), parseInt(i));
1 == Number(i) && c.InventoryModel.freshEquipWeap(Number(i), a.id);
}
}
}
}
}, this);
};
t.prototype.reqUnLoadEquip = function() {
var t = {}, e = h.RoleBaseInfo.equipments;
for (var o in e) if (parseInt(o) < 8) {
var i = p.UserModel.entity.getEquipment(o);
if (i) {
t[o] = i.id;
p.UserModel.entity.putOffEquipment(parseInt(o));
h.RoleBaseInfo.putOnEquipment(parseInt(o), null);
} else t[o] = null;
}
var n = JSON.stringify(t);
cc.sys.localStorage.setItem(h.RoleBaseInfo.roleID + "unLoadEquip", n);
var r = p.UserModel.entity, a = {
hp: r.hp.remaining,
hplmt: r.hp.limit,
mp: r.mp.remaining
};
u.NetMgr.http.sendRequest(s.HttpConst.UNLOADING_EQUIP_EVENT, a);
};
t.prototype.reqPutonAllEquip = function() {
f.default.show(n.getText(this.getSaveEquipState() ? 3330 : 3329));
var t = p.UserModel.entity, e = {
equipments: this.checkPutEquipsData(),
hp: t.hp.remaining,
hplmt: t.hp.limit,
mp: t.mp.remaining
};
u.NetMgr.http.sendRequest(s.HttpConst.WEAR_EQUIPMENT_ALL, e);
};
t.prototype.checkPutEquipsData = function() {
var t = h.RoleBaseInfo.roleID, e = cc.sys.localStorage.getItem(t + "unLoadEquip"), o = JSON.parse(e);
for (var n in o) if (o[n] && !this.judgeIsWearEquip(o[n])) o[n] = null; else if (o[n]) {
var a = c.InventoryModel.getEquipmentInfo(o[n]);
if (a) {
var s = {
id: a.id,
type: a.type,
itemID: a.itemID,
attrs: a.attrs,
numAttr: a.numAttr,
crystalIds: a.crystalIds
}, u = i.getItem(a.itemID, "item");
p.UserModel.entity.putOffEquipment(u.EquipType);
var f = l.InhertEquipModel.allInhertEquips, d = f.hasOwnProperty(a.id) ? f[a.id] : 0;
h.RoleBaseInfo.putOnEquipment(parseInt(n), o[n]);
p.UserModel.entity.putOnEquipment(new r(s, d), u.EquipType);
}
}
return o;
};
t.prototype.getSaveEquipState = function() {
var t = h.RoleBaseInfo.equipments, e = !1;
for (var o in t) {
var i = this.checkSaveEquipId(o);
if (i > 0 && !this.judgeIsWearEquip(i)) {
e = !0;
break;
}
}
return e;
};
t.prototype.checkSaveEquipId = function(t) {
var e = h.RoleBaseInfo.roleID, o = 0;
if (cc.sys.localStorage.getItem(e + "unLoadEquip")) {
var i = cc.sys.localStorage.getItem(e + "unLoadEquip"), n = JSON.parse(i);
n[t] && (o = parseInt(n[t]));
}
return o;
};
t.prototype.getCurEquipsData = function(t) {
var e, o = h.RoleBaseInfo.roleID;
if (!cc.sys.localStorage.getItem(o + "unLoadEquip")) return null;
var i = cc.sys.localStorage.getItem(o + "unLoadEquip"), n = JSON.parse(i);
if (!n[t]) return null;
e = n[t];
var r = c.InventoryModel.equipmentDic, a = d.TowerModel.getTowerEquipMap();
if (r.hasOwnProperty(e)) {
var s = c.InventoryModel.getEquipmentInfo(e);
if (s && m.default.judgeUseEquipCondition(s)) return g.EqUtils.equipChangeNormalEq(e, r[e]);
} else if (a.hasOwnProperty(e)) {
var l = c.InventoryModel.getEquipmentInfo(e);
if (l && m.default.judgeUseEquipCondition(l)) return d.TowerModel.towerCurEquipObj(e, a[e]);
}
return null;
};
t.prototype.judgeIsWearEquip = function(t) {
var e = c.InventoryModel.equipmentDic, o = d.TowerModel.getTowerEquipMap(), i = c.InventoryModel.getEquipmentInfo(t);
return !!(e.hasOwnProperty(t) && i && m.default.judgeUseEquipCondition(i)) || !!(o.hasOwnProperty(t) && i && m.default.judgeUseEquipCondition(i));
};
t.prototype.destroy = function() {
var t = h.RoleBaseInfo.roleID;
cc.sys.localStorage.removeItem(t + "unLoadEquip");
};
return t;
}();
o.OneUnloadModel = new y();
cc._RF.pop();
}, {
"../battlesystem/Equipment": "Equipment",
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EqUtils": "EqUtils",
"./InhertEquipModel": "InhertEquipModel",
"./InventoryModel": "InventoryModel",
"./TaskSystemMgr": "TaskSystemMgr",
"./TowerModel": "TowerModel",
"./UserModel": "UserModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],