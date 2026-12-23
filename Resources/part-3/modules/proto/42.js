42: [ function(e, r) {
r.exports = u;
var a, o = e(39), t = o.LongBits, n = o.base64, s = o.utf8;
function c(e, r, a) {
this.fn = e;
this.len = r;
this.next = undefined;
this.val = a;
}
function i() {}
function l(e) {
this.head = e.head;
this.tail = e.tail;
this.len = e.len;
this.next = e.states;
}
function u() {
this.len = 0;
this.head = new c(i, 0, 0);
this.tail = this.head;
this.states = null;
}
var p = function() {
return o.Buffer ? function() {
return (u.create = function() {
return new a();
})();
} : function() {
return new u();
};
};
u.create = p();
u.alloc = function(e) {
return new o.Array(e);
};
o.Array !== Array && (u.alloc = o.pool(u.alloc, o.Array.prototype.subarray));
u.prototype._push = function(e, r, a) {
this.tail = this.tail.next = new c(e, r, a);
this.len += r;
return this;
};
function d(e, r, a) {
r[a] = 255 & e;
}
function m(e, r) {
this.len = e;
this.next = undefined;
this.val = r;
}
m.prototype = Object.create(c.prototype);
m.prototype.fn = function(e, r, a) {
for (;e > 127; ) {
r[a++] = 127 & e | 128;
e >>>= 7;
}
r[a] = e;
};
u.prototype.uint32 = function(e) {
this.len += (this.tail = this.tail.next = new m((e >>>= 0) < 128 ? 1 : e < 16384 ? 2 : e < 2097152 ? 3 : e < 268435456 ? 4 : 5, e)).len;
return this;
};
u.prototype.int32 = function(e) {
return e < 0 ? this._push(g, 10, t.fromNumber(e)) : this.uint32(e);
};
u.prototype.sint32 = function(e) {
return this.uint32((e << 1 ^ e >> 31) >>> 0);
};
function g(e, r, a) {
for (;e.hi; ) {
r[a++] = 127 & e.lo | 128;
e.lo = (e.lo >>> 7 | e.hi << 25) >>> 0;
e.hi >>>= 7;
}
for (;e.lo > 127; ) {
r[a++] = 127 & e.lo | 128;
e.lo = e.lo >>> 7;
}
r[a++] = e.lo;
}
u.prototype.uint64 = function(e) {
var r = t.from(e);
return this._push(g, r.length(), r);
};
u.prototype.int64 = u.prototype.uint64;
u.prototype.sint64 = function(e) {
var r = t.from(e).zzEncode();
return this._push(g, r.length(), r);
};
u.prototype.bool = function(e) {
return this._push(d, 1, e ? 1 : 0);
};
function b(e, r, a) {
r[a] = 255 & e;
r[a + 1] = e >>> 8 & 255;
r[a + 2] = e >>> 16 & 255;
r[a + 3] = e >>> 24;
}
u.prototype.fixed32 = function(e) {
return this._push(b, 4, e >>> 0);
};
u.prototype.sfixed32 = u.prototype.fixed32;
u.prototype.fixed64 = function(e) {
var r = t.from(e);
return this._push(b, 4, r.lo)._push(b, 4, r.hi);
};
u.prototype.sfixed64 = u.prototype.fixed64;
u.prototype.float = function(e) {
return this._push(o.float.writeFloatLE, 4, e);
};
u.prototype.double = function(e) {
return this._push(o.float.writeDoubleLE, 8, e);
};
var f = o.Array.prototype.set ? function(e, r, a) {
r.set(e, a);
} : function(e, r, a) {
for (var o = 0; o < e.length; ++o) r[a + o] = e[o];
};
u.prototype.bytes = function(e) {
var r = e.length >>> 0;
if (!r) return this._push(d, 1, 0);
if (o.isString(e)) {
var a = u.alloc(r = n.length(e));
n.decode(e, a, 0);
e = a;
}
return this.uint32(r)._push(f, r, e);
};
u.prototype.string = function(e) {
var r = s.length(e);
return r ? this.uint32(r)._push(s.write, r, e) : this._push(d, 1, 0);
};
u.prototype.fork = function() {
this.states = new l(this);
this.head = this.tail = new c(i, 0, 0);
this.len = 0;
return this;
};
u.prototype.reset = function() {
if (this.states) {
this.head = this.states.head;
this.tail = this.states.tail;
this.len = this.states.len;
this.states = this.states.next;
} else {
this.head = this.tail = new c(i, 0, 0);
this.len = 0;
}
return this;
};
u.prototype.ldelim = function() {
var e = this.head, r = this.tail, a = this.len;
this.reset().uint32(a);
if (a) {
this.tail.next = e.next;
this.tail = r;
this.len += a;
}
return this;
};
u.prototype.finish = function() {
for (var e = this.head.next, r = this.constructor.alloc(this.len), a = 0; e; ) {
e.fn(e.val, r, a);
a += e.len;
e = e.next;
}
return r;
};
u._configure = function(e) {
a = e;
u.create = p();
a._configure();
};
}, {
39: 39
} ],