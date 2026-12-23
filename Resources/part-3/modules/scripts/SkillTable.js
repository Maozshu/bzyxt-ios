SkillTable: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f71b7XI44tClorzRwPaddqg", "SkillTable");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SkillTable = void 0;
o.SkillTable = {};
o.SkillTable.dic = {};
o.SkillTable._skillByClazz = {};
o.SkillTable.cycleLifeRetains = [];
var i = t("../gameconfigs/AppData"), n = t("../gameconfigs/CFMgr"), r = t("../battlesystem/SkillTypes"), a = t("../core/events/MessageCenter"), s = t("../utils/EvName"), l = t("./vos/SkillItem"), c = t("./RoleOtherInfo"), p = t("./MarryModel"), h = t("./vos/PlayerInfo"), u = t("../gameconfigs/LangMgr"), f = t("./vos/RoleBaseInfo");
o.SkillTable.skillknackmodel = null;
o.SkillTable.init = function(e, o) {
var i = this, n = null;
if (e) {
var r = e, a = {};
for (var s in r) {
var l = {
lv: r[s][0],
pgr: r[s][1],
brlv: r[s][2]
};
a[s] = l;
}
n = a;
}
n || (n = {
1: {
lv: 1,
pgr: 0,
brlv: 1
},
2: {
lv: 1,
pgr: 0,
brlv: 1
},
3: {
lv: 1,
pgr: 0,
brlv: 1
},
4: {
lv: 1,
pgr: 0,
brlv: 1
},
5: {
lv: 1,
pgr: 0,
brlv: 1
},
6: {
lv: 1,
pgr: 0,
brlv: 1
},
7: {
lv: 1,
pgr: 0,
brlv: 1
},
8: {
lv: 1,
pgr: 0,
brlv: 1
}
});
for (var c in n) if (n[c].hasOwnProperty("lv") && n[c].lv > 0) {
this.setSkill(c, n[c].lv);
this.setBrLv(c, n[c].brlv ? n[c].brlv : 1);
this.setUpgrdPgr(c, n[c].pgr ? n[c].pgr : 0);
}
o && (this.cycleLifeRetains = o);
Promise.resolve().then(function() {
return t("../../scripts3/model3/SkillKnackModel");
}).then(function(t) {
i.skillknackmodel = t.SkillKnackModel;
});
};
o.SkillTable.getSkillLevel = function(t) {
var e = 0;
if (this.dic.hasOwnProperty(t)) {
var o = this.dic[t];
o.lv && (e = o.lv);
}
return e;
};
o.SkillTable.getSkillItem = function(t) {
return this.dic.hasOwnProperty(t) ? this.dic[t.toString()] : null;
};
o.SkillTable.getBaseSkillID = function(t) {
var e = 0;
switch (n.getItem(t, "skill").Type) {
case 4:
e = 1;
break;

case 5:
e = 2;
break;

case 6:
e = 3;
break;

case 7:
e = 4;
break;

case 8:
e = 5;
break;

case 9:
e = 6;
break;

case 2:
e = 7;
break;

case 3:
e = 8;
}
return e;
};
o.SkillTable.isBaseSkillID = function(t) {
return 1 == n.getItem(t, "skill").Type1;
};
o.SkillTable.setSkill = function(t, e) {
var o = !1;
if (!this.dic.hasOwnProperty(t.toString())) {
o = !0;
var i = new l.SkillItem();
i.lv = 1;
i.pgr = 0;
i.brlv = 1;
this.dic[t.toString()] = i;
}
this.dic[t].lv = e;
var r = n.getItem(t, "skill");
this._skillByClazz.hasOwnProperty(r.Type.toString()) || (this._skillByClazz[r.Type] = []);
o && this._skillByClazz[r.Type].push(t);
a.MessageCenter.dispatch(s.EvName.UPGRADE_SKILL, {
id: t,
lv: e
});
};
o.SkillTable.abolishSkill = function(t) {
if (this.dic.hasOwnProperty(t)) {
var e = n.getItem(t, "skill");
if (this._skillByClazz.hasOwnProperty(e.Type.toString())) {
var o = this._skillByClazz[e.Type.toString()].indexOf(t);
o >= 0 && this._skillByClazz[e.Type.toString()].splice(o, 1);
}
delete this.dic[t];
a.MessageCenter.dispatch(s.EvName.UPGRADE_SKILL, {
id: t,
lv: 0
});
}
};
o.SkillTable.setUpgrdPgr = function(t, e) {
this.dic[t].pgr = e;
};
o.SkillTable.setBrLv = function(t, e) {
this.dic[t].brlv = e;
};
o.SkillTable.getSkillsByType = function(t) {
return this._skillByClazz.hasOwnProperty(t.toString()) ? this._skillByClazz[t] : null;
};
o.SkillTable.getDicObj = function() {
var t = {};
for (var e in this.dic) {
var o = this.dic[e];
t[e] = {
lv: o.lv,
pgr: o.pgr,
brlv: o.brlv
};
}
return t;
};
o.SkillTable.isSkillLearned = function(t) {
return this.dic.hasOwnProperty(t.toString()) && this.dic[t].lv > 0;
};
o.SkillTable.skillEvaluation = function() {
var t = 0;
for (var e in this._skillByClazz) if (parseInt(e) != r.STUDY) for (var o = 0; o < this._skillByClazz[e].length; ++o) {
var i = this.getSkillLevel(this._skillByClazz[e][o]);
i > t && (t = i);
}
return t;
};
o.SkillTable.minSkillLevel = function(t) {
void 0 === t && (t = 0);
var e = h.playerInfo.entity, o = e.getEquippedSkill(r.NEIGONG), i = e.getEquippedSkill(r.QINGONG), a = e.getEquipment(1), s = this.dic[o], l = this.dic[i], p = {
lv: 1
};
if (a) {
var u = a.data.itemID, d = n.getItem(u, "item").WeaponType, g = this.getSkillTypeValue(d), m = e.getEquippedSkill(g);
p = this.dic[m];
} else {
var y = e.getEquippedSkill(r.FIST);
p = this.dic[y];
}
var v = c.RoleOtherInfo.randomNpcLevel;
111 == t && (v = f.RoleBaseInfo.goodEvilNpcLevel - 1);
var _ = 1;
if (0 == v) for (var S = [ s.lv, l.lv, p.lv ], M = 0; M < S.length; M++) _ > S[M] && (_ = S[M]); else _ = 1 == v ? parseInt(s.lv + l.lv + p.lv) / 3 : this.skillEvaluation();
return Number(_);
};
o.SkillTable.getSkillTypeValue = function(t) {
var e = 0;
switch (t) {
case 1:
e = r.SWORD;
break;

case 2:
e = r.BLADE;
break;

case 3:
e = r.STICK;
break;

case 4:
e = r.WHIP;
break;

case 5:
e = r.HIDDEN_WEAPON;
break;

default:
e = r.FIST;
}
return e;
};
o.SkillTable.getMaxEquipSkillLv = function(t) {
var e = this.getSkillTypeValue(t), o = 0, i = this._skillByClazz[e];
if (i) for (var n = 0; n < i.length; ++n) {
var r = this.getSkillLevel(i[n]);
r > o && (o = r);
}
return o;
};
o.SkillTable.getMaxSkillLv = function() {
var t = 0;
for (var e in this.dic) this.dic[e].lv > t && (t = this.dic[e].lv);
return t;
};
o.SkillTable.getMaxNgLv = function() {
var t = 0, e = this._skillByClazz[r.NEIGONG];
if (e) for (var o = 0; o < e.length; ++o) if (!this.isSkillReplaced(e[o])) {
var i = this.getSkillLevel(e[o]);
i > t && (t = i);
}
return t;
};
o.SkillTable.getMaxQgLv = function() {
var t = 0, e = this._skillByClazz[r.QINGONG];
if (e) for (var o = 0; o < e.length; ++o) if (!this.isSkillReplaced(e[o])) {
var i = this.getSkillLevel(e[o]);
i > t && (t = i);
}
return t;
};
o.SkillTable.isSkillReplaced = function(t) {
for (var e = n.getItem(t, "skill"); e.Replace; ) {
if (this.getSkillLevel(e.Replace) > 0) return !0;
e = n.getItem(e.Replace, "skill");
}
return !1;
};
o.SkillTable.getMaxAtkLv = function() {
var t = 0;
for (var e in this._skillByClazz) {
var o = parseInt(e);
if (o != r.NEIGONG && o != r.QINGONG && o != r.STUDY) {
var i = this._skillByClazz[e];
if (i) for (var n = 0; n < i.length; ++n) if (!this.isSkillReplaced(i[n])) {
var a = this.getSkillLevel(i[n]);
a > t && (t = a);
}
}
}
return t;
};
o.SkillTable.getMySkEvalLv = function() {
var t = this.getMyRoleArtLv(), e = this.getMaxAtkLv(), o = this.getMaxNgLv(), i = this.getMaxQgLv();
return Math.floor((Math.min(t, e) + Math.min(t, o) + Math.min(t, i)) / 3);
};
o.SkillTable.getMyRoleArtLv = function() {
var t = [], e = {};
for (var o in this.dic) {
var i = parseInt(o), r = n.getItem(i, "skill");
if (2 == r.Type1) {
var a = r.Type;
e.hasOwnProperty(a.toString()) || (e[a.toString()] = []);
var s = {};
s.id = i;
s.lv = this.getSkillLevel(i);
e[a].push(s);
}
}
for (var l in e) if (e.hasOwnProperty(l)) for (var c = e[l], p = 0; p < c.length; p++) t = t.concat(c[p]);
for (var u = [ 1, 2, 3, 4, 5, 6, 7, 8 ], f = [], d = 0; d < u.length; d++) {
var g = this.getSkillLevel(u[d]), m = {
id: u[d],
lv: g
};
f.push(m);
}
t = t.concat(f);
for (var y = 0, v = 0, _ = 0; _ < t.length; _++) {
var S = this.getSkillLevel(t[_].id);
v < S && (v = S);
var M = this.getSkillLevel(this.getBaseSkillID(t[_].id)), I = parseInt(M + h.playerInfo.entity.perception.baseValue / 10 + this.dic[9].lv / 100);
y < I && (y = I);
}
return v <= y ? v : y;
};
o.SkillTable.calutePowerLevelNum = function(t) {
var e = this.getSkillLevel(t), i = this.getSkillLevel(this.getBaseSkillID(t)), n = parseInt(i + h.playerInfo.entity.perception.baseValue / 10 + o.SkillTable.dic[9].lv / 100);
return Math.min(e, n);
};
o.SkillTable.checkIsSkillState = function(t) {
for (var e = {}, o = 0; o < t.length; o++) e[t[o]] = 1;
var i = !1, r = this.dic, a = p.MarryModel.childData.sex;
for (var s in r) {
var l = parseInt(s), c = n.getItem(l, "skill");
if (2 == c.Type1 && 1 == c.uniqueskill && (a == c.sex || 3 == c.sex) && !e.hasOwnProperty(l)) {
i = !0;
break;
}
}
return i;
};
o.SkillTable.getSkillName = function(t, e) {
void 0 === e && (e = 0);
var o = n.getItem(t, "skill"), r = this.skillknackmodel.getSkillQuality(t);
return r > 0 ? 1 == e ? "en" == i.lang ? u.getText(o.Name) + "·" + u.getText(this.skillknackmodel.getQualityName(r)) : u.getText(o.Name) + "\n·\n" + u.getText(this.skillknackmodel.getQualityName(r)) : u.getText(o.Name) + "·" + u.getText(this.skillknackmodel.getQualityName(r)) : u.getText(o.Name);
};
o.SkillTable.getQualityName = function(t) {
return this.skillknackmodel.getQualityName(t);
};
o.SkillTable.getSkillQuality = function(t) {
return this.skillknackmodel.getSkillQuality(t);
};
o.SkillTable.isOpenKnack = function(t, e) {
void 0 === e && (e = 0);
return this.skillknackmodel.isOpenKnack(t, e);
};
o.SkillTable.initKnack = function(t) {
return this.skillknackmodel.initData(t);
};
o.SkillTable.getSkillDescription = function(t) {
var e = this.skillknackmodel.getSkillQuality(t), o = n.getItem(t, "skill"), r = u.getText(o.Description), a = "", s = n.bigSkill, l = this.getKnackUniqueSkills(t);
if (3 == o.Type1) {
if (-1 == l.indexOf(t) && s.hasOwnProperty(t)) {
if ((e = this.skillknackmodel.getSkillQuality(s[t])) > 0) {
var c = [];
c = (h = u.getText(o.Description)).indexOf("\r\n") > 0 ? h.split("\r\n") : h.split("\n");
if (f = this.skillknackmodel.getQualitySkill(t, e)) {
r = c[0];
(d = f.skill_quality_LvUP_des.split(",")).length > 0 && "0" !== d[0] && "" !== d[0] && (r += "\r\n");
for (var p = 0; p < d.length; p++) if ("0" !== d[p] && "" !== d[p]) {
"" != a && (a += ",");
a += u.getText(this.skillknackmodel.getAttriName(p)) + (this.skillknackmodel.checkAttriNumber(d[p]) ? u.getText(d[p]) : d[p]);
}
}
}
r += a;
}
} else if (e > 0) {
var h, f, d;
c = [];
r = (c = (h = u.getText(o.Description)).indexOf("\r\n") > 0 ? h.split("\r\n") : h.split("\n"))[0];
(d = (f = this.skillknackmodel.getQualitySkill(t, e)).skill_quality_LvUP_des.split(",")).length > 0 && "0" !== d[0] && "" !== d[0] && (r += "\r\n");
for (var g = 0; g < d.length; g++) if ("0" !== d[g] && "" !== d[g]) {
"" != a && (a += ",");
a += u.getText(this.skillknackmodel.getAttriName(g)) + (this.skillknackmodel.checkAttriNumber(d[g]) ? u.getText(d[g]) : d[g]);
}
r += a + "\r\n";
c.length >= 3 && (r += c[2]);
var m = [];
m = this.skillknackmodel.getKnackUniqueSkills(t, m);
for (var y = 0; y < m.length; y++) if (m[y] > 0) {
var v = n.getItem(m[y].toString(), "skill");
i.lang == i.L_EN ? r += " [" + u.getText(v.Name) + "]" : r += "【" + u.getText(v.Name) + "】";
} else {
v = n.getItem(Math.abs(m[y]).toString(), "skill");
var _;
_ = i.lang == i.L_EN ? " [" + u.getText(v.Name) + "]" : "【" + u.getText(v.Name) + "】";
r = r.replace(_, "");
}
}
return r;
};
o.SkillTable.getQualitySkillCoefficient = function(t, e) {
var o = this.skillknackmodel.getSkillQuality(e);
return o > 0 ? this.skillknackmodel.getQualitySkillCoefficient(e, o) : t.Coefficient;
};
o.SkillTable.getKnackUniqueSkills = function(t, e) {
void 0 === e && (e = null);
void 0 !== e && null != e || (e = []);
return this.skillknackmodel.getKnackUniqueSkills(t, e);
};
o.SkillTable.getMaxBaseLv = function() {
for (var t = 0, e = 1; e < 8; e++) t = Math.max(t, this.getSkillLevel(e));
return t;
};
o.SkillTable.getSkillTypeDes = function(t) {
for (var e = [ [ r.FIST, 16 ], [ r.BLADE, 396 ], [ r.STICK, 398 ], [ r.SWORD, 397 ], [ r.WHIP, 399 ], [ r.HIDDEN_WEAPON, 400 ], [ r.QINGONG, 18 ], [ r.NEIGONG, 19 ] ], o = 0; o < e.length; o++) if (e[o][0] == t) return u.getText(e[o][1]);
return "";
};
o.SkillTable.destroy = function() {
this.dic = {};
this._skillByClazz = {};
};
cc._RF.pop();
}, {
"../../scripts3/model3/SkillKnackModel": void 0,
"../battlesystem/SkillTypes": "SkillTypes",
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/AppData": "AppData",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../utils/EvName": "EvName",
"./MarryModel": "MarryModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./vos/PlayerInfo": "PlayerInfo",
"./vos/RoleBaseInfo": "RoleBaseInfo",
"./vos/SkillItem": "SkillItem"
} ],