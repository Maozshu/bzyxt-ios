BaguaUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8368eQtinRHh4+I4rVCdlEp", "BaguaUI");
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
o.BaguaUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../model3/BaguaModel"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../../scripts/core/events/MessageCenter"), u = t("../../../utils3/EvName3"), d = cc._decorator, g = d.ccclass, m = (d.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "fuben/bagua/BaguaUI";
e.inactiveNode = null;
e.des1 = null;
e.npc1 = null;
e.btnChoose1 = null;
e.btnCancel1 = null;
e.activeNode = null;
e.des2 = null;
e.npc2 = null;
e.btnCancel2 = null;
e.index = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.inactiveNode = this.getPathByNode("bg/inactiveNode");
this.des1 = this.getPathByNode("bg/inactiveNode/des").getComponent(cc.Label);
this.npc1 = this.getPathByNode("bg/inactiveNode/npc");
this.btnChoose1 = this.getPathByNode("bg/inactiveNode/btnChoose");
this.btnCancel1 = this.getPathByNode("bg/inactiveNode/btnCancel");
this.activeNode = this.getPathByNode("bg/activeNode");
this.des2 = this.getPathByNode("bg/activeNode/des").getComponent(cc.Label);
this.npc2 = this.getPathByNode("bg/activeNode/npc");
this.btnCancel2 = this.getPathByNode("bg/activeNode/btnCancel");
this.addButtonListen(this.btnChoose1, this, this.onClickChoose);
this.addButtonListen(this.btnCancel1, this, this.onClickCancel);
this.addButtonListen(this.btnCancel2, this, this.onClickCancel);
this.refresh();
this.setNpc(a.BaguaModel.getNpcIdByStatus(this.index, 0), this.des1, this.npc1);
this.setNpc(a.BaguaModel.getNpcIdByStatus(this.index, 1), this.des2, this.npc2);
};
e.prototype.refresh = function() {
var t = 1 == a.BaguaModel.status[this.index];
this.inactiveNode.active = !t;
this.activeNode.active = t;
};
e.prototype.onActive = function(t, e) {
this.index == e && this.refresh();
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(u.EvName3.ACTIVE_BAGUA, this.onActive, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(u.EvName3.ACTIVE_BAGUA, this.onActive, this);
};
e.prototype.onClickCancel = function() {
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickChoose = function() {
a.BaguaModel.showChoose(this.index);
};
e.prototype.setNpc = function(t, e, o) {
var i = c.getItem(t, "npc");
e.string = p.getText(i.Description);
this.setColorSpriteFrame(o, "npcs/" + i.ModelID);
};
return n([ g ], e);
}(r.UIComponent));
o.BaguaUI = m;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../model3/BaguaModel": "BaguaModel",
"../../../utils3/EvName3": "EvName3"
} ],