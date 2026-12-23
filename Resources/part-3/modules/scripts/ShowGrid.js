ShowGrid: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "85b3dQrXTBMOLwKrQZ5INFJ", "ShowGrid");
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
}, a = this && this.__awaiter || function(t, e, o, i) {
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
}, s = this && this.__generator || function(t, e) {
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
var l = t("../../../scripts/gameconfigs/CFMgr"), c = cc._decorator, p = c.ccclass, h = c.property, u = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.gridLayer = null;
e.fullNode = null;
e.nodeMap = [];
e.recNodes = [];
e.recNodesPID = {};
e.recNodesPID1 = {};
e.recNodes2 = [];
e.recNodes2PID = {};
return e;
}
e.prototype.onLoad = function() {
this.nodeMap.length <= 0 && this.init();
};
e.prototype.onDisable = function() {
this.hide();
};
e.prototype.showEffect = function(t, e, o) {
var i = 3 - e[0], n = 3 - e[1];
this.recNodes2PID[e[2]] && this.recNodes2PID[e[2]].removeAllChildren();
var r = this.recNodes2[i];
o && (r = this.recNodes2[n + 4]);
this.recNodes2PID[e[2]] = r;
r.addChild(t);
};
e.prototype.showArea = function(t, e, o) {
return a(this, void 0, void 0, function() {
var i, n, r, a, c, p, h, u, f, d;
return s(this, function(s) {
switch (s.label) {
case 0:
this.nodeMap.length <= 0 && this.init();
i = l.getItem(t, "positionjudge");
if (0 == (n = i.effect.split(","))[0]) return [ 2 ];
r = 3 == n[0] || 4 == n[0];
a = 2 == n[0] || 4 == n[0];
c = "1";
n.length > 2 && (c = n[2]);
this.recNodesPID[o[3]] = o[2];
this.recNodesPID1[o[2]] = o[3];
if (6 != n[0]) return [ 3, 5 ];
h = 3 - o[0];
u = 3 - o[1];
return c.indexOf("_h") >= 0 ? [ 4, this.showAnim(this.recNodes[u + 4], n[1], c, i.Scale) ] : [ 3, 2 ];

case 1:
s.sent();
return [ 3, 4 ];

case 2:
return [ 4, this.showAnim(this.recNodes[h], n[1], c, i.Scale) ];

case 3:
s.sent();
s.label = 4;

case 4:
return [ 3, 15 ];

case 5:
if (!r) return [ 3, 6 ];
a ? this.showAnim(this.fullNode, n[1], c, i.Scale) : this.showSpr(this.fullNode, n[1]);
return [ 3, 15 ];

case 6:
p = [];
for (d = 0; d < e.length; d++) {
h = e[d][0];
u = e[d][1];
h = 3 - h;
u = 3 - u;
(f = this.getNode(h, u)) && p.push(f);
}
d = 0;
s.label = 7;

case 7:
return d < p.length ? 5 != n[0] ? [ 3, 10 ] : p[d] != this.getNode(3 - o[0], 3 - o[1]) ? [ 3, 9 ] : [ 4, this.showSpr(p[d], n[1]) ] : [ 3, 15 ];

case 8:
s.sent();
s.label = 9;

case 9:
return [ 3, 14 ];

case 10:
return a ? [ 4, this.showAnim(p[d], n[1], c, i.Scale) ] : [ 3, 12 ];

case 11:
s.sent();
return [ 3, 14 ];

case 12:
return [ 4, this.showSpr(p[d], n[1]) ];

case 13:
s.sent();
s.label = 14;

case 14:
d++;
return [ 3, 7 ];

case 15:
return [ 2 ];
}
});
});
};
e.prototype.init = function() {
this.fullNode = this.gridLayer.getChildByName("full");
for (var t = 0; t < 4; t++) {
for (var e = [], o = 0; o < 4; o++) {
var i = 4 * t + o + 1;
e.push(this.gridLayer.getChildByName("zw_" + i));
}
this.nodeMap.push(e);
}
for (t = 0; t < 8; t++) this.recNodes.push(this.gridLayer.getChildByName("rec" + (t + 1)));
for (t = 0; t < 8; t++) this.recNodes2.push(this.gridLayer.getChildByName("rec" + (t + 1) + (t + 1)));
this.hide();
};
e.prototype.hide = function(t) {
void 0 === t && (t = 0);
if (this.recNodesPID.hasOwnProperty(t)) {
var e = this.recNodesPID[t];
delete this.recNodesPID[t];
this.recNodesPID1.hasOwnProperty(e) && delete this.recNodesPID1[e];
}
if (this.fullNode) {
this.fullNode.removeAllChildren();
this.fullNode.active = !1;
}
for (var o = 0; o < this.nodeMap.length; o++) for (var i = this.nodeMap[o], n = 0; n < i.length; n++) {
i[n].removeAllChildren();
i[n].active = !1;
}
for (o = 0; o < this.recNodes.length; o++) {
this.recNodes[o].removeAllChildren();
this.recNodes[o].active = !1;
}
};
e.prototype.showAnim = function(t, e, o, i) {
return a(this, void 0, void 0, function() {
var n;
return s(this, function() {
if (!t.active) {
t.active = !0;
(n = cc.assetManager.getBundle("common")).getInfoWithPath("ui/uiSpine/spbattle/" + e) && n.load("ui/uiSpine/spbattle/" + e, sp.SkeletonData, function(e, n) {
var r = new cc.Node("sp"), a = r.addComponent(sp.Skeleton);
t.addChild(r);
if (i.length > 1) {
r.scaleX = i[0] / 100;
r.scaleY = i[1] / 100;
}
a.skeletonData = n;
a.premultipliedAlpha = !1;
"0" != o && a.setAnimation(0, o, !0);
});
}
return [ 2 ];
});
});
};
e.prototype.showSpr = function(t, e) {
return a(this, void 0, void 0, function() {
var o;
return s(this, function() {
if (!t.active) {
t.active = !0;
(o = cc.assetManager.getBundle("common")).getInfoWithPath("ui/spbattle/" + e) && o.load("ui/spbattle/" + e, cc.SpriteFrame, function(e, o) {
var i = new cc.Node("sp");
t.addChild(i);
i.addComponent(cc.Sprite).spriteFrame = o;
});
}
return [ 2 ];
});
});
};
e.prototype.getNode = function(t, e) {
return this.nodeMap[e] && this.nodeMap[e][t] ? this.nodeMap[e][t] : null;
};
r([ h(cc.Node) ], e.prototype, "gridLayer", void 0);
return r([ p ], e);
}(cc.Component);
o.default = u;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": "CFMgr"
} ],