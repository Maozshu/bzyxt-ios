AtkSeriesMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0300fuwo/VEubJoJHrdWnFs", "AtkSeriesMgr");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.AtkSeriesMgr = void 0;
var i = function() {
function t() {
this.seriesMap = new Map();
this.nAtkIndex = 0;
}
t.prototype.addSeries = function(t, e) {
if (!this.seriesMap.has(e)) {
for (var o = [], i = 1; i <= t; ++i) {
o.push(i);
o.push(i);
}
var n = [];
this.seriesMap.set(e, n);
for (;o.length > 0; ) {
var r = Math.floor(o.length * Math.random()), a = o[r], s = n.length;
if (s > 0 && n[s - 1] == a) {
r < o.length - 1 ? ++r : r = 0;
a = o[r];
}
n.push(a);
o.splice(r, 1);
}
if (n[0] === n[n.length - 1]) {
var l = n[0];
n[0] = n[1];
n[1] = l;
}
}
};
t.prototype.getNxtID = function(t) {
var e = this.seriesMap.get(t);
this.nAtkIndex >= e.length && (this.nAtkIndex = 0);
return e[this.nAtkIndex++];
};
return t;
}();
o.AtkSeriesMgr = i;
cc._RF.pop();
}, {} ],