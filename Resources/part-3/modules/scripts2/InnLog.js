InnLog: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "de3c4+e8JZP54Pud7QV3q8+", "InnLog");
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
o.InnLog = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/models/InnManageModel"), c = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../scripts/gui/uicomponents/UISuperLayout"), h = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), d = cc._decorator, u = d.ccclass, g = (d.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.des_0 = null;
e.des_1 = null;
e.itemTemplate = null;
e.content = null;
e.layout = null;
e.total = 0;
e.max = 100;
e.height = 80;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.total = a.InnManageModel.olGuestNum;
this.des_0 = this.getPathByNode("bg/guestDes").getComponent(cc.Label);
this.des_1 = this.getPathByNode("bg/hotDes").getComponent(cc.Label);
this.itemTemplate = this.getPathByNode("bg/scrollview/item");
this.content = this.getPathByNode("bg/scrollview/view/content");
this.addButtonListen(this.getPathByNode("bg/back"), this, this.onBackBtn);
this.layout = this.content.getComponent(p.default);
var e = new cc.Component.EventHandler();
e.target = this.node;
e.component = "InnLog";
e.handler = "onRefreshEvent";
this.layout.refreshItemEvents.push(e);
};
e.prototype.start = function() {
var t = a.InnManageModel.maxLv, e = l.getItem(t, "hotlevelconfig"), o = a.InnManageModel.guestNum, i = c.getText(9167).replace(/\[1\]/, o).replace(/\[2\]/, e.guest);
this.des_0.string = i;
for (;;) {
t++;
var s = l.getItem(t, "hotlevelconfig");
if (!s || s.guest != e.guest) {
e = s;
break;
}
}
if (e) {
i = c.getText(9168).replace(/\[1\]/, e.pop_require).replace(/\[2\]/, e.guest);
this.des_1.string = i;
} else this.des_1.node.active = !1;
this.layout.total(this.total > this.max ? this.max : this.total);
};
e.prototype.onBackBtn = function() {
h.PopUpMgr.removePopUp(this.node);
};
e.prototype.onRefreshEvent = function(t, e) {
var o = t.getChildByName("str").getComponent(cc.Label);
o.string = c.getText(9164).replace(/\[1\]/, String(this.total - e));
o._forceUpdateRenderData();
var i = o.node.height + 30;
t.height = i < this.height ? this.height : i;
var s = this.total > this.max ? this.max : this.total;
t.getChildByName("line").active = !(e == s - 1);
};
return n([ u ], e);
}(r.UIComponent));
o.InnLog = g;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../../scripts/models/InnManageModel": void 0
} ],