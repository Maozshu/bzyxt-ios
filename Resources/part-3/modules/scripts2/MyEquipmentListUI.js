MyEquipmentListUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a366eceQIhKOrdNa1LX9Veo", "MyEquipmentListUI");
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
o.MyEquipmentListUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/core/resmgr/ResMgr"), h = t("../../../scripts/models/SchoolModel"), d = t("../../../scripts/models/InventoryModel"), u = t("../../../scripts/utils/EqUtils"), g = t("../../../scripts/models/TowerModel"), f = t("../../../scripts/models/PackageModel"), m = t("../../../scripts/utils/MadUtilsTS"), v = cc._decorator.ccclass, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "itemsUI/SelectItemReward";
e.label = null;
e.Label1 = null;
e.desLabel = null;
e.item = null;
e.content = null;
e.svList = [];
e.btns = [];
e.SelectItemRender = null;
e.curIndex = -1;
e.selectIndex = -1;
e._equipDataList = [];
e.itemId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.selectIndex = -1;
this.content = this.getPathByNode("Bg/scrollview/view/content");
for (var e = 0; e < 2; e++) {
var o = this.getPathByNode("Bg/Button" + (e + 1));
this.addButtonListen(o, this, this.onClick, e);
this.btns.push(o);
}
this.desLabel = this.getPathByNode("Bg/DesLabel");
this.desLabel.getComponent(cc.Label).string = "";
this.label = this.getPathByNode("Bg/Label");
this.label.getComponent(cc.Label).string = a.getText(7153);
this.SelectItemRender = this.getPathByNode("SelectItemRender");
this.getPathByNode("Bg").on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
};
e.prototype.start = function() {
this.itemId = this.data.itemId;
this.curIndex = this.data.index;
this.getCurrentEquip();
for (var t = 0; t < this._equipDataList.length; t++) {
var e = cc.instantiate(this.SelectItemRender);
e.active = !0;
e.getChildByName("ItemName").getComponent(cc.Label).string = f.PackageModel.getEquipOrItemName(this._equipDataList[t]);
e.getChildByName("ItemNum").getComponent(cc.Label).string = this._equipDataList[t].numbers;
this.content.addChild(e);
this.addButtonListen(e, this, this.onSelectOption, t);
}
this.btns[0].getComponent(cc.Button).interactable = !1;
this.btns[0].getComponent(cc.Button).normalSprite = p.ResMgr.commonAtlas.getSpriteFrame("button_b_3");
};
e.prototype.getCurrentEquip = function() {
this._equipDataList = [];
var t = d.InventoryModel.equipmentDic;
for (var e in t) {
var o = u.EqUtils.equipChangeNormalEq(e, t[e]);
if (this.itemId == o.itemId) {
var i = m.MadUtilsTS.copyDataToNewData(o);
if ((a = u.EqUtils.equipNum(i.uID)) > 0) {
i.numbers = a;
this._equipDataList.push(i);
}
}
}
var s = g.TowerModel.getTowerEquipMap();
for (var n in s) {
var r = g.TowerModel.towerCurEquipObj(n, s[n]);
if (this.itemId == r.itemId) {
var a;
i = m.MadUtilsTS.copyDataToNewData(r);
if ((a = u.EqUtils.equipNum(i.uID)) > 0) {
i.numbers = a;
this._equipDataList.push(i);
}
}
}
this._equipDataList.sort(function(t, e) {
return t.itemId < e.itemId ? -1 : t.itemId > e.itemId ? 1 : t.type > e.type ? -1 : t.type < e.type ? 1 : 2 == t.type ? t.numAttr >= e.numAttr ? -1 : 1 : void 0;
});
};
e.prototype.onSelectOption = function(t) {
var e = parseInt(t.node.tag1), o = t.getComponent(cc.Toggle).isChecked;
if (o) {
this.selectIndex = e;
this.btns[0].getComponent(cc.Button).interactable = !0;
this.btns[0].getComponent(cc.Button).normalSprite = p.ResMgr.commonAtlas.getSpriteFrame("button_b_1");
var i = r.getItem(this._equipDataList[e].itemId, "item");
this.desLabel.getComponent(cc.Label).string = a.getText(i.Description) + d.InventoryModel.getCycleNotRemainDes(i);
} else {
this.desLabel.getComponent(cc.Label).string = "";
this.btns[0].getComponent(cc.Button).interactable = !1;
this.btns[0].getComponent(cc.Button).normalSprite = p.ResMgr.commonAtlas.getSpriteFrame("button_b_3");
}
var s = t.node.getChildByName("checkmark");
s.active !== o && (s.active = o);
};
e.prototype.onClick = function(t) {
var e = t.node.tag1;
0 == parseInt(e) && h.SchoolModel.reqSchoolTaskComplete(this.curIndex, this._equipDataList[this.selectIndex].uID);
c.PopUpMgr.removePopUp(this.node);
};
return n([ v ], e);
}(l.UIComponent);
o.MyEquipmentListUI = y;
cc._RF.pop();
}, {
"../../../scripts/core/resmgr/ResMgr": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/PackageModel": void 0,
"../../../scripts/models/SchoolModel": void 0,
"../../../scripts/models/TowerModel": void 0,
"../../../scripts/utils/EqUtils": void 0,
"../../../scripts/utils/MadUtilsTS": void 0
} ],