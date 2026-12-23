ObjectBase: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c9518PUZ4ZHFKQy57wfwotx", "ObjectBase");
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
o.ObjectBase = void 0;
var a = t("../../mgrs/BundleMgr"), s = cc._decorator.ccclass, l = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.sceneID = 0;
e._isFloating = !1;
e.paths = {};
e.camera = null;
return e;
}
Object.defineProperty(e.prototype, "isFloating", {
get: function() {
return this._isFloating;
},
set: function(t) {
this._isFloating = t;
},
enumerable: !1,
configurable: !0
});
e.prototype.setSpriteFrame = function(t, e, o, i) {
var n = this;
void 0 === i && (i = a.default.common);
i.load(e + "", cc.SpriteFrame, function(e, i) {
if (e) {
cc.log(e);
o && o(null, e);
} else {
i.addRef();
if (cc.isValid(t, !0)) {
n.paths[t.uuid] && n.paths[t.uuid].decRef();
n.paths[t.uuid] = i;
t.getComponent(cc.Sprite).spriteFrame = i;
o && o(i);
} else i.decRef();
}
});
};
e.prototype.setColorSpriteFrame = function(t, e) {
var o = this;
a.default.colorBd.load(e + "", cc.SpriteFrame, function(e, i) {
e && cc.log(e);
i.addRef();
if (cc.isValid(t, !0)) {
o.paths[t.uuid] && o.paths[t.uuid].decRef();
o.paths[t.uuid] = i;
t.getComponent(cc.Sprite).spriteFrame = i;
} else i.decRef();
});
};
e.prototype.addSpineAction = function(t, e, o, i, n, r, s, l) {
var c = this;
void 0 === n && (n = null);
void 0 === r && (r = null);
void 0 === s && (s = !0);
void 0 === l && (l = null);
t.setScale(cc.v3(o, o, o));
var p = t.getComponent(sp.Skeleton);
p.premultipliedAlpha = !1;
r || (r = a.default.common);
r.load(e, sp.SkeletonData, function(e, o) {
if (e) cc.log(e); else {
o.addRef();
if (cc.isValid(t, !0)) {
c.paths[t.uuid] && c.paths[t.uuid].decRef();
c.paths[t.uuid] = o;
p.skeletonData = o;
p.setAnimation(0, i, s);
p.setCompleteListener(function() {
n && n();
});
l && l();
} else o.decRef();
}
});
};
e.prototype.addColorBdSpineAction = function() {};
e.prototype.onDestroy = function() {
for (var t in this.paths) this.paths[t].decRef();
this.paths = {};
};
return r([ s ], e);
}(cc.Component);
o.ObjectBase = l;
cc._RF.pop();
}, {
"../../mgrs/BundleMgr": "BundleMgr"
} ],