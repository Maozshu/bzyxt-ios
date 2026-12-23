FireFireUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4dfdeHXK2tMh7nYM5vc5wK+", "FireFireUI");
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
o.FireFireUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/mgrs/BundleMgr"), p = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../../scripts/mgrs/LayerMgr"), h = t("../../../../scripts/gameconfigs/LangMgr"), u = t("../../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../../scripts/mgrs/TimeMgr"), g = t("../../../model3/FireModel"), m = t("../../../../scripts/core/events/MessageCenter"), f = t("../../../../scripts/utils/EvName"), y = t("../../../../scripts/mgrs/SoundMgr"), v = t("../../../../scripts/models/RumorModel"), _ = cc._decorator, M = _.ccclass, C = _.property, I = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.remainTime = null;
e.remainNum = null;
e.btnAdd = null;
e.layout = null;
e.item = null;
e.lightNode = null;
e.btnLight = null;
e.times = null;
e.toggles = Array();
e.putNum = null;
e.btnPut = null;
e.putMask = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.remainTime = this.getPathByNode("remainTime").getComponent(cc.Label);
this.remainNum = this.getPathByNode("remainNum").getComponent(cc.Label);
this.times = this.getPathByNode("times").getComponent(cc.Label);
this.putNum = this.getPathByNode("putNum").getComponent(cc.Label);
this.addButtonListen(this.btnAdd, this, this.onClickAdd);
this.addButtonListen(this.btnLight, this, this.onClickFire);
this.addButtonListen(this.btnPut, this, this.onClickPut);
this.loadItems();
this.refreshByPutNum();
};
e.prototype.addEventListeners = function() {
m.MessageCenter.on(f.EvName.PUT_FIRE_SPARK, this.refresh, this);
m.MessageCenter.on(f.EvName.LIGHT_FIRE_SPARK, this.refreshByPutNum, this);
};
e.prototype.removeEventListeners = function() {
m.MessageCenter.off(f.EvName.PUT_FIRE_SPARK, this.refresh, this);
m.MessageCenter.off(f.EvName.LIGHT_FIRE_SPARK, this.refreshByPutNum, this);
};
e.prototype.onEnable = function() {
this.refreshByRemainNum();
};
e.prototype.update = function() {
var t = Math.floor(Math.max(g.FireModel.endTime - d.TimeMgr.getSTimestamp(), 0) / 1e3);
this.remainTime.string = h.getText(6000296).replace(/\[1\]/g, v.RumorModel.showSecond2DayTime(t));
};
e.prototype.loadItems = function() {
this.layout.removeAllChildren();
for (var t = a.getItem(1, "constant_reward").reward.split("|"), e = function(e) {
var i = t[e].split(","), s = i[0], n = a.getItem(s, "item");
if (!n) return "continue";
var r = cc.instantiate(o.item);
o.layout.addChild(r);
var h = cc.assetManager.getBundle("store");
o.addButtonListen(r, o, function() {
c.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.getComponent("CheckItem").showDetail(n, r.getChildByName("icon").getComponent(cc.Sprite).spriteFrame);
p.PopUpMgr.addPopUp(o, l.LayerMgr.popUpLayer, 1, !0);
});
});
o.setSpriteFrameName(r.getChildByName("icon"), "precious", "precious" + s, null, h);
r.getChildByName("num").getComponent(cc.Label).string = i[1];
}, o = this, i = 0; i < t.length; i++) e(i);
};
e.prototype.refreshByRemainNum = function() {
var t = a.getConst(437), e = u.RoleBaseInfo.getItemNum(t);
this.remainNum.string = h.getText(6000481) + "：" + e.toString();
this.btnPut.getComponent(cc.Button).interactable = e > 0;
this.putMask.active = e <= 0;
};
e.prototype.refreshByPutNum = function() {
var t = g.FireModel.sparkNum, e = Math.floor(t / 3);
this.btnLight.getComponent(cc.Button).interactable = e > 0;
if (e > 0) {
this.times.string = h.getText(6000485).replace(/\[1\]/g, e);
this.lightNode.opacity = 255;
} else {
this.times.string = h.getText(6000483);
this.lightNode.opacity = 100;
}
for (var o = 0; o < this.toggles.length; o++) this.toggles[o].isChecked = o <= t - 1;
this.putNum.string = t.toString() + "/3";
};
e.prototype.refresh = function() {
this.refreshByRemainNum();
this.refreshByPutNum();
};
e.prototype.onClickPut = function() {
g.FireModel.putSpark();
};
e.prototype.onClickFire = function() {
var t = Math.floor(g.FireModel.sparkNum / 3), e = this.lightNode.getComponent(sp.Skeleton);
e.clearTracks();
var o = Math.min(t, 3);
e.setAnimation(0, "firework_" + o, !1);
y.SoundMgr.playEffect("sfx_firework_" + o + "_mp3");
m.MessageCenter.dispatch(f.EvName.LIGHT_FIRE_ANI_START);
e.setCompleteListener(function() {
m.MessageCenter.dispatch(f.EvName.LIGHT_FIRE_ANI_END);
g.FireModel.lightSpark();
});
};
e.prototype.onClickAdd = function() {
m.MessageCenter.dispatch(f.EvName.SHOW_FIRE_GIFT);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
n([ C(cc.Node) ], e.prototype, "btnAdd", void 0);
n([ C(cc.Node) ], e.prototype, "layout", void 0);
n([ C(cc.Node) ], e.prototype, "item", void 0);
n([ C(cc.Node) ], e.prototype, "lightNode", void 0);
n([ C(cc.Node) ], e.prototype, "btnLight", void 0);
n([ C([ cc.Toggle ]) ], e.prototype, "toggles", void 0);
n([ C(cc.Node) ], e.prototype, "btnPut", void 0);
n([ C(cc.Node) ], e.prototype, "putMask", void 0);
return n([ M ], e);
}(r.UIComponent);
o.FireFireUI = I;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/SoundMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/FireModel": "FireModel"
} ],