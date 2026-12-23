RogueItemCell: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ce262K4uqhMCLeVgaF2Jpy+", "RogueItemCell");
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
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../scripts/mgrs/LoginMgr"), l = t("../../../../scripts/models/PackageModel"), h = t("../../../../scripts/core/events/MessageCenter"), u = t("../../../../scripts/utils/EvName"), d = t("../../../model3/RogueRoleModel"), g = t("../../../utils3/RogueUtil"), m = cc._decorator, f = m.ccclass, y = (m.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bg = null;
e.btn = null;
e.btn1 = null;
e.btn2 = null;
e.titleLabel = null;
e.numLabel = null;
e.redMark = null;
e.selectTag = !1;
e.numValue = 0;
e.index = 0;
e.isItem = !1;
e.selectIndex = 0;
e.lockState = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.bg = this.getPathByNode("Bg");
this.bg.active = !1;
this.btn = this.getPathByNode("Button");
this.btn.active = !1;
this.addButtonListen(this.btn, this, this.selectUseEvent, 0, 600);
this.titleLabel = this.getPathByNode("TitleLabel");
this.numLabel = this.getPathByNode("NumLabel");
this.btn1 = this.getPathByNode("Button1");
this.btn1.active = !1;
this.addButtonListen(this.btn1, this, this.selectUseEvent, 0, 600);
this.btn2 = this.getPathByNode("Button2");
this.btn2.active = !1;
this.addButtonListen(this.btn2, this, this.allUseEvent, 600);
var e = this.getPathByNode("eventNode");
this.addButtonListen(e, this, this.selectedItemOrEquipEvent);
this.redMark = this.getPathByNode("redMark");
this.redMark.active = !1;
this.node.width = this.node.parent.width;
p.LoginMgr.checkMiniGame() && (this.titleLabel.getComponent(cc.LabelOutline).width = 0);
};
e.prototype.start = function() {
this.bg.active = !1;
this.btn.active = !1;
this.btn2.active = !1;
this.btn1.active = !1;
this.titleLabel.getComponent(cc.Label).string = "";
this.numLabel.getComponent(cc.Label).string = "";
this.updateEvent(this.selectTag);
this.updateData();
};
e.prototype.setData = function(t, e, o) {
void 0 === o && (o = 0);
this.data = t;
this.selectIndex = e;
this.isItem = 1 != e;
this.index = o;
this.selectTag = t.selectTag;
};
e.prototype.setCheckState = function() {
var t = this.data[this.isItem ? "itemId" : "uID"], e = 2 == this.selectIndex ? "precious" : "item";
d.RogueRoleModel.setItemChecked(t, e);
};
e.prototype.updateData = function() {
var t = "";
if (2 == this.selectIndex) {
var e = a.getItem(this.data.itemId, "rogue_item"), o = e.name;
t = r.getText(o);
this.titleLabel.color = g.RogueUtil.getColor(e.rare);
} else {
t = l.PackageModel.getEquipOrItemName(this.data);
this.titleLabel.color = cc.color(l.PackageModel.getItemLabelColor(this.data));
}
var i = this.titleLabel.getComponent(cc.Label);
i.string = t;
i._forceUpdateRenderData();
this.numLabel.getComponent(cc.Label).string = this.data.numbers;
this.numValue = this.data.numbers;
if (this.selectIndex < 2) {
this.btn.getComponentInChildren(cc.Label).string = r.getText(this.isItem ? 57 : 61);
this.btn1.getComponentInChildren(cc.Label).string = r.getText(this.isItem ? 57 : 61);
this.btn2.getComponentInChildren(cc.Label).string = r.getText(3081);
}
var s = this.data[this.isItem ? "itemId" : "uID"], n = 2 == this.selectIndex ? "precious" : "item";
this.redMark.active = d.RogueRoleModel.getItemNewTag(s, n) > 0;
};
e.prototype.selectEvent = function(t) {
this.selectTag = t;
this.updateEvent(t);
if (this.redMark.active) {
this.redMark.active = !1;
this.setCheckState();
}
};
e.prototype.updateEvent = function(t) {
if (0 == this.selectIndex) {
var e = !1, o = a.getItem(1, "effectcategory").page.split("|")[3].split(","), i = a.getItem(this.data.itemId, "item");
o.includes(i.Effect.toString()) && (e = !0);
if (e) {
this.btn.active = !1;
this.btn1.active = !1;
this.btn2.active = !1;
} else if (2 == i.Type && [ "13" ].indexOf(i.Effect.toString()) >= 0) {
this.btn2.active = t;
this.btn1.active = t;
this.btn.active = !1;
} else {
this.btn.active = t;
this.btn1.active = !1;
this.btn2.active = !1;
}
} else 2 == this.selectIndex ? this.btn.active = !1 : this.btn.active = t;
this.bg.active = t;
};
e.prototype.selectUseEvent = function() {
this.isItem ? h.MessageCenter.dispatch(u.EvName.USED_ITEM_EVENT, this.index) : h.MessageCenter.dispatch(u.EvName.USE_EQUIP_EVENT, this.index);
};
e.prototype.selectedItemOrEquipEvent = function() {
h.MessageCenter.dispatch(u.EvName.SELECTED_ITEM_OR_EQUIP_EVENT, {
index: this.index,
type: this.isItem,
target: this
});
};
e.prototype.allUseEvent = function() {
h.MessageCenter.dispatch(u.EvName.USED_ITEM_EVENT, this.index);
};
e.prototype.setItemNum = function(t) {
this.numLabel.getComponent(cc.Label).string = t;
this.numValue = t;
};
e.prototype.getItemId = function() {
return this.data.uID;
};
e.prototype.getItemNum = function() {
return this.numValue;
};
e.prototype.getItemInfo = function() {
return this.data;
};
e.prototype.getCurrentId = function() {
return this.data.itemId;
};
return n([ f ], e);
}(c.UIComponent));
o.default = y;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/LoginMgr": void 0,
"../../../../scripts/models/PackageModel": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/RogueRoleModel": "RogueRoleModel",
"../../../utils3/RogueUtil": "RogueUtil"
} ],