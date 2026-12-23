PlantLandUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ea232rthypPQq4/0mtDbM7s", "PlantLandUI");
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
o.PlantLandUI = void 0;
var r = t("../../../scripts/models/HomePlantModel"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/utils/EvName"), p = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.LandUI = null;
e.drys = [];
e.sceneId = 0;
e.lands = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.sceneId = 0;
this.LandUI = this.getPathByNode("LandUI");
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(l.EvName.MULTIP_SEED_CROP, this.onMultiSeedCrop, this);
c.MessageCenter.on(l.EvName.BATCH_SEED_CROP_EVENT, this.onBatchSeedCrop, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(l.EvName.MULTIP_SEED_CROP, this.onMultiSeedCrop, this);
c.MessageCenter.off(l.EvName.BATCH_SEED_CROP_EVENT, this.onBatchSeedCrop, this);
};
e.prototype.start = function() {
var t, e = r.HomePlantModel.getHomeLands(this.sceneId);
t = e > 4 && e <= 9 ? 9 : e > 9 ? 15 : 4;
this.getPathByNode("dry" + t).active = !0;
for (var o = 0; o < t; o++) {
var i = this.getPathByNode("dry" + t + "/" + (o + 1));
i.tag1 = o + 1;
this.drys.push(i);
}
for (o = 0; o < e; o++) {
var s = cc.instantiate(this.LandUI);
s.active = !0;
s.setPosition(cc.v3(0, 0, 0));
this.drys[o].addChild(s);
var n = {
id: o,
datas: r.HomePlantModel.soilArr[o]
}, a = s.addComponent("LandUI");
a.setData(n);
this.lands.push(a);
}
};
e.prototype.setData = function(t) {
this.data = t;
this.sceneId = this.data.sceneId;
};
e.prototype.onMultiSeedCrop = function(t, e) {
for (var o = 0; o < e.length; o++) {
var i = e[o];
this.lands[i.landId].updateLandData(i);
}
};
e.prototype.onBatchSeedCrop = function(t, e) {
if (e) for (var o = 0; o < e.length; o++) {
var i = e[o];
this.lands[i.landId].updateLandData(i);
}
};
return n([ p ], e);
}(a.UIComponent);
o.PlantLandUI = h;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/HomePlantModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],