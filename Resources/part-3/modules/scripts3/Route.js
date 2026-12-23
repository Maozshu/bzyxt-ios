Route: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "eeed4OJrI9AZ7QbxX6N4pKX", "Route");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.Route = void 0;
var i = t("../../../scripts/gameconfigs/CFMgr"), s = function() {
function t(t) {
this.heads = [];
this.group = 0;
this._depth = 0;
this.heads.length = 0;
this.nodes = cc.js.createMap();
for (var e = 0; e < t.length; e++) {
var o = 0, s = t[e];
for (var n in s) o = parseInt(n);
var r = i.getItem(o, "rogue_point");
this.group = r.group;
this._addNode(o, {
id: o,
level: 0,
prev: r.unlock.concat(),
next: []
});
}
for (var n in this.nodes) (a = this.nodes[n]).prev.length <= 0 && this.heads.push(a);
for (e = 0; e < this.heads.length; e++) {
var a = this.heads[e];
this._travelNodes(a);
}
}
t.prototype._addNode = function(t, e) {
for (var o in this.nodes) {
var i = parseInt(o), s = this.nodes[o];
s.prev.indexOf(t) >= 0 ? e.next.push(i) : e.prev.indexOf(i) >= 0 && s.next.push(t);
}
this.nodes[t] = e;
};
t.prototype._travelNodes = function(t, e) {
void 0 === e && (e = 0);
e > this._depth && (this._depth = e);
t.level = e;
e++;
for (var o = t.next, i = 0; i < o.length; i++) this._travelNodes(this.getNode(o[i]), e);
};
t.prototype.getNode = function(t) {
return this.nodes[t] || null;
};
t.prototype.isEnd = function(t) {
var e = !1, o = this.getNode(t);
o && (e = o.next.length <= 0);
return e;
};
t.prototype.getNexts = function(t, e) {
void 0 === e && (e = !1);
var o, i = this.getNode(t);
if (i) {
o = i.next.concat();
if (e) for (var s in this.nodes) this.nodes[s].id != t && this.nodes[s].level == i.level && o.push(this.nodes[s].id);
} else {
o = [];
for (var s in this.nodes) {
var n = parseInt(s);
this.nodes[s].prev.length <= 0 && o.push(n);
}
}
return o;
};
return t;
}();
o.Route = s;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0
} ],