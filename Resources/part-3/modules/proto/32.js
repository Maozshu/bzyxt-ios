32: [ function(e, r) {
r.exports = o;
var a = e(39);
(o.prototype = Object.create(a.EventEmitter.prototype)).constructor = o;
function o(e, r, o) {
if ("function" != typeof e) throw TypeError("rpcImpl must be a function");
a.EventEmitter.call(this);
this.rpcImpl = e;
this.requestDelimited = Boolean(r);
this.responseDelimited = Boolean(o);
}
o.prototype.rpcCall = function e(r, o, t, n, s) {
if (!n) throw TypeError("request must be specified");
var c = this;
if (!s) return a.asPromise(e, c, r, o, t, n);
if (!c.rpcImpl) {
setTimeout(function() {
s(Error("already ended"));
}, 0);
return undefined;
}
try {
return c.rpcImpl(r, o[c.requestDelimited ? "encodeDelimited" : "encode"](n).finish(), function(e, a) {
if (e) {
c.emit("error", e, r);
return s(e);
}
if (null === a) {
c.end(!0);
return undefined;
}
if (!(a instanceof t)) try {
a = t[c.responseDelimited ? "decodeDelimited" : "decode"](a);
} catch (e) {
c.emit("error", e, r);
return s(e);
}
c.emit("data", a, r);
return s(null, a);
});
} catch (e) {
c.emit("error", e, r);
setTimeout(function() {
s(e);
}, 0);
return undefined;
}
};
o.prototype.end = function(e) {
if (this.rpcImpl) {
e || this.rpcImpl(null, null, null);
this.rpcImpl = null;
this.emit("end").off();
}
return this;
};
}, {
39: 39
} ],