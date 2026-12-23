TeamCopyResultUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5537e8k/etPDZtoKhtOgQ3I", "TeamCopyResultUI");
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
o.TeamCopyResultUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../../scripts/models/CopyFightModel"), p = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../../scripts/models/WorldChatModel"), d = t("../../../../scripts/core/events/MessageCenter"), u = t("../../../../scripts/utils/EvName"), g = t("../../../../scripts/gui/uicomponents/Alert"), f = t("../../../../scripts/utils/EqUtils"), m = cc._decorator, v = m.ccclass, y = m.property, I = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.deadImgAy = [];
e.standImgAy = [];
e.rewardText = [];
e.countNum = 0;
e.battleData = {};
e.listView = null;
e.bossImg = null;
e.itemRenderNode = null;
e.closeBtn = null;
e.loadBar = null;
e.bossName = null;
e.bossNodeAy = [];
e.txtResult = null;
e.nameTxt = null;
e.rewardData = [];
e.listDataArr = {};
e.resolve = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = 0; e < this.rewardText.length; e++) this.rewardText[e] = this.getPathByNode("Bg/resultNode/winNode/GETItem/sprite/item" + (e + 1)).getComponent(cc.Label);
this.loadBar.getComponent(cc.ProgressBar).totalLength = this.loadBar.getComponent(cc.ProgressBar).node.width;
};
e.prototype.start = function() {
d.MessageCenter.dispatch(u.EvName.CLOSE_TEAM_CHAT_UI, !0);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
l.CopyFightModel.showOtherRewardItem();
};
e.prototype.update = function(t) {
if (!this.closeBtn.active) {
var e = l.CopyFightModel.cdCount;
this.countNum += t;
if (this.countNum <= e) this.loadBar.getComponent(cc.ProgressBar).progress = this.countNum / e; else {
this.loadBar.active = !1;
this.closeBtn.active = !0;
}
}
};
e.prototype.setResult = function(t) {
void 0 === t && (t = []);
this.rewardData = t;
this.showResultRewardItemUI();
this.showRollRewardUI();
this.loadBar.active = 0 == l.CopyFightModel.rewardState;
this.closeBtn.active = 1 == l.CopyFightModel.rewardState;
};
e.prototype.setResultData = function(t) {
this.battleData = t;
this.masterDeadUI();
};
e.prototype.showResultRewardItemUI = function() {
for (var t = this.rewardData, e = 0; e < t.length; e++) {
var o = c.getItem(t[e].ItemID, "item");
e < this.rewardText.length && (this.rewardText[e].string = a.getText(o.Name) + " *" + t[e].ItemCount);
}
};
e.prototype.showRollRewardUI = function() {
var t = l.CopyFightModel.rollRewardItem;
this.listView.removeAllChildren();
for (var e in t) {
var o = cc.instantiate(this.itemRenderNode);
o.active = !0;
this.listView.addChild(o);
o.getComponent("TeamRewardRender").setShowUI(t[e]);
var i = t[e].rollInfo;
this.listDataArr[i.ItemID] = o;
}
};
e.prototype.masterDeadUI = function() {
var t = [], e = [], o = this.battleData.players;
for (var i in o) o[i].dead ? t.push(o[i]) : e.push(o[i]);
this.showResultUI(t, e);
};
e.prototype.showResultUI = function(t, e) {
void 0 === t && (t = []);
void 0 === e && (e = []);
for (var o = 0; o < t.length; o++) this.setSpriteFrame(this.deadImgAy[o], "ui/BattleResult/FUBENwin/copy_fall_0" + Math.floor(o + 1).toString());
for (var i = 0; i < e.length; i++) {
var s = e[i].sex > 0 ? "woman" : "man";
this.setSpriteFrame(this.standImgAy[i], "ui/BattleResult/FUBENwin/copy_" + s + "_0" + Math.floor(i + 1).toString());
}
var n = c.getItem(this.battleData.npcID, "settlement");
if (2 == n.type) {
this.bossImg.active = !1;
this.showSpecialFailPic(this.battleData.formationId);
} else {
var r = "copy_victory_" + n.boss;
if (1 == n.type) {
r = "copy_victory_" + n.boss + "_0_png";
var l = n.parameter, p = this.battleData.restrictedItems;
for (var h in p) if (l.indexOf(parseInt(h)) >= 0) {
r = "copy_victory_" + n.boss + "_1_png";
this.bossImg.x += 200;
break;
}
}
this.bossImg.active = !0;
this.setSpriteFrame(this.bossImg, "ui/BattleResult/FUBENwin/" + r);
}
var d = c.getItem(this.battleData.npcID, "npc");
this.bossName.string = a.getText(d.NpcName);
};
e.prototype.showSpecialFailPic = function(t) {
if (0 != t) {
for (var e = [], o = c.getItem(t, "fightarray").array_a, i = 0; i < o.length; i++) o[i] > 0 && e.push(o[i]);
for (var s = 0; s < 5; s++) {
var n = 13022 + Number(s);
e.indexOf(n) >= 0 ? this.bossNodeAy[s].active = !0 : this.bossNodeAy[s].active = !1;
}
}
};
e.prototype.openChatFunc = function() {
h.WorldChatModel.fightChatUI();
};
e.prototype.bossHurt = function() {
l.CopyFightModel.openBossHurtUI(this.bossName.string);
};
e.prototype.closeCallBack = function() {
this.resolve && this.resolve({
win: this.battleData.win,
npcID: this.battleData.mainNpc
});
p.PopUpMgr.removePopUp(this.node);
};
e.prototype.rollRewardCallBack = function() {
this.showRollRewardUI();
};
e.prototype.rollEndCallBack = function() {
this.closeBtn.active = !0;
this.loadBar.active = !1;
};
e.prototype.updateRollCallBack = function(t, e) {
for (var o = 0; o < e.length; o++) this.listDataArr.hasOwnProperty(e[o].ItemID) && this.listDataArr[e[o].ItemID].getComponent("TeamRewardRender").updateRoleRoll(e[o].RoleRollValueList);
};
e.prototype.addEventListeners = function() {
d.MessageCenter.on(u.EvName.ROLL_REWARD_SHOW_EVENT, this.rollRewardCallBack, this);
d.MessageCenter.on(u.EvName.ROLL_CLOSE_EVENT, this.rollEndCallBack, this);
d.MessageCenter.on(u.EvName.ROLL_UPDATA_EVENT, this.updateRollCallBack, this);
};
e.prototype.removeEventListeners = function() {
d.MessageCenter.off(u.EvName.ROLL_REWARD_SHOW_EVENT, this.rollRewardCallBack, this);
d.MessageCenter.off(u.EvName.ROLL_CLOSE_EVENT, this.rollEndCallBack, this);
d.MessageCenter.off(u.EvName.ROLL_UPDATA_EVENT, this.updateRollCallBack, this);
};
e.prototype.onClickCheckReward = function(t, e) {
var o = this.rewardData[parseInt(e)];
o && o.uId && g.default.showRich(f.EqUtils.getMateriaDesByUID(o.uId));
};
n([ y(cc.Node) ], e.prototype, "deadImgAy", void 0);
n([ y(cc.Node) ], e.prototype, "standImgAy", void 0);
n([ y(cc.Label) ], e.prototype, "rewardText", void 0);
n([ y(cc.Node) ], e.prototype, "listView", void 0);
n([ y(cc.Node) ], e.prototype, "bossImg", void 0);
n([ y(cc.Node) ], e.prototype, "itemRenderNode", void 0);
n([ y(cc.Node) ], e.prototype, "closeBtn", void 0);
n([ y(cc.Node) ], e.prototype, "loadBar", void 0);
n([ y(cc.Label) ], e.prototype, "bossName", void 0);
n([ y(cc.Node) ], e.prototype, "bossNodeAy", void 0);
return n([ v ], e);
}(r.UIComponent);
o.TeamCopyResultUI = I;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/CopyFightModel": void 0,
"../../../../scripts/models/WorldChatModel": void 0,
"../../../../scripts/utils/EqUtils": void 0,
"../../../../scripts/utils/EvName": void 0
} ],