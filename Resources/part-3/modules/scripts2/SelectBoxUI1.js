SelectBoxUI1: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a4ad3KGy81GAKZNOwVl1BsC", "SelectBoxUI1");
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
o.SelectBoxUI1 = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/models/InhertEquipModel"), l = t("../../../scripts/models/PackageModel"), p = t("../../../scripts/models/RecastModel"), h = t("../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../scripts/gui/uicomponents/Alert"), u = t("../../../scripts/gui/uicomponents/UIComponent"), g = t("../../../scripts/models/InventoryModel"), f = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "home/selectBox/SelectBoxUI1";
e.toggleBtns = [];
e.startBtn = null;
e.conRichText = null;
e.selectTypeId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = 1; e < 4; e++) {
var o = this.getPathByNode("Bg/Toggle" + e);
this.addButtonListen(o, this, this.onToggleEvent, e - 1);
this.toggleBtns.push(o);
}
this.startBtn = this.getPathByNode("Bg/StartButton");
this.addButtonListen(this.startBtn, this, this.onClickStartEvent);
this.conRichText = this.getPathByNode("Bg/ConRichText");
};
e.prototype.start = function() {
this.conRichText.getComponent(cc.Label).string = "";
this.data && this.costItemData();
};
e.prototype.resetUI = function() {
this.conRichText.getComponent(cc.Label).string = "";
};
e.prototype.costItemData = function() {
var t = a.getText(3406) + ": ";
t += l.PackageModel.getEquipOrItemName(this.data) + " 1/" + this.data.numbers + " ";
var e = r.getItem(this.data.itemId, "item");
t += a.getText([ 33252, 33253, 33254 ][this.selectTypeId]) + " " + 3 * parseInt(e.decomposition) + "/" + h.RoleBaseInfo.getItemNum([ 4252, 4253, 4254 ][this.selectTypeId]);
this.conRichText.getComponent(cc.Label).string = t;
this.toggleBtns[this.selectTypeId].getComponent(cc.Toggle).isChecked = !0;
};
e.prototype.onToggleEvent = function(t) {
var e = t.node.tag1;
if (this.selectTypeId != e) {
this.selectTypeId = e;
this.data && this.costItemData();
}
};
e.prototype.onClickStartEvent = function() {
if (this.data) {
var t = r.getItem(this.data.itemId, "item");
if (t && 1 == t.Type && 1 == t.EquipType) {
var e = [], o = [ 2, this.data.uID, this.data.numbers ];
e.push(o);
var i = g.InventoryModel.checkSaleIsWeaponSkin(e);
i.length > 0 ? d.default.showSaleShopItemListDialog({
callFunc: this.equipRecastCallBackFun.bind(this),
strName: i,
reqData: {
saleArr: e
},
newNameStr: a.getText("6016378")
}) : this.equipRecastCallBackFun();
} else this.equipRecastCallBackFun();
}
};
e.prototype.equipRecastCallBackFun = function() {
var t = this, e = [ "B*", "A*", "S*" ], o = r.getItem(this.data.itemId, "item");
if (3 * parseInt(o.decomposition) > h.RoleBaseInfo.getItemNum([ 4252, 4253, 4254 ][this.selectTypeId])) d.default.show(a.getText(1306)); else {
var i = [ 3, 4, 5 ][this.selectTypeId];
if (i <= this.data.numAttr) d.default.show(a.getText(1345)); else {
var s = a.getText(o.Name) + e[this.selectTypeId];
if (c.InhertEquipModel.allInhertEquips.hasOwnProperty(this.data.uID)) {
var n = r.getItem(c.InhertEquipModel.allInhertEquips[this.data.uID], "item");
s = a.getText(n.Name) + e[this.selectTypeId] + "[" + a.getText(o.name_add) + "]";
}
var u = a.getText("1303").replace(/\[1\]/, l.PackageModel.getEquipOrItemName(this.data));
u = u.replace(/\[2\]/, s);
d.default.show(u, [ {
flag: 0,
name: a.getText("332")
}, {
flag: 1,
name: a.getText("333")
} ], function(e) {
0 == e && p.RecastModel.reqBeginRecast(t.data.uID, i);
});
}
}
};
return n([ f ], e);
}(u.UIComponent);
o.SelectBoxUI1 = m;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/InhertEquipModel": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/PackageModel": void 0,
"../../../scripts/models/RecastModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],