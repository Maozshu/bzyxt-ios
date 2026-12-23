SpineUtils: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0ef05lkpLpN/bLKBV4+KM8V", "SpineUtils");
var i = this && this.__read || function(t, e) {
var o = "function" == typeof Symbol && t[Symbol.iterator];
if (!o) return t;
var i, n, r = o.call(t), a = [];
try {
for (;(void 0 === e || e-- > 0) && !(i = r.next()).done; ) a.push(i.value);
} catch (t) {
n = {
error: t
};
} finally {
try {
i && !i.done && (o = r.return) && o.call(r);
} finally {
if (n) throw n.error;
}
}
return a;
}, n = this && this.__spread || function() {
for (var t = [], e = 0; e < arguments.length; e++) t = t.concat(i(arguments[e]));
return t;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SpineUtils = void 0;
var r = t("../mgrs/BundleMgr"), a = t("../mgrs/DebugMgr"), s = t("../mgrs/SoundMgr"), l = function() {
function t() {
this.paths = {};
this.paths = {};
}
t.prototype.createSkeletonJsonMP = function(t, e, o, i, n, r, a, s, l) {
void 0 === o && (o = null);
void 0 === i && (i = null);
void 0 === n && (n = 0);
void 0 === r && (r = null);
void 0 === a && (a = null);
void 0 === s && (s = 0);
void 0 === l && (l = "");
var c = 0;
switch (s) {
case 6:
c = 6;
break;

default:
c = 4;
}
var p = JSON.parse(t), h = null, u = null, f = null;
if (o) {
h = (f = JSON.parse(o)).name;
if (i) {
u = JSON.parse(i);
for (var d in u) f.attachments[d] = u[d];
}
p.skins.push(f);
}
if (e) for (var g = 0; g < e.length; ++g) {
var m = e[g];
p.hasOwnProperty("animations") || (p.animations = {});
for (var d in m) {
var y = m[d];
p.animations[d] = y;
}
}
if (p.animations) for (var v in p.animations) {
var _ = p.animations[v];
this.setupAnim(v, _, h, f, u, n, r, a, c, l, !0);
}
var S = n ? n + "_wuqi" : null;
switch (c) {
case 4:
if (1 == s) {
this.changeSkinsChildAttach(p.skins, "wuqi3", "6582_wuqi", S);
this.changeSkinsChildAttach(p.skins, "wuqi2", "6582_wuqi", S);
} else if (2 == s) {
var M = "1101_wuqi";
[ "1124_wuqi", "1125_wuqi", "1152_wuqi" ].indexOf(S) >= 0 && (M = "1152_wuqi");
this.changeSkinsChildAttach(p.skins, "wuqi3", M, S);
this.changeSkinsChildAttach(p.skins, "wuqi2", M, S);
} else 3 == s ? this.changeSkinsChildAttach(p.skins, "wuqi3", "1211_wuqi", S) : 4 == s ? this.changeSkinsChildAttach(p.skins, "wuqi3", "7463_wuqi", S) : 5 == s && this.changeSkinsChildAttach(p.skins, "wuqi3", "6586_wuqi", S);
break;

case 6:
this.changeMainSlotAttach(p.slots, "wuqi2", null);
this.changeMainSlotAttach(p.slots, "wuqi3", null);
this.changeMainSlotAttach(p.slots, "wuqi2_1", null);
this.addMainSlotAttach(p.slots, "1514_wuqi02", S);
this.changeSkinsChildAttach(p.skins, "1514_wuqi02", "1514_wuqi02", S);
break;

default:
this.changeMainSlotAttach(p.slots, "1001_wuqi3", null);
this.changeMainSlotAttach(p.slots, "wuqi2", S);
this.changeMainSlotAttach(p.slots, "wuqi3", null);
}
this.changeMainSlotAttach(p.slots, "biaoqing/6_1_0_face", "biaoqing/" + r);
return p;
};
t.prototype.createSkeletonJson = function(t, e, o, i, n, r, a, s, l) {
void 0 === o && (o = null);
void 0 === i && (i = null);
void 0 === n && (n = 0);
void 0 === r && (r = null);
void 0 === a && (a = null);
void 0 === s && (s = 0);
void 0 === l && (l = "");
var c = 0;
switch (s) {
case 1:
case 2:
case 3:
c = 1;
break;

case 6:
c = 2;
break;

default:
c = 0;
}
var p = JSON.parse(t), h = null, u = null, f = null;
if (o) {
var d = (f = JSON.parse(o)).skin;
h = d.name;
if (i) {
u = JSON.parse(i);
for (var g in u.a) d.attachments[g] = u.a[g];
}
p.skins.push(d);
}
if (e) for (var m = 0; m < e.length; ++m) {
var y = e[m];
p.hasOwnProperty("animations") || (p.animations = {});
for (var g in y) {
var v = y[g];
p.animations[g] = v;
}
}
if (p.animations) for (var _ in p.animations) {
var S = p.animations[_];
this.setupAnim(_, S, h, f, u, n, r, a, c, l, !1);
}
var M = n ? n + "_wuqi" : null;
switch (c) {
case 1:
if (1 == s) {
this.changeMainSlotAttach(p.slots, "1001_wuqi3", M);
this.changeMainSlotAttach(p.slots, "wuqi2", null);
this.changeMainSlotAttach(p.slots, "wuqi3", null);
this.changeSkinsChildAttach(p.skins, "1001_wuqi3", "6582_wuqi", M);
} else if (2 == s) {
var I = "1101_wuqi", E = "1001_wuqi3";
if ([ "1124_wuqi", "1125_wuqi", "1152_wuqi" ].indexOf(M) >= 0) {
I = "1152_wuqi";
E = "wuqi2";
this.changeMainSlotAttach(p.slots, "1001_wuqi3", null);
this.changeMainSlotAttach(p.slots, "wuqi2", M);
this.changeMainSlotAttach(p.slots, "wuqi3", null);
} else {
this.changeMainSlotAttach(p.slots, "1001_wuqi3", M);
this.changeMainSlotAttach(p.slots, "wuqi2", null);
this.changeMainSlotAttach(p.slots, "wuqi3", null);
}
this.changeSkinsChildAttach(p.skins, E, I, M);
} else if (3 == s) {
I = "1201_wuqi", E = "1001_wuqi3";
if ([ "1224_wuqi", "1223_wuqi" ].indexOf(M) >= 0) {
I = "1224_wuqi";
E = "wuqi2";
this.changeMainSlotAttach(p.slots, "1001_wuqi3", null);
this.changeMainSlotAttach(p.slots, "wuqi2", M);
this.changeMainSlotAttach(p.slots, "wuqi3", null);
} else {
this.changeMainSlotAttach(p.slots, "1001_wuqi3", M);
this.changeMainSlotAttach(p.slots, "wuqi2", null);
this.changeMainSlotAttach(p.slots, "wuqi3", null);
}
this.changeSkinsChildAttach(p.skins, E, I, M);
}
break;

case 2:
this.changeMainSlotAttach(p.slots, "1001_wuqi3", null);
this.changeMainSlotAttach(p.slots, "wuqi2", null);
this.changeMainSlotAttach(p.slots, "wuqi3", null);
this.changeMainSlotAttach(p.slots, "wuqi5", M);
this.changeSkinsChildAttach(p.skins, "wuqi5", "1513_wuqi", M);
break;

default:
this.changeMainSlotAttach(p.slots, "1001_wuqi3", null);
this.changeMainSlotAttach(p.slots, "wuqi2", M);
this.changeMainSlotAttach(p.slots, "wuqi3", null);
4 == s ? this.changeSkinsChildAttach(p.skins, "wuqi2", "7463_wuqi", M) : 5 == s && this.changeSkinsChildAttach(p.skins, "wuqi2", "6586_wuqi", M);
}
this.changeMainSlotAttach(p.slots, "biaoqing/6_1_0_face", "biaoqing/" + r);
return p;
};
t.prototype.changeMainSlotAttach = function(t, e, o) {
for (var i = 0; i < t.length; ++i) {
var n = t[i];
if (n.name === e) {
n.attachment && (n.attachment = o);
break;
}
}
};
t.prototype.addMainSlotAttach = function(t, e, o) {
for (var i = 0; i < t.length; ++i) {
var n = t[i];
if (n.name === e) {
n.attachment || (n.attachment = o);
break;
}
}
};
t.prototype.changeSkinsChildAttach = function(t, e, o, i) {
if (i) for (var n = [ "1513_wuqi", "1514_wuqi" ], r = 0; r < t.length; r++) if (t[r].hasOwnProperty("attachments")) {
var a = t[r].attachments;
if (a.hasOwnProperty(e)) {
if (a[e].hasOwnProperty(i)) {
a[e][i].path = i + "/" + i;
n.indexOf(i) >= 0 && (a[e][i].path = i + "02/" + i + "02");
break;
}
if (a[e].hasOwnProperty(o)) {
var s = a[e][o], l = {};
for (var c in s) l[c] = s[c];
l.path = i + "/" + i;
n.indexOf(i) >= 0 && (l.path = i + "02/" + i + "02");
a[e][i] = l;
break;
}
}
}
};
t.prototype.changeSkinsAttach = function(t, e, o) {
for (var i = 0; i < t.length; i++) if (t[i].hasOwnProperty("attachments")) {
var n = t[i].attachments;
n.hasOwnProperty(e) && n[e].hasOwnProperty(e) && (n[e][e].path = o);
}
};
t.prototype.setupAnim = function(t, e, o, i, n, r, a, s, l, c, p) {
void 0 === l && (l = 0);
void 0 === c && (c = "");
if (!p) {
if (e.hasOwnProperty("deform")) {
!e.deform.hasOwnProperty(o) && n.d.hasOwnProperty(t) && (e.deform[o] = {});
for (var h in e.deform) {
"default" != h && h != o && delete e.deform[h];
if (h == o && n && n.d.hasOwnProperty(t)) {
var u = n.d[t];
for (var f in u) e.deform[h][f] = u[f];
}
}
}
if (o && i.d[t]) {
e.deform || (e.deform = {});
e.deform[o] = i.d[t];
if (n && n.d[t]) {
var d = n.d[t];
for (var f in d) e.deform[o][f] = d[f];
}
}
}
var g = r ? r + "_wuqi" : null;
switch (l) {
case 1:
this.changeAttach(e, "1001_wuqi3", g);
this.changeAttach(e, "wuqi2", null);
this.changeAttach(e, "wuqi3", null);
break;

case 2:
this.changeAttach(e, "1001_wuqi3", null);
this.changeAttach(e, "wuqi2", null);
this.changeAttach(e, "wuqi3", null);
this.changeAttach(e, "wuqi5", g);
break;

case 4:
this.changeAttach(e, "wuqi2", g);
this.changeAttach(e, "wuqi3", g);
this.changeAttach(e, "wuqi2_1", g);
break;

case 6:
this.changeAttach(e, "wuqi2", null);
this.changeAttach(e, "wuqi3", null);
this.changeAttach(e, "wuqi2_1", null);
break;

default:
this.changeAttach(e, "1001_wuqi3", null);
this.changeAttach(e, "wuqi2", g);
this.changeAttach(e, "wuqi3", null);
}
if (a) {
this.changeAttach(e, "biaoqing/6_1_0_face", "biaoqing/" + a);
this.changeAttach(e, "biaoqing/6_1_0_face2", "biaoqing/" + a + "_c");
}
s && this.changeAttach(e, "F_tou", s);
"" != c && this.changeAttach(e, "C_tou", c);
};
t.prototype.changeAttach = function(t, e, o, i) {
void 0 === i && (i = !1);
if (t && t.slots && t.slots.hasOwnProperty(e)) {
var n = t.slots[e];
if (n.hasOwnProperty("attachment")) for (var r = n.attachment, a = 0; a < r.length; ++a) null != r[a].name ? r[a].name = o : i && (r[a].name = o);
}
};
t.prototype.hasAttach = function(t, e, o) {
if (t && t.slots && t.slots.hasOwnProperty(e)) {
var i = t.slots[e];
if (i.hasOwnProperty("attachment")) for (var n = i.attachment, r = 0; r < n.length; ++r) if (n[r].name === o) return !0;
}
return !1;
};
t.prototype.createSkeletonABJson = function(t, e, o) {
var i, r, a, s, l, c, p, h;
if (!this.checkBones(t.bones, e.bones, o) || !this.checkSlots(t.slots, e.slots, o) || !this.checkAnimations(t.animations, e.animations)) return t;
var u = {
skeleton: t.skeleton,
bones: [],
slots: [],
transform: [],
ik: [],
skins: [],
animations: {},
events: Object.assign({}, t.events, e.events)
};
e.bones[0].parent = o;
(i = u.bones).push.apply(i, n(t.bones, e.bones));
(r = u.slots).push.apply(r, n(t.slots));
(a = u.transform).push.apply(a, n(null !== (c = t.transform) && void 0 !== c ? c : []));
var f = u.slots.findIndex(function(t) {
return t.name == o;
});
(s = u.slots).splice.apply(s, n([ f, 0 ], e.slots));
(l = u.ik).push.apply(l, n(null !== (p = t.ik) && void 0 !== p ? p : [], null !== (h = e.ik) && void 0 !== h ? h : []));
var d = this.convertSlotMap(t.slots), g = this.convertSlotMap(e.slots), m = this.convertSlotMap(u.slots), y = t.skins[0];
for (var v in t.skins) {
var _ = t.skins[v];
if ("default" == _.name) {
y = _;
break;
}
}
var S = t.bones.length;
for (var M in e.skins) {
var I = e.skins[M];
for (var E in I.attachments) for (var T in I.attachments[E]) {
var b = I.attachments[E][T];
if ("mesh" == b.type && b.uvs.length != b.vertices.length) for (var C = b.vertices, A = 0, k = C.length; A < k; ) for (var N = C[A++], R = 0; R < N; ++R) {
C[A] += S;
A += 4;
}
}
"default" == I.name ? u.skins.push({
name: I.name,
attachments: Object.assign({}, I.attachments, y.attachments)
}) : u.skins.push({
name: I.name,
attachments: Object.assign({}, I.attachments)
});
}
for (var v in t.animations) {
var D = this.genOriginalDrawOrder(t.slots), P = this.genOriginalDrawOrder(e.slots), O = t.animations[v];
if (e.animations[v]) {
var B = e.animations[v], w = {};
if (O.deform && O.deform.hasOwnProperty("default")) for (var L in O.deform.default) w[L] = O.deform.default[L];
if (B.deform && B.deform.hasOwnProperty("default")) for (var U in B.deform.default) w[U] = B.deform.default[U];
var x = {
slots: Object.assign({}, O.slots, B.slots),
bones: Object.assign({}, O.bones, B.bones),
ik: Object.assign({}, O.ik, B.ik),
deform: Object.assign({}, O.deform, B.deform)
}, F = [];
O.events && F.push.apply(F, n(O.events));
B.events && F.push.apply(F, n(B.events));
F.length && (x.events = F);
x.deform.hasOwnProperty("default") && (x.deform.default = w);
for (var H = 0, j = 0, G = O.drawOrder ? O.drawOrder.length : 0, q = B.drawOrder ? B.drawOrder.length : 0, V = 0, W = []; H < G || j < q; ) {
var K = D, Y = P;
if (H >= G) {
P = Y = B.drawOrder[j++];
V = Y.time;
} else if (j >= q) {
D = K = O.drawOrder[H++];
V = K.time;
} else {
K = O.drawOrder[H];
Y = B.drawOrder[j];
if (K.time == Y.time) {
D = K;
P = Y;
V = K.time;
H++;
j++;
} else if (K.time > Y.time) {
K = D;
P = Y;
V = Y.time;
j++;
} else {
Y = P;
D = K;
V = K.time;
H++;
}
}
var Q = this.decodeDrawOrder(K.offsets, d, t.slots), J = this.decodeDrawOrder(Y.offsets, g, e.slots), z = Q.indexOf(o);
Q.splice.apply(Q, n([ z, 0 ], J));
null == V ? W.push({
offsets: this.encodeDrawOrder(Q, m)
}) : W.push({
time: V,
offsets: this.encodeDrawOrder(Q, m)
});
}
W.length > 0 && (x.drawOrder = W);
u.animations[v] = x;
} else u.animations[v] = O;
}
return u;
};
t.prototype.checkBones = function(t, e, o) {
var i = {};
for (var n in t) i[(a = t[n]).name] = a;
if (!i[o]) {
cc.log("Mount Point Bone: " + o + " not exist.");
cc.log("坐骑的骨骼: " + o + " 不存在.");
return !1;
}
var r = !0;
for (var n in e) {
var a;
if (i[(a = e[n]).name]) {
cc.log("Bone duplicate name: " + a.name);
cc.log("坐骑和人物的骨骼: " + a.name + "不能重名.");
r = !1;
}
}
return r;
};
t.prototype.checkSlots = function(t, e, o) {
var i = {};
for (var n in t) i[(a = t[n]).name] = a;
if (!i[o]) {
cc.log("Mount Point Slot: " + o + " not exist.");
cc.log("坐骑的槽位: " + o + " 不存在.");
return !1;
}
var r = !0;
for (var n in e) {
var a;
if (i[(a = e[n]).name]) {
cc.log("Slot duplicate name: " + a.name);
cc.log("坐骑和人物的槽位: " + a.name + "不能重名.");
r = !1;
}
}
return r;
};
t.prototype.checkAnimations = function(t, e) {
for (var o in t) if (!e[o]) {
cc.log("Animation match: " + o + " not exist.");
cc.log("坐骑和人物的动作: " + o + "有一方不存在.");
}
return !0;
};
t.prototype.decodeDrawOrder = function(t, e, o) {
var i = [], n = [], r = 0, a = 0, s = o.length;
if (t) for (var l in t) {
for (var c = t[l]; r != e[c.slot]; ) i[a++] = r++;
n[r + c.offset] = r++;
}
for (;r < s; ) i[a++] = r++;
for (var p = s - 1; p >= 0; p--) void 0 === n[p] && (n[p] = i[--a]);
return n.map(function(t) {
return o[t].name;
});
};
t.prototype.encodeDrawOrder = function(t, e) {
var o = [];
t.forEach(function(t, i) {
return o[e[t]] = {
slot: t,
offset: i - e[t]
};
});
return o;
};
t.prototype.convertSlotMap = function(t) {
var e = {};
t.forEach(function(t, o) {
return e[t.name] = o;
});
return e;
};
t.prototype.genOriginalDrawOrder = function(t) {
return {
time: 0,
offsets: t.map(function(t) {
return {
slot: t.name,
offset: 0
};
})
};
};
t.prototype.addSpineNode = function(t, e, o, i) {
void 0 === e && (e = null);
void 0 === o && (o = null);
void 0 === i && (i = !1);
var n = new cc.Node();
n.addComponent(sp.Skeleton);
this.setSkeletonData(n, t, e, o, i);
return n;
};
t.prototype.setRandomAni = function(t, e, o) {
void 0 === e && (e = !0);
void 0 === o && (o = 0);
t.setAnimation(o, this.getRandomAniName(t), e);
};
t.prototype.getRandomAniName = function(t) {
var e = "";
if (t.skeletonData) {
var o = [];
for (var i in t.skeletonData.skeletonJson.animations) o.push(i);
o.length > 0 && (e = o[Math.floor(Math.random() * o.length)]);
}
return e;
};
t.prototype.setSkeletonData = function(t, e, o, i, n) {
var l = this;
void 0 === o && (o = null);
void 0 === i && (i = null);
void 0 === n && (n = !1);
if (cc.isValid(t, !0)) {
var c = t.getComponent(sp.Skeleton);
c.skeletonData && c.clearTracks();
i || (i = r.default.common);
i.load(e, sp.SkeletonData, function(i, r) {
if (i) {
cc.log(i);
a.show(e, 0);
} else {
r.addRef();
if (cc.isValid(t, !0)) {
if (r) {
cc.log(" node uuid =" + t.uuid);
l.paths[t.uuid] && l.paths[t.uuid].decRef();
l.paths[t.uuid] = r;
c.skeletonData = r;
c.premultipliedAlpha = !1;
n && c.setEventListener(function(t, e) {
var o = e.data.name, i = o.indexOf("_"), n = o.lastIndexOf("_");
if ("sfx" === o.substring(0, i)) {
var r = o.substring(i + 1, n);
s.SoundMgr.playEffect(r);
}
});
o && o(c);
}
} else r.decRef();
}
});
}
};
t.prototype.clearSkeletonData = function(t) {
if (t && this.paths.hasOwnProperty(t.uuid)) {
var e = t.uuid;
cc.log(" node uuid =" + e);
this.paths[e] && this.paths[e].decRef();
delete this.paths[e];
}
};
return t;
}();
o.SpineUtils = new l();
cc._RF.pop();
}, {
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/DebugMgr": "DebugMgr",
"../mgrs/SoundMgr": "SoundMgr"
} ],