BombBeastItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "321d8pO8ftK6J+boqzG8766", "BombBeastItem");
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
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../model3/NewYearBombModel"), l = t("../../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../../scripts/gui/uicomponents/Alert"), u = t("../../../../scripts/models/StoreModel"), d = t("../../../../scripts/mgrs/BundleMgr"), g = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), m = cc._decorator.ccclass, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.title = null;
e.reward = null;
e.prg = null;
e.btnTitle = null;
e.btnMask = null;
e.btnTip = null;
e.refreshBtn = null;
e.bg = null;
e.parent = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.title = this.getPathByNode("target").getComponent(cc.Label);
this.reward = this.getPathByNode("reward").getComponent(cc.Label);
this.prg = this.getPathByNode("prg").getComponent(cc.Label);
this.btnTitle = this.getPathByNode("btn/title").getComponent(cc.Label);
this.btnMask = this.getPathByNode("btn/mask");
this.btnTip = this.getPathByNode("btn/tip");
this.refreshBtn = this.getPathByNode("refresh");
this.bg = this.getPathByNode("bg");
var e = this.getPathByNode("btn");
this.addButtonListen(e, this, this.onClickBtn);
this.addButtonListen(this.refreshBtn, this, this.onClickRefresh);
};
e.prototype.refreshView = function(t, e) {
this.data = t;
this.parent = e;
var o = p.NewYearBombModel.getNeedNum(t.id), i = a.getItem(t.id, "nianshou_task"), s = a.getItem(i.task_level, "nianshou_task_level"), n = a.getItem(i.reward[0], "item");
this.setSpriteFrame(this.bg, "ui/warmUp/" + s.pic);
this.prg.string = c.getText(6001062).replace(/\[1\]/g, this.data.p.toString()).replace(/\[2\]/g, o.toString());
this.title.string = c.getText(i.text);
this.reward.string = c.getText(n.Name) + "*" + i.reward[1];
this.btnCh();
};
e.prototype.btnCh = function() {
var t, e = !1, o = !1, i = !0, s = p.NewYearBombModel.getNeedNum(this.data.id), n = a.getItem(this.data.id, "nianshou_task"), r = a.getItem(n.task_level, "nianshou_task_level");
2 == r.type && (i = !1);
if (0 == this.data.s) switch (n.task_type[0]) {
case 4:
t = 6001236;
break;

case 7:
t = 6001063;
for (var h = 0, u = 2; u < n.task_type.length; u++) h += p.NewYearBombModel.getItemOrEquipNum(n.task_type[u]);
o = h >= s && (2 == r.type || this.parent.getCanFinishTimes() > 0);
break;

case 13:
t = 6001063;
i = !1;
o = l.RoleBaseInfo.gold >= s && (2 == r.type || this.parent.getCanFinishTimes() > 0);
break;

case 16:
t = 930;
o = !1;
break;

default:
t = 6001065;
e = !0;
} else if (2 == this.data.s) {
t = 6034;
o = !1;
e = !0;
i = !1;
} else {
t = 6001064;
o = 2 == r.type || this.parent.getCanFinishTimes() > 0;
}
this.btnTitle.string = c.getText(t);
this.btnMask.active = e;
this.btnTip.active = o;
this.refreshBtn.active = i;
};
e.prototype.onClickRefresh = function() {
this.parent.select2Refresh(this.data.idx);
};
e.prototype.onClickBtn = function() {
var t = this, e = a.getItem(this.data.id, "nianshou_task");
if (2 == a.getItem(e.task_level, "nianshou_task_level").type || this.parent.getCanFinishTimes() > 0) {
this.parent.selectItem(this.data.idx);
if (this.data.s) p.NewYearBombModel.reqCompleteTask(this.data.id); else {
var o = a.getItem(this.data.id, "nianshou_task");
switch (o.task_type[0]) {
case 4:
u.StoreModel.openTrickLotteryShop();
break;

case 7:
for (var i = [], s = 2; s < o.task_type.length; s++) i.push(o.task_type[s]);
d.default.prefabs.load("activeUI/warmUp/WarmUpSubmitUI", cc.Prefab, function(e, s) {
var n = cc.instantiate(s);
n.removeComponent("WarmUpSubmitUI");
var r = n.addComponent("SubmitItemUI");
g.PopUpMgr.addPopUp(n);
r.setSubmitData(o.task_type[1], i, t.submitItems.bind(t));
});
break;

case 13:
d.default.prefabs.load("activeUI/warmUp/WarmUpGoldUI", cc.Prefab, function(e, i) {
var s = cc.instantiate(i);
s.removeComponent("WarmUpGoldUI");
var n = s.addComponent("SubmitGoldUI");
g.PopUpMgr.addPopUp(s);
var r = o.task_type[1];
n.setSubmitData(r, c.getText(6001070).replace(/\[1\]/g, "" + r), t.submitGold.bind(t));
});
break;

case 16:
u.StoreModel.reqStoreList({
type: 2,
back: 1
});
}
}
} else h.default.show(c.getText(6013615));
};
e.prototype.submitItems = function(t, e) {
cc.js.isEmptyObject(t) && cc.js.isEmptyObject(e) || p.NewYearBombModel.reqSubmitItem(this.data.id, t, e);
};
e.prototype.submitGold = function() {
p.NewYearBombModel.getNeedNum(this.data.id) <= l.RoleBaseInfo.gold ? p.NewYearBombModel.reqCompleteTask(this.data.id) : u.StoreModel.openChargeList();
};
return n([ m ], e);
}(r.UIComponent);
o.default = f;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../model3/NewYearBombModel": "NewYearBombModel"
} ],