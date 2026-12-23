SelectItemReward: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8e309js5YpHYp0YyL0ffFY9", "SelectItemReward");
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
o.SelectItemReward = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/models/InventoryModel"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/core/resmgr/ResMgr"), d = cc._decorator.ccclass, u = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.prefabName = "itemsUI/SelectItemReward";
t.label = null;
t.Label1 = null;
t.desLabel = null;
t.item = null;
t.content = null;
t.svList = [];
t.btns = [];
t.SelectItemRender = null;
t.curSelectId = -1;
t.selectIndex = -1;
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
this.curSelectId = -1;
this.selectIndex = -1;
this.content = this.getPathByNode("Bg/scrollview/view/content");
for (var t = 0; t < 2; t++) {
var o = this.getPathByNode("Bg/Button" + (t + 1));
this.addButtonListen(o, this, this.onClick, t);
this.btns.push(o);
}
this.desLabel = this.getPathByNode("Bg/DesLabel");
this.desLabel.getComponent(cc.Label).string = "";
this.SelectItemRender = this.getPathByNode("SelectItemRender");
this.getPathByNode("Bg").on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
};
o.prototype.start = function() {
for (var t = this.data.states ? this.data.states : [], e = 0; e < this.data.items.length; e++) {
var o = cc.instantiate(this.SelectItemRender);
o.active = !0;
var i = r.getItem(this.data.items[e], "item");
o.getChildByName("ItemName").getComponent(cc.Label).string = a.getText(i.Name);
o.getChildByName("ItemNum").getComponent(cc.Label).string = "1";
var s = o.getChildByName("got");
s.active = t[e] > 0;
s.active && this.setSpriteFrame(s, "owned", null, void 0, cc.assetManager.getBundle("item"));
this.content.addChild(o);
this.addButtonListen(o, this, this.onSelectOption, e);
}
this.btns[0].getComponent(cc.Button).interactable = !1;
this.btns[0].getComponent(cc.Button).normalSprite = h.ResMgr.commonAtlas.getSpriteFrame("button_b_3");
};
o.prototype.onSelectOption = function(t) {
var e = parseInt(t.node.tag1), o = t.getComponent(cc.Toggle).isChecked;
if (o) {
this.selectIndex = e;
this.btns[0].getComponent(cc.Button).interactable = !0;
this.btns[0].getComponent(cc.Button).normalSprite = h.ResMgr.commonAtlas.getSpriteFrame("button_b_1");
this.curSelectId = this.data.items[e];
var i = r.getItem(this.curSelectId, "item");
this.desLabel.getComponent(cc.Label).string = a.getText(i.Description) + l.InventoryModel.getCycleNotRemainDes(i);
} else {
this.desLabel.getComponent(cc.Label).string = "";
this.btns[0].getComponent(cc.Button).interactable = !1;
this.btns[0].getComponent(cc.Button).normalSprite = h.ResMgr.commonAtlas.getSpriteFrame("button_b_3");
}
var s = t.node.getChildByName("checkmark");
s.active !== o && (s.active = o);
};
o.prototype.onClick = function(e) {
var o = this, i = e.node.tag1;
if (0 == parseInt(i)) {
var s = {};
s[this.curSelectId] = 1;
var n = r.getItem(this.data.itemID, "item");
n && 79 == n.Effect ? Promise.resolve().then(function() {
return t("../../../scripts3/model3/RogueModel");
}).then(function(t) {
t.RogueModel.reqChooseItemAward(o.data.itemID, s);
}) : 1 == l.InventoryModel.boxType ? Promise.resolve().then(function() {
return t("../../../scripts3/model3/DemonModel");
}).then(function(t) {
t.DemonModel.reqGemChooseBoxReward(o.data.itemID, s);
}) : l.InventoryModel.reqChooseItemAward(this.data.itemID, s);
}
c.PopUpMgr.removePopUp(this.node);
};
return n([ d ], o);
}(p.UIComponent);
o.SelectItemReward = u;
cc._RF.pop();
}, {
"../../../scripts/core/resmgr/ResMgr": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts3/model3/DemonModel": void 0,
"../../../scripts3/model3/RogueModel": void 0
} ],