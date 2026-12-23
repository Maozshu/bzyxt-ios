BattleSkAssembler: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "51d891Vq3RKYpZlZ3f7UQ2i", "BattleSkAssembler");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.BattleSkAssembler = void 0;
var i = t("../../../../utils/SFightUtils"), n = t("../../../../gameconfigs/CFMgr"), r = t("../../../../utils/MadUtilsTS"), a = t("../../../../battlesystem/SkillTypes"), s = function() {
function t() {
this.atkSeriesMgr = null;
this.skJsonDic = {};
this.entity = null;
this.opp = null;
this.bundle = null;
}
t.prototype.setupFor = function(t, e) {
this.bundle = cc.assetManager.getBundle("singlebattle");
this.entity = t;
this.opp = e;
var o = this.getCommonJson(), r = this.entity.itemSkills;
if (r) for (var s = 0; s < r.length; ++s) {
var l = r[s];
if (g = n.getItem(l, "ActconfigNew")) for (var c = i.SFightUtils.getFolder(l), p = g.BaseID, h = 0; h < p.length; ++h) if ("Chiyao" !== (m = p[h]) && "eatchocolate" !== m) {
var u = this.bundle.get(c + m).json;
o.animations[m] = u;
}
}
var f = this.entity.gemSkill;
if (f) for (var d = 0; d < f.length; ++d) {
var g;
l = f[d];
if (g = n.getItem(l, "ActconfigNew")) for (c = i.SFightUtils.getFolder(l), p = g.BaseID, 
h = 0; h < p.length; ++h) {
var m;
if ("Chiyao" !== (m = p[h]) && "eatchocolate" !== m) {
u = this.bundle.get(c + m).json;
o.animations[m] = u;
}
}
}
for (var y = t.idles, v = 0; v < y.length; ++v) {
var _ = y[v];
u = this.bundle.get("common/" + _).json;
o.animations[_] = u;
}
for (var S = this.entity.attackSkillEquipped, M = this.setupCommonHit(), I = this.getNormalAtkJson(S), E = 0; E < e.length; E++) this.setupNAtk(S, I, M, e[E]);
this.setupUAtk(S, this.entity);
if (this.entity.skillTypeEquipped != a.FIST) {
S = this.entity.fistSkillEquipped;
for (var T = this.getNormalAtkJson(S), b = 0; b < e.length; b++) this.setupNAtk(S, T, M, e[b]);
this.setupUAtk(S, this.entity);
}
for (var C = 0; C < e.length; C++) this.setupHitJson(M, e[C]);
var A = this.entity.neigongSkillID;
this.setupUAtk(A, this.entity);
this.getNormalAtkJson(A).animations.yichu = this.bundle.get("neigong/yichu").json;
var k = this.entity.qingongSkillID;
this.setupQinggong(k);
if (this.entity.isCopycat) for (var N = 0; N < e.length; N++) {
var R = e[N];
S = R.attackSkillEquipped;
this.setupUAtk(S, R, !0);
if (S !== R.fistSkillEquipped) {
S = R.fistSkillEquipped;
this.setupUAtk(S, R, !0);
}
this.setupUAtk(R.neigongSkillID, R, !0);
this.setupUAtk(R.qingongSkillID, R, !0);
}
if (this.entity.rogueSkills.length > 0) for (var D = 0; D < this.entity.rogueSkills.length; D++) {
var P = this.entity.rogueSkills[D];
this.setupUAtkRogue(P, t);
}
t.outwitSkill && this.setupUAtkRogue(t.outwitSkill, t);
t.partnerSkillId && this.setupUAtkRogue(t.partnerSkillId, t);
var O = t.friendType3Skills;
if (O) for (d = 0; d < O.length; ++d) this.setupUAtkRogue(O[d], t);
};
t.prototype.getCommonJson = function() {
var t = this.bundle.get("common/tongyong_json").text, e = JSON.parse(t);
e.skeleton.hash = "common_" + this.entity.battleID;
var o = this.bundle.get("common/common_actions").json;
for (var i in o) e.animations[i] = o[i];
var n = this.bundle.get("common/common_" + this.getSexID()).json;
for (var i in n) e.animations[i] = n[i];
this.skJsonDic.common = e;
return e;
};
t.prototype.getSexID = function() {
return 1 === this.entity.sex ? 1 : 0;
};
t.prototype.setupQinggong = function(t) {
var e = this.getNormalAtkJson(t);
if (this.entity && this.entity.hasOwnProperty("weapToSkinData")) {
var o = n.getItem(this.entity.weapToSkinData[t], "skillskin");
if (o && o.act) {
var i = n.getItem(o.act, "ActconfigNew").BaseID[0], r = this.bundle.get("qinggong/" + i);
e.animations[i] = r.json;
}
}
var a = n.getItem(t, "ActconfigNew").BaseID[0], s = this.bundle.get("qinggong/" + a);
e.animations[a] = s.json;
this.setupUAtk(t, this.entity);
};
t.prototype.setupUAtk = function(t, e, o) {
void 0 === o && (o = !1);
for (var r = this.getNormalAtkJson(t), a = this.bundle, s = e.getSkill(t), l = i.SFightUtils.getFolder(t), c = n.getItem(t, "skill"), p = 0; p < c.buffall.length; ++p) {
var h = c.buffall[p], u = n.getItem(h, "buff");
if (238 == u.Effect) for (var f = n.getItem(2421, "ActconfigNew"), d = 0; d < f.BaseID.length; ++d) {
var g = f.BaseID[d];
r.animations[g] = a.get(l + g).json;
}
if (249 == u.Effect) for (f = n.getItem(u.DataN[0], "ActconfigNew"), d = 0; d < f.BaseID.length; ++d) {
g = f.BaseID[d];
r.animations[g] = a.get(l + g).json;
}
if (286 == u.Effect || 287 == u.Effect) for (var m = 0; m < u.DataM.length; m++) {
var y = n.getItem(u.DataM[m], "ActconfigNew").BaseID, v = i.SFightUtils.getFolder(u.DataM[m]);
for (d = 0; d < y.length; ++d) if ("Chiyao" !== (g = y[d]) && "eatchocolate" !== g) {
var _ = a.get(v + g).json;
r.animations[g] = _;
}
}
}
s.ultimateSkills.forEach(function(t) {
var s = t.id, l = n.getItem(s, "skill");
if (!o || t.get("steal")) {
if (e && e.hasOwnProperty("weapToSkinData")) {
var c = n.getItem(e.weapToSkinData[s], "skillskin");
if (c && c.act) for (var p = n.getItem(c.act, "ActconfigNew").BaseID, h = i.SFightUtils.getFolder(s), u = 0; u < p.length; ++u) if ("Chiyao" !== (S = p[u]) && "eatchocolate" !== S) {
var f = a.get(h + S).json;
r.animations[S] = f;
}
}
var d = n.getItem(s, "ActconfigNew").BaseID, g = i.SFightUtils.getFolder(s);
for (u = 0; u < d.length; ++u) if ("Chiyao" !== (S = d[u]) && "eatchocolate" !== S) {
f = a.get(g + S).json;
r.animations[S] = f;
}
for (var m = 0; m < l.buffall.length; ++m) {
var y = l.buffall[m], v = n.getItem(y, "buff");
if (238 == v.Effect) {
var _ = n.getItem(2421, "ActconfigNew");
for (u = 0; u < _.BaseID.length; ++u) {
var S = _.BaseID[u];
r.animations[S] = a.get(g + S).json;
}
}
if (249 == v.Effect) for (_ = n.getItem(v.DataN[0], "ActconfigNew"), u = 0; u < _.BaseID.length; ++u) {
S = _.BaseID[u];
r.animations[S] = a.get(g + S).json;
}
}
}
});
};
t.prototype.setupUAtkRogue = function(t, e, o) {
void 0 === o && (o = !1);
var r = this.getNormalAtkJson(t), a = this.bundle, s = e.getSkill(t), l = s.id;
if (!o || s.get("steal")) {
if (e && e.hasOwnProperty("weapToSkinData")) {
var c = n.getItem(e.weapToSkinData[l], "skillskin");
if (c && c.act) for (var p = n.getItem(c.act, "ActconfigNew").BaseID, h = i.SFightUtils.getFolder(l), u = 0; u < p.length; ++u) if ("Chiyao" !== (m = p[u]) && "eatchocolate" !== m) {
var f = a.get(h + m).json;
r.animations[m] = f;
}
}
var d = n.getItem(l, "ActconfigNew").BaseID, g = i.SFightUtils.getFolder(l);
for (u = 0; u < d.length; ++u) {
var m;
if ("Chiyao" !== (m = d[u]) && "eatchocolate" !== m) {
f = a.get(g + m).json;
r.animations[m] = f;
}
}
}
};
t.prototype.getNormalAtkJson = function(t) {
var e = "nAtk_" + n.getItem(t, "skill").Type;
if (this.skJsonDic.hasOwnProperty(e)) return this.skJsonDic[e];
var o = this.bundle, r = i.SFightUtils.getFolder(t), a = o.get(r + i.SFightUtils.getNAttackFile(t)).text, s = JSON.parse(a);
s.skeleton.hash = e + "_" + this.entity.battleID;
this.skJsonDic[e] = s;
return s;
};
t.prototype.addBasicAnims = function(t, e) {
var o = this.bundle, a = i.SFightUtils.getFolder(t), s = n.getItem(t, "skill");
if (this.entity && this.entity.hasOwnProperty("weapToSkinData")) {
var l = n.getItem(this.entity.weapToSkinData[t], "skillskin");
if (l && l.act) {
for (var c = n.getItem(l.act, "ActconfigNew"), p = 0; p < c.HoldID.length; ++p) if ("0" != (v = c.HoldID[p])) {
var h = o.get(a + v).json;
e.animations[v] = h;
}
for (p = 0; p < c.BaseID.length; ++p) {
var u = c.BaseID[p], f = o.get(a + u).json, d = 0;
for (var g in f) {
e.animations[g] = f[g];
++d;
}
var m = r.MadUtilsTS.skillT2WeaponT(s.Type);
this.atkSeriesMgr.addSeries(d, m);
}
}
}
var y = n.getItem(t, "ActconfigNew");
for (p = 0; p < y.HoldID.length; ++p) {
var v;
if ("0" != (v = y.HoldID[p])) {
h = o.get(a + v).json;
e.animations[v] = h;
}
}
for (p = 0; p < y.BaseID.length; ++p) {
u = y.BaseID[p], f = o.get(a + u).json, d = 0;
for (var g in f) {
e.animations[g] = f[g];
++d;
}
m = r.MadUtilsTS.skillT2WeaponT(s.Type);
this.atkSeriesMgr.addSeries(d, m);
}
for (p = 0; p < s.buffall.length; ++p) {
var _ = s.buffall[p], S = n.getItem(_, "buff");
if (214 == S.Effect) for (var M = n.getItem(S.DataM[0], "ActconfigNew"), I = 0; I < M.BaseID.length; ++I) {
var E = M.BaseID[I];
e.animations[E] = o.get(a + E).json;
}
if (238 == S.Effect) for (M = n.getItem(2421, "ActconfigNew"), I = 0; I < M.BaseID.length; ++I) {
E = M.BaseID[I];
e.animations[E] = o.get(a + E).json;
}
if (249 == S.Effect) for (M = n.getItem(S.DataN[0], "ActconfigNew"), I = 0; I < M.BaseID.length; ++I) {
E = M.BaseID[I];
e.animations[E] = o.get(a + E).json;
}
}
};
t.prototype.setupHitJson = function(t, e) {
var o = {}, i = e.attackSkillEquipped;
this.findHitAnimNames4Skill(i, o, e);
this.findHitAnimNames4UltSkOfSkill(i, e, o);
if ((i = e.fistSkillEquipped) !== e.attackSkillEquipped) {
this.findHitAnimNames4Skill(i, o, e);
this.findHitAnimNames4UltSkOfSkill(i, e, o);
}
if (e.rogueSkills.length > 0) for (var n = 0; n < e.rogueSkills.length; n++) {
var r = e.rogueSkills[n];
this.findHitAnimNames4Skill(r, o, e);
}
e.outwitSkill && this.findHitAnimNames4Skill(e.outwitSkill, o, e);
e.partnerSkillId && this.findHitAnimNames4Skill(e.partnerSkillId, o, e);
var a = e.friendType3Skills;
if (a) for (var s = 0; s < a.length; ++s) this.findHitAnimNames4Skill(a[s], o, e);
this.findHitAnimNames4UltSkOfSkill(e.neigongSkillID, e, o);
this.findHitAnimNames4UltSkOfSkill(e.qingongSkillID, e, o);
for (var l = e.itemSkills, c = 0; c < l.length; ++c) this.findHitAnimNames4Skill(l[c], o, e);
var p = e.gemSkill;
if (p) for (s = 0; s < p.length; ++s) this.findHitAnimNames4Skill(p[s], o, e);
if (e.isCopycat) {
this.findHitAnimNames4UltSkOfSkill(this.entity.attackSkillEquipped, this.entity, o, !0);
this.entity.fistSkillEquipped !== this.entity.attackSkillEquipped && this.findHitAnimNames4UltSkOfSkill(this.entity.fistSkillEquipped, this.entity, o, !0);
this.findHitAnimNames4UltSkOfSkill(this.entity.neigongSkillID, this.entity, o, !0);
this.findHitAnimNames4UltSkOfSkill(this.entity.qingongSkillID, this.entity, o, !0);
}
for (var h in o) t.animations[h] = o[h];
};
t.prototype.setupCommonHit = function() {
var t = this.bundle, e = t.get("hits/hit_json").text, o = JSON.parse(e);
o.skeleton.hash = "hit_" + this.entity.battleID;
var i = t.get("hits/common_hit").json;
for (var n in i) o.animations[n] = i[n];
o.animations.hit01 = t.get("hits/hit01").json;
o.animations.hit28 = t.get("hits/hit28").json;
o.animations.hit24 = t.get("hits/hit24").json;
o.animations.huajie_hit = t.get("hits/huajie_hit").json;
this.skJsonDic.hit = o;
return o;
};
t.prototype.setupNAtk = function(t, e, o, i) {
this.addBasicAnims(t, e);
var n = i.attackSkillEquipped, r = i.fistSkillEquipped;
this.setupParryAndCa(t, n, e, o, i);
i.isBareFist() || this.setupParryAndCa(t, r, e, o, i);
};
t.prototype.setupParryAndCa = function(t, e, o, r, a) {
var s = n.getItem(t, "skill"), l = n.getItem(e, "skill"), c = this.bundle, p = n.getItem(t, "ActconfigNew"), h = n.getItem(e, "ActconfigNew"), u = i.SFightUtils.getBlockAndCAId(l.Type, s.Type), f = "CommonBlock_" + u.k + "_B", d = "CommonAback_" + u.k + "_B", g = c.get(u.f + "/" + f).json, m = c.get(u.f + "/" + d).json;
for (var y in g) o.animations[y] = g[y];
for (var y in m) o.animations[y] = m[y];
if (p.BlockID && "0" !== p.BlockID) {
f = p.BlockID + "_" + u.k + "_B";
g = c.get(u.f + "/" + f).json;
for (var y in g) o.animations[y] = g[y];
}
if (p.AbackID && "0" !== p.AbackID) {
d = p.AbackID + "_" + u.k + "_B";
m = c.get(u.f + "/" + d).json;
for (var y in m) o.animations[y] = m[y];
}
if (this.entity.hasOwnProperty("weapToSkinData") && (E = n.getItem(this.entity.weapToSkinData[t], "skillskin")) && E.act) {
var v = n.getItem(E.act, "ActconfigNew");
if (v.BlockID && "0" !== v.BlockID) {
f = v.BlockID + "_" + u.k + "_B";
g = c.get(u.f + "/" + f).json;
for (var y in g) o.animations[y] = g[y];
}
if (v.AbackID && "0" !== v.AbackID) {
d = v.AbackID + "_" + u.k + "_B";
m = c.get(u.f + "/" + d).json;
for (var y in m) o.animations[y] = m[y];
}
}
var _ = "CommonBlock_" + (u = i.SFightUtils.getBlockAndCAId(s.Type, l.Type)).k + "_A", S = "CommonAback_" + u.k + "_A", M = c.get("hits/" + _).json, I = c.get("hits/" + S).json;
for (var y in M) r.animations[y] = M[y];
for (var y in I) r.animations[y] = I[y];
if (h.BlockID && "0" !== h.BlockID) {
_ = h.BlockID + "_" + u.k + "_A";
M = c.get("hits/" + _).json;
for (var y in M) r.animations[y] = M[y];
}
if (h.AbackID && "0" !== h.AbackID) {
S = h.AbackID + "_" + u.k + "_A";
I = c.get("hits/" + S).json;
for (var y in I) r.animations[y] = I[y];
}
if (a.hasOwnProperty("weapToSkinData")) {
var E;
if ((E = n.getItem(a.weapToSkinData[e], "skillskin")) && E.act) {
var T = n.getItem(E.act, "ActconfigNew");
if (T.BlockID && "0" !== T.BlockID) {
_ = T.BlockID + "_" + u.k + "_A";
M = c.get("hits/" + _).json;
for (var y in M) r.animations[y] = M[y];
}
if (T.AbackID && "0" !== T.AbackID) {
S = T.AbackID + "_" + u.k + "_A";
I = c.get("hits/" + S).json;
for (var y in I) r.animations[y] = I[y];
}
}
}
};
t.prototype.findHitAnimNames4UltSkOfSkill = function(t, e, o, i) {
var r = this;
void 0 === i && (i = !1);
for (var a = e.getSkill(t), s = n.getItem(t, "skill"), l = 0; l < s.buffall.length; ++l) {
var c = s.buffall[l], p = n.getItem(c, "buff");
if (286 == p.Effect || 287 == p.Effect) for (var h = 0; h < p.DataM.length; h++) this.findHitAnimNames4Skill(p.DataM[h], o, e);
}
a && a.ultimateSkills && a.ultimateSkills.forEach(function(t) {
var n = t.id;
i && !t.get("steal") || r.findHitAnimNames4Skill(n, o, e);
});
};
t.prototype.findHitAnimNames4Skill = function(t, e, o) {
var r = cc.assetManager.getBundle("singlebattle"), a = i.SFightUtils.getFolder(t);
if (o.hasOwnProperty("weapToSkinData")) {
var s = n.getItem(o.weapToSkinData[t], "skillskin");
if (s && s.act) {
var l = n.getItem(s.act, "ActconfigNew");
if (l) for (var c = 0; c < l.BaseID.length; ++c) if ("0" !== (f = l.BaseID[c]) && "" !== f && "Chiyao" !== f && "eatchocolate" !== f) {
var p = a + f;
if ((d = r.get(p).json).bones) d.events && this.findHitsInEvents(d.events, e); else for (var h in d) (g = d[h]).events && this.findHitsInEvents(g.events, e);
}
}
}
var u = n.getItem(t, "ActconfigNew");
if (u) for (c = 0; c < u.BaseID.length; ++c) {
var f;
if ("0" !== (f = u.BaseID[c]) && "" !== f && "Chiyao" !== f && "eatchocolate" !== f) {
var d;
p = a + f;
if ((d = r.get(p).json).bones) d.events && this.findHitsInEvents(d.events, e); else for (var h in d) {
var g;
(g = d[h]).events && this.findHitsInEvents(g.events, e);
}
}
}
};
t.prototype.findHitsInEvents = function(t, e) {
for (var o = 0; o < t.length; ++o) {
var i = t[o].name;
if (i.indexOf("sfx_") < 0 && (0 == i.indexOf("hit") || i.indexOf("_hit") > 0) && "hit00_fall" !== i && "hit00_off" !== i) {
var n = i.split("-")[0];
e[n] = this.bundle.get("hits/" + n).json;
}
}
};
return t;
}();
o.BattleSkAssembler = s;
cc._RF.pop();
}, {
"../../../../battlesystem/SkillTypes": "SkillTypes",
"../../../../gameconfigs/CFMgr": "CFMgr",
"../../../../utils/MadUtilsTS": "MadUtilsTS",
"../../../../utils/SFightUtils": "SFightUtils"
} ],