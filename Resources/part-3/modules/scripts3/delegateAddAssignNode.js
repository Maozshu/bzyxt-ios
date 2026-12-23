delegateAddAssignNode: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "60ed6tsZABAxq/Nkp0WTyg+", "delegateAddAssignNode");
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
o.delegateAddAssignNode = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/mgrs/LayerMgr"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../scripts/mgrs/BundleMgr"), u = t("../../../scripts/gui/uicomponents/Alert"), d = t("../../../scripts/mgrs/TimeMgr"), g = t("../../../scripts/models/SkillTable"), m = cc._decorator, f = m.ccclass, y = (m.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.titleName = null;
e.titleCost = null;
e.titleBtn = null;
e.titleTime = null;
e.buyLimitNum = 0;
e.noticeTitleNum = 0;
e.dueTime = 0;
e.dispatchType = 0;
e.curNum = 0;
e.gotNum = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.titleName = this.getPathByNode("task").getComponent(cc.Label);
this.titleCost = this.getPathByNode("price/num").getComponent(cc.Label);
this.titleBtn = this.getPathByNode("addBtn");
this.titleTime = this.getPathByNode("price/time").getComponent(cc.Label);
this.addButtonListen(this.titleBtn, this, this.onClickTitleBtn);
};
e.prototype.setData = function(t, e, o, i, s) {
void 0 === i && (i = null);
this.data = t;
this.buyLimitNum = e;
this.dueTime = o;
this.noticeTitleNum = i;
this.dispatchType = s;
this.updateShow();
};
e.prototype.setData3 = function(t, e, o, i, s) {
this.data = t;
this.gotNum = e;
this.curNum = o;
this.buyLimitNum = o + i;
this.dispatchType = s;
this.updateShow();
};
e.prototype.updateShow = function() {
var t = c.getItem(this.data[1], "AutoDailyTask");
this.titleCost.string = t.cost;
this.titleName.string = 3 == this.data[0] ? a.getText("trname" + this.data[2]) : a.getText(t.des);
var e = d.TimeMgr.getSTimestamp();
if (3 == this.data[0]) {
this.titleCost.node.active = !1;
this.titleTime.string = this.gotNum + a.getText(6000401);
} else {
var o = " ";
this.dueTime && this.dueTime > e ? this.dueTime > e && (o = " ") : o = "/";
var i = this.noticeTitleNum ? this.noticeTitleNum : "", s = this.noticeTitleNum ? a.getText("6000401") : a.getText("6000379");
if (2 == this.dispatchType) {
i = 14;
s = a.getText("6000401");
}
this.dueTime && e < this.dueTime && (this.titleCost.node.active = !1);
this.titleTime.string = o + i + s;
}
};
e.prototype.onClickTitleBtn = function() {
var t = this, e = c.getItem(this.data[0], "AutoDailyTask").level, o = a.getText("6000332").replace(/\[1\]/, e);
g.SkillTable.getMyRoleArtLv() < e ? u.default.show(o) : 3 == this.data[0] ? cc.assetManager.getBundle("delegateBundle").load("prefabs/DelegateChooseMapUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o), s = i.addComponent("DelegateChooseMapUI");
l.PopUpMgr.addPopUp(i, void 0, void 0, !0);
s.setData(t.data[0], t.data[1], t.data[2], t.buyLimitNum, t.curNum);
}) : h.default.prefabs.load("comUI/tanchuang/ChooseItemYuanbaoUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
l.PopUpMgr.addPopUp(i, p.LayerMgr.popUpLayer, 1, !0);
i.addComponent("delegateChooseItem").setData(t.data, t.buyLimitNum, t.dueTime);
});
};
return n([ f ], e);
}(r.UIComponent));
o.delegateAddAssignNode = y;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/SkillTable": void 0
} ],