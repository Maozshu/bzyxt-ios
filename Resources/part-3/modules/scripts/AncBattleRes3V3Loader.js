AncBattleRes3V3Loader: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3d25aU+lPVOXLBg+Zh4nqTd", "AncBattleRes3V3Loader");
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
}), r = this && this.__awaiter || function(t, e, o, i) {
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
}, a = this && this.__generator || function(t, e) {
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
o.AncBattleRes3V3Loader = void 0;
var s = t("../../../scripts/mgrs/battlemodes/AncBattleResLoader"), l = t("../../core/resmgr/ResMgr"), c = t("../BundleMgr"), p = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.nextLoadBattleRes = function(t, e) {
return r(this, void 0, void 0, function() {
var o, i, n, r, s, p, h, u;
return a(this, function(a) {
switch (a.label) {
case 0:
return [ 4, c.default.loadBundle("ancientbattle") ];

case 1:
o = a.sent();
this.bundle = o;
i = this;
return [ 4, c.default.getFromBundle(o, "deps") ];

case 2:
i.depDic = a.sent().json;
n = [ "common_hit", "escape", "catch", "victoryandfail", "remore", "huajie", "yichu", "hit_04" ];
for (r = 0; r < n.length; ++r) this.addAnimRes(n[r]);
this.findRes4Entity(t);
this.findRes4Entity(e);
s = [];
p = [];
for (h in this.resDic) if (this.resDic[h]) {
u = {
bundle: o,
path: h,
type: this.resDic[h]
};
s.push(u);
} else p.push(h);
if (p.length > 0) {
cc.error("......................missing........................");
cc.error(JSON.stringify(p));
cc.error("......................missing........................");
return [ 2, Promise.reject() ];
}
cc.log("number of items >>>>>>>>>>>>>" + s.length);
return [ 2, new Promise(function(t) {
l.ResMgr.loadGroup(s, null, function() {
t();
});
}) ];
}
});
});
};
return e;
}(s.AncBattleResLoader);
o.AncBattleRes3V3Loader = p;
cc._RF.pop();
}, {
"../../../scripts/mgrs/battlemodes/AncBattleResLoader": "AncBattleResLoader",
"../../core/resmgr/ResMgr": "ResMgr",
"../BundleMgr": "BundleMgr"
} ],