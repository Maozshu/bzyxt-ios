Costumes: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "fb5944lWVxOfa6dpmlEfAMU", "Costumes");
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
o.Costumes = void 0;
var a = t("../../../gameconfigs/CFMgr"), s = t("../../../utils/CryptoMgr"), l = t("../../../core/resmgr/ResMgr"), c = t("../../../mgrs/BundleMgr"), p = t("../../../utils/SpineUtils"), h = t("../../../models/ColorVerModel"), u = cc._decorator, f = u.ccclass, d = u.property, g = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.skeleton = null;
e.skeleton1 = null;
e.nonPic = null;
e.dir = "";
e.resDic = null;
e.skeletonData = null;
e.actName = "stand_F";
e.hash = "";
e.avatars = c.default.avatars;
return e;
}
e.prototype.onLoad = function() {};
e.prototype.refreshPartnerDisplay = function(t, e, o, i, n) {
var r = this;
void 0 === i && (i = "stand_F");
void 0 === n && (n = null);
this.actName = i;
this.dir = "friend/";
var a = 0 === t ? "boy/" : "girl/", c = 0 === t ? "Cboy_atk" : "Cgirl_atk", u = a + "walk_json", f = {
"common/texiao_atlas": cc.TextAsset,
"common/texiao": cc.Texture2D
};
f[a + c] = cc.Texture2D;
f[a + c + "_atlas"] = cc.TextAsset;
f[u] = cc.TextAsset;
f[a + e + "_" + t + "_acc_json"] = cc.TextAsset;
f[a + e + "_" + t + "_acc_atlas"] = cc.TextAsset;
f[a + e + "_" + t + "_acc"] = cc.Texture2D;
if (o) {
f[a + o + "_" + t + "_acc_atlas"] = cc.TextAsset;
f[a + o + "_" + t + "_acc"] = cc.Texture2D;
f[a + o + "_" + t + "_acc_json"] = cc.TextAsset;
}
var d = [];
for (var g in f) d.push({
path: this.dir + g,
type: f[g],
bundle: this.avatars
});
l.ResMgr.loadGroup(d, null, function() {
var i = r.avatars;
for (var l in f) {
var d = i.get(r.dir + l, f[l]);
null == d || d.addRef();
}
if (cc.isValid(r.node, !0)) {
var g = i.get(r.dir + u, cc.TextAsset).text, m = e ? i.get(r.dir + a + e + "_" + t + "_acc_json", cc.TextAsset).text : null, y = o ? i.get(r.dir + a + o + "_" + t + "_acc_json", cc.TextAsset).text : null, v = r.dir + a, _ = i.get(v + c + "_atlas", cc.TextAsset).text;
_ += i.get(v + e + "_" + t + "_acc_atlas", cc.TextAsset).text;
var S = [ i.get(v + c, cc.Texture2D), i.get(v + e + "_" + t + "_acc", cc.Texture2D) ], M = [ c + ".png", e + "_" + t + "_acc.png" ];
if (o) {
_ += i.get(v + o + "_" + t + "_acc_atlas", cc.TextAsset).text;
S.push(i.get(v + o + "_" + t + "_acc", cc.Texture2D));
M.push(o + "_" + t + "_acc.png");
}
for (var I = "", E = 0; E < M.length; ++E) I += M[E].split(".")[0];
I += h.ColorVerModel.colorState;
var T = s.md5(I), b = p.SpineUtils.createSkeletonJson(g, null, m, y, 0, null, null, 0, "");
b.skeleton.hash = T;
var C = new sp.SkeletonData();
C.skeletonJson = b;
C.atlasText = _;
C.textures = S;
C.textureNames = M;
r.skeleton.node.active = !1;
r.skeleton.skeletonData = C;
r.nonPic.getComponent(cc.Sprite).enabled = !1;
r.skeleton.setSkin(e.toString());
r.skeleton.setAnimation(0, r.actName, !0);
r.cleanupRes();
r.skeletonData = C;
r.resDic = f;
n && n();
} else r.cleanupRes();
});
};
e.prototype.refreshNewDisplay = function(t, e, o) {
void 0 === e && (e = "stand_F");
void 0 === o && (o = null);
};
e.prototype.getRefreshDisplayPromise = function(t, e, o, i, n, r, a, s, l) {
var c = this;
void 0 === s && (s = 0);
void 0 === l && (l = "stand_F");
return new Promise(function(p) {
c.refreshDisplay(t, e, o, i, n, r, a, s, l, p);
});
};
e.prototype.setUseColorBundle = function() {
this.avatars = c.default.colorAvatars;
};
e.prototype.refreshDisplay = function(t, e, o, i, n, r, c, u, f, d) {
var g = this;
void 0 === u && (u = 0);
void 0 === f && (f = "stand_F");
void 0 === d && (d = null);
this.actName = f;
this.dir = "roleSpine/";
var m = 0 === t ? "Cboy/" : "Cgirl/", y = 0 === t ? "Cboy_atk" : "Cgirl_atk", v = m + (0 === t ? "Cboy_run_json" : "Cgirl_run_json"), _ = {
"common/texiao_atlas": cc.TextAsset,
"common/texiao": cc.Texture2D
};
_[m + y] = cc.Texture2D;
_[m + y + "_atlas"] = cc.TextAsset;
_[v] = cc.TextAsset;
_[m + "biaoqing_" + t + "_acc_atlas"] = cc.TextAsset;
_[m + "biaoqing_" + t + "_acc"] = cc.Texture2D;
_[m + "tou_" + t + "_acc_atlas"] = cc.TextAsset;
_[m + "tou_" + t + "_acc"] = cc.Texture2D;
_[m + e + "_" + t + "_acc_json"] = cc.TextAsset;
_[m + e + "_" + t + "_acc_atlas"] = cc.TextAsset;
_[m + e + "_" + t + "_acc"] = cc.Texture2D;
if (o) {
_[m + o + "_" + t + "_acc_atlas"] = cc.TextAsset;
_[m + o + "_" + t + "_acc"] = cc.Texture2D;
_[m + o + "_" + t + "_acc_json"] = cc.TextAsset;
}
var S = null;
if (i) if (1e3 != i && 0 != i) if ((S = a.getItem(i, "item")) && 1e3 != S.equip) {
if ((i = S.equip) > 0) {
_["common/" + i + "_acc_atlas"] = cc.TextAsset;
_["common/" + i + "_acc"] = cc.Texture2D;
}
} else i = 0; else i = 0;
var M = a.getItem(i, "item"), I = 0;
M && (I = M.WeaponType);
if (u) {
var E = a.getItem(u, "weaponskin");
if (E) {
if (i) {
delete _["common/" + i + "_acc_atlas"];
delete _["common/" + i + "_acc"];
}
i = E.equip;
I = E.WeaponType;
if (i > 0) {
_["common/" + i + "_acc_atlas"] = cc.TextAsset;
_["common/" + i + "_acc"] = cc.Texture2D;
}
}
}
var T = [];
for (var b in _) T.push({
path: this.dir + b,
type: _[b],
bundle: this.avatars
});
l.ResMgr.loadGroup(T, null, function() {
if (cc.isValid(g.node, !0)) {
var l = g.avatars;
for (var u in _) null == (B = l.get(g.dir + u, _[u])) || B.addRef();
var f = l.get(g.dir + v, cc.TextAsset).text, S = e ? l.get(g.dir + m + e + "_" + t + "_acc_json", cc.TextAsset).text : null, M = o ? l.get(g.dir + m + o + "_" + t + "_acc_json", cc.TextAsset).text : null, E = 2 == c ? "F_tou2" : "F_tou0", T = "C_tou0", b = r.toString().split(","), C = a.getItem(b[0], "body");
if (C) if (1 == C.head) {
E = 2 == c ? "pang_F_tou2" : "pang_F_tou0";
T = "tou2_15";
} else if (5 == C.head) {
E = 2 == c ? "shou_F_tou2" : "shou_F_tou0";
T = "tou2_5";
}
if (b.length > 1 && parseInt(b[1]) > 0) {
E = E + "_" + b[1];
T = T + "_" + b[1];
}
var A = g.dir + m, k = l.get(A + y + "_atlas", cc.TextAsset).text;
k += l.get(g.dir + "common/texiao_atlas", cc.TextAsset).text;
k += l.get(A + e + "_" + t + "_acc_atlas", cc.TextAsset).text;
k += l.get(A + "biaoqing_" + t + "_acc_atlas", cc.TextAsset).text;
k += l.get(A + "tou_" + t + "_acc_atlas", cc.TextAsset).text;
var N = [ l.get(A + y, cc.Texture2D), l.get(g.dir + "common/texiao", cc.Texture2D), l.get(A + e + "_" + t + "_acc", cc.Texture2D), l.get(A + "biaoqing_" + t + "_acc", cc.Texture2D), l.get(A + "tou_" + t + "_acc", cc.Texture2D) ], R = [ y + ".png", "texiao.png", e + "_" + t + "_acc.png", "biaoqing_" + t + "_acc.png", "tou_" + t + "_acc.png" ];
if (o) {
k += l.get(A + o + "_" + t + "_acc_atlas", cc.TextAsset).text;
N.push(l.get(A + o + "_" + t + "_acc", cc.Texture2D));
R.push(o + "_" + t + "_acc.png");
}
if (i && 1e3 != i) {
k += l.get(g.dir + "common/" + i + "_acc_atlas", cc.TextAsset).text;
N.push(l.get(g.dir + "common/" + i + "_acc", cc.Texture2D));
R.push(i + "_acc.png");
}
for (var D = "", P = 0; P < R.length; ++P) D += R[P].split(".")[0];
D += E + n + o + i + h.ColorVerModel.colorState;
var O = s.md5(D);
if (g.hash == O) {
if (g.resDic) {
for (var u in g.resDic) {
var B;
null == (B = g.avatars.get(g.dir + u, g.resDic[u])) || B.decRef();
}
g.resDic = null;
}
g.resDic = _;
g.hash = O;
} else {
g.hash = O;
var w = p.SpineUtils.createSkeletonJson(f, null, S, M, i, n, E, I, T);
w.skeleton.hash = O;
var L = new sp.SkeletonData();
L.skeletonJson = w;
L.atlasText = k;
L.textures = N;
L.textureNames = R;
g.skeleton.skeletonData = L;
g.nonPic.getComponent(cc.Sprite).enabled = !1;
g.skeleton.setSkin(e.toString());
g.skeleton.setAnimation(0, g.actName, !0);
g.cleanupRes();
g.skeletonData = L;
g.resDic = _;
}
d && d();
} else g.cleanupRes();
});
};
e.prototype.setAnimation = function(t, e) {
void 0 === t && (t = !0);
this.actName = e;
this.skeleton.node.active && this.skeleton.setAnimation(0, this.actName, t);
this.skeleton1.node.active && this.skeleton1.setAnimation(0, this.actName, t);
};
e.prototype.cleanupRes = function() {
if (this.skeletonData) {
this.skeletonData.destroy();
this.skeletonData = null;
}
if (this.resDic) {
for (var t in this.resDic) {
var e = this.avatars.get(this.dir + t, this.resDic[t]);
null == e || e.decRef();
}
this.resDic = null;
}
};
e.prototype.onDestroy = function() {
this.cleanupRes();
};
r([ d(sp.Skeleton) ], e.prototype, "skeleton", void 0);
r([ d(sp.Skeleton) ], e.prototype, "skeleton1", void 0);
r([ d(cc.Node) ], e.prototype, "nonPic", void 0);
return r([ f ], e);
}(cc.Component);
o.Costumes = g;
cc._RF.pop();
}, {
"../../../core/resmgr/ResMgr": "ResMgr",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../mgrs/BundleMgr": "BundleMgr",
"../../../models/ColorVerModel": "ColorVerModel",
"../../../utils/CryptoMgr": "CryptoMgr",
"../../../utils/SpineUtils": "SpineUtils"
} ],