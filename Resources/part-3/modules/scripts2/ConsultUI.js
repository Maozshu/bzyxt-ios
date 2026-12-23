ConsultUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3d38br2eJZOx4GxrlWBei+9", "ConsultUI");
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
o.ConsultUI = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gameconfigs/GlobalData"), l = t("../../../../scripts/core/events/MessageCenter"), p = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../../scripts/models/SkillModel"), d = t("../../../../scripts/models/SkillTable"), u = t("../../../../scripts/models/SkillUpgradeModel"), g = t("../../../../scripts/models/UserModel"), f = t("../../../../scripts/models/vos/RoleBaseInfo"), m = t("../../../../scripts/utils/EvName"), v = t("../../../../scripts/utils/SkillUtils"), y = t("../../../../scripts/gui/uicomponents/Alert"), I = t("../../../../scripts/gui/uicomponents/UIComponent"), b = t("../../../../scripts/mgrs/BundleMgr"), C = t("../../../../scripts/mgrs/LayerMgr"), _ = t("../../../../scripts/gui/guidUI/GuideMgr"), M = cc._decorator.ccclass, B = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "skillsUI/ConsultUI";
e.titleLabel = null;
e.progress = null;
e.progressBar = null;
e.label2 = null;
e.label4 = null;
e.label6 = null;
e.backBtn = null;
e.label7 = null;
e.sview = null;
e.content = null;
e.item = null;
e.topBg = null;
e._itemDataList = [];
e.svList = [];
e.curLastIndex = 0;
e.currentScrollIndex1 = -1;
e._currentSelectItem1 = null;
e._isLearning = !1;
e.perception = null;
e.upgradeID = 0;
e._timeLast = 0;
e._lvUpJustNow = !1;
e.coins = 0;
e.potentials = 0;
e.teacher = 0;
e.type = 0;
e._npcID = 0;
e.skillItem = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
_.GuideMgr.addGuidePage(this);
this.topBg = this.getPathByNode("frame2");
this.titleLabel = this.getPathByNode("frame2/label1");
this.progressBar = this.getPathByNode("frame2/progressBar");
this.progress = this.getPathByNode("frame2/progressBar/bar");
this.label2 = this.getPathByNode("frame2/label2");
this.label4 = this.getPathByNode("frame2/label4");
this.label6 = this.getPathByNode("frame2/label6");
this.label7 = this.getPathByNode("frame1/frame3/scrollview/view/content/label7");
this.backBtn = this.getPathByNode("frame1/button");
this.addButtonListen(this.backBtn, this, this.onClick);
this.sview = this.getPathByNode("frame1/scrollview");
this.content = this.getPathByNode("frame1/scrollview/view/content");
this.item = this.getPathByNode("item");
this.item.removeFromParent(!1);
this.topBg.active = !1;
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(m.EvName.LEARN_SKILL, this.onLearnSkill, this);
l.MessageCenter.on(m.EvName.STOP_LEARNING_SKILL, this.onStopLearnSkill, this);
l.MessageCenter.on(m.EvName.SYNC_UPGRADE_RES, this.onSyncUpgradeRes, this);
l.MessageCenter.on(m.EvName.CONSULT_SELECT_ITEM, this.onConsultSelectItem, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(m.EvName.LEARN_SKILL, this.onLearnSkill, this);
l.MessageCenter.off(m.EvName.STOP_LEARNING_SKILL, this.onStopLearnSkill, this);
l.MessageCenter.off(m.EvName.SYNC_UPGRADE_RES, this.onSyncUpgradeRes, this);
l.MessageCenter.off(m.EvName.CONSULT_SELECT_ITEM, this.onConsultSelectItem, this);
};
e.prototype.start = function() {
this.perception = g.UserModel.entity.perception;
};
e.prototype.onClick = function() {
_.GuideMgr.deleteGuidePage(this.node.name);
p.PopUpMgr.removePopUp(this.node);
};
e.prototype.onConsultSelectItem = function(t, e) {
var o = e.tag;
if (null != this._currentSelectItem1) {
(e = this._itemDataList[this.currentScrollIndex1]).selected = !1;
this._currentSelectItem1.setData(e, this.currentScrollIndex1);
this._currentSelectItem1.start();
}
this.currentScrollIndex1 = o;
this._currentSelectItem1 = this.svList[o].getComponent("ConsultRenderUI");
(e = this._itemDataList[this.currentScrollIndex1]).selected = !0;
this._currentSelectItem1.setData(e, this.currentScrollIndex1);
this._currentSelectItem1.start();
var i = r.getItem(e.id, "skill"), s = d.SkillTable.getQualitySkillCoefficient(i, e.id);
this.label7.getComponent(cc.Label).string = a.getText(i.Description);
this.label7.getComponent(cc.Label)._forceUpdateRenderData();
if (e.lv <= 0 || 3 == i.Type1) this.topBg.active = !1; else if (e.lv >= 1) {
this.topBg.active = !0;
var n = d.SkillTable.getSkillItem(e.id);
if (n) {
this.titleLabel.getComponent(cc.Label).string = a.getText(i.Name);
var c = r.getItem(n.lv, "level"), l = u.SkillUpgradeModel.getLGCost(c.SkillPotential, s, this.perception.getRawValue());
this.setProgress(n.lv, Math.floor(n.pgr), l);
}
}
this.potentials = f.RoleBaseInfo.potentials;
this.coins = f.RoleBaseInfo.coins;
this.label4.getComponent(cc.Label).string = Math.floor(this.coins).toString();
this.label6.getComponent(cc.Label).string = Math.floor(this.potentials).toString();
};
e.prototype.onStopLearnSkill = function(t, e) {
this.setLearning(!1);
(e = this._itemDataList[this.currentScrollIndex1]).isLearning = !1;
this._currentSelectItem1.setData(e, this.currentScrollIndex1);
this._currentSelectItem1.start();
this.sendUpgradeReq(this.upgradeID, this.skillItem);
};
e.prototype.onSyncUpgradeRes = function(t, e) {
if (10 != e) {
this.potentials = f.RoleBaseInfo.potentials;
this.coins = f.RoleBaseInfo.coins;
this.label4.getComponent(cc.Label).string = Math.floor(this.coins).toString();
this.label6.getComponent(cc.Label).string = Math.floor(this.potentials).toString();
var o = this._itemDataList[this.currentScrollIndex1], i = r.getItem(o.id, "skill");
3 == i.Type1 && (this.topBg.active = !1);
d.SkillTable.isSkillLearned(o.id) || y.default.show(a.getText(422).replace(/\[67\]/g, a.getText(i.Name)));
var s = d.SkillTable.getSkillItem(o.id), n = r.getItem(s.lv, "level");
o.lv = s.lv;
var c = d.SkillTable.getQualitySkillCoefficient(i, o.id), l = u.SkillUpgradeModel.getLGCost(n.SkillPotential, c, this.perception.getRawValue());
o.pgr = Math.floor(s.pgr / l * 100);
o.brlv = s.brlv;
1 == o.lv && (this.topBg.active = !1);
this._currentSelectItem1.setData(o, this.currentScrollIndex1);
this._currentSelectItem1.start();
this.setProgress(s.lv, Math.floor(s.pgr), l);
if (7 == e) {
for (var p = -1, h = 0; h < this._itemDataList.length; ++h) if (this._itemDataList[h].id == i.FatherSk) {
p = h;
break;
}
this._itemDataList.splice(p, 1);
this._currentSelectItem1 = null;
this.currentScrollIndex1 = -1;
this.addItem(this._itemDataList);
} else 9 == e && y.default.show(a.getText(423).replace(/\[68\]/, a.getText(i.Name)));
} else y.default.show(a.getText(7036));
for (var g = 0; g < this.svList.length; g++) this.svList[g].getComponent(cc.Button).interactable = !0;
};
e.prototype.LearnSkill = function(t) {
var e = t.id, o = d.SkillTable.getSkillItem(e), i = r.getItem(e, "skill"), s = r.getItem(o.lv, "level"), n = d.SkillTable.getQualitySkillCoefficient(i, t.id), c = u.SkillUpgradeModel.getLGCost(s.SkillPotential, n, this.perception.getRawValue());
if (o.pgr >= c) {
this.upgradeID = e;
this.sendUpgradeReq(e, {
lv: o.lv + 1,
pgr: o.pgr - c,
brlv: o.brlv
});
} else {
this.setLearning(!0);
this.upgradeID = e;
var l = this.skillItem;
t.isLearning = !0;
this._currentSelectItem1.setData(t, this.currentScrollIndex1);
this._currentSelectItem1.start();
this.titleLabel.getComponent(cc.Label).string = a.getText(i.Name);
for (var p = 0; p < this.svList.length; p++) this.svList[p].getComponent(cc.Button).interactable = !1;
o.lv >= 1 && (this.topBg.active = !0);
this.setProgress(o.lv, Math.floor(l.pgr), c);
}
};
e.prototype.onLearnSkill = function(t, e) {
var o = this, i = e.id;
if (h.SkillModel.isSkillReplaced(i)) y.default.show(a.getText(5887)); else {
var s = r.getItem(i, "skill");
if (d.SkillTable.isSkillLearned(i)) {
var n = d.SkillTable.getSkillItem(i);
this.skillItem = {};
this.skillItem.pgr = n.pgr;
this.skillItem.lv = n.lv;
this.skillItem.brlv = n.brlv;
this.checkCanUpgrade(i) && (_.GuideMgr.guideState || 1 == s.Type1 || 3 == s.Type ? this.LearnSkill(e) : b.default.prefabs.load("comUI/PromptUI", cc.Prefab, function(t, i) {
var s = cc.instantiate(i);
p.PopUpMgr.addPopUp(s, C.LayerMgr.topLayer);
var n = s.addComponent("PromptUI"), r = a.getText(7580);
n.setData(r, !0, null, function() {
o.LearnSkill(e);
});
}));
} else {
if (3 == s.Type1) {
var c = {};
if (!v.SkillUtils.checkUsAvb(i, c)) {
for (var l = r.getItem(i, "skill_condition"), u = a.getText(476), g = 0; g < c.failCondition.length; ++g) {
var f = l["Condition" + c.failCondition[g]];
switch (f[0]) {
case 4:
var m = r.getItem(f[1], "skill");
u += "\n";
var I = a.getText(411).replace(/\[1\]/g, a.getText(m.Name));
u += I = I.replace(/\[2\]/g, f[2]);
}
}
y.default.show(u);
return;
}
}
e.lv = 1;
this._currentSelectItem1.setData(e, this.currentScrollIndex1);
this._currentSelectItem1.start();
y.default.show(a.getText(422).replace(/\[67\]/g, a.getText(s.Name)));
this.sendUpgradeReq(i, {
lv: 1,
pgr: 0,
brlv: 1
});
}
}
};
e.prototype.setProgress = function(t, e, o) {
e = Math.floor(e);
var i = Math.floor(o);
this.label2.getComponent(cc.Label).string = a.getText(471) + t + ":[" + e + "/" + i + "]";
var s = e / i, n = this.progressBar.width;
this.progress.width = s * n;
};
e.prototype.sendUpgradeReq = function(t, e) {
var o = r.getItem(t, "skill");
this.titleLabel.getComponent(cc.Label).string = a.getText(o.Name);
this.perception.basicSkillLv = d.SkillTable.getSkillLevel(9);
h.SkillModel.reqChangeSkillLv(t, e.lv, e.pgr, e.brlv, this.teacher, this.type);
};
e.prototype.sufficientResouce = function(t) {
if (this.potentials <= 0) {
y.default.show(a.getText(253));
return !1;
}
if (9 == t) {
var e = this.skillItem, o = r.getItem(e.lv, "level"), i = r.getItem(t, "skill"), s = d.SkillTable.getQualitySkillCoefficient(i, t), n = u.SkillUpgradeModel.getLGCost(o.SkillPotential, s, this.perception.getRawValue());
if (this.coins <= 0 || this.coins < 1 / n * o.SkillMoney) {
y.default.show(a.getText(458));
return !1;
}
}
return !0;
};
e.prototype.checkCanUpgrade = function(t) {
return this.checkLv(t) && this.sufficientResouce(t);
};
e.prototype.setLearning = function(t) {
this._isLearning = t;
this.backBtn.getComponent(cc.Button).interactable = !this._isLearning;
};
e.prototype.isLearning = function() {
return this._isLearning;
};
e.prototype.setNpcID = function(t) {
this._npcID = t;
this.teacher = this._npcID;
for (var e = r.getItem(this._npcID, "master"), o = [], i = 1; ;++i) {
var s = "Skill" + i;
if (!e.hasOwnProperty(s) || !e[s] || e[s].length <= 0) break;
var n = e[s][0], c = r.getItem(n, "skill");
if (!h.SkillModel.isSkillReplaced(n)) {
var l = d.SkillTable.getSkillItem(n), p = l ? r.getItem(l.lv, "level") : null, f = d.SkillTable.getQualitySkillCoefficient(c, n);
p ? o.push({
id: n,
lv: l.lv,
pgr: Math.floor(l.pgr / u.SkillUpgradeModel.getLGCost(p.SkillPotential, f, g.UserModel.entity.perception.getRawValue()) * 100),
selected: !1,
isLearning: !1
}) : o.push({
id: n,
lv: 0,
pgr: 0,
selected: !1,
isLearning: !1
});
}
}
for (i = 1; ;++i) {
s = "BigSkill" + i;
if (!e.hasOwnProperty(s) || !e[s]) break;
n = e[s];
o.push({
id: n,
lv: d.SkillTable.isSkillLearned(n) ? 1 : 0,
pgr: 0,
selected: !1,
isLearning: !1
});
}
this._itemDataList = o;
this.addItem(o);
12 == r.getItem(this._npcID, "npc").Type ? this.label7.getComponent(cc.Label).string = a.getText(457) : this.label7.getComponent(cc.Label).string = a.getText(456);
this.content.children[3];
};
e.prototype.studyData = function(t, e) {
this.type = 1;
this.teacher = t;
this._itemDataList = e;
this.addItem(e);
this.label7.getComponent(cc.Label).string = a.getText(456);
};
e.prototype.checkLv = function(t) {
if (0 == this.type) {
var e = this.skillItem, o = r.getItem(e.lv, "level");
if (e.lv >= c.maxSkillLevel) {
y.default.show(a.getText(590));
return !1;
}
if (9 == t) return !0;
if (1 == o.NeedBreak && e.brlv < e.lv) {
var i = r.getItem(t, "skill");
y.default.show(a.getText(423).replace(/\[68\]/g, a.getText(i.Name)));
return !1;
}
if (e.lv >= 99 && e.lv > d.SkillTable.dic[t].brlv + 10) {
i = r.getItem(t, "skill");
y.default.show(a.getText(423).replace(/\[68\]/g, a.getText(i.Name)));
return !1;
}
if (!d.SkillTable.isBaseSkillID(t) && e.lv >= u.SkillUpgradeModel.getSkillTopLevel(t)) {
if (f = d.SkillTable.getBaseSkillID(t)) {
var s = r.getItem(f, "skill");
y.default.show(a.getText(265).replace(/\[\]/g, a.getText(s.Name)));
}
return !1;
}
for (var n = r.getItem(this._npcID, "master"), l = 0, p = 1; ;++p) {
var g = "Skill" + p;
if (!n.hasOwnProperty(g)) break;
if (n[g][0] == t) {
l = n[g][1];
break;
}
}
if (e.lv >= l) {
y.default.show(a.getText(429));
return !1;
}
return !0;
}
if (h.SkillModel.isSkillReplaced(t)) {
y.default.show(a.getText(5887));
return !1;
}
e = this.skillItem, o = r.getItem(e.lv, "level");
if (e.lv >= c.maxSkillLevel) {
y.default.show(a.getText(590));
return !1;
}
if (1 == o.NeedBreak && e.brlv < e.lv) {
i = r.getItem(t, "skill");
y.default.show(a.getText(423).replace(/\[68\]/g, a.getText(i.Name)));
return !1;
}
if (!d.SkillTable.isBaseSkillID(t) && e.lv >= u.SkillUpgradeModel.getSkillTopLevel(t)) {
var f;
if (f = d.SkillTable.getBaseSkillID(t)) {
s = r.getItem(f, "skill");
y.default.show(a.getText(265).replace(/\[\]/g, a.getText(s.Name)));
}
return !1;
}
return !0;
};
e.prototype.addItem = function(t) {
this.content.removeAllChildren();
for (var e = 0; e < t.length; e++) {
var o = cc.instantiate(this.item);
o.active = !0;
this.content.addChild(o);
o.addComponent("ConsultRenderUI").setData(this._itemDataList[e], e);
this.svList.push(o);
}
};
e.prototype.update = function(t) {
if (this.isLearning()) {
if (this._lvUpJustNow) {
this._timeLast += t;
if (this._timeLast < .7) return;
this._lvUpJustNow = !1;
this._timeLast = 0;
}
var e = this.skillItem, o = r.getItem(e.lv, "level"), i = r.getItem(this.upgradeID, "skill"), s = d.SkillTable.getQualitySkillCoefficient(i, this.upgradeID), n = u.SkillUpgradeModel.getLGCost(o.SkillPotential, s, this.perception.getRawValue());
this._timeLast += t;
var a = n, c = Math.floor(a * this._timeLast);
if (c > 1) {
this._timeLast -= c / a;
if (9 == this.upgradeID) {
e.pgr + c > n && (c = n - e.pgr);
var l = c / n * o.SkillMoney;
this.coins < l && (l = (c = Math.floor(this.coins / o.SkillMoney * n)) / n * o.SkillMoney);
this.potentials < c && (c = this.potentials);
e.pgr += c;
this.potentials -= c;
this.coins -= l;
this.label4.getComponent(cc.Label).string = Math.floor(this.coins).toString();
} else {
this.potentials < c && (c = this.potentials);
e.pgr + c > n && (c = n - e.pgr);
e.pgr += c;
this.potentials -= c;
}
this.label6.getComponent(cc.Label).string = Math.floor(this.potentials).toString();
if (e.pgr >= n) {
e.lv += 1;
e.pgr -= n;
9 == this.upgradeID && (this.perception.basicSkillLv += 1);
(p = this._itemDataList[this.currentScrollIndex1]).lv = e.lv;
o = r.getItem(e.lv, "level");
n = u.SkillUpgradeModel.getLGCost(o.SkillPotential, s, this.perception.getRawValue());
this.setLearning(this.checkLv(this.upgradeID));
if (this.isLearning()) {
this._lvUpJustNow = !0;
this._timeLast = 0;
}
}
this.setProgress(e.lv, Math.floor(e.pgr), n);
var p;
(p = this._itemDataList[this.currentScrollIndex1]).pgr = Math.floor(e.pgr / n * 100);
if (p.id == this.upgradeID) {
this._currentSelectItem1.setData(p, this.currentScrollIndex1);
this._currentSelectItem1.start();
}
this.isLearning() && this.setLearning(this.sufficientResouce(this.upgradeID));
if (!this.isLearning()) {
p.isLearning = !1;
this._currentSelectItem1.setData(p, this.currentScrollIndex1);
this._currentSelectItem1.start();
this.sendUpgradeReq(this.upgradeID, this.skillItem);
}
}
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
_.GuideMgr.deleteGuidePage(this.node.name);
this.item.destroy();
};
return n([ M ], e);
}(I.UIComponent);
o.ConsultUI = B;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/GlobalData": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/guidUI/GuideMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/models/SkillModel": void 0,
"../../../../scripts/models/SkillTable": void 0,
"../../../../scripts/models/SkillUpgradeModel": void 0,
"../../../../scripts/models/UserModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../../scripts/utils/SkillUtils": void 0
} ],