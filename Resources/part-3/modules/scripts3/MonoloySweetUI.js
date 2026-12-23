MonoloySweetUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0fca2EFB/1G6qHaApAFzvmB", "MonoloySweetUI");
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
o.MonoloySweetUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/core/events/MessageCenter"), c = t("../../../model3/MonopoModel"), p = t("../../../../scripts/utils/EvName"), l = t("../../../../scripts/mgrs/BundleMgr"), h = cc._decorator, u = h.ccclass, d = (h.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabMap = {
bd: "monolopBundle",
prefab: "monopoly/MonoloySweetUI"
};
e.listNode = [];
e.dataList = {};
e.iconGrid = null;
e.sweetList = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
cc.log("enter map");
};
e.prototype.start = function() {
var t = this, e = this;
l.default.loadFrom(l.default.monolopBundle, "monopoly/SweetIcon", cc.Prefab).then(function(o) {
e.iconGrid = o;
t.showAllGrids();
});
};
e.prototype.showAllGrids = function() {
for (var t = c.MonopoModel.gridMapArray, e = 0; e < 70; e++) {
var o = this.getPathByNode("bgNode/Panel_" + Number(e).toString());
this.listNode.push(o);
var i = cc.instantiate(this.iconGrid);
i.addComponent("SweetIcon").setData(e, t[e]);
o.addChild(i);
this.sweetList.push(i);
}
};
e.prototype.setData = function(t) {
for (var e = [], o = 1; o < arguments.length; o++) e[o - 1] = arguments[o];
this.dataList = t;
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(p.EvName.CHIRST_PRODUCE_EVENT, this.onChirstProducCallBack, this);
a.MessageCenter.on(p.EvName.GET_SWEET_REWARD, this.onSweetRewardCallBack, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(p.EvName.CHIRST_PRODUCE_EVENT, this.onChirstProducCallBack, this);
a.MessageCenter.off(p.EvName.GET_SWEET_REWARD, this.onSweetRewardCallBack, this);
};
e.prototype.onSweetRewardCallBack = function(t, e) {
cc.log("curleng = " + e);
if (this.sweetList.length > 0) {
var o = this.sweetList[e].getComponent("SweetIcon");
o && o.getRewards();
}
};
e.prototype.onChirstProducCallBack = function(t, e) {
for (var o in e) e[o][3][1] > 0 && this.sweetList[o].getComponent("SweetIcon").finishReward(e[o][3][1]);
};
return n([ u ], e);
}(r.UIComponent));
o.MonoloySweetUI = d;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/MonopoModel": "MonopoModel"
} ],