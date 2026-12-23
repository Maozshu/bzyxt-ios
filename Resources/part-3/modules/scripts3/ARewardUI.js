ARewardUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c60e6IPjYhDVptt08ba77q4", "ARewardUI");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/models/PackageModel"), l = t("../../../scripts/models/InventoryModel"), h = t("../../../scripts/utils/EqUtils"), u = t("../../model3/DemonModel"), d = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.content = null;
e.item = null;
e.titleLabel = null;
e.rewardObj = null;
e.rewardEquip = null;
e.rewardMaterias = [];
e._itemName = [];
e._numArray = [];
e.prefabName = "network/achievement/ARewardUI";
e.max = 4;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.content = this.getPathByNode("scrollview/view/content");
this.item = this.getPathByNode("item");
this.titleLabel = this.getPathByNode("TitleSprite/TitleLabel");
};
e.prototype.setRewardContent = function(t) {
t.hasOwnProperty("rewardArray") && (this.rewardObj = t.rewardArray);
t.hasOwnProperty("equipObj") && (this.rewardEquip = t.equipObj);
t.hasOwnProperty("gems") && (this.rewardMaterias = t.gems);
this.setDataInfo();
this.showRewardUI();
var e = this.content.getComponent(cc.Layout);
if (this._itemName.length <= this.max) {
var o = this.content.parent.parent.getComponent(cc.Widget);
e.updateLayout();
this.node.height = this.content.height + o.top + o.bottom + 1;
} else this.node.height = e.spacingX * (this.max - 1) + e.paddingTop + e.paddingBottom + this.item.height * this.max;
};
e.prototype.showRewardUI = function() {
var t;
this.getPathByNode("scrollview").getComponent(cc.ScrollView).scrollToTop();
for (var e = 0; e < this._itemName.length; e++) {
var o = this._itemName[e][1], i = cc.instantiate(this.item);
i.active = !0;
null === (t = this.content) || void 0 === t || t.addChild(i);
var s = i.getChildByName("Label1");
s.color = cc.color(o);
s.getComponent(cc.Label).string = this._itemName[e][0] + "";
i.getChildByName("Label2").getComponent(cc.Label).string = this._numArray[e] + "";
}
};
e.prototype.setDataInfo = function() {
for (var t in this.rewardObj) if (0 != parseInt(this.rewardObj[t])) {
var e = [ parseInt(t), parseInt(this.rewardObj[t]) ];
this.addRoleItem(e);
}
for (var o in this.rewardEquip) this.addEquip(o, this.rewardEquip[o]);
for (var i = {}, s = 0; s < this.rewardMaterias.length; s++) i[this.rewardMaterias[s]] ? i[this.rewardMaterias[s]] += 1 : i[this.rewardMaterias[s]] = 1;
for (var n in i) this.addMateria(n, i[n]);
};
e.prototype.addRoleItem = function(t) {
var e = c.getItem(t[0], "item");
if (e) {
this._itemName.push([ a.getText(e.Name), p.PackageModel.getItemLabelColor({
itemId: e.ID
}) ]);
this._numArray.push(t[1]);
}
};
e.prototype.addEquip = function(t, e) {
var o = l.InventoryModel.parseEq(t, e), i = h.EqUtils.equipChangeNormalEq(t, o);
this._itemName.push([ p.PackageModel.getEquipOrItemName(i), p.PackageModel.getItemLabelColor(i) ]);
this._numArray.push(o.num);
};
e.prototype.addMateria = function(t, e) {
var o = u.DemonModel.getCrystalItemId(t), i = c.getItem(o, "item");
this._itemName.push([ a.getText(i.Name), p.PackageModel.getItemLabelColor({
itemId: o
}) ]);
this._numArray.push(e);
};
return n([ d ], e);
}(r.UIComponent);
o.default = g;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/PackageModel": void 0,
"../../../scripts/utils/EqUtils": void 0,
"../../model3/DemonModel": "DemonModel"
} ],