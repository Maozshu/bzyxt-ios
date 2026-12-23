RewardUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d66842Q3jZB/IzdzCmO0EmH", "RewardUI");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.RewardUI = void 0;
var a = t("../../gameconfigs/CFMgr"), s = t("../../gameconfigs/LangMgr"), l = t("../../core/ui/mgrs/PopUpMgr"), c = t("../../models/InventoryModel"), p = t("../../models/PackageModel"), h = t("../../utils/EqUtils"), u = t("../guidUI/GuideMgr"), f = t("./UIComponent"), d = cc._decorator.ccclass, g = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "RewardUI";
e.title = null;
e.tip = null;
e.content = null;
e.item = null;
e.titleSp = null;
e.titleLabel = null;
e.curTaskId = 0;
e._itemName = [];
e._numArray = [];
e.isTitle = !1;
e.isTip = !1;
e.callBack = null;
return e;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
this.title = this.getPathByNode("title");
this.tip = this.getPathByNode("tip");
this.content = this.getPathByNode("scrollview/view/content");
this.item = this.getPathByNode("item");
this.item.removeFromParent(!1);
this.titleSp = this.getPathByNode("TitleSprite");
this.titleSp.active = !1;
this.titleLabel = this.getPathByNode("TitleSprite/TitleLabel");
this.node.on(cc.Node.EventType.TOUCH_END, function(t) {
t.stopPropagation();
l.PopUpMgr.removePopUp(e.node);
}, this);
this.content.parent.parent.on(cc.Node.EventType.TOUCH_END, function(t) {
t.stopPropagation();
l.PopUpMgr.removePopUp(e.node);
}, this);
this.content.on(cc.Node.EventType.TOUCH_END, function(t) {
t.stopPropagation();
l.PopUpMgr.removePopUp(e.node);
}, this);
};
e.prototype.setBaseData = function() {
this.rewardObj = null;
this.rewardEquip = null;
this.curTaskId = 0;
this._itemName = [];
this._numArray = [];
};
e.prototype.setTitle = function(t) {
var e;
(null === (e = this.title) || void 0 === e ? void 0 : e.getComponent(cc.Label)).string = t;
t && "" != t && (this.isTitle = !0);
};
e.prototype.showTip = function(t) {
this.tip.getComponent(cc.Label).string = t;
if (t) {
this.tip.active = !0;
this.isTip = !0;
}
};
e.prototype.setContent = function() {};
e.prototype.setTitleTopLabel = function(t) {
var e;
this.titleSp.active = !0;
this.title.active = !1;
(null === (e = this.titleLabel) || void 0 === e ? void 0 : e.getComponent(cc.Label)).string = t;
};
e.prototype.setRewardContent = function(t, e, o, i, n, r, a, l, c) {
void 0 === n && (n = null);
this.setBaseData();
this.setTitleTopLabel(s.getText(l));
this.showTip(c);
this.rewardObj = t;
this.rewardEquip = e;
this.curTaskId = o;
this.callBack = n;
this.setDataInfo();
this.setOthenDataInfo(i);
this.setKnackDataInfo(r);
this.setMateriaDataInfo(a);
this.showRewardUI();
};
e.prototype.showRewardUI = function() {
var t, e = this.getPathByNode("scrollview");
e.getComponent(cc.ScrollView).scrollToTop();
for (var o = 0; o < this._itemName.length; o++) {
var i = this._itemName[o][1], n = cc.instantiate(this.item);
n.active = !0;
null === (t = this.content) || void 0 === t || t.addChild(n);
var r = n.getChildByName("Label1");
r.color = cc.color(i);
r.getComponent(cc.Label).string = this._itemName[o][0] + "";
n.getChildByName("Label2").getComponent(cc.Label).string = this._numArray[o] + "";
}
if (!this.isTitle) {
e.setPosition(cc.v3(e.position.x, e.position.y + 20));
e.height += 20;
}
this.isTip || (e.height += 30);
};
e.prototype.setKnackDataInfo = function(t) {
if (t) for (var e = 0; e < t.length; e++) if (0 != parseInt(t[e])) {
var o = a.getItem(t[e], "skill_Trick"), i = a.getItem(o.Trick_quality, "skill_trick_color");
this._itemName.push([ s.getText(o.nameID), i.color ]);
this._numArray.push(1);
}
};
e.prototype.setMateriaDataInfo = function(t) {
if (t) for (var e = c.InventoryModel.crystalDic, o = 0; o < t.length; o++) {
var i = e[t[o]];
if (i) {
var n = a.getItem(i.itemId, "item").quality, r = a.getItem(n, "quality_color").color;
this._itemName.push([ c.InventoryModel.getCrystalName(t[o]), cc.color(r) ]);
this._numArray.push(1);
}
}
};
e.prototype.setOthenDataInfo = function(t) {
for (var e in t) if (0 != parseInt(t[e])) {
this._itemName.push([ s.getText(e), p.PackageModel.getItemLabelColor({
itemId: 0
}) ]);
this._numArray.push(t[e]);
}
};
e.prototype.setDataInfo = function() {
for (var t in this.rewardObj) if (0 != parseInt(this.rewardObj[t])) {
var e = [ parseInt(t), parseInt(this.rewardObj[t]) ];
this.addRoleItem(e);
}
for (var o in this.rewardEquip) this.addEquip(o, this.rewardEquip[o]);
this.addLikeValue(this.curTaskId);
};
e.prototype.addRoleItem = function(t) {
var e = a.getItem(t[0], "item");
if (e) {
this._itemName.push([ s.getText(e.Name), p.PackageModel.getItemLabelColor({
itemId: e.ID
}) ]);
this._numArray.push(t[1]);
}
};
e.prototype.addEquip = function(t, e) {
var o = c.InventoryModel.parseEq(t, e), i = h.EqUtils.equipChangeNormalEq(t, o);
this._itemName.push([ p.PackageModel.getEquipOrItemName(i), p.PackageModel.getItemLabelColor(i) ]);
this._numArray.push(o.num);
};
e.prototype.addLikeValue = function(t) {
if (t > 0) {
var e = a.getItem(t, "tasknew").likability;
if ("" == e || "0" == e) return;
for (var o = e.split("|"), i = 0; i < o.length; i++) {
var n = o[i].split(","), r = "";
if (0 == n[0]) {
var l = a.getItem(n[1], "npc");
r = s.getText(l.NpcName);
} else r = s.getGroupName(n[0]);
this._itemName.push([ r + s.getText("807"), p.PackageModel.getItemLabelColor({
itemId: 0
}) ]);
this._numArray.push(parseInt(n[2]) > 0 ? "+" + n[2] : n[2]);
}
}
};
e.prototype.showRewardLikeness = function(t, e) {
this.setBaseData();
this.showTip("");
this.setTitleTopLabel(s.getText(123));
this.rewardObj = t;
this.setDataInfo();
this.setLikenessData(e);
this.showRewardUI();
};
e.prototype.setLikenessData = function(t) {
for (var e = 0; e < t.length; e++) {
var o = t[e];
if (0 == o[0]) {
var i = a.getItem(o[1], "npc");
this._itemName.push([ s.getText(i.NpcName) + s.getText("807"), p.PackageModel.getItemLabelColor({
itemId: 0
}) ]);
this._numArray.push(parseInt(o[2]) > 0 ? "+" + o[2] : o[2]);
} else {
this._itemName.push([ s.getGroupName(o[0]) + s.getText("807"), p.PackageModel.getItemLabelColor({
itemId: 0
}) ]);
this._numArray.push(parseInt(o[2]) > 0 ? "+" + o[2] : o[2]);
}
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
this.callBack && this.callBack();
this.curTaskId > 0 && u.GuideMgr.enterFirstGuide(this.curTaskId, 0);
};
return r([ d ], e);
}(f.UIComponent);
o.RewardUI = g;
cc._RF.pop();
}, {
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../models/InventoryModel": "InventoryModel",
"../../models/PackageModel": "PackageModel",
"../../utils/EqUtils": "EqUtils",
"../guidUI/GuideMgr": "GuideMgr",
"./UIComponent": "UIComponent"
} ],