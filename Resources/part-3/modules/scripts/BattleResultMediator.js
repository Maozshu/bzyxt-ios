BattleResultMediator: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f45e9CTUelHGIbfTwGqwyDN", "BattleResultMediator");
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.BattleResultMediator = void 0;
var a = t("../../../gameconfigs/CFMgr"), s = t("../../../gameconfigs/LangMgr"), l = t("../../../gameconfigs/AppData"), c = t("../../../core/ui/mgrs/PopUpMgr"), p = t("../../../mgrs/BundleMgr"), h = t("../../../models/InventoryModel"), u = t("../../uicomponents/Alert"), f = t("../../../models/vos/RoleBaseInfo"), d = t("../../../models/NpcDeadModel"), g = t("../../../models/AdModel"), m = t("../../../core/events/MessageCenter"), y = t("../../../utils/EvName"), v = t("../../../models/vos/PlayerInfo"), _ = t("../../../models/ChiefDiscipleModel"), S = t("../../../mgrs/GSceneMgr"), M = t("../../../models/PackageModel"), I = t("../../../utils/EqUtils"), E = t("../../../mgrs/LayerMgr"), T = t("../../../models/BattleModel"), b = t("../../uicomponents/Screenshot"), C = t("../../../models/CopyFightModel"), A = t("../../../models/BytedanceModel"), k = t("../../../models/RoleOtherInfo"), N = t("../../uicomponents/UIComponent"), R = cc._decorator, D = R.ccclass, P = R.property, O = function(e) {
n(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.title = null;
t.description = null;
t.btRound = null;
t.dmgPercent = null;
t.opponentName = null;
t.dmgLabel = null;
t.sprite = null;
t.winNode = null;
t.failNode = null;
t.winNode2 = null;
t.fleeNode = null;
t.noRwdNode = null;
t.noRwdNode2 = null;
t.noRwdNodeFail = null;
t.loseTip = null;
t.rewardContainer = null;
t.showOff = null;
t.winNodeBtn = null;
t.winNodeBtn2 = null;
t.winNodeBtn3 = null;
t.failNodeBtn1 = null;
t.failNodeBtn2 = null;
t.shareVideoBtn1 = null;
t.shareVideoBtn2 = null;
t.shareVideoBtn3 = null;
t.npcID = 0;
t.win = !1;
t.esc = !1;
t.result = null;
t.resolve = null;
t.spriteFrame = null;
return t;
}
o.prototype.onLoad = function() {
var o = this;
e.prototype.onLoad.call(this);
A.ByteDanceModel.gameVideoStop();
this.opponentName = this.getPathByNode("Bg/opp").getComponent(cc.Label);
this.node.once(cc.Node.EventType.TOUCH_END, function(t) {
t.stopPropagation();
m.MessageCenter.dispatch(y.EvName.FIGHT_OVER_BACK_EVENT, {
win: o.win,
npcID: o.npcID,
esc: o.esc
});
c.PopUpMgr.removePopUp(o.node);
o.resolve && o.resolve({
win: o.win,
esc: o.esc,
target: o.result.target,
npcID: o.npcID
});
}, this);
this.winNodeBtn = this.winNode.getChildByName("buttons").getChildByName("button");
this.winNodeBtn2 = this.winNode2.getChildByName("buttons").getChildByName("button");
this.winNodeBtn3 = this.winNode.getChildByName("buttons").getChildByName("button3");
this.failNodeBtn1 = this.failNode.getChildByName("buttons").getChildByName("button1");
this.failNodeBtn2 = this.failNode.getChildByName("buttons").getChildByName("button2");
this.shareVideoBtn1 = this.winNode.getChildByName("buttons").getChildByName("sharebtn");
this.shareVideoBtn2 = this.winNode2.getChildByName("buttons").getChildByName("sharebtn");
this.shareVideoBtn3 = this.failNode.getChildByName("buttons").getChildByName("sharebtn");
var i = this.showOff.getChildByName("sprite");
l.lang == l.L_EN && this.setSpriteFrame(i, "ui/home/logo_en");
var n = this;
Promise.resolve().then(function() {
return t("../../../models/RoleOtherInfo");
}).then(function(t) {
if (cc.sys.platform == cc.sys.BYTEDANCE_GAME) {
n.winNodeBtn3.active = !1;
n.failNodeBtn2.active = !1;
} else {
var e = t.RoleOtherInfo.getShareBtnState();
n.winNodeBtn3.active = e;
n.failNodeBtn2.active = e;
}
});
};
o.prototype.addEventListeners = function() {
m.MessageCenter.on(y.EvName.SHOW_GAME_VIDEO_BTN, this.onshowGameVideoCallBack, this);
m.MessageCenter.on(y.EvName.SHARE_REWRAD_EVENT, this.onShareCallBack, this);
m.MessageCenter.on(y.EvName.SHARE_SUCCESS_EVENT, this.onShareSuccessCallBack, this);
};
o.prototype.removeEventListeners = function() {
m.MessageCenter.off(y.EvName.SHOW_GAME_VIDEO_BTN, this.onshowGameVideoCallBack, this);
m.MessageCenter.off(y.EvName.SHARE_REWRAD_EVENT, this.onShareCallBack, this);
m.MessageCenter.off(y.EvName.SHARE_SUCCESS_EVENT, this.onShareSuccessCallBack, this);
};
o.prototype.setResult = function(t) {
this.result = t;
t.npcID && (this.npcID = t.npcID);
this.btRound.string = t.data[2] + 1;
var e = t.data[1];
this.dmgPercent.string = e + "%";
this.opponentName.string = t.npcID ? t.data[3] : k.RoleOtherInfo.changeInputWordStr(t.data[3]);
this.win = Boolean(t.data[0]);
this.esc = Boolean(t.esc);
var o = null;
if (this.win) {
var i = a.getResultItem(e);
o = "ui/BattleResult/br_" + (1 != v.playerInfo.entity.sex ? i.Man.toString() : i.Women.toString());
this.title.string = s.getText(10751).replace(/\[e\]/g, s.getText(i.Description));
this.description.string = s.getText(i.Evaluate);
this.dmgLabel.string = s.getText(10835);
this.judgeFightToKill();
} else if (this.esc) {
this.winNode2.active = this.winNode.active = !1;
this.description.string = s.getText(7337);
o = "ui/BattleResult/flee_lose";
this.fleeNode.active = !0;
this.title.node.active = !1;
} else {
this.winNode2.active = this.winNode.active = !1;
this.failNode.active = !0;
this.noRwdNodeFail.active = !0;
o = "ui/BattleResult/br_" + (1 != v.playerInfo.entity.sex ? "4" : "8");
this.title.string = s.getText(10772);
this.description.string = s.getText(10771);
this.dmgLabel.string = s.getText(10841);
this.loseTip.active = !0;
this.noRwdNode.active = !0;
2 == S.GSceneMgr.mode && (this.failNodeBtn1.active = !1);
}
this.win || m.MessageCenter.dispatch(y.EvName.PARTNER_EVENT, 2);
var n = this, r = cc.assetManager.getBundle("common_s");
cc.sys.platform == cc.sys.BYTEDANCE_GAME && r && r.getInfoWithPath(o + "", cc.Texture2D) || (r = p.default.common);
r.load(o + "", cc.SpriteFrame, function(t, e) {
e.addRef();
n.spriteFrame = e;
cc.isValid(n.node, !0) ? n.sprite.spriteFrame = e : e.decRef();
});
};
o.prototype.setElitSingleResult = function(t) {
this.result = t;
t.npcID && (this.npcID = t.npcID);
var e = a.getItem(t.npcID, "npc");
this.btRound.string = t.rounds + 1;
var o = t.dmgPct;
this.dmgPercent.string = o + "%";
this.opponentName.string = s.getText(e.NpcName);
this.win = Boolean(t.win);
t.hasOwnProperty("esc") && (this.esc = Boolean(t.esc));
var i = null;
if (this.win) {
var n = a.getResultItem(o);
i = "ui/BattleResult/br_" + (1 != v.playerInfo.entity.sex ? n.Man.toString() : n.Women.toString());
this.title.string = s.getText(10751).replace(/\[e\]/g, s.getText(n.Description));
this.description.string = s.getText(n.Evaluate);
this.dmgLabel.string = s.getText(10835);
} else if (this.esc) {
this.winNode2.active = this.winNode.active = !1;
i = "ui/BattleResult/flee_lose";
this.description.string = s.getText(7337);
this.fleeNode.active = !0;
this.title.node.active = !1;
} else {
this.winNode2.active = this.winNode.active = !1;
this.failNode.active = !0;
i = "ui/BattleResult/br_" + (1 != v.playerInfo.entity.sex ? "4" : "8");
this.title.string = s.getText(10772);
this.description.string = s.getText(10771);
this.dmgLabel.string = s.getText(10841);
this.loseTip.active = !0;
this.noRwdNode.active = !0;
this.failNodeBtn2.active = !1;
}
this.winNodeBtn.active = !1;
this.winNodeBtn3.active = !1;
var r = this;
p.default.common.load(i + "", cc.SpriteFrame, function(t, e) {
e.addRef();
r.spriteFrame = e;
cc.isValid(r.node, !0) ? r.sprite.spriteFrame = e : e.decRef();
});
};
o.prototype.setRewards = function(t) {
var e = t.rewards, o = t.equips, i = t.materias;
if (e) for (var n in e) {
var r = a.getItem(n, "item");
(S = (y = new cc.Node()).addComponent(cc.Label)).fontSize = 25;
S.lineHeight = 30;
S.string = s.getText(r.Name) + " x" + e[n];
S.node.color = cc.color(M.PackageModel.getItemLabelColor(r));
this.rewardContainer.addChild(y);
}
if (o) for (var l in o) {
var c = h.InventoryModel.parseEq(parseInt(l), o[l]), p = I.EqUtils.equipChangeNormalEq(l, c), u = a.getItem(c.itemID, "item"), f = s.getText(u.Name);
f += h.InventoryModel.getEqQuality(c.numAttr);
(S = (y = new cc.Node()).addComponent(cc.Label)).fontSize = 25;
S.lineHeight = 30;
S.node.color = cc.color(M.PackageModel.getItemLabelColor(p));
S.string = s.getText(f) + " x" + c.num;
this.rewardContainer.addChild(y);
}
if (i) for (var d = h.InventoryModel.crystalDic, g = 0; g < i.length; g++) {
var m = d[i[g]];
if (m) {
var y, v = a.getItem(m.itemId, "item").quality, _ = a.getItem(v, "quality_color").color, S = (y = new cc.Node()).addComponent(cc.Label);
y.color = cc.color(_);
S.fontSize = 25;
S.lineHeight = 30;
S.string = h.InventoryModel.getCrystalName(i[g]);
this.rewardContainer.addChild(y);
}
}
};
o.prototype.judgeFightToKill = function() {
var t = a.getItem(this.npcID, "npc");
1189 == this.npcID || 1190 == this.npcID || 1191 == this.npcID || 1192 == this.npcID || t && 1 == t.nokill || _.ChiefDiscipleModel.firstRoleData.hasOwnProperty("id") && this.result.bID == _.ChiefDiscipleModel.firstRoleData.id || t && (107 == t.Type || 108 == t.Type || 109 == t.Type || 110 == t.Type) || 15619 == this.npcID || 15691 == this.npcID ? this.winNodeBtn.active = this.winNodeBtn2.active = !1 : this.winNodeBtn.active = this.winNodeBtn2.active = !0;
};
o.prototype.onAgainClick = function() {};
o.prototype.onKillNpc = function() {
var t = this;
if (this.win) {
var e = a.getConstByID("43");
e > v.playerInfo.entity.exp ? u.default.show(s.getText("861").replace(/\[1\]/, e)) : p.default.prefabs.load("checkNpc/DeadNpc", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
c.PopUpMgr.addPopUp(i, E.LayerMgr.topLayer, 1, !0);
var n = {
str: s.getText("838"),
str1: s.getText("332"),
str2: s.getText("333"),
str3: s.getText("837"),
callBack: t.onAttackKill.bind(t)
};
i.addComponent("FightToKillUI").setData(n);
});
f.RoleBaseInfo.fightKillState = 0;
}
};
o.prototype.onShowOff = function() {
this.winNode2.active = this.winNode.active = !1;
this.failNode.active = !1;
this.showOff.active = !0;
};
o.prototype.onShareUIEvent = function() {
cc.sys.platform == cc.sys.WECHAT_GAME ? g.AdModel.share(null, null, this.win ? 1 : 2) : g.AdModel.shareRewardFunc();
};
o.prototype.onStrongClick = function() {
this.win || p.default.prefabs.load("network/settingUI/RaidersGameUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
c.PopUpMgr.addPopUp(o, E.LayerMgr.topLayer, 1, !0);
});
};
o.prototype.onAttackKill = function() {
c.PopUpMgr.removePopUp(this.node);
T.BattleModel.fightObj.showbubble = !1;
if (this.resolve) {
this.resolve({
win: this.win,
esc: this.esc,
target: this.result.target
});
this.resolve = null;
}
d.NpcDeadModel.reqKillOfNpc([ this.npcID ], 1);
};
o.prototype.onShareGameVideoCallBack = function() {
var t = this, e = this;
p.default.prefabs.load("ShareRewardUI", cc.Prefab, function(o, i) {
var n = cc.instantiate(i);
c.PopUpMgr.addPopUp(n, E.LayerMgr.topLayer, 1, !1);
n.addComponent("ShareAdReward").setRewardData(3, function() {
A.ByteDanceModel.gameVideoShare(function() {
m.MessageCenter.dispatch(y.EvName.FIGHT_OVER_BACK_EVENT, {
win: e.win,
npcID: e.npcID,
esc: e.esc
});
c.PopUpMgr.removePopUp(e.node);
t.resolve && t.resolve({
win: e.win,
esc: e.esc,
target: e.result.target
});
});
}, 0);
});
};
o.prototype.onShareSuccessCallBack = function() {
m.MessageCenter.off(y.EvName.SHARE_SUCCESS_EVENT, this.onShareSuccessCallBack, this);
c.PopUpMgr.removePopUp(this.node);
if (this.resolve) {
this.resolve({
win: this.win,
esc: this.esc,
target: this.result.target
});
this.resolve = null;
}
};
o.prototype.onshowGameVideoCallBack = function() {
var e = this;
if (A.ByteDanceModel.isGameVideoShare()) Promise.resolve().then(function() {
return t("../../../models/RoleOtherInfo");
}).then(function(t) {
var o = t.RoleOtherInfo.getShareBtnState();
e.shareVideoBtn1.active = o;
e.shareVideoBtn2.active = o;
e.shareVideoBtn3.active = o;
e.winNodeBtn3.active = !1;
e.failNodeBtn2.active = !1;
}); else {
this.shareVideoBtn1.active = !1;
this.shareVideoBtn2.active = !1;
this.shareVideoBtn3.active = !1;
this.winNodeBtn3.active = !1;
this.failNodeBtn2.active = !1;
}
};
o.prototype.onShareCallBack = function(t, e) {
if (!g.AdModel.yybShareAutoReward()) {
cc.sys.isNative && b.Screenshot.createrScreenShots(function(t) {
g.AdModel.share(t, e);
});
g.AdModel.iosShareRewardTW();
}
};
o.prototype.onDestroy = function() {
e.prototype.onDestroy.call(this);
this.spriteFrame && this.spriteFrame.decRef();
A.ByteDanceModel.gameVideoClear();
p.default.prefabs.release("BattleResultUI/normalBattle", cc.Prefab);
C.CopyFightModel.showOtherRewardItem();
};
r([ P(cc.Label) ], o.prototype, "title", void 0);
r([ P(cc.Label) ], o.prototype, "description", void 0);
r([ P(cc.Label) ], o.prototype, "btRound", void 0);
r([ P(cc.Label) ], o.prototype, "dmgPercent", void 0);
r([ P(cc.Label) ], o.prototype, "opponentName", void 0);
r([ P(cc.Label) ], o.prototype, "dmgLabel", void 0);
r([ P(cc.Sprite) ], o.prototype, "sprite", void 0);
r([ P(cc.Node) ], o.prototype, "winNode", void 0);
r([ P(cc.Node) ], o.prototype, "failNode", void 0);
r([ P(cc.Node) ], o.prototype, "winNode2", void 0);
r([ P(cc.Node) ], o.prototype, "fleeNode", void 0);
r([ P(cc.Node) ], o.prototype, "noRwdNode", void 0);
r([ P(cc.Node) ], o.prototype, "noRwdNode2", void 0);
r([ P(cc.Node) ], o.prototype, "noRwdNodeFail", void 0);
r([ P(cc.Node) ], o.prototype, "loseTip", void 0);
r([ P(cc.Node) ], o.prototype, "rewardContainer", void 0);
r([ P(cc.Node) ], o.prototype, "showOff", void 0);
return r([ D ], o);
}(N.UIComponent);
o.BattleResultMediator = O;
cc._RF.pop();
}, {
"../../../core/events/MessageCenter": "MessageCenter",
"../../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../../gameconfigs/AppData": "AppData",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../mgrs/BundleMgr": "BundleMgr",
"../../../mgrs/GSceneMgr": "GSceneMgr",
"../../../mgrs/LayerMgr": "LayerMgr",
"../../../models/AdModel": "AdModel",
"../../../models/BattleModel": "BattleModel",
"../../../models/BytedanceModel": "BytedanceModel",
"../../../models/ChiefDiscipleModel": "ChiefDiscipleModel",
"../../../models/CopyFightModel": "CopyFightModel",
"../../../models/InventoryModel": "InventoryModel",
"../../../models/NpcDeadModel": "NpcDeadModel",
"../../../models/PackageModel": "PackageModel",
"../../../models/RoleOtherInfo": "RoleOtherInfo",
"../../../models/vos/PlayerInfo": "PlayerInfo",
"../../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../../utils/EqUtils": "EqUtils",
"../../../utils/EvName": "EvName",
"../../uicomponents/Alert": "Alert",
"../../uicomponents/Screenshot": "Screenshot",
"../../uicomponents/UIComponent": "UIComponent"
} ],