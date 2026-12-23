MonoloyMap: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a1763m0ERVDZKbXTdzjx4s4", "MonoloyMap");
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
o.MonoloyMap = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/core/events/MessageCenter"), c = t("../../../../scripts/mgrs/GSceneMgr"), p = t("../../../../scripts/mgrs/SoundMgr"), l = t("../../../model3/MonopoModel"), h = t("../../../../scripts/utils/EvName"), u = t("../../../../scripts/mgrs/BundleMgr"), d = t("../../../../scripts/gameconfigs/LangMgr"), g = t("./MonoplyStateMgr"), m = t("../../../../scripts/gui/uicomponents/Alert"), f = cc._decorator, y = f.ccclass, v = (f.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabMap = {
bd: "monolopBundle",
prefab: "monopoly/MonoloyMap"
};
e.listNode = [];
e.dataList = {};
e.chirstmAction = null;
e.curStepTxt = null;
e.palyState = 1;
e.machineAy = {};
e.tipAction = null;
e.machineList = {};
e.tempNode = null;
e.iconGrid = null;
e.gridIconList = [];
e.bg = null;
e.bgSong = "";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.bg = this.getPathByNode("bgNode");
this.chirstmAction = this.getPathByNode("bgNode/chirstAct");
this.curStepTxt = this.getPathByNode("bgNode/chirstAct/curStepTxt").getComponent(cc.Label);
this.tipAction = this.getPathByNode("bgNode/actonNode");
if (l.MonopoModel.getMonolopActiveState()) {
var e = this.getPathByNode("bgNode/bgSpirte1"), o = this.getPathByNode("bgNode/bgSpirte2");
this.setSpriteFrame(e, "dafuweng/dice_map1", !0, null, u.default.monolopBundle);
this.setSpriteFrame(o, "dafuweng/dice_map2", !0, null, u.default.monolopBundle);
}
this.resetBaseState();
};
e.prototype.resetBaseState = function() {
l.MonopoModel.allGridNode = [];
this.curStepTxt.string = this.getGiftNumStr().toString();
this.bgSong = p.SoundMgr.curMusicUrl;
p.SoundMgr.playBgMusic("jinglebells", !0, !0, !1);
};
e.prototype.start = function() {
c.GSceneMgr.hideScene();
this.loadSweetPrefab();
};
e.prototype.loadSweetPrefab = function() {
var t = this;
u.default.loadFrom(u.default.monolopBundle, "monopoly/MonoloySweetUI", cc.Prefab).then(function(e) {
var o = cc.instantiate(e);
o.addComponent("MonoloySweetUI");
t.bg.addChild(o);
t.loadGridPrefab();
});
};
e.prototype.loadGridPrefab = function() {
var t = this;
u.default.loadFrom(u.default.monolopBundle, "monopoly/GridIcon", cc.Prefab).then(function(e) {
t.iconGrid = e;
t.showAllGrids();
t.loadMachinePrefab();
});
};
e.prototype.loadMachinePrefab = function() {
var t = this;
u.default.loadFrom(u.default.monolopBundle, "monopoly/MonolopMachine", cc.Prefab).then(function(e) {
t.tempNode = e;
t.showBuildAll();
});
};
e.prototype.showAllGrids = function() {
for (var t = l.MonopoModel.gridMapArray, e = 0; e < 70; e++) {
var o = this.getPathByNode("bgNode/Panel_" + Number(e).toString());
this.setSpriteFrameName(o, "dafuweng/dice_ui", this.getIconName(t[e][0]), null, u.default.monolopBundle);
this.addButtonListen(o, this, this.selectIndetCallBack, e);
this.listNode.push(o);
var i = cc.instantiate(this.iconGrid);
i.addComponent("GridIcon").setData(e, t[e]);
o.addChild(i);
this.gridIconList.push(i);
l.MonopoModel.allGridNode.push(o);
}
a.MessageCenter.dispatch(h.EvName.CREATE_MONOLOP_PLAYER, this.listNode);
};
e.prototype.showBuildAll = function() {
for (var t = [ 6, 13, 18, 23, 28, 33, 41, 49, 54, 59, 64, 69 ], e = l.MonopoModel.buildData, o = 0; o < t.length; o++) {
var i = this.getPathByNode("bgNode/buildNode" + Number(o + 1).toString()), s = cc.instantiate(this.tempNode);
s.addComponent("MonolopMachine").setData(e[t[o]], t[o]);
i.addChild(s);
this.machineAy[t[o]] = s;
this.machineList[t[o]] = i;
}
};
e.prototype.setData = function(t) {
for (var e = [], o = 1; o < arguments.length; o++) e[o - 1] = arguments[o];
this.dataList = t;
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(h.EvName.CHIRST_MAN_PLAY, this.onPlayCallBack, this);
a.MessageCenter.on(h.EvName.BUIILD_GRID_FINISH, this.onFinishBuildCallBack, this);
a.MessageCenter.on(h.EvName.REFRESH_GRID_FINISH, this.onFreshGridCallBack, this);
a.MessageCenter.on(h.EvName.SINGLE_REFRESH_GRID_FINISH, this.onFreshSingleCallBack, this);
a.MessageCenter.on(h.EvName.MACHINE_STAR_REWARD, this.onMachineRewardCallBack, this);
a.MessageCenter.on(h.EvName.MACHINE_EVENT_UPDATE, this.onMachineUpdateeCallBack, this);
a.MessageCenter.on(h.EvName.MACHINE_STATE_TIP_EVENT, this.onMachineTipeCallBack, this);
a.MessageCenter.on(h.EvName.MACHINE_UPGRADE_STATE_EVENT, this.onMachineStateCallBack, this);
a.MessageCenter.on(h.EvName.CHIRST_GRID_FINISH, this.onChirstGridCallBack, this);
a.MessageCenter.on(h.EvName.UPDATE_GIFT_NUM_EVENT, this.onUpdatNumbersdCallBack, this);
a.MessageCenter.on(h.EvName.MONOLOP_DROP_NPC, this.onProduceNpcCallBack, this);
a.MessageCenter.on(h.EvName.MONOLOP_DROP_NPC_DELETE, this.onDeleteNpcCallBack, this);
a.MessageCenter.on(h.EvName.MONOLOP_ADD_NPC_TIP, this.onAddNpcTipCallBack, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(h.EvName.CHIRST_MAN_PLAY, this.onPlayCallBack, this);
a.MessageCenter.off(h.EvName.BUIILD_GRID_FINISH, this.onFinishBuildCallBack, this);
a.MessageCenter.off(h.EvName.REFRESH_GRID_FINISH, this.onFreshGridCallBack, this);
a.MessageCenter.off(h.EvName.SINGLE_REFRESH_GRID_FINISH, this.onFreshSingleCallBack, this);
a.MessageCenter.off(h.EvName.MACHINE_STAR_REWARD, this.onMachineRewardCallBack, this);
a.MessageCenter.off(h.EvName.MACHINE_EVENT_UPDATE, this.onMachineUpdateeCallBack, this);
a.MessageCenter.off(h.EvName.MACHINE_STATE_TIP_EVENT, this.onMachineTipeCallBack, this);
a.MessageCenter.off(h.EvName.MACHINE_UPGRADE_STATE_EVENT, this.onMachineStateCallBack, this);
a.MessageCenter.off(h.EvName.CHIRST_GRID_FINISH, this.onChirstGridCallBack, this);
a.MessageCenter.off(h.EvName.UPDATE_GIFT_NUM_EVENT, this.onUpdatNumbersdCallBack, this);
a.MessageCenter.off(h.EvName.MONOLOP_DROP_NPC, this.onProduceNpcCallBack, this);
a.MessageCenter.off(h.EvName.MONOLOP_DROP_NPC_DELETE, this.onDeleteNpcCallBack, this);
a.MessageCenter.off(h.EvName.MONOLOP_ADD_NPC_TIP, this.onAddNpcTipCallBack, this);
};
e.prototype.onProduceNpcCallBack = function(t, e) {
for (var o in e) this.gridIconList[o].getComponent("GridIcon").createDropNpc(e[o][2]);
};
e.prototype.onDeleteNpcCallBack = function(t, e) {
for (var o = 0; o < e.length; o++) this.gridIconList[e[o]].getComponent("GridIcon").deleteDropNpc();
};
e.prototype.onAddNpcTipCallBack = function(t, e) {
this.machineAy[e].getComponent("MonolopMachine").showNewUpgradeEffect(!0);
};
e.prototype.onUpdatNumbersdCallBack = function() {
this.curStepTxt.string = this.getGiftNumStr().toString();
};
e.prototype.onChirstGridCallBack = function(t, e) {
this.gridIconList[e.index].getComponent("GridIcon").finishReward(e.b);
if (e.b) {
a.MessageCenter.dispatch(h.EvName.CLOSE_SCROLL_MOVE, !0);
l.MonopoModel.isMoveState = !0;
this.scheduleOnce(function() {
l.MonopoModel.reqCandyData();
}, .5);
} else l.MonopoModel.reqCandyData();
};
e.prototype.onMachineRewardCallBack = function(t, e) {
for (var o = 0; o < e.length; o++) this.machineAy[e[o]].getComponent("MonolopMachine").showRewardEffect();
};
e.prototype.onMachineTipeCallBack = function(t, e) {
var o = e.index;
if (e.b) {
if (this.machineList.hasOwnProperty(o)) {
var i = this.machineList[o].getPosition();
try {
this.setSkeletonData(this.tipAction, "dafuweng/dituguan_tagx", "dituguan_tagx", 1, 0, null, !0, !0, u.default.monolopBundle);
this.tipAction.x = i.x;
this.tipAction.y = i.y;
} catch (t) {
cc.error(t.message);
}
}
} else this.tipAction.active = !1;
};
e.prototype.onMachineUpdateeCallBack = function(t, e) {
for (var o in e) this.machineAy[o] && this.machineAy[o].getComponent("MonolopMachine").checkEventState(e[o]);
};
e.prototype.onMachineStateCallBack = function(t, e) {
var o = this.machineList[e].getPosition();
a.MessageCenter.dispatch(h.EvName.MACHINE_UPGRADE_EVENT, o);
};
e.prototype.onFreshSingleCallBack = function(t, e) {
this.gridIconList[e].getComponent("GridIcon").finishGridGetReward();
};
e.prototype.onFreshGridCallBack = function(t, e) {
for (var o = 0; o < e.length; o++) this.gridIconList[e[o]].getComponent("GridIcon").finishGetReward();
};
e.prototype.onFinishBuildCallBack = function(t, e) {
for (var o = 0; o < e.length; o++) {
var i = e[o].gridIndx;
if (this.machineAy.hasOwnProperty(i)) {
var s = this.machineAy[i].getComponent("MonolopMachine");
s && s.setMachineIcon(e[o]);
}
}
};
e.prototype.onPlayCallBack = function() {
g.MonoplyState.lockMoveState = !0;
this.curStepTxt.string = this.getGiftNumStr();
var t = this.chirstmAction.getComponent(sp.Skeleton);
t.setAnimation(0, "atk2", !1);
this.palyState = 2;
t.setCompleteListener(this.playOverCallBack.bind(this));
t.setEventListener(function(t, e) {
var o = e.data.name.split("_");
o.length > 0 && "sfx" == o[0] && p.SoundMgr.playEffect(o[1]);
});
};
e.prototype.playOverCallBack = function() {
if (2 == this.palyState) {
var t = this.chirstmAction.getComponent(sp.Skeleton);
t.setAnimation(0, "atk1", !1);
this.palyState = 1;
t.setCompleteListener(this.playOverCallBack.bind(this));
} else {
a.MessageCenter.dispatch(h.EvName.MONOLOY_MAPRESET_EVENT);
l.MonopoModel.openSweetCandyReward();
g.MonoplyState.lockMoveState = !1;
m.default.show(d.getText(6000287));
}
};
e.prototype.getGiftNumStr = function() {
var t = l.MonopoModel.chirstGiftData, e = t.maxSteps - t.currentSteps;
return d.getText(5912).replace(/\[1\]/, e);
};
e.prototype.getIconName = function(t) {
return "dice_cell" + t;
};
e.prototype.selectIndetCallBack = function(t) {
var e = t.node.tag1, o = l.MonopoModel.gridMapArray;
cc.log("select index === " + e);
a.MessageCenter.dispatch(h.EvName.CHECK_GRIY_INFO, {
dataInfo: o[e],
idx: e
});
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
c.GSceneMgr.showScene();
p.SoundMgr.playBgMusic(this.bgSong);
};
e.prototype.update = function() {};
return n([ y ], e);
}(r.UIComponent));
o.MonoloyMap = v;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/GSceneMgr": void 0,
"../../../../scripts/mgrs/SoundMgr": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/MonopoModel": "MonopoModel",
"./MonoplyStateMgr": "MonoplyStateMgr"
} ],