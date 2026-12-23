DemonModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "440799DZrNLNqO0T+k8Biuu", "DemonModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.DemonModel = void 0;
var i = t("../../scripts/gameconfigs/CFMgr"), s = t("../../scripts/gameconfigs/LangMgr"), n = t("../../scripts/core/events/MessageCenter"), r = t("../../scripts/net/NetMgr"), a = t("../../scripts/utils/EvName"), c = t("../../scripts/models/InventoryModel"), p = t("../../scripts/utils/EqUtils"), l = t("./AchievementModel"), h = t("../utils3/EvName3"), u = t("../net3/HttpConst3"), d = t("../../scripts/mgrs/StoryDialogMgr"), g = function() {
function t() {
this.nowCrystalIds = [ 0 ];
this.previousCrystalIds = [ 0 ];
this.showNeedAttrs = [];
}
t.prototype.init = function() {
n.MessageCenter.on(u.HttpConst3.EQUIP_PUNCH, this.onEquipPunch, this);
n.MessageCenter.on(u.HttpConst3.GEM_INLAY, this.onGemInlay, this);
n.MessageCenter.on(u.HttpConst3.MATERIA_FUSION, function(t, e) {
if (1 == e.eRet) {
var o = e.gemId[0];
c.InventoryModel.updateFusionGruanteeArr(e.bd);
c.InventoryModel.crystalDic[o].num <= 1 && c.InventoryModel.signNewItems([ o ], 3);
n.MessageCenter.dispatch(h.EvName3.MATERIA_FUSION_ENDED, parseInt(o));
} else {
n.MessageCenter.dispatch(h.EvName3.MATERIA_FUSION_ENDED, 0);
cc.log({
0: "失败",
2: "参数不合法",
3: "参数中有不存在的魔晶ID",
4: "没有符合的融合ID"
}[e.eRet]);
}
}, this);
n.MessageCenter.on(u.HttpConst3.MATERIA_LOCK, function(t, e) {
if (1 == e.eRet) {
var o = e.gemId;
o && o.length > 0 && c.InventoryModel.setItemChecked(o, 3);
n.MessageCenter.dispatch(a.EvName.REFRESH_LOCK_ARRAY);
}
}, this);
n.MessageCenter.on(u.HttpConst3.EQUIP_PUNCH_DISA, function(t, e) {
if (1 == e.eRet) {
l.AchievementModel.showReward(e);
n.MessageCenter.dispatch(h.EvName3.EQUIP_RESTORE_FINISH);
} else {
var o = {
2: "装备在身上穿戴无法拆解",
3: "锁定装备",
4: "装备不存在",
5: "不是魔化装备",
6: "金条不足",
7: "银两不足",
8: "道具不足"
};
o[e.eRet] && cc.error(o[e.eRet]);
}
}, this);
n.MessageCenter.on(u.HttpConst3.GEM_CHOOSE_BOX_REWARD, function(t, e) {
if (1 == e.eRet) {
c.InventoryModel.updateFusionGruanteeArr(e.bd);
d.default.addShowRewardUI1(e.cData);
var o = [];
for (var i in e.cData) o.push({
itemId: parseInt(i),
numbers: e.cData[i]
});
n.MessageCenter.dispatch(a.EvName.REWARD_ITEM, o);
n.MessageCenter.dispatch(a.EvName.USE_NEW_ITEM_EVENT, e);
}
}, this);
};
t.prototype.reqEquipRestore = function(t) {
r.NetMgr.http.sendRequest(u.HttpConst3.EQUIP_PUNCH_DISA, {
id: t
});
};
t.prototype.reqMateriaLock = function(t) {
r.NetMgr.http.sendReqWithMask(u.HttpConst3.MATERIA_LOCK, {
id: t
});
};
t.prototype.reqMateriaFusion = function(t) {
r.NetMgr.http.sendRequest(u.HttpConst3.MATERIA_FUSION, {
ids: t
});
};
t.prototype.reqGemChooseBoxReward = function(t, e) {
r.NetMgr.http.sendRequest(u.HttpConst3.GEM_CHOOSE_BOX_REWARD, {
itemID: t,
cData: e
});
};
t.prototype.gemInlay = function() {
r.NetMgr.http.sendRequest(u.HttpConst3.GEM_INLAY, {
equipId: parseInt(this.equipInfo.uID),
ids: this.nowCrystalIds
});
};
t.prototype.onGemInlay = function(t, e) {
if (1 == e.eRet) {
this.resetUIData();
var o = c.InventoryModel.equipmentDic[this.equipInfo.uID].crystalIds;
this.equipInfo.crystalIds = o;
this.setUIData(this.equipInfo);
for (var i = c.InventoryModel.crystalDic, s = 0; s < o.length; s++) {
var r = i[o[s]];
r && r.num - r.inlayEquipIds.length <= 0 && c.InventoryModel.setItemChecked([ o[s] ], 3);
}
n.MessageCenter.dispatch(h.EvName3.GEM_INLAY_FINISH);
n.MessageCenter.dispatch(a.EvName.UPDATE_ITEM_DES);
} else {
var p = {
2: "参数不合法",
3: "参数中有不存在的魔晶id",
4: "金条不足",
5: "镶嵌的装备不存在",
6: "装备没有魔化，不能镶嵌魔晶",
7: "镶嵌魔晶数量大于可镶嵌数量",
8: "银两不足",
9: "装备在身上穿戴无法镶嵌",
10: "镶嵌魔晶类型不对"
};
p[e.eRet] && cc.error(p[e.eRet]);
}
};
t.prototype.equipPunch = function(t) {
r.NetMgr.http.sendRequest(u.HttpConst3.EQUIP_PUNCH, {
id: t
});
};
t.prototype.onEquipPunch = function(t, e) {
if (1 == e.eRet) {
l.AchievementModel.showReward(e);
n.MessageCenter.dispatch(h.EvName3.EQUIP_PUNCH_FINISH);
}
};
t.prototype.setUIData = function(t) {
this.equipInfo = t;
this.previousCrystalIds = c.InventoryModel.getEquipCrystalsCopy(this.equipInfo);
this.nowCrystalIds = c.InventoryModel.getEquipCrystalsCopy(this.equipInfo);
};
t.prototype.resetUIData = function() {
this.showNeedAttrs = [];
};
t.prototype.getCanDemonEquipsData = function() {
var t = [], e = c.InventoryModel.equipmentDic;
for (var o in e) {
var s = p.EqUtils.equipChangeNormalEq(o, e[o]), n = p.EqUtils.getEquipItemId(s), r = i.getItem(n, "equip_punch");
p.EqUtils.equipNum(s.uID) && r && !p.EqUtils.isDemonedEquip(s) && t.push(s);
}
return t;
};
t.prototype.getDemonEquipsData = function() {
var t = [], e = c.InventoryModel.equipmentDic;
for (var o in e) {
var i = p.EqUtils.equipChangeNormalEq(o, e[o]);
p.EqUtils.equipNum(i.uID) && i.crystalIds && t.push(i);
}
return t;
};
t.prototype.getCrystalColor = function(t) {
if (0 == t) return cc.color(0, 0, 0);
var e = this.getCrystalQuality(t), o = i.getItem(e, "quality_color").color;
return cc.color(o);
};
t.prototype.setCrystalNameNode = function(t, e) {
if (t && t.node) {
t.string = c.InventoryModel.getCrystalName(e);
t.node.color = this.getCrystalColor(e);
}
};
t.prototype.getCrystalNum = function(t) {
var e = 0, o = c.InventoryModel.crystalDic[t];
o && (e += o.num);
return e;
};
t.prototype.getCrystalRemainNum = function(t) {
var e = 0, o = c.InventoryModel.crystalDic[t];
o && (e += o.num - o.inlayEquipIds.length);
return e;
};
t.prototype.getCrystalItemId = function(t) {
return c.InventoryModel.crystalDic[t].itemId;
};
t.prototype.getCrystalQuality = function(t) {
return i.getItem(c.InventoryModel.crystalDic[t].itemId, "item").quality;
};
t.prototype.getCrystalType = function(t) {
var e = i.getItem(c.InventoryModel.crystalDic[t].itemId, "item");
return i.getItem(e.Data1, "gemgenerate").type;
};
t.prototype.getCrystalGenerateId = function(t) {
return i.getItem(c.InventoryModel.crystalDic[t].itemId, "item").Data1;
};
t.prototype.getCrystalPriceCf = function(t) {
var e = i.getItem(c.InventoryModel.crystalDic[t].itemId, "item"), o = i.getTable("gemsprice"), s = null;
for (var n in o) if (o[n].quality == e.quality) {
s = o[n];
break;
}
return s;
};
t.prototype.getCrystalAttrMap = function(t) {
var e = c.InventoryModel.crystalDic[t].attrMap;
return p.EqUtils.chaosAttrSplit(e);
};
t.prototype.getCrystalAttrOrSkillDes = function(t) {
var e = "", o = c.InventoryModel.crystalDic[t];
if (o.attrMap) {
for (var n = i.getItem(o.itemId, "item"), r = p.EqUtils.chaosAttrSplit(o.attrMap), a = Object.keys(r), l = i.getItem(n.Data1, "gemgenerate").attribute1.split("|"), h = [], u = 0; u < l.length; u++) h.push(l[u].split(",")[0]);
h = p.EqUtils.chaosAttrSplit2(h);
e = "<color=#7f00a4>" + s.getText(6016063);
for (u = 0; u < h.length; u++) {
var d = a.indexOf(h[u]);
if (d >= 0) {
e += p.EqUtils.getAttrute(h[u], r[h[u]]);
a.splice(d, 1);
}
}
e += "</color>\n" + s.getText(6016064);
for (u = 0; u < a.length; u++) e += p.EqUtils.getAttrute(a[u], r[a[u]]);
}
if (o.skillId) {
var g = i.getItem(o.skillId, "skill");
e = e + s.getText(g.Name) + "\n";
}
return e;
};
t.prototype.getCrystalDes = function(t) {
var e = i.getItem(c.InventoryModel.crystalDic[t].itemId, "item"), o = s.getText(e.Description) + "\n", n = c.InventoryModel.crystalDic[t];
if (n.attrMap) {
for (var r = p.EqUtils.chaosAttrSplit(n.attrMap), a = Object.keys(r), l = i.getItem(e.Data1, "gemgenerate").attribute1.split("|"), h = [], u = 0; u < l.length; u++) h.push(l[u].split(",")[0]);
h = p.EqUtils.chaosAttrSplit2(h);
o += "<color=#7f00a4>" + s.getText(6016063);
for (u = 0; u < h.length; u++) {
var d = a.indexOf(h[u]);
if (d >= 0) {
o += p.EqUtils.getAttrute(h[u], r[h[u]]);
a.splice(d, 1);
}
}
o += "</color>\n" + s.getText(6016064);
for (u = 0; u < a.length; u++) o += p.EqUtils.getAttrute(a[u], r[a[u]]);
}
if (n.skillId) {
var g = i.getItem(n.skillId, "skill");
o = o + s.getText(g.Name) + "\n";
}
return o;
};
t.prototype.isOtherEquipInlayed = function(t, e) {
var o = !1, i = c.InventoryModel.crystalDic[e];
if (i.inlayEquipIds.length > 0) for (var s = 0; s < i.inlayEquipIds.length; s++) if (i.inlayEquipIds[s] != t) {
o = !0;
break;
}
return o;
};
return t;
}();
o.DemonModel = new g();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/models/InventoryModel": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EqUtils": void 0,
"../../scripts/utils/EvName": void 0,
"../net3/HttpConst3": "HttpConst3",
"../utils3/EvName3": "EvName3",
"./AchievementModel": "AchievementModel"
} ],