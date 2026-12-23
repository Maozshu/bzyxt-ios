PlantHomeUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9f991vbM5hBnJeWVVTTaX88", "PlantHomeUI");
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
o.PlantHomeUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/mgrs/BundleMgr"), h = t("../../../scripts/mgrs/PlantSystemMgr"), d = t("../../../scripts/models/HomePlantModel"), u = t("../../../scripts/utils/EvName"), g = t("../../../scripts/gui/uicomponents/Alert"), f = t("../../../scripts/gui/uicomponents/UIComponent"), m = t("../../../scripts/mgrs/GSceneMgr"), v = t("../../../scripts/models/ColorVerModel"), y = t("../../../scripts/models/UserModel"), I = cc._decorator.ccclass, b = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.backBtn = null;
t.tipsBtn = null;
t.content = null;
t.toggles = [];
t.btns = [];
t.farmId = 0;
t.sceneId = 0;
t.isOwnHome = 0;
t.boxToggle = null;
t.boxToggleBtn = null;
t.boxBg = null;
t._itemDataList = [];
t.boxContent = null;
t._itemDataNum = 0;
t.layout = [];
t.UINode = null;
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
this.UINode = this.getPathByNode("UINode");
this.backBtn = this.getPathByNode("UINode/topNode/B_back");
this.addButtonListen(this.backBtn, this, this.onClick);
this.tipsBtn = this.getPathByNode("UINode/topNode/B_explain");
this.tipsBtn.active = !1;
this.addButtonListen(this.tipsBtn, this, this.onTipsClick);
for (var t = 1; t < 3; t++) {
var o = this.getPathByNode("UINode/toggleContainer/toggle" + t);
o.active = !1;
this.toggles.push(o);
this.addButtonListen(o, this, this.onToggle, t);
var i = this.getPathByNode("UINode/buttonContainer/button" + t);
this.btns.push(i);
this.addButtonListen(i, this, this.onTapBtn, t);
}
this.content = this.getPathByNode("ScrollView/view/content");
this.boxBg = this.getPathByNode("UINode/rightNode/bg");
this.boxToggle = this.getPathByNode("UINode/rightNode/bg/boxBtn");
this.boxToggleBtn = this.getPathByNode("UINode/rightNode/bg/boxBtn/toggle");
this.addButtonListen(this.boxToggleBtn, this, this.onBoxToggle);
this.boxContent = this.getPathByNode("UINode/rightNode/bg/ScrollView/view/content");
this.layout = this.boxContent.getComponent("UISuperLayout");
var s = new cc.Component.EventHandler();
s.target = this.node;
s.component = "PlantHomeUI";
s.handler = "onRefreshEvent";
this.layout.refreshItemEvents.push(s);
};
o.prototype.addEventListeners = function() {
c.MessageCenter.on(u.EvName.REMOVE_PLANT_HOME_UI, this.onRemoveSelfEvent, this);
c.MessageCenter.on(u.EvName.UPTATE_PLANT_HOME_UI, this.onUpdatePlantHomeUI, this);
c.MessageCenter.on(u.EvName.UPDATE_PLANT_ALL_HOME_DATA, this.onUpdateALLHomeData, this);
c.MessageCenter.on(u.EvName.CHANGE_PLANTHOME_LIST, this.changePlantHomeList, this);
c.MessageCenter.on(u.EvName.REMOVE_PLANT_FITLER_UI, this.removeTapBtn, this);
};
o.prototype.removeEventListeners = function() {
c.MessageCenter.off(u.EvName.REMOVE_PLANT_HOME_UI, this.onRemoveSelfEvent, this);
c.MessageCenter.off(u.EvName.UPTATE_PLANT_HOME_UI, this.onUpdatePlantHomeUI, this);
c.MessageCenter.off(u.EvName.UPDATE_PLANT_ALL_HOME_DATA, this.onUpdateALLHomeData, this);
c.MessageCenter.off(u.EvName.CHANGE_PLANTHOME_LIST, this.changePlantHomeList, this);
c.MessageCenter.off(u.EvName.REMOVE_PLANT_FITLER_UI, this.removeTapBtn, this);
};
o.prototype.start = function() {
this.showBg(this.farmId, this.isOwnHome, this.data);
this._itemDataList = [];
};
o.prototype.setData = function(t) {
this.data = t;
this.farmId = t.farmId;
this.isOwnHome = t.homeState;
};
o.prototype.onUpdatePlantHomeUI = function(t, e) {
this.showBg(e.farmId, e.homeState, e);
};
o.prototype.changePlantHomeList = function(t, e) {
this._itemDataList[e.index][e.length - 1] = 1;
var o = this._itemDataList.splice(e.index, 1);
this._itemDataList.push(o[0]);
};
o.prototype.showBg = function(e, o, i) {
var s = this;
Promise.resolve().then(function() {
return t("../../../scripts3/model3/DelegateModel");
}).then(function(t) {
var e = t.DelegateModel.checkVip();
s.btns[0].active = 0 == o && e;
s.btns[1].active = 0 == o && e;
});
this.getPathByNode("ScrollView").getComponent(cc.ScrollView).scrollToPercentHorizontal(.5, .1, !1);
var n = r.getBuildHouseObj(e);
this.sceneId = n.mapid_real;
this.toggles[0].active = 0 == o;
this.toggles[1].active = 0 == o;
this.boxToggle.active = 0 != o;
this.boxBg.active = 0 != o;
this.initToggle();
this.tipsBtn.active = 0 == o;
var a = "cultivationUI/homeBG_" + this.sceneId, c = p.default.prefabs.get(a, cc.Prefab);
this.content.destroyAllChildren();
if (c) {
var l = cc.instantiate(c);
this.content.addChild(l);
l.addComponent("PlantHomeBgUI").setData(i);
} else p.default.prefabs.load(a, cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
s.content.addChild(o);
o.addComponent("PlantHomeBgUI").setData(i);
});
};
o.prototype.initToggle = function() {
1 == this.boxToggle.active && this.load_recode();
if (0 == this.boxToggleBtn.getChildByName("checkmark").active) {
this.boxToggleBtn.getChildByName("checkmark").active = !0;
this.boxToggleBtn.angle = 180;
cc.tween(this.boxBg).by(0, {
position: cc.v3(-200, 0, 0)
}).start();
}
};
o.prototype.onBoxToggle = function() {
if (0 == this.boxToggleBtn.getChildByName("checkmark").active) {
this.boxToggleBtn.getChildByName("checkmark").active = !0;
this.boxToggleBtn.angle = 180;
this.boxOpenAnim();
} else {
this.boxToggleBtn.getChildByName("checkmark").active = !1;
this.boxToggleBtn.angle = 0;
this.boxOffAnim();
}
};
o.prototype.boxOpenAnim = function() {
cc.tween(this.boxBg).by(.5, {
position: cc.v3(-200, 0, 0)
}).start();
};
o.prototype.boxOffAnim = function() {
cc.tween(this.boxBg).by(.5, {
position: cc.v3(200, 0, 0)
}).start();
};
o.prototype.onUpdateALLHomeData = function(t, e) {
this._itemDataList = e.data;
this._itemDataNum = e.dataNum;
for (var o in this._itemDataList) if (parseInt(o) < this._itemDataNum) {
this._itemDataList[o].push(1);
this._itemDataList[o].push(0);
} else {
this._itemDataList[o].push(0);
this._itemDataList[o].push(0);
}
};
o.prototype.onClick = function() {
d.HomePlantModel.exitOwnHome();
};
o.prototype.load_recode = function() {
this.layout.total(this._itemDataList.length);
};
o.prototype.onRefreshEvent = function(t, e) {
if (this._itemDataList[e]) {
t.active = !0;
var o = t.getComponent("SearchScrollowRender");
if (o) {
o.setData(this._itemDataList[e]);
o.start();
o.setIndex(e);
} else {
(o = t.addComponent("SearchScrollowRender")).setData(this._itemDataList[e]);
o.start();
o.setIndex(e);
}
}
};
o.prototype.onRemoveSelfEvent = function() {
l.PopUpMgr.removePopUp(this.node);
p.default.prefabs.release("cultivationUI/homeBG_1118", cc.Prefab);
p.default.prefabs.release("cultivationUI/homeBG_1119", cc.Prefab);
p.default.prefabs.release("cultivationUI/homeBG_1120", cc.Prefab);
p.default.prefabs.release("cultivationUI/homeBG_1147", cc.Prefab);
p.default.prefabs.release("cultivationUI/PlantHomeUI", cc.Prefab);
v.ColorVerModel.changeColorBeforeOut(null, function() {
m.GSceneMgr.go2Scene(m.GSceneMgr.getCurSceneID(), cc.v3(y.UserModel.playerPos.x, y.UserModel.playerPos.y), !1);
});
};
o.prototype.onTipsClick = function() {
g.default.show(a.getText(3204));
};
o.prototype.onToggle = function(t) {
d.HomePlantModel.setCropControlState(t.isChecked ? 0 : t.node.tag1);
h.PlantSystemMgr.setButtonTipStateValue();
};
o.prototype.onTapBtn = function(t) {
var e = this;
1 == t.node.tag1 ? d.HomePlantModel.reqDispossAllEvent() : p.default.prefabs.load("cultivationUI/FilterUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
e.UINode.addChild(i);
i.addComponent("FilterUI");
});
};
o.prototype.removeTapBtn = function() {
var t = this.UINode.getChildByName("FilterUI");
if (t) {
t.removeFromParent();
t.destroy();
}
};
o.prototype.onDestroy = function() {
e.prototype.onDestroy.call(this);
d.HomePlantModel.plantHomeUI = 0;
};
return n([ I ], o);
}(f.UIComponent);
o.PlantHomeUI = b;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/PlantSystemMgr": void 0,
"../../../scripts/models/ColorVerModel": void 0,
"../../../scripts/models/HomePlantModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts3/model3/DelegateModel": void 0
} ],