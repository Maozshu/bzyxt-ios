KnackSelectUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e1c675uTR9EtLkf3e0L4iuM", "KnackSelectUI");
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
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../model3/SkillKnackModel"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../scripts/gui/uicomponents/Alert"), u = t("../../../scripts/models/SkillTable"), d = t("../../model3/RogueRoleModel"), g = t("../../model3/vos/RogueRoleInfo"), m = cc._decorator, f = m.ccclass, y = m.property, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.itemTemplate = null;
e.content = null;
e.changeBtn = null;
e.closeBtn = null;
e.prefabMap = {
bd: "skillGrasp",
prefab: "prefabs/KnackSelectUI"
};
e.DesTxt = null;
e.slotnumLabel = null;
e.skillData = null;
e.knackData = null;
e.selectIndex = -1;
e.itemList = [];
e.slotKnacks = [];
e.maxNum = 0;
e.type = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.DesTxt = this.getPathByNode("Bg/DetailScrollview/view/DesLabel").getComponent(cc.RichText);
this.slotnumLabel = this.getPathByNode("Bg/numlabel").getComponent(cc.Label);
this.addButtonListen(this.closeBtn, this, this.onCloseCallBack);
this.addButtonListen(this.changeBtn, this, this.onChangeCallBack);
};
e.prototype.start = function() {};
e.prototype.setData = function(t, e) {
this.type = e;
var o = 2 == e ? g.RogueRoleInfo : p.SkillKnackModel;
this.skillData = t;
this.knackData = o.getSkillHasKnacks(this.skillData.skillid);
for (var i = o.getSkillKnack(this.skillData.skillid).concat(), s = 0; s < this.knackData.length; s++) {
var n = parseInt(this.knackData[s].ID);
i.includes(n) && this.slotKnacks.push(n);
}
this.maxNum = o.getSkillKnack(this.skillData.skillid).length;
this.changeBtn.active = 0 != this.maxNum;
this.content.removeAllChildren();
for (s = 0; s < this.knackData.length; s++) {
var r = cc.instantiate(this.itemTemplate);
this.content.addChild(r);
this.itemList.push(r);
this.addButtonListen(r.getChildByName("layerNode").getChildByName("toggle"), this, this.onItemToggleCallBack, s);
this.addButtonListen(r, this, this.onItemSelectCallBack, s);
}
this.updateItemList();
this.upDateSlot();
};
e.prototype.updateItemList = function() {
for (var t = 2 == this.type ? g.RogueRoleInfo : p.SkillKnackModel, e = t.getSkillQuality(this.skillData.skillid), o = 0; o < this.itemList.length; o++) {
var i = this.itemList[o], s = this.knackData[o], n = a.getItem(s.Trick_des_group, "trick_group").icon;
this.setSpriteFrame(i.getChildByName("layerNode").getChildByName("icon"), "resources/" + n + "_0" + s.Trick_quality, !0, null, cc.assetManager.getBundle("skillGrasp"));
var c = i.getChildByName("layerNode").getChildByName("label"), l = t.isCanEquipKnack(s.ID, e);
c.color = l ? cc.color(0) : cc.color(128, 128, 128);
c.getComponent(cc.Label).string = t.isShowKnack(s.ID) ? r.getText(s.nameID) : "???";
i.getChildByName("layerNode").getChildByName("toggle").active = l;
this.changeItemToggle(o, this.slotKnacks.indexOf(s.ID) >= 0);
}
};
e.prototype.upDateSlot = function() {
this.slotnumLabel.string = r.getText(8130) + this.slotKnacks.length + "/" + this.maxNum;
};
e.prototype.onChangeCallBack = function() {
if (this.slotKnacks.length < this.maxNum) h.default.show(r.getText(8151)); else {
2 == this.type ? d.RogueRoleModel.doKnackChange(this.skillData.skillid, this.slotKnacks) : p.SkillKnackModel.doKnackChange(this.skillData.skillid, this.slotKnacks);
l.PopUpMgr.removePopUp(this.node);
}
};
e.prototype.onItemToggleCallBack = function(t) {
if (this.selectIndex != t.node.tag1) {
-1 != this.selectIndex && this.selectItem(this.selectIndex, !1);
this.selectIndex = t.node.tag1;
this.selectItem(this.selectIndex, !0);
}
if (this.checkItemToggle(this.selectIndex)) {
var e = this.slotKnacks.indexOf(this.knackData[this.selectIndex].ID);
if (e >= 0) {
this.slotKnacks.splice(e, 1);
this.changeItemToggle(this.selectIndex, !1);
}
} else if (0 == this.maxNum) h.default.show(r.getText(8139)); else if (this.slotKnacks.length == this.maxNum) h.default.show(r.getText(6000272)); else if (this.slotKnacks.length < this.maxNum) {
this.slotKnacks.push(this.knackData[this.selectIndex].ID);
this.changeItemToggle(this.selectIndex, !0);
}
this.upDateSlot();
};
e.prototype.selectItem = function(t, e) {
var o = 2 == this.type ? g.RogueRoleInfo : p.SkillKnackModel;
this.itemList[t].getChildByName("frame").active = e;
var i = o.getSkillQuality(this.skillData.skillid), s = a.getItem(this.skillData.skillid, "skill");
if (e) {
var n = this.knackData[t];
if (o.isShowKnack(n.ID)) {
var c = r.getText(n.Trick_skill_des) + "\n\n";
c += "<size=22>" + r.getText(8131) + "<color=" + (o.isCanEquipKnack(n.ID, i) ? 0 : 808080) + ">" + r.getText(s.Name) + "·" + r.getText(u.SkillTable.getQualityName(n.Trick_use_quality)) + "</color></size>\n";
this.DesTxt.string = c;
} else this.DesTxt.string = r.getText(8129);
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
l.PopUpMgr.removePopUp(this.node);
};
n([ y({
type: cc.Node,
displayName: "口诀Item"
}) ], e.prototype, "itemTemplate", void 0);
n([ y({
type: cc.Node,
displayName: "口诀Item容器"
}) ], e.prototype, "content", void 0);
n([ y({
type: cc.Node,
displayName: "替换按钮"
}) ], e.prototype, "changeBtn", void 0);
n([ y({
type: cc.Node,
displayName: "关闭按钮"
}) ], e.prototype, "closeBtn", void 0);
return n([ f ], e);
}(c.UIComponent);
o.default = v;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../model3/RogueRoleModel": "RogueRoleModel",
"../../model3/SkillKnackModel": "SkillKnackModel",
"../../model3/vos/RogueRoleInfo": "RogueRoleInfo"
} ],