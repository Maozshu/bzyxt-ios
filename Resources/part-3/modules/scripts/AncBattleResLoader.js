AncBattleResLoader: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "99607v6PsVBnb7vd8dCzM+9", "AncBattleResLoader");
var i = this && this.__awaiter || function(t, e, o, i) {
return new (o || (o = Promise))(function(n, r) {
function a(t) {
try {
l(i.next(t));
} catch (t) {
r(t);
}
}
function s(t) {
try {
l(i.throw(t));
} catch (t) {
r(t);
}
}
function l(t) {
t.done ? n(t.value) : (e = t.value, e instanceof o ? e : new o(function(t) {
t(e);
})).then(a, s);
var e;
}
l((i = i.apply(t, e || [])).next());
});
}, n = this && this.__generator || function(t, e) {
var o, i, n, r, a = {
label: 0,
sent: function() {
if (1 & n[0]) throw n[1];
return n[1];
},
trys: [],
ops: []
};
return r = {
next: s(0),
throw: s(1),
return: s(2)
}, "function" == typeof Symbol && (r[Symbol.iterator] = function() {
return this;
}), r;
function s(t) {
return function(e) {
return l([ t, e ]);
};
}
function l(r) {
if (o) throw new TypeError("Generator is already executing.");
for (;a; ) try {
if (o = 1, i && (n = 2 & r[0] ? i.return : r[0] ? i.throw || ((n = i.return) && n.call(i), 
0) : i.next) && !(n = n.call(i, r[1])).done) return n;
(i = 0, n) && (r = [ 2 & r[0], n.value ]);
switch (r[0]) {
case 0:
case 1:
n = r;
break;

case 4:
a.label++;
return {
value: r[1],
done: !1
};

case 5:
a.label++;
i = r[1];
r = [ 0 ];
continue;

case 7:
r = a.ops.pop();
a.trys.pop();
continue;

default:
if (!(n = a.trys, n = n.length > 0 && n[n.length - 1]) && (6 === r[0] || 2 === r[0])) {
a = 0;
continue;
}
if (3 === r[0] && (!n || r[1] > n[0] && r[1] < n[3])) {
a.label = r[1];
break;
}
if (6 === r[0] && a.label < n[1]) {
a.label = n[1];
n = r;
break;
}
if (n && a.label < n[2]) {
a.label = n[2];
a.ops.push(r);
break;
}
n[2] && a.ops.pop();
a.trys.pop();
continue;
}
r = e.call(t, a);
} catch (t) {
r = [ 6, t ];
i = 0;
} finally {
o = n = 0;
}
if (5 & r[0]) throw r[1];
return {
value: r[0] ? r[1] : void 0,
done: !0
};
}
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.AncBattleResLoader = void 0;
var r = t("../../battlesystem/SkillTypes"), a = t("../../battlesystem/EquipmentType"), s = t("../../gameconfigs/CFMgr"), l = t("../BundleMgr"), c = t("../../core/resmgr/ResMgr"), p = t("../../utils/MadUtilsTS"), h = t("../GameSettings"), u = function() {
function t() {
this.resDic = {
"anims/kongfu_body": cc.Texture2D,
"anims/kongfu_body_atlas": cc.TextAsset,
"anims/buff": cc.Texture2D,
"anims/buff_atlas": cc.TextAsset,
"prefabs/AncientActor": cc.Prefab,
"prefabs/AncientScene": cc.Prefab
};
this.depDic = null;
this.panelPath = "";
this.bundle = null;
this.additionalRes = [];
}
t.prototype.createFightScene = function() {
var t = this.bundle.get("prefabs/AncientScene"), e = cc.instantiate(t), o = e.addComponent(cc.AudioSource);
cc.assetManager.getBundle("sfx").load("battle" + (1 + Math.floor(2 * Math.random())), cc.AudioClip, function(t, e) {
o.clip = e;
o.volume = h.default.musicVolume;
o.loop = !0;
o.play();
});
return e;
};
t.prototype.checkPartnerRes = function(t, e, o, r) {
return i(this, void 0, void 0, function() {
var i, a, c, p;
return n(this, function(n) {
switch (n.label) {
case 0:
return this.bundle ? [ 3, 3 ] : [ 4, l.default.loadBundle("ancientbattle") ];

case 1:
i = n.sent();
a = this;
return [ 4, l.default.getFromBundle(i, "deps") ];

case 2:
a.depDic = n.sent().json;
this.bundle = i;
n.label = 3;

case 3:
if (o) {
this.findRes4Entity(o);
c = t.partner2Id;
p = s.getItem(c, "Friend");
this.additionalRes.push({
bundle: l.default.colorAvatars,
path: "friend/" + p.model,
type: sp.SkeletonData
});
}
if (r) {
this.findRes4Entity(r);
c = e.partner2Id;
p = s.getItem(c, "Friend");
this.additionalRes.push({
bundle: l.default.colorAvatars,
path: "friend/" + p.model,
type: sp.SkeletonData
});
}
return [ 2 ];
}
});
});
};
t.prototype.loadBattleRes = function(t, e, o) {
return i(this, void 0, void 0, function() {
var i, r, a, s, p, h, u, f;
return n(this, function(n) {
switch (n.label) {
case 0:
this.panelPath = o;
return [ 4, l.default.loadBundle("ancientbattle") ];

case 1:
i = n.sent();
this.bundle = i;
r = this;
return [ 4, l.default.getFromBundle(i, "deps") ];

case 2:
r.depDic = n.sent().json;
a = [ "common_hit", "escape", "catch", "victoryandfail", "remore", "huajie", "yichu", "hit_04" ];
for (s = 0; s < a.length; ++s) this.addAnimRes(a[s]);
this.findRes4Entity(t);
this.findRes4Entity(e);
p = [ {
bundle: l.default.prefabs,
path: "ultskillpane/UltSkillSelectionPane",
type: cc.Prefab
}, {
bundle: l.default.prefabs,
path: o,
type: cc.Prefab
}, {
bundle: l.default.prefabs,
path: "battle/ItemSelect",
type: cc.Prefab
}, {
bundle: l.default.prefabs,
path: "battle/QuickUse",
type: cc.Prefab
}, {
bundle: l.default.common,
path: "shaders/backMaterial",
type: cc.Material
} ];
(t.partnerId || e.partnerId) && p.push({
bundle: l.default.prefabs,
path: "battle/PartnerActor",
type: cc.Prefab
});
p = p.concat(this.additionalRes);
h = [];
for (u in this.resDic) if (this.resDic[u]) {
f = {
bundle: i,
path: u,
type: this.resDic[u]
};
p.push(f);
} else h.push(u);
if (h.length > 0) {
cc.error("......................缺少资源........................");
cc.error(JSON.stringify(h));
cc.error("......................missing........................");
return [ 2, Promise.reject() ];
}
cc.log("number of items >>>>>>>>>>>>>" + p.length);
return [ 2, new Promise(function(t) {
c.ResMgr.loadGroup(p, null, function() {
t();
});
}) ];
}
});
});
};
t.prototype.nextLoadBattleRes = function(t, e) {
this.findRes4Entity(t);
this.findRes4Entity(e);
var o = [];
(t.partnerId || e.partnerId) && (l.default.prefabs.get("battle/PartnerActor", cc.Prefab) || o.push({
bundle: l.default.prefabs,
path: "battle/PartnerActor",
type: cc.Prefab
}));
var i = [];
for (var n in this.resDic) if (this.resDic[n]) {
var r = {
bundle: this.bundle,
path: n,
type: this.resDic[n]
};
o.push(r);
} else i.push(n);
if (i.length > 0) {
cc.error("......................缺少资源........................");
cc.error(JSON.stringify(i));
cc.error("......................missing........................");
return Promise.reject();
}
return new Promise(function(t) {
c.ResMgr.loadGroup(o, null, function() {
t();
});
});
};
t.prototype.nextRogueLoadBattleRes = function(t, e) {
this.findRes4Entity(t);
this.findRes4Entity(e);
var o = [];
(t.partnerId || e.partnerId) && (l.default.prefabs.get("battle/PartnerActor", cc.Prefab) || o.push({
bundle: l.default.prefabs,
path: "battle/PartnerActor",
type: cc.Prefab
}));
var i = [];
for (var n in this.resDic) if (this.resDic[n]) {
var r = {
bundle: this.bundle,
path: n,
type: this.resDic[n]
};
o.push(r);
} else i.push(n);
if (i.length > 0) {
cc.error("......................缺少资源........................");
cc.error(JSON.stringify(i));
cc.error("......................missing........................");
return Promise.reject();
}
return new Promise(function(t) {
c.ResMgr.loadGroup(o, null, function() {
t();
});
});
};
t.prototype.add2Dic = function(t, e) {
this.bundle.getInfoWithPath(t) ? this.resDic[t] = e : this.resDic[t] = null;
};
t.prototype.findRes4Entity = function(t) {
this.addBasics(t.attackSkillEquipped);
this.findResForAtkID(t.attackSkillEquipped, t);
this.findResForQg(t.qingongSkillID, t);
this.findStateRes(t.neigongSkillID, t);
for (var e = t.ultimateSkills, o = 0; o < e.length; ++o) this.findResForAtkID(e[o], t);
if (t.skillTypeEquipped != r.FIST) {
this.addBasics(t.fistSkillEquipped);
this.findResForAtkID(t.fistSkillEquipped, t);
e = t.fistUltimateSkills;
for (var i = 0; i < e.length; ++i) this.findResForAtkID(e[i], t);
}
for (var n = 0; n < t.itemSkills.length; ++n) this.findResForAtkID(t.itemSkills[n], t);
var l = t.gemSkill;
if (l) for (var c = 0; c < l.length; ++c) this.findResForAtkID(l[c], t);
for (var h in t.equipments) if (E = t.equipments[h]) for (var u = s.getItem(t.equipments[h].getDisplayID(), "item"), f = 0; f < u.BuffSet.length; ++f) this.findStateRes(u.BuffSet[f], t);
if (t.rogueSkills && t.rogueSkills.length > 0) for (var d = 0; d < t.rogueSkills.length; ++d) {
var g = t.rogueSkills[d];
this.findResForAtkID(g, t);
}
t.outwitSkill && this.findResForAtkID(t.outwitSkill, t);
t.partnerSkillId && this.findResForAtkID(t.partnerSkillId, t);
if (t.friendType3Skills && t.friendType3Skills.length > 0) for (d = 0; d < t.friendType3Skills.length; ++d) {
g = t.friendType3Skills[d];
this.findResForAtkID(g, t);
}
if (t.initBuffs && t.initBuffs.length > 0) for (var m = 0; m < t.initBuffs.length; m++) {
var y = t.initBuffs[m];
Array.isArray(y) ? this.findStateResRogueBuff(y[0], t) : this.findStateResRogueBuff(y, t);
}
if (t.initDeBuffs && t.initDeBuffs.length > 0) for (var v = 0; v < t.initDeBuffs.length; v++) {
y = t.initDeBuffs[v];
this.findStateResRogueBuff(y, t);
}
this.findPassives(t);
this.add2Dic("expressions/expression_" + t.sex, cc.Texture2D);
this.add2Dic("expressions/expression_" + t.sex + "_atlas", cc.TextAsset);
if (2 === t.type) {
var _ = "a_" + s.getItem(t.npcID, "npc").ModelID;
this.add2Dic("npclooks/" + _, cc.Texture2D);
this.add2Dic("npclooks/" + _ + "_atlas", cc.TextAsset);
} else if (1 === t.type) {
var S = s.getTable("body")[t.getBodyType()], M = "h_" + t.sex + "_t" + S.head;
this.add2Dic("heads/" + M, cc.Texture2D);
this.add2Dic("heads/" + M + "_atlas", cc.TextAsset);
var I = "f_" + t.sex;
I += "_" + this.getRoleAgeNum(t) + s.getItem(t.getAppearance(), "face").face;
this.add2Dic("faces/" + I, cc.Texture2D);
this.add2Dic("faces/" + I + "_atlas", cc.TextAsset);
var E, T = null != (E = t.getEquipment(a.FAKE_HAIR));
E || (E = t.getEquipment(a.HEAD));
var b = "hair_" + p.MadUtilsTS.getAvblHairID(E) + "_" + (T || 8 != t.school ? 2 == t.sex ? 0 : t.sex : "8");
this.add2Dic("hairs/" + b, cc.Texture2D);
this.add2Dic("hairs/" + b + "_atlas", cc.TextAsset);
}
};
t.prototype.addAnimRes = function(t) {
var e = "anims/" + t + "_json";
this.add2Dic(e, cc.TextAsset);
if (this.depDic.hasOwnProperty(t)) for (var o = this.depDic[t], i = 0; i < o.length; ++i) {
var n = o[i];
this.add2Dic("anims/" + n, cc.Texture2D);
this.add2Dic("anims/" + n + "_atlas", cc.TextAsset);
}
};
t.prototype.findPassives = function(t) {
(r = s.getItem(t.attackSkillEquipped, "skill")).Passivetrigger && this.findStateRes(r.Passivetrigger, t);
var e = s.getItem(t.qingongSkillID, "skill");
e.Passivetrigger && this.findStateRes(e.Passivetrigger, t);
var o = s.getItem(t.neigongSkillID, "skill");
o.Passivetrigger && this.findStateRes(o.Passivetrigger, t);
if (t.titleID) {
var i = s.getItem(t.titleID, "player_title");
i.ispassive && 1 == i.effect[0] && this.findStateRes(i.effect[1], t);
}
if (t.rogueSkills && t.rogueSkills.length > 0) for (var n = 0; n < t.rogueSkills.length; ++n) {
var r, a = t.rogueSkills[n];
(r = s.getItem(a, "skill")).Passivetrigger && this.findStateRes(r.Passivetrigger, t);
}
};
t.prototype.addBasics = function(t) {
switch (s.getItem(t, "skill").Type) {
case r.FIST:
this.addAnimRes("basicfist");
break;

case r.BLADE:
this.addAnimRes("basicblade");
break;

case r.STICK:
this.addAnimRes("basicstick");
break;

case r.SWORD:
this.addAnimRes("basicsword");
break;

case r.WHIP:
this.addAnimRes("basicwhip");
break;

case r.HIDDEN_WEAPON:
this.addAnimRes("basichidden");
}
};
t.prototype.findResForQg = function(t, e) {
var o = s.getItem(t, "skill").act;
if (e.hasOwnProperty("weapToSkinData")) {
var i = s.getItem(e.weapToSkinData[o], "skillskin");
if (i && i.act_ancient && this.depDic.hasOwnProperty(i.act_ancient + "_dg")) {
var n = s.getSkActInfo(t);
n && n.s && this.addAnimRes(i.act_ancient + "_dg");
}
}
var r = s.getSkActInfo(t);
r && r.s && this.addAnimRes(o + "_dg");
this.findStateRes(t, e);
};
t.prototype.findResForAtkID = function(t, e) {
var o = s.getItem(t, "skill").act;
if (e.hasOwnProperty("weapToSkinData")) {
var i = s.getItem(e.weapToSkinData[o], "skillskin");
if (i && i.act_ancient) {
var n = s.getSkActInfo(t);
n.s && this.depDic.hasOwnProperty(i.act_ancient + "_atk") && n.s && this.addAnimRes(i.act_ancient + "_atk");
n.h && this.depDic.hasOwnProperty(i.act_ancient + "_hit") && n.h && this.addAnimRes(i.act_ancient + "_hit");
}
}
var r = s.getSkActInfo(t);
if (r) {
r.s && this.addAnimRes(o + "_atk");
r.h && this.addAnimRes(o + "_hit");
if (r.atk) for (var a = 0; a < r.atk.length; a++) this.addAnimRes(r.atk[a] + "_atk");
if (r.hit) for (a = 0; a < r.hit.length; a++) this.addAnimRes(r.hit[a] + "_hit");
}
this.findStateRes(t, e);
};
t.prototype.findStateRes = function(t, e) {
for (var o = s.getItem(t, "skill"), i = 0; i < o.buffall.length; ++i) {
var n = o.buffall[i], r = s.getItem(n, "buff");
r.act && 0 !== r.act && "0" !== r.act && this.addAnimRes(r.act);
r.settleAct && "" !== r.settleAct && "0" !== r.settleAct && this.addAnimRes(r.settleAct);
if (r.effect && 0 !== r.effect && "0" !== r.effect) {
if ("2025_st" === r.effect) {
this.add2Dic("anims/" + r.effect + "_1", sp.SkeletonData);
this.add2Dic("anims/" + r.effect + "_2", sp.SkeletonData);
}
this.add2Dic("anims/" + r.effect, sp.SkeletonData);
}
if (68 == r.Effect || 249 == r.Effect) {
var a = r.DataN[0];
if (l = s.getSkActInfo(a)) {
l.s && this.addAnimRes(a + "_atk");
l.h && this.addAnimRes(a + "_hit");
}
}
if (214 == r.Effect) {
a = r.DataM[0];
if (l = s.getSkActInfo(a)) {
l.s && this.addAnimRes(a + "_atk");
l.h && this.addAnimRes(a + "_hit");
}
}
if (238 == r.Effect) {
var l;
a = 2421;
if (l = s.getSkActInfo(a)) {
l.s && this.addAnimRes(a + "_atk");
l.h && this.addAnimRes(a + "_hit");
}
}
if (286 == r.Effect || 287 == r.Effect) for (var c = 0; c < r.DataM.length; c++) this.findResForAtkID(r.DataM[c], e);
}
};
t.prototype.findStateResRogueBuff = function(t) {
var e = s.getItem(t, "buff");
e.act && 0 !== e.act && "0" !== e.act && this.addAnimRes(e.act);
e.settleAct && "" !== e.settleAct && "0" !== e.settleAct && this.addAnimRes(e.settleAct);
if (e.effect && 0 !== e.effect && "0" !== e.effect) {
if ("2025_st" === e.effect) {
this.add2Dic("anims/" + e.effect + "_1", sp.SkeletonData);
this.add2Dic("anims/" + e.effect + "_2", sp.SkeletonData);
}
this.add2Dic("anims/" + e.effect, sp.SkeletonData);
}
if (68 == e.Effect || 249 == e.Effect) {
var o = e.DataN[0];
if (i = s.getSkActInfo(o)) {
i.s && this.addAnimRes(o + "_atk");
i.h && this.addAnimRes(o + "_hit");
}
}
if (214 == e.Effect) {
o = e.DataM[0];
if (i = s.getSkActInfo(o)) {
i.s && this.addAnimRes(o + "_atk");
i.h && this.addAnimRes(o + "_hit");
}
}
if (238 == e.Effect) {
var i;
o = 2421;
if (i = s.getSkActInfo(o)) {
i.s && this.addAnimRes(o + "_atk");
i.h && this.addAnimRes(o + "_hit");
}
}
};
t.prototype.dispose = function() {
l.default.prefabs.release(this.panelPath, cc.Prefab);
l.default.prefabs.release("ultskillpane/UltSkillSelectionPane", cc.Prefab);
l.default.prefabs.release("battle/ItemSelect", cc.Prefab);
l.default.prefabs.release("battle/QuickUse", cc.Prefab);
l.default.prefabs.release("battle/PartnerActor", cc.Prefab);
l.default.common.release("shaders/backMaterial", cc.Material);
var t = cc.assetManager.getBundle("ancientbattle");
t && t.releaseAll();
cc.assetManager.removeBundle(t);
};
t.prototype.getRoleAgeNum = function(t) {
var e = "0", o = t.getSkillLv(1124), i = t.getDisplayAge();
if (o > 0) {
var n = s.getItem(o, "level_sever");
n && n.hasOwnProperty("hanyugong") && (i = Math.min(parseInt(n.hanyugong), i));
}
i >= 40 && i < 60 ? e = "1" : i >= 60 && (e = "2");
return e;
};
return t;
}();
o.AncBattleResLoader = u;
cc._RF.pop();
}, {
"../../battlesystem/EquipmentType": "EquipmentType",
"../../battlesystem/SkillTypes": "SkillTypes",
"../../core/resmgr/ResMgr": "ResMgr",
"../../gameconfigs/CFMgr": "CFMgr",
"../../utils/MadUtilsTS": "MadUtilsTS",
"../BundleMgr": "BundleMgr",
"../GameSettings": "GameSettings"
} ],