CosmeticAlertUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "83cee/C5mJJUqIVG2HVAo77", "CosmeticAlertUI");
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
o.CosmeticAlertUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/RoleOtherInfo"), c = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/core/events/MessageCenter"), h = t("../../../scripts/utils/EvName"), u = t("../../../scripts/models/MakeUpModel"), d = t("../../../scripts/core/ui/mgrs/PopUpMgr"), g = cc._decorator, m = g.ccclass, f = (g.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/CosmeticAlertUI";
e.content = null;
e.itemNode = null;
e.itemNodes = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.content = this.getPathByNode("Bg/scrollview/view/content");
this.itemNode = this.getPathByNode("Bg/scrollview/view/content/ItemNode");
this.itemNode.removeFromParent(!1);
for (var e = a.RoleOtherInfo.wArr.length + 1, o = 0; o < e; o++) {
var i = cc.instantiate(this.itemNode);
i.getChildByName("Toggle").getChildByName("checkmark").active = !1;
if (0 == o) {
i.getChildByName("item").getComponent(cc.Label).string = p.getText("6015843");
a.RoleOtherInfo.wId <= 0 && (i.getChildByName("Toggle").getChildByName("checkmark").active = !0);
this.addButtonListen(i.getChildByName("Toggle"), this, this.onClick, o);
} else {
var s = a.RoleOtherInfo.wArr[o - 1], n = c.getItem(s, "Cosmetic");
n && (i.getChildByName("item").getComponent(cc.Label).string = p.getText(n.name));
a.RoleOtherInfo.wId > 0 && a.RoleOtherInfo.wId == s && (i.getChildByName("Toggle").getChildByName("checkmark").active = !0);
this.addButtonListen(i.getChildByName("Toggle"), this, this.onClick, s);
}
this.content.addChild(i);
this.itemNodes.push(i);
}
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(h.EvName.UPDATE_PLAYER_EVENT, this.loadItems, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(h.EvName.UPDATE_PLAYER_EVENT, this.loadItems, this);
};
e.prototype.loadItems = function() {
for (var t = 0; t < this.itemNodes.length; t++) {
var e = this.itemNodes[t];
e.getChildByName("Toggle").getChildByName("checkmark").active = !1;
if (0 == t) a.RoleOtherInfo.wId <= 0 && (e.getChildByName("Toggle").getChildByName("checkmark").active = !0); else {
var o = a.RoleOtherInfo.wArr[t - 1];
a.RoleOtherInfo.wId > 0 && a.RoleOtherInfo.wId == o && (e.getChildByName("Toggle").getChildByName("checkmark").active = !0);
}
}
d.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClick = function(t) {
var e = t.node.tag1;
u.MakeUpModel.reqSetWingId(e);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemNode.destroy();
};
return n([ m ], e);
}(r.UIComponent));
o.CosmeticAlertUI = f;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/MakeUpModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],