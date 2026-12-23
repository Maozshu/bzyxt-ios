SFPackItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d2de2Ynk9lHQ51n1gobHq6C", "SFPackItem");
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
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../model3/SpreadFirePackModel"), l = t("../../../../scripts/gui/uicomponents/Alert"), h = t("../../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../../scripts/models/StoreModel"), d = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.costLabel = null;
e.yuanbaoIcon = null;
e.goldIcon = null;
e.lockIcon = null;
e.lockCover = null;
e.boughtIcon = null;
e.itemIcon = null;
e.pId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.costLabel = this.getPathByNode("costLayout/cost").getComponent(cc.Label);
this.yuanbaoIcon = this.getPathByNode("costLayout/yuanbao");
this.goldIcon = this.getPathByNode("costLayout/gold");
this.lockIcon = this.getPathByNode("lock");
this.lockCover = this.getPathByNode("lockCover");
this.boughtIcon = this.getPathByNode("bought");
this.itemIcon = this.getPathByNode("itemIcon");
this.addButtonListen(this.node, this, this.onClickCheck);
var e = cc.assetManager.getBundle("skillGrasp");
this.setSpriteFrame(this.boughtIcon, "resources/GraspUI/obtained", null, void 0, e);
};
e.prototype.init = function(t) {
this.pId = t;
var e = c.getItem(t, "trans_gift"), o = e.cost.length > 0 ? e.cost[0] : 0, i = e.cost.length > 0 ? e.cost[1] : 0;
this.nameLabel.string = "";
this.costLabel.string = 0 == o ? a.getText(944) : String(i);
this.yuanbaoIcon.active = 2 == o;
this.goldIcon.active = 1 == o;
this.lockIcon.active = !1;
this.lockCover.active = !1;
this.boughtIcon.active = !1;
this.setSpriteFrameName(this.itemIcon, "ui/transGift/transgift", e.pic);
};
e.prototype.updateShow = function() {
var t = p.SpreadFirePackModel.checkState(this.pId);
this.lockCover.active = 0 == t;
this.lockIcon.active = 0 == t;
this.boughtIcon.active = 2 == t;
};
e.prototype.onClickCheck = function() {
var t = this, e = c.getItem(this.pId, "trans_gift");
if (e) {
for (var o = e.item.split("|"), i = e.cost.length > 0 ? e.cost[0] : 0, s = e.cost.length > 0 ? e.cost[1] : 0, n = {}, r = 0; r < o.length; r++) {
var d = o[r].split(",");
n[d[0]] = d[1];
}
var g = p.SpreadFirePackModel.checkState(this.pId), m = void 0;
if (0 == g) {
i = 0;
m = a.getText(6016167);
} else m = 0 == i ? a.getText(6016166) : a.getText(118);
var f = {
items: n,
title: a.getText(6016164),
des: a.getText(6015973),
bottomStr: 2 == g ? a.getText(4525) : "",
onClick: function(e) {
0 == e && (1 == i && h.RoleBaseInfo.gold < s ? u.StoreModel.openChargeList() : 2 == i && h.RoleBaseInfo.yuanbao < s ? u.StoreModel.openChargeYuanbaoUI() : p.SpreadFirePackModel.reqBuyPack(t.pId));
}
};
2 != g && (f.btnArr = [ {
name: m,
costType: i,
cost: s,
enabled: g > 0
}, {
name: a.getText(333)
} ]);
l.default.showRewardWithIcon(f);
}
};
return n([ d ], e);
}(r.UIComponent);
o.default = g;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../model3/SpreadFirePackModel": "SpreadFirePackModel"
} ],