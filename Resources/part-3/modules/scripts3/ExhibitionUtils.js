ExhibitionUtils: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ab7b5ArEgtOoqeOCY7/+bua", "ExhibitionUtils");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.exhibitionUtils = void 0;
var i = t("../../../../scripts/core/resmgr/ResMgr"), s = t("../../../../scripts/gui/battle/btcomps/actorresmgrs/PlayerResMgr"), n = t("../../../../scripts/models/vos/PlayerInfo"), r = t("../../../../scripts/utils/MadUtilsTS"), a = t("../../../../scripts/utils/SFightUtils"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../scripts/utils/CryptoMgr"), l = function() {
function t() {
this._hitJsonName = null;
}
t.prototype.getSkeletonDataBySkill = function(t, e, o, l, h) {
var u = this;
void 0 === e && (e = 0);
void 0 === o && (o = null);
void 0 === h && (h = 0);
this._hitJsonName = [];
l > 9 && (l = 0);
return new Promise(function(d) {
var g = null, m = null, f = n.playerInfo.entity, y = r.MadUtilsTS.getSkinID(f), v = r.MadUtilsTS.getFaceStr(f), _ = r.MadUtilsTS.getHeadStr(f), M = r.MadUtilsTS.getHairID(f), C = cc.assetManager.getBundle("singlebattle"), I = c.getItem(t, "skill"), b = r.MadUtilsTS.skillT2WeaponT(I.Type), N = c.getItem(l + 1, "schooluniform");
y = N.uniform2;
M = 1 == e ? N.uniform1 : N.uniform0;
var T = {
hands_atlas: cc.TextAsset,
hands: cc.Texture2D,
hands_huanyushou_atlas: cc.TextAsset,
hands_huanyushou: cc.Texture2D,
"tx/hittx_atlas": cc.TextAsset,
"tx/hittx": cc.Texture2D,
"hairs/hair_2600_0_atlas": cc.TextAsset,
"hairs/hair_2600_0": cc.Texture2D,
"faces/face_f2_0_atlas": cc.TextAsset,
"faces/face_f2_0": cc.Texture2D,
"touxing/tou_normal_atlas": cc.TextAsset,
"touxing/tou_normal": cc.Texture2D,
"weapons/wuqi_2_atlas": cc.TextAsset,
"weapons/wuqi_2": cc.Texture2D,
"common/tongyong_json": cc.TextAsset,
"common/common_actions": cc.JsonAsset,
"tx/commontx_atlas": cc.TextAsset,
"tx/commontx": cc.Texture2D
}, R = r.MadUtilsTS.getBasicWeapon(b);
if (o) for (var P = 0; P < o.length; P++) {
g = o[P][1];
switch (parseInt(g)) {
case 0:
M = o[P][2];
break;

case 1:
v = o[P][2];
break;

case 2:
_ = o[P][2];
break;

case 8:
R = o[P][2];
}
m = o[P][2];
}
if (R) {
var S = "weapons/wuqi_" + R;
T[S] = cc.Texture2D;
T[S + "_atlas"] = cc.TextAsset;
}
if (f.weaponskinId) {
var E = c.getItem(f.weaponskinId, "weaponskin");
if (E && "0" != E.weaponFightSkin && "" != E.weaponFightSkin) {
var L = "weapons/wuqi_" + E.weaponFightSkin;
if (C.getInfoWithPath(L)) {
T[L] = cc.Texture2D;
T[L + "_atlas"] = cc.TextAsset;
}
}
}
var k = {}, B = e;
2 == e && (e = 0);
var A = e, w = (0 !== y && C.getInfoWithPath("bodies/" + y + "_" + A + "/battleactor_common") ? y : "2700") + "_" + A;
T["bodies/" + w + "/battleactor_common_atlas"] = cc.TextAsset;
T["bodies/" + w + "/battleactor_common"] = cc.Texture2D;
T["bodies/2700_0/battleactor_common_atlas"] = cc.TextAsset;
T["bodies/2700_0/battleactor_common"] = cc.Texture2D;
var U = "expressions/expression_" + e;
T[U + "_atlas"] = cc.TextAsset;
T[U] = cc.Texture2D;
if ("expressions/expression_0" != U) {
T["expressions/expression_0_atlas"] = cc.TextAsset;
T["expressions/expression_0"] = cc.Texture2D;
}
T["naked/naked_0_atlas"] = cc.TextAsset;
T["naked/naked_0"] = cc.Texture2D;
T["naked/naked_1_atlas"] = cc.TextAsset;
T["naked/naked_1"] = cc.Texture2D;
if (B != f.sex) {
var O = v.length - 1, D = v.substring(0, O);
v = 2 == f.sex && 0 == B ? D + f.sex : D + B;
}
var x = "faces/" + v;
T[x + "_atlas"] = cc.TextAsset;
T[x] = cc.Texture2D;
2 == g && (_ = m);
T[(x = "touxing/" + _) + "_atlas"] = cc.TextAsset;
T[x] = cc.Texture2D;
0 == g && (M = m);
T[x = "hairs/hair_" + M + "_" + e] = cc.Texture2D;
T[x + "_atlas"] = cc.TextAsset;
var F = a.SFightUtils.getFolder(t);
k[F + a.SFightUtils.getNAttackFile(t)] = T[F + a.SFightUtils.getNAttackFile(t)] = cc.TextAsset;
k["hits/hit_json"] = T["hits/hit_json"] = cc.TextAsset;
var j = a.SFightUtils.getTx(t);
if (j) {
T["tx/" + j] = cc.Texture2D;
T["tx/" + j + "_atlas"] = cc.TextAsset;
}
var G = 0;
G = h > 0 ? c.getItem(h, "skillskin").act : t;
var H = c.getItem(G, "ActconfigNew");
console.log("当前技能id" + t);
if (H) {
for (P = 0; P < H.BaseID.length; ++P) "0" !== (q = H.BaseID[P]) && "" !== q && "Chiyao" !== q && "eatchocolate" !== q && (k[F + q] = T[F + q] = cc.JsonAsset);
for (P = 0; P < H.HoldID.length; ++P) {
var q;
"0" !== (q = H.HoldID[P]) && "" !== q && (k[F + q] = T[F + q] = cc.JsonAsset);
}
var W = [];
for (var V in T) W.push({
bundle: C,
path: V,
type: T[V]
});
i.ResMgr.loadGroup(W, null, function() {
var n = {}, r = cc.assetManager.getBundle("singlebattle");
if (r) {
for (var c in k) do {
var l = null;
if (k[c] == cc.JsonAsset) {
var h = r.get(c);
if (!h) continue;
var g = h.json;
if (g.bones) {
g.events && u.findEffInEvents(g.events, n);
continue;
}
l = g;
} else {
var m = r.get(c).text;
l = JSON.parse(m).animations;
}
for (var y in l) {
var _ = l[y];
_.events && u.findEffInEvents(_.events, n);
}
} while (0);
var N = [];
for (var c in n) N.push(n[c]);
if (0 != N.length) i.ResMgr.loadGroup(N, null, function() {
var i = null, n = 0;
if (2211 == t) {
var c = r.get("common/tongyong_json").text;
i = JSON.parse(c);
var l = r.get("common/common_actions").json;
for (var h in l) i.animations[h] = l[h];
} else {
c = r.get(F + a.SFightUtils.getNAttackFile(t)).text;
i = JSON.parse(c);
for (var g = 0; g < H.BaseID.length; ++g) {
var m = H.BaseID[g];
if ("eatchocolate" != m) {
var y = r.get(F + m).json;
if (3 !== I.Type1) for (var h in y) i.animations[h] = y[h]; else {
i.animations[m] = y;
n++;
}
}
}
}
var _ = new s.PlayerResMgr();
_.init(f);
var N = _.getMenpaiAtlases(b, o, M, w), R = _.getMenpaiTextures(b, o, M, w), P = _.getMenpaiTextureNames(b, o, M, w);
if (B != f.sex) {
N = _.getChangeSexBasicAtlases(b, e, M, v, w, o);
R = _.getChangeSexBasicTextures(b, e, M, v, w, o);
P = _.getChangeSexBasicTextureNames(b, e, M, v, w, o);
}
var S = a.SFightUtils.getTxBySkType(I.Type);
N.push("tx/" + S + "_atlas");
R.push(C.get("tx/" + S));
P.push(S + ".png");
if (2211 == t) {
N.push("tx/commontx_atlas");
R.push(C.get("tx/commontx"));
P.push("commontx.png");
}
var E = "";
for (g = 0; g < N.length; ++g) E += C.get(N[g], cc.TextAsset).text;
var L = [], k = new sp.SkeletonData(), A = "";
for (g = 0; g < P.length; ++g) A += P[g].split(".")[0];
A += new Date().getTime();
var U = p.md5(A);
i.skeleton.hash = U;
k.skeletonJson = i;
k.atlasText = E;
k.textures = R;
k.textureNames = P;
k.scale = .25;
L.push(k);
var O = r.get("hits/hit_json").text, D = JSON.parse(O);
console.log("hitAnimName" + u._hitJsonName);
if (u._hitJsonName.length > 0) for (g = 0; g < u._hitJsonName.length; g++) D.animations[u._hitJsonName[g]] = r.get("hits/" + u._hitJsonName[g]).json;
N = _.getEnemyAtlases();
R = _.getEnemyTextures();
P = _.getEnemyTextureNames();
N.push("tx/hittx_atlas");
R.push(r.get("tx/hittx"));
P.push("hittx.png");
var x = "";
for (g = 0; g < N.length; ++g) x += C.get(N[g], cc.TextAsset).text;
var j = new sp.SkeletonData(), G = "";
for (g = 0; g < P.length; ++g) G += P[g].split(".")[0];
G += new Date().getTime();
U = p.md5(G);
D.skeleton.hash = U;
j.skeletonJson = D;
j.atlasText = x;
j.textures = R;
j.textureNames = P;
j.scale = .25;
L.push(j);
var q = {};
q.skeletonData = L;
q.resDic = T;
q.AnimNum = n;
d(q);
}); else {
var R = 0, P = null;
if (2211 == t) {
var S = r.get("common/tongyong_json").text;
P = JSON.parse(S);
var E = r.get("common/common_actions").json;
for (var c in E) if ("eatchocolate" == c) {
P.animations[c] = E[c];
break;
}
} else {
S = r.get(F + a.SFightUtils.getNAttackFile(t)).text;
P = JSON.parse(S);
for (var L = 0; L < H.BaseID.length; ++L) {
var A = H.BaseID[L];
if ("eatchocolate" != A) {
var U = r.get(F + A).json;
if (3 !== I.Type1) for (var c in U) P.animations[c] = U[c]; else {
P.animations[A] = U;
R++;
}
}
}
}
var O = new s.PlayerResMgr();
O.init(f);
var D = O.getMenpaiAtlases(b, o, M, w), x = O.getMenpaiTextures(b, o, M, w), j = O.getMenpaiTextureNames(b, o, M, w), G = a.SFightUtils.getTxBySkType(I.Type);
D.push("tx/" + G + "_atlas");
x.push(C.get("tx/" + G));
j.push(G + ".png");
if (2211 == t) {
D.push("tx/commontx_atlas");
x.push(C.get("tx/commontx"));
j.push("commontx.png");
}
var q = "";
for (L = 0; L < D.length; ++L) q += C.get(D[L], cc.TextAsset).text;
var W = [], V = new sp.SkeletonData(), K = "";
for (L = 0; L < j.length; ++L) K += j[L].split(".")[0];
K += new Date().getTime();
var Y = p.md5(K);
P.skeleton.hash = Y;
V.skeletonJson = P;
V.atlasText = q;
V.textures = x;
V.textureNames = j;
V.scale = .25;
W.push(V);
var J = r.get("hits/hit_json").text, Q = JSON.parse(J);
console.log("hitAnimName" + u._hitJsonName);
if (u._hitJsonName.length > 0) for (L = 0; L < u._hitJsonName.length; L++) Q.animations[u._hitJsonName[L]] = r.get("hits/" + u._hitJsonName[L]).json;
D = O.getEnemyAtlases();
x = O.getEnemyTextures();
j = O.getEnemyTextureNames();
D.push("tx/hittx_atlas");
x.push(r.get("tx/hittx"));
j.push("hittx.png");
var X = "";
for (L = 0; L < D.length; ++L) X += C.get(D[L], cc.TextAsset).text;
var z = new sp.SkeletonData(), Z = "";
for (L = 0; L < j.length; ++L) Z += j[L].split(".")[0];
Z += new Date().getTime();
Y = p.md5(Z);
Q.skeleton.hash = Y;
z.skeletonJson = Q;
z.atlasText = X;
z.textures = x;
z.textureNames = j;
z.scale = .25;
W.push(z);
var $ = {};
$.skeletonData = W;
$.resDic = T;
$.AnimNum = R;
d($);
}
}
});
} else console.error("skillID:" + t + " has no config in ActconfigNew");
});
};
t.prototype.findEffInEvents = function(t, e) {
for (var o = cc.assetManager.getBundle("singlebattle"), i = 0; i < t.length; ++i) {
var s = t[i].name;
if (s.indexOf("effect_") >= 0) {
var n = s.split("_")[1];
if ("huajieatk" == n) break;
e[n] = {
bundle: o,
path: "tx/" + n + "/" + n,
type: sp.SkeletonData
};
} else if (s.indexOf("sfx_") < 0 && (0 == s.indexOf("hit") || s.indexOf("_hit") > 0) && "hit00_fall" !== s && "hit00_off" !== s) {
var r = s.split("-")[0];
this._hitJsonName.indexOf(r) < 0 && this._hitJsonName.push(r);
e[r] = {
bundle: o,
path: "hits/" + r,
type: cc.JsonAsset
};
}
}
};
return t;
}();
o.exhibitionUtils = new l();
cc._RF.pop();
}, {
"../../../../scripts/core/resmgr/ResMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gui/battle/btcomps/actorresmgrs/PlayerResMgr": void 0,
"../../../../scripts/models/vos/PlayerInfo": void 0,
"../../../../scripts/utils/CryptoMgr": void 0,
"../../../../scripts/utils/MadUtilsTS": void 0,
"../../../../scripts/utils/SFightUtils": void 0
} ],