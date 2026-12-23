BinaryHeap: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "11f86e1JNpKXLqcuOwnaNpa", "BinaryHeap");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.BinaryHeap = void 0;
var i = function() {
function t(e) {
this.arr = [];
this.compareFun = null;
this.compareFun = e || t.defaultCompareFun;
}
t.defaultCompareFun = function(t, e) {
return t < e;
};
t.prototype.clear = function() {
this.arr = [];
};
t.prototype.insert = function(t) {
this.arr.push(t);
var e = this.arr.length - 1;
this.adjustNodes(this.arr, e);
};
t.prototype.adjustNodes = function(t, e) {
if (e > 0) {
var o = e - 1 >> 1;
if (this.compareFun(t[e], t[o])) {
var i = t[o];
t[o] = t[e];
t[e] = i;
this.adjustNodes(t, o);
}
}
};
t.prototype.extract = function() {
var t = this.arr[0];
this.arr[0] = this.arr[this.arr.length - 1];
this.arr.pop();
this.heapify(this.arr, 0);
return t;
};
t.prototype.heapify = function(t, e) {
var o = 1 + (e << 1), i = 2 + (e << 1), n = e;
o < t.length && this.compareFun(t[o], t[n]) && (n = o);
i < t.length && this.compareFun(t[i], t[n]) && (n = i);
if (n != e) {
var r = t[n];
t[n] = t[e];
t[e] = r;
this.heapify(t, n);
}
};
t.prototype.contains = function(t) {
return this.arr.indexOf(t) >= 0;
};
Object.defineProperty(t.prototype, "length", {
get: function() {
return this.arr.length;
},
enumerable: !1,
configurable: !0
});
return t;
}();
o.BinaryHeap = i;
cc._RF.pop();
}, {} ],