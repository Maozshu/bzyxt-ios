AdjustKnacksUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f6f87+V2mtPMbf858oZIXS0", "AdjustKnacksUI");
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
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/gui/uicomponents/Alert"), l = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../mgrs3/WuLinAssemblyMgr"), u = t("../../../scripts/models/SkillTable"), d = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.itemTemplate = null;
e.content = null;
e.changeBtn = null;
e.closeBtn = null;
e.prefabName = "skillGrasp/KnackSelectUI";
e.DesTxt = null;
e.slotnumLabel = null;
e.skillId = 0;
e.knackData = null;
e.selectIndex = -1;
e.itemList = [];
e.slotKnacks = [];
e.maxNum = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemTemplate = this.getPathByNode("Bg/scrollview/view/content/item");
this.content = this.getPathByNode("Bg/scrollview/view/content");
this.changeBtn = this.getPathByNode("Bg/GetBtn");
this.closeBtn = this.getPathByNode("Bg/button");
this.DesTxt = this.getPathByNode("Bg/DetailScrollview/view/DesLabel").getComponent(cc.RichText);
this.slotnumLabel = this.getPathByNode("Bg/numlabel").getComponent(cc.Label);
this.addButtonListen(this.closeBtn, this, this.onCloseCallBack);
this.addButtonListen(this.changeBtn, this, this.onChangeCallBack);
};
e.prototype.setData = function(t) {
this.skillId = t;
this.knackData = h.WuLinAssemblyMgr.getSkillHasKnacks(t);
for (var e = h.WuLinAssemblyMgr.getSkillKnack(t), o = 0; o < this.knackData.length; o++) {
var i = parseInt(this.knackData[o].knack.ID);
e.includes(i) && this.slotKnacks.push(i);
}
this.maxNum = h.WuLinAssemblyMgr.getSkillKnack(t).length;
this.changeBtn.active = 0 != this.maxNum;
this.content.removeAllChildren();
for (o = 0; o < this.knackData.length; o++) {
var s = cc.instantiate(this.itemTemplate);
this.content.addChild(s);
this.itemList.push(s);
this.addButtonListen(s.getChildByName("layerNode").getChildByName("toggle"), this, this.onItemToggleCallBack, o);
this.addButtonListen(s, this, this.onItemSelectCallBack, o);
}
this.updateItemList();
this.upDateSlot();
};
e.prototype.updateItemList = function() {
h.WuLinAssemblyMgr.getSkillQuality(this.skillId);
for (var t = 0; t < this.itemList.length; t++) {
var e = this.itemList[t], o = this.knackData[t].knack, i = a.getItem(o.Trick_des_group, "trick_group").icon;
this.setSpriteFrame(e.getChildByName("layerNode").getChildByName("icon"), "resources/" + i + "_0" + o.Trick_quality, !0, void 0, cc.assetManager.getBundle("skillGrasp"));
var s = this.knackData[t].canEquip, n = e.getChildByName("layerNode").getChildByName("label");
n.color = s ? cc.color(0) : cc.color(128, 128, 128);
n.getComponent(cc.Label).string = r.getText(o.nameID);
e.getChildByName("layerNode").getChildByName("toggle").active = s;
this.changeItemToggle(t, this.slotKnacks.indexOf(o.ID) >= 0);
}
};
e.prototype.upDateSlot = function() {
this.slotnumLabel.string = r.getText(8130) + this.slotKnacks.length + "/" + this.maxNum;
};
e.prototype.onChangeCallBack = function() {
if (this.slotKnacks.length < this.maxNum) p.default.show(r.getText(8151)); else {
h.WuLinAssemblyMgr.changeSkillKnacks(this.skillId, this.slotKnacks);
c.PopUpMgr.removePopUp(this.node);
}
};
e.prototype.onItemToggleCallBack = function(t) {
if (this.selectIndex != t.node.tag1) {
-1 != this.selectIndex && this.selectItem(this.selectIndex, !1);
this.selectIndex = t.node.tag1;
this.selectItem(this.selectIndex, !0);
}
if (this.checkItemToggle(this.selectIndex)) {
var e = this.slotKnacks.indexOf(this.knackData[this.selectIndex].knack.ID);
if (e >= 0) {
this.slotKnacks.splice(e, 1);
this.changeItemToggle(this.selectIndex, !1);
}
} else if (0 == this.maxNum) p.default.show(r.getText(8139)); else if (this.slotKnacks.length == this.maxNum) p.default.show(r.getText(6000272)); else if (this.slotKnacks.length < this.maxNum) {
this.slotKnacks.push(this.knackData[this.selectIndex].knack.ID);
this.changeItemToggle(this.selectIndex, !0);
}
this.upDateSlot();
};
e.prototype.selectItem = function(t, e) {
this.itemList[t].getChildByName("frame").active = e;
h.WuLinAssemblyMgr.getSkillQuality(this.skillId);
var o = a.getItem(this.skillId, "skill");
if (e) {
var i = this.knackData[t].knack, s = r.getText(i.Trick_skill_des) + "\n\n";
s += "<size=22>" + r.getText(8131) + "<color=" + (this.knackData[t].canEquip ? 0 : 808080) + ">" + r.getText(o.Name) + "·" + r.getText(u.SkillTable.getQualityName(i.Trick_use_quality)) + "</color></size>\n";
this.DesTxt.string = s;
}
};
e.prototype.checkItemToggle = function(t) {
return this.itemList[t].getChildByName("layerNode").getChildByName("toggle").getChildByName("checkmark").active;
};
e.prototype.changeItemToggle = function(t, e) {
this.itemList[t].getChildByName("layerNode").getChildByName("toggle").getChildByName("checkmark").active = e;
};
e.prototype.onItemSelectCallBack = function(t) {
if (this.selectIndex != t.node.tag1) {
-1 != this.selectIndex && this.selectItem(this.selectIndex, !1);
this.selectIndex = t.node.tag1;
this.selectItem(this.selectIndex, !0);
}
};
e.prototype.onCloseCallBack = function() {
c.PopUpMgr.removePopUp(this.node);
};
return n([ d ], e);
}(l.UIComponent);
o.default = g;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../mgrs3/WuLinAssemblyMgr": "WuLinAssemblyMgr"
} ],