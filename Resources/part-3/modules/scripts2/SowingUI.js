SowingUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8a424prAglOGLqOnSuDx7iw", "SowingUI");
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
o.SowingUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/models/HomePlantModel"), h = t("../../../scripts/models/UserModel"), d = t("../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../scripts/utils/EvName"), g = t("../../../scripts/gui/uicomponents/Alert"), f = t("../../../scripts/gui/uicomponents/UIComponent"), m = t("../../../scripts/models/InventoryModel"), v = t("../../../scripts/mgrs/BundleMgr"), y = cc._decorator.ccclass, I = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "cultivationUI/SowingUI";
e.titleLabel = null;
e.contentLabel = null;
e.btn1Label = null;
e.content = null;
e.SowingRender = null;
e.landId = 0;
e.selectItem = null;
e.currentIndex = -1;
e.svList = [];
e._itemDataList = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.landId = 0;
this.selectItem = null;
this.currentIndex = -1;
this.svList = [];
this._itemDataList = [];
this.titleLabel = this.getPathByNode("frame1/choose");
this.contentLabel = this.getPathByNode("frame1/frame2/label");
this.content = this.getPathByNode("frame1/scrollview/view/content");
this.SowingRender = this.getPathByNode("SowingRender");
this.getPathByNode("frame1").on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(u.EvName.SOWING_SELECT_ITEM_EVENT, this.onSowingSelectItemEvent, this);
c.MessageCenter.on(u.EvName.PLANT_SOWING_EVENT, this.onPlantingEvent, this);
c.MessageCenter.on(u.EvName.BATCH_SEED_CROP_EVENT, this.onPlantSuccess, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(u.EvName.SOWING_SELECT_ITEM_EVENT, this.onSowingSelectItemEvent, this);
c.MessageCenter.off(u.EvName.PLANT_SOWING_EVENT, this.onPlantingEvent, this);
c.MessageCenter.off(u.EvName.BATCH_SEED_CROP_EVENT, this.onPlantSuccess, this);
};
e.prototype.start = function() {
this.content.destroyAllChildren();
this._itemDataList = [];
for (var t = r.getTable("home_plant_crop"), e = p.HomePlantModel.recentSs, o = e.length - 1; o >= 0; o--) if (t[e[o]]) {
var i = d.RoleBaseInfo.getItemNum(Number(e[o]));
i > 0 && this._itemDataList.push({
itemId: e[o],
num: i
});
}
for (var s in t) {
var n = parseInt(s);
if (!e.includes(s)) {
var a = d.RoleBaseInfo.getItemNum(n);
if (a > 0) {
var c = {
itemId: s,
num: a
};
this._itemDataList.push(c);
}
}
}
this.addItem(this._itemDataList);
};
e.prototype.setData = function(t) {
this.data = t;
this.landId = t.id;
};
e.prototype.onPlantingEvent = function(t, e) {
var o = e, i = r.getItem(o, "home_plant_crop");
if (h.UserModel.entity.exp >= i.exp) if (d.RoleBaseInfo.getItemNum(Number(o)) > 1 && p.HomePlantModel.getEmptyLand() > 1) this.showMultiPlantUI(o); else {
p.HomePlantModel.reqPlantingMsg(this.landId, o);
l.PopUpMgr.removePopUp(this.node);
} else {
var s = a.getText(3180).replace(/\[1\]/, i.exp);
g.default.show(s);
}
};
e.prototype.onSowingSelectItemEvent = function(t, e) {
if (this.currentIndex != e.tag) {
this.selectItem && this.selectItem.selectItem(!1);
this.currentIndex = e.tag;
this.selectItem = this.svList[e.tag].getComponent("SowingRender");
if (this.selectItem) {
this.selectItem.selectItem(!0);
var o = r.getItem(e.itemId, "item");
this.contentLabel.getComponent(cc.Label).string = a.getText(o.Description) + m.InventoryModel.getCycleNotRemainDes(o);
}
}
};
e.prototype.onPlantSuccess = function() {
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.addItem = function(t) {
for (var e = 0; e < t.length; e++) {
var o = cc.instantiate(this.SowingRender);
o.active = !0;
this.content.addChild(o);
o.addComponent("SowingRender").setData({
tag: e,
datas: t[e]
});
this.svList.push(o);
}
};
e.prototype.showMultiPlantUI = function(t) {
v.default.prefabs.load("cultivationUI/MultiPlantUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o), s = i.addComponent("MultiPlantUI");
l.PopUpMgr.addPopUp(i, void 0, void 0, !0);
s.setData(t);
});
};
return n([ y ], e);
}(f.UIComponent);
o.SowingUI = I;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/HomePlantModel": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],