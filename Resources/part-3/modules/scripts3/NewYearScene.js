NewYearScene: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b55d0LceZxL152ukBwMVMOn", "NewYearScene");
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
o.NewYearScene = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/models/SnowManModel"), p = t("../../../scripts/models/UserModel"), l = t("../../../scripts/utils/EvName"), h = t("../../../scripts/utils/LayerMask"), u = t("../../../scripts/models/NewYearActiveModel"), d = t("../../../scripts/gamescenes/objects/components/Runner"), g = t("../../../scripts/gui/uicomponents/Alert"), m = t("../../../scripts/utils/MadUtilsTS"), f = t("../../../scripts/mgrs/UIMgr"), y = t("../../../scripts/core/events/MessageCenter"), v = t("../../utils3/EvName3"), _ = t("../../../scripts/mgrs/BundleMgr"), M = t("../../../scripts/core/ui/mgrs/PopUpMgr"), C = t("../../../scripts/mgrs/LayerMgr"), I = t("../../../scripts/gamescenes/helpers/TouchHelper"), b = t("../../../scripts/mgrs/SoundMgr"), N = cc._decorator, T = N.ccclass, R = (N.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.beastNode = null;
e.beast = null;
e.npcRoleAy = [];
e.gameScene = null;
e.player = null;
e.sId = 0;
e.hitCount = 0;
e.step = 0;
e.idleCount = 0;
e.activeState = 0;
e.fireCount = 0;
e.countDown = 0;
e.actionDataMap = null;
e.fireWorks = null;
e._animNodes = [];
return e;
}
e.prototype.onLoad = function() {
this.gameScene = this.getComponent("GSceneMap");
if (this.gameScene) {
this.sId = this.gameScene.id;
this.player = this.gameScene.player;
}
this.init();
this.addEventListeners();
};
e.prototype.addEventListeners = function() {
y.MessageCenter.on(v.EvName3.BOMB_NIAN_EVT, this.onSnowRewardEvent, this);
y.MessageCenter.on(l.EvName.FAKE_USE_SNOW_BALL, this.onFakeUseEvent, this);
};
e.prototype.removeEventListeners = function() {
y.MessageCenter.off(v.EvName3.BOMB_NIAN_EVT, this.onSnowRewardEvent, this);
y.MessageCenter.off(l.EvName.FAKE_USE_SNOW_BALL, this.onFakeUseEvent, this);
};
e.prototype.onMoveEnd = function() {
this.fireWorks && y.MessageCenter.dispatch(l.EvName.REACH_ACTIVE_DESTINATION, this.player.y);
};
e.prototype.onSnowRewardEvent = function(t, e) {
var o = e.type;
y.MessageCenter.dispatch(l.EvName.STOP_PLAYER);
this.gameScene.getComponent(I.TouchHelper).setMovable(!1);
this.createPlayEffect(this.player.getComponent("Player"), o, !0, e);
};
e.prototype.onFakeUseEvent = function(t, e) {
this.createFakeEffect(2, e);
};
e.prototype.init = function() {
var t = this;
this.activeState = 1;
if (40036 == this.sId) {
this.addRandomRole();
this.countDown = 2;
c.SnowManModel.getCurBox() >= 0 && this.addTreasureBox();
this.addBeastNpc();
for (var e = [ "7603", "7604", "7605", "7606" ], o = 0; o < e.length; o++) e[o] = "nianshou/" + e[o];
var i = cc.assetManager.getBundle("active");
f.uiMgr.showNetworkUI();
i.load(e, sp.SkeletonData, function(e, o) {
f.uiMgr.hideNetworkUI();
if (e) cc.log(e); else {
t.fireWorks = o;
t.fireWorks.forEach(function(t) {
t.addRef();
});
}
});
this.player.getComponent(d.Runner).registerMoveEndListener(this.onMoveEnd, this);
}
};
e.prototype.update = function(t) {
this.beastUpdate(t);
};
e.prototype.beastUpdate = function(t) {
if (this.beast && this.beast.isShowing) if (1 == this.activeState) {
if (!u.NewYearActiveModel.showingPage) {
this.idleCount ? this.hitCount ? this.beast.doInjuredState() : this.beast.doIdleState() : this.beast.doWalkState();
this.countDown -= t;
if (this.countDown <= 0) {
u.NewYearActiveModel.doFakeUseSnowBall();
this.countDown = 6;
}
}
} else this.beast.doComaState();
};
e.prototype.addBeastNpc = function() {
this.step = 0;
this.actionDataMap = r.getItem(1, "snowshow");
this.beastNode = new cc.Node();
this.beast = this.beastNode.addComponent("BeastNPC");
m.MadUtilsTS.changeLayerFor(this.beastNode, h.LayerMask.map);
this.beastNode.addComponent(d.Runner);
this.beastNode.setPosition(cc.v2(716, 1110));
this.gameScene.add2Scene(this.beastNode);
};
e.prototype.addRandomRole = function() {
for (var t = u.NewYearActiveModel.getRandomPos(), e = 0; e < 5; e++) {
var o = u.NewYearActiveModel.generateFakeData(), i = p.UserModel.getPlayerAvatar(), s = i.getComponent("PlayerAvatar");
this.gameScene.add2Scene(i);
i.setPosition(cc.v2(t[e][0], t[e][1]));
s.refreshLook(o);
this.npcRoleAy.push(i);
u.NewYearActiveModel.pushFakePlayerData(o);
}
};
e.prototype.showSnowBallAction = function(t, e, o, i, s) {
t.angle = 0;
var n = this;
this.hitCount++;
var r = "baozha";
3 == e && (r = [ "baozha1", "baozha2", "baozha3" ][u.NewYearActiveModel.getRandomNum([ [ 0, 2 ] ])]);
if (4 == e) {
var a = void 0, c = o.node.getPosition(), p = n.beastNode.getPosition();
if (i) {
a = cc.v2(c.x, p.y);
n.roleMoveState(o, i, e);
} else a = cc.v2(0, p.y - c.y);
t.setPosition(a);
}
var l = t.getComponent(sp.Skeleton);
l.setAnimation(0, r, !1);
l.setCompleteListener(function() {
4 == e && i || n.roleMoveState(o, i, e);
n.onBallCallback();
if (4 == e && i) {
n.gameScene.removeFromScene(t);
n._animNodes.splice(n._animNodes.indexOf(t), 1);
} else {
t.removeFromParent(!0);
t.destroy();
n._animNodes.splice(n._animNodes.indexOf(t), 1);
}
s();
});
};
e.prototype.showRewardWords = function(t) {
var e = r.getConstByID(564), o = t.rewardArray[e], i = a.getText(r.getItem(e, "item").Name);
g.default.popText({
str: a.getText(6013594).replace(/\[1\]/g, o).replace(/\[2\]/g, "" + i),
time: 1.5,
fontSize: 28,
outWidth: 3,
toY: 100
});
var s = !1;
for (var n in t.rewardArray) parseInt(n) != e && (s = !0);
s && _.default.prefabs.load("activeUI/yearBeastUI/NewYearBoxAlert", cc.Prefab, function(e, o) {
var i = cc.instantiate(o), s = i.addComponent("NewYearBoxAlert");
M.PopUpMgr.addPopUp(i, C.LayerMgr.topLayer, void 0, !0);
var n = t.rewardArray;
s.setTexts(a.getText(6013592), a.getText(6013593), n, 2);
});
};
e.prototype.addTreasureBox = function() {
var t = new cc.Node();
t.addComponent("NewYearTreasure").setIndexId(0);
t.setPosition(722, 950);
m.MadUtilsTS.changeLayerFor(t, h.LayerMask.map);
this.gameScene.add2Scene(t);
};
e.prototype.createPlayEffect = function(t, e, o, i) {
void 0 === i && (i = {});
o && (this.fireCount = 4);
this.scheduleOnce(function() {
t.setActionState([ "yanhua2_B", "yanhua4_B", "yanhua41_B", "yanhua3_B" ][e - 1], !1);
});
var s = t.node.getPosition(), n = this.beastNode.getPosition(), r = 0, a = Math.atan2(n.y - s.y, n.x - s.x);
if (a <= .5 * Math.PI && a >= .5 * -Math.PI) {
t.getComponent(d.Runner).direction = d.Direction.LEFT;
r = 1;
} else {
t.getComponent(d.Runner).direction = d.Direction.RIGHT;
r = 0;
}
var c = this;
3 == e ? cc.tween(this.node).delay(.7).call(function() {
return c.createFirework(t, e, s, n, r, o);
}).delay(.3).call(function() {
return c.createFirework(t, e, s, n, r, o);
}).delay(.3).call(function() {
return c.createFirework(t, e, s, n, r, o);
}).delay(.3).call(function() {
return c.createFirework(t, e, s, n, r, o).then(function() {
o && c.showRewardWords(i);
});
}).start() : this.scheduleOnce(function() {
c.createFirework(t, e, s, n, r, o).then(function() {
o && c.showRewardWords(i);
});
}, .7);
};
e.prototype.createFirework = function(t, e, o, i, s, n) {
var r = "standby";
2 == e && (r = "standby2");
this.idleCount++;
var a = this, c = new cc.Node();
this._animNodes.push(c);
var p = c.addComponent(sp.Skeleton);
p.premultipliedAlpha = !1;
p.skeletonData = this.fireWorks[e - 1];
if (n && 4 == e) {
c.addComponent("ObjectBase");
m.MadUtilsTS.changeLayerFor(c, h.LayerMask.map);
this.gameScene.add2Scene(c);
} else t.node.addChild(c, -1);
p.setAnimation(0, r, !0);
1 == e ? c.setPosition(cc.v2(s ? 40 : -40, 150)) : 2 == e ? c.setPosition(cc.v2(s ? 70 : -70, 110)) : 3 == e ? c.setPosition(cc.v2(s ? 50 : -50, 155)) : 4 == e && (n ? c.setPosition(cc.v2(s ? o.x + 120 : o.x - 120, o.y - 1)) : c.setPosition(cc.v2(s ? 120 : -120, 10)));
return new Promise(function(r) {
var l = [], h = cc.callFunc(function() {
a.showSnowBallAction(c, e, t, n, r);
});
switch (e) {
case 1:
b.SoundMgr.playEffect("10129");
l = [ u.NewYearActiveModel.setMoveLine(.5, cc.v2(s ? 40 : -40, 150), cc.v2(i.x - o.x - (s ? 40 : -40), i.y - o.y - 100), 500, 30), h ];
break;

case 2:
b.SoundMgr.playEffect("10130");
l = [ cc.delayTime(.6), cc.callFunc(function() {
c.setScale(1, 1);
c.setPosition(cc.v2(s ? 40 : -40, 369));
p.setAnimation(0, "standby", !1);
var t = u.NewYearActiveModel.getArmatureAngle(cc.v2(o.x + (s ? 40 : -40), o.y + 369), i);
c.angle = -t;
}), cc.moveBy(.3, cc.v2(i.x - o.x - (s ? 40 : -40), i.y - o.y - 369)).easing(cc.easeIn(2)).clone(), h ];
break;

case 3:
b.SoundMgr.playEffect("10131");
var d = u.NewYearActiveModel.getArmatureAngle(cc.v2(o.x + (s ? 45 : -45), o.y + 160), i);
c.angle = -d;
l = [ cc.moveBy(.3, cc.v2(i.x - o.x - (s ? 45 : -45), i.y - o.y - 160)).easing(cc.easeIn(2)).clone(), h ];
break;

case 4:
l = [ cc.callFunc(function() {
b.SoundMgr.playEffect("10132");
}), cc.delayTime(1.2), h ];
}
c.runAction(cc.sequence(l));
});
};
e.prototype.onBallCallback = function() {
this.hitCount--;
this.idleCount--;
};
e.prototype.roleMoveState = function(t, e, o) {
if (e) {
this.fireCount--;
if (this.fireCount <= 0 || 3 != o) {
y.MessageCenter.dispatch(l.EvName.STOP_PLAYER);
this.gameScene.getComponent(I.TouchHelper).setMovable(!0);
t.setActionState("stand_B");
t.clearStates();
this.fireCount = 4;
y.MessageCenter.dispatch(l.EvName.REFRESH_ACTIVE_UI);
}
} else t.setActionState("stand_B");
};
e.prototype.createFakeEffect = function(t, e) {
var o = this;
this.scheduleOnce(function() {
o.createPlayEffect(o.npcRoleAy[e[t][0]].getComponent("PlayerAvatar"), e[t][1], !1);
t > 0 && o.createFakeEffect(t - 1, e);
}, 1);
};
e.prototype.cleanScene = function() {
if (40036 == this.sId) {
var t = this.gameScene.player;
if (t && cc.isValid(t, !0)) {
this.gameScene.getComponent(I.TouchHelper).setMovable(!0);
this.player.getComponent(d.Runner).removeMoveEndListener(this.onMoveEnd, this);
}
if (this._animNodes) {
this._animNodes.forEach(function(t) {
var e = t.getComponent("ObjectBase");
if (!e || e.sceneID <= 0) {
t.removeFromParent(!0);
t.destroy();
}
});
this._animNodes.length = 0;
}
if (this.fireWorks) {
this.fireWorks.forEach(function(t) {
t.decRef();
});
this.fireWorks.length = 0;
}
}
};
e.prototype.onDestroy = function() {
this.removeEventListeners();
};
return n([ T ], e);
}(cc.Component));
o.NewYearScene = R;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gamescenes/helpers/TouchHelper": void 0,
"../../../scripts/gamescenes/objects/components/Runner": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/SoundMgr": void 0,
"../../../scripts/mgrs/UIMgr": void 0,
"../../../scripts/models/NewYearActiveModel": void 0,
"../../../scripts/models/SnowManModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/LayerMask": void 0,
"../../../scripts/utils/MadUtilsTS": void 0,
"../../utils3/EvName3": "EvName3"
} ],