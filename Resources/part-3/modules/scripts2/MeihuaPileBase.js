MeihuaPileBase: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "151600eL+1NX6/rDmpXkqpC", "MeihuaPileBase");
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
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/utils/EvName"), p = t("../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../scripts/mgrs/SoundMgr"), d = t("./dartNode"), u = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "meihuaPile/MeihuaPileBase";
e.avatarNode = null;
e.avatar = null;
e.directionNode = null;
e.upBtn = null;
e.leftBtn = null;
e.rightBtn = null;
e.foodNode = null;
e.dartNode = null;
e.foodPrefab = null;
e.dartPrefab = null;
e.muzhuangPos = null;
e.over = !1;
e.onthefloor = !1;
e.curScoreVal = 0;
e.round = 1;
e.activeId = 0;
e.currentPost = 1;
e._gameStarted = !1;
e._time = 0;
e._rows = {
1: [ 1, 2, 3 ],
2: [ 4, 5, 6, 7, 8 ],
3: [ 9, 10, 11, 12, 13 ]
};
e._dartArr = [];
e._foodArr = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
cc.director.getCollisionManager().enabled = !0;
this.directionNode = this.getPathByNode("button");
this.directionNode.active = !1;
this.upBtn = this.getPathByNode("button/upBtn");
this.addButtonListen(this.upBtn, this, this.onClickUpBtn, 0, 0);
this.leftBtn = this.getPathByNode("button/leftBtn");
this.addButtonListen(this.leftBtn, this, this.onClickLeftBtn, 0, 0);
this.rightBtn = this.getPathByNode("button/rightBtn");
this.addButtonListen(this.rightBtn, this, this.onClickRightBtn, 0, 0);
this.dartNode = this.getPathByNode("dartNode");
this.foodNode = this.getPathByNode("foodNode");
this.dartPrefab = this.getPathByNode("dart");
this.foodPrefab = this.getPathByNode("food");
this.avatarNode = this.getPathByNode("playerNode/playerSpine");
0 == p.RoleBaseInfo.sexId ? this.setSkeletonData(this.avatarNode, "ui/uiSpine/AJNF/AJNF_b", "zhanli") : this.setSkeletonData(this.avatarNode, "ui/uiSpine/AJNF/AJNF", "zhanli");
this.avatar = this.avatarNode.addComponent("MhzPlayer");
this.muzhuangPos = this.getPathByNode("muzhuangNode/muzhuang2");
};
e.prototype.onClickKeyBoard = function(t) {
switch (t.keyCode) {
case cc.macro.KEY.left:
this.onClickLeftBtn();
break;

case cc.macro.KEY.right:
this.onClickRightBtn();
break;

case cc.macro.KEY.up:
this.onClickUpBtn();
break;

default:
cc.log("Error, key is not defined.");
}
};
e.prototype.start = function() {
h.SoundMgr.playMusic("dodge_bgm", !0);
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(l.EvName.AWARD_FOOD_SCORE, this.awardFoodScore, this);
a.MessageCenter.on(l.EvName.REMOVE_DART, this.reMoveDartsEvent, this);
a.MessageCenter.on(l.EvName.REMOVE_FOOD, this.reMoveFoodEvent, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(l.EvName.AWARD_FOOD_SCORE, this.awardFoodScore, this);
a.MessageCenter.off(l.EvName.REMOVE_DART, this.reMoveDartsEvent, this);
a.MessageCenter.off(l.EvName.REMOVE_FOOD, this.reMoveFoodEvent, this);
};
e.prototype.gameStart = function() {
this.reset();
this.genDarts();
};
e.prototype.reset = function() {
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
for (var e = 0; e < this._dartArr.length; ++e) {
cc.isValid(this._dartArr[e]) && this.dartNode.removeChild(this._dartArr[e]);
this._dartArr[e].destroy();
}
for (e = 0; e < this._foodArr.length; ++e) {
cc.isValid(this._foodArr[e]) && this.foodNode.removeChild(this._foodArr[e]);
this._foodArr[e].destroy();
}
this._dartArr.length = 0;
this._foodArr.length = 0;
this._rows[1] = [ 1, 2, 3 ];
this._rows[2] = [ 4, 5, 6, 7, 8 ];
this._rows[3] = [ 9, 10, 11, 12, 13 ];
};
e.prototype.genDarts = function() {
this.round++;
for (var t = r.getMhzConfigByRound(this.round), e = t.num, o = [ 1, 2, 3, 4, 5 ], i = [], s = 0; s < e; ++s) {
2 == s && o.indexOf(4) >= 0 && o.indexOf(5) >= 0 && (o = [ 4, 5 ]);
var n = this.getRandomDartID(o);
(1 == n || 2 == n || 3 == n) && i.indexOf(this.currentPost + 1) < 0 && (n = this.currentPost + 1);
var a = o.indexOf(n);
o.splice(a, 1);
i.push(n);
}
for (s = 0; s < e; ++s) {
var c = r.getItem(i[s], "dodge"), l = cc.instantiate(this.dartPrefab);
l.active = !0;
var p = {
id: i[s],
delay: t.waite_time,
speed: c.speed * t.rate,
loc: c.location
};
this.dartNode.addChild(l);
l.addComponent("dartNode").setData(p);
this._dartArr.push(l);
}
};
e.prototype.getRandomDartID = function(t) {
for (var e = 0, o = 0; o < t.length; ++o) e += r.getItem(t[o], "dodge").weight;
var i = Math.random() * e, s = 0;
for (o = 0; o < t.length; ++o) if (i < (s += r.getItem(t[o], "dodge").weight)) return t[o];
return 0;
};
e.prototype.genFood = function() {
for (var t = [], e = 1; e <= 3; ++e) this._rows[e].length > 0 && t.push(e);
var o = 0;
for (e = 0; e < t.length; ++e) {
var i = t[e];
o += r.getItem(i, "dodge_item").ratio;
}
var s = Math.floor(Math.random() * o), n = 0, a = 0;
for (e = 0; e < t.length; ++e) {
i = t[e];
if (s < (n += r.getItem(i, "dodge_item").ratio)) {
a = i;
break;
}
}
var c = Math.floor(this._rows[a].length * Math.random()), l = this._rows[a][c];
this._rows[a].splice(c, 1);
var p = cc.instantiate(this.foodPrefab);
p.active = !0;
var h = {
id: a,
loc: l
};
this.foodNode.addChild(p);
p.addComponent("foodNode").setData(h);
this._foodArr.push(p);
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
e.prototype.reMoveDartsEvent = function(t, e) {
this.over = e.over;
};
e.prototype.reMoveFoodEvent = function(t, e) {
0 != this._gameStarted && this._rows[e.id].push(e.loc);
};
e.prototype.awardFoodScore = function(t, e) {
var o = this;
this._rows[e.id].push(e.loc);
var i = r.getItem(e.id, "dodge_item");
this.curScoreVal += i.score;
a.MessageCenter.dispatch(l.EvName.MEIHUA_SCORE_UPDATE, this.curScoreVal);
h.SoundMgr.playEffect("mhzscore");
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
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
e.prototype.update = function(t) {
if (this._gameStarted) {
this._time += t;
var e = Math.floor(this._time / 3);
if (e > 0) {
this._time -= 3 * e;
this.genFood();
}
this.avatar.updateTick(t);
if (this.avatar.getState() != this.avatar.LttlAvatar.DEAD) {
if (this.avatar.node.y <= -235) {
var o = 0;
switch (this.currentPost) {
case 1:
o = 0;
break;

case 2:
o = 205;
break;

default:
o = -205;
}
this.avatarNode.setPosition(o, -235);
this.avatar.reset();
}
} else if (!this.onthefloor && this.avatar.node.y < -480) {
this.onthefloor = !0;
this.avatarNode.y = -480;
this.avatar.getComponent(sp.Skeleton).setAnimation(0, "shouji2", !1);
h.SoundMgr.playEffect("dodge_death", !1);
this.directionNode.active = !1;
this._gameStarted = !1;
a.MessageCenter.dispatch(l.EvName.MEIHUA_GAME_OVER, {
score: this.curScoreVal
});
this.curScoreVal = 0;
}
if (0 == this.over) for (var i = this._dartArr.length - 1; i >= 0; --i) this._dartArr[i].getComponent(d.dartNode).updateTick(t);
0 == this.over && this.dartNode.childrenCount <= 0 && this.genDarts();
}
};
Object.defineProperty(e.prototype, "ready", {
get: function() {
return !this._gameStarted;
},
enumerable: !1,
configurable: !0
});
return n([ u ], e);
}(c.UIComponent);
o.default = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/SoundMgr": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0,
"./dartNode": "dartNode"
} ],