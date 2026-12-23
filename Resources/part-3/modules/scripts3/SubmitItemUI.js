SubmitItemUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ec74eDe/YBK27+hFukZhOYb", "SubmitItemUI");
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
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/models/InventoryModel"), h = t("../../../../scripts/utils/EqUtils"), u = t("../../../model3/WarmUpModel"), d = t("../../../../scripts/utils/MadUtilsTS"), g = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/warmUp/WarmUpSubmitUI";
e.des = null;
e.numLabel = null;
e.node2 = null;
e.sv1 = null;
e.content1 = null;
e.content2 = null;
e.item1 = null;
e.item2 = null;
e.mask = null;
e.needItems = null;
e.needNum = 0;
e.curSelectId = -1;
e.callback = null;
e.jsList = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.des = this.getPathByNode("bg/scrollview/view/content/des").getComponent(cc.RichText);
this.numLabel = this.getPathByNode("bg/num").getComponent(cc.Label);
this.node2 = this.getPathByNode("bg/node2");
this.sv1 = this.getPathByNode("bg/scroll1");
this.content1 = this.getPathByNode("bg/scroll1/view/content1");
this.content2 = this.getPathByNode("bg/node2/scroll2/view/content2");
this.item1 = this.getPathByNode("bg/scroll1/view/content1/item1");
this.item2 = this.getPathByNode("bg/node2/scroll2/view/content2/item2");
this.mask = this.getPathByNode("bg/btnSubmit/Background/mask");
this.mask.active = !0;
this.item1.removeFromParent(!1);
this.item2.removeFromParent(!1);
var e = this.getPathByNode("bg/btnSubmit"), o = this.getPathByNode("bg/btnCancel");
this.addButtonListen(e, this, this.onClickBtn, 0);
this.addButtonListen(o, this, this.onClickBtn, 1);
};
e.prototype.start = function() {
this.numLabel.string = p.getText(6001069).replace(/\[1\]/g, "0").replace(/\[2\]/, String(this.needNum));
};
e.prototype.setSubmitData = function(t, e, o) {
this.needNum = t;
this.needItems = e;
this.callback = o;
var i = this.checkType();
this.sv1.active = 0 == i;
this.node2.active = i > 0;
for (var s = 0 == i ? this.item1 : this.item2, n = 0 == i ? this.content1 : this.content2, r = 0 == i ? "SubmitUniqueItemCell" : "SubmitItemCell", a = 0 == i ? "WarmUpSubmitItem1" : "WarmUpSubmitItem2", c = 0 == i ? this.getEquipArr() : e, p = 0; p < c.length; p++) {
var l = cc.instantiate(s);
l.removeComponent(a);
var h = l.addComponent(r);
this.jsList.push(h);
n.addChild(l);
h.setData(p, c[p], this);
}
};
e.prototype.getEquipArr = function() {
for (var t = [], e = 0; e < this.needItems.length; e++) {
var o = this.needItems[e], i = l.InventoryModel.equipmentDic;
for (var s in i) if (i[s].itemID == o) {
var n = h.EqUtils.equipChangeNormalEq(s, i[s]);
if (u.WarmUpModel.isEquipCanSubmit(n)) for (var r = h.EqUtils.equipNum(n.uID), a = 0; a < r; a++) t.push(d.MadUtilsTS.copyDataToNewData(n));
}
}
return t;
};
e.prototype.checkType = function() {
return c.getItem(this.needItems[0], "item").Limit;
};
e.prototype.selectFunc = function(t) {
this.curSelectId >= 0 && this.jsList[this.curSelectId].selectCtrl(!1);
this.curSelectId = t;
this.jsList[t].selectCtrl(!0);
var e = c.getItem(this.needItems[t], "item");
this.des.string = p.getText(e.Description) + l.InventoryModel.getCycleNotRemainDes(e);
};
e.prototype.numChFunc = function(t, e) {
for (var o = 0, i = 0; i < this.jsList.length; i++) o += i == t ? e : this.jsList[i].getNum();
var s = o <= this.needNum;
s || (o -= e);
this.mask.active = o < this.needNum;
this.numLabel.string = p.getText(6001069).replace(/\[1\]/g, String(o)).replace(/\[2\]/, String(this.needNum));
return s;
};
e.prototype.howManyToMax = function(t) {
for (var e = 0, o = 0; o < this.jsList.length; o++) o != t && (e += this.jsList[o].getNum());
return this.needNum - e;
};
e.prototype.checkMask = function() {};
e.prototype.onClickBtn = function(t) {
if (0 == t.node.tag1) {
var e = {}, o = {};
if (0 == this.checkType()) {
for (var i = 0; i < this.jsList.length; i++) if (this.jsList[i].getNum()) {
var s = this.jsList[i].getId();
o[s] ? o[s]++ : o[s] = 1;
}
} else for (i = 0; i < this.jsList.length; i++) {
var n = this.jsList[i].getNum();
n > 0 && (e[this.needItems[i]] = n);
}
this.callback(e, o);
}
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item1.destroy();
this.item2.destroy();
};
return n([ g ], e);
}(a.UIComponent);
o.default = m;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/InventoryModel": void 0,
"../../../../scripts/utils/EqUtils": void 0,
"../../../../scripts/utils/MadUtilsTS": void 0,
"../../../model3/WarmUpModel": "WarmUpModel"
} ],