MPBattleUIBase: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6114f14HW1PW4nKiZL4Wl40", "MPBattleUIBase");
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
}, a = this && this.__awaiter || function(t, e, o, i) {
return new (o || (o = Promise))(function(n, r) {
function a(t) {
try {
l(i.next(t));
} catch (t) {
r(t);
}
}
function s(t) {
try {
l(i.throw(t));
} catch (t) {
r(t);
}
}
function l(t) {
t.done ? n(t.value) : (e = t.value, e instanceof o ? e : new o(function(t) {
t(e);
})).then(a, s);
var e;
}
l((i = i.apply(t, e || [])).next());
});
}, s = this && this.__generator || function(t, e) {
var o, i, n, r, a = {
label: 0,
sent: function() {
if (1 & n[0]) throw n[1];
return n[1];
},
trys: [],
ops: []
};
return r = {
next: s(0),
throw: s(1),
return: s(2)
}, "function" == typeof Symbol && (r[Symbol.iterator] = function() {
return this;
}), r;
function s(t) {
return function(e) {
return l([ t, e ]);
};
}
function l(r) {
if (o) throw new TypeError("Generator is already executing.");
for (;a; ) try {
if (o = 1, i && (n = 2 & r[0] ? i.return : r[0] ? i.throw || ((n = i.return) && n.call(i), 
0) : i.next) && !(n = n.call(i, r[1])).done) return n;
(i = 0, n) && (r = [ 2 & r[0], n.value ]);
switch (r[0]) {
case 0:
case 1:
n = r;
break;

case 4:
a.label++;
return {
value: r[1],
done: !1
};

case 5:
a.label++;
i = r[1];
r = [ 0 ];
continue;

case 7:
r = a.ops.pop();
a.trys.pop();
continue;

default:
if (!(n = a.trys, n = n.length > 0 && n[n.length - 1]) && (6 === r[0] || 2 === r[0])) {
a = 0;
continue;
}
if (3 === r[0] && (!n || r[1] > n[0] && r[1] < n[3])) {
a.label = r[1];
break;
}
if (6 === r[0] && a.label < n[1]) {
a.label = n[1];
n = r;
break;
}
if (n && a.label < n[2]) {
a.label = n[2];
a.ops.push(r);
break;
}
n[2] && a.ops.pop();
a.trys.pop();
continue;
}
r = e.call(t, a);
} catch (t) {
r = [ 6, t ];
i = 0;
} finally {
o = n = 0;
}
if (5 & r[0]) throw r[1];
return {
value: r[0] ? r[1] : void 0,
done: !0
};
}
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MPBattleUIBase = void 0;
var l = t("../../core/events/MessageCenter"), c = t("../../utils/EvName"), p = t("./mpactors/MpActor"), h = t("./MPUIMediator"), u = t("../../models/SkillTable"), f = t("../uicomponents/Alert"), d = t("../../mgrs/BundleMgr"), g = t("./SelectionMark"), m = t("../battle/btcomps/UltSkSelectionPane"), y = t("../../core/ui/mgrs/PopUpMgr"), v = t("../../models/InventoryDB"), _ = t("../../models/TowerModel"), S = t("./actionplayers/ActionFactory"), M = t("./plots/PlotFactory"), I = t("../../models/vos/RoleBaseInfo"), E = t("./MpPlayerInfo"), T = t("../../gameconfigs/CFMgr"), b = t("../../battlesystem/SkillTypes"), C = t("../../battlesystem//utils/WeaponTypes"), A = t("../../gameconfigs/LangMgr"), k = t("../../utils/MadUtilsTS"), N = t("../battle/btcomps/ItemSelectView"), R = t("../../models/vos/PlayerInfo"), D = t("../../mgrs/LayerMgr"), P = t("../../models/ItemQuickUseModel"), O = t("../battle/btcomps/QuickUseView"), B = t("./mpactors/MovNpcActor"), w = t("./mpactors/NpcActor"), L = t("./mpactors/PlayerActor"), U = t("../../models/wSocket/WebSocketModel"), x = t("../../mgrs/GSceneMgr"), F = t("../../models/CopyTeamModel"), H = t("../../mgrs/BattlePlayMgr"), j = t("../battle/btcomps/Juggler"), G = t("./MpActorMediator"), q = t("./mpactors/MpPartnerActor"), V = t("../battle/btcomps/ActorDir"), W = cc._decorator.ccclass, K = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.sqrType = 0;
e.myActor = null;
e.MpBubbleBtn = null;
e.effectLayer = null;
e.playerContainer = null;
e.fightArrayID = 0;
e.state = null;
e.itemID2R = {};
e.commonNItemLimitDic = {};
e.partnerIndex = 0;
e.data = null;
e.displayList = [];
e.playList = [];
e.rDataList = [];
e.actorDic = {};
e.plotCd = {};
e.isPlaying = !1;
e.turn = 0;
e.touchDown = !1;
e.touchTarget = null;
e.touchBeginTs = 0;
e.touchLayer = null;
e.gridLayer = null;
e.gridShowLayer = null;
e.mediator = null;
e.selectIcon = null;
e.myTarget = null;
e.fistSkill = 0;
e.atkSkill = 0;
e.pData = null;
e.pt1 = cc.v3();
e.pt2 = cc.v3();
e.isPause = !1;
e.flag = !1;
e.aiContent = null;
e.idArr = [];
e.txtArr = [];
e.txtIndex = 0;
e.curBubbleIndex = 0;
e.chatArr = [];
e.isSort = !1;
e.isBubblePlot = !1;
e.fullscreenEffects = {};
e.hpPercentage = 1;
e.transData = null;
e.is238Buff = {};
return e;
}
e.prototype.getActorDic = function() {
return this.actorDic;
};
e.prototype.update = function(t) {
H.BattlePlayMgr.juggler && H.BattlePlayMgr.juggler.update(t);
this.sortDisplays();
if (this.touchDown && this.touchTarget) {
var e = Date.now() - this.touchBeginTs;
if (e > 600 && e <= 1e3) {
this.touchDown = !1;
this.reqFighterInfo(this.touchTarget.id);
} else e > 1e3 && (this.touchDown = !1);
}
};
e.prototype.sortDisplays = function() {
var t = this.pt1, e = this.pt2;
this.displayList.sort(function(o, i) {
o.getPosition(t);
i.getPosition(e);
return t.y < e.y ? 1 : t.y > e.y ? -1 : t.x > e.x ? 1 : t.x < e.x ? -1 : 0;
});
for (var o = 0; o < this.displayList.length; ++o) this.displayList[o].setSiblingIndex(o);
};
e.prototype.onDestroy = function() {
H.BattlePlayMgr.juggler.dispose();
H.BattlePlayMgr.juggler = null;
this.node.targetOff(this);
cc.isValid(this.mediator.mask) && this.mediator.mask.targetOff(this);
cc.isValid(this.touchLayer, !0) && this.touchLayer.targetOff(this);
l.MessageCenter.removeAll(this);
};
e.prototype.onLoad = function() {
var t = this;
H.BattlePlayMgr.juggler = new j.Juggler();
this.mediator = this.getComponent(h.MPUIMediator);
this.mediator.mask.on(cc.Node.EventType.TOUCH_END, function(e) {
e.stopPropagation();
t.mediator.mask.active = !1;
t.reqAction(1, 0, t.myTarget ? t.myTarget.id : 0);
}, this);
this.playerContainer = this.mediator.playerContainer;
this.selectIcon = this.mediator.selectIcon;
this.effectLayer = this.mediator.effectLayer;
this.touchLayer = this.mediator.touchLayer;
this.gridLayer = this.mediator.gridLayer;
this.gridShowLayer = this.mediator.gridShowLayer;
var e = x.GSceneMgr.mode;
this.node.on(c.EvName.BATTLE_BTN_CLICK, function(o) {
return a(t, void 0, void 0, function() {
var t, i, n, r, a, l, p, h, g, m, v, _, S, M, I, E = this;
return s(this, function(s) {
switch (s.label) {
case 0:
this.touchLayer.active = !0;
this.gridLayer.active = !1;
switch (Number(o)) {
case 0:
return [ 3, 1 ];

case 1:
return [ 3, 5 ];

case 2:
return [ 3, 6 ];

case 3:
return [ 3, 7 ];

case 4:
return [ 3, 8 ];

case 5:
return [ 3, 9 ];

case 6:
return [ 3, 10 ];

case 7:
return [ 3, 11 ];

case 8:
return [ 3, 12 ];

case 9:
return [ 3, 13 ];
}
return [ 3, 14 ];

case 1:
if (0 != e && 2 != e) return [ 3, 2 ];
x.GSceneMgr.chatState = 1;
U.WebSocketModel.openSocketNet("chat");
return [ 3, 4 ];

case 2:
return [ 4, d.default.loadFrom(d.default.prefabs, "fuben/chat", cc.Prefab) ];

case 3:
t = s.sent();
i = cc.instantiate(t);
y.PopUpMgr.addPopUp(i, D.LayerMgr.topLayer);
i.getComponent("TeamChatUI").setData(2);
s.label = 4;

case 4:
return [ 3, 15 ];

case 5:
n = R.playerInfo.entity;
r = T.getItem(this.myActor.weaponID, "item");
a = !0;
r && r.WeaponType != C.HIDDEN_WEAPON && (a = !1);
l = this.myActor.unarmed && !a ? this.fistSkill : this.atkSkill;
this.mediator.atkSkillID && (l = this.mediator.atkSkillID);
p = T.getItem(l, "skill");
h = 0;
if (this.mediator.attackMpCost >= 0) {
h = this.mediator.attackMpCost;
this.mediator.attackMpCost = -1;
} else {
g = n.getSkill(l);
h = g.mpCost;
}
if (p && p.Cost > 0) if (1086 == l) {
if (this.myActor.em >= p.Cost) {
this.mediator.mask.active = !0;
this.mediator.nlLabel.string = A.getText(6004473).replace(/\[1\]/g, p.Cost.toString());
return [ 2 ];
}
} else if (this.myActor.mp >= h) {
this.mediator.mask.active = !0;
this.mediator.nlLabel.string = A.getText(3) + "(" + h + ")";
return [ 2 ];
}
this.reqAction(1, 0, this.myTarget ? this.myTarget.id : 0);
return [ 3, 15 ];

case 6:
this.ultBtnClick();
return [ 3, 15 ];

case 7:
if (u.SkillTable.getSkillsByType(b.NEIGONG).length <= 1) {
f.default.show(A.getText(437));
return [ 2 ];
}
this.myActor.hp == this.myActor.hpLmt ? f.default.show(A.getText(81)) : this.myActor.mp <= 0 ? f.default.show(A.getText(82)) : this.reqAction(3);
return [ 3, 15 ];

case 8:
(m = this.createItemList()).sort(function(t, e) {
return t.cd > 0 ? 1 : e.cd > 0 ? -1 : 0;
});
v = d.default.prefabs.get("battle/ItemSelect", cc.Prefab);
(_ = cc.instantiate(v)).getComponent(N.ItemSelectView).setData(m);
_.on(c.EvName.USED_ITEM_EVENT, function(t) {
_.targetOff(E);
y.PopUpMgr.removePopUp(_);
var e = t.data;
E.reqAction(2, e, E.myTarget ? E.myTarget.id : 0);
}, this);
y.PopUpMgr.addPopUp(_, D.LayerMgr.topLayer, y.Modal.Translucent, !0);
return [ 3, 15 ];

case 9:
this.reqAction(0);
return [ 3, 15 ];

case 10:
this.reqAction(7);
return [ 3, 15 ];

case 11:
(S = this.getQuickItemList()).sort(function(t, e) {
return t.cd > 0 ? 1 : e.cd > 0 ? -1 : 0;
});
M = d.default.prefabs.get("battle/QuickUse", cc.Prefab);
(I = cc.instantiate(M)).getComponent(O.QuickUseView).setData(S);
I.on(c.EvName.USED_ITEM_EVENT, function(t) {
I.targetOff(E);
y.PopUpMgr.removePopUp(I);
var e = t.data;
E.reqAction(2, e, E.myTarget ? E.myTarget.id : 0);
}, this);
y.PopUpMgr.addPopUp(I, D.LayerMgr.topLayer, y.Modal.Translucent, !0);
return [ 3, 15 ];

case 12:
this.moveBtnClick();
return [ 3, 15 ];

case 13:
this.mediator.mask.active = !1;
this.reqAction(1, 1, this.myTarget ? this.myTarget.id : 0);
return [ 3, 15 ];

case 14:
return [ 3, 15 ];

case 15:
return [ 2 ];
}
});
});
}, this);
this.node.on(c.EvName.ON_GET_MP_ULTSKILLS, function(e) {
var o = e;
if (o && o.length > 0) {
var i = t, n = d.default.prefabs.get("ultskillpane/UltSkillSelectionPane", cc.Prefab), r = cc.instantiate(n);
y.PopUpMgr.addPopUp(r, D.LayerMgr.topLayer, 1, !0);
var a = r.getComponent(m.UltSkSelectionPane);
a.setSkillData(o);
a.callback = function(t) {
y.PopUpMgr.removePopUp(r);
var e = R.playerInfo.entity, o = !0, n = t.id;
if (!t.copied) {
var a = T.getItem(n, "skill_condition");
if (a.usecondition.length > 0) {
a.usecondition[0];
e.getSkillLv(a.usecondition[1]) < a.usecondition[2] && (o = !1);
}
}
if (o) i.reqAction(6, n, i.myTarget ? i.myTarget.id : 0); else {
var s = T.getItem(a.usecondition[1], "skill");
f.default.show(A.getText(1391).replace(/\[1\]/, A.getText(s.Name)).replace(/\[2\]/, a.usecondition[2]));
}
};
} else f.default.show(A.getText(468));
}, this);
l.MessageCenter.on(c.EvName.ON_MPPVE_TARGET_CHANGE, function(e, o) {
var i = o;
if (i) {
var n = t.actorDic[i];
if (n && !n.hasEffectType(238)) {
t.myTarget = n;
var r = t.selectIcon.getComponent(g.SelectionMark), a = n.node.getPosition();
a.y += 50;
t.selectIcon.setPosition(a);
r.setState(t.myTarget.team == t.myActor.team ? 1 : 0);
}
}
}, this);
this.node.on(c.EvName.PLAY_WITH_MPBATTLEINFO, function(e) {
t.rDataList.push(e);
t.isPlaying || t.startPlay();
}, this);
this.node.on(c.EvName.SHAKE_SCREEN, function() {
(0, cc.tween)(t.mediator.outerContainer).by(.1, {
position: cc.v3(-10, -10)
}).by(.1, {
position: cc.v3(20, 20)
}).by(.1, {
position: cc.v3(-20, -20)
}).by(.1, {
position: cc.v3(20, 20)
}).by(.1, {
position: cc.v3(-20, -20)
}).by(.1, {
position: cc.v3(10, 10)
}).start();
}, this);
this.node.on(c.EvName.FULLSCREEN_EFFECT, function(e) {
var o = e.data[0], i = e.data[1], n = e.data[2];
if (void 0 === t.fullscreenEffects[o]) {
var r = cc.assetManager.getBundle("btstefs"), a = new cc.Node();
if ([ 3530, 3532, 3534 ].indexOf(n) >= 0) {
t.mediator.bottomfullscreenEffectLayer.addChild(a);
a.y = cc.winSize.height / 8;
a.setScale(cc.v3(.5, .5, 1));
} else if ("2264_eff" == o) {
t.mediator.bottomfullscreenEffectLayer.addChild(a);
a.y = -cc.winSize.height / 4;
a.setScale(cc.v3(.8, .8, 1));
} else t.mediator.fullscreenEffectLayer.addChild(a);
t.fullscreenEffects[o] = a;
var s = a.addComponent(sp.Skeleton);
s.skeletonData = r.get(o + "/" + o, sp.SkeletonData);
s.premultipliedAlpha = !1;
s.setAnimation(0, i, !0);
}
}, this);
this.node.on(c.EvName.FULLSCREEN_EFFECT_REMOVE, function(e) {
var o = e.data;
if (t.fullscreenEffects[o]) {
t.fullscreenEffects[o].removeFromParent(!0);
delete t.fullscreenEffects[o];
}
}, this);
this.touchLayer.on(cc.Node.EventType.TOUCH_START, function(e) {
e.stopPropagation();
t.touchBeginTs = Date.now();
t.touchDown = !0;
for (var o = null, i = e.getLocation(), n = cc.find("Canvas/Main Camera"), r = null == n ? void 0 : n.getComponent(cc.Camera), a = null == r ? void 0 : r.getScreenToWorldPoint(cc.v3(i.x, i.y, 0)), s = t.displayList.length - 1; s >= 0; --s) {
var l = t.displayList[s].getComponent(p.MpActor);
if (l && l.hitTest(a)) {
o = l;
break;
}
}
t.touchTarget = o;
}, this);
this.touchLayer.on(cc.Node.EventType.TOUCH_END, function(e) {
e.stopPropagation();
t.touchDown = !1;
t.mediator.interactable && t.touchTarget && Date.now() - t.touchBeginTs <= 600 && l.MessageCenter.dispatch(c.EvName.ON_MPPVE_TARGET_CHANGE, t.touchTarget.id);
}, this);
this.node.on(c.EvName.SHOW_MP_PLAYER_INFO, function(e) {
var o = d.default.prefabs.get("mpbattleui/mpPlayerInfo", cc.Prefab), i = cc.instantiate(o);
y.PopUpMgr.addPopUp(i, t.node, y.Modal.Translucent, !0);
var n = i.getComponent(E.MpPlayerInfo), r = e.id, a = t.actorDic[r];
null == n || n.setStatus(a.actorName, a.hp, a.hpLmt, a.hpMax, a.mp, a.mpMax, e.info);
a.isHuman ? null == n || n.setPlayer(a.playerInfo) : null == n || n.setNpcFigure(a.npcID, a.isPartner);
});
this.node.on(c.EvName.DOUBLE_PLAY_SPEED_BUBBLE, function() {
t.unscheduleAllCallbacks();
t.ReadText(t.curBubbleIndex);
t.txtIndex <= t.txtArr.length && 0 != t.txtIndex && t.schedule(function() {
t.ReadText(t.curBubbleIndex);
}, 1, t.txtArr.length - t.txtIndex);
});
l.MessageCenter.on(c.EvName.DISPLAY_PARTNER, function(e, o) {
if (1 == o.Type) {
var i = new cc.Node(), n = i.addComponent(cc.Sprite);
t.node.addChild(i);
i.x = -500;
i.y = -200;
if (o.text) {
var r = new cc.Node();
r.setContentSize(230, 51);
r.color = new cc.Color(0, 0, 0, 255);
var a = r.addComponent(cc.Label);
r.x = 77.212;
r.y = 60.482;
a.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
a.verticalAlign = cc.Label.VerticalAlign.CENTER;
a.fontSize = 30;
a.lineHeight = 30;
a.overflow = cc.Label.Overflow.SHRINK;
a.enableWrapText = !0;
i.addChild(r);
a.string = o.text;
}
d.default.common.load(o.path, cc.SpriteFrame, function(t, e) {
n.spriteFrame = e;
cc.tween(i).to(.5, {
position: cc.v3(0, 155, 0)
}).delay(1).call(function() {
i.removeFromParent();
}).start();
});
}
}, this);
};
e.prototype.createItemList = function() {
var t = [], e = I.RoleBaseInfo.type2Items[2];
for (var o in e) {
var i = Number(o);
if (this.isItemAvailable(i)) {
var n = T.getItem(o, "item");
2 != n.Effect && 3 != n.Effect && 6 != n.Effect && 25 != n.Effect && 23 != n.Effect && 24 != n.Effect && 33 != n.Effect && 80 != n.Effect || e[o] > 0 && t.push(this.createListItem(i, e[i]));
}
}
return t;
};
e.prototype.getQuickItemList = function() {
for (var t = [], e = P.ItemQuickUseModel.getCurQuickUseItems(), o = I.RoleBaseInfo.type2Items[2], i = 0; i < e.length; i++) {
var n = e[i];
this.isItemAvailable(n) && o[n] > 0 && t.push(this.createListItem(n, o[n]));
}
return t;
};
e.prototype.createListItem = function(t, e) {
var o = T.getItem(t, "item"), i = this.itemID2R[o.cd_public], n = 0;
if (i && (n = i.cd - (this.turn - i.r)) <= 0) {
n = 0;
delete this.itemID2R[t];
}
return {
id: t,
num: e,
cd: n,
avail: this.canUse(t)
};
};
e.prototype.canUse = function(t) {
var e = T.getItem(t, "item"), o = !0;
this.myActor.dead() ? o = Boolean(24 != e.Effect && 33 != e.Effect && this.myTarget && this.myActor.team == this.myTarget.team && this.myActor.id != this.myTarget.id) : this.myTarget && this.myActor.team == this.myTarget.team && this.myActor.id != this.myTarget.id && (o = 24 != e.Effect && 33 != e.Effect);
return o;
};
e.prototype.startPlay = function() {
this.isPlaying = !0;
this.isPause = !1;
this.mediator.enableBtns(!1);
this.playNextRound();
};
e.prototype.playNextRound = function() {
this.pData = this.rDataList.shift();
this.playList = this.pData.dArr;
this.playItems();
};
e.prototype.playItems = function() {
var t = this;
if (this.playList.length > 0) {
var e = this.playList[0];
this.turn = e[1].r;
this.mediator.setRound(this.turn + 1);
}
for (var o = Promise.resolve(), i = this, n = this.sortPlayItems(this.playList), r = function(t) {
o = o.then(function() {
return i.genGrpPromise(0, n[t]);
});
}, a = 0; a < n.length; ++a) r(a);
o.then(function() {
return t.genEndPlotPromise();
}).then(function() {
t.pData.transitionID && t.pData.transitionID > 0 ? t.node.emit(c.EvName.PLAY_TRANSITION) : i.sRoundComplete();
});
};
e.prototype.genEndPlotPromise = function() {
var t = [];
for (var e in this.actorDic) if (2 == this.actorDic[e].type) {
var o = this.getPlot(this.actorDic[e]), i = o ? this.playEndPlot(this.actorDic[e], o) : Promise.resolve();
t.push(i);
}
return Promise.all(t);
};
e.prototype.setRound = function(t) {
this.mediator.setRound(t);
};
e.prototype.genGrpPromise = function(t, e) {
var o = this, i = e[t], n = this.hasPlot(i);
return (n ? this.playPlot(i, n) : Promise.resolve()).then(function() {
for (var i = [], n = o, r = function(r) {
var a = e[r];
if (o.isBubblePlot) {
o.checkPuase(a);
if (r != t) return {
value: Promise.all(i).then(function() {
for (var t in o.actorDic) o.actorDic[t].updateLiveStatus();
return n.genGrpPromise(r, e);
})
};
i.push(o.delay(.5 * i.length).then(function() {
var t = S.ActionFactory.createAction(a, n);
o.setRound(a[1].r + 1);
return t.play().then(function() {
if (o.pData && o.pData.posjudgeData) {
var t = o.gridShowLayer.getComponent("ShowGrid"), e = o.pData.posjudgeData;
if (e[0] > 0) {
if (t && a[3] == e[2][3]) {
t.hide(a[3]);
t.showArea(e[0], e[1], e[2]);
}
} else t && t.recNodesPID[a[3]] && t.hide(a[3]);
}
});
}));
} else {
if (r != t && o.hasPlot(a)) return {
value: Promise.all(i).then(function() {
for (var t in o.actorDic) {
o.actorDic[t].updateLiveStatus();
o.pData && o.pData.partnerData && o.actorDic[t].changePartner(o.pData.partnerData[t]);
}
return n.genGrpPromise(r, e);
})
};
i.push(o.delay(.5 * i.length).then(function() {
var t = S.ActionFactory.createAction(a, n);
o.setRound(a[1].r + 1);
return t.play().then(function() {
if (o.pData && o.pData.posjudgeData) {
var t = o.gridShowLayer.getComponent("ShowGrid"), e = o.pData.posjudgeData;
if (e[0] > 0) {
if (t && a[3] == e[2][3]) {
t.hide(a[3]);
t.showArea(e[0], e[1], e[2]);
}
} else t && t.recNodesPID[a[3]] && t.hide(a[3]);
}
});
}));
}
}, a = t; a < e.length; ++a) {
var s = r(a);
if ("object" == typeof s) return s.value;
}
return Promise.all(i).then(function() {
for (var t in o.actorDic) o.actorDic[t].updateLiveStatus();
});
});
};
e.prototype.sortPlayItems = function(t) {
for (var e = new Set(), o = new Set(), i = [], n = [], r = 0; r < t.length; ++r) {
var a = t[r], s = a[2], l = {};
if (s) for (var c = 0; c < s.length; ++c) {
var p = s[c];
if (this.actorDic[p[3]]) {
l[p[3]] = !1;
if (0 == p[0] && 238 == T.getItem(p[1], "buff").Effect) {
l[p[3]] = !0;
break;
}
}
}
for (var h in l) {
var u = this.actorDic[h];
if (u && l[h]) {
u.hpMax = u.tmphpMax;
u.mpMax = u.tmpmpMax;
delete this.is238Buff[h];
}
}
var f = this.isStandalone(a);
if ((f || this.shouldPause(a, e, o)) && n.length > 0) {
i.push(n);
e = new Set();
o = new Set();
n = [];
}
if (f) i.push([ a ]); else {
n.push(a);
this.addPerformerAndTarget(a, e, o);
}
}
n.length > 0 && i.push(n);
return i;
};
e.prototype.shouldPause = function(t, e, o) {
var i = t[3];
if (o.has(i)) return !0;
for (var n = t[4][4], r = 0; r < n.length; ++r) {
var a = n[r][0];
if (e.has(a)) return !0;
}
return !1;
};
e.prototype.addPerformerAndTarget = function(t, e, o) {
var i = t[3];
e.add(i);
for (var n = t[4][4], r = 0; r < n.length; ++r) o.add(n[r][0]);
};
e.prototype.isStandalone = function() {
return !0;
};
e.prototype.delay = function(t) {
var e = this;
return new Promise(function(o) {
e.scheduleOnce(function() {
o();
}, t);
});
};
e.prototype.getPlot = function(t) {
for (var e = t.npcID, o = T.getItem(e, "npc").plotAI, i = 0; i < o.length; ++i) {
var n = o[i];
if (!(this.plotCd.hasOwnProperty(e) && this.plotCd[e].hasOwnProperty(n) && this.plotCd[e][n] > 0)) {
var r = T.getItem(n, "showai"), a = r.condition.split("|"), s = !0;
if (0 == r.limit) for (var l = 0; l < a.length; ++l) {
s && (s = this.checkEndCondition(a[l], t));
if (!s) break;
} else {
s = !1;
for (l = 0; l < a.length; ++l) {
s || (s = this.checkEndCondition(a[i], t));
if (s) break;
}
}
if (s) return r;
}
}
return null;
};
e.prototype.hasPlot = function(t) {
var e = t[0], o = null;
if (e && 7 != e && (o = this.actorDic[t[3]]) && 2 == o.type) for (var i = o.npcID, n = T.getItem(i, "npc").plotAI, r = 0; r < n.length; ++r) {
var a = n[r];
if (!(this.plotCd.hasOwnProperty(i) && this.plotCd[i].hasOwnProperty(a) && this.plotCd[i][a] > 0)) {
var s = T.getItem(a, "showai"), l = s.condition.split("|"), c = !0;
if (0 == s.limit) for (var p = 0; p < l.length; ++p) {
c && (c = this.checkConditon(l[p], o, t));
if (!c) break;
} else {
c = !1;
for (p = 0; p < l.length; ++p) {
c || (c = this.checkConditon(l[r], o, t));
if (c) break;
}
}
if (c) return s;
}
}
return null;
};
e.prototype.playPlot = function(t, e) {
var o = this.actorDic[t[3]], i = o.npcID;
this.plotCd.hasOwnProperty(i) || (this.plotCd[i] = {});
var n = e.id;
this.plotCd[i][n] = e.interval + 1;
var r = M.default.createPlayer(e.type);
e.zhenping && this.node.dispatchEvent(new cc.Event(c.EvName.SHAKE_SCREEN, !0));
return r.play(o, e);
};
e.prototype.playEndPlot = function(t, e) {
var o = t.npcID;
this.plotCd.hasOwnProperty(o) || (this.plotCd[o] = {});
var i = e.id;
this.plotCd[o][i] = e.interval + 1;
var n = M.default.createPlayer(e.type);
e.zhenping && this.node.dispatchEvent(new cc.Event(c.EvName.SHAKE_SCREEN, !0));
return n.play(t, e);
};
e.prototype.checkConditon = function(t, e, o) {
var i = o[0], n = t.split(":"), r = parseInt(n[0]), a = parseInt(n[1]), s = parseInt(n[2]);
if (1 == r) return e.hp / e.hpMax * 100 <= a;
if (2 == r) return e.hp / e.hpMax * 100 > a;
if (3 == r) {
for (var l in this.actorDic) if (2 == (c = this.actorDic[l]).type && c.team == e.team && c.npcID == a) return c.hp / c.hpMax * 100 <= s;
} else if (4 == r) for (var l in this.actorDic) {
var c;
if (2 == (c = this.actorDic[l]).type && c.team == e.team && c.npcID == a) return c.hp / c.hpMax * 100 > s;
} else {
if (5 == r) return e.mp / e.mpMax * 100 <= parseInt(n[1]);
if (6 == r) return this.turn >= a;
if (7 == r) return e.hasEffect(a);
if (8 == r) {
if (1 == i) {
var p = o[5], h = o[4][0];
return !p && h == a;
}
} else if (9 == r) {
p = 0;
1 == i ? p = o[5] : 3 == i && (p = o[4]);
return p > 0 && p == a;
}
}
return !1;
};
e.prototype.checkEndCondition = function(t, e) {
var o = t.split(":"), i = parseInt(o[0]), n = (parseInt(o[1]), parseInt(o[2]), !1);
switch (i) {
case 24:
e.hp <= this.hpPercentage && (n = this.pData.transitionID == e.npcID);
}
return n;
};
e.prototype.sRoundComplete = function() {
var t = this;
for (var e in this.plotCd) for (var o in this.plotCd[e]) {
this.plotCd[e][o]--;
this.plotCd[e][o] <= 0 && delete this.plotCd[e][o];
}
if (this.pData) {
if (this.pData.sq) for (var i = this.pData.sq, n = 0; n < i.length; ++n) (s = this.actorDic[i[n]]).setSign((n + 1).toString());
if (this.pData.estats) for (var r in this.pData.estats) {
var a = this.pData.estats[r], s = this.actorDic[r];
if (a) {
if (s.hasEffectType(238)) {
if (this.myTarget == s) {
this.myTarget = null;
this.selectIcon.setPosition(cc.v2(-400, 0));
}
if (this.is238Buff[r]) {
s.setHp(a[2]);
s.setMp(a[2]);
s.setSd(a[3]);
} else {
s.setHp(0);
var l = T.getItem(242101, "feat");
s.createDisposableEffect(l.MoveEffect);
s.atk(2421, 242101);
s.hpMax = a[2];
s.mpMax = a[2];
s.setHpLmt(a[2]);
s.setHp(a[2]);
s.setMp(a[2]);
s.setSd(a[3]);
this.is238Buff[r] = 1;
}
} else {
s.setHp(a[0]);
s.setHpLmt(a[1]);
s.setMp(a[2]);
s.setSd(a[3]);
}
if (a[4] > 0) {
var p = a[4];
s.floatLabel((-p < 0 ? "-" : "+") + p, -p < 0 ? new cc.Color(255, 0, 0, 255) : new cc.Color(0, 255, 0, 255));
}
a[5] >= 0 && (s.em = a[5]);
a[6] >= -1 && (s.triangleType = a[6]);
if (a[7].length > 0) for (var h = 0; h < a[7].length; h++) {
p = a[7][h];
s.floatLabel((-p < 0 ? "-" : "+") + p, -p < 0 ? new cc.Color(255, 0, 0, 255) : new cc.Color(0, 255, 0, 255));
}
if (a[8].length > 0) {
0 != (p = a[8][0]) && s.floatLabel((-p < 0 ? "-" : "+") + p, -p < 0 ? new cc.Color(255, 0, 0, 255) : new cc.Color(0, 255, 0, 255));
for (var u = 0; u < a[8][1].length; u++) s.showallEffect(Number(a[8][1][u]));
}
} else {
s.setHp(0);
s.setSd(0);
s.updateLiveStatus();
}
}
}
this.mediator.addLines(this.actorDic);
if (this.isBubblePlot && this.flag) {
this.flag = !1;
if (2 == this.aiContent.dialogetype) {
this.isPause = !0;
this.mediator.enableBtns(!1);
this.aiContent.zhenping && this.node.dispatchEvent(new cc.Event(c.EvName.SHAKE_SCREEN, !0));
this.mediator.mpBubbleBtn.active = !0;
for (var f = this.aiContent.multidata.split("|"), g = 0; g < f.length; g++) (_ = f[g].split(","))[2] ? this.dialogueCamp(_[0], _[2], _[1]) : this.dialogueCamp(_[0], null, _[1]);
if (this.idArr.length > 0) {
this.ReadText(this.curBubbleIndex);
this.schedule(function() {
t.ReadText(t.curBubbleIndex);
}, 1, this.txtArr.length - this.txtIndex);
}
} else {
this.mediator.mpBubbleBtn.active = !0;
this.isPause = !0;
for (var m = this.aiContent.multidata, v = (f = m.split("|"), 0); v < f.length; v++) {
var _;
"1" != (_ = f[v].split(","))[0] && _[1];
}
d.default.loadFrom(d.default.prefabs, "taskUI/TaskFrameWork", cc.Prefab).then(function(e) {
var o = cc.instantiate(e);
y.PopUpMgr.addPopUp(o, D.LayerMgr.popUpLayer);
var i = o.addComponent("newSinglePlot"), n = m.split(",")[1];
i.setData(n, !1, function() {
t.checkPlayComplete();
});
});
}
}
if (this.rDataList.length > 0) this.playNextRound(); else {
this.isPlaying = !1;
if (!this.state.gameOver) {
this.mediator.enableBtns(!0, this.myActor.dead());
if (this.pData && this.pData.estats) for (var r in this.pData.estats) if ((s = this.actorDic[r]) && s == this.myActor) {
if (s.hasEffectType(238)) {
this.mediator.addDisabledBtn(3);
this.mediator.addDisabledBtn(4);
this.mediator.addDisabledBtn(7);
}
s.hasEffectType(222) && this.mediator.addDisabledBtn(8);
}
}
this.allItemPlayComplete();
}
};
e.prototype.allItemPlayComplete = function() {};
e.prototype.ultBtnClick = function() {
this.node.emit(c.EvName.MP_ULTCLICK, this.myActor.id);
};
e.prototype.moveBtnClick = function() {};
e.prototype.reqAction = function(t, e, o) {
this.node && cc.isValid(this.node, !0) && this.node.emit(c.EvName.BATTLE_ACTION, {
action: t,
param1: e,
param2: o,
param3: this.myActor.id
});
};
e.prototype.reqFighterInfo = function(t) {
this.node.emit(c.EvName.REQ_MP_INFO, t);
};
e.prototype.doTransition = function(t, e, o) {
var i = this;
this.data = t;
this.fightArrayID = e;
var n = T.getItem(this.fightArrayID, "fightarray");
if (n && ("" != n.afterfight || "0" != n.afterfight)) {
var r = n.afterfight.split(",");
r.length > 2 && 1 == r[0] && (this.hpPercentage = r[1]);
}
for (var a, s = n.ItemNum.split("|"), l = 0; l < s.length; ++l) {
var c = s[0].split(",");
this.commonNItemLimitDic[c[0]] = parseInt(c[1]);
}
this.sqrType = o;
a = t[2];
var p = [];
for (var h in a) for (var u in a[h]) p.push(u);
for (var h in this.actorDic) p.indexOf(h) < 0 && this.removeDisplay(this.actorDic[h].node);
switch (o) {
case 1:
a = t[1][1];
this.arrangeSquare(a, function(t) {
return t;
}, function(t) {
return 7 + t;
});
a = t[1][2];
this.arrangeSquare(a, function(t) {
return 5 - t;
}, function(t) {
return 3 - t;
});
break;

case 2:
a = t[1][1];
this.arrangeSquare(a, function(t) {
return t;
}, function(t) {
return 7 + t;
});
break;

case 3:
a = t[1][1];
this.arrangeSquare(a, function(t) {
return t;
}, function(t) {
return 0 == t ? 5 : 6 + t;
});
}
this.delay(.5).then(function() {
i.sRoundComplete();
});
};
e.prototype.setup = function(t, e, o) {
this.data = t;
this.fightArrayID = e;
var i = T.getItem(this.fightArrayID, "fightarray");
if (i && ("" != i.afterfight || "0" != i.afterfight)) {
var n = i.afterfight.split(",");
n.length > 2 && 1 == n[0] && (this.hpPercentage = 1);
}
for (var r, a = i.ItemNum.split("|"), s = 0; s < a.length; ++s) {
var l = a[0].split(",");
this.commonNItemLimitDic[l[0]] = parseInt(l[1]);
}
this.sqrType = o;
switch (o) {
case 1:
r = t[1][1];
this.arrangeSquare(r, function(t) {
return t;
}, function(t) {
return 7 + t;
});
r = t[1][2];
this.arrangeSquare(r, function(t) {
return 5 - t;
}, function(t) {
return 3 - t;
});
r = t[2][3];
this.arrangeSquare(r, function(t) {
return t;
}, function() {
return 5;
});
break;

case 2:
r = t[1][1];
this.arrangeSquare(r, function(t) {
return t;
}, function(t) {
return 7 + t;
});
r = t[2][2];
this.arrangeSquare(r, function(t) {
return 5 - t;
}, function(t) {
return 3 - t;
});
break;

case 3:
r = t[1][1];
this.arrangeSquare(r, function(t) {
return t;
}, function(t) {
return 0 == t ? 5 : 6 + t;
});
r = t[2][2];
this.arrangeSquare(r, function(t) {
return 5 - t;
}, function(t) {
return 3 - t;
});
}
};
e.prototype.arrangeSquare = function(t, e, o) {
for (var i in t) {
var n = t[i];
this.addPawnByData(n, e, o, i);
}
};
e.prototype.addPawnByData = function(t, e, o, i) {
var n = 0, r = null, a = t[5];
a.hasOwnProperty("weapToSkinData") && (r = a.weapToSkinData);
if (i == I.RoleBaseInfo.roleID) for (var s in a) if (!isNaN(Number(s))) {
var l = T.getItem(s, "skill");
if (l.Type1 < 3) {
var c = Number(s);
if (l.Type === b.FIST) {
this.fistSkill = c;
this.atkSkill || (this.atkSkill = c);
} else l.Type >= b.BLADE && l.Type <= b.HIDDEN_WEAPON && (this.atkSkill = c);
}
}
var h = !1, u = d.default.prefabs.get("mpbattleui/mpactor", cc.Prefab), f = cc.instantiate(u);
this.addDisplay(f);
var g = !1;
if (t[8]) {
var m = i.split("#");
m.length > 1 && t[8] == m[1] && (g = !0);
var y = null;
if (g) {
(y = f.addComponent(q.MpPartnerActor)).id = i;
y.setNpcID(t[8]);
h = t[11];
var v = T.getItem(t[8], "Friend");
y.actorName = A.getText(v.name);
} else {
var _ = T.getItem(t[8], "npc");
(y = _.action ? f.addComponent(B.MovNpcActor) : f.addComponent(w.NpcActor)).id = i;
y.setNpcID(t[8]);
y.actorName = A.getText(_.NpcName);
h = t[11];
if (1 == t[12]) {
y.actorName = F.CopyTeamModel.getMemberName(i);
y.showName();
} else y.actorName = A.getText(_.NpcName);
}
y.gridShowLayer = this.mediator.gridShowLayer;
} else {
var S = k.MadUtilsTS.parseRoleInfo(t[11]);
S.makeUpID = 0;
a.hasOwnProperty("makeUpID") && (S.makeUpID = a.makeUpID);
n = S.wId;
S.id = i;
var M = S.realSex, E = 1 == M ? 1 : 0;
(y = f.addComponent(L.PlayerActor)).id = i;
y.skillMap = a;
y.playerInfo = S;
y.setup(E, S.skinID, S.hairID, S.weapon, S.age, S.faceValue, S.body, M, S.weaponskinId);
a.hasOwnProperty("name") && (y.actorName = a.name);
this.postPlayerProcess(y);
h = t[12];
y.gridShowLayer = this.mediator.gridShowLayer;
}
var C = f.getComponent(p.MpActor);
C.effectLayer = this.mediator.effectLayer;
C.gridShowLayer = this.mediator.gridShowLayer;
C.btPanel = this;
C.initHealth(t[2], t[4]);
C.setHp(t[0]);
C.setHpLmt(t[1]);
C.setMp(t[3]);
C.setSd(0);
C.updateLiveStatus();
C.setXYFun(e, o);
C.setGrid(t[6], t[7]);
C.initFront(C.gridY >= 5);
C.em = 0;
C.triangleType = -1;
C.team = C.gridY >= 5 ? 1 : 0;
this.actorDic[i] = C;
C.weapToSkinData = r;
if (a.hasOwnProperty("partnerId") && a.partnerId && a.partnerSkillId && !g) {
C.partnerId = a.partnerId;
var N = d.default.prefabs.get("battle/PartnerActor", cc.Prefab), R = cc.instantiate(N);
R.position = this.mediator.node.getChildByName("partner" + (this.partnerIndex + 1)).position;
this.node.addChild(R);
R.setSiblingIndex(20 - this.partnerIndex);
var D = R.addComponent("PartnerActor");
D.partnerId = C.partnerId;
D.playerName1 = C.actorName;
D.partnerSkillId = a.partnerSkillId;
D.friendSkillId = a.friendSkillId;
D.bliss = a.bliss;
D.blissGrow = a.blissGrow;
D.scale = 1.3;
D.setArmatureNodeScale(.6);
if (this.partnerIndex < 2) {
D.bgSkillType = 1;
D.setBgPos(80);
D.setNamePos(30);
D.setDirection(V.ActorDir.LEFT);
} else {
D.setBgPos(-80);
D.setNamePos(-30);
D.bgSkillType = 2;
D.setDirection(V.ActorDir.RIGHT);
}
this.partnerIndex++;
C.entityPartner = D;
D.entityId = C.id;
C.partnerSkillId = a.partnerSkillId;
D.setMine();
C.id.toString() === I.RoleBaseInfo.roleID.toString() ? D.setName("#B55F09") : D.setName();
}
a.hasOwnProperty("partner2Id") && (C.partner2Id = a.partner2Id);
if (C.id.toString() === I.RoleBaseInfo.roleID.toString()) {
this.myActor = C;
this.mediator.setBattleID(this.myActor.id);
C.setMine();
C.showName();
}
C.idle();
C.setFashionAnim();
C.addFashionBAnim(n);
C.node.active = !h;
if (t[10]) for (var P = t[10], O = 0; O < P.length; ++O) {
var U = P[O], x = T.getItem(U[0], "buff");
if (x) {
if (238 == x.Effect) {
this.is238Buff[i] = 1;
C.hpMax = t[3];
C.mpMax = t[3];
C.setHpLmt(t[3]);
C.setHp(t[3]);
C.setMp(t[3]);
this.mediator.addDisabledBtn(3);
this.mediator.addDisabledBtn(4);
this.mediator.addDisabledBtn(7);
}
if (281 == x.Effect) {
var H = x.DataN, j = x.DataM;
1 == H[0] && this.mediator.addDisabledBtn(3);
if (1 == j[0]) {
this.mediator.addDisabledBtn(4);
this.mediator.addDisabledBtn(7);
}
}
222 == x.Effect && this.mediator.addDisabledBtn(8);
}
C.addEffect(U[0], U[1]);
}
};
e.prototype.postPlayerProcess = function() {};
e.prototype.canUseItem = function(t, e) {
var o = T.getItem(t, "item");
if (2 == o.Type) {
var i = e;
if (!i || i.team !== this.myActor.team) return !1;
switch (o.Effect) {
case 2:
if (i.hp >= i.hpLmt) {
f.default.show(A.getText("240"));
return !1;
}
break;

case 3:
if (i.mp >= i.mpMax) {
f.default.show(A.getText("241"));
return !1;
}
break;

case 6:
if (i.hpLmt >= i.hpMax) {
f.default.show(A.getText("465"));
return !1;
}
break;

case 23:
if (i.hpLmt == i.hpMax && i.hp == i.hpMax && i.mp == i.mpMax) {
var n = A.getText(1488).replace(/\[1\]/, A.getText(2) + "," + A.getText(3));
f.default.show(n);
return !1;
}
break;

case 25:
if (i.hp >= i.hpLmt && i.mp >= i.mpMax) {
n = A.getText(1488).replace(/\[1\]/, A.getText(2) + "," + A.getText(3));
f.default.show(n);
return !1;
}
}
return !0;
}
return !1;
};
e.prototype.isItemAvailable = function(t) {
if (this.commonNItemLimitDic.hasOwnProperty(t) && this.commonNItemLimitDic[t] <= 0) return !1;
var e = T.getItem(t, "item");
if (e.fightlimit.length > 0 && e.fightlimit.indexOf(this.fightArrayID) < 0) return !1;
var o = T.getItem(this.fightArrayID, "fightarray");
return !o || 0 == o.item.length || o.item.indexOf(t) >= 0;
};
e.prototype.processUsedItem = function(t, e) {
e === this.myActor.id && this.addItem2Cd(t);
this.commonNItemLimitDic.hasOwnProperty(t) && this.commonNItemLimitDic[t]--;
};
e.prototype.addItem2Cd = function(t) {
var e = T.getItem(t, "item");
this.itemID2R[e.cd_public] = {
r: this.turn,
cd: e.fightcold
};
if (v.InventoryDB.getItemQuantity(t) > 0) v.InventoryDB.reduceItem(t, 1); else if (T.getItem(t, "lh_temporary")) {
var o = _.TowerModel.getTowerItemNum(t);
_.TowerModel.setItem(t, o - 1);
}
};
e.prototype.addDisplay = function(t) {
this.playerContainer.addChild(t);
this.displayList.push(t);
var e = t.getComponent(G.MpActorMediator);
H.BattlePlayMgr.juggler.add(e.skeleton);
};
e.prototype.removeDisplay = function(t) {
H.BattlePlayMgr.juggler.removeByNode(t);
var e = this.displayList.indexOf(t);
e >= 0 && this.displayList.splice(e, 1);
this.playerContainer.removeChild(t);
t.destroy();
};
e.prototype.checkPveBattle = function() {
if (!this.isSort) {
this.isSort = !0;
for (var t in this.actorDic) {
var e = this.actorDic[t].npcID;
if (e) {
var o = T.getItem(e, "npc");
if (o && o.plotAI) {
this.sortCondition(o.plotAI);
for (var i = 0; i < o.plotAI.length; i++) {
var n = o.plotAI[i], r = T.getItem(n, "showai");
if (r && !r.battletype) return !1;
for (var a = 0; a < r.battletype.length; a++) return 0 != r.battletype[a];
}
}
}
}
}
return !1;
};
e.prototype.sortCondition = function(t) {
for (var e = [], o = [], i = 0; i < t.length; ++i) {
var n = t[i], r = T.getItem(n, "showai"), a = r.condition.split("|");
1 == r.dialogetype ? 11 == a[0] || 12 == a[0] ? e.unshift(t[i]) : e.push(t[i]) : 11 == a[0] || 12 == a[0] ? o.unshift(t[i]) : r.condition.indexOf(",") >= 0 || r.condition.indexOf("|") >= 0 ? o.splice(e.length, 0, t[i]) : o.push(t[i]);
}
for (var s = 0; s < e.length; s++) {
var l = e[s];
this.chatArr.push(l);
}
for (var c = 0; c < o.length; c++) {
var p = o[c];
this.chatArr.push(p);
}
};
e.prototype.checkPlayComplete = function() {
this.isPause = !1;
this.allItemPlayComplete();
};
e.prototype.checkPuase = function(t) {
for (var e = 0, o = 0; o < this.chatArr.length; o++) {
var i = this.chatArr[o], n = T.getItem(i, "showai");
this.curBubbleIndex = Number(n.bubble) - 1;
if (n.condition.indexOf(",") >= 0) {
for (var r = n.condition.split(","), a = 0; a < r.length; ++a) this.checkAllConditon(r[a], t) && e++;
if (e == r.length) {
this.flag = !0;
this.aiContent = n;
this.chatArr.splice(o, 1);
}
} else for (r = n.condition.split("|"), a = 0; a < r.length; ++a) if (this.checkAllConditon(r[a], t)) {
this.flag = !0;
this.aiContent = n;
this.chatArr.splice(o, 1);
}
if (this.flag) break;
}
};
e.prototype.ReadText = function(t) {
var e = this.idArr, o = this.idArr.shift(), i = (this.aiContent.interval + 1) / 1e3, n = this.aiContent.shake;
if (this.txtIndex == this.txtArr.length) {
this.txtIndex = 0;
this.idArr = [];
this.txtArr = [];
for (var r in this.actorDic) this.actorDic[r].bubblePanel.node.active = !1;
this.mediator.mpBubbleBtn.active = !1;
this.mediator.enableBtns(!0, this.myActor.dead());
this.isPause = !1;
this.allItemPlayComplete();
} else {
if (o) for (var a = 0; a < o.length; a++) e[this.txtIndex], I.RoleBaseInfo.roleID, 
this.actorDic[o[a]].bubbleUpLabel(A.getText(this.txtArr[this.txtIndex]), .75 * i, t, n);
this.txtIndex++;
}
};
e.prototype.checkAllConditon = function(t, e) {
var o = t.split(":"), i = parseInt(o[0]), n = parseInt(o[1]);
if (e[3] || 1 == e) if (1 == i) {
if ("string" == typeof e[3]) return (f = this.actorDic[e[3]]).hp / f.hpMax * 100 <= n;
} else if (2 == i) {
if ("string" == typeof e[3]) return (f = this.actorDic[e[3]]).hp / f.hpMax * 100 > n;
} else if (3 == i) for (var r in this.actorDic) this.actorDic[r]; else if (4 == i) for (var r in this.actorDic) this.actorDic[r]; else if (5 == i) {
if ("string" == typeof e[3]) return (f = this.actorDic[e[3]]).mp / f.mpMax * 100 <= n;
} else {
if (6 == i) return e[1].r == n;
if (7 == i) {
if ("string" == typeof e[3]) return (f = this.actorDic[e[3]]).hasEffect(n);
} else if (8 == i) {
if ("string" == typeof e[3]) return e[4][0] == n;
} else if (9 == i) {
if ("string" == typeof e[3]) return (d = e[5]) > 0 && d == n;
} else {
if (12 == i) {
var a = [], s = [], l = 0;
for (var c in this.pData.estats) c.indexOf("npc") >= 0 ? s.push(c) : a.push(c);
for (var p = 0; p < a.length; p++) if (0 == this.pData.estats[a[p]]) return !0;
for (p = 0; p < s.length; p++) 0 == this.pData.estats[s[p]] && l++;
return l == s.length;
}
if (13 == i) {
var h = 0;
for (var c in this.pData.estats) c.indexOf("npc") < 0 && 0 == this.pData.estats[c] && h++;
return h >= n;
}
if (14 == i) {
h = 0;
for (var c in this.pData.estats) c.indexOf("npc") >= 0 && 0 == this.pData.estats[c] && h++;
return h >= n;
}
if (15 == i) {
if ("string" != typeof e[3]) return e[4][0] == n;
} else if (16 == i) {
var u = 0;
for (var c in this.actorDic) if (c == I.RoleBaseInfo.roleID.toString()) {
var f = this.actorDic[c];
u += Math.abs(f.dmg);
}
if (u >= n) return !0;
} else if (17 == i) {
if ("string" != typeof e[3]) {
var d;
return (d = e[5]) > 0 && d == n;
}
} else if (18 == i) {
if ("string" != typeof e[3]) return (f = this.actorDic[e[3]]).hasEffect(n);
} else if (19 == i) {
if ("string" != typeof e[3]) return (f = this.actorDic[e[3]]).hp / f.hpMax * 100 <= n;
} else if (20 == i) {
if ("string" != typeof e[3]) return (f = this.actorDic[e[3]]).hp / f.hpMax * 100 > n;
} else if (21 == i) {
if ("string" != typeof e[3]) return (f = this.actorDic[e[3]]).mp / f.mpMax * 100 <= n;
} else if (22 == i) {
u = 0;
for (var c in this.actorDic) {
if (c != I.RoleBaseInfo.roleID.toString()) {
f = this.actorDic[c];
u = Math.abs(f.dmg);
}
if (u >= n) return !0;
}
}
}
} else if (11 == i) return !0;
return !1;
};
e.prototype.dialogueCamp = function(t, e, o) {
void 0 === e && (e = null);
switch (t) {
case "1":
this.txtArr.push(o);
this.idArr.push([ I.RoleBaseInfo.roleID.toString() ]);
break;

case "2":
var i = [];
for (var n in this.actorDic) this.actorDic[n].npcID == e && i.push(n);
if (i.length > 0) {
this.txtArr.push(o);
this.idArr.push(i);
}
break;

case "3":
var r = [];
for (var n in this.pData.estats) n.indexOf("npc") < 0 && r.push(n);
if (r.length > 0) {
this.txtArr.push(o);
this.idArr.push(r);
}
break;

case "4":
var a = [];
for (var n in this.pData.estats) n.indexOf("npc") >= 0 && a.push(n);
if (a.length > 0) {
this.txtArr.push(o);
this.idArr.push(a);
}
break;

case "5":
var s = [];
for (var n in this.pData.estats) 0 == this.pData.estats[n] && s.push(n);
if (s.length > 0) {
this.txtArr.push(o);
this.idArr.push(s);
}
break;

case "6":
var l = [];
for (var n in this.pData.estats) n.indexOf("npc") < 0 && 0 == this.pData.estats[n] && l.push(n);
if (l.length > 0) {
this.txtArr.push(o);
this.idArr.push(l);
}
break;

case "7":
var c = [];
for (var n in this.pData.estats) n.indexOf("npc") >= 0 && 0 == this.pData.estats[n] && c.push(n);
if (c.length > 0) {
this.txtArr.push(o);
this.idArr.push(c);
}
break;

case "8":
var p = [];
for (var n in this.pData.estats) 0 != this.pData.estats[n] && p.push(n);
if (p.length > 0) {
this.txtArr.push(o);
this.idArr.push(p);
}
break;

case "9":
var h = [];
for (var n in this.pData.estats) n.indexOf("npc") < 0 && 0 != this.pData.estats[n] && h.push(n);
if (h.length > 0) {
this.txtArr.push(o);
this.idArr.push(h);
}
break;

case "10":
var u = [];
for (var n in this.pData.estats) n.indexOf("npc") >= 0 && 0 != this.pData.estats[n] && u.push(n);
if (u.length > 0) {
this.txtArr.push(o);
this.idArr.push(u);
}
break;

case "11":
var f = [];
for (var n in this.pData.estats) 0 == this.actorDic[n].sex && f.push(n);
if (f.length > 0) {
this.txtArr.push(o);
this.idArr.push(f);
}
break;

case "12":
var d = [];
for (var n in this.pData.estats) 1 == this.actorDic[n].sex && d.push(n);
if (d.length > 0) {
this.txtArr.push(o);
this.idArr.push(d);
}
break;

case "13":
var g = [];
for (var n in this.pData.estats) 0 == this.actorDic[n].sex && n.indexOf("npc") < 0 && g.push(n);
if (g.length > 0) {
this.txtArr.push(o);
this.idArr.push(g);
}
break;

case "14":
var m = [];
for (var n in this.pData.estats) 0 == this.actorDic[n].sex && n.indexOf("npc") >= 0 && m.push(n);
if (m.length > 0) {
this.txtArr.push(o);
this.idArr.push(m);
}
break;

case "15":
var y = [];
for (var n in this.pData.estats) 1 == this.actorDic[n].sex && n.indexOf("npc") < 0 && y.push(n);
if (y.length > 0) {
this.txtArr.push(o);
this.idArr.push(y);
}
break;

case "16":
var v = [];
for (var n in this.pData.estats) 1 == this.actorDic[n].sex && n.indexOf("npc") >= 0 && v.push(n);
if (v.length > 0) {
this.txtArr.push(o);
this.idArr.push(v);
}
}
};
return r([ W ], e);
}(cc.Component);
o.MPBattleUIBase = K;
cc._RF.pop();
}, {
"../../battlesystem//utils/WeaponTypes": "WeaponTypes",
"../../battlesystem/SkillTypes": "SkillTypes",
"../../core/events/MessageCenter": "MessageCenter",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../mgrs/BattlePlayMgr": "BattlePlayMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/GSceneMgr": "GSceneMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"../../models/CopyTeamModel": "CopyTeamModel",
"../../models/InventoryDB": "InventoryDB",
"../../models/ItemQuickUseModel": "ItemQuickUseModel",
"../../models/SkillTable": "SkillTable",
"../../models/TowerModel": "TowerModel",
"../../models/vos/PlayerInfo": "PlayerInfo",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../models/wSocket/WebSocketModel": "WebSocketModel",
"../../utils/EvName": "EvName",
"../../utils/MadUtilsTS": "MadUtilsTS",
"../battle/btcomps/ActorDir": "ActorDir",
"../battle/btcomps/ItemSelectView": "ItemSelectView",
"../battle/btcomps/Juggler": "Juggler",
"../battle/btcomps/QuickUseView": "QuickUseView",
"../battle/btcomps/UltSkSelectionPane": "UltSkSelectionPane",
"../uicomponents/Alert": "Alert",
"./MPUIMediator": "MPUIMediator",
"./MpActorMediator": "MpActorMediator",
"./MpPlayerInfo": "MpPlayerInfo",
"./SelectionMark": "SelectionMark",
"./actionplayers/ActionFactory": "ActionFactory",
"./mpactors/MovNpcActor": "MovNpcActor",
"./mpactors/MpActor": "MpActor",
"./mpactors/MpPartnerActor": "MpPartnerActor",
"./mpactors/NpcActor": "NpcActor",
"./mpactors/PlayerActor": "PlayerActor",
"./plots/PlotFactory": "PlotFactory"
} ],