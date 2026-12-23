WarmUpItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b9674Z5AMZLP4xDqDdxC8zC", "WarmUpItem");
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
o.WarmUpItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../scripts/gui/uicomponents/Alert"), l = t("../../../model3/WarmUpModel"), h = t("../../../../scripts/mgrs/BundleMgr"), u = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../../scripts/mgrs/LayerMgr"), g = t("../../../../scripts/models/vos/RoleBaseInfo"), m = t("../../../../scripts/models/InventoryModel"), f = t("../../../../scripts/utils/EqUtils"), y = t("../../../../scripts/models/StoreModel"), v = cc._decorator, _ = v.ccclass, M = v.property, C = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.target = null;
e.reward = null;
e.scoreIcon = null;
e.score = null;
e.pro = null;
e.btn = null;
e.btnLabel = null;
e.btnMask = null;
e.redIcon = null;
e.btnRefresh = null;
e.needNum = 5;
e.notFinish = !0;
e.submitType = 7;
e.goldType = 13;
e.lotteryType = 4;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.target = this.getPathByNode("target").getComponent(cc.Label);
this.reward = this.getPathByNode("reward").getComponent(cc.Label);
this.score = this.getPathByNode("score").getComponent(cc.Label);
this.pro = this.getPathByNode("pro").getComponent(cc.Label);
this.btnLabel = this.getPathByNode("btn/Background/btnLabel").getComponent(cc.Label);
this.addButtonListen(this.btn, this, this.onClick);
this.addButtonListen(this.btnRefresh, this, this.onClickRefresh);
this.cf = c.getItem(this.data.id, "prepare_task");
this.type = this.cf.task_type[0];
9 == this.type || 15 == this.type ? this.needNum = 1 : this.needNum = this.cf.task_type[1];
this.setSpriteFrame(this.node, "ui/warmUp/task_level_" + this.cf.task_level);
this.target.string = a.getText(this.cf.text);
var e = this.cf.reward, o = c.getItem(e[0], "item");
this.reward.string = a.getText(o.Name) + "*" + e[1].toString();
this.notFinish = 0 == this.data.s;
this.refresh();
};
e.prototype.update = function() {
this.setScore();
};
e.prototype.refresh = function() {
this.setPro();
this.setBtn();
this.setBtnRefresh();
};
e.prototype.setPro = function() {
var t = a.getText(6001062);
t = (t = t.replace(/\[1\]/g, this.data.p.toString())).replace(/\[2\]/g, this.needNum.toString());
this.pro.string = t;
};
e.prototype.setScore = function() {
var t = l.WarmUpModel.canGetScore();
this.scoreIcon.active = t;
this.score.node.active = t;
t && (this.score.string = "+" + this.cf.score.toString());
};
e.prototype.onClickRefresh = function() {
var t = this;
h.default.prefabs.load("activeUI/warmUp/WarmUpRefreshUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.getComponent("WarmUpRefreshUI").setMyData(t.data.id, t.node);
u.PopUpMgr.addPopUp(i, d.LayerMgr.popUpLayer);
});
};
e.prototype.onClick = function() {
if (l.WarmUpModel.finishNum >= l.WarmUpModel.totalTime) l.WarmUpModel.canBuyTime > 0 ? l.WarmUpModel.showBuyTimeUI() : p.default.show(a.getText(6001134)); else if (this.notFinish) {
if (this.type == this.submitType) {
l.WarmUpModel.showSubmitUI(this.data.id, this.node);
return;
}
if (this.type == this.goldType) {
l.WarmUpModel.showGoldUI(this.data.id, this.node);
return;
}
if (this.type == this.lotteryType) {
y.StoreModel.openTrickLotteryShop();
return;
}
} else l.WarmUpModel.completeTask(this.data.id, this.node);
};
e.prototype.setBtnRefresh = function() {
this.type == this.goldType ? this.btnRefresh.active = !1 : this.btnRefresh.active = !0;
};
e.prototype.hasEnough = function() {
if (this.type == this.goldType) return g.RoleBaseInfo.gold >= this.needNum;
if (this.type == this.submitType) {
var t = this.cf.task_type[2], e = 0;
if (0 == c.getItem(t, "item").Limit) for (var o = 2; o < this.cf.task_type.length; o++) {
var i = this.cf.task_type[o], s = m.InventoryModel.equipmentDic;
for (var n in s) if (s[n].itemID == i) {
var r = f.EqUtils.equipChangeNormalEq(n, s[n]);
l.WarmUpModel.isEquipCanSubmit(r) && (e += f.EqUtils.equipNum(r.uID));
}
} else for (o = 2; o < this.cf.task_type.length; o++) {
i = this.cf.task_type[o];
e += g.RoleBaseInfo.getItemNum(i);
}
return e >= this.needNum;
}
return !1;
};
e.prototype.setBtn = function() {
var t = 6001064;
if (this.notFinish) if (this.type == this.submitType || this.type == this.goldType) {
t = 6001063;
this.btnMask.active = !1;
this.redIcon.active = this.hasEnough() && l.WarmUpModel.hasCanCompleteTime();
} else if (this.type == this.lotteryType) {
t = 6001236;
this.btnMask.active = !1;
this.redIcon.active = !1;
} else {
t = 6001065;
this.btnMask.active = !0;
this.redIcon.active = !1;
} else {
t = 6001064;
this.btnMask.active = !1;
this.redIcon.active = l.WarmUpModel.hasCanCompleteTime();
}
this.btnLabel.string = a.getText(t);
};
n([ M(cc.Node) ], e.prototype, "scoreIcon", void 0);
n([ M(cc.Node) ], e.prototype, "btn", void 0);
n([ M(cc.Node) ], e.prototype, "btnMask", void 0);
n([ M(cc.Node) ], e.prototype, "redIcon", void 0);
n([ M(cc.Node) ], e.prototype, "btnRefresh", void 0);
return n([ _ ], e);
}(r.UIComponent);
o.WarmUpItem = C;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/models/InventoryModel": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EqUtils": void 0,
"../../../model3/WarmUpModel": "WarmUpModel"
} ],