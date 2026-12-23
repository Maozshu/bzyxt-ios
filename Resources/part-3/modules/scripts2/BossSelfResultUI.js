BossSelfResultUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bb56bijXZ9Lbajk6DIZMwJD", "BossSelfResultUI");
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
o.BossSelfResultUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../../scripts/models/CopyFightModel"), p = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../../scripts/models/WorldChatModel"), d = t("../../../../scripts/core/events/MessageCenter"), u = t("../../../../scripts/utils/EvName"), g = cc._decorator, f = g.ccclass, m = g.property, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.deadImgAy = [];
e.standImgAy = [];
e.bossNodeAy = [];
e.roundTxt = null;
e.nameTxt = null;
e.bossnameTxt = null;
e.hurtLabel = null;
e.listView = null;
e.bossImg = null;
e.itemRender = null;
e.battleData = {};
e.fightReward = {};
e.resolve = null;
return e;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
this.node.once(cc.Node.EventType.TOUCH_END, function(t) {
t.stopPropagation();
e.resolve && e.resolve({
win: e.battleData.win,
npcID: e.battleData.mainNpc
});
p.PopUpMgr.removePopUp(e.node);
}, this);
this.getPathByNode("Bg/labelTitle").getComponent(cc.Label).string = a.getText(10751).replace(/\[e\]/g, a.getText(10752));
};
e.prototype.start = function() {
d.MessageCenter.dispatch(u.EvName.CLOSE_TEAM_CHAT_UI, !0);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
l.CopyFightModel.showOtherRewardItem();
};
e.prototype.setResultData = function(t, e) {
void 0 === e && (e = []);
this.battleData = t;
var o = c.getItem(this.battleData.npcID, "npc");
this.nameTxt.string = a.getText(o.NpcName);
this.roundTxt.string = this.battleData.rounds;
this.hurtLabel.string = this.battleData.dmgPct + "%";
this.bossnameTxt.string = a.getText(o.NpcName);
this.showRollRewardUI();
};
e.prototype.showRollRewardUI = function() {
var t = [], e = [], o = this.battleData.players;
for (var i in o) o[i].dead ? t.push(o[i]) : e.push(o[i]);
this.showResultUI(t, e);
};
e.prototype.showRewardUI = function(t) {
for (var e = Math.ceil(t.length / 2), o = 0; o < e; o++) {
var i = cc.instantiate(this.itemRender);
i.active = !0;
this.listView.addChild(i);
i.addComponent("BossRewardRender").setData(o, t);
}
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
if (2 == n.type) this.showSpecialFailPic(this.battleData.formationId); else {
var r = "copy_victory_" + n.boss;
if (1 == n.type) {
r = "copy_victory_" + n.boss + "_0";
var a = n.parameter, l = this.battleData.restrictedItems;
for (var p in l) if (a.indexOf(parseInt(p)) >= 0) {
r = "copy_victory_" + n.boss + "_1";
this.bossImg.x += 200;
break;
}
}
this.bossImg.active = !0;
this.setSpriteFrame(this.bossImg, "ui/BattleResult/FUBENwin/" + r);
}
};
e.prototype.showSpecialFailPic = function(t) {
if (0 != t) {
var e = [], o = c.getItem(t, "fightarray");
if (o) {
for (var i = o.array_a, s = 0; s < i.length; s++) i[s] > 0 && e.push(i[s]);
for (var n = 0; n < 5; n++) {
var r = 13022 + Number(n);
e.indexOf(r) >= 0 ? this.bossNodeAy[n].active = !0 : this.bossNodeAy[n].active = !1;
}
} else cc.log("阵型ID = " + t);
}
};
e.prototype.onOpenHurtCallBack = function() {
l.CopyFightModel.openBossHurtUI(this.nameTxt.string);
};
e.prototype.onOpenChatCallBack = function() {
h.WorldChatModel.fightChatUI();
};
n([ m(cc.Node) ], e.prototype, "deadImgAy", void 0);
n([ m(cc.Node) ], e.prototype, "standImgAy", void 0);
n([ m(cc.Node) ], e.prototype, "bossNodeAy", void 0);
n([ m(cc.Label) ], e.prototype, "roundTxt", void 0);
n([ m(cc.Label) ], e.prototype, "nameTxt", void 0);
n([ m(cc.Label) ], e.prototype, "bossnameTxt", void 0);
n([ m(cc.Label) ], e.prototype, "hurtLabel", void 0);
n([ m(cc.Node) ], e.prototype, "listView", void 0);
n([ m(cc.Node) ], e.prototype, "bossImg", void 0);
n([ m(cc.Node) ], e.prototype, "itemRender", void 0);
return n([ f ], e);
}(r.UIComponent);
o.BossSelfResultUI = v;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/CopyFightModel": void 0,
"../../../../scripts/models/WorldChatModel": void 0,
"../../../../scripts/utils/EvName": void 0
} ],