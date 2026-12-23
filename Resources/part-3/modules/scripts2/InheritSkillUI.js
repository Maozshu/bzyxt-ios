InheritSkillUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f70efc0aRlOcYUoKEHDYqm1", "InheritSkillUI");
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
o.InheritSkillUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/gui/uicomponents/Alert"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../scripts/mgrs/BundleMgr"), d = t("../../../scripts/mgrs/LayerMgr"), u = t("../../../scripts/models/RebirthModel"), g = t("../../../scripts/models/SelectSkillHelper"), f = t("../../../scripts/models/SkillTable"), m = t("../../../scripts/core/events/MessageCenter"), v = t("../../../scripts/utils/EvName"), y = t("../../../scripts/models/RoleOtherInfo"), I = t("../../../scripts/models/JinmaiModel"), b = cc._decorator, C = b.ccclass, _ = b.property, M = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.labelTitle = null;
t.realTxt = null;
t.content = null;
t.itemTemplate = null;
t.txtTitle = null;
t.skillAy = [];
t.selectBaseSkill = 1;
t.selectedType = "";
t.lastSelectedIndex = -1;
t.list = [];
t.sList = [];
t.skillHelper = null;
t.lockState = !1;
t.prefabName = "marrySystem/rollUI";
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
this.itemTemplate.removeFromParent(!1);
this.getPathByNode("Frame/LeftNode/toggleContainer/toggle8").active = this.judgeReBirthState();
};
o.prototype.judgeReBirthState = function() {
return !(f.SkillTable.getMyRoleArtLv() >= y.RoleOtherInfo.reBirthTime * c.getConstByID("85") + 300 && y.RoleOtherInfo.reBirthTime >= 3);
};
o.prototype.onDestroy = function() {
e.prototype.onDestroy.call(this);
this.itemTemplate.destroy();
};
o.prototype.start = function() {
this.initData();
this.skillProduceSum();
this.onChangeType(null, "0");
var t = this.getCurMaxBaseSkill(), e = c.getItem(t.id, "skill"), o = c.getSkillLvData(t.lv), i = a.getText(1390) + ":" + a.getText(e.Name) + "     " + a.getText(o.SkillEvaluate);
this.txtTitle.string = i;
this.labelTitle.string = a.getText(1346).replace(/\[1\]/, (y.RoleOtherInfo.reBirthTime + 2).toString()).replace(/\[2\]/, 0);
};
o.prototype.skillProduceSum = function() {
for (var t = [ 2, 4, 5, 6, 7, 8, 9 ], e = 0, o = 0; o < t.length; o++) e += this.calculationSkillValue(t[o]);
this.realTxt.string = a.getText(1347) + Math.floor(e).toString();
};
o.prototype.calculationSkillValue = function(t) {
var e = 0, o = [], i = this.skillHelper.getAdvanceSkillType(t), s = c.getItem(4005, "acupoint").effect, n = I.JinmaiModel.getAcptLv(4005);
0 != n && s[n];
for (var r = 0; r < i.length; r++) {
var a = c.getItem(i[r].id, "skill"), l = u.RebirthModel.calutePowerLevelNum(i[r].id), p = c.getSkillLvData(l), h = f.SkillTable.getQualitySkillCoefficient(a, i[r].id), d = parseInt(p.zhenyuan) * h;
o.push(d);
}
o.length && o.sort(function(t, e) {
return t - e;
});
if (o.length > 0) {
e += o[o.length - 1];
for (var g = 0; g < o.length - 1; g++) e += .5 * o[g];
}
return e;
};
o.prototype.addEventListeners = function() {
m.MessageCenter.on(v.EvName.SELECT_INHERIT_SKILL, this.onSelectInheritSkill, this);
};
o.prototype.removeEventListeners = function() {
m.MessageCenter.off(v.EvName.SELECT_INHERIT_SKILL, this.onSelectInheritSkill, this);
};
o.prototype.onSelectInheritSkill = function(t, e) {
var o = this.list[e], i = !o.on, s = y.RoleOtherInfo.reBirthTime + 2;
if (i && this.isHasSchoolingSkill(o.id) && this.skillAy.length >= s) l.default.show(a.getText(1380).replace(/\[1\]/, s.toString())); else {
o.on ? o.on = !1 : o.on = !0;
this.setSkillState(o);
this.sList[e].setData(o);
}
};
o.prototype.setSkillState = function(t) {
if (1 == t.on) this.skillAy.push(t.id); else for (var e = 0; e < this.skillAy.length; e++) if (t.id == this.skillAy[e]) {
this.skillAy.splice(e, 1);
break;
}
this.labelTitle.string = a.getText(1346).replace(/\[1\]/, (y.RoleOtherInfo.reBirthTime + 2).toString()).replace(/\[2\]/, this.skillAy.length);
};
o.prototype.isHasSchoolingSkill = function(t) {
for (var e = !1, o = 0; o < this.skillAy.length; o++) {
var i = c.getItem(this.skillAy[o], "skill"), s = f.SkillTable.getSkillQuality(this.skillAy[o]);
if (0 == i.uniqueskill && s < 3) {
e = !0;
break;
}
}
if (!e) {
var n = c.getItem(t, "skill");
s = f.SkillTable.getSkillQuality(t);
n && 0 == n.uniqueskill && s < 3 && (e = !0);
}
return e;
};
o.prototype.onCheckBoxClick = function(t, e) {
var o = parseInt(e);
this.selectBaseSkill != o && (this.selectBaseSkill = o);
};
o.prototype.onChangeType = function(t, e) {
var o = "-1";
switch (parseInt(e)) {
case 1:
o = "5";
break;

case 2:
o = "7";
break;

case 3:
o = "6";
break;

case 4:
o = "8";
break;

case 5:
o = "9";
break;

case 6:
o = "2";
break;

case 7:
o = "3";
break;

case 8:
o = "1";
break;

case 9:
o = "100";
break;

default:
o = "4";
}
if (o != this.selectedType) {
this.content.removeAllChildren();
"-1" != this.selectedType && -1 != this.lastSelectedIndex && (this.list[this.lastSelectedIndex].selected = !1);
this.selectedType = o;
this.list = this.skillHelper.getInheritSkillType(this.selectedType);
this.sList = [];
for (var i = 0; i < this.list.length; i++) {
var s = cc.instantiate(this.itemTemplate), n = s.getComponent("InheritSkillItem");
this.sList.push(n);
n.setData(this.list[i], i + 1);
this.content.addChild(s);
}
this.lastSelectedIndex = -1;
}
};
o.prototype.initData = function() {
this.skillHelper = new g.SelectSkillHelper();
this.skillHelper.getCanPassSkillData(f.SkillTable.dic);
this.skillHelper.getAdvancedSkillData(f.SkillTable.dic);
};
o.prototype.judgeAdventureSkill = function() {
for (var t = [ 2, 4, 5, 6, 7, 8, 9 ], e = [], o = [], i = 0; i < t.length; i++) e = e.concat(this.skillHelper.getAdvanceSkillType(t[i]));
for (var s = 0; s < e.length; s++) u.RebirthModel.judgePowerValue(e[s].id) && o.push(e[s].id);
return o;
};
o.prototype.startBirthChild = function() {
var e = this, o = 1614;
f.SkillTable.checkIsSkillState(this.skillAy, this.judgeReBirthState()) && (o = 2138);
Promise.resolve().then(function() {
return t("../../../scripts3/mgrs3/DelegateMgr");
}).then(function(t) {
t.DelegateMgr.isWorking ? l.default.show(a.getText("6000320")) : l.default.show(a.getText(o), [ {
flag: 0,
name: a.getText("332")
}, {
flag: 1,
name: a.getText("333")
} ], function(t) {
if (0 == t) {
p.PopUpMgr.removePopUp(e.node);
u.RebirthModel.reqStartCycle(e.skillAy, e.selectBaseSkill);
}
});
});
};
o.prototype.rebirthCallBackEvent = function() {
var t = this, e = this.judgeAdventureSkill();
if (e.length > 0) {
var o = "";
for (var i in e) {
var s = c.getItem(e[i], "skill");
o += a.getText(s.Name) + "\n";
}
h.default.prefabs.load("comUI/PromptUI", cc.Prefab, function(e, i) {
var s = cc.instantiate(i), n = a.getText(4560);
p.PopUpMgr.addPopUp(s, d.LayerMgr.popUpLayer);
s.addComponent("PromptUI").setData(n, !0, null, t.startBirthChild.bind(t), o);
});
} else this.startBirthChild();
};
o.prototype.getCurMaxBaseSkill = function() {
for (var t = [ 1, 2, 3, 4, 5, 6 ], e = {
id: 1,
lv: f.SkillTable.getSkillLevel(1)
}, o = 0; o < t.length; o++) {
var i = f.SkillTable.getSkillLevel(t[o]);
if (e.lv < i) {
e.id = t[o];
e.lv = i;
}
}
return e;
};
o.prototype.onTipBtn = function() {
if (!this.lockState) {
this.lockState = !0;
var t = this, e = setTimeout(function() {
clearTimeout(e);
t.lockState = !1;
}, 500);
}
l.default.show(a.getText(2117));
};
o.prototype.onBackBtn = function() {
p.PopUpMgr.removePopUp(this.node);
};
n([ _(cc.Label) ], o.prototype, "labelTitle", void 0);
n([ _(cc.Label) ], o.prototype, "realTxt", void 0);
n([ _(cc.Node) ], o.prototype, "content", void 0);
n([ _(cc.Node) ], o.prototype, "itemTemplate", void 0);
n([ _(cc.Label) ], o.prototype, "txtTitle", void 0);
return n([ C ], o);
}(r.UIComponent);
o.InheritSkillUI = M;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/JinmaiModel": void 0,
"../../../scripts/models/RebirthModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SelectSkillHelper": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts3/mgrs3/DelegateMgr": void 0
} ],