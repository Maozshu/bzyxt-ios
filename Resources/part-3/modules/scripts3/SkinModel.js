SkinModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b44edi8kx5GPpqPRpX8/LBB", "SkinModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SkinModel = void 0;
var i = t("../../scripts/core/ui/mgrs/PopUpMgr"), s = t("../../scripts/mgrs/BundleMgr"), n = t("../../scripts/gameconfigs/CFMgr"), r = t("../../scripts/core/events/MessageCenter"), a = t("../../scripts/net/HttpConst"), c = t("../../scripts/net/NetMgr"), p = t("../../scripts/utils/EvName"), l = t("../../scripts/mgrs/StoryDialogMgr"), h = t("../../scripts/models/vos/RoleBaseInfo"), u = t("../../scripts/models/SkillTable"), d = t("../../scripts/models/RoleOtherInfo"), g = t("../../scripts/mgrs/LayerMgr"), m = t("../../scripts/gui/uicomponents/Alert"), f = t("../../scripts/gameconfigs/LangMgr"), y = function() {
function t() {
this.activeEndTime = 0;
this.activeShopIdArr = [];
this.maxBuyNum = 1;
this.goodsData = [];
this.refreshCost = 0;
this.freeTime = 0;
}
t.prototype.init = function() {
r.MessageCenter.on(a.HttpConst.GET_SKILL_SKIN_SHOP, this.onGetShopData, this);
r.MessageCenter.on(a.HttpConst.REFRESH_SKILL_SKIN_SHOP, this.onRefreshShop, this);
r.MessageCenter.on(a.HttpConst.BUY_SKILL_SKIN_SHOP, this.onBuy, this);
r.MessageCenter.on(a.HttpConst.EQUIP_SKILL_SKIN, this.onEquip, this);
r.MessageCenter.on(a.HttpConst.REMOVE_SKILL_SKIN, this.onRemove, this);
r.MessageCenter.on(a.HttpConst.GET_SKILL_SKIN_ACTIVE_SHOP, this.onGetActiveShopData, this);
r.MessageCenter.on(a.HttpConst.BUY_SKILL_SKIN_ACTIVE_SHOP, this.onBuyActiveShop, this);
};
t.prototype.buySingleActiveShop = function(t) {
c.NetMgr.http.sendRequest(a.HttpConst.BUY_SKILL_SKIN_ACTIVE_SHOP, {
id: t
});
};
t.prototype.buyAllActiveShop = function() {
c.NetMgr.http.sendRequest(a.HttpConst.BUY_SKILL_SKIN_ACTIVE_SHOP, {
bId: this.activeShopIdArr[0]
});
};
t.prototype.onBuyActiveShop = function(t, e) {
if (1 == e.eRet) {
e.rewardSkillSkin && this.setSkin(e.rewardSkillSkin);
this.showRewardSkin(e.rewardSkillSkin);
r.MessageCenter.dispatch(p.EvName.SKIN_ACTIVE_SHOP_BUY);
} else if (2 == e.eRet) m.default.show(f.getText(6003145)); else if (9 == e.eRet) {
m.default.show(f.getText(6003145));
o.SkinModel.getActiveShopData();
}
};
t.prototype.getActiveShopData = function() {
c.NetMgr.http.sendRequest(a.HttpConst.GET_SKILL_SKIN_ACTIVE_SHOP);
};
t.prototype.onGetActiveShopData = function(t, e) {
if (1 == e.eRet) {
this.activeEndTime = e.endTime;
this.activeShopIdArr = e.shopDatas;
r.MessageCenter.dispatch(p.EvName.GET_SKIN_ACTIVE_DATA, e);
}
};
t.prototype.remove = function(t) {
c.NetMgr.http.sendRequest(a.HttpConst.REMOVE_SKILL_SKIN, {
skillId: t
});
};
t.prototype.onRemove = function(t, e) {
if (1 == e.eRet) {
for (var o in e.skillSkinWeap) h.RoleBaseInfo.skillSkinData.weapToSkinData[o] && delete h.RoleBaseInfo.skillSkinData.weapToSkinData[o];
r.MessageCenter.dispatch(p.EvName.SKIN_REMOVE);
}
};
t.prototype.equip = function(t, e) {
c.NetMgr.http.sendRequest(a.HttpConst.EQUIP_SKILL_SKIN, {
skillId: t,
id: e
});
};
t.prototype.onEquip = function(t, e) {
if (1 == e.eRet) {
for (var o in e.skillSkinWeap) h.RoleBaseInfo.skillSkinData.weapToSkinData[o] = e.skillSkinWeap[o];
r.MessageCenter.dispatch(p.EvName.SKIN_EQUIP);
}
};
t.prototype.buy = function(t) {
c.NetMgr.http.sendRequest(a.HttpConst.BUY_SKILL_SKIN_SHOP, {
id: t
});
};
t.prototype.showRewardSkin = function(t) {
var e = {};
for (var o in t) e[n.getItem(parseInt(o), "skillskin").name.toString()] = t[o];
l.default.addShowRewardUI1(null, null, {}, e);
};
t.prototype.setSkin = function(t) {
for (var e in t) h.RoleBaseInfo.skillSkinData.skinData[e] = t[e];
};
t.prototype.onBuy = function(t, e) {
if (1 == e.eRet) {
this.setGoodsData(e.shopData.ds);
e.rewardSkillSkin && this.setSkin(e.rewardSkillSkin);
e.rewardArray && l.default.addShowRewardUI1(e.rewardArray);
e.rewardSkillSkin && this.showRewardSkin(e.rewardSkillSkin);
r.MessageCenter.dispatch(p.EvName.SKIN_SHOP_BUY);
}
};
t.prototype.refreshShop = function() {
c.NetMgr.http.sendRequest(a.HttpConst.REFRESH_SKILL_SKIN_SHOP);
};
t.prototype.onRefreshShop = function(t, e) {
if (1 == e.eRet) {
this.setGoodsData(e.shopData.ds);
this.refreshCost = e.shopData.price;
this.freeTime = e.shopData.freeTime;
r.MessageCenter.dispatch(p.EvName.SKIN_SHOP_REFRESH);
}
};
t.prototype.getShopData = function() {
c.NetMgr.http.sendRequest(a.HttpConst.GET_SKILL_SKIN_SHOP);
};
t.prototype.setGoodsData = function(t) {
var e = [];
for (var o in t) e.push({
id: parseInt(o),
buyNum: t[o]
});
this.goodsData = e;
};
t.prototype.onGetShopData = function(t, e) {
if (1 == e.eRet) {
this.setGoodsData(e.shopData.ds);
this.refreshCost = e.shopData.price;
this.freeTime = e.shopData.freeTime;
this.showShop();
}
};
t.prototype.showShop = function() {
s.default.prefabs.load("shopUI/SkinShopUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
i.PopUpMgr.addPopUp(o);
});
};
t.prototype.getIllustrateCf = function(t) {
var e = n.illustraSkill1;
return e.hasOwnProperty(t) ? e[t] : null;
};
t.prototype.getSkillOrBigSkillIllustrateCf = function(t) {
var e = n.getTable("illustartion");
for (var o in e) if (e[o].skillid == t || e[o].bigskill.includes(t)) return e[o];
return null;
};
t.prototype.setIllustratePic = function(t, e, i) {
var s = o.SkinModel.getSkillOrBigSkillIllustrateCf(e), n = cc.assetManager.getBundle("common_s"), r = {
2: "qinggong",
3: "neigong",
4: "quanjiao",
5: "dao",
6: "gun",
7: "jian",
8: "bian",
9: "anqi"
}[s.type] + "/" + s.picture;
cc.sys.platform == cc.sys.BYTEDANCE_GAME && n && n.getInfoWithPath("illustrate/" + r, cc.Texture2D) ? r = "illustrate/" + r : n = cc.assetManager.getBundle("illustrate");
i.setSpriteFrame(t, r, !0, null, n);
};
t.prototype.getIllPicPath = function(t) {
3 == n.getItem(t, "skill").Type1 && (t = n.bigSkill[t]);
var e = o.SkinModel.getIllustrateCf(t);
return {
2: "qinggong",
3: "neigong",
4: "quanjiao",
5: "dao",
6: "gun",
7: "jian",
8: "bian",
9: "anqi"
}[e.type] + "/" + e.picture;
};
t.prototype.showChangeSkinAnimation = function(t) {
this.showSkinAnimation(t, !0);
};
t.prototype.showSkinAnimation = function(t, e) {
void 0 === e && (e = !1);
var o = n.getItem(t, "skillskin"), i = n.bigSkill[o.skill];
this.showAnimation([ this.getIllustrateCf(i), o.skill, t, e ]);
};
t.prototype.showAnimation = function(t) {
s.default.prefabs.load("skillsUI/skinView/SkinAnimationUI", cc.Prefab, function(e, o) {
var s = cc.instantiate(o);
s.getComponent("SkinAnimationUI").setData(t);
i.PopUpMgr.addPopUp(s, g.LayerMgr.popUpLayer, i.Modal.Transparent);
});
};
t.prototype.showSkillAnimation = function(t) {
this.showAnimation([ this.getIllustrateCf(t), t ]);
};
t.prototype.showBigSkillAnimation = function(t) {
this.showAnimation([ this.getIllustrateCf(n.bigSkill[t]), t ]);
};
t.prototype.isHaveSkin = function(t) {
return !!h.RoleBaseInfo.skillSkinData.skinData[t];
};
t.prototype.isInUseSkin = function(t) {
var e = n.getItem(t, "skillskin"), o = h.RoleBaseInfo.skillSkinData.weapToSkinData;
return !(!o[e.skill.toString()] || o[e.skill.toString()] != t);
};
t.prototype.isSkillHaveSkin = function(t) {
var e = n.getTable("skillskin"), o = !1;
for (var i in e) if (e[i].skill == t && this.isHaveSkin(parseInt(i))) {
o = !0;
break;
}
return o;
};
t.prototype.showView = function(t) {
void 0 === t && (t = 0);
s.default.prefabs.load("skillsUI/skinView/SkinViewUI", cc.Prefab, function(e, o) {
var s = cc.instantiate(o);
s.getComponent("SkinViewUI").setData(t);
i.PopUpMgr.addPopUp(s);
});
};
t.prototype.showActiveAllBuy = function() {
s.default.prefabs.load("activeUI/skinActiveShop/SkinActiveAllBuyUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
i.PopUpMgr.addPopUp(o, g.LayerMgr.popUpLayer, i.Modal.Translucent, !0);
});
};
t.prototype.isActiveCanBuy = function() {
return u.SkillTable.getMyRoleArtLv() > n.getConstByID(543) || d.RoleOtherInfo.reBirthTime > 1;
};
return t;
}();
o.SkinModel = new y();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/BundleMgr": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/models/RoleOtherInfo": void 0,
"../../scripts/models/SkillTable": void 0,
"../../scripts/models/vos/RoleBaseInfo": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0
} ],