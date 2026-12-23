NewSSHelper: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d6db1N/rUxBaqluIvnPUP3I", "NewSSHelper");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.NewSSHelper = void 0;
var i = t("../../scripts/gameconfigs/CFMgr"), s = t("../../scripts/models/SkillModel"), n = t("./vos/RogueRoleInfo"), r = function() {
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
for (var r in t) {
var a = parseInt(r), c = i.getItem(a, "skill");
if (3 == c.Type1) {
this.skillDic.hasOwnProperty("100") || (this.skillDic[100] = []);
(p = {}).id = a;
p.selected = !1;
if ([ 1921, 1922, 1923, 1993, 1988, 2082, 2124, 2165 ].indexOf(a) >= 0) continue;
this.skillDic[100].push(p);
} else if (c.Type1 > 3) {
this.skillDic.hasOwnProperty("10") || (this.skillDic[10] = []);
(p = {}).id = a;
p.selected = !1;
this.skillDic[10].push(p);
} else {
var p, l = n.RogueRoleInfo.entity, h = c.Type;
this.skillDic.hasOwnProperty(h.toString()) || (this.skillDic[h.toString()] = []);
(p = {}).id = a;
p.selected = !1;
p.on = l.getEquippedSkill(h) == a;
p.lv = n.RogueRoleInfo.getSkillLevel(a);
p.plus = l.getSkillLvBonus(a);
e[a] && (p.on = !0);
if (s.SkillModel.isSkillReplaced(a)) {
p.on && (e[c.Replace] = !0);
continue;
}
for (var u = n.RogueRoleInfo.getKnackUniqueSkills(a), d = 0; d < u.length; d++) {
this.skillDic.hasOwnProperty("100") || (this.skillDic[100] = []);
var g = u[d];
if (g > 0) {
var m = {};
m.id = g;
m.selected = !1;
if ([ 1921, 1922, , 1993, 1988, 2082, 2124, 2165 ].indexOf(a) >= 0) continue;
this.skillDic[100].push(m);
} else o.push(-g);
}
this.skillDic[h].push(p);
}
}
if (this.skillDic[100]) for (d = this.skillDic[100].length - 1; d > 0; d--) o.includes(this.skillDic[100][d].id) && this.skillDic[100].splice(d, 1);
};
t.prototype.parseDataByEquipSkills = function(t, e) {
var o = {};
for (var r in t) {
var a = parseInt(r), c = i.getItem(a, "skill");
if (3 == c.Type1) {
if (s.SkillModel.isSkillReplaced(a)) continue;
this.skillDic.hasOwnProperty("100") || (this.skillDic[100] = []);
(p = {}).id = a;
p.selected = !1;
if ([ 1921, 1922, 1923, 1993, 1988, 2082, 2124, 2165 ].indexOf(a) >= 0) continue;
this.skillDic[100].push(p);
} else {
var p, l = n.RogueRoleInfo.entity, h = c.Type;
this.skillDic.hasOwnProperty(h.toString()) || (this.skillDic[h.toString()] = []);
(p = {}).id = a;
p.selected = !1;
p.on = e[h] == a;
p.lv = n.RogueRoleInfo.getSkillLevel(a);
p.plus = l.getSkillLvBonus(a);
o[a] && (p.on = !0);
if (s.SkillModel.isSkillReplaced(a)) {
p.on && (o[c.Replace] = !0);
continue;
}
this.skillDic[h].push(p);
}
}
};
t.prototype.getDataByType = function(t) {
return this.skillDic.hasOwnProperty(t) ? this.skillDic[t] : [];
};
t.prototype.setDataByTypeState = function(t, e, o) {
if (this.skillDic.hasOwnProperty(t)) for (var i = 0; i < this.skillDic[t].length; i++) {
var s = this.skillDic[t][i];
s.id == e ? s.on = o : s.on = !1;
}
};
t.prototype.dispose = function() {
this.skillDic = {};
this.inheritSkill = {};
this.advancedSkill = {};
};
return t;
}();
o.NewSSHelper = r;
cc._RF.pop();
}, {
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/models/SkillModel": void 0,
"./vos/RogueRoleInfo": "RogueRoleInfo"
} ],