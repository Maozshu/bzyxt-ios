SelectSkillHelper: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "818cc2sGkVKQaRYCjZUKd39", "SelectSkillHelper");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SelectSkillHelper = void 0;
var i = t("../battlesystem/SkillTypes"), n = t("../gameconfigs/CFMgr"), r = t("./UserModel"), a = t("./SkillTable"), s = t("./MarryModel"), l = t("./SkillModel"), c = function() {
function t() {
this.skillDic = {};
this.inheritSkill = {};
this.advancedSkill = {};
this.skillDic = {};
this.inheritSkill = {};
this.advancedSkill = {};
}
t.prototype.parseData = function(t) {
var e = {}, o = [];
for (var i in t) {
var s = parseInt(i), c = n.getItem(s, "skill");
if (3 == c.Type1) {
if (l.SkillModel.isSkillReplaced(s)) continue;
this.skillDic.hasOwnProperty("100") || (this.skillDic[100] = []);
(p = {}).id = s;
p.selected = !1;
if ([ 1921, 1922, 1923, 1993, 1988, 2082, 2124, 2165 ].indexOf(s) >= 0) continue;
this.skillDic[100].push(p);
} else {
var p, h = r.UserModel.entity, u = c.Type;
this.skillDic.hasOwnProperty(u.toString()) || (this.skillDic[u.toString()] = []);
(p = {}).id = s;
p.selected = !1;
p.on = h.getEquippedSkill(u) == s;
p.lv = a.SkillTable.getSkillLevel(s);
p.plus = h.getSkillLvBonus(s);
e[s] && (p.on = !0);
if (l.SkillModel.isSkillReplaced(s)) {
p.on && (e[c.Replace] = !0);
continue;
}
for (var f = a.SkillTable.getKnackUniqueSkills(s), d = 0; d < f.length; d++) {
this.skillDic.hasOwnProperty("100") || (this.skillDic[100] = []);
var g = f[d];
if (g > 0) {
var m = {};
m.id = g;
m.selected = !1;
if ([ 1921, 1922, 1923, 1993, 1988, 2082, 2124, 2165 ].indexOf(s) >= 0) continue;
this.skillDic[100].push(m);
} else o.push(-g);
}
this.skillDic[u].push(p);
}
}
if (this.skillDic[100]) for (d = this.skillDic[100].length - 1; d > 0; d--) o.includes(this.skillDic[100][d].id) && this.skillDic[100].splice(d, 1);
};
t.prototype.parseDataByEquipSkills = function(t, e) {
var o = {};
for (var i in t) {
var s = parseInt(i), c = n.getItem(s, "skill");
if (3 == c.Type1) {
if (l.SkillModel.isSkillReplaced(s)) continue;
this.skillDic.hasOwnProperty("100") || (this.skillDic[100] = []);
(p = {}).id = s;
p.selected = !1;
if ([ 1921, 1922, 1923, 1993, 1988, 2082, 2124, 2165 ].indexOf(s) >= 0) continue;
this.skillDic[100].push(p);
} else {
var p, h = r.UserModel.entity, u = c.Type;
this.skillDic.hasOwnProperty(u.toString()) || (this.skillDic[u.toString()] = []);
(p = {}).id = s;
p.selected = !1;
p.on = e[u] == s;
p.lv = a.SkillTable.getSkillLevel(s);
p.plus = h.getSkillLvBonus(s);
o[s] && (p.on = !0);
if (l.SkillModel.isSkillReplaced(s)) {
p.on && (o[c.Replace] = !0);
continue;
}
this.skillDic[u].push(p);
}
}
};
t.prototype.getAllConvertableSkills = function() {
var t = [], e = a.SkillTable.dic;
for (var o in e) if (!(parseInt(o) <= 0)) {
var r = n.getItem(o, "skill"), s = parseInt(e[o].lv);
(2 == r.Type1 && r.Type >= i.QINGONG && r.Type <= i.HIDDEN_WEAPON || 1 == r.Type1 && r.Type >= i.FIST && r.Type <= i.HIDDEN_WEAPON) && t.push({
id: o,
on: !1,
lv: e[o].lv,
disabled: s <= 1
});
}
for (var c = t.length - 1; c >= 0; --c) {
n.getItem(t[c].id, "skill");
l.SkillModel.isSkillReplaced(t[c].id) && t.splice(c, 1);
}
return t;
};
t.prototype.getAllSwapableSkills = function() {
var t = [], e = a.SkillTable.dic;
for (var o in e) if (!(parseInt(o) <= 0)) {
var r = n.getItem(o, "skill");
(2 == r.Type1 && r.Type >= i.QINGONG && r.Type <= i.HIDDEN_WEAPON || 1 == r.Type1 && r.Type >= i.FIST && r.Type <= i.HIDDEN_WEAPON) && t.push({
id: o,
on: !1,
lv: e[o].lv,
disabled: !1
});
}
for (var s = t.length - 1; s >= 0; --s) l.SkillModel.isSkillReplaced(t[s].id) && t.splice(s, 1);
return t;
};
t.prototype.getDataByType = function(t) {
return this.skillDic.hasOwnProperty(t) ? this.skillDic[t] : [];
};
t.prototype.setDataByTypeLv = function(t, e, o) {
if (this.skillDic.hasOwnProperty(t)) {
for (var i = 0; i < this.skillDic[t].length; i++) {
var n = this.skillDic[t][i];
n.id == e && (n.lv = o[e][0]);
}
return this.skillDic[t];
}
};
t.prototype.setDataByTypeState = function(t, e, o) {
if (this.skillDic.hasOwnProperty(t)) for (var i = 0; i < this.skillDic[t].length; i++) {
var n = this.skillDic[t][i];
n.id == e ? n.on = o : n.on = !1;
}
};
t.prototype.getCanPassSkillData = function(t) {
var e = s.MarryModel.childData.sex, o = r.UserModel.entity;
for (var i in t) {
var c = parseInt(i), p = n.getItem(c, "skill");
if (!l.SkillModel.isSkillReplaced(c) && 2 == p.Type1) {
var h = p.Type;
if (e == p.sex || 3 == p.sex) {
this.inheritSkill.hasOwnProperty(h.toString()) || (this.inheritSkill[h.toString()] = []);
var u = {};
u.id = c;
u.selected = !1;
u.on = !1;
u.lv = a.SkillTable.getSkillLevel(c);
u.plus = o.getSkillLvBonus(c);
0 == p.uniqueskill && a.SkillTable.getSkillQuality(c) < 3 ? parseInt(u.lv) >= 300 && this.inheritSkill[h].push(u) : this.inheritSkill[h].push(u);
}
}
}
};
t.prototype.getInheritSkillType = function(t) {
return this.inheritSkill.hasOwnProperty(t.toString()) ? this.inheritSkill[t.toString()] : [];
};
t.prototype.getAdvancedSkillData = function(t) {
for (var e in t) {
var o = parseInt(e), i = n.getItem(o, "skill");
if (!l.SkillModel.isSkillReplaced(o) && 2 == i.Type1) {
var r = i.Type;
this.advancedSkill.hasOwnProperty(r.toString()) || (this.advancedSkill[r.toString()] = []);
var s = {};
s.id = o;
s.lv = a.SkillTable.getSkillLevel(o);
this.advancedSkill[r].push(s);
}
}
};
t.prototype.getAdvanceSkillType = function(t) {
return this.advancedSkill.hasOwnProperty(t) ? this.advancedSkill[t.toString()] : [];
};
t.prototype.dispose = function() {
this.skillDic = {};
this.inheritSkill = {};
this.advancedSkill = {};
};
return t;
}();
o.SelectSkillHelper = c;
cc._RF.pop();
}, {
"../battlesystem/SkillTypes": "SkillTypes",
"../gameconfigs/CFMgr": "CFMgr",
"./MarryModel": "MarryModel",
"./SkillModel": "SkillModel",
"./SkillTable": "SkillTable",
"./UserModel": "UserModel"
} ],