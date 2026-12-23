156: [ function(e, t) {
var i, r, n = t.exports = {};
function a() {
throw new Error("setTimeout has not been defined");
}
function s() {
throw new Error("clearTimeout has not been defined");
}
(function() {
try {
i = "function" == typeof setTimeout ? setTimeout : a;
} catch (e) {
i = a;
}
try {
r = "function" == typeof clearTimeout ? clearTimeout : s;
} catch (e) {
r = s;
}
})();
function o(e) {
if (i === setTimeout) return setTimeout(e, 0);
if ((i === a || !i) && setTimeout) {
i = setTimeout;
return setTimeout(e, 0);
}
try {
return i(e, 0);
} catch (t) {
try {
return i.call(null, e, 0);
} catch (t) {
return i.call(this, e, 0);
}
}
}
function c(e) {
if (r === clearTimeout) return clearTimeout(e);
if ((r === s || !r) && clearTimeout) {
r = clearTimeout;
return clearTimeout(e);
}
try {
return r(e);
} catch (t) {
try {
return r.call(null, e);
} catch (t) {
return r.call(this, e);
}
}
}
var f, h = [], u = !1, d = -1;
function l() {
if (u && f) {
u = !1;
f.length ? h = f.concat(h) : d = -1;
h.length && p();
}
}
function p() {
if (!u) {
var e = o(l);
u = !0;
for (var t = h.length; t; ) {
f = h;
h = [];
for (;++d < t; ) f && f[d].run();
d = -1;
t = h.length;
}
f = null;
u = !1;
c(e);
}
}
n.nextTick = function(e) {
var t = new Array(arguments.length - 1);
if (arguments.length > 1) for (var i = 1; i < arguments.length; i++) t[i - 1] = arguments[i];
h.push(new b(e, t));
1 !== h.length || u || o(p);
};
function b(e, t) {
this.fun = e;
this.array = t;
}
b.prototype.run = function() {
this.fun.apply(null, this.array);
};
n.title = "browser";
n.browser = !0;
n.env = {};
n.argv = [];
n.version = "";
n.versions = {};
function g() {}
n.on = g;
n.addListener = g;
n.once = g;
n.off = g;
n.removeListener = g;
n.removeAllListeners = g;
n.emit = g;
n.prependListener = g;
n.prependOnceListener = g;
n.listeners = function() {
return [];
};
n.binding = function() {
throw new Error("process.binding is not supported");
};
n.cwd = function() {
return "/";
};
n.chdir = function() {
throw new Error("process.chdir is not supported");
};
n.umask = function() {
return 0;
};
}, {} ],