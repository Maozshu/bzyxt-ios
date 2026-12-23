GuanGongUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "521b80PAYRB37XR9prSs0ZH", "GuanGongUI");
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
o.GuanGongUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/utils/EvName"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/core/resmgr/ResMgr"), p = cc._decorator, h = p.ccclass, d = p.property, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.search = null;
e.checkIn = null;
e.recommend = null;
e.tanhao = null;
e.prefabName = "sworn/swornUI";
e.toggleBtns = [];
e.selectId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.toggleBtns = [];
this.search = this.getPathByNode("ToggleGroup/medicine");
this.addButtonListen(this.search, this, this.onSeek);
this.toggleBtns.push(this.search);
this.checkIn = this.getPathByNode("ToggleGroup/Event");
this.addButtonListen(this.checkIn, this, this.onCheckIn);
this.toggleBtns.push(this.checkIn);
this.recommend = this.getPathByNode("ToggleGroup/check2");
this.addButtonListen(this.recommend, this, this.onRecommend);
this.toggleBtns.push(this.recommend);
this.tanhao = this.getPathByNode("ToggleGroup/Event/tanhao");
this.tanhao.active = !1;
this.toggleBtns[this.selectId].getComponent(cc.Sprite).spriteFrame = l.ResMgr.commonAtlas.getSpriteFrame("button_a_1");
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(a.EvName.SWORN_IS_APPLY, this.swornIsApply, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(a.EvName.SWORN_IS_APPLY, this.swornIsApply, this);
};
e.prototype.swornIsApply = function() {
this.tanhao.active = !0;
};
e.prototype.onSeek = function() {
if (0 != this.selectId) {
this.toggleBtns[this.selectId].getComponent(cc.Sprite).spriteFrame = l.ResMgr.commonAtlas.getSpriteFrame("button_a_2");
this.selectId = 0;
this.toggleBtns[this.selectId].getComponent(cc.Sprite).spriteFrame = l.ResMgr.commonAtlas.getSpriteFrame("button_a_1");
}
r.MessageCenter.dispatch(a.EvName.SWORN_CHANGE_OPTION, 2);
};
e.prototype.onCheckIn = function() {
if (1 != this.selectId) {
this.toggleBtns[this.selectId].getComponent(cc.Sprite).spriteFrame = l.ResMgr.commonAtlas.getSpriteFrame("button_a_2");
this.selectId = 1;
this.toggleBtns[this.selectId].getComponent(cc.Sprite).spriteFrame = l.ResMgr.commonAtlas.getSpriteFrame("button_a_1");
}
this.tanhao.active = !1;
r.MessageCenter.dispatch(a.EvName.SWORN_CHANGE_OPTION, 1);
};
e.prototype.onRecommend = function() {
if (2 != this.selectId) {
this.toggleBtns[this.selectId].getComponent(cc.Sprite).spriteFrame = l.ResMgr.commonAtlas.getSpriteFrame("button_a_2");
this.selectId = 2;
this.toggleBtns[this.selectId].getComponent(cc.Sprite).spriteFrame = l.ResMgr.commonAtlas.getSpriteFrame("button_a_1");
}
r.MessageCenter.dispatch(a.EvName.SWORN_CHANGE_OPTION, 3);
};
n([ d(cc.Node) ], e.prototype, "search", void 0);
n([ d(cc.Node) ], e.prototype, "checkIn", void 0);
n([ d(cc.Node) ], e.prototype, "recommend", void 0);
return n([ h ], e);
}(c.UIComponent);
o.GuanGongUI = u;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/resmgr/ResMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/utils/EvName": void 0
} ],