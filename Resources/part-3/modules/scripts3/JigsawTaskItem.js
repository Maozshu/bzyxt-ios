JigsawTaskItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f068bUNR7tP9Y6tISElVYwT", "JigsawTaskItem");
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
o.JigsawTaskItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/utils/EvName"), c = t("../../../../scripts/core/events/MessageCenter"), p = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../../scripts/gameconfigs/LangMgr"), h = t("../../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../../scripts/models/StoreModel"), d = t("../../../model3/JigsawModel"), g = t("../../../../scripts/mgrs/BundleMgr"), m = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), f = t("../../../../scripts/mgrs/LayerMgr"), y = cc._decorator, v = y.ccclass, _ = y.property, M = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.icon = null;
e.num = null;
e.btnGet = null;
e.getLabel = null;
return e;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.num = this.getPathByNode("iconBg/num").getComponent(cc.Label);
this.getLabel = this.getPathByNode("btnGet/Background/getLabel").getComponent(cc.Label);
this.addButtonListen(this.btnGet, this, this.onClickGet);
var o = this.data, i = p.getItem(o, "anniversary_jigsaw_task");
this.nameLabel.string = l.getText(i.description);
var s = i.award.split(",")[0];
this.setItemSprite(this.icon, s);
this.num.string = i.award.split(",")[1];
var n = p.getItem(s, "item");
this.addButtonListen(this.icon, this, function() {
g.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
i.getComponent("CheckItem").showDetail(n, e.icon.getComponent(cc.Sprite).spriteFrame);
m.PopUpMgr.addPopUp(i, f.LayerMgr.popUpLayer, 1, !0);
});
});
this.refresh();
};
e.prototype.onReceiveTaskAward = function() {
this.refresh();
};
e.prototype.onSubmitItem = function() {
this.refresh();
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(a.EvName.JIGSAW_SUBMIT_ITEM, this.onSubmitItem, this);
c.MessageCenter.on(a.EvName.JIGSAW_RECEIVE_TASK_AWARD, this.onReceiveTaskAward, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(a.EvName.JIGSAW_SUBMIT_ITEM, this.onSubmitItem, this);
c.MessageCenter.off(a.EvName.JIGSAW_RECEIVE_TASK_AWARD, this.onReceiveTaskAward, this);
};
e.prototype.isBuy = function() {
var t = this.data, e = p.getItem(t, "anniversary_jigsaw_task");
return 1 == e.type && 1 == e.num && !h.RoleBaseInfo.isvip;
};
e.prototype.refresh = function() {
var t = d.JigsawModel.taskData[this.data.toString()], e = this.data;
if (2 == t[1]) this.btnGet.getComponentInChildren(cc.Sprite).enabled = !1; else {
var o = 1 == t[1] ? "label_1" : "label_3";
this.setSpriteFrame(this.btnGet.getChildByName("Background"), "ui/event/" + o);
this.btnGet.getComponentInChildren(cc.Sprite).enabled = !0;
}
var i = p.getItem(e, "anniversary_jigsaw_task");
switch (t[1]) {
case 0:
this.isBuy() ? this.getLabel.string = l.getText(930) : 7 == i.type ? this.getLabel.string = l.getText(1416) : this.getLabel.string = t[0].toString() + "/" + i.num;
break;

case 1:
this.getLabel.string = l.getText(593);
break;

case 2:
this.getLabel.string = l.getText(791);
}
};
e.prototype.onClickGet = function() {
var t = d.JigsawModel.taskData[this.data.toString()], e = p.getItem(this.data, "anniversary_jigsaw_task");
0 == t[1] ? this.isBuy() ? u.StoreModel.openGoldShop() : 7 == e.type && d.JigsawModel.showSubmitUI(this.data) : 1 == t[1] && d.JigsawModel.receiveTaskAward(this.data);
};
n([ _(cc.Node) ], e.prototype, "icon", void 0);
n([ _(cc.Node) ], e.prototype, "btnGet", void 0);
return n([ v ], e);
}(r.UIComponent);
o.JigsawTaskItem = M;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/JigsawModel": "JigsawModel"
} ],