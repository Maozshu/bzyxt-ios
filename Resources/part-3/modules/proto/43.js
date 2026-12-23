43: [ function(e, r) {
r.exports = t;
var a = e(42);
(t.prototype = Object.create(a.prototype)).constructor = t;
var o = e(39);
function t() {
a.call(this);
}
t._configure = function() {
t.alloc = o._Buffer_allocUnsafe;
t.writeBytesBuffer = o.Buffer && o.Buffer.prototype instanceof Uint8Array && "set" === o.Buffer.prototype.set.name ? function(e, r, a) {
r.set(e, a);
} : function(e, r, a) {
if (e.copy) e.copy(r, a, 0, e.length); else for (var o = 0; o < e.length; ) r[a++] = e[o++];
};
};
t.prototype.bytes = function(e) {
o.isString(e) && (e = o._Buffer_from(e, "base64"));
var r = e.length >>> 0;
this.uint32(r);
r && this._push(t.writeBytesBuffer, r, e);
return this;
};
function n(e, r, a) {
e.length < 40 ? o.utf8.write(e, r, a) : r.utf8Write ? r.utf8Write(e, a) : r.write(e, a);
}
t.prototype.string = function(e) {
var r = o.Buffer.byteLength(e);
this.uint32(r);
r && this._push(n, r, e);
return this;
};
t._configure();
}, {
39: 39,
42: 42
} ]
}, {});
})();
cc._RF.pop();
}).call(this, "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});
}, {
1: void 0,
10: void 0,
11: void 0,
12: void 0,
13: void 0,
14: void 0,
15: void 0,
16: void 0,
17: void 0,
18: void 0,
2: void 0,
20: void 0,
21: void 0,
22: void 0,
23: void 0,
24: void 0,
25: void 0,
26: void 0,
27: void 0,
28: void 0,
29: void 0,
3: void 0,
30: void 0,
31: void 0,
32: void 0,
33: void 0,
34: void 0,
35: void 0,
36: void 0,
37: void 0,
38: void 0,
39: void 0,
4: void 0,
40: void 0,
41: void 0,
42: void 0,
43: void 0,
5: void 0,
6: void 0,
7: void 0,
8: void 0,
9: void 0
} ],