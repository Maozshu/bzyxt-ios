PackageModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f189csxbpVABLijuloLMMdC", "PackageModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.PackageModel = void 0;
var i = t("../gameconfigs/LangMgr"), n = t("../gameconfigs/CFMgr"), r = t("../gui/uicomponents/Alert"), a = t("../utils/EqUtils"), s = t("./InventoryModel"), l = t("../utils/EvName"), c = t("./InhertEquipModel"), p = t("../core/events/MessageCenter"), h = t("../mgrs/BattleMgr"), u = function() {
function t() {
this.demonColorStr = "9219ca";
}
t.prototype.judgePackageLimit = function() {
var t = this.getMaxPackageNum();
if (this.getPackageNum() >= t) {
r.default.show(i.getText(1066));
return !0;
}
return !1;
};
t.prototype.fightJudgePackageLimit = function(t, e, o) {
var n = this.getMaxPackageNum();
if (this.getPackageNum() >= n) {
r.default.show(i.getText("1067"), [ {
name: i.getText("10839"),
flag: 0
}, {
name: i.getText("10840"),
flag: 1
} ], function(i) {
if (0 == i) {
var n = {
npcSceneID: t,
npcID: e,
npcData: o,
showbubble: !0
};
o.hasOwnProperty("BeforeBattle") && o.BeforeBattle ? p.MessageCenter.dispatch(l.EvName.BATTLE_DIALOG_EVENT, n) : h.BattleMgr.startNpcFight(n);
p.MessageCenter.dispatch(l.EvName.CHECK_NPC_CLOSE_EVENT);
}
});
return !0;
}
return !1;
};
t.prototype.getMaxPackageNum = function() {
return parseInt(n.getConstByID(60));
};
t.prototype.getEquipDemonName = function(t, e) {
var o = n.getItem(a.EqUtils.getEquipItemId(t, e), "equip_punch");
return i.getText(o.des) + "·";
};
t.prototype.getEquipOrItemName = function(t) {
var e = n.getItem(t.itemId, "item"), o = "";
if (!e) {
cc.log("ID为" + t.itemId + "的物品丢失数据");
t.hasOwnProperty("itemId") || cc.log("啊？没有ID的嘛？？？");
}
a.EqUtils.isDemonedEquip(t) && (o += this.getEquipDemonName(t));
if (2 == e.Type || 21 == e.Type) o += i.getText(e.Name); else if (1 == e.Type) if (c.InhertEquipModel.allInhertEquips.hasOwnProperty(t.uID)) {
var r = c.InhertEquipModel.allInhertEquips[t.uID], l = n.getItem(r, "item");
o += i.getText(l.Name);
o += s.InventoryModel.getEqQuality(t.numAttr);
e.name_add && (o = o + "[" + i.getText(e.name_add) + "]");
} else {
o += i.getText(e.Name);
o += s.InventoryModel.getEqQuality(t.numAttr);
} else 25 == e.Type && (o = s.InventoryModel.getCrystalName(t.uID));
return o;
};
t.prototype.judgeEquipIsHightQuality = function(t) {
var e = n.getItem(t.itemId, "item"), o = !1;
1 == e.Type && (c.InhertEquipModel.allInhertEquips.hasOwnProperty(t.uID) ? o = !0 : 0 != parseInt(e.Effect) ? o = !0 : t.numAttr >= 3 && parseInt(e.equiplevel) >= 280 && (o = !0));
return o;
};
t.prototype.getPackageNum = function() {
var t = 0, e = s.InventoryModel.equipmentDic;
for (var o in e) {
var i = a.EqUtils.equipChangeNormalEq(o, e[o]), r = n.getItem(i.itemId, "item");
r && 8 != r.EquipType && 9 != r.EquipType && t++;
}
return t;
};
t.prototype.showEquipName = function(t, e) {
e || (e = {});
var o = a.EqUtils.equipChangeNormalEq(t.id, t), r = n.getItem(o.itemId, "item"), l = "", c = this.getItemLabelColor(o);
a.EqUtils.isDemonedEquip(o) && (l += this.getEquipDemonName(o, e));
if (2 == r.Type || 21 == r.Type) l += i.getText(r.Name); else if (1 == r.Type) if (e.hasOwnProperty(o.uID)) {
var p = e[o.uID][0], h = n.getItem(p, "item");
l += i.getText(h.Name);
l += s.InventoryModel.getEqQuality(o.numAttr);
r.name_add && (l = l + "[" + i.getText(r.name_add) + "]");
} else {
l += i.getText(r.Name);
l += s.InventoryModel.getEqQuality(o.numAttr);
}
return "<color=#" + c + ">" + l + "</color>";
};
t.prototype.judgeTaskPackageLimit = function() {
var t = this.getMaxPackageNum();
this.getPackageNum() >= t && r.default.show(i.getText(1066));
};
t.prototype.getItemLabelColor = function(t) {
var e = "000000", o = n.getItem(t.itemId, "item");
if ([ 1099, 1199, 1299, 1399, 1499, 1599 ].indexOf(parseInt(t.itemId)) >= 0) {
(r = n.getItem(4, "quality_color")) && (e = r.color);
return e;
}
if (o) if (1 == o.Type) {
if (a.EqUtils.isDemonedEquip(t)) return this.demonColorStr;
if (c.InhertEquipModel.allInhertEquips.hasOwnProperty(t.uID)) (r = n.getItem(t.numAttr > 0 ? t.numAttr - 1 : 0, "quality_color")) && (e = r.color); else if (r = n.getItem(t.numAttr > 0 ? t.numAttr - 1 : 0, "quality_color")) e = r.color; else {
var i = n.getItem(t.numAttr > 0 ? t.numAttr - 1 : 0, "quality_color");
i && (e = i.color);
}
} else if (25 == o.Type) (r = n.getItem(o.quality, "quality_color")) && (e = r.color); else {
var r;
(r = n.getItem(o.quality, "quality_color")) && (e = r.color);
}
return e;
};
t.prototype.getItemLabelRGB = function(t) {
var e, o, i, n = this.getItemLabelColor(t);
if (4 === n.length) {
e = parseInt(n.substring(1, 2) + n.substring(1, 2), 16);
o = parseInt(n.substring(2, 3) + n.substring(2, 3), 16);
i = parseInt(n.substring(3) + n.substring(3), 16);
} else {
e = parseInt(n.substring(1, 3), 16);
o = parseInt(n.substring(3, 5), 16);
i = parseInt(n.substring(5), 16);
}
return cc.color(e, o, i);
};
return t;
}();
o.PackageModel = new u();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BattleMgr": "BattleMgr",
"../utils/EqUtils": "EqUtils",
"../utils/EvName": "EvName",
"./InhertEquipModel": "InhertEquipModel",
"./InventoryModel": "InventoryModel"
} ],