LandUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "cf4f5n53kJBrLhgyzQvkKzE", "LandUI");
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
o.LandUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/mgrs/PlantSystemMgr"), p = t("../../../scripts/models/HomePlantModel"), h = t("../../../scripts/models/InventoryDB"), d = t("../../../scripts/utils/EvName"), u = t("../../../scripts/gui/uicomponents/UIComponent"), g = cc._decorator.ccclass, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.landCan = null;
e.progreLabel = null;
e.icon = null;
e.labelName = null;
e.companionNode = [];
e.zuowu = null;
e.progressBar = null;
e.progress = null;
e.lands = null;
e.datas = null;
e.spineNode = null;
e.bgTime = 0;
e.landId = 0;
e.isRefresh = !1;
e.totalTime = 0;
e.cropCurFinishT = 0;
e.refrashTime = -1;
e.refrashTimetemp = -1;
e.cropState = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.landCan = this.getPathByNode("landCan");
this.landCan.active = !1;
this.icon = this.getPathByNode("landCan/icon");
this.addButtonListen(this.icon, this, this.onClick);
this.progreLabel = this.getPathByNode("landCan/Label");
this.progressBar = this.getPathByNode("landCan/progressBar");
this.progressBar.active = !1;
this.progress = this.getPathByNode("landCan/progressBar/bar");
for (var e = 1; e < 6; e++) {
var o = this.getPathByNode("landCan/youmiao" + e);
this.companionNode.push(o);
}
this.labelName = this.getPathByNode("landCan/LabelName");
this.zuowu = this.getPathByNode("landCan/zuowu");
this.lands = this.getPathByNode("lands");
this.lands.active = !0;
this.addButtonListen(this.node, this, this.onClick);
this.progreLabel.getComponent(cc.Label).string = "";
this.labelName.getComponent(cc.Label).string = "";
this.spineNode = this.getPathByNode("spineNode");
this.spineNode.removeFromParent(!1);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.spineNode.destroy();
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(d.EvName.ALL_CROP_DATA_EVENT, this.onUpdataCropCallBack, this);
c.MessageCenter.on(d.EvName.SEED_CROP_EVENT, this.onSeedCropCallBack, this);
c.MessageCenter.on(d.EvName.HOME_LAND_EVENT, this.onlandUpdateCallBack, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(d.EvName.ALL_CROP_DATA_EVENT, this.onUpdataCropCallBack, this);
c.MessageCenter.off(d.EvName.SEED_CROP_EVENT, this.onSeedCropCallBack, this);
c.MessageCenter.off(d.EvName.HOME_LAND_EVENT, this.onlandUpdateCallBack, this);
};
e.prototype.start = function() {
this.progress.getComponent(cc.Sprite).fillRange = 0;
this.setTimeText();
this.schedule(this.updateCropState.bind(this), 1);
};
e.prototype.updateCropState = function() {
this.refrashTimetemp > 0 && this.refrashTimetemp--;
if (0 == this.refrashTimetemp) {
this.refrashTimetemp = this.refrashTime;
p.HomePlantModel.reqRefrashSoild(this.landId);
}
if (0 != this.totalTime && !(this.cropCurFinishT > this.totalTime)) {
this.setTimeText();
this.isRefrashCrop();
}
};
e.prototype.setData = function(t) {
this.datas = t.datas;
this.landId = t.id;
this.cropState = 0;
this.addPlantObject();
this.seedCrop(t.datas);
this.showCropPic();
};
e.prototype.onClick = function() {
p.HomePlantModel.openPlantEvent(this.landId);
};
e.prototype.onUpdataCropCallBack = function() {
if (p.HomePlantModel.soilArr[this.landId].hasOwnProperty("m")) {
this.seedCrop(p.HomePlantModel.soilArr[this.landId]);
this.datas.hasOwnProperty("m") && this.datas.m.hasOwnProperty("id") && this.showCropPic();
}
};
e.prototype.onSeedCropCallBack = function(t, e) {
this.updateLandData(e);
};
e.prototype.updateLandData = function(t) {
if (this.landId == t.landId) {
this.seedCrop(t);
this.datas.hasOwnProperty("m") && this.datas.m.hasOwnProperty("id") && this.showCropPic();
}
};
e.prototype.onlandUpdateCallBack = function(t, e) {
if (e == this.landId) {
this.landCan.active = !0;
this.lands.active = !1;
}
};
e.prototype.addPlantObject = function() {
this.datas.hasOwnProperty("m") && this.datas.m.hasOwnProperty("b") && (this.datas.pox = Math.floor(5 * Math.random()));
if (this.datas.hasOwnProperty("s")) {
this.landCan.active = 1 == this.datas.s;
this.lands.active = !(1 == this.datas.s);
}
};
e.prototype.seedCrop = function(t) {
var e = this.getRandomIndex(t);
-1 == e && delete this.datas.pox;
this.datas = t;
e > -1 && (this.datas.pox = e);
this.icon.active = !1;
for (var o = 0; o < 5; o++) this.companionNode[o].removeAllChildren();
this.cropState = 0;
this.progressBar.active = !1;
this.labelName.active = !1;
this.progreLabel.active = !1;
this.zuowu.removeAllChildren();
this.datas.hasOwnProperty("m") && this.datas.m.hasOwnProperty("s") && (this.cropState = this.datas.m.s);
this.setTimeText();
};
e.prototype.getRandomIndex = function(t) {
var e = -1, o = this.datas;
t.hasOwnProperty("m") && t.m.hasOwnProperty("b") && (e = o.hasOwnProperty("pox") ? o.pox : Math.floor(5 * Math.random()));
return e;
};
e.prototype.isRefrashCrop = function() {
var t = this.totalTime;
if (this.cropCurFinishT >= t && !this.isRefresh) {
this.isRefresh = !0;
p.HomePlantModel.reqRefrashSoild(this.landId);
}
};
e.prototype.setTimeText = function() {
if (0 != this.cropState) {
if (this.datas.hasOwnProperty("m") && this.cropState > 0) {
this.bgTime = this.getCurBeganTime();
this.totalTime = l.PlantSystemMgr.getCurStateNeedTime(this.datas.m.id, this.cropState, this.datas.m);
this.cropCurFinishT = l.PlantSystemMgr.getCropShowTime(this.totalTime, this.bgTime, this.datas);
if (this.datas.m.hasOwnProperty("at")) {
this.refrashTime = this.datas.m.at;
this.refrashTimetemp = this.refrashTime;
}
var t = r.getItem(this.datas.m.id, "home_plant_crop"), e = r.getItem(this.datas.m.id, "home_plant_show");
this.labelName.active = !0;
this.labelName.getComponent(cc.Label).string = a.getText(t.plant) + "(" + a.getText(e.period[this.cropState - 1]) + ")";
}
if (0 != this.totalTime && 7 != this.cropState) {
var o = this.totalTime;
this.cropCurFinishT = l.PlantSystemMgr.getCropShowTime(o, this.bgTime, this.datas);
if (this.cropCurFinishT >= 0 && o >= this.cropCurFinishT) {
this.progressBar.active = !0;
this.progreLabel.active = !0;
this.progress.getComponent(cc.Sprite).fillRange = this.cropCurFinishT / o;
this.progreLabel.getComponent(cc.Label).string = h.InventoryDB.getDayDurationTime(o - this.cropCurFinishT);
}
} else {
this.progressBar.active = !1;
this.progreLabel.active = !0;
this.progreLabel.getComponent(cc.Label).string = a.getText(3246);
}
} else {
this.progressBar.active = !1;
this.progreLabel.active = !1;
}
};
e.prototype.showCropPic = function() {
if (this.datas.hasOwnProperty("m") && this.datas.m.hasOwnProperty("id")) {
var t = r.getItem(this.datas.m.id, "home_plant_show"), e = {
0: t.chiwan,
1: t.zhongzi,
2: t.youmiao,
3: t.chengzhang,
4: t.chengshu,
5: t.shangpin,
6: t.zhenpin,
7: t.juepin
}, o = cc.assetManager.getBundle("plants");
if (t) {
var i = e[this.cropState], s = i + "/" + i;
this.addSpineNode(this.zuowu, s, "atk", 0, .8, o);
}
if (this.datas.m.hasOwnProperty("eid") && this.datas.m.eid > 0) {
if (4 == this.datas.m.eid) {
var n = this.getCropPeatData(), a = n + "/" + n;
this.addSpineNode(this.zuowu, a, "atk", 1, .8, o);
}
this.setCropEventImage(this.datas.m.eid);
}
if (this.cropState > 0 && this.datas.m.hasOwnProperty("b")) for (var c = this.datas.pox, l = t.chengzhang + "/" + t.chengzhang, p = 0; p < 5; p++) p == c && this.addSpineNode(this.companionNode[c], l, "atk", 0, .6, o);
this.showGuangCircle();
}
};
e.prototype.showGuangCircle = function() {
var t = r.getItem(this.datas.m.id, "home_plant_show");
if (this.cropState >= 5) {
var e = t.guanghuan + "_" + this.cropState, o = e + "/" + e;
this.addSpineNode(this.zuowu, o, "atk", 3, .8, cc.assetManager.getBundle("plants"));
}
};
e.prototype.setCropEventImage = function(t) {
var e = r.getItem(t, "home_plant_cropevent").icon;
this.icon.active = !0;
this.setSpriteFrame(this.icon, e, !0, null, cc.assetManager.getBundle("cultivation"));
};
e.prototype.getCurBeganTime = function() {
var t = 0, e = 0, o = 0;
if (this.datas.hasOwnProperty("m")) {
this.datas.m.hasOwnProperty("t") && (t = this.datas.m.t);
this.datas.m.hasOwnProperty("id") && (e = l.PlantSystemMgr.getCropGrowingTime(this.cropState, this.datas.m.id));
this.datas.m.hasOwnProperty("pt") && (o = this.datas.m.pt);
}
return t + e + o;
};
e.prototype.getCropPeatData = function() {
var t = r.getItem(this.datas.m.id, "home_plant_show"), e = {
1: t.chonghaizz,
2: t.chonghaiym,
3: t.chonghaisz,
4: t.chonghaics,
5: t.chonghaics,
6: t.chonghaics,
7: t.chonghaics
}, o = l.PlantSystemMgr.getCropPestState(this.datas.m);
return 1 == this.cropState || 2 == this.cropState ? e[this.cropState] : e[this.cropState] + "_" + o;
};
e.prototype.addSpineNode = function(t, e, o, i, s, n) {
void 0 === n && (n = null);
var r = cc.instantiate(this.spineNode);
r.setScale(cc.v3(s, s, s));
this.setSkeletonData(r, e, o, s, 0, null, !0, !0, n);
t.addChild(r);
};
return n([ g ], e);
}(u.UIComponent);
o.LandUI = f;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/PlantSystemMgr": void 0,
"../../../scripts/models/HomePlantModel": void 0,
"../../../scripts/models/InventoryDB": void 0,
"../../../scripts/utils/EvName": void 0
} ],