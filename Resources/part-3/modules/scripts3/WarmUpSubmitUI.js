WarmUpSubmitUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a92eaMgg75CnayLhALN4WU0", "WarmUpSubmitUI");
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
o.WarmUpSubmitUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../model3/WarmUpModel"), h = t("../../../../scripts/utils/EqUtils"), u = t("../../../../scripts/core/events/MessageCenter"), d = t("../../../../scripts/utils/EvName"), g = t("../../../../scripts/models/InventoryModel"), m = t("../../../../scripts/utils/MadUtilsTS"), f = cc._decorator, y = f.ccclass, v = f.property, _ = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/warmUp/WarmUpSubmitUI";
e.des = null;
e.scroll1 = null;
e.content1 = null;
e.item1 = null;
e.node2 = null;
e.content2 = null;
e.item2 = null;
e.numLabel = null;
e.btnCancel = null;
e.btnSubmit = null;
e.mask = null;
e.myType = 0;
e.num = 0;
e.taskId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item1.removeFromParent(!1);
this.item2.removeFromParent(!1);
this.des = this.getPathByNode("bg/scrollview/view/content/des").getComponent(cc.RichText);
this.numLabel = this.getPathByNode("bg/num").getComponent(cc.Label);
this.addButtonListen(this.btnCancel, this, this.onClickCancel);
this.addButtonListen(this.btnSubmit, this, this.onClickSubmit);
this.cf = p.getItem(this.taskId, "prepare_task");
l.WarmUpModel.submitNeedNum = this.cf.task_type[1];
this.setType();
if (1 == this.myType) {
this.setItemData1();
this.loadItems1();
} else if (2 == this.myType) {
this.setItemData2();
this.loadItems2();
}
this.setNumLabel();
this.setMask();
};
e.prototype.setMyData = function(t, e) {
this.taskId = t;
this.item = e;
};
e.prototype.onClickSubmit = function() {
if (1 == this.myType) {
for (var t = {}, e = 0; e < this.itemData1.length; e++) if (l.WarmUpModel.submitNums[e] > 0) {
var o = this.itemData1[e];
t[o.uID] ? t[o.uID]++ : t[o.uID] = 1;
}
l.WarmUpModel.submitTask(this.taskId, {}, t, this.item);
} else if (2 == this.myType) {
var i = {};
for (e = 0; e < this.itemData2.length; e++) l.WarmUpModel.submitNums[e] > 0 && (i[this.itemData2[e]] = l.WarmUpModel.submitNums[e]);
l.WarmUpModel.submitTask(this.taskId, i, {}, this.item);
}
c.PopUpMgr.removePopUp(this.node);
};
e.prototype.loadItems2 = function() {
for (var t = 0; t < this.itemData2.length; t++) {
var e = cc.instantiate(this.item2);
l.WarmUpModel.submitNums[t] = 0;
e.getComponent("WarmUpSubmitItem2").setMyData(t, this.itemData2[t]);
this.content2.addChild(e);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item1.destroy();
this.item2.destroy();
};
e.prototype.setMask = function() {
this.mask.active = l.WarmUpModel.getSubmitNum() < l.WarmUpModel.submitNeedNum;
};
e.prototype.setItemData2 = function() {
for (var t = [], e = 2; e < this.cf.task_type.length; e++) {
var o = this.cf.task_type[e];
t.push(o);
}
this.itemData2 = t;
};
e.prototype.onSelectedItem1 = function(t, e) {
this.des.string = h.EqUtils.getEqDes(this.itemData1[e]);
};
e.prototype.onSelectedItem2 = function(t, e) {
var o = p.getItem(this.itemData2[e], "item");
this.des.string = a.getText(o.Description) + g.InventoryModel.getCycleNotRemainDes(o);
};
e.prototype.onChangeNum = function() {
this.setNumLabel();
this.setMask();
};
e.prototype.addEventListeners = function() {
u.MessageCenter.on(d.EvName.WARM_UP_SELECT_ITEM1, this.onSelectedItem1, this);
u.MessageCenter.on(d.EvName.WARM_UP_SELECT_ITEM2, this.onSelectedItem2, this);
u.MessageCenter.on(d.EvName.WARM_UP_CHANGE_NUM, this.onChangeNum, this);
};
e.prototype.removeEventListeners = function() {
u.MessageCenter.off(d.EvName.WARM_UP_SELECT_ITEM1, this.onSelectedItem1, this);
u.MessageCenter.off(d.EvName.WARM_UP_SELECT_ITEM2, this.onSelectedItem2, this);
u.MessageCenter.off(d.EvName.WARM_UP_CHANGE_NUM, this.onChangeNum, this);
};
e.prototype.setItemData1 = function() {
for (var t = [], e = 2; e < this.cf.task_type.length; e++) {
var o = this.cf.task_type[e], i = g.InventoryModel.equipmentDic;
for (var s in i) if (i[s].itemID == o) {
var n = h.EqUtils.equipChangeNormalEq(s, i[s]);
if (l.WarmUpModel.isEquipCanSubmit(n)) for (var r = h.EqUtils.equipNum(n.uID), a = 0; a < r; a++) t.push(m.MadUtilsTS.copyDataToNewData(n));
}
}
this.itemData1 = t;
};
e.prototype.loadItems1 = function() {
for (var t = 0; t < this.itemData1.length; t++) {
var e = cc.instantiate(this.item1);
l.WarmUpModel.submitNums[t] = 0;
e.getComponent("WarmUpSubmitItem1").setMyData(t, this.itemData1[t]);
this.content1.addChild(e);
}
};
e.prototype.onClickCancel = function() {
c.PopUpMgr.removePopUp(this.node);
};
e.prototype.setNumLabel = function() {
var t = a.getText(6001069);
t = (t = t.replace(/\[1\]/g, l.WarmUpModel.getSubmitNum().toString())).replace(/\[2\]/g, l.WarmUpModel.submitNeedNum.toString());
this.numLabel.string = t;
};
e.prototype.setType = function() {
var t = this.cf.task_type[2], e = p.getItem(t, "item");
this.myType = 0 == e.Limit ? 1 : 2;
this.scroll1.active = 1 == this.myType;
this.node2.active = 2 == this.myType;
};
n([ v(cc.Node) ], e.prototype, "scroll1", void 0);
n([ v(cc.Node) ], e.prototype, "content1", void 0);
n([ v(cc.Node) ], e.prototype, "item1", void 0);
n([ v(cc.Node) ], e.prototype, "node2", void 0);
n([ v(cc.Node) ], e.prototype, "content2", void 0);
n([ v(cc.Node) ], e.prototype, "item2", void 0);
n([ v(cc.Node) ], e.prototype, "btnCancel", void 0);
n([ v(cc.Node) ], e.prototype, "btnSubmit", void 0);
n([ v(cc.Node) ], e.prototype, "mask", void 0);
return n([ y ], e);
}(r.UIComponent);
o.WarmUpSubmitUI = _;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/InventoryModel": void 0,
"../../../../scripts/utils/EqUtils": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../../scripts/utils/MadUtilsTS": void 0,
"../../../model3/WarmUpModel": "WarmUpModel"
} ],