MonolopMachine: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d2c780eC9lPzpMe4M3r1uRJ", "MonolopMachine");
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
o.MonolopMachine = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/mgrs/BundleMgr"), c = t("../../../model3/MonopoModel"), p = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../../scripts/core/events/MessageCenter"), h = t("../../../../scripts/utils/EvName"), u = t("../../../../scripts/mgrs/SoundMgr"), d = t("../../../../scripts/mgrs/LayerMgr"), g = t("./MonoplyStateMgr"), m = cc._decorator.ccclass, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.curIndex = 0;
e.curLv = 0;
e.machineData = {};
e.coinSpr = null;
e.upSpr = null;
e.downSpr = null;
e.clickState = 0;
e.gridSprite = null;
e.eventInfo = {};
e.ywSpine = null;
e.overSpine = null;
e.rCount = null;
e.rewardSpire = null;
e.isBlessing = !1;
e.nwSpr = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.gridSprite = this.getPathByNode("bg");
this.coinSpr = this.getPathByNode("bg/coinSpr");
this.upSpr = this.getPathByNode("bg/upSpr");
this.downSpr = this.getPathByNode("bg/downSpr");
this.ywSpine = this.getPathByNode("bg/yanwu");
this.overSpine = this.getPathByNode("bg/jianzao");
this.rCount = this.getPathByNode("bg/rCount");
this.nwSpr = this.getPathByNode("bg/nwSpr");
this.addButtonListen(this.gridSprite, this, this.onSelectMachine);
c.MonopoModel.getMonolopActiveState() && this.setSpriteFrameName(this.coinSpr, "dafuweng/dice_ui", "dice_xxb", null, a.default.monolopBundle);
};
e.prototype.onSelectMachine = function() {
c.MonopoModel.isMoveState || c.MonopoModel.isBuildState || l.MessageCenter.dispatch(h.EvName.CHECK_BUID_INFO, {
dataInfo: this.curLv,
idx: this.curIndex
});
};
e.prototype.start = function() {
this.showGridSpriteImage();
this.showEffectJump(this.coinSpr);
this.showEffectJump(this.upSpr);
this.showEffectJump(this.downSpr);
this.showEffectJump(this.rCount);
this.showEffectJump(this.nwSpr);
};
e.prototype.showEffectJump = function(t) {
var e = cc.tween().by(.5, {
position: cc.v3(0, 6, 0)
}), o = cc.tween().by(.5, {
position: cc.v3(0, -6, 0)
});
cc.tween(t).sequence(e, o).repeatForever().start();
};
e.prototype.showGridSpriteImage = function() {
this.setSpriteFrameName(this.gridSprite, "dafuweng/dice_ui", "kuangji" + this.curLv.toString(), null, a.default.monolopBundle);
this.coinSpr.active = this.checkShowState();
this.onPlayFinishFunc();
this.showEventEffect();
};
e.prototype.checkShowState = function() {
return this.curLv > 0 && this.machineData.starCoin > 0;
};
e.prototype.checkEventState = function(t) {
this.eventInfo = t;
this.showEventEffect();
};
e.prototype.showEventEffect = function() {
var t = !0, e = 0;
for (var o in this.eventInfo) t = !1;
if (!t) {
var i = p.getItem(this.eventInfo.eventId, "diceevent");
5 == i.ai ? e = 1 : 6 == i.ai && (e = 2);
}
var s = t ? 0 : this.eventInfo.exdata;
this.rCount.getComponent(cc.Label).string = "x" + s.toString();
this.rCount.active = s > 0;
this.upSpr.active = 1 == e;
this.downSpr.active = 2 == e;
this.nwSpr.active = this.isBlessing;
};
e.prototype.onPlayFinishFunc = function() {
this.scheduleOnce(function() {
cc.log("烟雾单2");
c.MonopoModel.reqCandyData();
}, 1);
};
e.prototype.setData = function(t, e) {
this.machineData = {};
this.machineData = t;
this.curLv = t.cellLv;
this.eventInfo = t.eventInfo;
this.curIndex = e;
t.hasOwnProperty("isBlessing") ? this.isBlessing = !0 : this.isBlessing = !1;
};
e.prototype.setMachineIcon = function(t) {
var e = this;
if (this.curLv != t.lv) {
this.curLv = t.lv;
if (this.ywSpine) {
c.MonopoModel.isBuildState = !0;
var o = this.ywSpine.getComponent(sp.Skeleton);
this.setSkeletonData(this.ywSpine, "ui/uiSpine/lhyanwu", "lhyanwu", 1, 0, function() {
o.setCompleteListener(function() {
cc.log("烟雾");
e.buildFinishEvent();
});
}, !0, !1);
u.SoundMgr.playEffect("dfwbuild", !1);
}
}
this.machineData.starCoin = c.MonopoModel.buildData[this.curIndex].starCoin;
cc.log("curStarCoin" + this.machineData.starCoin + "  " + this.curIndex);
this.coinSpr && (this.coinSpr.active = this.machineData.starCoin > 0);
if (t.hasOwnProperty("handlv")) {
this.isBlessing = !1;
this.nwSpr.active = !1;
}
};
e.prototype.buildFinishEvent = function() {
var t = this;
this.scheduleOnce(function() {
c.MonopoModel.reshowBuildUp(t.curIndex);
cc.log("烟雾单1");
c.MonopoModel.isBuildState = !1;
}, 1);
this.showGridSpriteImage1();
};
e.prototype.showGridSpriteImage1 = function() {
try {
this.setSpriteFrameName(this.gridSprite, "dafuweng/dice_ui", "kuangji" + this.curLv.toString(), null, a.default.monolopBundle);
} catch (t) {
cc.log("error");
}
var t = this;
if (this.curLv >= 5) {
c.MonopoModel.isMoveState = !0;
l.MessageCenter.dispatch(h.EvName.CLOSE_SCROLL_MOVE, !0);
var e = this.overSpine.getComponent(sp.Skeleton);
this.setSkeletonData(this.overSpine, "dafuweng/jianzaoqz", "jianzaoqz", 1, 0, function() {
e.setCompleteListener(function() {
cc.log("建造");
t.onPlayFinishFunc();
});
}, !0, !1, a.default.monolopBundle);
u.SoundMgr.playEffect("double_v", !1);
} else this.onPlayFinishFunc();
};
e.prototype.showRewardEffect = function() {
this.machineData.starCoin = 0;
this.coinSpr && (this.coinSpr.active = !1);
var t = this, e = cc.view.getVisibleSize(), o = this.node.convertToWorldSpaceAR(cc.v2(0, 0)), i = new cc.Node();
i.addComponent(cc.Sprite);
this.setSpriteFrameName(i, "dafuweng/dice_ui", "dice_xxb", null, a.default.monolopBundle);
i.x = o.x - .5 * e.width;
i.y = o.y - .5 * e.height;
this.rewardSpire = i;
d.LayerMgr.popUpLayer1.addChild(i);
g.MonoplyState.playCoinEffect(!0);
var s = cc.tween().bezierTo(1, cc.v2(i.x + 50, i.y + 100), cc.v2(i.x + 200, i.y + 400), cc.v2(.5 * e.width - 50, .5 * e.height - 100)), n = cc.tween().call(function() {
t.rewardSpire.removeFromParent();
g.MonoplyState.playCoinEffect(!1);
});
cc.tween(i).sequence(s, n).start();
};
e.prototype.showNewUpgradeEffect = function(t) {
this.nwSpr.active = t;
this.isBlessing = t;
};
return n([ m ], e);
}(r.UIComponent);
o.MonolopMachine = f;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/SoundMgr": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/MonopoModel": "MonopoModel",
"./MonoplyStateMgr": "MonoplyStateMgr"
} ],