ResMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c82f8dCY9hJV4XSjgIBsC6l", "ResMgr");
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
}, r = this && this.__read || function(t, e) {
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
}, a = this && this.__spread || function() {
for (var t = [], e = 0; e < arguments.length; e++) t = t.concat(r(arguments[e]));
return t;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ResMgr = void 0;
var s = function() {
function t() {
this.commonAtlas = null;
}
t.prototype.loadGroup = function(t, e, o, i) {
void 0 === i && (i = !1);
if (i) setTimeout(function() {
o && o();
}, 10); else {
var n = t.length, r = 0, a = [];
this.framingLoad(n, function() {
var i = t.pop(), s = i.bundle, l = i.type ? i.type : cc.Asset;
s.load(i.path, l, function(t, s) {
if (t) {
cc.log(i.path + " failed to load");
cc.log(t);
} else {
s.addRef();
a.push(s);
}
++r;
e && e(r, n, s);
r == n && setTimeout(function() {
for (var t = 0; t < a.length; ++t) a[t].decRef(!1);
o && o(a);
r = 0;
n = 0;
}, 10);
});
}, 32);
}
};
t.prototype.framingLoad = function(t, e, o) {
return i(this, void 0, void 0, function() {
return n(this, function(i) {
switch (i.label) {
case 0:
return [ 4, this.executePreFrame(this._getItemGenerator(t, e), o) ];

case 1:
i.sent();
return [ 2 ];
}
});
});
};
t.prototype.executePreFrame = function(t, e) {
return new Promise(function(o) {
var i = t, n = function() {
for (var t = Date.now(), r = i.next(); ;r = i.next()) {
if (null == r || r.done) {
o(null);
return;
}
if (Date.now() - t > e) {
setTimeout(function() {
return n();
}, 10);
return;
}
}
};
n();
});
};
t.prototype._getItemGenerator = function(t, e) {
var o, i, r = [];
for (o = 2; o < arguments.length; o++) r[o - 2] = arguments[o];
return n(this, function(o) {
switch (o.label) {
case 0:
i = 0;
o.label = 1;

case 1:
return i < t ? [ 4, e.apply(void 0, a([ i ], r)) ] : [ 3, 4 ];

case 2:
o.sent();
o.label = 3;

case 3:
i++;
return [ 3, 1 ];

case 4:
return [ 2 ];
}
});
};
return t;
}();
o.ResMgr = new s();
cc._RF.pop();
}, {} ],