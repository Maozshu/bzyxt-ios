LayerMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "66d19zTJ01AXZVb4SfVCAYC", "LayerMgr");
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
o.LayerMgr = void 0;
var l = t("../../splashscreen/startscreen"), c = t("../gui/uicomponents/Alert"), p = t("../models/WeiXinQQModel"), h = t("./LoginMgr"), u = t("./SoundMgr"), f = t("../gameconfigs/LangMgr"), d = t("../core/events/MessageCenter"), g = cc._decorator, m = g.ccclass, y = g.property, v = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.sceneContainer = null;
e.popDownLayer = null;
e.popUpLayer = null;
e.roleControlLayer = null;
e.popUpLayer1 = null;
e.bulletTitleLayer = null;
e.bulletCurtainLayer = null;
e.camera = null;
e.upperMask = null;
e.downMask = null;
e.left = null;
e.right = null;
e.shotCamera = null;
return e;
}
o = e;
e.prototype.onLoad = function() {
o.sceneContainer = this.sceneContainer;
o.popDownLayer = this.popDownLayer;
o.popUpLayer = this.popUpLayer;
o.roleControlLayer = this.roleControlLayer;
o.popUpLayer1 = this.popUpLayer1;
o.bulletTitleLayer = this.bulletTitleLayer;
o.bulletCurtainLayer = this.bulletCurtainLayer;
o.camera = this.camera;
o.shotCamera = this.shotCamera;
cc.game.on(cc.game.EVENT_HIDE, function() {
u.SoundMgr.pauseMusic();
});
var t = this;
cc.game.on(cc.game.EVENT_SHOW, function() {
u.SoundMgr.resumeMusic();
t.checkUpdate();
});
var e = cc.sys.os !== cc.sys.OS_ANDROID || jsb.reflection.callStaticMethod("org/cocos2dx/lib/Cocos2dxHelper", "getSDKVersion", "()I") >= 28, i = this.getComponent(cc.Canvas);
if (e) {
var n = cc.view.getDesignResolutionSize(), r = n.width / n.height, a = cc.view.getCanvasSize();
if (a.width / a.height <= r) {
i.fitHeight = !1;
i.fitWidth = !0;
} else {
i.fitHeight = !0;
i.fitWidth = !1;
}
this.upperMask.active = this.downMask.active = this.left.active = this.right.active = !1;
}
if (!e || h.LoginMgr.checkMiniGame() || h.LoginMgr.checkMiniH5()) {
if (!h.LoginMgr.checkMiniGame() && !h.LoginMgr.checkMiniH5()) {
i.fitHeight = !0;
i.fitWidth = !0;
}
cc.sys.getSafeAreaRect = function() {
var t, e, o = null, i = cc.view.getFrameSize(), n = cc.view.getVisibleSizeInPixel(), r = 0;
if (cc.sys.platform == cc.sys.BYTEDANCE_GAME) {
var a = tt.getSystemInfoSync().safeArea;
t = new cc.Vec2(a.left, a.height - tt.getMenuButtonLayout().bottom + a.top - 5);
e = new cc.Vec2(a.right, tt.getMenuButtonLayout().bottom + 5);
} else if (cc.sys.platform == cc.sys.WECHAT_GAME || p.WeiXinQQModel.isMiniGame()) {
a = p.WeiXinQQModel.miniSdk.getSystemInfoSync().safeArea;
var s = p.WeiXinQQModel.miniSdk.getMenuButtonBoundingClientRect();
if (cc.sys.platform == cc.sys.VIVO_GAME) {
var l = p.WeiXinQQModel.miniSdk.getSystemInfoSync(), c = l.isHole ? l.hole_y + l.hole_radius : 0, u = l.isNotch ? p.WeiXinQQModel.miniSdk.getNotchHeightSync() : 0;
t = new cc.Vec2(0, i.height);
e = new cc.Vec2(a.right, 120 + u + 2 * c);
} else {
t = new cc.Vec2(a.left, a.height - s.bottom + a.top - 5);
e = new cc.Vec2(a.right, s.bottom + 5);
}
} else if (h.LoginMgr.checkMiniH5()) {
t = new cc.Vec2(0, i.height);
e = new cc.Vec2(i.width, 60);
} else {
o = jsb.Device.getSafeAreaEdge();
r = .5 * (i.height - n.height);
o.z = o.x = r;
o.y = o.w = .5 * (i.width - n.width);
t = new cc.Vec2(o.y, i.height - o.z);
e = new cc.Vec2(i.width - o.w, o.x);
}
var f = {
left: 0,
top: 0,
width: i.width,
height: i.height
};
cc.view.convertToLocationInView(t.x, t.y, f, t);
cc.view.convertToLocationInView(e.x, e.y, f, e);
cc.view._convertPointWithScale(t);
cc.view._convertPointWithScale(e);
return h.LoginMgr.checkMiniGame() || h.LoginMgr.checkMiniH5() ? cc.rect(t.x, 0, e.x - t.x, e.y) : cc.rect(t.x, t.y, e.x - t.x, e.y - t.y);
};
}
};
e.prototype.checkUpdate = function() {
return a(this, void 0, void 0, function() {
var t, e, o, i;
return s(this, function(n) {
switch (n.label) {
case 0:
if (!l.Startscreen.hotUpdateUrl) return [ 2 ];
t = function(t, e) {
cc.log("远程版本号:" + e + "，本地版本号:" + t);
e > t && c.default.show(f.getText(6001701), [ {
name: f.getText(634),
flag: 0
} ], function() {
d.MessageCenter.cleanup();
cc.game.restart();
u.SoundMgr.stopEffects();
u.SoundMgr.stopMusic();
}, "");
};
return [ 4, this.loadManifest(l.Startscreen.hotUpdateUrl + "version.manifest") ];

case 1:
e = n.sent();
if (!jsb.fileUtils.isFileExist("project.manifest")) return [ 3, 2 ];
o = JSON.parse(jsb.fileUtils.getStringFromFile("project.manifest"));
t(Number(o.version), e.version);
return [ 3, 4 ];

case 2:
return [ 4, this.getProjectAsset() ];

case 3:
i = n.sent();
t(i, e.version);
n.label = 4;

case 4:
return [ 2 ];
}
});
});
};
e.prototype.getProjectAsset = function() {
return new Promise(function(t, e) {
var o = cc.assetManager.getBundle("donttouchme");
o ? t(o) : cc.assetManager.loadBundle("donttouchme", function(o, i) {
o && e(o.stack);
t(i);
});
}).then(function(t) {
return new Promise(function(e) {
t.load("project", cc.Asset, function(t, o) {
var i = o._nativeAsset;
"string" == typeof o._nativeAsset && (i = JSON.parse(i));
var n = Number(i.version);
e(n);
});
});
});
};
e.prototype.loadManifest = function(t) {
return new Promise(function(e, o) {
t += "?v=" + Date.now();
cc.assetManager.loadRemote(t, function(i, n) {
if (i) o(i); else {
var r = n._$nativeAsset;
cc.assetManager.cacheManager && cc.assetManager.cacheManager.removeCache(t);
e(r);
}
});
});
};
e.prototype.onDestroy = function() {
o.popUpLayer = o.popUpLayer1 = o.roleControlLayer = o.popDownLayer = o.bulletTitleLayer = o.bulletCurtainLayer = o.topLayer;
o.camera = null;
o.shotCamera = null;
};
var o;
e.topLayer = null;
e.sceneContainer = null;
e.popDownLayer = null;
e.popUpLayer = null;
e.roleControlLayer = null;
e.popUpLayer1 = null;
e.bulletTitleLayer = null;
e.bulletCurtainLayer = null;
e.camera = null;
e.shotCamera = null;
r([ y(cc.Node) ], e.prototype, "sceneContainer", void 0);
r([ y(cc.Node) ], e.prototype, "popDownLayer", void 0);
r([ y(cc.Node) ], e.prototype, "popUpLayer", void 0);
r([ y(cc.Node) ], e.prototype, "roleControlLayer", void 0);
r([ y(cc.Node) ], e.prototype, "popUpLayer1", void 0);
r([ y(cc.Node) ], e.prototype, "bulletTitleLayer", void 0);
r([ y(cc.Node) ], e.prototype, "bulletCurtainLayer", void 0);
r([ y(cc.Camera) ], e.prototype, "camera", void 0);
r([ y(cc.Node) ], e.prototype, "upperMask", void 0);
r([ y(cc.Node) ], e.prototype, "downMask", void 0);
r([ y(cc.Node) ], e.prototype, "left", void 0);
r([ y(cc.Node) ], e.prototype, "right", void 0);
r([ y(cc.Camera) ], e.prototype, "shotCamera", void 0);
return o = r([ m ], e);
}(cc.Component);
o.LayerMgr = v;
cc._RF.pop();
}, {
"../../splashscreen/startscreen": void 0,
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../models/WeiXinQQModel": "WeiXinQQModel",
"./LoginMgr": "LoginMgr",
"./SoundMgr": "SoundMgr"
} ],