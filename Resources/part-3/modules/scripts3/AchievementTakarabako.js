AchievementTakarabako: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4effdZqroxKsq54UswzBcjt", "AchievementTakarabako");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../scripts/mgrs/LayerMgr"), u = t("../../model3/AchievementModel"), d = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.des = null;
e.receiveBtn = null;
e.btnTitle = null;
e.content = null;
e.lItem = null;
e.item = null;
e.rId = 0;
e.suitId = 0;
e.curNum = 0;
e.prefabName = "network/achievement/AchievementTakarabako";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.des = this.getPathByNode("des").getComponent(cc.Label);
this.receiveBtn = this.getPathByNode("btn");
this.btnTitle = this.getPathByNode("btn/title").getComponent(cc.Label);
this.content = this.getPathByNode("scrollview/view/content");
this.lItem = this.getPathByNode("line");
this.item = this.getPathByNode("Item");
this.addButtonListen(this.receiveBtn, this, this.onClickReceive);
};
e.prototype.setData = function(t) {
this.rId = t;
for (var e = a.getItem(t, "achieve_rate"), o = e.item.split("|"), i = Math.ceil(o.length / 3), s = 0; s < i; s++) {
var n = cc.instantiate(this.lItem);
this.content.addChild(n);
for (var r = 0; r < 3; r++) {
var p = 3 * s + r;
if (p >= o.length) break;
var l = o[p].split(","), h = l[0], d = l[1], g = a.getItem(h, "item"), m = cc.instantiate(this.item);
n.getChildByName("p_" + r).addChild(m);
this.addButtonListen(m, this, this.onClickItem, h);
m.getChildByName("Name").getComponent(cc.Label).string = c.getText(g.Name) + "*" + d;
this.setItemSprite(m.getChildByName("Icon"), h);
}
}
var f = u.AchievementModel.rateIds.includes(t), y = u.AchievementModel.getPoints(e.group), v = !f && y >= e.points;
this.des.string = c.getText(e.des).replace(/\[1\]/, e.points) + "(" + y + "/" + e.points + ")";
this.receiveBtn.getComponent(cc.Button).interactable = v;
this.btnTitle.string = c.getText(f ? 791 : 593);
this.btnTitle.node.color = v ? cc.color(0, 0, 0, 255) : cc.color(155, 155, 155, 255);
};
e.prototype.setSuitData = function(t, e) {
this.suitId = t;
this.curNum = e;
for (var o, i = 0, s = a.getItem(t, "achieve_suit"), n = s.reward.split("&"), r = 0; r < s.achieve.length; r++) u.AchievementModel.checkAchieved(s.achieve[r]) && i++;
for (r = 0; r < n.length; r++) {
var p = n[r].split("|");
if (p[0] == e) {
o = p;
break;
}
}
var l = Math.ceil((o.length - 1) / 3);
for (r = 0; r < l; r++) {
var h = cc.instantiate(this.lItem);
this.content.addChild(h);
for (var d = 0; d < 3; d++) {
var g = 3 * r + d + 1;
if (g < o.length) {
var m = o[g].split(","), f = m[0], y = m[1], v = a.getItem(f, "item"), _ = cc.instantiate(this.item);
h.getChildByName("p_" + d).addChild(_);
this.addButtonListen(_, this, this.onClickItem, f);
_.getChildByName("Name").getComponent(cc.Label).string = c.getText(v.Name) + "*" + y;
this.setItemSprite(_.getChildByName("Icon"), f);
}
}
}
var M = u.AchievementModel.suitIds, C = !!M[t] && M[t].includes(e), I = !C && i >= parseInt(o[0]);
this.des.string = c.getText(6011657).replace(/\[1\]/, c.getText(s.name)).replace(/\[2\]/, o[0]) + "(" + i + "/" + o[0] + ")";
this.receiveBtn.getComponent(cc.Button).interactable = I;
this.btnTitle.string = c.getText(C ? 791 : 593);
this.btnTitle.node.color = I ? cc.color(0, 0, 0, 255) : cc.color(155, 155, 155, 255);
};
e.prototype.onClickReceive = function() {
this.suitId > 0 ? u.AchievementModel.reqReceiveAchieveSuitReward(this.suitId, this.curNum) : u.AchievementModel.reqReceiveAchieveRateReward(this.rId);
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickItem = function(t) {
var e = t.node.tag1, o = a.getItem(e, "item");
p.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(e, i) {
var s = cc.instantiate(i);
s.getComponent("CheckItem").showDetail(o, t.node.getChildByName("Icon").getComponent(cc.Sprite).spriteFrame);
l.PopUpMgr.addPopUp(s, h.LayerMgr.topLayer, 1, !0);
});
};
return n([ d ], e);
}(r.UIComponent);
o.default = g;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../model3/AchievementModel": "AchievementModel"
} ],