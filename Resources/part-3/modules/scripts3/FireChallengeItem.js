FireChallengeItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d5872MIaRNO5rdbQdA5dhr3", "FireChallengeItem");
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
o.FireChallengeItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/mgrs/BundleMgr"), p = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../../scripts/mgrs/LayerMgr"), h = t("../../../../scripts/gameconfigs/LangMgr"), u = t("../../../model3/FireModel"), d = cc._decorator, g = d.ccclass, m = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.layout = null;
e.item = null;
e.des = null;
e.pro = null;
e.btnGet = null;
e.status = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.des = this.getPathByNode("des").getComponent(cc.Label);
this.pro = this.getPathByNode("pro").getComponent(cc.Label);
this.status = this.getPathByNode("btnGet/Background/status").getComponent(cc.Label);
this.addButtonListen(this.btnGet, this, this.onClickGet);
};
e.prototype.refresh = function() {
this.challengeData = a.getItem(this.data[0], "challenge_reward");
this.loadItems();
var t = this.challengeData.challenge[1];
this.des.string = h.getText(6000490).replace(/\[1\]/g, t);
this.pro.string = this.data[1].toString() + "/" + t;
this.setStatus();
};
e.prototype.setStatus = function() {
var t, e = this.data[2];
switch (e) {
case 0:
t = 7894;
break;

case 1:
t = 593;
break;

default:
t = 791;
}
this.status.string = h.getText(t);
this.btnGet.getComponent(cc.Button).interactable = 1 == e;
};
e.prototype.onClickGet = function() {
u.FireModel.getChallengeReward(this.data[0]);
};
e.prototype.loadItems = function() {
this.layout.destroyAllChildren();
for (var t = this.challengeData.reward.split("|"), e = function(e) {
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
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
n([ m(cc.Node) ], e.prototype, "layout", void 0);
n([ m(cc.Node) ], e.prototype, "item", void 0);
n([ m(cc.Node) ], e.prototype, "btnGet", void 0);
return n([ g ], e);
}(r.UIComponent);
o.FireChallengeItem = f;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../model3/FireModel": "FireModel"
} ],