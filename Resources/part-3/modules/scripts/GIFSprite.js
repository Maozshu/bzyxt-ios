GIFSprite: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4dcc9E2jaJL/bu1y9SZvYN0", "GIFSprite");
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
var a = t("../../mgrs/BundleMgr"), s = t("./GIF"), l = cc._decorator, c = l.ccclass, p = l.property, h = l.requireComponent, u = l.disallowMultiple, f = l.executeInEditMode, d = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._path = null;
e.sprite = null;
e._inited = !1;
e._delays = [];
e._index = 0;
e._spriteFrames = [];
e.innerPath = "";
e.maxWith = 0;
e.maxHeight = 0;
e.stayAtFirstFrame = !1;
e.fitHeight = !0;
e.fitWidth = !0;
e._cache = null;
e.loadPack = null;
e.initedCb = null;
return e;
}
Object.defineProperty(e.prototype, "path", {
get: function() {
return this._path;
},
set: function(t) {
if (null != t) {
this.clear();
this._path = t;
this.innerPath = t._uuid;
this.applayChange();
}
},
enumerable: !1,
configurable: !0
});
e.prototype.setPath = function(t, e, o) {
o || (o = a.default.common);
this.loadPack = {
path: t,
bundle: o
};
e && (this.initedCb = e);
if (this.sprite) return this.loadGIF();
};
e.prototype.loadGIF = function() {
var t = this, e = this.loadPack.path, o = this.loadPack.bundle;
this.loadPack = null;
var i = o.getInfoWithPath(e);
if (!i) return Promise.resolve();
var n = i.uuid;
if (n == this.innerPath) {
this.unscheduleAllCallbacks();
this.initEnd();
this.scheduleOnce(function() {
t._index = 0;
t.inited();
}, .1);
return Promise.resolve();
}
if (this.cache.hasFrame(n)) {
this.clear();
this.innerPath = n;
this.applayChange();
return Promise.resolve();
}
return new Promise(function(i) {
t.cache.load(o, e, function(e, o) {
if (!e && t.node && cc.isValid(t.node, !0)) {
t.clear();
t._path = o;
t.innerPath = o._uuid;
t.applayChange();
i();
}
});
});
};
e.prototype.onLoad = function() {
this.sprite = this.node.getComponent(cc.Sprite);
};
e.prototype.start = function() {
this.loadPack && this.loadGIF();
};
e.prototype.onDestroy = function() {
this.clear();
};
e.prototype.setDefaultSpriteFrame = function(t) {
this.sprite.spriteFrame = t;
this.node.setContentSize(t.getOriginalSize());
};
e.prototype.inited = function() {
var t = this;
this._index++;
this._index >= this._spriteFrames.length && (this._index = 0);
var e = this._spriteFrames[this._index];
this.sprite.spriteFrame = e;
var o = this._delays[this._index];
!o || o < .01 ? o = .06 : o *= .01;
this.scheduleOnce(function() {
t.inited();
}, o);
};
e.prototype.initEnd = function() {
if (this.initedCb) {
this.initedCb();
this.initedCb = null;
}
};
e.prototype.getType = function(t) {
var e = s.FileType.UNKNOWN;
t && t.nativeUrl.indexOf(".gif") > 0 && (e = s.FileType.GIF);
return e;
};
e.prototype.applayChange = function() {
var t = this, e = s.FileType.UNKNOWN, o = this.cache.get(this.innerPath);
if (o) e = o.type; else {
e = this.getType(this._path);
this.cache.addItemType(this.innerPath, e);
}
var i = function(e) {
var o = t.cache.get(t.innerPath);
if (o && o.type == s.FileType.GIF) {
var i = e;
t._delays = i.delays;
t._spriteFrames = i.spriteFrames;
t.setDefaultSpriteFrame(i.spriteFrames[0]);
if (!t.stayAtFirstFrame) {
t.initEnd();
t.scheduleOnce(function() {
t.inited();
}, .1);
}
t._inited = !0;
t.cache.addItemFrame(t.innerPath, e);
}
};
if (e == s.FileType.GIF) this.cache.hasFrame(this.innerPath) ? i(o.frameData) : i(this._path._nativeAsset); else {
this.clear();
cc.log("加载错误，文件非 GIF 类型！");
}
};
e.prototype.clear = function() {
this.innerPath.length > 0 && this.cache.decRef(this.innerPath);
this.innerPath = "";
this.node.stopAllActions();
this._index = 0;
this._inited = !1;
this._delays = [];
this._spriteFrames = [];
this.unscheduleAllCallbacks();
};
Object.defineProperty(e.prototype, "cache", {
get: function() {
this._cache || (this._cache = s.GIFCache.getInstance());
return this._cache;
},
enumerable: !1,
configurable: !0
});
r([ p({
visible: !1
}) ], e.prototype, "_path", void 0);
r([ p({
type: cc.Asset
}) ], e.prototype, "path", null);
r([ p(cc.Float) ], e.prototype, "maxWith", void 0);
r([ p(cc.Float) ], e.prototype, "maxHeight", void 0);
r([ p(cc.Boolean) ], e.prototype, "stayAtFirstFrame", void 0);
r([ p(cc.Boolean) ], e.prototype, "fitHeight", void 0);
r([ p(cc.Boolean) ], e.prototype, "fitWidth", void 0);
return r([ c, f, u, h(cc.Sprite) ], e);
}(cc.Component);
o.default = d;
cc._RF.pop();
}, {
"../../mgrs/BundleMgr": "BundleMgr",
"./GIF": "GIF"
} ],