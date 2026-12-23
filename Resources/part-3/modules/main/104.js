104: [ function(e, t) {
function i() {
this._events = this._events || {};
this._maxListeners = this._maxListeners || void 0;
}
t.exports = i;
i.EventEmitter = i;
i.prototype._events = void 0;
i.prototype._maxListeners = void 0;
i.defaultMaxListeners = 10;
i.prototype.setMaxListeners = function(e) {
if (!(t = e, "number" == typeof t) || e < 0 || isNaN(e)) throw TypeError("n must be a positive number");
var t;
this._maxListeners = e;
return this;
};
i.prototype.emit = function(e) {
var t, i, s, o, c, f;
this._events || (this._events = {});
if ("error" === e && (!this._events.error || n(this._events.error) && !this._events.error.length)) {
if ((t = arguments[1]) instanceof Error) throw t;
var h = new Error('Uncaught, unspecified "error" event. (' + t + ")");
h.context = t;
throw h;
}
if (a(i = this._events[e])) return !1;
if (r(i)) switch (arguments.length) {
case 1:
i.call(this);
break;

case 2:
i.call(this, arguments[1]);
break;

case 3:
i.call(this, arguments[1], arguments[2]);
break;

default:
o = Array.prototype.slice.call(arguments, 1);
i.apply(this, o);
} else if (n(i)) {
o = Array.prototype.slice.call(arguments, 1);
s = (f = i.slice()).length;
for (c = 0; c < s; c++) f[c].apply(this, o);
}
return !0;
};
i.prototype.addListener = function(e, t) {
var s;
if (!r(t)) throw TypeError("listener must be a function");
this._events || (this._events = {});
this._events.newListener && this.emit("newListener", e, r(t.listener) ? t.listener : t);
this._events[e] ? n(this._events[e]) ? this._events[e].push(t) : this._events[e] = [ this._events[e], t ] : this._events[e] = t;
if (n(this._events[e]) && !this._events[e].warned && (s = a(this._maxListeners) ? i.defaultMaxListeners : this._maxListeners) && s > 0 && this._events[e].length > s) {
this._events[e].warned = !0;
console.error("(node) warning: possible EventEmitter memory leak detected. %d listeners added. Use emitter.setMaxListeners() to increase limit.", this._events[e].length);
"function" == typeof console.trace && console.trace();
}
return this;
};
i.prototype.on = i.prototype.addListener;
i.prototype.once = function(e, t) {
if (!r(t)) throw TypeError("listener must be a function");
var i = !1;
function n() {
this.removeListener(e, n);
if (!i) {
i = !0;
t.apply(this, arguments);
}
}
n.listener = t;
this.on(e, n);
return this;
};
i.prototype.removeListener = function(e, t) {
var i, a, s, o;
if (!r(t)) throw TypeError("listener must be a function");
if (!this._events || !this._events[e]) return this;
s = (i = this._events[e]).length;
a = -1;
if (i === t || r(i.listener) && i.listener === t) {
delete this._events[e];
this._events.removeListener && this.emit("removeListener", e, t);
} else if (n(i)) {
for (o = s; o-- > 0; ) if (i[o] === t || i[o].listener && i[o].listener === t) {
a = o;
break;
}
if (a < 0) return this;
if (1 === i.length) {
i.length = 0;
delete this._events[e];
} else i.splice(a, 1);
this._events.removeListener && this.emit("removeListener", e, t);
}
return this;
};
i.prototype.removeAllListeners = function(e) {
var t, i;
if (!this._events) return this;
if (!this._events.removeListener) {
0 === arguments.length ? this._events = {} : this._events[e] && delete this._events[e];
return this;
}
if (0 === arguments.length) {
for (t in this._events) "removeListener" !== t && this.removeAllListeners(t);
this.removeAllListeners("removeListener");
this._events = {};
return this;
}
if (r(i = this._events[e])) this.removeListener(e, i); else if (i) for (;i.length; ) this.removeListener(e, i[i.length - 1]);
delete this._events[e];
return this;
};
i.prototype.listeners = function(e) {
return this._events && this._events[e] ? r(this._events[e]) ? [ this._events[e] ] : this._events[e].slice() : [];
};
i.prototype.listenerCount = function(e) {
if (this._events) {
var t = this._events[e];
if (r(t)) return 1;
if (t) return t.length;
}
return 0;
};
i.listenerCount = function(e, t) {
return e.listenerCount(t);
};
function r(e) {
return "function" == typeof e;
}
function n(e) {
return "object" == typeof e && null !== e;
}
function a(e) {
return void 0 === e;
}
}, {} ],