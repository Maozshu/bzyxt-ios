DoubleCostumes: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "07d01jpQ6BGBJnWMyurwGz7", "DoubleCostumes");
var i, s = this && this.__extends || (i = function(t, e) {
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
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.DoubleCostumes = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/utils/CryptoMgr"), c = t("../../../../scripts/core/resmgr/ResMgr"), p = t("../../../../scripts/mgrs/BundleMgr"), l = t("../../../../scripts/utils/SpineUtils"), h = cc._decorator, u = h.ccclass, d = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.skeleton = null;
e.skeleton1 = null;
e.nonPic = null;
e.resDic = null;
e.skeletonData = null;
e.resDic1 = null;
e.skeletonData1 = null;
e.dir = "";
return e;
}
e.prototype.onLoad = function() {};
e.prototype.refreshDisplay = function(t, e, o, i, s, n, h, u, d, g) {
var m = this;
void 0 === u && (u = 0);
void 0 === d && (d = "stand_F");
void 0 === g && (g = null);
var f = "roleSpine/";
this.dir = f;
var y = 0 === t ? "Cboy/" : "Cgirl/", v = 0 === t ? "Cboy_atk" : "Cgirl_atk", _ = y + (0 === t ? "Cboy_school_json" : "Cgirl_school_json"), M = {
"common/texiao_atlas": cc.TextAsset,
"common/texiao": cc.Texture2D
};
M[y + v] = cc.Texture2D;
M[y + v + "_atlas"] = cc.TextAsset;
M[_] = cc.TextAsset;
M[y + "biaoqing_" + t + "_acc_atlas"] = cc.TextAsset;
M[y + "biaoqing_" + t + "_acc"] = cc.Texture2D;
M[y + "tou_" + t + "_acc_atlas"] = cc.TextAsset;
M[y + "tou_" + t + "_acc"] = cc.Texture2D;
M[y + e + "_" + t + "_acc_json"] = cc.TextAsset;
M[y + e + "_" + t + "_acc_atlas"] = cc.TextAsset;
M[y + e + "_" + t + "_acc"] = cc.Texture2D;
if (o) {
M[y + o + "_" + t + "_acc_atlas"] = cc.TextAsset;
M[y + o + "_" + t + "_acc"] = cc.Texture2D;
M[y + o + "_" + t + "_acc_json"] = cc.TextAsset;
}
var C = null;
if (i) if (1e3 != i && 0 != i) if ((C = r.getItem(i, "item")) && 1e3 != C.equip) {
if ((i = C.equip) > 0) {
M["common/" + i + "_acc_atlas"] = cc.TextAsset;
M["common/" + i + "_acc"] = cc.Texture2D;
}
} else i = 0; else i = 0;
var I = r.getItem(i, "item"), b = 0;
I && (b = I.WeaponType);
if (u) {
var N = r.getItem(u, "weaponskin");
if (N) {
if (i) {
delete M["common/" + i + "_acc_atlas"];
delete M["common/" + i + "_acc"];
}
i = N.equip;
b = N.WeaponType;
if (i > 0) {
M["common/" + i + "_acc_atlas"] = cc.TextAsset;
M["common/" + i + "_acc"] = cc.Texture2D;
}
}
}
var T = [];
for (var R in M) T.push({
path: f + R,
type: M[R],
bundle: p.default.avatars
});
c.ResMgr.loadGroup(T, null, function() {
var c = p.default.avatars;
for (var u in M) {
var C = c.get(f + u, M[u]);
null == C || C.addRef();
}
if (cc.isValid(m.node, !0)) {
var I = c.get(f + _, cc.TextAsset).text, N = e ? c.get(f + y + e + "_" + t + "_acc_json", cc.TextAsset).text : null, T = o ? c.get(f + y + o + "_" + t + "_acc_json", cc.TextAsset).text : null, R = n.toString().split(","), P = r.getItem(R[0], "body"), S = 2 == h ? "F_tou2" : "F_tou0", E = "C_tou0";
if (1 == P.head) {
S = 2 == h ? "pang_F_tou2" : "pang_F_tou0";
E = "tou2_15";
} else if (5 == P.head) {
S = 2 == h ? "shou_F_tou2" : "shou_F_tou0";
E = "tou2_5";
}
if (R.length > 1 && parseInt(R[1]) > 0) {
S = S + "_" + R[1];
E = E + "_" + R[1];
}
var L = f + y, k = c.get(L + v + "_atlas", cc.TextAsset).text;
k += c.get(f + "common/texiao_atlas", cc.TextAsset).text;
k += c.get(L + e + "_" + t + "_acc_atlas", cc.TextAsset).text;
k += c.get(L + "biaoqing_" + t + "_acc_atlas", cc.TextAsset).text;
k += c.get(L + "tou_" + t + "_acc_atlas", cc.TextAsset).text;
var B = [ c.get(L + v, cc.Texture2D), c.get(f + "common/texiao", cc.Texture2D), c.get(L + e + "_" + t + "_acc", cc.Texture2D), c.get(L + "biaoqing_" + t + "_acc", cc.Texture2D), c.get(L + "tou_" + t + "_acc", cc.Texture2D) ], A = [ v + ".png", "texiao.png", e + "_" + t + "_acc.png", "biaoqing_" + t + "_acc.png", "tou_" + t + "_acc.png" ];
if (o) {
k += c.get(L + o + "_" + t + "_acc_atlas", cc.TextAsset).text;
B.push(c.get(L + o + "_" + t + "_acc", cc.Texture2D));
A.push(o + "_" + t + "_acc.png");
}
if (i && 1e3 != i) {
k += c.get(f + "common/" + i + "_acc_atlas", cc.TextAsset).text;
B.push(c.get(f + "common/" + i + "_acc", cc.Texture2D));
A.push(i + "_acc.png");
}
for (var w = "", U = 0; U < A.length; ++U) w += A[U].split(".")[0];
w += S + s + o + i;
var O = a.md5(w), D = l.SpineUtils.createSkeletonJson(I, null, N, T, i, s, S, b, E);
D.skeleton.hash = O;
var x = new sp.SkeletonData();
x.skeletonJson = D;
x.atlasText = k;
x.textures = B;
x.textureNames = A;
m.skeleton.skeletonData = x;
m.nonPic.getComponent(cc.Sprite).enabled = !1;
m.skeleton.setSkin(e.toString());
m.skeleton.setAnimation(0, d, !0);
m.skeletonData = x;
m.resDic = M;
g && g();
}
});
};
e.prototype.refreshDisplayOther = function(t, e, o, i, s, n, h, u, d, g) {
var m = this;
void 0 === u && (u = 0);
void 0 === d && (d = "stand_F");
void 0 === g && (g = null);
var f = "roleSpine/";
this.dir = f;
var y = 0 === t ? "Cboy/" : "Cgirl/", v = 0 === t ? "Cboy_atk" : "Cgirl_atk", _ = y + (0 === t ? "Cboy_school_json" : "Cgirl_school_json"), M = {
"common/texiao_atlas": cc.TextAsset,
"common/texiao": cc.Texture2D
};
M[y + v] = cc.Texture2D;
M[y + v + "_atlas"] = cc.TextAsset;
M[_] = cc.TextAsset;
M[y + "biaoqing_" + t + "_acc_atlas"] = cc.TextAsset;
M[y + "biaoqing_" + t + "_acc"] = cc.Texture2D;
M[y + "tou_" + t + "_acc_atlas"] = cc.TextAsset;
M[y + "tou_" + t + "_acc"] = cc.Texture2D;
M[y + e + "_" + t + "_acc_json"] = cc.TextAsset;
M[y + e + "_" + t + "_acc_atlas"] = cc.TextAsset;
M[y + e + "_" + t + "_acc"] = cc.Texture2D;
if (o) {
M[y + o + "_" + t + "_acc_atlas"] = cc.TextAsset;
M[y + o + "_" + t + "_acc"] = cc.Texture2D;
M[y + o + "_" + t + "_acc_json"] = cc.TextAsset;
}
var C = null;
if (i) if (1e3 != i && 0 != i) if ((C = r.getItem(i, "item")) && 1e3 != C.equip) {
if ((i = C.equip) > 0) {
M["common/" + i + "_acc_atlas"] = cc.TextAsset;
M["common/" + i + "_acc"] = cc.Texture2D;
}
} else i = 0; else i = 0;
var I = r.getItem(i, "item"), b = 0;
I && (b = I.WeaponType);
if (u) {
var N = r.getItem(u, "weaponskin");
if (N) {
if (i) {
delete M["common/" + i + "_acc_atlas"];
delete M["common/" + i + "_acc"];
}
i = N.equip;
b = N.WeaponType;
if (i > 0) {
M["common/" + i + "_acc_atlas"] = cc.TextAsset;
M["common/" + i + "_acc"] = cc.Texture2D;
}
}
}
var T = [];
for (var R in M) T.push({
path: f + R,
type: M[R],
bundle: p.default.avatars
});
c.ResMgr.loadGroup(T, null, function() {
var c = p.default.avatars;
for (var u in M) {
var C = c.get(f + u, M[u]);
null == C || C.addRef();
}
if (cc.isValid(m.node, !0)) {
var I = c.get(f + _, cc.TextAsset).text, N = e ? c.get(f + y + e + "_" + t + "_acc_json", cc.TextAsset).text : null, T = o ? c.get(f + y + o + "_" + t + "_acc_json", cc.TextAsset).text : null, R = n.toString().split(","), P = r.getItem(R[0], "body"), S = 2 == h ? "F_tou2" : "F_tou0", E = "C_tou0";
if (1 == P.head) {
S = 2 == h ? "pang_F_tou2" : "pang_F_tou0";
E = "tou2_15";
} else if (5 == P.head) {
S = 2 == h ? "shou_F_tou2" : "shou_F_tou0";
E = "tou2_5";
}
if (R.length > 1 && parseInt(R[1]) > 0) {
S = S + "_" + R[1];
E = E + "_" + R[1];
}
var L = f + y, k = c.get(L + v + "_atlas", cc.TextAsset).text;
k += c.get(f + "common/texiao_atlas", cc.TextAsset).text;
k += c.get(L + e + "_" + t + "_acc_atlas", cc.TextAsset).text;
k += c.get(L + "biaoqing_" + t + "_acc_atlas", cc.TextAsset).text;
k += c.get(L + "tou_" + t + "_acc_atlas", cc.TextAsset).text;
var B = [ c.get(L + v, cc.Texture2D), c.get(f + "common/texiao", cc.Texture2D), c.get(L + e + "_" + t + "_acc", cc.Texture2D), c.get(L + "biaoqing_" + t + "_acc", cc.Texture2D), c.get(L + "tou_" + t + "_acc", cc.Texture2D) ], A = [ v + ".png", "texiao.png", e + "_" + t + "_acc.png", "biaoqing_" + t + "_acc.png", "tou_" + t + "_acc.png" ];
if (o) {
k += c.get(L + o + "_" + t + "_acc_atlas", cc.TextAsset).text;
B.push(c.get(L + o + "_" + t + "_acc", cc.Texture2D));
A.push(o + "_" + t + "_acc.png");
}
if (i && 1e3 != i) {
k += c.get(f + "common/" + i + "_acc_atlas", cc.TextAsset).text;
B.push(c.get(f + "common/" + i + "_acc", cc.Texture2D));
A.push(i + "_acc.png");
}
for (var w = "", U = 0; U < A.length; ++U) w += A[U].split(".")[0];
w += S + s + o + i;
var O = a.md5(w), D = l.SpineUtils.createSkeletonJson(I, null, N, T, i, s, S, b, E);
D.skeleton.hash = O;
var x = new sp.SkeletonData();
x.skeletonJson = D;
x.atlasText = k;
x.textures = B;
x.textureNames = A;
m.skeleton1.skeletonData = x;
m.nonPic.getComponent(cc.Sprite).enabled = !1;
m.skeleton1.setSkin(e.toString());
m.skeleton1.setAnimation(0, d, !0);
m.skeletonData1 = x;
m.resDic1 = M;
g && g();
}
});
};
e.prototype.cleanupRes = function() {
if (this.skeletonData) {
this.skeletonData.destroy();
this.skeletonData = null;
}
if (this.resDic) {
for (var t in this.resDic) null == (e = p.default.avatars.get(this.dir + t, this.resDic[t])) || e.decRef();
this.resDic = null;
}
if (this.skeletonData1) {
this.skeletonData1.destroy();
this.skeletonData1 = null;
}
if (this.resDic1) {
for (var t in this.resDic1) {
var e;
null == (e = p.default.avatars.get(this.dir + t, this.resDic1[t])) || e.decRef();
}
this.resDic1 = null;
}
};
e.prototype.onDestroy = function() {
this.cleanupRes();
};
n([ d(sp.Skeleton) ], e.prototype, "skeleton", void 0);
n([ d(sp.Skeleton) ], e.prototype, "skeleton1", void 0);
n([ d(cc.Node) ], e.prototype, "nonPic", void 0);
return n([ u ], e);
}(cc.Component);
o.DoubleCostumes = g;
cc._RF.pop();
}, {
"../../../../scripts/core/resmgr/ResMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/utils/CryptoMgr": void 0,
"../../../../scripts/utils/SpineUtils": void 0
} ],