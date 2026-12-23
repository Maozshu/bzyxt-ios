SkillChooseUI2: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0b6e67tXSVEu5Mdey/fvnsg", "SkillChooseUI2");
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
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/models/SkillUpgradeModel"), l = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/gui/uicomponents/Alert"), h = t("../../../scripts/core/events/MessageCenter"), d = t("../../../scripts/utils/EvName"), u = t("../../../scripts/core/ui/mgrs/PopUpMgr"), g = t("../../../scripts/models/MarryModel"), f = t("../../../scripts/utils/MadUtilsTS"), m = cc._decorator.ccclass, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "skillsUI/SkillChooseUI2";
e.content = null;
e.arrBtn = null;
e.goldBtn = null;
e.reqAllBtn = null;
e.backBtn = null;
e.itemTemplate = null;
e.tip = null;
e.tip1 = null;
e.sList = [];
e.isCouple = !1;
e.index = 0;
e.isPract = 0;
e.goldState = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.content = this.getPathByNode("scrollview/view/content");
this.itemTemplate = this.getPathByNode("ItemCell4");
this.arrBtn = this.getPathByNode("queueBtn");
this.addButtonListen(this.arrBtn, this, this.onClickArr);
this.goldBtn = this.getPathByNode("goldBtn");
this.addButtonListen(this.goldBtn, this, this.goldChangePage);
this.reqAllBtn = this.getPathByNode("reqAllBtn");
this.reqAllBtn.active = !1;
this.addButtonListen(this.reqAllBtn, this, this.onClickEvent, 1);
this.backBtn = this.getPathByNode("backBtn");
this.backBtn.active = !1;
this.addButtonListen(this.backBtn, this, this.onClickEvent, 2);
this.tip = this.getPathByNode("tip").getComponent(cc.Label);
this.tip.string = r.getText(7482).replace(/\[1\]/, a.getConstByID(297));
this.tip1 = this.getPathByNode("LabelItme");
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(d.EvName.CLOSE_SKILL_CHOOSE_UI, this.closeSelf, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(d.EvName.CLOSE_SKILL_CHOOSE_UI, this.closeSelf, this);
};
e.prototype.closeSelf = function() {
u.PopUpMgr.removePopUp(this.node);
};
e.prototype.setData = function(t) {
this.isCouple = 4 == t.type;
this.isPract = t.type;
this.data = t.datas;
this.data = f.MadUtilsTS.getSkillSort(this.data);
this.loadItems();
};
e.prototype.start = function() {
if (this.isCouple) {
this.tip1.active = !0;
var t = g.MarryModel.getMarryNpcId(), e = g.MarryModel.wifeUpdateData.lv, o = a.getItem(t, "propose"), i = 0;
e >= 0 && e < 100 ? i = o.sexsuccess1 : e >= 100 && e < 200 ? i = o.sexsuccess2 : e >= 200 && e < 300 ? i = o.sexsuccess3 : e >= 300 && e < 400 && (i = o.sexsuccess4);
this.tip1.getComponent(cc.Label).string = r.getText("1227") + ":" + i;
}
};
e.prototype.loadItems = function() {
this.index = 0;
this.sList = [];
};
e.prototype.onClickEvent = function(t) {
var e = t.target.tag1;
if (2 == e) this.goldChangePage(); else if (1 == e) {
for (var o = [], i = 0; i < this.data.length; i++) this.data[i].selected && o.push(this.data[i].id);
c.SkillUpgradeModel.reqBatchBreak(o, this.isCouple);
}
};
e.prototype.update = function() {
if (this.index < this.data.length) {
var t = cc.instantiate(this.itemTemplate);
t.active = !0;
var e = t.addComponent("ItemCell4");
e.setData(this.data[this.index], this.index, this.isPract, this.onSelected.bind(this));
this.content.addChild(t);
this.sList.push(e);
this.index++;
}
};
e.prototype.onClickArr = function() {
var t = this.isCouple ? 2 : 1;
c.SkillUpgradeModel.startBreakQueue(!1, t);
};
e.prototype.goldChangePage = function(t) {
void 0 === t && (t = null);
this.goldState = !this.goldState;
for (var e = 0; e < this.sList.length; e++) this.sList[e].changeToToggle(this.goldState);
this.tip1.active = !this.goldState && this.isCouple;
this.reqAllBtn.active = this.goldState;
this.backBtn.active = this.goldState;
this.tip.node.active = this.goldState;
};
e.prototype.onSelected = function(t) {
for (var e = 0, o = a.getConstByID(297), i = 0; i < this.data.length; i++) this.data[i].selected && e++;
var s = !1;
if (e < o || this.data[t].selected) this.data[t].selected = !this.data[t].selected; else {
p.default.show(r.getText(7492));
s = !0;
}
return s;
};
return n([ m ], e);
}(l.UIComponent);
o.default = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/SkillUpgradeModel": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/MadUtilsTS": void 0
} ],