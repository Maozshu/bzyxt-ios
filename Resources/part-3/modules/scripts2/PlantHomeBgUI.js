PlantHomeBgUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "82e7dwygZFGRYYvaLogIncy", "PlantHomeBgUI");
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
o.PlantHomeBgUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/mgrs/BundleMgr"), h = t("../../../scripts/mgrs/TimeMgr"), d = t("../../../scripts/models/HomePlantModel"), u = t("../../../scripts/utils/EvName"), g = t("../../../scripts/gui/uicomponents/Alert"), f = t("../../../scripts/gui/uicomponents/UIComponent"), m = t("../../../scripts/mgrs/LayerMgr"), v = cc._decorator.ccclass, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.landNode = null;
e.doghouse = null;
e.dog = null;
e.waterwheel = null;
e.door_bg = null;
e.sale = null;
e.lvLabel = null;
e.friend_bg = null;
e.doorLabel = null;
e.boat = null;
e.spineNode = null;
e.PlantLandUI = null;
e.dogPos = [];
e.timeIdAy = [];
e.isStopAct = !1;
e.maps = {};
e.uiOpenTime = 0;
e.timeValue = 0;
e.houseType = 0;
e.farmId = 0;
e.isOwnHome = 0;
e.sceneId = 0;
e.curState = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.maps = {
1147: "hehua_home",
1118: "huashan_home",
1119: "wudu_home",
1120: "xueshan_home"
};
this.landNode = this.getPathByNode("home_bg/landNode");
this.doghouse = this.getPathByNode("home_bg/doghouse");
this.doghouse.active = !1;
this.addButtonListen(this.doghouse, this, this.onClickDogHouse);
this.dog = this.getPathByNode("home_bg/dog");
this.addButtonListen(this.dog, this, this.onClickDog);
this.lvLabel = this.getPathByNode("home_bg/dog/LvLabel");
this.lvLabel.active = !1;
this.dogPos.push(this.dog.getPosition());
this.dogPos.push(this.getPathByNode("home_bg/dogPos1").getPosition());
this.dogPos.push(this.getPathByNode("home_bg/dogPos2").getPosition());
this.waterwheel = this.getPathByNode("home_bg/waterwheel");
this.door_bg = this.getPathByNode("home_bg/door_bg");
this.addButtonListen(this.door_bg, this, this.onTapHomeInforShow);
this.doorLabel = this.door_bg.getChildByName("label");
this.sale = this.getPathByNode("home_bg/sale");
this.sale.active = !1;
this.addButtonListen(this.sale, this, this.onClickSale);
this.friend_bg = this.getPathByNode("home_bg/friend_bg");
this.addButtonListen(this.friend_bg, this, this.onClickFriend);
this.boat = this.getPathByNode("home_bg/boat");
this.spineNode = this.dog.getChildByName("spineNode");
this.PlantLandUI = this.getPathByNode("PlantLandUI");
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(u.EvName.HOME_RANDOM_EVENT, this.onHomeEventCallBack, this);
c.MessageCenter.on(u.EvName.DOG_HANG_EVENT, this.onDogHangCallBack, this);
c.MessageCenter.on(u.EvName.DOG_FEED_STATE_EVENT, this.onDogFeedCallBack, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(u.EvName.HOME_RANDOM_EVENT, this.onHomeEventCallBack, this);
c.MessageCenter.off(u.EvName.DOG_HANG_EVENT, this.onDogHangCallBack, this);
c.MessageCenter.off(u.EvName.DOG_FEED_STATE_EVENT, this.onDogFeedCallBack, this);
};
e.prototype.start = function() {
this.uiOpenTime = .001 * h.TimeMgr.getSTimestamp();
};
e.prototype.setData = function(t) {
this.data = t;
this.houseType = t.type;
this.farmId = t.farmId;
this.isOwnHome = t.homeState;
var e = r.getBuildHouseObj(t.farmId);
this.sceneId = e.mapid_real;
this.addPlantLayer(this.sceneId);
this.addBaseUILayer();
this.showDogNpc();
d.HomePlantModel.homeShop > 0 && (this.sale.active = !0);
};
e.prototype.onClickDog = function() {
d.HomePlantModel.openDogStateUI();
};
e.prototype.onClickDogHouse = function() {
var t = d.HomePlantModel.dogData;
0 == this.isOwnHome && (11193 == t.id && d.HomePlantModel.getDogCurState() ? p.default.prefabs.load("cultivationUI/DogFeedUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
l.PopUpMgr.addPopUp(o, m.LayerMgr.popUpLayer);
o.addComponent("DogFeedUI");
}) : 11193 != t.id || d.HomePlantModel.getDogCurState() ? g.default.show(a.getText(3455)) : g.default.show(a.getText(3454)));
};
e.prototype.onClickFriend = function() {
0 == d.HomePlantModel.typeId && d.HomePlantModel.showSearchHomeUI();
};
e.prototype.onClickSale = function() {
d.HomePlantModel.homeShop > 0 && d.HomePlantModel.reqGetSaleShop();
};
e.prototype.onDogFeedCallBack = function(t, e) {
var o = this;
this.curState = e.state;
if (5 == e.state) {
var i = this.dogPos[0], s = e.id + "_dogaction/" + e.id + "_dogaction";
this.dogChange2State();
this.setSkeletonData(this.spineNode, s, "Standby", 1, 0, function() {
o.playAct();
}, !0, !0, cc.assetManager.getBundle("plants"));
this.dog.setPosition(i);
g.default.show(a.getText(3456));
} else if (4 == e.state) {
this.dogChange2State();
this.playAct();
}
};
e.prototype.onDogHangCallBack = function(t, e) {
if (!e) {
this.timeValue = 0;
d.HomePlantModel.updateHomeNewData();
}
};
e.prototype.onHomeEventCallBack = function() {
this.showDogNpc();
};
e.prototype.showDogNpc = function() {
var t = this, e = d.HomePlantModel.dogData;
if (e.hasOwnProperty("id")) {
var o = d.HomePlantModel.getDogDeadValue(), i = this.dogPos[0], s = this.dogPos[0];
this.curState = o;
var n = e.id + "_dogaction/" + e.id + "_dogaction", r = "Standby";
if (0 == o) {
r = "Injured";
this.dog.stopAllActions();
this.dog.setPosition(s);
} else {
r = "Standby";
this.dog.setPosition(i);
1 == d.HomePlantModel.typeId && 0 == d.HomePlantModel.isFriend && (this.curState = 2);
}
this.dogChange2State();
this.setSkeletonData(this.spineNode, n, r, 1, 0, function() {
0 != o && t.playAct();
}, !0, !0, cc.assetManager.getBundle("plants"));
}
};
e.prototype.addBaseUILayer = function() {
var t = this.houseType, e = "dog_" + this.sceneId.toString() + t.toString(), o = this.maps[this.sceneId] + "/" + e;
this.setSpriteFrame(this.doghouse, o, !0, null, cc.assetManager.getBundle("cultivation"));
var i = {
1147: {
1: "water_shuiche",
2: "water_jing",
3: "water_shuitong"
},
1118: {
1: "water_shuiche",
2: "water_jing",
3: "water_biandan"
},
1119: {
1: "water_shuiche",
2: "water_jing",
3: "water_shuiweng"
},
1120: {
1: "water_shuiche",
2: "water_jing",
3: "water_shuiweng"
}
}[this.sceneId][t], s = i + "/" + i;
this.setSkeletonData(this.waterwheel, s, "atk", 1, 0, null, !0, !0, cc.assetManager.getBundle("plants"));
};
e.prototype.addPlantLayer = function(t) {
var e = cc.instantiate(this.PlantLandUI);
this.landNode.addChild(e);
e.addComponent("PlantLandUI").setData({
sceneId: t
});
};
e.prototype.onTapHomeInforShow = function() {
if (0 == d.HomePlantModel.typeId) {
var t = a.getText(3185) + ": " + d.HomePlantModel.plantSeedData.plantExp;
t = t + "\n" + a.getText(3163) + ": " + d.HomePlantModel.getCanUseLand();
g.default.show(t);
}
};
e.prototype.dogInjureState = function() {
var t = this.spineNode.getComponent(sp.Skeleton);
t && t.setAnimation(0, "Injured", !0);
};
e.prototype.dogStandbyState = function() {
var t = this.spineNode.getComponent(sp.Skeleton);
t && t.setAnimation(0, "Standby", !0);
};
e.prototype.dogHappyState = function() {
var t = this.spineNode.getComponent(sp.Skeleton);
t && t.setAnimation(0, "Happy", !0);
};
e.prototype.dogNiaoState = function() {
var t = this.spineNode.getComponent(sp.Skeleton);
t && t.setAnimation(0, "niaoniao", !0);
};
e.prototype.dogWalkToB = function() {
var t = this.spineNode.getComponent(sp.Skeleton);
t && t.setAnimation(0, "walk", !0);
};
e.prototype.dogRoarState = function() {
var t = this.spineNode.getComponent(sp.Skeleton);
t && t.setAnimation(0, "roar", !0);
};
e.prototype.dogChangeState = function() {
this.dog.setScale(-1, 1, 1);
};
e.prototype.dogChange2State = function() {
this.dog.setScale(1, 1, 1);
};
e.prototype.actionStopAct = function() {
this.isStopAct = !0;
};
e.prototype.actPausePlay = function() {
this.isStopAct = !1;
};
e.prototype.playAct = function() {
var t = this;
if (0 != this.curState) {
var e = this.curState, o = this.dogPos[0], i = this.dogPos[1], s = this.dogPos[2], n = cc.tween().call(this.dogStandbyState.bind(this)), r = cc.tween().delay(4), a = cc.tween().call(this.dogHappyState.bind(this)), c = cc.tween().delay(6.8), l = cc.tween().call(this.dogStandbyState.bind(this)), p = cc.tween().delay(4), h = cc.tween().call(this.dogWalkToB.bind(this)), d = cc.tween().to(3, {
position: cc.v3(i)
}), u = cc.tween().to(3, {
position: cc.v3(s)
}), g = cc.tween().to(3, {
position: cc.v3(o)
}), f = cc.tween().call(this.dogNiaoState.bind(this)), m = cc.tween().call(this.dogChangeState.bind(this)), v = cc.tween().delay(2.8), y = cc.tween().call(this.dogRoarState.bind(this)), I = cc.tween().delay(6.9), b = cc.tween().delay(4), C = cc.tween().call(this.dogChange2State.bind(this)), _ = cc.tween().delay(4);
if (1 == e) cc.tween(this.dog).sequence(n, r, a, c, l, p, h, m, d, n, r, a, c, l, p, h, C, g, n, r, h, u, f, v, n, r, m, h, g).repeatForever().start(); else if (2 == e) cc.tween(this.dog).sequence(n, _, y, I, n, _, h, m, d, n, b, y, I, n, b, h, C, g, m).repeatForever().start(); else if (4 == e) this.worldEffect(); else if (5 == e) {
var M = cc.tween().call(this.dogHappyState.bind(this)), B = cc.tween().delay(3), N = cc.tween().call(function() {
t.curState = 1;
t.playAct();
});
cc.tween(this.dog).sequence(M, B, N).start();
}
}
};
e.prototype.onClickEvent = function() {
d.HomePlantModel.openDogStateUI();
};
e.prototype.worldEffect = function() {
for (var t = this, e = 0, o = 0; o < 20; o++) {
var i = setTimeout(function() {
var o = t.getLVTxt(), i = cc.tween().to(2, {
position: cc.v3(0, 120, 0)
}), s = cc.tween().call(function() {
t.dog.removeChild(o);
var i = t.timeIdAy.shift();
clearTimeout(i);
if (20 == ++e && 4 == t.curState) {
t.curState = 1;
c.MessageCenter.dispatch(u.EvName.DOG_FEED_STATE_EVENT, {
id: 11194,
state: 5
});
}
});
cc.tween(o).sequence(i, s).start();
}, 300 * o);
this.timeIdAy.push(i);
}
};
e.prototype.getLVTxt = function() {
var t = new cc.Node("Label");
t.setAnchorPoint(cc.v2(.5, 0));
var e = t.addComponent(cc.Label);
e.fontSize = 20;
e.string = a.getText("3451");
t.color = cc.color(0, 0, 0, 255);
var o = t.addComponent(cc.LabelOutline);
o.width = 3;
o.color = cc.color(255, 255, 255, 255);
t.setPosition(cc.v3(0, 0, 0));
this.dog.addChild(t);
return t;
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
for (var e = 0; e < this.timeIdAy.length; e++) clearTimeout(this.timeIdAy[e]);
this.timeIdAy = [];
};
return n([ v ], e);
}(f.UIComponent);
o.PlantHomeBgUI = y;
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
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/HomePlantModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],