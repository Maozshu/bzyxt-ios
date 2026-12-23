RGItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e8ed8hkgXtJqZPU9KjmLS8U", "RGItem");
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
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../model3/RogueModel"), l = t("../../../../scripts/mgrs/BundleMgr"), h = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), u = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.icon = null;
e.proBar = null;
e.cost = null;
e.content = null;
e.receiveBtn = null;
e.receiveTitle = null;
e.rName = null;
e.id = 0;
e.state = 0;
e.num = 0;
e.minR = 0;
e.lineCell = null;
e.itemCell = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.icon = this.getPathByNode("icon");
this.proBar = this.getPathByNode("progressBar").getComponent(cc.ProgressBar);
this.cost = this.getPathByNode("cost");
this.content = this.getPathByNode("rewards");
this.receiveBtn = this.getPathByNode("receive");
this.receiveTitle = this.getPathByNode("receive/title");
this.rName = this.getPathByNode("rankName");
this.addButtonListen(this.receiveBtn, this, this.onClickReceiveBtn);
};
e.prototype.start = function() {
this.initBase();
};
e.prototype.setData = function(t, e) {
this.id = t;
this.minR = e;
};
e.prototype.updateView = function(t, e) {
this.state = t;
this.num = e;
this.updateBtn();
this.updateProgress();
};
e.prototype.initBase = function() {
var t = a.getItem(this.id, "rogue_reputation"), e = t.reward;
t.shift > 0 && p.RogueModel.season >= t.shift && (e = t.reward2);
this.setSpriteFrame(this.icon, "ui/rogue/" + t.icon);
this.rName.getComponent(cc.Label).string = c.getText(t.name);
this.updateProgress(t);
this.showRewards(e.split("|"));
this.updateBtn();
};
e.prototype.updateProgress = function(t) {
void 0 === t && (t = a.getItem(this.id, "rogue_reputation"));
var e = this.num <= this.minR ? 0 : this.num - this.minR;
this.cost.getComponent(cc.Label).string = c.getText(6001952) + this.num + "/" + t.reputation;
this.proBar.progress = this.num < t.reputation ? e / (t.reputation - this.minR) : 1;
};
e.prototype.updateBtn = function() {
var t = 791;
2 == this.state && (t = 593);
this.receiveBtn.active = 2 == this.state || 1 == this.state;
this.receiveTitle.getComponent(cc.Label).string = c.getText(t);
};
e.prototype.showRewards = function(t) {
for (var e = this, o = cc.assetManager.getBundle("store"), i = t.length, s = 0; s < Math.ceil(i / 3); s++) {
var n = cc.instantiate(this.lineCell);
this.content.addChild(n);
for (var r = function(r) {
var l = 3 * s + r;
if (l >= i) return "break";
var h = t[l].split(","), u = a.getItem(h[0], "item"), d = cc.instantiate(p.itemCell);
n.addChild(d);
var g = d.getChildByName("Icon"), m = g.getComponent(cc.Button);
m.interactable = !1;
p.setSpriteFrameName(g, "storeUI", "shop" + u.Name, function(t) {
t ? m.interactable = !0 : e.setSpriteFrame(g, "ui/rogue/repu_reward", !0, function() {
m.interactable = !0;
});
}, o);
d.getChildByName("Name").getComponent(cc.Label).string = c.getText(u.Name);
d.getChildByName("Amount").getComponent(cc.Label).string = h[1];
p.addButtonListen(g, p, p.onClickRewardIcon, h[0]);
}, p = this, l = 0; l < 3 && "break" !== r(l); l++) ;
}
};
e.prototype.onClickRewardIcon = function(t) {
var e = t.node.tag1, o = a.getItem(e, "item");
l.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(e, i) {
var s = cc.instantiate(i);
s.getComponent("CheckItem").showDetail(o, t.node.getComponent(cc.Sprite).spriteFrame);
h.PopUpMgr.addPopUp(s, void 0, 1, !0);
});
};
e.prototype.onClickReceiveBtn = function() {
2 == this.state && p.RogueModel.reqReceiveHonorReward(this.id);
};
return n([ u ], e);
}(r.UIComponent);
o.default = d;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../model3/RogueModel": "RogueModel"
} ],