PlantTreeUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6d6532cu1FPc6m5tIyix749", "PlantTreeUI");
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
o.PlantTreeUI = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/mgrs/LayerMgr"), p = t("../../../model3/PlantTreeModel"), l = t("../../../../scripts/gameconfigs/LangMgr"), h = t("../../../../scripts/core/events/MessageCenter"), u = t("../../../../scripts/utils/EvName"), d = cc._decorator, g = d.ccclass, m = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.ground = null;
e.beginNode = null;
e.btnSelect = null;
e.plantedTreeNode = null;
e.toggles = Array();
e.btnLeft = null;
e.btnRight = null;
e.btnBack = null;
e.btnExplain = null;
e.fieldId = 1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.addButtonListen(this.btnSelect, this, this.onClickSelect);
this.addButtonListen(this.btnLeft, this, this.onClickLeft);
this.addButtonListen(this.btnRight, this, this.onClickRight);
this.addButtonListen(this.btnBack, this, this.onClickBack);
this.addButtonListen(this.btnExplain, this, this.onClickExplain);
};
e.prototype.start = function() {
this.refresh();
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(u.EvName.REFRESH_PLANTTREE, this.refresh, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(u.EvName.REFRESH_PLANTTREE, this.refresh, this);
};
e.prototype.onCheckCall = function(t) {
var e = parseInt(t.checkEvents[0].customEventData);
if (e >= 1 && e <= p.PlantTreeModel.fieldMaxId) {
if (e == this.fieldId) return;
this.fieldId = e;
this.refresh();
}
};
e.prototype.onClickSelect = function() {
var t = this;
cc.assetManager.getBundle("plantTree").load("prefabs/ChooseTreeUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
r.PopUpMgr.addPopUp(i, c.LayerMgr.popUpLayer, 2, !0);
i.getComponent("ChooseTreeUI").setData(t.fieldId);
});
};
e.prototype.refresh = function() {
this.toggles[this.fieldId - 1].isChecked = !0;
var t = p.PlantTreeModel.plantingData[this.fieldId.toString()], e = cc.assetManager.getBundle("plantTree");
this.setSpriteFrame(this.ground, "res/" + (1 == t.s ? "ground2" : "ground1"), !0, null, e);
var o = t && t.tId > 0;
this.beginNode.active = !o;
o && this.plantedTreeNode.getComponent("PlantedTreeNode").refresh(this.fieldId);
this.plantedTreeNode.active = o;
};
e.prototype.onClickLeft = function() {
this.fieldId <= 1 ? this.fieldId = p.PlantTreeModel.fieldMaxId : this.fieldId = this.fieldId - 1;
this.refresh();
};
e.prototype.onClickRight = function() {
this.fieldId >= p.PlantTreeModel.fieldMaxId ? this.fieldId = 1 : this.fieldId = this.fieldId + 1;
this.refresh();
};
e.prototype.onClickBack = function() {
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickExplain = function() {
cc.assetManager.getBundle("plantTree").load("prefabs/PlantTreeAlertUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.getComponentInChildren(cc.Label).string = l.getText(9188);
r.PopUpMgr.addPopUp(o, c.LayerMgr.popUpLayer, 2, !0);
});
};
n([ m(cc.Node) ], e.prototype, "ground", void 0);
n([ m(cc.Node) ], e.prototype, "beginNode", void 0);
n([ m(cc.Node) ], e.prototype, "btnSelect", void 0);
n([ m(cc.Node) ], e.prototype, "plantedTreeNode", void 0);
n([ m([ cc.Toggle ]) ], e.prototype, "toggles", void 0);
n([ m(cc.Node) ], e.prototype, "btnLeft", void 0);
n([ m(cc.Node) ], e.prototype, "btnRight", void 0);
n([ m(cc.Node) ], e.prototype, "btnBack", void 0);
n([ m(cc.Node) ], e.prototype, "btnExplain", void 0);
return n([ g ], e);
}(a.UIComponent);
o.PlantTreeUI = f;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/PlantTreeModel": "PlantTreeModel"
} ],