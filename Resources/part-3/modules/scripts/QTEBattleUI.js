QTEBattleUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ef177453QhDtqZe27xtJsYi", "QTEBattleUI");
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
var a = t("../../core/events/CustomEvent"), s = t("../../core/events/MessageCenter"), l = t("../../gameconfigs/AppData"), c = t("../../utils/EvName"), p = t("../../gameconfigs/CFMgr"), h = t("../../gameconfigs/LangMgr"), u = t("../../models/QTEBattleModel"), f = t("../uicomponents/UIComponent"), d = t("../../mgrs/SoundMgr"), g = t("../../models/vos/RoleBaseInfo"), m = cc._decorator, y = m.ccclass, v = m.property, _ = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.weNodes = [];
e.enemyNodes = [];
e.gridNode = null;
e.fightSkeleton = null;
e.QteNode = null;
e.powerNode = null;
e.rectH = 0;
e.qteAngle = 0;
e.moveTime = 1;
e.easingName = "circOut";
e.movebarNode = null;
e.bgNode = null;
e.timeLabel = null;
e.valueLabels = [];
e.btState = null;
e.endtime = 0;
e.qteOverResult = 0;
e.FightMP = [ 0, 0 ];
e.isControl = !1;
e.vflage = 1;
e.va = 0;
e.v0 = 0;
e.durtime = 0;
e.endpos = null;
e.QTETouchState = -1;
e.waitTime = 0;
e.state = 0;
e.percent = 0;
e.targetID = "";
e.nodeDic = {};
e.weData = {};
e.enData = {};
e.actorDic = null;
return e;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
this.QTETouchState = -1;
this.fightSkeleton.setCompleteListener(function(t) {
var o = t.animation.name;
"dz_nlbp_star" == o ? e.fightSkeleton.setAnimation(0, "dz_nlbp_normal", !0) : "dz_nlbp_win" == o || "dz_nlbp_lose" == o ? e.fightSkeleton.node.active = !1 : e.fightSkeleton.setAnimation(0, "dz_nlbp_normal", !0);
});
this.fightSkeleton.setEventListener(function(t, o) {
var i = o.data.name;
if ("shake" == i) e.shake(); else if ("down" == i && 3 == e.state) {
var n = e;
e.playPlayerEndAction(n.qteOverResult > 0);
cc.tween(e.gridNode).delay(2).call(function() {
n.gameOver(n.qteOverResult > 0 ? 2 : 1);
}).start();
} else "push" == i && 0 != u.QTEBattleModel.fightNewMP[0] && 0 != u.QTEBattleModel.fightNewMP[1] && e.qteResult(u.QTEBattleModel.fightNewScore - u.QTEBattleModel.fightOldScore);
});
this.QteNode.getChildByName("spine").getComponent(sp.Skeleton).setCompleteListener(function(t) {
if ("Qte_nlbp_time" == t.animation.name) {
e.QteNode.getChildByName("spine").getComponent(sp.Skeleton).setAnimation(0, "Qte_nlbp_defeat_" + l.lang, !1);
e.QteNode.getComponent(cc.Button).interactable = !1;
e.QTETouchState = 3;
} else e.state > 1 && e.QTETouchState > 0 ? e.fightSkeletonResult(u.QTEBattleModel.fightNewScore - u.QTEBattleModel.fightOldScore) : e.QTETouchState = -1;
});
this.QteNode.getChildByName("spine").getComponent(sp.Skeleton).setEventListener(function(t, o) {
"begin" == o.data.name && (e.QTETouchState = 1);
});
if (!this.valueLabels[0]) {
this.valueLabels[0] = this.getPathByNode("label0").getComponent(cc.Label);
this.valueLabels[1] = this.getPathByNode("label1").getComponent(cc.Label);
this.timeLabel = this.getPathByNode("countdown").getComponent(cc.Label);
}
this.calculateMP(this.FightMP[0], this.FightMP[1]);
this.moveBarMoveNode();
this.powerNode.getChildByName("pointSpine").active = !0;
this.powerNode.getChildByName("pointSpine").getComponent(sp.Skeleton).setAnimation(0, "ui_nlbp_whiteponit", !0);
if (0 != u.QTEBattleModel.fightNewScore) {
var o = Math.sin(Math.PI / 180 * this.qteAngle) * this.rectH * u.QTEBattleModel.fightNewScore, i = Math.cos(Math.PI / 180 * this.qteAngle) * this.rectH * u.QTEBattleModel.fightNewScore;
this.gridNode.setPosition(cc.v2(o, i));
} else this.gridNode.setPosition(cc.v2(0, 0));
};
e.prototype.setBg = function(t) {
this.bgNode.addChild(t);
};
e.prototype.gameOver = function(t) {
var e = {};
for (var o in this.actorDic) {
var i = this.actorDic[o];
if (i.id.indexOf("npc") < 0) {
var n = {};
n.sex = i.sex;
n.dead = i.dead();
e[o] = n;
}
}
var r = 0, s = 0, l = 2 == t ? 2 : 1;
for (var o in this.data[l]) {
var h = this.data[l][o];
for (var f in h) r += h[f][2];
}
var d = 2 == l ? 1 : 2;
for (var o in this.data[d]) {
h = this.data[d][o];
for (var f in h) this.btState.stats && this.btState.stats[f] && (s += this.btState.stats[f].hero);
}
var g = s / r, m = {};
m.players = e;
m.win = 2 == t;
m.npcID = this.btState.mainNpc;
m.dmgPct = (100 * g).toFixed(2);
m.formationId = m.formationId;
if (this.btState.endInfo && this.btState.endInfo.restrictedItems) {
m.restrictedItems = this.btState.endInfo.restrictedItems;
m.rounds = this.btState.endInfo.r;
}
m.rounds || (m.rounds = u.QTEBattleModel.round);
var y = p.getItem(m.npcID, "elite_npc");
m.isSingle = y.alone;
m.roll = y.roll;
var v = new a.CustomEvent(c.EvName.GAME_COMPLETE, !0);
v.data = m;
this.node.dispatchEvent(v);
u.QTEBattleModel.winResult = 0;
};
e.prototype.setData = function(t, e, o, i, n, r) {
this.actorDic = t;
this.targetID = "" + o;
var a = {}, s = {}, l = {};
for (var c in t) {
var p = t[c];
if (!p.dead()) {
p.front = !1;
a["" + c] = p.node;
var h = 0 === p.team ? s : l;
g.RoleBaseInfo.roleID != parseInt(c) || this.isControl || (this.isControl = !0);
h[c] = this.gridNode.convertToNodeSpaceAR(e[c]);
a[c].getComponent("MpActorMediator").statusContainer.active = !1;
a[c].getComponent("MpActorMediator").signLabel.node.active = !1;
a[c].getComponent("MpActorMediator").bottomLayer.active = !1;
a[c].getComponent("MpActorMediator").topLayer.active = !1;
a[c].setPosition(h[c]);
this.gridNode.addChild(a[c]);
}
}
this.nodeDic = a;
this.weData = s;
this.enData = l;
this.FightMP = r;
this.setPlayers();
};
e.prototype.start = function() {
var t = this;
this.QTETouchState = -1;
if (this.isControl) var e = setTimeout(function() {
clearTimeout(e);
t.reqAction(21, "", "");
}, 500);
0 != u.QTEBattleModel.winResult ? this.QteOver() : this.btState.gameOver && this.gameOver(this.btState.winID);
};
e.prototype.addEventListeners = function() {
s.MessageCenter.on(c.EvName.QTE_OVER, this.onQTEOver, this);
s.MessageCenter.on(c.EvName.QTE_ACTIVE, this.onQTEActive, this);
s.MessageCenter.on(c.EvName.QTE_RESULT, this.onQTEResult, this);
s.MessageCenter.on(c.EvName.INNER_VALUE_CHANGE, this.onInnerValueChange, this);
};
e.prototype.removeEventListeners = function() {
s.MessageCenter.off(c.EvName.QTE_OVER, this.onQTEOver, this);
s.MessageCenter.off(c.EvName.QTE_ACTIVE, this.onQTEActive, this);
s.MessageCenter.off(c.EvName.QTE_RESULT, this.onQTEResult, this);
s.MessageCenter.off(c.EvName.INNER_VALUE_CHANGE, this.onInnerValueChange, this);
};
e.prototype.reqAction = function(t, e, o) {
this.node && cc.isValid(this.node, !0) && this.node.emit(c.EvName.BATTLE_ACTION, {
action: t,
param1: e,
param2: o
});
};
e.prototype.onQTEOver = function() {
this.calculateMP(u.QTEBattleModel.fightNewMP[0], u.QTEBattleModel.fightNewMP[1]);
this.QteOver();
};
e.prototype.onQTEActive = function() {
this.state = 1;
this.waitTime = 3;
this.timeLabel.node.active = !0;
this.timeLabel.string = "" + Math.ceil(this.waitTime);
this.QteNode.getComponent(cc.Button).interactable = !0;
};
e.prototype.onQTEResult = function() {
this.timeLabel.node.active = !1;
this.state = 2;
if (1 == this.QTETouchState) {
this.QteNode.getChildByName("spine").getComponent(sp.Skeleton).setAnimation(0, "Qte_nlbp_defeat_" + l.lang, !1);
this.QteNode.getComponent(cc.Button).interactable = !1;
this.QTETouchState = 3;
}
var t = p.getItem(335, "constant").Date / 2;
if (this.QTETouchState < 0 && Math.abs(u.QTEBattleModel.fightNewScore) < t) {
this.QteNode.active = !1;
this.fightSkeletonResult(u.QTEBattleModel.fightNewScore - u.QTEBattleModel.fightOldScore);
}
};
e.prototype.changeEffect = function(t, e) {
for (var o = 0; o < t.length; o++) t[o].getChildByName("effectNode").active && t[o].getChildByName("effectNode").getComponent(sp.Skeleton).setAnimation(0, e, !1);
};
e.prototype.onInnerValueChange = function() {
this.calculateMP(u.QTEBattleModel.fightNewMP[0], u.QTEBattleModel.fightNewMP[1]);
};
e.prototype.removePlayers = function(t) {
if (!t) for (var e = 0; e < this.weNodes.length; e++) {
var o = this.weNodes[e].getChildByName("playerNode").getChildByName("player");
o && this.node.getChildByName("outerContainer").addChild(o);
}
};
e.prototype.setPlayers = function() {
var t = [];
this.startMove(this.nodeDic[this.targetID], this.weNodes[0], 0, "player");
t.push(this.targetID);
for (var e = 1; e < this.weNodes.length; e++) {
var o = this.weNodes[e].getPosition(), i = "", n = 0;
for (var r in this.weData) {
var a = this.weData[r], s = o.sub(cc.v2(a.x, a.y)).mag();
if ((0 == n || s < n) && t.indexOf(r) < 0) {
i = r;
n = s;
}
}
if ("" == i) break;
this.startMove(this.nodeDic[i], this.weNodes[e], e, "player");
t.push(i);
}
t = [];
for (e = 0; e < this.enemyNodes.length; e++) {
o = this.enemyNodes[e].getPosition(), i = "", n = 0;
for (var r in this.enData) {
a = this.enData[r], s = o.sub(cc.v2(a.x, a.y)).mag();
if ((0 == n || s < n) && t.indexOf(r) < 0) {
i = r;
n = s;
}
}
if ("" == i) break;
this.startMove(this.nodeDic[i], this.enemyNodes[e], -1, "enemy");
t.push(i);
}
};
e.prototype.calculateMP = function(t, e) {
this.FightMP[0] = t;
this.FightMP[1] = e;
var o = this.FightMP[0] + this.FightMP[1];
this.percent = Math.floor(100 * this.FightMP[0] / o) / 100;
this.valueLabels[0].string = h.getText(8078) + "\n" + this.FightMP[0];
this.valueLabels[1].string = h.getText(8079) + "\n" + this.FightMP[1];
};
e.prototype.moveBarMoveNode = function() {
var t = this.powerNode.getChildByName("bar1").getChildByName("bar").height;
this.powerNode.getChildByName("pointSpine").setPosition(cc.v3(0, -t / 2 + t * this.percent));
this.movebarNode.getChildByName("moveNode2").setPosition(cc.v3(0, t / 2));
this.movebarNode.getChildByName("moveNode1").stopAllActions();
this.movebarNode.getChildByName("moveNode1").setPosition(cc.v3(0, -t / 2));
this.movebarNode.getChildByName("moveNode2").stopAllActions();
this.movebarNode.getChildByName("moveNode2").setPosition(cc.v3(0, t / 2));
this.powerNode.getChildByName("bar2").height = t - t * this.percent;
var e = this;
cc.tween(this.movebarNode.getChildByName("moveNode1")).show().to(.5, {
position: cc.v3(0, -t / 2 + t * this.percent)
}).hide().delay(1).call(function() {
e.moveBarMoveNode();
}).start();
cc.tween(this.movebarNode.getChildByName("moveNode2")).show().to(.5, {
position: cc.v3(0, t / 2 - t * (1 - this.percent))
}).hide().delay(1).start();
};
e.prototype.startMove = function(t, e, o, i) {
var n = [ "neili1", "neili2", "neili2", "neili1" ], r = [ 1, -1, 1, 1 ], a = cc.v3(0, 0, 0);
e.getPosition(a);
cc.tween(t).to(.3, {
position: a
}).call(function() {
t.removeFromParent();
t.setPosition(cc.v2(0, 0));
e.getChildByName("playerNode").addChild(t, -1, i);
e.getChildByName("effectNode").active = !0;
if (o >= 0) {
t.getComponent("MpActor").playAnim(n[o], !0);
t.getComponent("MpActorMediator").skeleton.node.scaleX = r[o] * t.getComponent("MpActorMediator").skeleton.node.scaleX;
e.getChildByName("effectNode").scaleX = -r[o] * e.getChildByName("effectNode").scaleX;
e.getChildByName("effectNode").getComponent(sp.Skeleton).setAnimation(0, "rw_nlbp_transfer", !0);
} else e.getChildByName("effectNode").getComponent(sp.Skeleton).setAnimation(0, "rw_nlbp_normal", !0);
}).start();
};
e.prototype.onQTECallBack = function() {
if (this.state > 1 && this.QTETouchState <= 1 && this.QteNode.active) this.QteNode.getChildByName("spine").getComponent(sp.Skeleton).setAnimation(0, "Qte_nlbp_defeat_" + l.lang, !1); else {
this.reqAction(14, 1 == this.QTETouchState ? 2 : 1, "");
this.QTETouchState = 1 == this.QTETouchState ? 2 : 3;
2 == this.QTETouchState ? this.QteNode.getChildByName("spine").getComponent(sp.Skeleton).setAnimation(0, "Qte_nlbp_success_" + l.lang, !1) : 3 == this.QTETouchState && this.QteNode.getChildByName("spine").getComponent(sp.Skeleton).setAnimation(0, "Qte_nlbp_defeat_" + l.lang, !1);
}
this.QteNode.getComponent(cc.Button).interactable = !1;
};
e.prototype.fightSkeletonResult = function(t) {
this.QteNode.active = !1;
this.isControl && (this.QTETouchState = 0);
if (3 == this.state) {
d.SoundMgr.playEffect("baozha");
this.qteOverResult > 0 ? this.fightSkeleton.setAnimation(0, "dz_nlbp_win", !1) : this.fightSkeleton.setAnimation(0, "dz_nlbp_lose", !1);
} else {
d.SoundMgr.playEffect("baozha1");
0 == t ? this.fightSkeleton.setAnimation(0, "dz_nlbp_draw", !1) : t > 0 ? this.fightSkeleton.setAnimation(0, "dz_nlbp_success", !1) : this.fightSkeleton.setAnimation(0, "dz_nlbp_defeat", !1);
}
};
e.prototype.qteResult = function(t) {
var e = Math.cos(Math.PI / 180 * this.qteAngle) * this.rectH, o = Math.abs(u.QTEBattleModel.fightNewScore), i = u.QTEBattleModel.fightNewScore > 0 ? e * o - this.gridNode.y : -(e * o + this.gridNode.y), n = Math.tan(Math.PI / 180 * this.qteAngle) * i, r = i;
this.endpos = cc.v2(this.gridNode.x + n, this.gridNode.y + r);
3 == this.state ? cc.tween(this.gridNode).to(this.moveTime, {
position: cc.v3(this.gridNode.x + .6 * n, this.gridNode.y + .6 * r)
}, {
easing: this.easingName
}).start() : 0 != t && cc.tween(this.gridNode).to(this.moveTime, {
position: cc.v3(this.gridNode.x + .6 * n, this.gridNode.y + .6 * r)
}, {
easing: this.easingName
}).start();
};
e.prototype.loadOver = function() {
this.qteOverResult = u.QTEBattleModel.winResult;
this.state = 3;
this.timeLabel.node.active = !1;
this.QteNode.active = !1;
this.gridNode.stopAllActions();
d.SoundMgr.playEffect("baozha");
this.qteOverResult > 0 ? this.fightSkeleton.setAnimation(0, "dz_nlbp_win", !1) : this.fightSkeleton.setAnimation(0, "dz_nlbp_lose", !1);
};
e.prototype.QteOver = function() {
this.qteOverResult = u.QTEBattleModel.winResult;
this.state = 3;
this.timeLabel.node.active = !1;
this.endtime = new Date().getTime();
if (0 == u.QTEBattleModel.fightNewMP[0] || 0 == u.QTEBattleModel.fightNewMP[1]) {
this.QteNode.active = !1;
this.gridNode.stopAllActions();
d.SoundMgr.playEffect("baozha");
this.qteOverResult > 0 ? this.fightSkeleton.setAnimation(0, "dz_nlbp_win", !1) : this.fightSkeleton.setAnimation(0, "dz_nlbp_lose", !1);
} else this.QTETouchState < 0 && this.fightSkeletonResult(u.QTEBattleModel.fightNewScore - u.QTEBattleModel.fightOldScore);
};
e.prototype.playPlayerEndAction = function(t) {
if (t) {
for (e = 0; e < this.enemyNodes.length; e++) if (o = this.enemyNodes[e].getChildByName("playerNode").getChildByName("enemy")) {
cc.tween(o).by(.25, {
angle: -90
}).start();
this.enemyNodes[e].getChildByName("effectNode").getComponent(sp.Skeleton).setAnimation(0, "rw_nlbp_blood_NPC", !1);
}
} else for (var e = 0; e < this.weNodes.length; e++) {
var o;
if (o = this.weNodes[e].getChildByName("playerNode").getChildByName("player")) {
o.getComponent("MpActor").playAnim("hitjifei", !1);
this.weNodes[e].getChildByName("effectNode").getComponent(sp.Skeleton).setAnimation(0, "rw_nlbp_blood", !1);
}
}
};
e.prototype.update = function(t) {
if (this.waitTime > 0) {
this.waitTime -= t;
if (this.waitTime <= 0 && 1 == this.state) {
this.timeLabel.node.active = !1;
this.waitTime = 0;
if (this.isControl) {
this.QteNode.active = !0;
this.QTETouchState = 0;
this.QteNode.getChildByName("spine").getComponent(sp.Skeleton).setAnimation(0, "Qte_nlbp_time", !1);
}
}
}
this.timeLabel.node.active && (this.timeLabel.string = "" + Math.ceil(this.waitTime));
if (3 == this.state && this.endtime > 0) {
if (new Date().getTime() - this.endtime >= 5e3) {
this.endtime = 0;
this.QTETouchState = -1;
this.QteOver();
}
} else if (this.btState.gameOver && this.endtime > 0 && new Date().getTime() - this.endtime >= 5e3) {
this.endtime = 0;
this.gameOver(this.btState.winID);
}
};
e.prototype.setJsonGameOver = function() {
0 == this.state && (this.endtime = new Date().getTime());
};
e.prototype.shake = function() {
cc.tween(this.node).by(.1, {
y: -20
}).by(.1, {
y: 20
}).by(.1, {
y: -10
}).by(.1, {
y: 10
}).by(.1, {
y: -5
}).by(.1, {
y: 5
}).start();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
d.SoundMgr.unloadAllEffects();
u.QTEBattleModel.cleanup();
};
r([ v({
type: cc.Node,
displayName: "我方节点"
}) ], e.prototype, "weNodes", void 0);
r([ v({
type: cc.Node,
displayName: "敌方节点"
}) ], e.prototype, "enemyNodes", void 0);
r([ v({
type: cc.Node,
displayName: "棋盘节点"
}) ], e.prototype, "gridNode", void 0);
r([ v({
type: sp.Skeleton,
displayName: "QTE战斗动画"
}) ], e.prototype, "fightSkeleton", void 0);
r([ v({
type: cc.Node,
displayName: "QTE按钮节点"
}) ], e.prototype, "QteNode", void 0);
r([ v({
type: cc.Node,
displayName: "内力条节点"
}) ], e.prototype, "powerNode", void 0);
r([ v({
type: cc.Float,
displayName: "Qte移动距离"
}) ], e.prototype, "rectH", void 0);
r([ v({
type: cc.Float,
displayName: "Qte角度"
}) ], e.prototype, "qteAngle", void 0);
r([ v({
type: cc.Float,
displayName: "QTE移动时间"
}) ], e.prototype, "moveTime", void 0);
r([ v({
displayName: "easing名字"
}) ], e.prototype, "easingName", void 0);
r([ v({
type: cc.Node,
displayName: "移动光标遮罩节点"
}) ], e.prototype, "movebarNode", void 0);
r([ v({
type: cc.Node,
displayName: "背景节点"
}) ], e.prototype, "bgNode", void 0);
return r([ y ], e);
}(f.UIComponent);
o.default = _;
cc._RF.pop();
}, {
"../../core/events/CustomEvent": "CustomEvent",
"../../core/events/MessageCenter": "MessageCenter",
"../../gameconfigs/AppData": "AppData",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../mgrs/SoundMgr": "SoundMgr",
"../../models/QTEBattleModel": "QTEBattleModel",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../utils/EvName": "EvName",
"../uicomponents/UIComponent": "UIComponent"
} ],