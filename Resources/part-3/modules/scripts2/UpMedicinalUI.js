UpMedicinalUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f4077S9dORP9IL2K8LQXa9p", "UpMedicinalUI");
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
o.UpMedicinalUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/GlobalData"), l = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/core/events/MessageCenter"), h = t("../../../scripts/utils/EvName"), d = t("../../../scripts/models/SkillTable"), u = t("../../../scripts/models/vos/RoleBaseInfo"), g = t("../../../scripts/models/SkillUpgradeModel"), f = t("../../../scripts/gui/uicomponents/Alert"), m = t("../../../scripts/core/ui/mgrs/PopUpMgr"), v = t("../../../scripts/utils/MadUtilsTS"), y = cc._decorator.ccclass, I = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "itemsUI/ItemForSkill";
e.proTxt = null;
e.skillTxt = null;
e.loadBar = null;
e.itemNameText = null;
e.itemNumTxt = null;
e.itemId = 0;
e.itemNumbers = 0;
e.skillId = 0;
e.potentials = 0;
e.lvUpJustNow = !1;
e.isUpgradeLv = !1;
e.timeLast = 0;
e.btnList = [];
e.curSkillItem = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.skillTxt = this.getPathByNode("skillBg/SkillLabel");
this.proTxt = this.getPathByNode("skillBg/ProgressLabel");
this.loadBar = this.getPathByNode("skillBg/ProgressBar/bar");
this.itemNameText = this.getPathByNode("itemBg/ItemNameLabel");
this.itemNumTxt = this.getPathByNode("itemBg/NumLabel");
var e = this.getPathByNode("skillBg/Button");
this.btnList.push(e);
this.addButtonListen(e, this, this.onSelectCallBack, 0);
var o = this.getPathByNode("itemBg/MaxButton");
this.btnList.push(o);
this.addButtonListen(o, this, this.onSelectCallBack, 1);
var i = this.getPathByNode("itemBg/ConfirmButton");
this.btnList.push(i);
this.addButtonListen(i, this, this.onSelectCallBack, 2);
var s = this.getPathByNode("itemBg/Sub10Button");
this.btnList.push(s);
this.addButtonListen(s, this, this.onSelectCallBack, 3);
var n = this.getPathByNode("itemBg/Sub1Button");
this.btnList.push(n);
this.addButtonListen(n, this, this.onSelectCallBack, 4);
var r = this.getPathByNode("itemBg/Pus1Button");
this.btnList.push(r);
this.addButtonListen(r, this, this.onSelectCallBack, 5);
var a = this.getPathByNode("itemBg/Pus10Button");
this.btnList.push(a);
this.addButtonListen(a, this, this.onSelectCallBack, 6);
};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(h.EvName.SKILL_ITEM_USE_EVENT, this.onUseItemCallBack, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(h.EvName.SKILL_ITEM_USE_EVENT, this.onUseItemCallBack, this);
};
e.prototype.start = function() {
this.skillId = this.data.skId;
this.itemId = this.data.itemId;
var t = d.SkillTable.getSkillItem(this.skillId);
this.curSkillItem = v.MadUtilsTS.copyDataToNewData(t);
this.curSkillItem.brlv = this.curSkillItem._brlv.value;
this.curSkillItem.lv = this.curSkillItem._lv.value;
this.curSkillItem.pgr = this.curSkillItem._pgr.value;
var e = u.RoleBaseInfo.getItemNum(this.itemId);
this.itemNumbers = e > 0 ? 1 : 0;
this.showBaseUIBase();
};
e.prototype.onUseItemCallBack = function() {
this.potentials = this.calculateExp();
this.setAllBtnState(!1);
this.setUpgradeLv(!0);
this.itemNumbers = 0;
this.itemNumTxt.getComponent(cc.Label).string = this.itemNumbers.toString();
};
e.prototype.onSelectCallBack = function(t) {
switch (t.node.tag1) {
case 0:
m.PopUpMgr.removePopUp(this.node);
break;

case 1:
var e = u.RoleBaseInfo.getItemNum(this.itemId);
this.itemNumbers = this.getItemMaxNum(e);
break;

case 2:
this.itemNumbers >= 1 && this.judgeNeedItemFunc();
break;

case 3:
this.itemNumbers >= 10 ? this.itemNumbers -= 10 : this.itemNumbers = 0;
break;

case 4:
this.itemNumbers > 1 ? this.itemNumbers -= 1 : this.itemNumbers = 0;
break;

case 5:
var o = this.itemNumbers + 1;
u.RoleBaseInfo.getItemNum(this.itemId) >= o && (this.itemNumbers = this.getItemMaxNum(o));
break;

case 6:
var i = this.itemNumbers + 10;
u.RoleBaseInfo.getItemNum(this.itemId) >= i && (this.itemNumbers = this.getItemMaxNum(i));
}
this.itemNumTxt.getComponent(cc.Label).string = this.itemNumbers.toString();
};
e.prototype.showBaseUIBase = function() {
this.updateSkillData();
var t = a.getItem(this.itemId, "item");
this.itemNameText.getComponent(cc.Label).string = r.getText(t.Name);
this.itemNumTxt.getComponent(cc.Label).string = this.itemNumbers.toString();
};
e.prototype.updateSkillData = function() {
var t = d.SkillTable.getSkillItem(this.skillId), e = a.getItem(t.lv, "level"), o = a.getItem(this.skillId, "skill"), i = Math.floor(t.pgr), s = d.SkillTable.getQualitySkillCoefficient(o, this.skillId), n = Math.floor(e.SkillPotential * s), c = r.getText(471) + d.SkillTable.getSkillLevel(this.skillId);
this.proTxt.getComponent(cc.Label).string = c + "[" + i + "/" + n + "]";
this.skillTxt.getComponent(cc.Label).string = r.getText(d.SkillTable.getSkillName(this.skillId));
var l = i / n, p = this.getPathByNode("skillBg/ProgressBar").width;
this.loadBar.width = l * p;
};
e.prototype.setAllBtnState = function(t) {
for (var e = 0; e < this.btnList.length; e++) this.btnList[e].getComponent(cc.Button).interactable = t;
};
e.prototype.checkPotentialState = function() {
return !(this.potentials <= 0);
};
e.prototype.getUpgradeLv = function() {
return this.isUpgradeLv;
};
e.prototype.setUpgradeLv = function(t) {
this.isUpgradeLv = t;
};
e.prototype.calculateExp = function() {
for (var t = this.curSkillItem.lv, e = this.curSkillItem.pgr, o = d.SkillTable.getSkillItem(this.skillId), i = o.lv, s = Math.floor(o.pgr), n = t; n < i; n++) s += this.getUpdateMax(n);
return s - e;
};
e.prototype.setProgress = function(t, e) {
var o = r.getText(471) + this.curSkillItem.lv;
this.proTxt.getComponent(cc.Label).string = o + "[" + t + "/" + e + "]";
var i = t / e, s = this.getPathByNode("skillBg/ProgressBar").width;
this.loadBar.width = i * s;
};
e.prototype.getUpdateMax = function(t) {
var e = a.getItem(t, "level"), o = a.getItem(this.skillId, "skill"), i = d.SkillTable.getQualitySkillCoefficient(o, this.skillId), s = Math.floor(e.SkillPotential * i);
return Math.floor(s);
};
e.prototype.judgeNeedItemFunc = function() {
var t = d.SkillTable.getSkillItem(this.skillId);
this.checkSkillState(t.lv, t) && g.SkillUpgradeModel.usedItemUpgradeSkill(this.skillId, this.itemId, this.itemNumbers);
};
e.prototype.judgeIsTipEnought = function(t, e) {
for (var o = !1; t > 0; ) {
var i = a.getItem(this.skillId, "skill"), s = a.getItem(e.lv, "level"), n = d.SkillTable.getQualitySkillCoefficient(i, this.skillId), r = Math.floor(s.SkillPotential * n) - e.pgr;
if (!(t >= r)) {
e.pgr += t;
break;
}
e.lv++;
e.pgr = 0;
t -= r;
if (this.checkSkillPotens(e)) {
o = !0;
break;
}
}
return o;
};
e.prototype.checkSkillPotens = function(t) {
var e = !1;
(t.lv >= c.maxSkillLevel || 1 == a.getItem(t.lv, "level").NeedBreak && t.brlv < t.lv || t.lv >= g.SkillUpgradeModel.getSkillTopLevel(this.skillId)) && (e = !0);
return e;
};
e.prototype.checkSkillState = function(t, e) {
var o = !0, i = "", s = a.getItem(this.skillId, "skill");
if (t >= c.maxSkillLevel) i = r.getText(590); else if (1 == a.getItem(t, "level").NeedBreak && e.brlv < t) i = r.getText(423).replace(/\[68\]/, r.getText(s.Name)); else if (t >= g.SkillUpgradeModel.getSkillTopLevel(this.skillId)) {
var n = d.SkillTable.getBaseSkillID(this.skillId), l = a.getItem(n, "skill");
i = r.getText(265).replace(/\[\]/, r.getText(l.Name));
}
if (i.length) {
f.default.show(i);
o = !1;
}
return o;
};
e.prototype.getItemMaxNum = function(t) {
var e = t, o = a.getItem(this.itemId, "item"), i = d.SkillTable.getSkillItem(this.skillId);
if (!this.checkSkillState(i.lv, i)) return 0;
for (var s = this.itemNumbers; s < t; s++) {
var n = s * parseInt(o.Data1), r = v.MadUtilsTS.copyDataToNewData(i);
r.brlv = r._brlv.value;
r.lv = r._lv.value;
r.pgr = r._pgr.value;
if (this.judgeIsTipEnought(n, r)) {
e = s;
break;
}
}
return e;
};
e.prototype.update = function(t) {
if (this.getUpgradeLv()) {
if (this.lvUpJustNow) {
this.timeLast += t;
if (this.timeLast < .7) return;
this.lvUpJustNow = !1;
this.timeLast = 0;
}
var e = this.curSkillItem, o = this.getUpdateMax(e.lv);
this.timeLast += t;
var i = o, s = Math.floor(i * this.timeLast);
if (s > 1) {
this.timeLast -= s / i;
this.potentials < s && (s = this.potentials);
e.pgr + s > o && (s = o - e.pgr);
e.pgr += s;
this.potentials -= s;
e.needExp += s;
if (e.pgr >= o) {
e.lv += 1;
e.pgr -= o;
o = this.getUpdateMax(e.lv);
this.setUpgradeLv(this.checkPotentialState());
if (this.getUpgradeLv()) {
this.lvUpJustNow = !0;
this.timeLast = 0;
}
} else this.setUpgradeLv(this.checkPotentialState());
this.setProgress(Math.floor(e.pgr), o);
this.getUpgradeLv() || this.setAllBtnState(!0);
}
}
};
return n([ y ], e);
}(l.UIComponent);
o.UpMedicinalUI = I;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/GlobalData": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../../scripts/models/SkillUpgradeModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/MadUtilsTS": void 0
} ],