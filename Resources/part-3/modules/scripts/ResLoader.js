ResLoader: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "60992XDo+RJQLqRX/qC0c29", "ResLoader");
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
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.resLoader = void 0;
var n = function() {
function t() {}
t.prototype.loadBundle = function(t, e) {
return new Promise(function(o) {
cc.assetManager.loadBundle(t, {
version: e
}, function(t, e) {
if (t) return cc.error(t);
o(e);
});
});
};
t.prototype.parseLoadResArgs = function(t, e, o, i) {
var n = t, r = e, a = o, s = i;
if (void 0 === i) {
var l = cc.js.isChildClassOf(e, cc.Asset);
if (o) {
s = o;
l && (a = null);
} else if (void 0 === o && !l) {
s = e;
a = null;
r = null;
}
if (void 0 !== o && !l) {
a = e;
r = null;
}
}
return {
paths: n,
type: r,
onProgress: a,
onComplete: s
};
};
t.prototype.loadByBundleAndArgs = function(t, e) {
e.dir ? t.loadDir(e.paths, e.type, e.onProgress, e.onComplete) : (e.paths, t.load(e.paths, e.type, e.onProgress, e.onComplete));
};
t.prototype.loadByArgs = function(t) {
var e = this;
if (t.bundle) if (cc.assetManager.bundles.has(t.bundle)) {
var o = cc.assetManager.bundles.get(t.bundle);
this.loadByBundleAndArgs(o, t);
} else cc.assetManager.loadBundle(t.bundle, function(o, i) {
o || e.loadByBundleAndArgs(i, t);
}); else this.loadByBundleAndArgs(cc.resources, t);
};
t.prototype.load = function(t, e, o, i, n) {
var r = null;
"string" == typeof e || e instanceof Array ? (r = this.parseLoadResArgs(e, o, i, n)).bundle = t : r = this.parseLoadResArgs(t, e, o, i);
this.loadByArgs(r);
};
t.prototype.loadDir = function(t, e, o, i, n) {
var r = null;
"string" == typeof e ? (r = this.parseLoadResArgs(e, o, i, n)).bundle = t : r = this.parseLoadResArgs(t, e, o, i);
r.dir = r.paths;
this.loadByArgs(r);
};
t.prototype.loadRemote = function(t) {
for (var e = [], o = 1; o < arguments.length; o++) e[o - 1] = arguments[o];
var i = null, n = null;
if (2 == e.length) {
i = e[0];
n = e[1];
} else n = e[0];
cc.assetManager.loadRemote(t, i, n);
};
t.prototype.release = function(t, e) {
void 0 === e && (e = "resources");
var o = cc.assetManager.getBundle(e);
null == o || o.release(t);
};
t.prototype.releaseDir = function(t, e) {
void 0 === e && (e = "resources");
var o = cc.assetManager.getBundle(e), i = null == o ? void 0 : o.getDirWithPath(t);
null == i || i.map(function(t) {
var e = cc.assetManager.assets.get(t.uuid);
cc.assetManager.releaseAsset(e);
});
"" == t && "resources" != e && o && cc.assetManager.removeBundle(o);
};
t.prototype.get = function(t, e, o) {
void 0 === o && (o = "resources");
return cc.assetManager.getBundle(o).get(t, e);
};
t.prototype.getFromBundle = function(t, e) {
var o = this;
return new Promise(function(i, n) {
o.load(t, e, function(t, e) {
t ? n(t.stack) : i(e);
});
});
};
t.prototype.promiseLoad = function(t, e, o) {
var n = this, r = new Promise(function(t) {
n.load("prefabs", e.pathName, cc.Prefab, function(e, o) {
t(o);
});
}), a = new Promise(function(e) {
n.load("prefabs", t, cc.Prefab, function(t, o) {
e(o);
});
});
Promise.all([ r, a ]).then(function(t) {
var e = i(t, 2), n = (e[0], e[1]);
o && n && o(n);
});
};
t.prototype.dump = function() {
cc.assetManager.assets.forEach(function(t, e) {
console.log(e);
});
console.log("当前资源总数:" + cc.assetManager.assets.count);
};
return t;
}();
o.default = n;
o.resLoader = new n();
cc._RF.pop();
}, {} ],