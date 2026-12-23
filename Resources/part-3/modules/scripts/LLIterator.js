LLIterator: [ function(t, e) {
"use strict";
cc._RF.push(e, "9a66bbQ2rRAvZjTHmbo1+jt", "LLIterator");
function o(t, e) {
for (var o = 0; o < e.length; o++) {
var i = e[o];
i.enumerable = i.enumerable || !1;
i.configurable = !0;
"value" in i && (i.writable = !0);
Object.defineProperty(t, i.key, i);
}
}
function i(t, e, i) {
e && o(t.prototype, e);
i && o(t, i);
Object.defineProperty(t, "prototype", {
writable: !1
});
return t;
}
var n = function() {
function t(t, e) {
this.llist = t;
this.cur = e ? this.llist.tail : this.llist.head;
}
var e = t.prototype;
e.next = function() {
this.cur = this.cur.next;
return this.cur;
};
e.prev = function() {
this.cur = this.cur.prev;
return this.cur;
};
i(t, [ {
key: "data",
get: function() {
return this.cur;
}
} ]);
return t;
}();
e.exports = n;
cc._RF.pop();
}, {} ],