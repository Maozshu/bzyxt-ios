TowerCostumes: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "77567dE0ZpCZq//8tSAUy9i", "TowerCostumes");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.TowerCostumes = void 0;
var a = t("../../../gameconfigs/CFMgr"), s = t("../../../utils/CryptoMgr"), l = t("../../../core/resmgr/ResMgr"), c = t("../../../mgrs/BundleMgr"), p = t("../../../utils/SpineUtils"), h = cc._decorator, u = h.ccclass, f = h.property, d = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.skeleton = null;
e.nonPic = null;
e.resDic = null;
e.skeletonData = null;
e.dir = "";
return e;
}
e.prototype.onLoad = function() {};
e.prototype.refreshDisplay = function(t, e, o, i, n, r, h, u, f, d) {
var g = this;
void 0 === u && (u = 0);
void 0 === f && (f = "stand_F");
void 0 === d && (d = null);
var m = "roleSpine/";
this.dir = m;
var y = 0 === t ? "Cboy/" : "Cgirl/", v = 0 === t ? "Cboy_atk" : "Cgirl_atk", _ = y + (0 === t ? "Cboy_tower_json" : "Cgirl_tower_json"), S = {
"common/texiao_atlas": cc.TextAsset,
"common/texiao": cc.Texture2D
};
S[y + v] = cc.Texture2D;
S[y + v + "_atlas"] = cc.TextAsset;
S[_] = cc.TextAsset;
S[y + "biaoqing_" + t + "_acc_atlas"] = cc.TextAsset;
S[y + "biaoqing_" + t + "_acc"] = cc.Texture2D;
S[y + "tou_" + t + "_acc_atlas"] = cc.TextAsset;
S[y + "tou_" + t + "_acc"] = cc.Texture2D;
S[y + e + "_" + t + "_acc_json"] = cc.TextAsset;
S[y + e + "_" + t + "_acc_atlas"] = cc.TextAsset;
S[y + e + "_" + t + "_acc"] = cc.Texture2D;
if (o) {
S[y + o + "_" + t + "_acc_atlas"] = cc.TextAsset;
S[y + o + "_" + t + "_acc"] = cc.Texture2D;
S[y + o + "_" + t + "_acc_json"] = cc.TextAsset;
}
var M = null;
if (i) if (1e3 != i && 0 != i) if ((M = a.getItem(i, "item")) && 1e3 != M.equip) {
if ((i = M.equip) > 0) {
S["common/" + i + "_acc_atlas"] = cc.TextAsset;
S["common/" + i + "_acc"] = cc.Texture2D;
}
} else i = 0; else i = 0;
var I = a.getItem(i, "item"), E = 0;
I && (E = I.WeaponType);
if (u) {
var T = a.getItem(u, "weaponskin");
if (T) {
if (i) {
delete S["common/" + i + "_acc_atlas"];
delete S["common/" + i + "_acc"];
}
i = T.equip;
E = T.WeaponType;
if (i > 0) {
S["common/" + i + "_acc_atlas"] = cc.TextAsset;
S["common/" + i + "_acc"] = cc.Texture2D;
}
}
}
var b = [];
for (var C in S) b.push({
path: m + C,
type: S[C],
bundle: c.default.avatars
});
l.ResMgr.loadGroup(b, null, function() {
var l = c.default.avatars;
for (var u in S) {
var M = l.get(m + u, S[u]);
null == M || M.addRef();
}
if (cc.isValid(g.node, !0)) {
var I = l.get(m + _, cc.TextAsset).text, T = e ? l.get(m + y + e + "_" + t + "_acc_json", cc.TextAsset).text : null, b = o ? l.get(m + y + o + "_" + t + "_acc_json", cc.TextAsset).text : null, C = r.toString().split(","), A = a.getItem(C[0], "body"), k = 2 == h ? "F_tou2" : "F_tou0", N = "C_tou0";
if (1 == A.head) {
k = 2 == h ? "pang_F_tou2" : "pang_F_tou0";
N = "tou2_15";
} else if (5 == A.head) {
k = 2 == h ? "shou_F_tou2" : "shou_F_tou0";
N = "tou2_5";
}
if (C.length > 1 && parseInt(C[1]) > 0) {
k = k + "_" + C[1];
N = N + "_" + C[1];
}
var R = m + y, D = l.get(R + v + "_atlas", cc.TextAsset).text;
D += l.get(m + "common/texiao_atlas", cc.TextAsset).text;
D += l.get(R + e + "_" + t + "_acc_atlas", cc.TextAsset).text;
D += l.get(R + "biaoqing_" + t + "_acc_atlas", cc.TextAsset).text;
D += l.get(R + "tou_" + t + "_acc_atlas", cc.TextAsset).text;
var P = [ l.get(R + v, cc.Texture2D), l.get(m + "common/texiao", cc.Texture2D), l.get(R + e + "_" + t + "_acc", cc.Texture2D), l.get(R + "biaoqing_" + t + "_acc", cc.Texture2D), l.get(R + "tou_" + t + "_acc", cc.Texture2D) ], O = [ v + ".png", "texiao.png", e + "_" + t + "_acc.png", "biaoqing_" + t + "_acc.png", "tou_" + t + "_acc.png" ];
if (o) {
D += l.get(R + o + "_" + t + "_acc_atlas", cc.TextAsset).text;
P.push(l.get(R + o + "_" + t + "_acc", cc.Texture2D));
O.push(o + "_" + t + "_acc.png");
}
if (i && 1e3 != i) {
D += l.get(m + "common/" + i + "_acc_atlas", cc.TextAsset).text;
P.push(l.get(m + "common/" + i + "_acc", cc.Texture2D));
O.push(i + "_acc.png");
}
for (var B = "", w = 0; w < O.length; ++w) B += O[w].split(".")[0];
B += k + n + o + i;
var L = s.md5(B), U = p.SpineUtils.createSkeletonJson(I, null, T, b, i, n, k, E, N);
U.skeleton.hash = L;
var x = new sp.SkeletonData();
x.skeletonJson = U;
x.atlasText = D;
x.textures = P;
x.textureNames = O;
g.skeleton.skeletonData = x;
g.nonPic.getComponent(cc.Sprite).enabled = !1;
g.skeleton.setSkin(e.toString());
g.skeleton.setAnimation(0, f, !0);
g.cleanupRes();
g.skeletonData = x;
g.resDic = S;
d && d();
} else g.cleanupRes();
});
};
e.prototype.setAnimation = function(t, e) {
void 0 === t && (t = !0);
this.skeleton.setAnimation(0, e, t);
};
e.prototype.cleanupRes = function() {
if (this.skeletonData) {
this.skeletonData.destroy();
this.skeletonData = null;
}
if (this.resDic) {
for (var t in this.resDic) {
var e = c.default.avatars.get(this.dir + t, this.resDic[t]);
null == e || e.decRef();
}
this.resDic = null;
}
};
e.prototype.onDestroy = function() {
this.cleanupRes();
};
r([ f(sp.Skeleton) ], e.prototype, "skeleton", void 0);
r([ f(cc.Node) ], e.prototype, "nonPic", void 0);
return r([ u ], e);
}(cc.Component);
o.TowerCostumes = d;
cc._RF.pop();
}, {
"../../../core/resmgr/ResMgr": "ResMgr",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../mgrs/BundleMgr": "BundleMgr",
"../../../utils/CryptoMgr": "CryptoMgr",
"../../../utils/SpineUtils": "SpineUtils"
} ],