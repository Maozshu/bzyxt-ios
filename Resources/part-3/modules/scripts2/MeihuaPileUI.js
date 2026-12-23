MeihuaPileUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "70a76f405BDH7LIry5Z950e", "MeihuaPileUI");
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
o.MeihuaPileUI = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/Alert"), c = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/core/events/MessageCenter"), d = t("../../../scripts/utils/EvName"), u = t("../../../scripts/models/HolidayActiveMoel"), g = t("../../../scripts/mgrs/LayerMgr"), f = t("../../../scripts/mgrs/BundleMgr"), m = t("./dartNode"), v = t("../../../scripts/mgrs/SoundMgr"), y = t("../../../scripts/models/vos/RoleBaseInfo"), I = cc._decorator, b = I.ccclass, C = (I.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "meihuaPile/MeihuaPileUI";
e.avatarNode = null;
e.avatar = null;
e.directionNode = null;
e.backBtn = null;
e.rankBtn = null;
e.tipsBtn = null;
e.beginBtn = null;
e.upBtn = null;
e.leftBtn = null;
e.rightBtn = null;
e.curScore = null;
e.maxScore = null;
e.timeLeft = null;
e.foodNode = null;
e.dartNode = null;
e.foodPrefab = null;
e.dartPrefab = null;
e.muzhuangPos = null;
e._gameStarted = !1;
e.over = !1;
e.onthefloor = !1;
e.curScoreVal = 0;
e.maxScoreVal = 0;
e.round = 1;
e.activeId = 0;
e.numTimes = 0;
e._time = 0;
e.currentPost = 1;
e.row1 = [ 1, 2, 3 ];
e.row2 = [ 4, 5, 6, 7, 8 ];
e.row3 = [ 9, 10, 11, 12, 13 ];
e.dartArr = [];
e.foodArr = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
cc.director.getCollisionManager().enabled = !0;
this.beginBtn = this.getPathByNode("UInode/beginBtn");
this.beginBtn.active = !0;
this.addButtonListen(this.beginBtn, this, this.onClickBeginBtn, 1.5);
this.tipsBtn = this.getPathByNode("UInode/tipsBtn");
this.addButtonListen(this.tipsBtn, this, this.onClickTipsBtn);
this.rankBtn = this.getPathByNode("UInode/rankBtn");
this.addButtonListen(this.rankBtn, this, this.onClickRankBtn);
this.backBtn = this.getPathByNode("UInode/backBtn");
this.addButtonListen(this.backBtn, this, this.onClickBackBtn);
this.upBtn = this.getPathByNode("button/upBtn");
this.directionNode = this.getPathByNode("button");
this.directionNode.active = !1;
this.addButtonListen(this.upBtn, this, this.onClickUpBtn, 0, 0);
this.leftBtn = this.getPathByNode("button/leftBtn");
this.addButtonListen(this.leftBtn, this, this.onClickLeftBtn, 0, 0);
this.rightBtn = this.getPathByNode("button/rightBtn");
this.addButtonListen(this.rightBtn, this, this.onClickRightBtn, 0, 0);
this.curScore = this.getPathByNode("UINode1/score/curScore");
this.maxScore = this.getPathByNode("UINode1/score/maxScore");
this.timeLeft = this.getPathByNode("UINode1/score/times");
this.dartNode = this.getPathByNode("dartNode");
this.foodNode = this.getPathByNode("foodNode");
this.dartPrefab = this.getPathByNode("dart");
this.foodPrefab = this.getPathByNode("food");
this.avatarNode = this.getPathByNode("playerNode/playerSpine");
0 == y.RoleBaseInfo.sexId ? this.setSkeletonData(this.avatarNode, "ui/uiSpine/AJNF/AJNF_b", "zhanli") : this.setSkeletonData(this.avatarNode, "ui/uiSpine/AJNF/AJNF", "zhanli");
this.avatar = this.avatarNode.addComponent("MhzPlayer");
this.muzhuangPos = this.getPathByNode("muzhuangNode/muzhuang2");
};
e.prototype.start = function() {
v.SoundMgr.playMusic("dodge_bgm", !0);
this.initInfo(this.data.maxScore, this.data.times);
this.scheduleOnce(function() {
u.HolidayActiveModel.curActiveID = 0;
}, 1);
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(d.EvName.AWARD_FOOD_SCORE, this.awardFoodScore, this);
h.MessageCenter.on(d.EvName.REMOVE_DART, this.reMoveDartsEvent, this);
h.MessageCenter.on(d.EvName.REMOVE_FOOD, this.reMoveFoodEvent, this);
h.MessageCenter.on(d.EvName.ACTIVE_GAME_REWARD, this.onRewardSuccessEvent, this);
h.MessageCenter.on(d.EvName.SHOW_CHILDREN_EVENT, this.showChildren, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(d.EvName.AWARD_FOOD_SCORE, this.awardFoodScore, this);
h.MessageCenter.off(d.EvName.REMOVE_DART, this.reMoveDartsEvent, this);
h.MessageCenter.off(d.EvName.REMOVE_FOOD, this.reMoveFoodEvent, this);
h.MessageCenter.off(d.EvName.ACTIVE_GAME_REWARD, this.onRewardSuccessEvent, this);
h.MessageCenter.off(d.EvName.SHOW_CHILDREN_EVENT, this.showChildren, this);
};
e.prototype.initInfo = function(t, e) {
this.curScore.active = !1;
this.maxScore.active = !0;
this.maxScoreVal = t;
this.numTimes = e;
this.maxScore.getComponent(cc.Label).string = l.getText(1410) + this.maxScoreVal.toString();
this.updateNumChancesDisplay();
};
e.prototype.reset = function() {
this.beginBtn.active = !1;
this.curScore.active = !0;
this.maxScore.active = !1;
this.directionNode.active = !0;
this._gameStarted = !0;
this.onthefloor = !1;
this.over = !1;
var t = this.muzhuangPos.getPosition();
t.y = t.y + this.muzhuangPos.height / 2 - 10;
this.avatar.node.setPosition(t);
this.avatar.reset();
this.round = 1;
this.currentPost = 1;
for (var e = 0; e < this.dartArr.length; ++e) cc.isValid(this.dartArr[e]) && this.dartNode.removeChild(this.dartArr[e]);
for (e = 0; e < this.foodArr.length; ++e) cc.isValid(this.foodArr[e]) && this.foodNode.removeChild(this.foodArr[e]);
this.dartArr = [];
this.foodArr = [];
this.row1 = [ 1, 2, 3 ];
this.row2 = [ 4, 5, 6, 7, 8 ];
this.row3 = [ 9, 10, 11, 12, 13 ];
this.updateScoreDisplay();
};
e.prototype.genDarts = function() {
this.round++;
for (var t = c.getMhzConfigByRound(this.round), e = t.num, o = [ 1, 2, 3, 4, 5 ], i = [], s = 0; s < e; ++s) {
2 == s && o.indexOf(4) >= 0 && o.indexOf(5) >= 0 && (o = [ 4, 5 ]);
var n = this.getRandomDartID(o);
(1 == n || 2 == n || 3 == n) && i.indexOf(this.currentPost + 1) < 0 && (n = this.currentPost + 1);
var r = o.indexOf(n);
o.splice(r, 1);
i.push(n);
}
for (s = 0; s < e; ++s) {
var a = c.getItem(i[s], "dodge"), l = cc.instantiate(this.dartPrefab);
l.active = !0;
var p = {
id: i[s],
delay: t.waite_time,
speed: a.speed * t.rate,
loc: a.location
};
this.dartNode.addChild(l);
l.addComponent("dartNode").setData(p);
this.dartArr.push(l);
}
};
e.prototype.getRandomDartID = function(t) {
for (var e = 0, o = 0; o < t.length; ++o) e += c.getItem(t[o], "dodge").weight;
var i = Math.random() * e, s = 0;
for (o = 0; o < t.length; ++o) if (i < (s += c.getItem(t[o], "dodge").weight)) return t[o];
return 0;
};
e.prototype.genFood = function() {
for (var t = [], e = 1; e <= 3; ++e) this["row" + e].length > 0 && t.push(e);
var o = 0;
for (e = 0; e < t.length; ++e) {
var i = t[e];
o += c.getItem(i, "dodge_item").ratio;
}
var s = Math.floor(Math.random() * o), n = 0, r = 0;
for (e = 0; e < t.length; ++e) {
i = t[e];
if (s < (n += c.getItem(i, "dodge_item").ratio)) {
r = i;
break;
}
}
var a = Math.floor(this["row" + r].length * Math.random()), l = this["row" + r][a];
this["row" + r].splice(a, 1);
var p = cc.instantiate(this.foodPrefab);
p.active = !0;
var h = {
id: r,
loc: l
};
this.foodNode.addChild(p);
p.addComponent("foodNode").setData(h);
this.foodArr.push(p);
};
e.prototype.onClickUpBtn = function() {
this.avatar.act(this.avatar.LttlAvatar.ACT_JUMP_UP);
};
e.prototype.onClickLeftBtn = function() {
this.currentPost > 0 && this.avatar.act(this.avatar.LttlAvatar.ACT_JUMP_L) && --this.currentPost;
};
e.prototype.onClickRightBtn = function() {
this.currentPost < 2 && this.avatar.act(this.avatar.LttlAvatar.ACT_JUMP_R) && ++this.currentPost;
};
e.prototype.onClickBeginBtn = function() {
this.reset();
this.genDarts();
};
e.prototype.onClickTipsBtn = function() {
a.default.show(l.getText("1418"));
};
e.prototype.onClickRankBtn = function() {
f.default.prefabs.load("meihuaPile/MeihuaRank", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
r.PopUpMgr.addPopUp(o, g.LayerMgr.popUpLayer);
o.addComponent("MeihuaRank").setData(1);
});
this.node.active = !1;
};
e.prototype.onClickBackBtn = function() {
h.MessageCenter.dispatch(d.EvName.CHANGE_BGM);
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.reMoveDartsEvent = function(t, e) {
this.over = e.over;
};
e.prototype.reMoveFoodEvent = function(t, e) {
0 != this._gameStarted && this["row" + e.id].push(e.loc);
};
e.prototype.awardFoodScore = function(t, e) {
var o = this;
this["row" + e.id].push(e.loc);
var i = c.getItem(e.id, "dodge_item");
this.curScoreVal += i.score;
this.updateScoreDisplay();
v.SoundMgr.playEffect("mhzscore");
var s = new cc.Node();
s.color = new cc.Color(0, 0, 0, 255);
this.foodNode.addChild(s);
s.addComponent(cc.Label).string = "+" + i.score;
s.setPosition(e.pos);
cc.tween(s).by(2, {
position: cc.v3(0, 150, 0),
opacity: -255
}, {
easing: "fade"
}).call(function(t) {
s.opacity = 255;
o.foodNode.removeChild(t);
}, s).start();
};
e.prototype.updateScoreDisplay = function() {
this.curScore.getComponent(cc.Label).string = l.getText(1412) + this.curScoreVal.toString();
};
e.prototype.updateNumChancesDisplay = function() {
var t = l.getText(1411).replace(/\[1\]/, this.numTimes.toString());
this.timeLeft.getComponent(cc.Label).string = t;
};
e.prototype.onRewardSuccessEvent = function() {
this.numTimes--;
this.numTimes < 0 && (this.numTimes = 0);
this.updateNumChancesDisplay();
};
e.prototype.showChildren = function() {
this.node.active = !0;
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
u.HolidayActiveModel.curActiveID = 0;
};
e.prototype.update = function(t) {
if (this._gameStarted) {
var e = this;
this._time += t;
var o = Math.floor(this._time / 3);
if (o > 0) {
this._time -= 3 * o;
this.genFood();
}
this.avatar.updateTick(t);
if (this.avatar.getState() != this.avatar.LttlAvatar.DEAD) {
if (this.avatar.node.y <= -235) {
var i = 0;
switch (this.currentPost) {
case 1:
i = 0;
break;

case 2:
i = 205;
break;

default:
i = -205;
}
this.avatarNode.setPosition(i, -235);
this.avatar.reset();
}
} else if (!this.onthefloor && this.avatar.node.y < -480) {
this.onthefloor = !0;
this.avatarNode.y = -480;
this.avatar.getComponent(sp.Skeleton).setAnimation(0, "shouji2", !1);
v.SoundMgr.playEffect("dodge_death", !1);
this.directionNode.active = !1;
this._gameStarted = !1;
var s = l.getText(1412) + this.curScoreVal + "\n\n" + l.getText(1415) + this.maxScoreVal;
a.default.show(l.getText(s), [ {
flag: 0,
name: l.getText("1416")
}, {
flag: 1,
name: l.getText("1417")
} ], function(t) {
if (0 == t) {
u.HolidayActiveModel.reqSmallReward(e.activeId, e.curScoreVal);
e.curScoreVal > e.maxScoreVal && (e.maxScoreVal = e.curScoreVal);
}
e.curScoreVal = 0;
e.updateScoreDisplay();
e.beginBtn.active = !0;
}, l.getText(1413), !1);
}
if (0 == this.over) for (var n = this.dartArr.length - 1; n >= 0; --n) this.dartArr[n].getComponent(m.dartNode).updateTick(t);
0 == this.over && this.dartNode.childrenCount <= 0 && this.genDarts();
}
};
return n([ b ], e);
}(p.UIComponent));
o.MeihuaPileUI = C;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/SoundMgr": void 0,
"../../../scripts/models/HolidayActiveMoel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0,
"./dartNode": "dartNode"
} ],