window.__require = function t(e, n, r) {
function o(c, u) {
if (!n[c]) {
if (!e[c]) {
var a = c.split("/");
a = a[a.length - 1];
if (!e[a]) {
var s = "function" == typeof __require && __require;
if (!u && s) return s(a, !0);
if (i) return i(a, !0);
throw new Error("Cannot find module '" + c + "'");
}
c = a;
}
var l = n[c] = {
exports: {}
};
e[c][0].call(l.exports, function(t) {
return o(e[c][1][t] || t);
}, l, l.exports, t, e, n, r);
}
return n[c].exports;
}
for (var i = "function" == typeof __require && __require, c = 0; c < r.length; c++) o(r[c]);
return o;
}({
LogoScreen: [ function(t, e, n) {
"use strict";
cc._RF.push(e, "81106curBNF2Lk8rKKnKPKd", "LogoScreen");
var r, o = this && this.__extends || (r = function(t, e) {
return (r = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n]);
})(t, e);
}, function(t, e) {
r(t, e);
function n() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (n.prototype = e.prototype, new n());
}), i = this && this.__decorate || function(t, e, n, r) {
var o, i = arguments.length, c = i < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, n) : r;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) c = Reflect.decorate(t, e, n, r); else for (var u = t.length - 1; u >= 0; u--) (o = t[u]) && (c = (i < 3 ? o(c) : i > 3 ? o(e, n, c) : o(e, n)) || c);
return i > 3 && c && Object.defineProperty(e, n, c), c;
}, c = this && this.__awaiter || function(t, e, n, r) {
return new (n || (n = Promise))(function(o, i) {
function c(t) {
try {
a(r.next(t));
} catch (t) {
i(t);
}
}
function u(t) {
try {
a(r.throw(t));
} catch (t) {
i(t);
}
}
function a(t) {
t.done ? o(t.value) : (e = t.value, e instanceof n ? e : new n(function(t) {
t(e);
})).then(c, u);
var e;
}
a((r = r.apply(t, e || [])).next());
});
}, u = this && this.__generator || function(t, e) {
var n, r, o, i, c = {
label: 0,
sent: function() {
if (1 & o[0]) throw o[1];
return o[1];
},
trys: [],
ops: []
};
return i = {
next: u(0),
throw: u(1),
return: u(2)
}, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
return this;
}), i;
function u(t) {
return function(e) {
return a([ t, e ]);
};
}
function a(i) {
if (n) throw new TypeError("Generator is already executing.");
for (;c; ) try {
if (n = 1, r && (o = 2 & i[0] ? r.return : i[0] ? r.throw || ((o = r.return) && o.call(r), 
0) : r.next) && !(o = o.call(r, i[1])).done) return o;
(r = 0, o) && (i = [ 2 & i[0], o.value ]);
switch (i[0]) {
case 0:
case 1:
o = i;
break;

case 4:
c.label++;
return {
value: i[1],
done: !1
};

case 5:
c.label++;
r = i[1];
i = [ 0 ];
continue;

case 7:
i = c.ops.pop();
c.trys.pop();
continue;

default:
if (!(o = c.trys, o = o.length > 0 && o[o.length - 1]) && (6 === i[0] || 2 === i[0])) {
c = 0;
continue;
}
if (3 === i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
c.label = i[1];
break;
}
if (6 === i[0] && c.label < o[1]) {
c.label = o[1];
o = i;
break;
}
if (o && c.label < o[2]) {
c.label = o[2];
c.ops.push(i);
break;
}
o[2] && c.ops.pop();
c.trys.pop();
continue;
}
i = e.call(t, c);
} catch (t) {
i = [ 6, t ];
r = 0;
} finally {
n = o = 0;
}
if (5 & i[0]) throw i[1];
return {
value: i[0] ? i[1] : void 0,
done: !0
};
}
};
Object.defineProperty(n, "__esModule", {
value: !0
});
n.LogoScreen = void 0;
var a = cc._decorator, s = a.ccclass, l = a.property, f = function(e) {
o(n, e);
function n() {
var t = null !== e && e.apply(this, arguments) || this;
t.popUpLayer = null;
t.versionLabel = null;
t.skeleton = null;
t.audioSource = null;
t.userId = "";
t.percentage = null;
t.isErrLogin = !1;
return t;
}
n.prototype.onLoad = function() {
cc.game.addPersistRootNode(this.popUpLayer);
var t = cc.assetManager.downloader._downloaders[".json"];
cc.assetManager.downloader.register({
".manifest": t
});
cc.assetManager.parser.register(".manifest", function(t, e, n) {
n(null, t);
});
};
n.prototype.start = function() {
var e = this, n = this, r = cc.assetManager.getBundle("donttouchme"), o = r.get("gameconfigs").json;
r.load("project", function(t, n) {
if (!t) {
var r = n._nativeAsset;
"string" == typeof n._nativeAsset && (r = JSON.parse(r));
var i = r.version;
jsb.fileUtils.isFileExist("project.manifest") && (i = JSON.parse(jsb.fileUtils.getStringFromFile("project.manifest")).version);
e.versionLabel.string = "v" + o.pkgv + "." + i;
}
});
var i = this.loadBundle("proto").then(function() {
return e.loadBundle("scripts");
}).then(function() {
return e.loadBundle("scripts2");
}).then(function() {
return e.loadBundle("scripts3");
}).then(function() {
return c(e, void 0, void 0, function() {
return u(this, function(e) {
switch (e.label) {
case 0:
console.log("load script bundles successfully!");
return [ 4, Promise.resolve().then(function() {
return t("../scripts/Bootstrap");
}) ];

case 1:
return [ 4, e.sent().setup(this) ];

case 2:
e.sent();
return [ 4, Promise.resolve().then(function() {
return t("../scripts2/Bootstrap2");
}) ];

case 3:
e.sent().setup(this);
return [ 4, Promise.resolve().then(function() {
return t("../scripts3/Bootstrap3");
}) ];

case 4:
e.sent().setup(this);
return [ 2 ];
}
});
});
}).then(function() {
r.releaseAll();
cc.assetManager.removeBundle(r);
}).then(function() {
return new Promise(function(n) {
return c(e, void 0, void 0, function() {
var e, r;
return u(this, function(o) {
switch (o.label) {
case 0:
return [ 4, Promise.resolve().then(function() {
return t("../scripts/mgrs/GameSettings");
}) ];

case 1:
e = o.sent();
(r = e.default).read();
this.audioSource.volume = r.musicVolume;
r.musicVolume <= 0 ? this.audioSource.pause() : this.audioSource.play();
if (cc.sys.platform == cc.sys.WECHAT_GAME) n(); else {
this.skeleton.setAnimation(0, "LD_ready", !1);
this.skeleton.setCompleteListener(function() {
n();
});
}
return [ 2 ];
}
});
});
});
}), a = new Promise(function(t) {
var n = cc.sys.platform == cc.sys.WECHAT_GAME ? 1 : 4;
e.scheduleOnce(function() {
t();
}, n);
});
Promise.all([ i, a ]).then(function() {
Promise.resolve().then(function() {
return t("../scripts/models/LoginModel");
}).then(function(r) {
r.loginModel.start();
Promise.resolve().then(function() {
return t("../scripts/mgrs/LoginMgr");
}).then(function(t) {
t.LoginMgr.errorLogin = function(t) {
n.isErrLogin = t;
};
});
e.node.on(cc.Node.EventType.TOUCH_END, function(t) {
t.stopPropagation();
if (n.isErrLogin) {
n.isErrLogin = !1;
r.loginModel.start();
}
}, e);
});
});
};
n.prototype.loadBundle = function(t) {
return new Promise(function(e) {
cc.assetManager.loadBundle(t, function(t, n) {
t ? console.error(t) : e(n);
});
});
};
n.prototype.onDestroy = function() {
this.node.targetOff(this);
};
i([ l(cc.Node) ], n.prototype, "popUpLayer", void 0);
i([ l(cc.Label) ], n.prototype, "versionLabel", void 0);
i([ l(sp.Skeleton) ], n.prototype, "skeleton", void 0);
i([ l(cc.AudioSource) ], n.prototype, "audioSource", void 0);
i([ l(cc.String) ], n.prototype, "userId", void 0);
i([ l(cc.Label) ], n.prototype, "percentage", void 0);
return i([ s ], n);
}(cc.Component);
n.LogoScreen = f;
cc._RF.pop();
}, {
"../scripts/Bootstrap": void 0,
"../scripts/mgrs/GameSettings": void 0,
"../scripts/mgrs/LoginMgr": void 0,
"../scripts/models/LoginModel": void 0,
"../scripts2/Bootstrap2": void 0,
"../scripts3/Bootstrap3": void 0
} ],
clipboard: [ function(t, e, n) {
"use strict";
cc._RF.push(e, "59cddBi6WpFKoZfuJw3Z4+D", "clipboard");
void 0, r = function() {
return function() {
var t = {
686: function(t, e, n) {
n.d(e, {
default: function() {
return j;
}
});
var r = n(279), o = n.n(r), i = n(370), c = n.n(i), u = n(817), a = n.n(u);
function s(t) {
try {
return document.execCommand(t);
} catch (t) {
return !1;
}
}
var l = function(t) {
var e = a()(t);
s("cut");
return e;
};
function f(t) {
var e = "rtl" === document.documentElement.getAttribute("dir"), n = document.createElement("textarea");
n.style.fontSize = "12pt";
n.style.border = "0";
n.style.padding = "0";
n.style.margin = "0";
n.style.position = "absolute";
n.style[e ? "right" : "left"] = "-9999px";
var r = window.pageYOffset || document.documentElement.scrollTop;
n.style.top = "".concat(r, "px");
n.setAttribute("readonly", "");
n.value = t;
return n;
}
var p = function(t) {
var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
container: document.body
}, n = "";
if ("string" == typeof t) {
var r = f(t);
e.container.appendChild(r);
n = a()(r);
s("copy");
r.remove();
} else {
n = a()(t);
s("copy");
}
return n;
};
function d(t) {
return (d = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
return typeof t;
} : function(t) {
return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
})(t);
}
var y = function() {
var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, e = t.action, n = void 0 === e ? "copy" : e, r = t.container, o = t.target, i = t.text;
if ("copy" !== n && "cut" !== n) throw new Error('Invalid "action" value, use either "copy" or "cut"');
if (void 0 !== o) {
if (!o || "object" !== d(o) || 1 !== o.nodeType) throw new Error('Invalid "target" value, use a valid Element');
if ("copy" === n && o.hasAttribute("disabled")) throw new Error('Invalid "target" attribute. Please use "readonly" instead of "disabled" attribute');
if ("cut" === n && (o.hasAttribute("readonly") || o.hasAttribute("disabled"))) throw new Error('Invalid "target" attribute. You can\'t cut text from elements with "readonly" or "disabled" attributes');
}
return i ? p(i, {
container: r
}) : o ? "cut" === n ? l(o) : p(o, {
container: r
}) : void 0;
};
function h(t) {
return (h = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
return typeof t;
} : function(t) {
return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
})(t);
}
function v(t, e) {
if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
}
function g(t, e) {
for (var n = 0; n < e.length; n++) {
var r = e[n];
r.enumerable = r.enumerable || !1;
r.configurable = !0;
"value" in r && (r.writable = !0);
Object.defineProperty(t, r.key, r);
}
}
function m(t, e, n) {
e && g(t.prototype, e);
n && g(t, n);
return t;
}
function b(t, e) {
if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
t.prototype = Object.create(e && e.prototype, {
constructor: {
value: t,
writable: !0,
configurable: !0
}
});
e && w(t, e);
}
function w(t, e) {
return (w = Object.setPrototypeOf || function(t, e) {
t.__proto__ = e;
return t;
})(t, e);
}
function S(t, e) {
return !e || "object" !== h(e) && "function" != typeof e ? _(t) : e;
}
function _(t) {
if (void 0 === t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
return t;
}
function E() {
if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
if (Reflect.construct.sham) return !1;
if ("function" == typeof Proxy) return !0;
try {
Date.prototype.toString.call(Reflect.construct(Date, [], function() {}));
return !0;
} catch (t) {
return !1;
}
}
function L(t) {
return (L = Object.setPrototypeOf ? Object.getPrototypeOf : function(t) {
return t.__proto__ || Object.getPrototypeOf(t);
})(t);
}
function x(t, e) {
var n = "data-clipboard-".concat(t);
if (e.hasAttribute(n)) return e.getAttribute(n);
}
var j = function() {
b(r, o());
var t, e, n = (t = r, e = E(), function() {
var n, r = L(t);
if (e) {
var o = L(this).constructor;
n = Reflect.construct(r, arguments, o);
} else n = r.apply(this, arguments);
return S(this, n);
});
function r(t, e) {
var o;
v(this, r);
(o = n.call(this)).resolveOptions(e);
o.listenClick(t);
return o;
}
m(r, [ {
key: "resolveOptions",
value: function() {
var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
this.action = "function" == typeof t.action ? t.action : this.defaultAction;
this.target = "function" == typeof t.target ? t.target : this.defaultTarget;
this.text = "function" == typeof t.text ? t.text : this.defaultText;
this.container = "object" === h(t.container) ? t.container : document.body;
}
}, {
key: "listenClick",
value: function(t) {
var e = this;
this.listener = c()(t, "click", function(t) {
return e.onClick(t);
});
}
}, {
key: "onClick",
value: function(t) {
var e = t.delegateTarget || t.currentTarget, n = this.action(e) || "copy", r = y({
action: n,
container: this.container,
target: this.target(e),
text: this.text(e)
});
this.emit(r ? "success" : "error", {
action: n,
text: r,
trigger: e,
clearSelection: function() {
e && e.focus();
document.activeElement.blur();
window.getSelection().removeAllRanges();
}
});
}
}, {
key: "defaultAction",
value: function(t) {
return x("action", t);
}
}, {
key: "defaultTarget",
value: function(t) {
var e = x("target", t);
if (e) return document.querySelector(e);
}
}, {
key: "defaultText",
value: function(t) {
return x("text", t);
}
}, {
key: "destroy",
value: function() {
this.listener.destroy();
}
} ], [ {
key: "copy",
value: function(t) {
var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
container: document.body
};
return p(t, e);
}
}, {
key: "cut",
value: function(t) {
return l(t);
}
}, {
key: "isSupported",
value: function() {
var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [ "copy", "cut" ], e = "string" == typeof t ? [ t ] : t, n = !!document.queryCommandSupported;
e.forEach(function(t) {
n = n && !!document.queryCommandSupported(t);
});
return n;
}
} ]);
return r;
}();
},
828: function(t) {
if ("undefined" != typeof Element && !Element.prototype.matches) {
var e = Element.prototype;
e.matches = e.matchesSelector || e.mozMatchesSelector || e.msMatchesSelector || e.oMatchesSelector || e.webkitMatchesSelector;
}
t.exports = function(t, e) {
for (;t && 9 !== t.nodeType; ) {
if ("function" == typeof t.matches && t.matches(e)) return t;
t = t.parentNode;
}
};
},
438: function(t, e, n) {
var r = n(828);
function o(t, e, n, r, o) {
var c = i.apply(this, arguments);
t.addEventListener(n, c, o);
return {
destroy: function() {
t.removeEventListener(n, c, o);
}
};
}
function i(t, e, n, o) {
return function(n) {
n.delegateTarget = r(n.target, e);
n.delegateTarget && o.call(t, n);
};
}
t.exports = function(t, e, n, r, i) {
if ("function" == typeof t.addEventListener) return o.apply(null, arguments);
if ("function" == typeof n) return o.bind(null, document).apply(null, arguments);
"string" == typeof t && (t = document.querySelectorAll(t));
return Array.prototype.map.call(t, function(t) {
return o(t, e, n, r, i);
});
};
},
879: function(t, e) {
e.node = function(t) {
return void 0 !== t && t instanceof HTMLElement && 1 === t.nodeType;
};
e.nodeList = function(t) {
var n = Object.prototype.toString.call(t);
return void 0 !== t && ("[object NodeList]" === n || "[object HTMLCollection]" === n) && "length" in t && (0 === t.length || e.node(t[0]));
};
e.string = function(t) {
return "string" == typeof t || t instanceof String;
};
e.fn = function(t) {
return "[object Function]" === Object.prototype.toString.call(t);
};
},
370: function(t, e, n) {
var r = n(879), o = n(438);
function i(t, e, n) {
t.addEventListener(e, n);
return {
destroy: function() {
t.removeEventListener(e, n);
}
};
}
function c(t, e, n) {
Array.prototype.forEach.call(t, function(t) {
t.addEventListener(e, n);
});
return {
destroy: function() {
Array.prototype.forEach.call(t, function(t) {
t.removeEventListener(e, n);
});
}
};
}
function u(t, e, n) {
return o(document.body, t, e, n);
}
t.exports = function(t, e, n) {
if (!t && !e && !n) throw new Error("Missing required arguments");
if (!r.string(e)) throw new TypeError("Second argument must be a String");
if (!r.fn(n)) throw new TypeError("Third argument must be a Function");
if (r.node(t)) return i(t, e, n);
if (r.nodeList(t)) return c(t, e, n);
if (r.string(t)) return u(t, e, n);
throw new TypeError("First argument must be a String, HTMLElement, HTMLCollection, or NodeList");
};
},
817: function(t) {
t.exports = function(t) {
var e;
if ("SELECT" === t.nodeName) {
t.focus();
e = t.value;
} else if ("INPUT" === t.nodeName || "TEXTAREA" === t.nodeName) {
var n = t.hasAttribute("readonly");
n || t.setAttribute("readonly", "");
t.select();
t.setSelectionRange(0, t.value.length);
n || t.removeAttribute("readonly");
e = t.value;
} else {
t.hasAttribute("contenteditable") && t.focus();
var r = window.getSelection(), o = document.createRange();
o.selectNodeContents(t);
r.removeAllRanges();
r.addRange(o);
e = r.toString();
}
return e;
};
},
279: function(t) {
function e() {}
e.prototype = {
on: function(t, e, n) {
var r = this.e || (this.e = {});
(r[t] || (r[t] = [])).push({
fn: e,
ctx: n
});
return this;
},
once: function(t, e, n) {
var r = this;
function o() {
r.off(t, o);
e.apply(n, arguments);
}
o._ = e;
return this.on(t, o, n);
},
emit: function(t) {
for (var e = [].slice.call(arguments, 1), n = ((this.e || (this.e = {}))[t] || []).slice(), r = 0, o = n.length; r < o; r++) n[r].fn.apply(n[r].ctx, e);
return this;
},
off: function(t, e) {
var n = this.e || (this.e = {}), r = n[t], o = [];
if (r && e) for (var i = 0, c = r.length; i < c; i++) r[i].fn !== e && r[i].fn._ !== e && o.push(r[i]);
o.length ? n[t] = o : delete n[t];
return this;
}
};
t.exports = e;
t.exports.TinyEmitter = e;
}
}, e = {};
function n(r) {
if (e[r]) return e[r].exports;
var o = e[r] = {
exports: {}
};
t[r](o, o.exports, n);
return o.exports;
}
n.n = function(t) {
var e = t && t.__esModule ? function() {
return t.default;
} : function() {
return t;
};
n.d(e, {
a: e
});
return e;
};
n.d = function(t, e) {
for (var r in e) n.o(e, r) && !n.o(t, r) && Object.defineProperty(t, r, {
enumerable: !0,
get: e[r]
});
};
n.o = function(t, e) {
return Object.prototype.hasOwnProperty.call(t, e);
};
return n(686);
}().default;
}, "object" == typeof n && "object" == typeof e ? e.exports = r() : "function" == typeof define && define.amd ? define([], r) : "object" == typeof n ? n.ClipboardJS = r() : (void 0).ClipboardJS = r();
var r;
cc._RF.pop();
}, {} ]
}, {}, [ "LogoScreen", "clipboard" ]);