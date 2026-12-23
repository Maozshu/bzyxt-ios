UIComponent: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "644606a02pPPJaP2AK9+iGZ", "UIComponent");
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
});
Object.defineProperty(o, "__esModule", {
value: !0
});
o.UIComponent = void 0;
var r = t("../../gameconfigs/LangMgr"), a = t("../../gameconfigs/AppData"), s = t("../../mgrs/DebugMgr"), l = t("../../mgrs/BundleMgr"), c = t("../../models/ColorVerModel"), p = t("../../mgrs/SoundMgr"), h = t("../../models/RoleOtherInfo"), u = t("../../gameconfigs/CFMgr"), f = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.viewMap = new Map();
e.lbMap = new Map();
e.data = null;
e.prefabName = null;
e.paths = {};
e.isOnClick = !0;
e.lastToggle = null;
e.prefabMap = null;
e._tHandler = null;
e._closeEvents = [];
return e;
}
e.prototype.onLoad = function() {
this.traverseNode(this.node, "");
this.addEventListeners();
};
e.prototype.traverseNode = function(t, e) {
for (var o = t.children, i = o.length, n = 0; n < i; ++n) {
var s = o[n];
s._isLbNode = !1;
var l = e + s.name;
this.viewMap.set(l, s);
var c = null;
if (s.getParent() && "LbNode" == s.getParent().name) {
s._isLbNode = !0;
c = s.getParent().getParent();
}
if ("en" == a.lang) {
if (s._isLbNode) {
s._isLbNode = !1;
if (c) for (var p = 0; p < c.children.length; p++) {
var h = c.children[p];
if (h && h.name == s.name && h != s) {
h._isLbNode = !0;
h.active = !1;
}
}
var u = s.getComponent(cc.Label);
u && (u.enableRoll = !0);
var f = s.getComponent(cc.RichText);
f && (f.enableRoll = !0);
}
} else if (s._isLbNode) {
s.getParent().active = !1;
var d = s.getComponent(cc.Label);
d && (d.enableRoll = !1);
var g = s.getComponent(cc.RichText);
g && (g.enableRoll = !1);
}
var m = s.getComponent(cc.Label), y = s.getComponent(cc.RichText);
if (m || y) {
if (m) {
var v = m.string;
v.length > 0 && "#" === v.charAt(0) && (m.string = r.getText(v.substring(1)));
}
for (var _ = l.split("/"), S = !1, M = 0, I = 0; I < _.length; I++) if ("LbNode" == _[I]) {
_.splice(I, 1);
M = I;
S = !0;
break;
}
if (S) {
for (var E = "", T = 0; T < _.length; T++) E = 0 == T ? _[T] : E + "/" + _[T];
this.lbMap.set(E, M);
}
"en" == a.lang && this.getPathByNode(l);
}
this.traverseNode(s, e + s.name + "/");
}
};
e.prototype.getPathByNode = function(t) {
var e = "", o = this.lbMap.get(t);
if (o >= 0) {
var i = t.split("/");
i.length > 0 && i.splice(o, 0, "LbNode");
for (var n = 0; n < i.length; n++) e = 0 == n ? i[n] : e + "/" + i[n];
}
if ("en" == a.lang) {
if (o >= 0) {
(r = this.viewMap.get(t)) && (r.active = !1);
return this.viewMap.get(e);
}
} else if (o >= 0) {
var r;
(r = this.viewMap.get(e)) && (r.active = !1);
}
return this.viewMap.get(t);
};
e.prototype.addButtonListen = function(t, e, o, i, n, r) {
var a = this;
void 0 === i && (i = 0);
void 0 === n && (n = 200);
void 0 === r && (r = null);
null == i && (i = 0);
null == n && (n = 200);
if (t) {
t.func = o;
t.tag1 = i;
t.outTime = n;
t.isOnClick = !0;
this.isOnClick = !0;
t.on("click", function(o) {
if (null == a.lastToggle && a.isOnClick) {
a.isOnClick = !1;
a.lastToggle = t;
a.delay(.001 * t.outTime).then(function() {
t.isOnClick = !0;
a.lastToggle = null;
a.isOnClick = !0;
});
if (t.func && t.isOnClick) {
t.isOnClick = !1;
t.func.call(e, o);
}
} else if (a.lastToggle) {
var i = a.lastToggle.getComponent(cc.Toggle), n = t.getComponent(cc.Toggle);
if (i && n && i != n) {
i.check();
n.uncheck();
}
}
r && p.SoundMgr.playEffect(r);
}, e);
}
};
e.prototype.delay = function(t) {
var e = this;
return new Promise(function(o) {
e.scheduleOnce(o, t);
});
};
e.prototype.removeButtonListen = function(t, e, o) {
t && t.off("click", o, e);
};
e.prototype.changButtonTag = function(t, e) {
t.tag1 = e;
};
e.prototype.addEventListeners = function() {};
e.prototype.removeEventListeners = function() {};
e.prototype.setData = function(t) {
for (var e = [], o = 1; o < arguments.length; o++) e[o - 1] = arguments[o];
this.data = t;
};
e.prototype.setLabelTitle = function() {};
e.prototype.setSpriteFrame = function(t, e, o, i, n) {
var r = this;
void 0 === o && (o = !0);
if (t) {
n || (n = l.default.common);
n = this.checkActiveBundleFunc(e, n);
e = this.checkExchangeSpritPath(e, n);
n.load(e + "", cc.SpriteFrame, function(n, a) {
if (n) {
cc.log(n);
i && i(null, n);
s.show(e, 0);
} else {
a.addRef();
if (cc.isValid(t, !0)) {
var l = t.getComponent(cc.Sprite);
if (l) {
r.paths[t.uuid] && r.paths[t.uuid].decRef();
r.paths[t.uuid] = a;
l.spriteFrame = a;
null != o && (t.active = o);
i && i(a);
}
} else a.decRef();
}
});
}
};
e.prototype.setColorSpriteFrame = function(t, e, o, i) {
var n = this;
void 0 === o && (o = !0);
void 0 === i && (i = null);
t && c.ColorVerModel.getCurrentRes().load(e + "", cc.SpriteFrame, function(r, a) {
if (r) {
cc.log(r);
s.show(e, 0);
} else {
a.addRef();
if (cc.isValid(t, !0)) {
var l = t.getComponent(cc.Sprite);
if (l) {
n.paths[t.uuid] && n.paths[t.uuid].decRef();
n.paths[t.uuid] = a;
l.spriteFrame = a;
null != o && (t.active = o);
i && i();
}
} else a.decRef();
}
});
};
e.prototype.setSpriteFrameName = function(t, e, o, i, n) {
var r = this;
void 0 === i && (i = null);
if (t) {
n || (n = l.default.common);
(n = this.checkActiveBundleFunc(e, n)).load(e, cc.SpriteAtlas, function(n, l) {
if (n) {
cc.log(n);
i && i(null, n);
s.show(e + "---\x3e" + o, 0);
} else {
l.addRef();
if (cc.isValid(t, !0)) {
var c = t.getComponent(cc.Sprite);
if (c) {
o = function(t) {
if ("zh" == a.lang || t.includes("_en") || t.includes("_tw")) return t;
var e = t + "_" + a.lang;
return l.getSpriteFrame(e) ? e : t;
}(o);
r.paths[t.uuid] && r.paths[t.uuid].decRef();
r.paths[t.uuid] = l;
var p = l.getSpriteFrame(o);
p || cc.warn(e + " doesn't contain img " + o + ".");
c.spriteFrame = p;
i && i(p);
}
} else l.decRef();
}
});
}
};
e.prototype.setSpriteAtlasFrameName = function(t, e, o) {
var i = this;
t && l.default.colorBd.load(e, cc.SpriteAtlas, function(n, r) {
if (n) {
cc.log(n);
s.show(e + "---\x3e" + o, 0);
} else {
r.addRef();
if (cc.isValid(t, !0)) {
var a = t.getComponent(cc.Sprite);
if (a) {
i.paths[t.uuid] && i.paths[t.uuid].decRef();
i.paths[t.uuid] = r;
a.spriteFrame = r.getSpriteFrame(o);
}
} else r.decRef();
}
});
};
e.prototype.setItemSprite = function(t, e, o) {
var i = this, n = u.getItem(e, "item"), r = cc.assetManager.getBundle("item"), a = "";
r.load("icon_item", cc.SpriteAtlas, function(r, l) {
if (r) {
cc.log(r);
s.show("icon_item---\x3e" + a, 0);
} else {
l.addRef();
if (l.getSpriteFrame(n.icon_item)) a = n.icon_item; else {
if (!l.getSpriteFrame(e.toString())) {
cc.warn("Item plist doesn't contain item " + e + ".");
l.decRef();
return;
}
a = e.toString();
}
if (cc.isValid(t, !0)) {
var c = t.getComponent(cc.Sprite);
if (c) {
i.paths[t.uuid] && i.paths[t.uuid].decRef();
i.paths[t.uuid] = l;
var p = l.getSpriteFrame(a);
c.spriteFrame = p;
if (o) {
c.sizeMode = cc.Sprite.SizeMode.CUSTOM;
c.trim = !1;
var h = p.getOriginalSize(), u = Math.min(o.width / h.width, o.height / h.height);
t.setContentSize(h.width * u, h.height * u);
}
}
} else l.decRef();
}
});
};
e.prototype.setSkeletonData = function(t, e, o, i, n, r, a, c, p) {
var h = this;
void 0 === i && (i = 1);
void 0 === n && (n = 0);
void 0 === r && (r = null);
void 0 === a && (a = !0);
void 0 === c && (c = !0);
void 0 === p && (p = null);
if (cc.isValid(t, !0)) {
var u = t.getComponent(sp.Skeleton);
u.skeletonData && u.clearTracks();
t.setScale(cc.v3(i, i, i));
p || (p = l.default.common);
p.load(e, sp.SkeletonData, function(i, l) {
if (i) {
cc.log(i);
s.show(e + "---\x3e" + o, 0);
} else {
l.addRef();
if (cc.isValid(t, !0)) {
if (l) {
h.paths[t.uuid] && h.paths[t.uuid].decRef();
h.paths[t.uuid] = l;
u.skeletonData = l;
t.active = a;
u.premultipliedAlpha = !1;
u.setAnimation(n, o, c);
u.setCompleteListener(h.setCompleteListener.bind(h));
r && r();
}
} else l.decRef();
}
});
}
};
e.prototype.changeSpriteMaterial = function(t, e) {
var o = t.getComponent(cc.RenderComponent), i = cc.Material.getBuiltinMaterial(e ? "2d-gray-sprite" : "2d-sprite");
o.setMaterial(0, i);
};
e.prototype.setCompleteListener = function() {};
e.prototype.onDisable = function() {};
e.prototype.getEnChildByName = function(t, e) {
if ("en" == a.lang) {
var o = t.getChildByName(e);
o && (o.active = !1);
if (i = t.getChildByName("LbNode")) return i.getChildByName(e);
} else {
var i;
(i = t.getChildByName("LbNode")) && (i.active = !1);
}
return t.getChildByName(e);
};
e.prototype.onDestroy = function() {
this.removeEventListeners();
this.viewMap.clear();
this.prefabName && (l.default.prefabs.getAssetInfo(this.prefabName) ? cc.error("Bundle prefabs doesn't contain the prefabName: " + this.prefabName) : l.default.prefabs.release(this.prefabName, cc.Prefab));
for (var t in this.paths) this.paths[t].decRef();
this.paths = {};
this.prefabMap && this.releasePrefabData(this.prefabMap);
for (var e = 0; e < this._closeEvents.length; e++) this._closeEvents[e] && this._closeEvents[e]();
};
e.prototype.addCloseEvent = function(t) {
this._closeEvents.push(t);
};
e.prototype.releasePrefabData = function(t) {
if (this.isNullPrefabMap(t)) {
var e = t.bd, o = t.prefab, i = cc.assetManager.getBundle(e);
i.get(o) && i.release(o, cc.Prefab);
}
};
e.prototype.isNullPrefabMap = function(t) {
var e = !1;
for (var o in t) {
e = !0;
break;
}
return e;
};
e.prototype.checkActiveBundleFunc = function(t, e) {
var o = t.split("/"), i = h.RoleOtherInfo.activeResData;
if ("dafuweng" == o[0] && i.hasOwnProperty(25) && i[25][0] > 0) {
t = "25/mono" + i[25][0].toString() + "/" + t;
return l.default.autoActiveBundle;
}
return e;
};
e.prototype.checkExchangeSpritPath = function(t, e) {
if ("zh" == a.lang || t.includes("_en") || t.includes("_tw")) return t;
var o = t + "_" + a.lang;
return e.getInfoWithPath(o) ? o : t;
};
e.prototype.setPageTouchable = function(t, e) {
var o = this;
void 0 === e && (e = 0);
if (this._tHandler) {
this.unschedule(this._tHandler);
this._tHandler = null;
}
this.isOnClick = t;
if (!t && e) {
this._tHandler = function() {
o.isOnClick = !0;
o._tHandler = null;
};
this.scheduleOnce(this._tHandler, e);
}
};
e.prototype.createOverlay = function(t, e, o) {
void 0 === o && (o = 60);
var i = new cc.Node();
i.name = "OverLay";
i.addComponent(cc.BlockInputEvents);
var n = i.addComponent(cc.Widget);
n.isAlignTop = !0;
n.isAlignBottom = !0;
n.isAlignLeft = !0;
n.isAlignRight = !0;
n.top = 0;
n.bottom = 0;
n.left = 0;
n.right = 0;
var r = i.addComponent(cc.Graphics);
r.lineWidth = 0;
r.fillColor = cc.color(0, 0, 0, o);
r.rect(.5 * -t, .5 * -e, t, e);
r.fill();
return i;
};
return e;
}(cc.Component);
o.UIComponent = f;
cc._RF.pop();
}, {
"../../gameconfigs/AppData": "AppData",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/DebugMgr": "DebugMgr",
"../../mgrs/SoundMgr": "SoundMgr",
"../../models/ColorVerModel": "ColorVerModel",
"../../models/RoleOtherInfo": "RoleOtherInfo"
} ],