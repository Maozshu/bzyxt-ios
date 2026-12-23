SkillUtils: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "fbd008N6cBA4pOd8NhF40eC", "SkillUtils");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SkillUtils = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../battlesystem/SkillTypes"), r = t("../models/SkillTable"), a = function() {
function t() {}
t.prototype.checkUsAvb = function(t, e) {
void 0 === e && (e = null);
e && (e.failCondition = []);
var o = !0, n = i.getItem(t, "skill_condition");
if (!n) return o;
for (var a = 1; ;++a) {
var s = "Condition" + a;
if (n && (!n.hasOwnProperty(s) || n[s].length <= 0)) break;
switch (n[s][0]) {
case 4:
if (r.SkillTable.getSkillLevel(n[s][1]) < n[s][2]) {
e && e.failCondition.push(a);
o = !1;
}
}
}
return o;
};
t.prototype.checkNpcUsAvb = function(t, e, o) {
void 0 === o && (o = null);
o && (o.failCondition = []);
var n = !0, r = i.getItem(t, "skill_condition");
if (!r) return n;
for (var a = 1; ;++a) {
var s = "Condition" + a;
if (r && (!r.hasOwnProperty(s) || r[s].length <= 0)) break;
switch (r[s][0]) {
case 4:
var l = 0;
e.hasOwnProperty(r[s][1]) && (l = e[r[s][1]]);
if (l < r[s][2]) {
o && o.failCondition.push(a);
n = !1;
}
}
}
return n;
};
t.prototype.getMaxNGBonus = function(t) {
void 0 === t && (t = null);
for (var e = r.SkillTable.getSkillsByType(n.NEIGONG), o = 0, a = 0, s = 0; s < e.length; ++s) if (2 == i.getItem(e[s], "skill").Type1) {
var l = r.SkillTable.getSkillLevel(e[s]);
if (l > o) {
o = l;
a = e[s];
}
}
t && (t.skillID = a);
return o * i.getConstByID("33");
};
return t;
}();
o.SkillUtils = new a();
cc._RF.pop();
}, {
"../battlesystem/SkillTypes": "SkillTypes",
"../gameconfigs/CFMgr": "CFMgr",
"../models/SkillTable": "SkillTable"
} ],