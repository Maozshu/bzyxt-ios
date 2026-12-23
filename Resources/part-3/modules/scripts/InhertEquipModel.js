InhertEquipModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "64193hfUDNE+qgQ3l0NH+Xl", "InhertEquipModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.InhertEquipModel = void 0;
var i = t("../gameconfigs/LangMgr"), n = t("../gameconfigs/CFMgr"), r = t("../core/events/MessageCenter"), a = t("../net/HttpConst"), s = t("../utils/EvName"), l = t("../mgrs/StoryDialogMgr"), c = t("../gui/uicomponents/Alert"), p = t("./InventoryModel"), h = t("../utils/EqUtils"), u = function() {
function e() {
this.allInhertEquips = {};
this.selectEquipData = {};
this.inhertEquipData = {};
}
e.prototype.init = function() {
this.allInhertEquips = {};
this.selectEquipData = {};
this.inhertEquipData = {};
var e = this;
r.MessageCenter.on(a.HttpConst.EQUIP_INHERIT, function(o, n) {
if (1 == n.eRet) {
var a = n.equip;
e.allInhertEquips[a[0]] = a[1];
r.MessageCenter.dispatch(s.EvName.SELECT_INHERT_EQUIP_EVENT);
if (!e.isNullMap(n.rewardArray) || !e.isNullMap(n.equipObj)) {
l.default.addShowRewardUI1(n.rewardArray, 0, n.equipObj);
return;
}
c.default.show(i.getText("3768"));
} else 3 == n.eRet ? c.default.show(i.getText(535), [ {
flag: 0,
name: i.getText(10839)
}, {
flag: 1,
name: i.getText(10840)
} ], function(e) {
0 == e && Promise.resolve().then(function() {
return t("./StoreModel");
}).then(function(t) {
t.StoreModel.reqStoreList();
});
}, "", !1) : 6 == n.eRet ? c.default.show(i.getText(3859)) : 8 == n.eRet ? cc.log("未获得锁定装备数据") : 9 == n.eRet && cc.log("锁定装备不能传承");
}, this);
};
e.prototype.setInhertEquip = function(t) {
if (t) {
this.allInhertEquips = {};
for (var e in t) this.allInhertEquips[e] = t[e][0];
}
};
e.prototype.reqInhertEquip = function(e) {
if (this.selectEquipData.hasOwnProperty("uID")) if (this.inhertEquipData.hasOwnProperty("uID")) {
var o = n.getItem(this.selectEquipData.itemId, "item"), r = n.getItem(this.inhertEquipData.itemId, "item"), s = Math.max(parseInt(o.equiplevel), parseInt(r.equiplevel)), l = n.getEquipPayData(s), p = l.item, h = n.getItem(p[0], "item"), u = l.item1, f = n.getItem(u[0], "item"), d = 1;
0 == e && (d = 2);
var g = i.getText(3762);
g = (g = (g = 1 == d ? g.replace(/\[1\]/, this.getNeedCostItemNum(p[1]).toString() + i.getText(h.Name)) : g.replace(/\[1\]/, this.getNeedCostItemNum(u[1]).toString() + i.getText(f.Name))).replace(/\[2\]/, this.getEquipOrItemName(this.selectEquipData))).replace(/\[3\]/, this.getEquipOrItemName(this.inhertEquipData));
var m = this;
c.default.show(g, [ {
flag: 0,
name: i.getText(332)
}, {
flag: 1,
name: i.getText(333)
} ], function(e) {
if (0 == e) {
var o = [ m.selectEquipData.uID, m.inhertEquipData.uID ];
Promise.resolve().then(function() {
return t("../net/NetMgr");
}).then(function(t) {
t.NetMgr.http.sendReqWithMask(a.HttpConst.EQUIP_INHERIT, {
idArr: o,
type: d
});
});
}
}, "", !1);
} else c.default.show(i.getText(3862)); else c.default.show(i.getText(3861));
};
e.prototype.getEquipOrItemName = function(t) {
var e = n.getItem(t.itemId, "item"), o = "";
e || t.hasOwnProperty("itemId");
if (2 == e.Type) o = i.getText(e.Name); else if (1 == e.Type) if (this.allInhertEquips.hasOwnProperty(t.uID)) {
var r = this.allInhertEquips[t.uID], a = n.getItem(r, "item");
o = i.getText(a.Name);
o = (o += p.InventoryModel.getEqQuality(t.numAttr)) + "[" + i.getText(e.name_add) + "]";
} else {
o = i.getText(e.Name);
o += p.InventoryModel.getEqQuality(t.numAttr);
}
return o;
};
e.prototype.getInhertEquipName = function(t) {
var e = n.getItem(t.itemId, "item"), o = "";
if (this.allInhertEquips.hasOwnProperty(this.selectEquipData.uID)) {
var r = this.allInhertEquips[this.selectEquipData.uID], a = n.getItem(r, "item");
o = i.getText(a.Name);
} else {
var s = this.selectEquipData.itemId, l = n.getItem(s, "item");
o = i.getText(l.Name);
}
return (o += p.InventoryModel.getEqQuality(t.numAttr)) + "[" + i.getText(e.name_add) + "]";
};
e.prototype.getSelectEquipsData = function() {
var t = [], e = p.InventoryModel.equipmentDic;
for (var o in e) {
var i = h.EqUtils.equipChangeNormalEq(o, e[o]), r = n.getItem(i.itemId, "item");
!h.EqUtils.equipNum(i.uID) || !this.allInhertEquips.hasOwnProperty(o) && 1 != r.fuse && 3 != r.fuse || h.EqUtils.isDemonedEquip(i) || t.push(i);
}
return t;
};
e.prototype.getInhertEquipData = function() {
var t = n.getItem(this.selectEquipData.itemId, "item"), e = t.EquipType, o = t.WeaponType, i = this.selectEquipData.uID, r = [], a = p.InventoryModel.equipmentDic;
for (var s in a) {
var l = h.EqUtils.equipChangeNormalEq(s, a[s]), c = n.getItem(l.itemId, "item");
h.EqUtils.equipNum(l.uID) > 0 && l.numAttr > 0 && c.EquipType == e && c.WeaponType == o && !p.InventoryModel.checkEquipLocked(l.uID) && !h.EqUtils.isDemonedEquip(l) && (this.allInhertEquips.hasOwnProperty(s) || 2 == c.fuse || 3 == c.fuse) && i != l.uID && r.push(l);
}
return r;
};
e.prototype.setSelectEquipsData = function(t) {
this.selectEquipData = t;
};
e.prototype.setInhertEquipData = function(t) {
this.inhertEquipData = t;
};
e.prototype.getEquipData = function(t) {
return this.allInhertEquips.hasOwnProperty(t.id) ? n.getItem(this.allInhertEquips[t.id], "item") : n.getItem(t.itemID, "item");
};
e.prototype.getNeedCostItemNum = function(t) {
var e;
(e = this.allInhertEquips.hasOwnProperty(this.selectEquipData.uID) ? n.getItem(this.allInhertEquips[this.selectEquipData.uID], "item") : n.getItem(this.selectEquipData.itemId, "item")).Effect > 0 && e.BuffSet > 0 && (t *= 2);
return t;
};
e.prototype.updateInhertEquipData = function(t, e) {
this.allInhertEquips.hasOwnProperty(e) && (t.length > 0 ? this.allInhertEquips[e] = t[1] : delete this.allInhertEquips[e]);
};
e.prototype.deleteInhertEquipData = function(t) {
delete this.allInhertEquips[t];
};
e.prototype.destroy = function() {
this.allInhertEquips = {};
this.selectEquipData = {};
this.inhertEquipData = {};
};
e.prototype.isNullMap = function(t) {
var e = !0;
for (var o in t) {
e = !1;
break;
}
return e;
};
return e;
}();
o.InhertEquipModel = new u();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EqUtils": "EqUtils",
"../utils/EvName": "EvName",
"./InventoryModel": "InventoryModel",
"./StoreModel": "StoreModel"
} ],