YoungMeihuaUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "19b82fCEN1PYKSWIn4iRxw7", "YoungMeihuaUI");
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
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gui/uicomponents/Alert"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../scripts/mgrs/BundleMgr"), l = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../../scripts/core/events/MessageCenter"), u = t("../../../../scripts/utils/EvName"), d = t("../../../../scripts/models/HolidayActiveMoel"), g = t("../../../../scripts2/ui/meihuaPileUI/MeihuaPileBase"), m = cc._decorator.ccclass, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.gameNode = null;
e.gameSc = null;
e.backBtn = null;
e.rankBtn = null;
e.tipsBtn = null;
e.beginBtn = null;
e.curScore = null;
e.maxScore = null;
e.timeLeft = null;
e.curScoreVal = 0;
e.maxScoreVal = 0;
e.numTimes = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = p.default.prefabs.get("meihuaPile/MeihuaPileBase", cc.Prefab);
this.gameNode = cc.instantiate(e);
this.getPathByNode("game").addChild(this.gameNode);
this.gameSc = this.gameNode.addComponent(g.default);
this.beginBtn = this.getPathByNode("UInode/beginBtn");
this.beginBtn.active = !0;
this.addButtonListen(this.beginBtn, this, this.onClickBeginBtn, 1.5);
this.tipsBtn = this.getPathByNode("UInode/tipsBtn");
this.addButtonListen(this.tipsBtn, this, this.onClickTipsBtn);
this.rankBtn = this.getPathByNode("UInode/rankBtn");
this.backBtn = this.getPathByNode("UInode/backBtn");
this.addButtonListen(this.backBtn, this, this.onClickBackBtn);
this.curScore = this.getPathByNode("UINode1/score/curScore");
this.maxScore = this.getPathByNode("UINode1/score/maxScore");
this.timeLeft = this.getPathByNode("UINode1/score/times");
this.rankBtn.active = !1;
};
e.prototype.start = function() {
this.curScore.active = !1;
this.maxScore.active = !0;
this.maxScoreVal = this.data.maxScore;
this.numTimes = this.data.times;
this.maxScore.getComponent(cc.Label).string = r.getText(1410) + this.maxScoreVal.toString();
this.updateNumChancesDisplay();
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(u.EvName.MEIHUA_GAME_OVER, this.onGameOver, this);
h.MessageCenter.on(u.EvName.MEIHUA_SCORE_UPDATE, this.onScoreCh, this);
h.MessageCenter.on(u.EvName.ACTIVE_GAME_REWARD, this.onRewardSuccessEvent, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(u.EvName.MEIHUA_GAME_OVER, this.onGameOver, this);
h.MessageCenter.off(u.EvName.MEIHUA_SCORE_UPDATE, this.onScoreCh, this);
h.MessageCenter.off(u.EvName.ACTIVE_GAME_REWARD, this.onRewardSuccessEvent, this);
};
e.prototype.onRewardSuccessEvent = function(t, e) {
this.curScoreVal = 0;
this.updateScoreDisplay();
this.beginBtn.active = !0;
e.hasOwnProperty("times") && (this.numTimes = e.times);
this.numTimes < 0 && (this.numTimes = 0);
this.updateNumChancesDisplay();
};
e.prototype.onScoreCh = function(t, e) {
this.curScoreVal = e;
this.updateScoreDisplay();
};
e.prototype.onGameOver = function(t, e) {
var o = e.score;
d.HolidayActiveModel.reqPileAward(o);
};
e.prototype.updateScoreDisplay = function() {
this.curScore.getComponent(cc.Label).string = r.getText(1412) + this.curScoreVal.toString();
};
e.prototype.updateNumChancesDisplay = function() {
var t = r.getText(1411).replace(/\[1\]/, this.numTimes.toString());
this.timeLeft.getComponent(cc.Label).string = t;
};
e.prototype.onClickBeginBtn = function() {
if (this.gameSc && this.gameSc.ready) {
this.curScore.active = !0;
this.maxScore.active = !1;
this.beginBtn.active = !1;
this.updateScoreDisplay();
this.gameSc.gameStart();
}
};
e.prototype.onClickTipsBtn = function() {
a.default.show(r.getText(6013068));
};
e.prototype.onClickBackBtn = function() {
h.MessageCenter.dispatch(u.EvName.CHANGE_BGM);
l.PopUpMgr.removePopUp(this.node);
};
return n([ m ], e);
}(c.UIComponent);
o.default = f;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/models/HolidayActiveMoel": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../../scripts2/ui/meihuaPileUI/MeihuaPileBase": void 0
} ],