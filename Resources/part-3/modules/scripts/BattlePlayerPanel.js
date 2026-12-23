BattlePlayerPanel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bba32VWEp9Hw6uDGOUH/X6X", "BattlePlayerPanel");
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
o.BattlePlayerPanel = void 0;
var a = t("../../gameconfigs/CFMgr"), s = t("../../gameconfigs/LangMgr"), l = t("../../core/events/MessageCenter"), c = t("../../utils/EvName"), p = t("./btcomps/BattleDesHelper"), h = t("./btcomps/BattleNumber"), u = t("./btcomps/PrgInfo"), f = t("../../mgrs/GSceneMgr"), d = t("../../mgrs/BattlePlayMgr"), g = t("./panelscripts/FSceneBase"), m = t("../../models/vos/RoleBaseInfo"), y = t("../../mgrs/GameSettings"), v = t("../../core/events/CustomEvent"), _ = t("../../mgrs/SoundMgr"), S = t("../../models/LogModel"), M = t("../../mgrs/LoginMgr"), I = t("../../models/RoleOtherInfo"), E = t("../uicomponents/UIComponent"), T = t("../../mgrs/BundleMgr"), b = t("../../core/ui/mgrs/PopUpMgr"), C = t("../../mgrs/LayerMgr"), A = cc._decorator, k = A.ccclass, N = A.property, R = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.hpBar1 = null;
e.hpBar2 = null;
e.mpBar1 = null;
e.mpBar2 = null;
e.name1 = null;
e.name2 = null;
e.buffs1 = null;
e.nerfs1 = null;
e.buffs2 = null;
e.nerfs2 = null;
e.scrollView = null;
e.fightSceneNode = null;
e.battleRound = null;
e.rBonusLabel = null;
e.speedBtn = null;
e.speedBgs = [];
e.bubbleSpeedBtn = null;
e.buffBtn1 = null;
e.buffBtn2 = null;
e._player2 = null;
e.sceneID = "";
e.playingTxt = !1;
e.resizeScrollView = !1;
e._round = -1;
e.playList = [];
e.txtPlayingQueue = [];
e.txtList = [];
e.btDesHelper = new p.BattleDesHelper();
e.bs = null;
e._gap = .5;
e.battleDesList = [];
e.fightScene = null;
e._curPlayData = null;
e.playIndex = 0;
e._curtime = 0;
e.count = 0;
e.pt = cc.v3();
e.maxSpeed = 3;
e.curSpeed = 1;
e.txtArr = [];
e.resolve = null;
e.bubblePosX = null;
e.txtIndex = 0;
e.actionData = [];
e.curBubbleIndex = 0;
e.isBegin = !1;
e.isEnd = !1;
e.beginArr = [];
e.gameOver = !1;
e.chatArr = [];
e.shake = !1;
e.isBubblePlot = !1;
e.buffDatas = [];
e.buffbtnXs = [];
e.emLabelXs = [];
e.callBack = null;
e.displayData = null;
e.actionIndex = 0;
e.is238Buff1 = !1;
e.is238BuffFirst1 = !1;
e.is238Buff2 = !1;
e.is238BuffFirst2 = !1;
e.fadeawayMask = null;
return e;
}
Object.defineProperty(e.prototype, "round", {
get: function() {
return this._round;
},
set: function(t) {
if (t !== this._round) {
this._round = t;
var e = new v.CustomEvent(c.EvName.ROUND_CHANGED, !0);
e.data = t;
this.node.dispatchEvent(e);
}
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "player1", {
get: function() {
return this.bs.entityA;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "player2", {
get: function() {
return this.bs.entityB;
},
set: function(t) {
this._player2 = t;
},
enumerable: !1,
configurable: !0
});
e.prototype.rebirth = function() {
this.refreshStatus();
this.fightScene && this.fightScene.rebirthPlayer1();
};
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
this.name1 = this.getPathByNode("fight_bg/label1").getComponent(cc.Label);
this.name2 = this.getPathByNode("fight_bg/label2").getComponent(cc.Label);
this.buffs1 = this.getPathByNode("buffNode1/buffs1").getComponent(cc.Label);
this.nerfs1 = this.getPathByNode("buffNode1/nerfs1").getComponent(cc.Label);
this.buffs2 = this.getPathByNode("buffNode2/buffs2").getComponent(cc.Label);
this.nerfs2 = this.getPathByNode("buffNode2/nerfs2").getComponent(cc.Label);
this.emLabel1 = this.getPathByNode("emLabel1").getComponent(cc.Label);
this.emLabel2 = this.getPathByNode("emLabel2").getComponent(cc.Label);
this.emLabelXs.push(this.emLabel1.node.x);
this.emLabelXs.push(this.emLabel2.node.x);
this.maxSpeed = m.RoleBaseInfo.isvip ? a.getConstByID(131) : a.getConstByID(130);
l.MessageCenter.on(c.EvName.BATTLE_UPDATE_STATUS, function(t, o) {
e.updateStatus(o);
}, this);
l.MessageCenter.on(c.EvName.UPDATE_STATUS_WITH_SEG, function(t, o) {
var i = o.n - o.index;
if (1 == i) e.updateStatus(o.status); else {
var n = o.status.playerInfos;
if (!n) return;
var r = n[0] - e.hpBar1.getValue(), a = 0;
if (e.is238Buff1) if (e.is238BuffFirst1) {
r = n[6] - e.mpBar1.getValue();
a = e.mpBar1.getValue() + r / i;
e.hpBar1.scrollVTo(a);
} else {
e.is238BuffFirst1 = !0;
r = n[6] - e.hpBar1.getValue();
a = e.hpBar1.getValue() + r / i;
e.hpBar1.scrollVTo(a);
} else {
a = e.hpBar1.getValue() + r / i;
e.hpBar1.scrollVTo(a);
r = n[1] - e.hpBar1.getLimit();
a = e.hpBar1.getLimit() + r / i;
e.hpBar1.scrollLmtTo(a);
r = n[2] - e.hpBar1.getMax();
a = e.hpBar1.getMax() + r / i;
e.hpBar1.setMax(a);
}
e.hpBar1.setValueSD(n[8]);
if (e.is238Buff2) if (e.is238BuffFirst2) {
r = n[7] - e.mpBar2.getValue();
a = e.mpBar2.getValue() + r / i;
e.hpBar2.scrollVTo(a);
} else {
e.is238BuffFirst2 = !0;
r = n[7] - e.hpBar2.getValue();
a = e.hpBar2.getValue() + r / i;
e.hpBar2.scrollVTo(a);
} else {
r = n[3] - e.hpBar2.getValue();
a = e.hpBar2.getValue() + r / i;
e.hpBar2.scrollVTo(a);
r = n[4] - e.hpBar2.getLimit();
a = e.hpBar2.getLimit() + r / i;
e.hpBar2.scrollLmtTo(a);
r = n[5] - e.hpBar2.getMax();
a = e.hpBar2.getMax() + r / i;
e.hpBar2.setMax(a);
}
e.hpBar2.setValueSD(n[9]);
r = n[6] - e.mpBar1.getValue();
a = e.mpBar1.getValue() + r / i;
e.mpBar1.scrollVTo(a);
r = n[7] - e.mpBar2.getValue();
a = e.mpBar2.getValue() + r / i;
e.mpBar2.scrollVTo(a);
}
}, this);
this.node.on(c.EvName.ACTION_PLAY_FINISHED, function() {
e.oneOver();
}, this);
this.node.on(c.EvName.ANIM_ROUND_COMPLETE, function(t) {
for (var o = t.data; e.playList.length > 0 && !(e.playList[0].r > o + 1); ) e.txtPlayingQueue.push(e.playList.shift());
t.cb && (e.callBack = t.cb);
e.txtPlayingQueue.length > 0 && !e.playingTxt && e.playNextRoundTxts();
}, this);
l.MessageCenter.on(c.EvName.DISPLAY_LAST_DMG, function(t, o) {
o.hasOwnProperty("dmg") && (e.displayData = {
dmg: o.dmg,
sc: o.sc,
sc2: o.sc2
});
}, this);
l.MessageCenter.on(c.EvName.DISPLAY_PARTNER, function(t, o) {
if (1 == o.Type) {
var i = new cc.Node();
i.addComponent(cc.Sprite);
e.fightSceneNode.addChild(i);
i.x = -500;
i.y = 155;
if (o.text) {
var n = new cc.Node();
n.setContentSize(230, 51);
n.color = new cc.Color(0, 0, 0, 255);
var r = n.addComponent(cc.Label);
n.x = 77.212;
n.y = 60.482;
r.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
r.verticalAlign = cc.Label.VerticalAlign.CENTER;
r.fontSize = 30;
r.lineHeight = 30;
r.overflow = cc.Label.Overflow.SHRINK;
r.enableWrapText = !0;
i.addChild(n);
r.string = o.text;
}
e.setSpriteFrame(i, o.path, !0, function() {
cc.tween(i).to(.5, {
position: cc.v3(0, 155, 0)
}).delay(1).call(function() {
i.removeFromParent();
}).start();
});
}
}, this);
f.GSceneMgr.hideScene();
_.SoundMgr.stopMusic();
(M.LoginMgr.checkMiniGame() || M.LoginMgr.checkMiniH5()) && (this.speedBtn.getComponent(cc.Widget).top += 20);
this.buffbtnXs.push(this.buffBtn1.x);
this.buffbtnXs.push(this.buffBtn2.x);
this.addButtonListen(this.buffBtn1, this, this.bufffBtn1OnClick);
this.addButtonListen(this.buffBtn2, this, this.bufffBtn2OnClick);
};
e.prototype.onSpeedBtnClick = function() {
++this.curSpeed;
this.curSpeed > this.maxSpeed && (this.curSpeed = 1);
y.default.playSpeed = this.curSpeed;
y.default.save();
this.updatePlaySpeed();
};
e.prototype.onBubbleSpeedBtnClick = function() {
1 == this.bubbleSpeedBtn.active && this.changeBubbleSpeed();
};
e.prototype.updatePlaySpeed = function() {
this.curSpeed > this.maxSpeed && (this.curSpeed = this.maxSpeed);
this.curSpeed <= this.speedBgs.length && (this.speedBtn.target.getComponent(cc.Sprite).spriteFrame = this.speedBgs[this.curSpeed - 1]);
this.fightScene && this.fightScene.setPlaySpeed(this.curSpeed);
this._gap = (this.fightScene.sceneType === g.BtSceneType.STATIC_AVATAR ? .12 : .38) / this.curSpeed;
this.fightScene.sceneType === g.BtSceneType.ANIMATED && (y.default.playSpeed >= 3 ? this.fightScene.fsCamera.moveSpeed = 240 : this.fightScene.fsCamera.moveSpeed = 120);
};
e.prototype.setFightScene = function(t) {
this.fightScene = t.getComponent(g.FSceneBase);
this.fightScene.setBattlePlayPanel(this);
this.fightScene.setBs(this.bs);
this.fightSceneNode.addChild(t);
this.refreshStatus();
this.curSpeed = y.default.playSpeed;
this.updatePlaySpeed();
};
e.prototype.setNextFightScene = function() {
this.fightScene.setBs(this.bs);
this.refreshStatus();
this.curSpeed = y.default.playSpeed;
this.updatePlaySpeed();
this.fightScene.isPlaying = !1;
this.battleRound.setNumber(1);
return this.fightScene.moveInscreen();
};
e.prototype.getFightScene = function() {
return this.fightScene && cc.isValid(this.fightScene) ? this.fightScene : null;
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
l.MessageCenter.removeAll(this);
f.GSceneMgr.showScene();
_.SoundMgr.resumeLastMusic();
};
e.prototype.start = function() {
this.battleRound.setNumber(1);
this.bubbleSpeedBtn.active = !1;
this.checkPveBattle();
};
e.prototype.checkPveBattle = function() {
this.bubbleSpeedBtn.active = !1;
if (this.player2._npcID) {
var t = a.getItem(this.player2._npcID, "npc");
if (t && t.plotAI) {
this.isBubblePlot = this.checkBubllePlot(t.plotAI);
if (this.isBubblePlot) {
this.sortCondition(t.plotAI);
this.isBegin = !0;
l.MessageCenter.dispatch(c.EvName.END_PLAY_BUBBLE_BATTLE, !1);
}
}
}
};
e.prototype.pause = function() {
this.playingTxt = !1;
d.BattlePlayMgr.juggler && (d.BattlePlayMgr.juggler.speed = 0);
};
e.prototype.resume = function() {
this.playingTxt = !0;
this.updatePlaySpeed();
};
e.prototype.addPlayItems = function(t, e) {
var o = this;
if (this.isBubblePlot) {
this.beginArr = t;
this.actionData = e;
this.isBegin ? this.contionsData(function() {
o.isBegin = !1;
l.MessageCenter.dispatch(c.EvName.END_PLAY_BUBBLE_BATTLE, !0);
o.startPlayItem(o.beginArr, o.actionData);
}) : this.startPlayItem(t, e);
} else this.startPlayItem(t, e);
};
e.prototype.startPlayItem = function(t, e) {
this.playList = this.playList.concat(t);
!this.playingTxt && this.playList.length > 0 && !this.fightScene.isPlaying && this.startPlay();
if (this.fightScene) {
this.actionIndex = 0;
this.fightScene.playActions(e);
}
};
e.prototype.startPlay = function() {
this.node.dispatchEvent(new cc.Event(c.EvName.START_PLAY_BATTLE, !0));
this.txtPlayingQueue.push(this.playList.shift());
this.playNextRoundTxts();
};
e.prototype.playNextRoundTxts = function() {
if (!this.playingTxt) {
var t = this.txtPlayingQueue.shift();
this.isBubblePlot && l.MessageCenter.dispatch(c.EvName.END_PLAY_BUBBLE_BATTLE, !1);
this._curPlayData = t;
var e = t.frames;
if (e.length > 0) {
this.playingTxt = !0;
if (this.round !== e[0].r) {
this.round = e[0].r;
this.battleRound.setNumber(this.round + 1);
this.txtList.push({
description: s.getText("365").replace(/\[33\]/g, (this.round + 1).toString())
});
var o = 30;
this.player1 && this.player1.hasOwnProperty("isBoss") && this.player1.isBoss && (o = a.getConst("542"));
if (this.round >= o) {
var i = 20 * (this.round - o + 1);
this.rBonusLabel.string = s.getText(833).replace(/\[1\]/, i + "%");
}
}
this.btDesHelper.parse(e, this.txtList);
this.txtList.push({});
this.playIndex = 0;
this._curtime = 0;
}
}
};
e.prototype.sItemOver = function() {
var t = this;
this.count = 0;
this.txtList = [];
this.playIndex = 0;
if (this.txtPlayingQueue.length > 0) this.isBubblePlot ? this.contionsData(function() {
t.playNextRoundTxts();
}) : this.playNextRoundTxts(); else {
0 == this.txtPlayingQueue.length && this.playList.length > 0 && !this.playingTxt && this.oneOver();
this.playList.length <= 0 && this.oneOver();
}
};
e.prototype.oneOver = function() {
this.fightScene.isPlaying || this.playingTxt || this.allItemsOver();
};
e.prototype.allItemsOver = function() {
var t = this;
if (this.bs.over) if (this.isBubblePlot) if (this.isEnd) this.gameComplete(); else {
this.isEnd = !0;
this.contionsData(function() {
t.gameComplete();
});
} else this.gameComplete(); else {
this.node.dispatchEvent(new cc.Event(c.EvName.END_PLAY_BATTLE, !0));
for (var e in this.bs.entityA.skillID2MModelIDRemove) if (0 == this.bs.entityA.skillID2MModelIDRemove[e]) {
delete this.bs.entityA.skillID2MModelID[e];
delete this.bs.entityA.skillID2MModelIDRemove[e];
}
for (var e in this.bs.entityB.skillID2MModelIDRemove) if (0 == this.bs.entityB.skillID2MModelIDRemove[e]) {
delete this.bs.entityB.skillID2MModelID[e];
delete this.bs.entityB.skillID2MModelIDRemove[e];
}
if (this.bs.shapeState) {
console.log("变身====================");
this.fightScene.shapeshifting(!0).then(function() {
t.player2 = t.btDesHelper.player2 = t.bs.entityB;
t.name2.string = t.player2.npcID ? t.player2.name : I.RoleOtherInfo.changeInputWordStr(t.player2.name);
t.bs.shapeState = !1;
t.refreshStatus();
t.chatArr = [];
t.txtArr = [];
t.txtIndex = 0;
t.isBubblePlot = !1;
t.checkPveBattle();
});
}
}
};
e.prototype.gameComplete = function() {
var t = this;
this.fightScene.sceneType === g.BtSceneType.STATIC_AVATAR && this.curSpeed >= 2 ? this.scheduleOnce(function() {
t.node.dispatchEvent(new cc.Event(c.EvName.GAME_COMPLETE, !0));
}, .5) : this.node.dispatchEvent(new cc.Event(c.EvName.GAME_COMPLETE, !0));
};
e.prototype.updateStatus = function(t) {
var e = this;
if (t) {
var o = t.playerInfos;
if (o) {
if (t.buffs && t.buffs.length > 0) {
for (var i = !1, n = 0; n < t.buffs[0].length; n++) if ((r = t.buffs[0][n]) && 238 == a.getItem(r.id, "buff").Effect) {
i = !0;
if (!this.is238Buff1) if (this.fightScene.sceneType !== g.BtSceneType.STATIC_AVATAR) this.fightScene.player1Sc.aniCallBack = function() {
e.setSpriteFrameName(e.hpBar1.pBar1.barSprite.node, "ui/spbattle/battlepanel", "bar_hp_7");
e.setSpriteFrame(e.mpBar1.pBar1.barSprite.node, "ui/degree/neili/neilixue");
e.is238Buff1 = !0;
e.hpBar1.scrollVTo(e.mpBar1.getValue());
e.hpBar1.setMax(e.mpBar1.getMax());
e.hpBar1.setLimit(e.mpBar1.getMax());
}; else {
this.setSpriteFrameName(this.hpBar1.pBar1.barSprite.node, "ui/spbattle/battlepanel", "bar_hp_7");
this.setSpriteFrame(this.mpBar1.pBar1.barSprite.node, "ui/degree/neili/neilixue");
this.is238Buff1 = !0;
this.hpBar1.scrollVTo(this.mpBar1.getValue());
this.hpBar1.setMax(this.mpBar1.getMax());
this.hpBar1.setLimit(this.mpBar1.getMax());
}
break;
}
i || (this.is238Buff1 = !1);
if (!this.is238Buff1) {
this.setSpriteFrameName(this.hpBar1.pBar1.barSprite.node, "ui/spbattle/battlepanel", "bar_hp_1");
this.setDegreeMp(this.mpBar1.pBar1.barSprite.node, this.player1.degreeLv);
if (this.hpBar1.tmpLimit != o[1]) {
this.hpBar1.setLimit(this.hpBar1.tmpLimit);
this.hpBar1.tmpLimit = o[1];
}
if (this.hpBar1.tmpMax != o[2]) {
this.hpBar1.setMax(this.hpBar1.tmpMax);
this.hpBar1.tmpMax = o[2];
}
}
i = !1;
for (n = 0; n < t.buffs[1].length; n++) {
var r;
if ((r = t.buffs[1][n]) && 238 == a.getItem(r.id, "buff").Effect) {
i = !0;
if (!this.is238Buff2) if (this.fightScene.sceneType !== g.BtSceneType.STATIC_AVATAR) this.fightScene.player2Sc.aniCallBack = function() {
e.setSpriteFrameName(e.hpBar2.pBar1.barSprite.node, "ui/spbattle/battlepanel", "bar_hp_7");
e.setSpriteFrame(e.mpBar2.pBar1.barSprite.node, "ui/degree/neili/neilixue");
e.is238Buff2 = !0;
e.hpBar2.scrollVTo(e.mpBar2.getValue());
e.hpBar2.setMax(e.mpBar2.getMax());
e.hpBar2.setLimit(e.mpBar2.getMax());
}; else {
this.setSpriteFrameName(this.hpBar2.pBar1.barSprite.node, "ui/spbattle/battlepanel", "bar_hp_7");
this.setSpriteFrame(this.mpBar2.pBar1.barSprite.node, "ui/degree/neili/neilixue");
this.is238Buff2 = !0;
this.hpBar1.scrollVTo(this.mpBar1.getValue());
this.hpBar1.setMax(this.mpBar1.getMax());
this.hpBar1.setLimit(this.mpBar1.getMax());
}
break;
}
}
i || (this.is238Buff2 = !1);
if (!this.is238Buff2) {
this.setSpriteFrameName(this.hpBar2.pBar1.barSprite.node, "ui/spbattle/battlepanel", "bar_hp_1");
this.setDegreeMp(this.mpBar2.pBar1.barSprite.node, this.player2.degreeLv);
if (this.hpBar2.tmpLimit != o[4]) {
this.hpBar2.setLimit(this.hpBar2.tmpLimit);
this.hpBar2.tmpLimit = o[4];
}
if (this.hpBar2.tmpMax != o[5]) {
this.hpBar2.setMax(this.hpBar2.tmpMax);
this.hpBar2.tmpMax = o[5];
}
}
}
var s = this.player1.mp.finalValue, p = this.player2.mp.finalValue;
this.mpBar1.setMax(s);
this.mpBar2.setMax(p);
this.mpBar1.setLimit(s);
this.mpBar2.setLimit(p);
if (t.ischangeMp) {
this.mpBar1.scrollVTo(o[6]);
this.mpBar2.scrollVTo(o[7]);
} else {
if (this.is238Buff1) this.hpBar1.scrollVTo(o[6]); else {
this.hpBar1.scrollVTo(o[0]);
this.hpBar1.scrollLmtTo(o[1]);
this.hpBar1.setMax(o[2]);
}
this.hpBar1.setValueSD(o[8]);
this.mpBar1.scrollVTo(o[6]);
if (this.is238Buff2) this.hpBar2.scrollVTo(o[7]); else {
this.hpBar2.scrollVTo(o[3]);
this.hpBar2.scrollLmtTo(o[4]);
this.hpBar2.setMax(o[5]);
}
this.hpBar2.setValueSD(o[9]);
this.mpBar2.scrollVTo(o[7]);
}
}
if (!t.ischangeMp) {
if (t.buffs && t.buffs.length > 0) {
this.buffs1.string = this.genStateEffectDes(t.buffs[0]);
this.nerfs1.string = this.genStateEffectDes(t.buffs[2], this.player1.isEquipSkillFdcf);
this.buffs2.string = this.genStateEffectDes(t.buffs[1]);
this.nerfs2.string = this.genStateEffectDes(t.buffs[3], this.player2.isEquipSkillFdcf);
this.emLabel1.string = "";
var h = o[10];
h > 0 && this.setEmotionStr(this.emLabel1, t.buffs[0], h);
this.emLabel2.string = "";
(h = o[11]) > 0 && this.setEmotionStr(this.emLabel2, t.buffs[1], h);
this.buffDatas = t.buffs;
l.MessageCenter.dispatch(c.EvName.UPDATE_BUFF_UI, this.buffDatas);
}
this.fightScene.updateStatus(t);
}
}
};
e.prototype.genStateEffectDes = function(t, e) {
void 0 === e && (e = !1);
for (var o = [], i = null, n = 2, r = 0; r < t.length; r++) {
var l = t[r];
1 == (p = a.getItem(l.id, "buff")).Type && (n = 1);
270 == p.Effect ? i = l : o.push(l);
}
i && o.unshift(i);
var c = "";
for (r = 0; r < o.length; ++r) {
if (1 == n) {
if (r > 2) break;
} else if (r > 3) break;
var p;
l = o[r];
if (169 != (p = a.getItem(l.id, "buff")).Effect && (!l.dj || 0 != l.ovrlp)) if (270 != p.Effect && 247 != p.Effect) if (9999 == p.round) {
c += "[" + s.getText(p.Name) + "]";
l.dj && (c += "*" + l.ovrlp);
} else if (99999 == p.round) {
c += "[" + s.getText(p.Name) + "]";
l.dj && (c += "*" + l.ovrlp);
} else {
1145 == l.id && e ? c += "[" + s.getText("6000602") + l.rl + "]" : 89 == p.Effect || [ 2376, 2364, 2363 ].indexOf(l.id) >= 0 ? c += "[" + s.getText(p.Name) + "]" : c += "[" + s.getText(p.Name) + l.rl + "]";
2364 != l.id && l.dj && (c += "*" + l.ovrlp);
} else if (l.dmgHp234x) {
if (247 == p.Effect && 0 == l.dmgHp234x) continue;
c += "[" + s.getText(p.Name) + Math.floor(l.dmgHp234x) + "]";
}
}
return c;
};
e.prototype.setEmotionStr = function(t, e, o) {
for (var i = "", n = {
2657: "#FFEC17",
2658: "#FF8417",
2659: "#E01919",
2696: "#FFEC17",
2697: "#FF8417",
2698: "#E01919"
}, r = 0; r < e.length; ++r) {
var l = e[r], c = a.getItem(l.id, "buff");
if (169 == c.Effect) {
i = "[" + s.getText(c.Name) + o + "%]";
t.string = i;
t.node.color = cc.color(n[l.id]);
break;
}
}
};
e.prototype.setBattleSystem = function(t) {
this.bs = t;
var e = this.bs;
this.btDesHelper.player1 = e.entityA;
this.btDesHelper.player2 = e.entityB;
e.entityAs && (this.btDesHelper.p1s = e.entityAs);
e.entityBs && (this.btDesHelper.p2s = e.entityBs);
this.name1.string = I.RoleOtherInfo.changeInputWordStr(this.player1.name);
this.name2.string = this.player2.npcID ? this.player2.name : I.RoleOtherInfo.changeInputWordStr(this.player2.name);
};
e.prototype.setDegreeMp = function(t, e) {
var o = a.getItem(e, "degree");
if (e <= 1) {
this.setSpriteFrameName(t, "ui/spbattle/battlepanel", "bar_mp_1");
t.children[0].active = !1;
} else {
this.setSpriteFrame(t, "ui/degree/neili/" + o.strip);
var i = t.getComponentInChildren(cc.Mask).node, n = [ cc.color(0, 150, 150), cc.color(0, 0, 255), cc.color(216, 0, 230), cc.color(255, 150, 0) ], r = [ cc.color(138, 255, 255), cc.color(160, 160, 255), cc.color(250, 200, 255), cc.color(255, 255, 200) ];
i.getChildByName("neili_lty_00").color = n[e - 2];
i.getChildByName("neili_lty_01").color = r[e - 2];
t.children[0].active = !0;
}
};
e.prototype.setDegreeMps = function() {
this.setDegreeMp(this.mpBar1.pBar1.barSprite.node, this.player1.degreeLv);
this.setDegreeMp(this.mpBar2.pBar1.barSprite.node, this.player2.degreeLv);
};
e.prototype.refreshStatus = function() {
this.hpBar1.setMax(this.player1.hp.finalValue);
this.hpBar1.tmpMax = this.player1.hp.finalValue;
this.hpBar1.setLimit(this.player1.hp.limit);
this.hpBar1.tmpLimit = this.player1.hp.limit;
var t = this.player1.hp.remaining;
this.hpBar1.setValue(t > 0 ? t : 1);
this.hpBar1.setValueSD(this.player1.sd.remaining);
var e = this.player1.mp.finalValue;
this.mpBar1.setMax(e);
this.mpBar1.setLimit(e);
this.mpBar1.setValue(this.player1.mp.remaining);
this.hpBar2.setMax(this.player2.hp.finalValue);
this.hpBar2.tmpMax = this.player2.hp.finalValue;
this.hpBar2.setLimit(this.player2.hp.limit);
this.hpBar2.tmpLimit = this.player2.hp.limit;
var o = this.player2.hp.remaining;
this.hpBar2.setValue(o > 0 ? o : 1);
this.hpBar2.setValueSD(this.player2.sd.remaining);
e = this.player2.mp.finalValue;
this.mpBar2.setMax(e);
this.mpBar2.setLimit(e);
this.mpBar2.setValue(this.player2.mp.remaining);
this.setDegreeMps();
var i = [], n = [];
this.findBuffs(i, n, this.player1);
this.buffs1.string = this.genStateEffectDes(i);
this.nerfs1.string = this.genStateEffectDes(n, this.player1.isEquipSkillFdcf);
this.emLabel1.string = "";
var r = this.player1.emotion.remaining;
r > 0 && this.setEmotionStr(this.emLabel1, i, r);
this.buffDatas[0] = i;
this.buffDatas[2] = n;
this.fightScene.updatePlayer1StEf(i, n, t, this.player1.sd.remaining, this.player1.mp.remaining);
i = [];
n = [];
this.findBuffs(i, n, this.player2);
this.buffs2.string = this.genStateEffectDes(i);
this.nerfs2.string = this.genStateEffectDes(n, this.player2.isEquipSkillFdcf);
this.emLabel2.string = "";
(r = this.player2.emotion.remaining) > 0 && this.setEmotionStr(this.emLabel2, i, r);
this.buffDatas[1] = i;
this.buffDatas[3] = n;
this.fightScene.updatePlayer2StEf(i, n, o, this.player2.sd.remaining, this.player2.mp.remaining);
};
e.prototype.findBuffs = function(t, e, o) {
for (var i = o.statusEffects.begin(); i.data; ) {
var n = i.data;
if (0 != n.id) {
var r = a.getItem(n.id, "buff");
if (r.Name) {
var s = {};
s.id = n.id;
s.rl = n.roundLeft;
s.ovrlp = r.diejia ? n.numOverlap : 0;
s.dj = r.diejia > 0;
if (n.isOverlap) {
s.ovrlp = n.numOverlap;
s.dj = !0;
}
270 == r.Effect ? s.dmgHp234x = n.target.dmgHp234x[0] : 247 == r.Effect && (s.dmgHp234x = n.S);
if (n.numRounds > 0) {
1 == r.Type && e.push(s);
2 == r.Type && t.push(s);
} else if (89 == r.Effect && 2 == r.Type) {
s.cj = !0;
t.push(s);
}
}
}
i.next();
}
};
e.prototype.update = function(t) {
if (this.resizeScrollView) {
this.resizeScrollView = !1;
for (var e = 0, o = 0; o < this.battleDesList.length; ++o) e += (r = this.battleDesList[o]).height + 2;
e > this.scrollView.node.height && this.scrollView.scrollToBottom();
}
if (this.playingTxt) {
this._curtime += t;
var i = Math.floor(this._curtime / this._gap);
if (i >= 1) {
for (o = 0; o < i; ++o) try {
var n = this.txtList[this.playIndex++];
if (n) {
if (n.description) {
var r;
(r = new cc.Node()).anchorX = 0;
r.anchorY = 1;
var a = r.addComponent(cc.Label);
a.verticalAlign = cc.Label.VerticalAlign.TOP;
a.horizontalAlign = cc.Label.HorizontalAlign.LEFT;
a.fontSize = 22;
a.overflow = cc.Label.Overflow.RESIZE_HEIGHT;
a.lineHeight = 23;
a.string = n.description;
a.node.color = cc.color(0, 0, 0, 255);
var s = r.addComponent(cc.Widget);
s.isAlignLeft = !0;
s.isAlignRight = !0;
s.left = 0;
s.right = 0;
this.scrollView.content.addChild(r);
this.battleDesList.push(r);
this.resizeScrollView = !0;
}
this.fightScene.sceneType === g.BtSceneType.STATIC_AVATAR && n.statusInfo && this.updateStatus(n.statusInfo);
n.showHit && this.fightScene.node.emit(c.EvName.SHOW_HIT_EFFECT, n.showHitTarget);
}
if (this.playIndex >= this.txtList.length) {
this.playingTxt = !1;
this.sItemOver();
this.callBack && this.callBack();
this.callBack = null;
break;
}
} catch (t) {
S.logModel.sendLogReq("js error>>> location:bpp, msg: " + t.message + " stack: " + t.stack);
break;
}
this._curtime -= i * this._gap;
}
}
};
e.prototype.doHitPromise = function() {
var t = this;
return new Promise(function(e) {
t.contionsData(e);
t.actionIndex++;
});
};
e.prototype.contionsData = function(t) {
var e = this;
void 0 === t && (t = null);
var o = !1, i = 0, n = [];
if (this.chatArr.length > 0) for (var r = 0; r < this.chatArr.length; ++r) {
var s = this.chatArr[r], p = a.getItem(s, "showai");
this.shake = p.shake;
n = p.condition.indexOf(",") >= 0 ? p.condition.split(",") : p.condition.split("|");
for (var h = 0; h < n.length; ++h) {
if (p.condition.indexOf(",") >= 0) {
this.checkConditon(n[h]) && i++;
i == n.length && (o = !0);
} else o = this.checkConditon(n[h]);
if (!o && r == this.chatArr.length - 1) {
t && t();
break;
}
}
if (o) {
this.chatArr.splice(r, 1);
if (2 == p.dialogetype) this.playPlot(p, t); else {
this.resolve = t;
T.default.loadFrom(T.default.prefabs, "taskUI/TaskFrameWork", cc.Prefab).then(function(t) {
var o = cc.instantiate(t);
b.PopUpMgr.addPopUp(o, C.LayerMgr.popUpLayer);
var i = o.addComponent("newSinglePlot"), n = p.multidata;
i.setData(n, e.gameOver, function() {
e.plotBackResolve();
});
});
}
break;
}
} else {
t && t();
l.MessageCenter.dispatch(c.EvName.END_PLAY_BUBBLE_BATTLE, !0);
}
};
e.prototype.playPlot = function(t, e) {
void 0 === e && (e = null);
this.curBubbleIndex = Number(t.bubble) - 1;
var o = t.multidata, i = (t.interval + 1) / 1e3;
t.zhenping && cc.tween(this.fightSceneNode).by(.1, {
y: -20
}).by(.1, {
y: 20
}).by(.1, {
y: -10
}).by(.1, {
y: 10
}).by(.1, {
x: 20
}).by(.1, {
x: -20
}).by(.1, {
x: 10
}).by(.1, {
x: -10
}).start();
this.playAction(o, i, this.curBubbleIndex, !1, function() {
e && e();
});
};
e.prototype.adjustPosition = function() {
this.bubblePosX = 0;
var t = Math.abs(this.fightScene.player1.x - this.fightScene.player2.x);
t > 550 && (this.fightScene.player1.x > this.fightScene.player2.x ? this.bubblePosX = -70 : this.bubblePosX = 70);
t < 180 && (this.fightScene.player1.x > this.fightScene.player2.x ? this.bubblePosX = (200 - t) / 2 : this.bubblePosX = -(200 - t) / 2);
};
e.prototype.playAction = function(t, e, o, i, n) {
var r = this;
void 0 === e && (e = 1);
void 0 === o && (o = 0);
void 0 === i && (i = !1);
void 0 === n && (n = null);
this.resolve = n;
this.bubbleSpeedBtn.active = !0;
this.txtIndex = 0;
this.txtArr = [];
this.adjustPosition();
for (var a = t.split("|"), s = 0; s < a.length; s++) this.txtArr.push(a[s]);
e || (e = 1);
this.ReadText(this.curBubbleIndex, this.bubblePosX, n);
this.schedule(function() {
r.ReadText(r.curBubbleIndex, r.bubblePosX, r.resolve);
}, e, this.txtArr.length - this.txtIndex);
};
e.prototype.changeBubbleSpeed = function() {
var t = this;
this.unscheduleAllCallbacks();
this.ReadText(this.curBubbleIndex, this.bubblePosX, this.resolve);
this.txtIndex <= this.txtArr.length && 0 != this.txtIndex && this.schedule(function() {
t.ReadText(t.curBubbleIndex, t.bubblePosX, t.resolve);
}, 1, this.txtArr.length - this.txtIndex);
};
e.prototype.ReadText = function(t, e, o) {
var i = this.fightScene.player1.getComponentInChildren("newSingleBubble"), n = this.fightScene.player2.getComponentInChildren("newSingleBubble");
if (this.txtIndex == this.txtArr.length) {
this.txtIndex++;
this.bubbleSpeedBtn.active = !1;
i.cleanBubble();
n.cleanBubble();
o && o();
} else if (this.txtArr[this.txtIndex]) {
i.bubbleUpLabel(s.getText(this.txtArr[this.txtIndex]), t, !1, e);
i.shakeBubble(this.shake, 1);
this.shake = !1;
this.txtIndex++;
}
};
e.prototype.plotBackResolve = function() {
this.resolve && this.resolve();
};
e.prototype.checkBubllePlot = function(t) {
for (var e = 0; e < t.length; ++e) {
var o = t[e];
if (a.getItem(o, "showai")) return !0;
}
return !1;
};
e.prototype.sortCondition = function(t) {
for (var e = [], o = [], i = 0; i < t.length; ++i) {
var n = t[i], r = a.getItem(n, "showai"), s = r.condition.split("|");
1 == r.dialogetype ? 11 == s[0] || 12 == s[0] || 6 == s[0] ? e.unshift(t[i]) : e.push(t[i]) : 11 == s[0] || 12 == s[0] || 6 == s[0] ? o.unshift(t[i]) : r.condition.indexOf(",") >= 0 || r.condition.indexOf("|") >= 0 ? o.splice(e.length, 0, t[i]) : o.push(t[i]);
}
for (var l = 0; l < e.length; l++) {
var c = e[l];
this.chatArr.push(c);
}
for (var p = 0; p < o.length; p++) {
var h = o[p];
this.chatArr.push(h);
}
};
e.prototype.checkConditon = function(t) {
var e = t.split(":"), o = parseInt(e[0]), i = parseInt(e[1]), n = [], r = null, a = null;
if (this.isBegin) return 11 == o;
if (this.isEnd) return 12 == o;
if (this.fightScene.sceneType != g.BtSceneType.STATIC_AVATAR) if (0 == this.playList.length) {
if (0 == this.actionData.length) return !1;
if (2 != this.actionData.length) {
r = this.actionData[0][0];
a = this.actionData[0][1];
}
} else n = this.actionData[0]; else for (var s = 0; s < this.actionData.length; s++) n.push(this.actionData[s][0]);
if (n && 0 != n.length) {
r = n[0];
a = n[1];
}
0 != this.player1.hp._remaining && 0 != this.player2.hp._remaining || (this.gameOver = !0);
if (a || r) {
if (1 == o) return this.player2.hp._remaining / this.player2.hp._limit * 100 <= i;
if (2 == o) return this.player2.hp._remaining / this.player2.hp._limit * 100 > i;
if (3 == o) ; else if (4 == o) ; else {
if (5 == o) return this.player2.mp / this.player2.mpMax * 100 <= parseInt(e[1]);
if (6 == o) return this.round + 1 == i;
if (7 == o) {
var l = [];
if (a) {
a.fStatus.buffs && (l = a.fStatus.buffs);
for (s = 0; s < l.length; s++) for (var c = 0; c < l[s].length; c++) if (l[s][c].id == i) return !0;
}
return !1;
}
if (8 == o) {
var p = null;
a && a.btInfo && a.btInfo.skillID && (p = a.btInfo.skillID);
return p == i.toString();
}
if (9 == o) {
var h = null;
a && a.itemid && (h = a.itemid);
return h > 0 && h == i;
}
if (13 == o) ; else if (14 == o) ; else {
if (15 == o) {
p = null;
r && r.btInfo && r.btInfo.skillID && (p = r.btInfo.skillID);
return p == i.toString();
}
if (16 == o) {
var u = 0;
if (r && r.btInfo) for (s = 0; s < r.btInfo.hits.length; s++) u += r.btInfo.hits[s].dmg;
return u > i;
}
if (17 == o) {
h = null;
r && r.itemid && (h = r.itemid);
return h > 0 && h == i;
}
if (18 == o) {
l = [];
if (r) {
r.fStatus.buffs && (l = r.fStatus.buffs);
for (s = 0; s < l.length; s++) for (c = 0; c < l[s].length; c++) if (l[s][c].id == i) return !0;
}
return !1;
}
if (19 == o) return this.player1.hp._remaining / this.player1.hp._limit * 100 <= i;
if (20 == o) return this.player1.hp._remaining / this.player1.hp._limit * 100 > i;
if (21 == o) return this.player1.mp.remaining / this.player1.mp.finalValue * 100 <= parseInt(e[1]);
if (22 == o) {
u = 0;
if (a && a.btInfo) for (s = 0; s < a.btInfo.hits.length; s++) u += a.btInfo.hits[s].dmg;
return u > i;
}
if (23 == o && this.actionData[this.actionIndex]) {
var f = this.actionData[this.actionIndex][1];
if (f && f.fStatus && f.fStatus.playerInfos) return f.fStatus.playerInfos[3] / f.fStatus.playerInfos[5] * 100 <= i;
var d = this.actionData[this.actionIndex][0];
if (d && d.fStatus && d.fStatus.playerInfos) return d.fStatus.playerInfos[3] / d.fStatus.playerInfos[5] * 100 <= i;
}
}
}
}
return !1;
};
e.prototype.bufffBtn1OnClick = function() {
for (var t = [], e = 0; e < this.buffDatas[0].length; e++) {
var o = this.buffDatas[0][e];
if (169 != (n = a.getItem(o.id, "buff")).Effect && !(o.dj && 0 == o.ovrlp || 247 == n.Effect && 0 == o.dmgHp234x)) {
o.color = "#24FF00";
t.push(o);
}
}
var i = [];
for (e = 0; e < this.buffDatas[2].length; e++) {
o = this.buffDatas[2][e];
var n = a.getItem(o.id, "buff");
if (!o.dj || 0 != o.ovrlp) {
o.color = "#FF0000";
270 == n.Effect ? t.push(o) : i.push(o);
}
}
Array.prototype.push.apply(t, i);
0 != t.length && this.showBuffUI({
playerName: I.RoleOtherInfo.changeInputWordStr(this.player1.name),
buffs: t,
markType: 0
});
};
e.prototype.bufffBtn2OnClick = function() {
for (var t = [], e = 0; e < this.buffDatas[1].length; e++) {
var o = this.buffDatas[1][e];
if (169 != (n = a.getItem(o.id, "buff")).Effect && !(o.dj && 0 == o.ovrlp || 247 == n.Effect && 0 == o.dmgHp234x)) {
o.color = "#24FF00";
t.push(o);
}
}
var i = [];
for (e = 0; e < this.buffDatas[3].length; e++) {
o = this.buffDatas[3][e];
var n = a.getItem(o.id, "buff");
if (!o.dj || 0 != o.ovrlp) {
o.color = "#FF0000";
270 == n.Effect ? t.push(o) : i.push(o);
}
}
Array.prototype.push.apply(t, i);
0 != t.length && this.showBuffUI({
playerName: this.player2.npcID ? this.player2.name : I.RoleOtherInfo.changeInputWordStr(this.player2.name),
buffs: t,
markType: 1
});
};
e.prototype.showBuffUI = function(t) {
T.default.prefabs.load("battle/buffUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
b.PopUpMgr.addPopUp(i, C.LayerMgr.popUpLayer, b.Modal.Translucent, !0);
i.addComponent("BuffUI").setData(t);
});
};
e.prototype.updateBuffBtnPos = function(t, e) {
if (t.x < e.x) {
this.buffBtn1.x = this.buffbtnXs[0];
this.buffBtn2.x = this.buffbtnXs[1];
this.emLabel1.node.x = this.emLabelXs[0];
this.emLabel2.node.x = this.emLabelXs[1];
} else {
this.buffBtn1.x = this.buffbtnXs[1];
this.buffBtn2.x = this.buffbtnXs[0];
this.emLabel1.node.x = this.emLabelXs[1];
this.emLabel2.node.x = this.emLabelXs[0];
}
};
e.prototype.showTotalDmg = function() {
if (this.displayData) {
var t = Math.floor(this.displayData.dmg), e = this.displayData.sc, o = this.displayData.sc2;
if (e.pos.x < o.pos.x) {
var i = (n = this.getPathByNode("totaldamage1")).getComponent(cc.Label);
i.string = "-" + t;
cc.tween(n).delay(1).call(function() {
i.string = "";
}).start();
} else {
var n, r = (n = this.getPathByNode("totaldamage2")).getComponent(cc.Label);
r.string = "-" + t;
cc.tween(n).delay(1).call(function() {
r.string = "";
}).start();
}
this.displayData = null;
}
};
r([ N(u.PrgInfo) ], e.prototype, "hpBar1", void 0);
r([ N(u.PrgInfo) ], e.prototype, "hpBar2", void 0);
r([ N(u.PrgInfo) ], e.prototype, "mpBar1", void 0);
r([ N(u.PrgInfo) ], e.prototype, "mpBar2", void 0);
r([ N(cc.Label) ], e.prototype, "name1", void 0);
r([ N(cc.Label) ], e.prototype, "name2", void 0);
r([ N(cc.Label) ], e.prototype, "buffs1", void 0);
r([ N(cc.Label) ], e.prototype, "nerfs1", void 0);
r([ N(cc.Label) ], e.prototype, "buffs2", void 0);
r([ N(cc.Label) ], e.prototype, "nerfs2", void 0);
r([ N(cc.ScrollView) ], e.prototype, "scrollView", void 0);
r([ N(cc.Node) ], e.prototype, "fightSceneNode", void 0);
r([ N(h.BattleNumber) ], e.prototype, "battleRound", void 0);
r([ N(cc.Label) ], e.prototype, "rBonusLabel", void 0);
r([ N(cc.Button) ], e.prototype, "speedBtn", void 0);
r([ N(cc.SpriteFrame) ], e.prototype, "speedBgs", void 0);
r([ N(cc.Node) ], e.prototype, "bubbleSpeedBtn", void 0);
r([ N(cc.Node) ], e.prototype, "buffBtn1", void 0);
r([ N(cc.Node) ], e.prototype, "buffBtn2", void 0);
return r([ k ], e);
}(E.UIComponent);
o.BattlePlayerPanel = R;
cc._RF.pop();
}, {
"../../core/events/CustomEvent": "CustomEvent",
"../../core/events/MessageCenter": "MessageCenter",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../mgrs/BattlePlayMgr": "BattlePlayMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/GSceneMgr": "GSceneMgr",
"../../mgrs/GameSettings": "GameSettings",
"../../mgrs/LayerMgr": "LayerMgr",
"../../mgrs/LoginMgr": "LoginMgr",
"../../mgrs/SoundMgr": "SoundMgr",
"../../models/LogModel": "LogModel",
"../../models/RoleOtherInfo": "RoleOtherInfo",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../utils/EvName": "EvName",
"../uicomponents/UIComponent": "UIComponent",
"./btcomps/BattleDesHelper": "BattleDesHelper",
"./btcomps/BattleNumber": "BattleNumber",
"./btcomps/PrgInfo": "PrgInfo",
"./panelscripts/FSceneBase": "FSceneBase"
} ],