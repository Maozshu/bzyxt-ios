SkillChooseUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b314cyxwsxNmIhpq6QE+0tH", "SkillChooseUI");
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
o.SkillChooseUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/utils/EvName"), d = t("../../../scripts/models/MarryModel"), u = t("../../../scripts/models/SchoolSquareModel"), g = t("../../../scripts/models/SkillUpgradeModel"), f = t("../../../scripts/utils/MadUtilsTS"), m = cc._decorator.ccclass, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "skillsUI/SkillChooseUI";
e.labelItem = null;
e.labelTitle = null;
e.content = null;
e.btn = null;
e.ItemCell4 = null;
e.textTime = null;
e.dataList = [];
e._itemDataList = [];
e.isPract = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.labelItem = this.getPathByNode("label-item");
this.labelItem.active = !1;
this.labelTitle = this.getPathByNode("label-title");
this.btn = this.getPathByNode("button-+");
this.addButtonListen(this.btn, this, this.onClickAdd);
this.content = this.getPathByNode("scrollview/view/content");
this.ItemCell4 = this.getPathByNode("ItemCell4");
this.ItemCell4.removeFromParent(!1);
this.textTime = this.getPathByNode("LabelItme");
this.textTime.active = !1;
if (2 == g.SkillUpgradeModel.isLiangType) {
this.textTime.active = !0;
var e = Math.floor(u.SchoolSquareModel.surplusTime / 3600), o = Math.floor(u.SchoolSquareModel.surplusTime % 3600 / 60), i = Math.floor(u.SchoolSquareModel.surplusTime % 3600 % 60), s = r.getText(7403).replace(/\[1\]/, 60 * e + o);
s = s.replace(/\[2\]/, i);
this.textTime.getComponent(cc.Label).string = s;
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.ItemCell4.destroy();
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(h.EvName.CLOSE_SKILL_CHOOSE_UI, this.closeSelf, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(h.EvName.CLOSE_SKILL_CHOOSE_UI, this.closeSelf, this);
};
e.prototype.start = function() {
for (var t = 0; t < this.dataList.length; t++) {
var e = this.dataList[t];
e && this._itemDataList.push(e);
}
this._itemDataList = f.MadUtilsTS.getSkillSort(this._itemDataList);
this.showItemUI();
if (0 == this.isPract) {
this.labelItem.active = !1;
this.labelTitle.getComponent(cc.Label).string = r.getText(5071);
} else if (1 == this.isPract) {
this.labelItem.active = !0;
this.labelTitle.getComponent(cc.Label).string = r.getText(5072);
} else if (2 == this.isPract) {
this.labelItem.active = !1;
this.labelTitle.getComponent(cc.Label).string = r.getText(5071);
} else if (3 == this.isPract) {
this.labelItem.active = !1;
this.labelTitle.getComponent(cc.Label).string = r.getText(5080);
} else if (4 == this.isPract) {
this.labelItem.active = !0;
this.labelItem.getComponent(cc.Label).string = this.showBreakType();
}
};
e.prototype.setData = function(t) {
this.data = t;
this.isPract = t.type;
this.dataList = t.datas;
};
e.prototype.onClickAdd = function() {};
e.prototype.showItemUI = function() {
this.load_recode();
};
e.prototype.closeSelf = function() {
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.showBreakType = function() {
var t = d.MarryModel.getMarryNpcId(), e = d.MarryModel.wifeUpdateData.lv, o = a.getItem(t, "propose"), i = 0;
e >= 0 && e < 100 ? i = o.sexsuccess1 : e >= 100 && e < 200 ? i = o.sexsuccess2 : e >= 200 && e < 300 ? i = o.sexsuccess3 : e >= 300 && e < 400 && (i = o.sexsuccess4);
return r.getText("1227") + ":" + i;
};
e.prototype.load_recode = function() {
this.content.getComponent("UISuperLayout").total(this._itemDataList.length);
};
e.prototype.onRefreshEvent = function(t, e) {
if (this._itemDataList[e]) {
t.active = !0;
var o = t.getComponent("ItemCell4");
if (o) {
o.setData(this._itemDataList[e], e, this.isPract);
o.start();
} else (o = t.addComponent("ItemCell4")).setData(this._itemDataList[e], e, this.isPract);
}
};
return n([ m ], e);
}(p.UIComponent);
o.SkillChooseUI = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/SchoolSquareModel": void 0,
"../../../scripts/models/SkillUpgradeModel": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/MadUtilsTS": void 0
} ],