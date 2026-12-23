InnOrder: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "af51aSbAcdBqrSVnWupCUE/", "InnOrder");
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
o.InnOrderUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/core/events/MessageCenter"), l = t("../../../../scripts/utils/EvName"), p = t("../../../../scripts/models/InnManageModel"), h = t("../../../../scripts/gameconfigs/CFMgr"), d = t("../../../../scripts/mgrs/BundleMgr"), u = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), g = t("../../../../scripts/mgrs/LayerMgr"), f = t("../../../../scripts/gui/uicomponents/Alert"), m = cc._decorator, v = m.ccclass, y = (m.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.orders = [];
e.curIndex = -1;
e.dishList = [ 0, 0, 0 ];
e.prefabName = "homeSim/InnManage/InnOrderUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = h.getItem(this.data, "orderconfig"), o = h.getItem(e.npcid, "npc");
this.getPathByNode("BG/top/title").getComponent(cc.Label).string = a.getText(202201084).replace(/\[1\]/, a.getText(o.NpcName));
this.getPathByNode("BG/top/info").getComponent(cc.Label).string = a.getText(e.des);
for (var i = 0; i < 3; i++) {
var s = this.getPathByNode("BG/dishlist/dish" + (i + 1));
this.addButtonListen(s, this, this.onOpenSelectDish, i);
s.getChildByName("dishIcon").active = !1;
s.getChildByName("add").active = !0;
s.getChildByName("name").active = !1;
this.orders.push(s);
}
var n = this.getPathByNode("BG/confirm");
this.addButtonListen(n, this, this.onSendOrderBtn);
var r = this.getPathByNode("BG/close");
this.addButtonListen(r, this, this.onBackBtn);
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(l.EvName.INN_SELECT_ORDER, this.onDishSelected, this);
c.MessageCenter.on(l.EvName.INN_ORDER_FINISH, this.onOrderFinished, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(l.EvName.INN_SELECT_ORDER, this.onDishSelected, this);
c.MessageCenter.off(l.EvName.INN_ORDER_FINISH, this.onOrderFinished, this);
};
e.prototype.onDishSelected = function(t, e) {
this.dishList[this.curIndex] = e;
var o = h.getItem(e, "dishconfig"), i = this.orders[this.curIndex].getChildByName("dishIcon");
i.active = !0;
i.getComponent(cc.Sprite).spriteFrame = p.InnManageModel.getPlistImg(o.picture);
this.orders[this.curIndex].getChildByName("add").active = !1;
var s = this.orders[this.curIndex].getChildByName("name");
s.active = !0;
s.getComponent(cc.Label).string = a.getText(o.name);
};
e.prototype.onOrderFinished = function() {
u.PopUpMgr.removePopUp(this.node);
};
e.prototype.onOpenSelectDish = function(t) {
var e = this, o = t.node.tag1;
if (this.dishList[o] > 0) {
this.orders[o].getChildByName("dishIcon").active = !1;
this.orders[o].getChildByName("add").active = !0;
this.orders[o].getChildByName("name").active = !1;
this.dishList[o] = 0;
} else {
this.curIndex = o;
d.default.prefabs.load("homeSim/InnManage/InnOrderSelect", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
i.addComponent("InnOrderSelect").setData(e.dishList);
u.PopUpMgr.addPopUp(i, g.LayerMgr.popUpLayer);
});
}
};
e.prototype.onBackBtn = function() {
u.PopUpMgr.removePopUp(this.node);
};
e.prototype.onSendOrderBtn = function() {
for (var t = !0, e = 0; e < this.dishList.length; e++) if (0 == this.dishList[e]) {
t = !1;
break;
}
if (t) {
var o = [];
for (e = 0; e < this.dishList.length; e++) p.InnManageModel.getDishNum(this.dishList[e]) <= 0 && o.push(this.dishList[e]);
if (o.length <= 0) p.InnManageModel.reqFinishOrder(this.dishList); else {
var i = "";
for (e = 0; e < o.length; e++) {
var s = h.getItem(o[e], "dishconfig");
i += a.getText(s.name) + "\r\n";
}
f.default.show(i, null, null, a.getText(202201278));
}
} else f.default.show("请放入三个不同的菜");
};
return n([ v ], e);
}(r.UIComponent));
o.InnOrderUI = y;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/models/InnManageModel": void 0,
"../../../../scripts/utils/EvName": void 0
} ],