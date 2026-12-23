LevelBonusUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "42055QWYN1NQY98o5wdqB4U", "LevelBonusUI");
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
o.LevelBonusUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/Alert"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../../scripts/mgrs/TimeMgr"), l = t("../../../model3/LevelBonusModel"), h = t("../../../../scripts/core/events/MessageCenter"), u = t("../../../../scripts/utils/EvName"), d = t("../../../../scripts/gameconfigs/LangMgr"), g = cc._decorator, m = g.ccclass, f = g.property, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btnBack = null;
e.btnTip = null;
e.btnQuickUp = null;
e.remainTime = null;
e.content = null;
e.item = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent();
this.addButtonListen(this.btnBack, this, this.onClickBack);
this.addButtonListen(this.btnTip, this, this.onClickTip);
this.addButtonListen(this.btnQuickUp, this, this.onClickQuickUp);
this.remainTime = this.getPathByNode("bg/frame/remainTime").getComponent(cc.Label);
this.loadItems();
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(u.EvName.REFRESH_LEVEL_BONUS, this.refresh, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(u.EvName.REFRESH_LEVEL_BONUS, this.refresh, this);
};
e.prototype.refresh = function() {
for (var t = 0; t < this.content.children.length; t++) this.content.children[t].getComponent("LevelBonusItem").refresh();
};
e.prototype.loadItems = function() {
var t = l.LevelBonusModel.bonusObj;
for (var e in t) {
var o = cc.instantiate(this.item);
o.getComponent("LevelBonusItem").setData(e);
this.content.addChild(o);
}
};
e.prototype.update = function() {
var t = Math.floor(Math.max(l.LevelBonusModel.endTime - p.TimeMgr.getSTimestamp(), 0) / 1e3), e = Math.floor(t / 86400), o = Math.floor(t % 86400 / 3600), i = Math.floor(t % 86400 % 3600 / 60), s = Math.floor(t % 86400 % 3600 % 60), n = (e > 9 ? e : "0" + e) + ":" + (o > 9 ? o : "0" + o) + ":" + (i > 9 ? i : "0" + i) + ":" + (s > 9 ? s : "0" + s);
this.remainTime.string = d.getText(6000296).replace(/\[1\]/g, n);
};
e.prototype.onClickBack = function() {
c.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickTip = function() {
r.default.show(d.getText(6000294));
};
e.prototype.onClickQuickUp = function() {
r.default.show(d.getText(6000295));
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
n([ f(cc.Node) ], e.prototype, "btnBack", void 0);
n([ f(cc.Node) ], e.prototype, "btnTip", void 0);
n([ f(cc.Node) ], e.prototype, "btnQuickUp", void 0);
n([ f(cc.Node) ], e.prototype, "content", void 0);
n([ f(cc.Node) ], e.prototype, "item", void 0);
return n([ m ], e);
}(a.UIComponent);
o.LevelBonusUI = y;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/LevelBonusModel": "LevelBonusModel"
} ],