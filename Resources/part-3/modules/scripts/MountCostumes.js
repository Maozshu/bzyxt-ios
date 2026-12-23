MountCostumes: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a79ca7lDJlIsq22HSkhviml", "MountCostumes");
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
o.MountCostumes = void 0;
var a = t("../../../gameconfigs/CFMgr"), s = t("../../../utils/CryptoMgr"), l = t("../../../core/resmgr/ResMgr"), c = t("../../../mgrs/BundleMgr"), p = t("../../../utils/SpineUtils"), h = t("../../../models/ColorVerModel"), u = cc._decorator, f = u.ccclass, d = u.property, g = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.skeleton = null;
e.nonPic = null;
e.dir = "";
e.resDic = null;
e.skeletonData = null;
e.skeletonAData = null;
e.playName = "qi_stand_F";
e.mountId = 1001;
e.hashAB = "";
return e;
}
e.prototype.onLoad = function() {};
e.prototype.refreshPartnerADisplay = function(t, e) {
var o = this;
void 0 === t && (t = "qi_stand_F");
void 0 === e && (e = null);
this.mountId = 1002;
c.default.avatars.load("newActionRes/mount_1002", sp.SkeletonData, function(i, n) {
n.addRef();
if (cc.isValid(o.node, !0)) {
o.skeleton.skeletonData = n;
o.skeleton.setAnimation(0, t, !0);
if (o.skeletonAData) {
o.skeletonAData.decRef();
o.skeletonAData = null;
}
o.skeletonAData = n;
e && e();
} else n.decRef();
});
};
e.prototype.refreshPartnerABDisplay = function(t, e, o, i, n) {
var r = this;
void 0 === t && (t = "qi_stand_F");
void 0 === n && (n = null);
this.mountId = 1002;
var a = "friend/";
this.dir = a;
var u = 0 === e ? "boy/" : "girl/", f = 0 === e ? "Cboy_atk" : "Cgirl_atk", d = u + "walk_json", g = {
"common/texiao_atlas": cc.TextAsset,
"common/texiao": cc.Texture2D
};
g[u + f] = cc.Texture2D;
g[u + f + "_atlas"] = cc.TextAsset;
g[d] = cc.TextAsset;
g[u + o + "_" + e + "_acc_json"] = cc.TextAsset;
g[u + o + "_" + e + "_acc_atlas"] = cc.TextAsset;
g[u + o + "_" + e + "_acc"] = cc.Texture2D;
if (i) {
g[u + i + "_" + e + "_acc_atlas"] = cc.TextAsset;
g[u + i + "_" + e + "_acc"] = cc.Texture2D;
g[u + i + "_" + e + "_acc_json"] = cc.TextAsset;
}
var m = [];
for (var y in g) m.push({
path: a + y,
type: g[y],
bundle: c.default.avatars
});
m.push({
path: "newActionRes/mount_1002",
type: sp.SkeletonData,
bundle: c.default.avatars
});
l.ResMgr.loadGroup(m, null, function() {
var l = c.default.avatars;
for (var m in g) {
var y = l.get(a + m, g[m]);
null == y || y.addRef();
}
if (cc.isValid(r.node, !0)) {
var v = l.get(a + d, cc.TextAsset).text, _ = o ? l.get(a + u + o + "_" + e + "_acc_json", cc.TextAsset).text : null, S = i ? l.get(a + u + i + "_" + e + "_acc_json", cc.TextAsset).text : null, M = a + u, I = l.get(M + f + "_atlas", cc.TextAsset).text;
I += l.get(M + o + "_" + e + "_acc_atlas", cc.TextAsset).text;
var E = [ l.get(M + f, cc.Texture2D), l.get(M + o + "_" + e + "_acc", cc.Texture2D) ], T = [ f + ".png", o + "_" + e + "_acc.png" ];
if (i) {
I += l.get(M + i + "_" + e + "_acc_atlas", cc.TextAsset).text;
E.push(l.get(M + i + "_" + e + "_acc", cc.Texture2D));
T.push(i + "_" + e + "_acc.png");
}
var b = l.get("newActionRes/mount_1002", sp.SkeletonData);
b.addRef();
var C = p.SpineUtils.createSkeletonJson(v, null, _, S, 0, null, null, 0, ""), A = p.SpineUtils.createSkeletonABJson(b.skeletonJson, C, "qima"), k = new sp.SkeletonData();
k.textureNames = b.textureNames.concat(T);
for (var N = "", R = 0; R < k.textureNames.length; ++R) N += k.textureNames[R].split(".")[0];
N += h.ColorVerModel.colorState;
var D = s.md5(N);
A.skeleton.hash = D;
k.skeletonJson = A;
k.atlasText = I + b.atlasText;
k.textures = b.textures.concat(E);
r.skeleton.skeletonData = k;
r.skeleton.setSkin(o.toString());
r.skeleton.setAnimation(0, t, !0);
r.cleanupRes();
r.skeletonData = k;
r.skeletonAData = b;
r.resDic = g;
n && n();
} else r.cleanupRes();
});
};
e.prototype.getRefreshADisplayPromise = function(t, e) {
var o = this;
void 0 === t && (t = "qi_stand_F");
return new Promise(function(i) {
o.refreshADisplay(t, e, i);
});
};
e.prototype.refreshADisplay = function(t, e, o) {
var i = this;
void 0 === t && (t = "qi_stand_F");
void 0 === o && (o = null);
this.mountId = e;
this.playName = t;
c.default.avatars.load("newActionRes/mount_" + e, sp.SkeletonData, function(e, n) {
n.addRef();
if (cc.isValid(i.node, !0)) {
i.skeleton.skeletonData = n;
i.skeleton.setAnimation(0, t, !0);
if (i.skeletonAData) {
i.skeletonAData.decRef();
i.skeletonAData = null;
}
i.skeletonAData = n;
o && o();
} else n.decRef();
});
};
e.prototype.getRefreshABDisplayPromise = function(t, e, o, i, n, r, a, s, l, c) {
var p = this;
void 0 === t && (t = "qi_stand_F");
void 0 === c && (c = 0);
return new Promise(function(h) {
p.refreshABDisplay(t, e, o, i, n, r, a, s, l, c, h);
});
};
e.prototype.refreshABDisplay = function(t, e, o, i, n, r, u, f, d, g, m) {
var y = this;
void 0 === t && (t = "qi_stand_F");
void 0 === g && (g = 0);
void 0 === m && (m = null);
this.playName = t;
this.mountId = e;
var v = "roleSpine/";
this.dir = v;
var _ = [], S = 0 === o ? "Cboy/" : "Cgirl/", M = 0 === o ? "Cboy_atk" : "Cgirl_atk", I = S + (0 === o ? "Cboy_qi_run_json" : "Cgirl_qi_run_json"), E = {
"common/texiao_atlas": cc.TextAsset,
"common/texiao": cc.Texture2D
};
E[S + M] = cc.Texture2D;
E[S + M + "_atlas"] = cc.TextAsset;
E[I] = cc.TextAsset;
E[S + "biaoqing_" + o + "_acc_atlas"] = cc.TextAsset;
E[S + "biaoqing_" + o + "_acc"] = cc.Texture2D;
E[S + "tou_" + o + "_acc_atlas"] = cc.TextAsset;
E[S + "tou_" + o + "_acc"] = cc.Texture2D;
E[S + i + "_" + o + "_acc_json"] = cc.TextAsset;
E[S + i + "_" + o + "_acc_atlas"] = cc.TextAsset;
E[S + i + "_" + o + "_acc"] = cc.Texture2D;
if (n) {
E[S + n + "_" + o + "_acc_atlas"] = cc.TextAsset;
E[S + n + "_" + o + "_acc"] = cc.Texture2D;
E[S + n + "_" + o + "_acc_json"] = cc.TextAsset;
}
var T = null;
if (r) if (1e3 != r && 0 != r) if ((T = a.getItem(r, "item")) && 1e3 != T.equip) {
if ((r = T.equip) > 0) {
E["common/" + r + "_acc_atlas"] = cc.TextAsset;
E["common/" + r + "_acc"] = cc.Texture2D;
}
} else r = 0; else r = 0;
var b = a.getItem(r, "item"), C = 0;
b && (C = b.WeaponType);
if (g) {
var A = a.getItem(g, "weaponskin");
if (A) {
if (r) {
delete E["common/" + r + "_acc_atlas"];
delete E["common/" + r + "_acc"];
}
r = A.equip;
C = A.WeaponType;
if (r > 0) {
E["common/" + r + "_acc_atlas"] = cc.TextAsset;
E["common/" + r + "_acc"] = cc.Texture2D;
}
}
}
for (var k in E) _.push({
path: v + k,
type: E[k],
bundle: c.default.avatars
});
_.push({
path: "newActionRes/mount_" + e,
type: sp.SkeletonData,
bundle: c.default.avatars
});
l.ResMgr.loadGroup(_, null, function() {
var l = c.default.avatars;
for (var g in E) null == (G = l.get(v + g, E[g])) || G.addRef();
if (cc.isValid(y.node, !0)) {
var _ = l.get(v + I, cc.TextAsset).text, T = i ? l.get(v + S + i + "_" + o + "_acc_json", cc.TextAsset).text : null, b = n ? l.get(v + S + n + "_" + o + "_acc_json", cc.TextAsset).text : null, A = f.toString().split(","), k = a.getItem(A[0], "body"), N = 2 == d ? "F_tou2" : "F_tou0", R = "C_tou0";
if (1 == k.head) {
N = 2 == d ? "pang_F_tou2" : "pang_F_tou0";
R = "tou2_15";
} else if (5 == k.head) {
N = 2 == d ? "shou_F_tou2" : "shou_F_tou0";
R = "tou2_5";
}
if (A.length > 1 && parseInt(A[1]) > 0) {
N = N + "_" + A[1];
R = R + "_" + A[1];
}
var D = v + S, P = l.get(D + M + "_atlas", cc.TextAsset).text;
P += l.get(v + "common/texiao_atlas", cc.TextAsset).text;
P += l.get(D + i + "_" + o + "_acc_atlas", cc.TextAsset).text;
P += l.get(D + "biaoqing_" + o + "_acc_atlas", cc.TextAsset).text;
P += l.get(D + "tou_" + o + "_acc_atlas", cc.TextAsset).text;
var O = [ l.get(D + M, cc.Texture2D), l.get(v + "common/texiao", cc.Texture2D), l.get(D + i + "_" + o + "_acc", cc.Texture2D), l.get(D + "biaoqing_" + o + "_acc", cc.Texture2D), l.get(D + "tou_" + o + "_acc", cc.Texture2D) ], B = [ M + ".png", "texiao.png", i + "_" + o + "_acc.png", "biaoqing_" + o + "_acc.png", "tou_" + o + "_acc.png" ];
if (n) {
P += l.get(D + n + "_" + o + "_acc_atlas", cc.TextAsset).text;
O.push(l.get(D + n + "_" + o + "_acc", cc.Texture2D));
B.push(n + "_" + o + "_acc.png");
}
if (r && 1e3 != r) {
P += l.get(v + "common/" + r + "_acc_atlas", cc.TextAsset).text;
O.push(l.get(v + "common/" + r + "_acc", cc.Texture2D));
B.push(r + "_acc.png");
}
var w = l.get("newActionRes/mount_" + e, sp.SkeletonData);
w.addRef();
var L = p.SpineUtils.createSkeletonJson(_, null, T, b, r, u, N, C, R), U = p.SpineUtils.createSkeletonABJson(w.skeletonJson, L, "qima"), x = new sp.SkeletonData();
B = B.concat(w.textureNames);
for (var F = "", H = 0; H < B.length; ++H) F += B[H].split(".")[0];
F += N + u + n + r + h.ColorVerModel.colorState;
var j = s.md5(F);
if (y.hashAB == j) {
if (y.skeletonAData) {
y.skeletonAData.decRef();
y.skeletonAData = null;
}
if (y.resDic) {
for (var g in y.resDic) {
var G;
null == (G = c.default.avatars.get(y.dir + g, y.resDic[g])) || G.decRef();
}
y.resDic = null;
}
y.skeletonAData = w;
y.resDic = E;
y.hashAB = j;
} else {
y.hashAB = j;
U.skeleton.hash = j;
x.skeletonJson = U;
x.atlasText = P + w.atlasText;
x.textures = O.concat(w.textures);
x.textureNames = B;
y.skeleton.skeletonData = x;
y.skeleton.setSkin(i.toString());
y.skeleton.setAnimation(0, t, !0);
y.cleanupRes();
y.skeletonData = x;
y.skeletonAData = w;
y.resDic = E;
}
m && m();
} else y.cleanupRes();
});
};
e.prototype.setAnimation = function(t, e) {
void 0 === t && (t = !0);
this.skeleton.setAnimation(0, e, t);
};
e.prototype.cleanupRes = function() {
if (this.skeletonAData) {
this.skeletonAData.decRef();
this.skeletonAData = null;
}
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
r([ d(sp.Skeleton) ], e.prototype, "skeleton", void 0);
r([ d(cc.Node) ], e.prototype, "nonPic", void 0);
return r([ f ], e);
}(cc.Component);
o.MountCostumes = g;
cc._RF.pop();
}, {
"../../../core/resmgr/ResMgr": "ResMgr",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../mgrs/BundleMgr": "BundleMgr",
"../../../models/ColorVerModel": "ColorVerModel",
"../../../utils/CryptoMgr": "CryptoMgr",
"../../../utils/SpineUtils": "SpineUtils"
} ],