AchievementCell: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bcdf7EFn8VD4rb5jWAO3QQN", "AchievementCell");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/gameconfigs/AppData"), l = t("../../../scripts/mgrs/BundleMgr"), h = t("../../model3/AchievementModel"), u = t("../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../scripts/mgrs/LayerMgr"), g = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bg = null;
e.bottom = null;
e.nameLabel = null;
e.prgLabel = null;
e.desLabel = null;
e.endNode = null;
e.receiveBtn = null;
e.receiveBtnTitle = null;
e.iconBox = null;
e.rewardIcons = [];
e.finNode = null;
e.anim = null;
e.achId = 0;
e.endT = 0;
e.iItem = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.bg = this.getPathByNode("bg");
this.bottom = this.getPathByNode("bottom");
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.prgLabel = this.getPathByNode("progress").getComponent(cc.Label);
this.desLabel = this.getPathByNode("des").getComponent(cc.Label);
this.endNode = this.getPathByNode("end");
this.finNode = this.getPathByNode("finish");
this.receiveBtn = this.getPathByNode("accBtn");
this.receiveBtnTitle = this.getPathByNode("accBtn/title").getComponent(cc.Label);
this.addButtonListen(this.receiveBtn, this, this.onClickReceive);
this.iconBox = this.getPathByNode("layout");
this.anim = this.getPathByNode("anim");
this.setSpriteFrameName(this.endNode, "ui/achievements/achievements" + ("en" == p.lang ? "_en" : ""), "complete");
};
e.prototype.update = function() {};
e.prototype.initView = function(t, e) {
this.achId = t;
this.iItem = e;
this.refreshView();
};
e.prototype.refreshView = function() {
var t = a.getItem(this.achId, "achieve_list"), e = h.AchievementModel.awardIds.includes(this.achId), o = h.AchievementModel.receivedIds.includes(this.achId), i = o && t.order.length > 1, s = h.AchievementModel.getPrg(this.achId), n = cc.color().fromHEX(e ? "#00740C" : "#000000"), r = cc.color().fromHEX(e ? "#00740C" : "#696767"), p = h.AchievementModel.getAcheivementPrg1(this.achId);
(o || e) && p < s && (p = s);
this.prgLabel.node.color = r;
this.nameLabel.node.color = n;
this.prgLabel.string = c.getText(3625) + "(" + p + "/" + s + ")";
this.nameLabel.string = c.getText(t.title);
this.iconBox.destroyAllChildren();
this.receiveBtn.active = e;
this.endNode.active = o;
this.finNode.active = i;
this.desLabel.string = i ? "" : c.getText(t.des);
if (!o) {
this.receiveBtn.getComponent(cc.Button).interactable = !o;
this.receiveBtnTitle.string = c.getText(o ? 791 : 593);
}
i || this.showRewards(t.reward, o);
this.changeSpriteMaterial(this.bottom, !o && !e);
this.anim.active = e;
};
e.prototype.showRewards = function(t, e) {
this.rewardIcons.length = 0;
if ("0" != t) for (var o = t.split("|"), i = 0; i < o.length; i++) {
var s = o[i].split(","), n = cc.instantiate(this.iItem), r = n.getChildByName("frame"), a = r.getChildByName("mark"), c = n.getChildByName("num"), p = r.getChildByName("spr");
c.active = parseInt(s[1]) > 1;
parseInt(s[1]) > 1 && (c.getComponent(cc.Label).string = "" + s[1]);
a.active = e;
this.setItemSprite(p, parseInt(s[0]));
this.addButtonListen(r, this, this.onClickItemIcon, i);
this.iconBox.addChild(n);
this.rewardIcons.push(p.getComponent(cc.Sprite));
}
};
e.prototype.onClickItemIcon = function(t) {
var e = this;
if (!(this.achId <= 0)) {
var o = t.node.tag1, i = a.getItem(this.achId, "achieve_list").reward.split("|")[o].split(",")[0], s = a.getItem(i, "item");
l.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(t, i) {
var n = cc.instantiate(i);
n.getComponent("CheckItem").showDetail(s, e.rewardIcons[o].spriteFrame);
u.PopUpMgr.addPopUp(n, d.LayerMgr.topLayer, 1, !0);
});
}
};
e.prototype.onClickReceive = function() {
h.AchievementModel.reqReceiveAchieveReward(this.achId);
};
return n([ g ], e);
}(r.UIComponent);
o.default = m;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../model3/AchievementModel": "AchievementModel"
} ],