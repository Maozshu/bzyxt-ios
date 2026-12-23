TrickAchievementUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0662b4Px0lF7oHQiIcvsBSD", "TrickAchievementUI");
var i, s = this && this.__extends || (i = function(t, e) {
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
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.TrickAchievementUI = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/models/UserModel"), h = t("../../../../scripts/mgrs/LayerMgr"), u = t("../../../model3/TrickLotteryModel"), d = t("../../../../scripts/models/RoleOtherInfo"), g = t("../../../../scripts/mgrs/BundleMgr"), m = t("../../../../scripts/core/events/MessageCenter"), f = t("../../../../scripts/utils/EvName"), y = cc._decorator, v = y.ccclass, _ = y.property, M = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btnClose = null;
e.nameLabel = null;
e.playerNode = null;
e.btnTurn = null;
e.roleNode = null;
e.layout = null;
e.item = null;
e.target = null;
e.btnGet = null;
e.getLabel = null;
e.getMask = null;
e.btnReturn = null;
e.skillId = 0;
e.prefabMap = {
bd: "skillGrasp",
prefab: "prefabs/TrickLottery/TrickAchievementUI"
};
e.hairId = 0;
e.clothId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.nameLabel = this.getPathByNode("bg/frame/name").getComponent(cc.Label);
this.target = this.getPathByNode("bg/target").getComponent(cc.Label);
this.getLabel = this.getPathByNode("bg/btnGet/bg/getLabel").getComponent(cc.Label);
this.skillId = this.data[1];
this.setReward();
this.addButtonListen(this.btnClose, this, this.onClickClose);
this.addButtonListen(this.btnTurn, this, this.onClickTurn);
this.addButtonListen(this.btnGet, this, this.onClickGet);
this.addButtonListen(this.btnReturn, this, this.onClickReturn);
var e = c.getItem(this.clothId, "item");
this.nameLabel.string = p.getText(e.Name);
this.setPlayerNode();
this.setRoleNode();
this.loadItems();
this.setTargetStr();
this.setBtnGet();
this.btnReturn.active = "TrickShowTrickUI" != this.data[0];
};
e.prototype.addEventListeners = function() {
m.MessageCenter.on(f.EvName.GET_TRICK_ACHIEVEMENT_REWARD, this.onGetReward, this);
};
e.prototype.removeEventListeners = function() {
m.MessageCenter.off(f.EvName.GET_TRICK_ACHIEVEMENT_REWARD, this.onGetReward, this);
};
e.prototype.onGetReward = function() {
this.setBtnGet();
};
e.prototype.onClickGet = function() {
u.TrickLotteryModel.getReward(this.skillId);
};
e.prototype.onClickReturn = function() {
var t = this;
cc.assetManager.getBundle("skillGrasp").load("prefabs/TrickLottery/TrickRateUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.getComponent("TrickRateUI").setData(t.skillId);
r.PopUpMgr.addPopUp(i, h.LayerMgr.popUpLayer);
});
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.setBtnGet = function() {
var t = 0, e = u.TrickLotteryModel.getAchievementStatus(this.skillId);
switch (e) {
case 0:
t = 7894;
break;

case 1:
t = 593;
break;

case 2:
t = 791;
}
this.getLabel.string = p.getText(t);
this.getMask.active = 0 == e || 2 == e;
};
e.prototype.setTargetStr = function() {
var t = p.getText(6000808), e = c.getItem(this.skillId, "skill");
t = (t = t.replace(/\[1\]/g, p.getText(e.Name))).replace(/\[2\]/g, u.TrickLotteryModel.getAchievementTrickNum(this.skillId).toString());
this.target.string = t;
};
e.prototype.loadItems = function() {
for (var t = this.rewardStr.split("|"), e = 0; e < t.length; e++) {
var o = cc.instantiate(this.item), i = t[e].split(",");
this.refreshItem(o, i);
this.layout.addChild(o);
}
};
e.prototype.refreshItem = function(t, e) {
var o = this, i = e[0], s = t.getChildByName("bg");
this.setSpriteFrameName(s.getChildByName("icon"), "precious", "precious" + i, function() {
o.addButtonListen(s, o, function() {
g.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.getComponent("CheckItem").showDetail(n, s.getChildByName("icon").getComponent(cc.Sprite).spriteFrame);
r.PopUpMgr.addPopUp(o, h.LayerMgr.popUpLayer, 1, !0);
});
});
}, cc.assetManager.getBundle("store"));
s.getChildByName("num").getComponent(cc.Label).string = e[1];
var n = c.getItem(i, "item");
t.getChildByName("name").getComponent(cc.Label).string = p.getText(n.Name);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
e.prototype.setPlayerNode = function() {
var t = l.UserModel.getUIPlayerAvatar(), e = t.getComponent("PlayerAvatar"), o = d.RoleOtherInfo.getRoleCoatBaseData();
o.coat = this.clothId;
o.fashi = this.hairId;
e.refreshLook(o);
this.playerNode.addChild(t);
};
e.prototype.setRoleNode = function() {
var t = this;
g.default.prefabs.load("home/RoleDressUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.addComponent("TrickRoleDressUI").setTrickData(t.hairId, t.clothId);
t.roleNode.addChild(i);
});
};
e.prototype.onClickTurn = function() {
var t = this.playerNode.getComponentInChildren("PlayerAvatar");
"stand_F" == t.animation ? t.setAnimation("stand_B") : t.setAnimation("stand_F");
};
e.prototype.setReward = function() {
var t = c.getTable("skill_quality")[this.skillId][3];
this.rewardStr = t.collection_reward;
var e = t.show_reward.split(",");
this.hairId = parseInt(e[0]);
this.clothId = parseInt(e[1]);
};
e.prototype.onClickClose = function() {
r.PopUpMgr.removePopUp(this.node);
};
n([ _(cc.Node) ], e.prototype, "btnClose", void 0);
n([ _(cc.Node) ], e.prototype, "playerNode", void 0);
n([ _(cc.Node) ], e.prototype, "btnTurn", void 0);
n([ _(cc.Node) ], e.prototype, "roleNode", void 0);
n([ _(cc.Node) ], e.prototype, "layout", void 0);
n([ _(cc.Node) ], e.prototype, "item", void 0);
n([ _(cc.Node) ], e.prototype, "btnGet", void 0);
n([ _(cc.Node) ], e.prototype, "getMask", void 0);
n([ _(cc.Node) ], e.prototype, "btnReturn", void 0);
return n([ v ], e);
}(a.UIComponent);
o.TrickAchievementUI = M;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/UserModel": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/TrickLotteryModel": "TrickLotteryModel"
} ],