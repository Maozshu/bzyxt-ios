LinkedList: [ function(t, e) {
"use strict";
cc._RF.push(e, "a78bfsVPhxLrq96NoXD4671", "LinkedList");
var o = t("./LLIterator"), i = function() {
function t() {
this.head = null;
this.tail = null;
this.numElements = 0;
}
var e = t.prototype;
e.addNode = function(t) {
++this.numElements;
if (this.head) {
var e = this.head;
this.head = t;
this.head.next = e;
e.prev = this.head;
} else this.tail = this.head = t;
};
e.removeNode = function(t) {
t.prev && (t.prev.next = t.next);
t.next && (t.next.prev = t.prev);
this.head == t && (this.head = t.next);
this.tail == t && (this.tail = t.prev);
--this.numElements;
};
e.begin = function() {
return new o(this);
};
e.beginReverse = function() {
return new o(this, !0);
};
return t;
}();
e.exports = i;
cc._RF.pop();
}, {
"./LLIterator": "LLIterator"
} ],