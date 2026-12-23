SkillKnackModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "fb807gHjcFDIIZh2914Qkn6", "SkillKnackModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SkillKnackModel = void 0;
var i = t("../../scripts/gameconfigs/CFMgr"), s = t("../../scripts/gameconfigs/LangMgr"), n = t("../../scripts/mgrs/StoryDialogMgr"), r = t("../../scripts/core/events/MessageCenter"), a = t("../../scripts/net/HttpConst"), c = t("../../scripts/gui/uicomponents/Alert"), p = t("../../scripts/utils/EvName"), l = t("../../scripts/net/NetMgr"), h = t("../../scripts/models/SkillTable"), u = t("../../scripts/battlesystem/skillsystem/spells/SpellGroup"), d = t("../../scripts/models/InventoryModel"), g = t("../../scripts/models/vos/PlayerInfo"), m = function() {
function t() {
this.maxQuality = 5;
this.KnackObjs = [];
this.QualitySkillMap = {};
}
t.prototype.init = function() {
var t = this;
r.MessageCenter.on(a.HttpConst.RESOLVE_KNACK, this.onResolveKnack, this);
r.MessageCenter.on(a.HttpConst.BATCH_RESOLVE_KNACK, this.onBatchResolveKnack, this);
r.MessageCenter.on(a.HttpConst.CHANGE_SKILL_KNACK, this.onChangeSkillKnack, this);
r.MessageCenter.on(a.HttpConst.SKILL_GRASP, this.onSkillGrasp, this);
r.MessageCenter.on(a.HttpConst.GET_SKILL_GRASP, this.onGetSkillGrasp, this);
r.MessageCenter.on(a.HttpConst.KNACK_CHANGE, function(e, o) {
for (var i in o) {
var s = parseInt(i);
this.setSkillNewName(s, o[i].rare);
t.QualitySkillMap[s] = o[i];
var n = g.playerInfo.entity.getSkill(i);
n.removeAllSpellGroups();
for (var r = o[i].slot, a = 0; a < r.length; ++a) {
var c = new u();
c.id = r[a];
n.addSpellGroup(c);
var p = n.id;
p !== g.playerInfo.entity.attackSkillEquipped && p !== g.playerInfo.entity.neigongSkillID && p !== g.playerInfo.entity.qingongSkillID || (c.enabled = !0);
}
}
}, this);
r.MessageCenter.on(a.HttpConst.KNACKBAG_CHANGE, function(e, o) {
t.checkKnackBagChange(o);
t.KnackObjs = o;
}, this);
};
t.prototype.initData = function(t) {
this.QualitySkillMap = t.skillGrasp;
this.KnackObjs = t.knackBag;
var e = i.getTable("skill"), o = i.getTable("skill_quality");
for (var s in this.QualitySkillMap) if (e.hasOwnProperty(s) && o.hasOwnProperty(s)) {
var n = o[s][this.QualitySkillMap[s].rare].name;
if (0 != n) {
e[s].hasOwnProperty("protoN") || (e[s].protoN = e[s].Name);
e[s].Name = n;
}
}
};
t.prototype.setSkillNewName = function(t, e) {
var o = i.getTable("skill"), s = i.getTable("skill_quality");
if (o.hasOwnProperty(t) && s.hasOwnProperty(t)) {
var n = s[t][e].name;
if (0 != n) {
o[t].hasOwnProperty("protoN") || (o[t].protoN = o[t].Name);
o[t].Name = n;
}
}
};
t.prototype.checkKnackBagChange = function(t) {
for (var e = [], o = 0; o < t.length; o++) {
var s = i.getItem(t[o], "skill_Trick");
this.KnackObjs.indexOf(t[o]) < 0 && h.SkillTable.getSkillItem(s.Trick_use_skill) && e.push(t[o]);
}
d.InventoryModel.signNewItems(e, 2);
};
t.prototype.onResolveKnack = function(t, e) {
1 == e.eRet && e.hasOwnProperty("rewardArray") && n.default.addShowRewardUI1(e.rewardArray, 0, {});
};
t.prototype.onBatchResolveKnack = function(t, e) {
1 == e.eRet && e.hasOwnProperty("rewardArray") && n.default.addShowRewardUI1(e.rewardArray, 0, {});
};
t.prototype.onGetSkillGrasp = function(t, e) {
1 == e.eRet && e.hasOwnProperty("skillGrasp") && this.initData(e.skillGrasp);
};
t.prototype.onChangeSkillKnack = function(t, e) {
if (11 == e.eRet) c.default.show(s.getText(7863)); else if (1 == e.eRet) {
e.hasOwnProperty("knackBag") && (this.KnackObjs = e.knackBag);
if (e.hasOwnProperty("skillGraspData")) for (var o in e.skillGraspData) this.QualitySkillMap[o] = e.skillGraspData[o];
}
var n = e.skillGraspData, a = g.playerInfo.entity;
for (var l in n) {
var h = n[l].slot, d = a.getSkill(l);
if (d) {
d.removeAllSpellGroups();
h.sort(function(t, e) {
var o = i.getItem(t, "skill_Trick");
return 9 === o.type ? -1 : 9 === (o = i.getItem(e, "skill_Trick")).type ? 1 : void 0;
});
for (var m = 0; m < h.length; ++m) {
var f = new u();
f.id = h[m];
d.addSpellGroup(f);
}
a.isSkillEquipped(l) && (d.enabled = !0);
}
}
r.MessageCenter.dispatch(p.EvName.UPDATE_SKILL_GRASP);
};
t.prototype.onSkillGrasp = function(t, e) {
1 == e.eRet || 7 == e.eRet && c.default.show(s.getText(7863));
e.hasOwnProperty("knackBag") && (this.KnackObjs = e.knackBag);
if (e.hasOwnProperty("skillGraspData")) for (var o in e.skillGraspData) this.QualitySkillMap[o] = e.skillGraspData[o];
r.MessageCenter.dispatch(p.EvName.UPDATE_SKILL_GRASP, e);
};
t.prototype.getKnackUniqueSkills = function(t, e) {
var o = this.getSkillKnack(t);
if (o) for (var s = 0; s < o.length; s++) {
var n = i.getItem(o[s], "skill_Trick");
if (9 == n.type && n.skill == t) {
for (var r = 0; r < n.parameterN.length; r++) n.parameterN[r] > 0 && e.push(-n.parameterN[r]);
for (r = 0; r < n.parameterM.length; r++) e.push(n.parameterM[r]);
}
if (93 == n.type && n.skill == t) {
var a = g.playerInfo.entity, c = a.getSkillLv(a.qingongSkillID), p = 0;
for (r = 0; r < n.parameterN.length; r++) c >= n.parameterN[r] && (p = r);
var l = n.parameterM;
l[p] && e.push(l[p]);
}
}
return e;
};
t.prototype.getSkillQuality = function(t) {
t = parseInt(t);
return this.QualitySkillMap.hasOwnProperty(t) ? this.QualitySkillMap[t].rare : 0;
};
t.prototype.getSkillKnack = function(t) {
return this.QualitySkillMap.hasOwnProperty(t) ? this.QualitySkillMap[t].slot : [];
};
t.prototype.changeQualitySkill = function(t) {
for (var e in t) this.QualitySkillMap[e] = t[e];
};
t.prototype.resetKnack = function(t) {
this.KnackObjs = t;
};
t.prototype.getSkillHasKnacks = function(t) {
for (var e = [], o = this.getSkillQuality(t), s = this.getSkillKnack(t), n = 0; n < this.KnackObjs.length; n++) {
var r = i.getItem(this.KnackObjs[n], "skill_Trick"), a = r.Trick_use_skill;
if ((0 == a[0] || a.indexOf(parseInt("" + t)) >= 0 || h.SkillTable.getBaseSkillID(t) == a[0]) && !this.checkDownKnack(r)) {
r.isEquip = s.indexOf(parseInt(this.KnackObjs[n])) >= 0;
r.canEquip = r.Trick_use_quality <= o;
r.isHas = !0;
e.push(r);
}
}
e.sort(function(t, e) {
return t.isHas ? t.canEquip && !e.canEquip ? -1 : t.isEquip && !e.isEquip ? -1 : 1 : e.isHas ? 1 : -1;
});
return e;
};
t.prototype.checkDownKnack = function(t) {
for (var e = 0; e < this.KnackObjs.length; e++) {
var o = i.getItem(this.KnackObjs[e], "skill_Trick");
if (o.Trick_des_group == t.Trick_des_group && t.Trick_quality < o.Trick_quality) return !0;
}
return !1;
};
t.prototype.doResolveKnack = function(t) {
l.NetMgr.http.sendRequest(a.HttpConst.RESOLVE_KNACK, {
knack: t
});
};
t.prototype.doBatchResolveKnack = function(t) {
l.NetMgr.http.sendRequest(a.HttpConst.BATCH_RESOLVE_KNACK, {
knackData: t
});
};
t.prototype.doKnackChange = function(t, e) {
for (var o = this.getSkillKnack(t), i = 0, s = 0; s < e.length; s++) o.indexOf(e[s]) >= 0 && i++;
i != o.length && l.NetMgr.http.sendRequest(a.HttpConst.CHANGE_SKILL_KNACK, {
skillId: t,
knackIds: e
});
};
t.prototype.doSkillGrasp = function(t, e) {
this.checkSkillGraspLevel(t, e) && l.NetMgr.http.sendRequest(a.HttpConst.SKILL_GRASP, {
skillId: t
});
};
t.prototype.getSkillGrasp = function() {
l.NetMgr.http.sendRequest(a.HttpConst.GET_SKILL_GRASP, null);
};
t.prototype.checkSkillGraspLevel = function(t, e) {
var o = this.getNextQualityId(t, e), n = i.getItem(o, "skill_quality_level").basics_level, r = h.SkillTable.getBaseSkillID(t), a = h.SkillTable.getSkillLevel(r);
if (a < n) {
c.default.show(s.getText(8113).replace(/\[1\]/, n));
return !1;
}
if ((a = h.SkillTable.getSkillLevel(t)) < n) {
c.default.show(s.getText(8103).replace(/\[1\]/, n));
return !1;
}
return !0;
};
t.prototype.getSkillGraspNum = function(t, e) {
var o = i.getItem(t, "skill"), s = i.getItem(t, "skill_quality");
return e > 0 && e == o.ed_quality ? 0 : s[this.getNextQualityId(t, e)].item_value;
};
t.prototype.getNextQualityId = function(t, e) {
var o = i.getItem(t, "skill");
if (o && 0 == e) return o.op_quality;
e++;
o && e > o.ed_quality && (e = o.ed_quality);
return e;
};
t.prototype.isOpenKnack = function(t, e) {
void 0 === e && (e = 0);
var o = i.getItem(t, "skill");
if (3 == o.Type1) return !1;
var n = i.getItem(t, "skill_quality");
if (h.SkillTable.isSkillLearned(o.Replace)) {
0 == e && c.default.show(s.getText(8105));
return !1;
}
if (!n) {
0 == e && c.default.show(s.getText(8112));
return !1;
}
return !0;
};
t.prototype.isShowKnack = function(t) {
return this.KnackObjs.indexOf(parseInt(t)) >= 0;
};
t.prototype.isCanEquipKnack = function(t, e) {
if (!this.isShowKnack(t)) return !1;
var o = i.getItem(t, "skill_Trick");
return !!(o && o.Trick_use_quality <= e);
};
t.prototype.getKnackQuality = function(t) {
return i.getItem(t, "skill_Trick").Trick_quality;
};
t.prototype.getQualitySkillCoefficient = function(t, e) {
var o = this.getQualitySkill(t, e);
return o ? o.Coefficient : 0;
};
t.prototype.getSkillDescription = function(t, e, o) {
void 0 === o && (o = !1);
var n = "";
if (0 == e) for (var r = i.getItem(t, "skill"), a = s.getText(r.Description).split("\n")[1].split(","), c = 0; c < a.length; c++) n += a[c].replace(/\s/g, "") + "\r\n"; else {
var p = this.getQualitySkill(t, e);
for (a = s.getText(p.skill_quality_des).split(","), c = 0; c < a.length; c++) n += o ? a[c].split("】")[0] + "】 ???\r\n" : a[c] + "\r\n";
}
return n;
};
t.prototype.getQualitySkill = function(t, e) {
var o = i.getTable("skill_quality");
return o[t] && o[t][e] ? o[t][e] : null;
};
t.prototype.getQualityColor = function(t) {
return i.getItem(t, "trick_color").color;
};
t.prototype.getAttriName = function(t) {
return [ 6000178, 6000179, 6000180, 6000181, 6000182, 6000183, 6000184, 6000185, 6000186, 6000187, 6000188, 6000189, 6000190 ][t];
};
t.prototype.checkAttriNumber = function(t) {
return [ "6000191", "6000192", "6000193", "6000194", "6000195", "6000196", "6000288" ].indexOf(t) >= 0;
};
t.prototype.getQualityName = function(t) {
return [ 8106, 8107, 8108, 8109, 8110, 8111 ][t];
};
t.prototype.getKnackQualityName = function(t) {
return [ 0, 8134, 8135, 8136, 8137, 8138 ][t];
};
t.prototype.isHasKnack = function(t) {
return this.KnackObjs.includes(t);
};
t.prototype.isHasHigherKnack = function(t) {
var e = i.getItem(t, "skill_Trick"), o = i.getTable("skill_Trick");
for (var s in o) {
var n = o[s];
if (n.Trick_des_group == e.Trick_des_group && n.Trick_quality > e.Trick_quality && this.isHasKnack(parseInt(s))) return !0;
}
return !1;
};
t.prototype.isHasKnackOrHigher = function(t) {
return this.isHasKnack(t) || this.isHasHigherKnack(t);
};
t.prototype.destroy = function() {
var t = i.getTable("skill");
for (var e in this.QualitySkillMap) t.hasOwnProperty(e) & t.hasOwnProperty("protoN") && (t[e].Name = t[e].protoN);
};
return t;
}();
o.SkillKnackModel = new m();
cc._RF.pop();
}, {
"../../scripts/battlesystem/skillsystem/spells/SpellGroup": void 0,
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/models/InventoryModel": void 0,
"../../scripts/models/SkillTable": void 0,
"../../scripts/models/vos/PlayerInfo": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0
} ],