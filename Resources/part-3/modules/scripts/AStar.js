AStar: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7469dOMb9lL2biUlsK6aFtO", "AStar");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.AStar = void 0;
var i = t("../datastructs/BinaryHeap"), n = function() {
function t(e, o) {
void 0 === e && (e = 1);
void 0 === o && (o = 1.414213562373);
this._straightCost = 1;
this._diagCost = 1;
this._round = 0;
this._ignoreUnwalkables = !1;
this._open = null;
this._heuristic = null;
this._grid = null;
this._startNode = null;
this._endNode = null;
this._path = null;
this._straightCost = e;
this._diagCost = o;
this._open = new i.BinaryHeap(t.minFun);
this._heuristic = this.diagonal;
}
t.minFun = function(t, e) {
return t.f < e.f;
};
t.prototype.findPath = function(t, e) {
void 0 === e && (e = !1);
this._ignoreUnwalkables = e;
this._grid = t;
this._startNode = t.startNode;
this._endNode = t.endNode;
this._round++;
this._startNode.g = 0;
this._startNode.h = this._heuristic(this._startNode);
this._startNode.f = this._startNode.g + this._startNode.h;
this._startNode.round = this._round;
this._open.clear();
return this.search();
};
t.prototype.search = function() {
for (var t = this._startNode, e = this._grid; t != this._endNode; ) {
for (var o = Math.max(0, t.x - 1), i = Math.min(e.numCols - 1, t.x + 1), n = Math.max(0, t.y - 1), r = Math.min(e.numRows - 1, t.y + 1), a = o; a <= i; ++a) for (var s = n; s <= r; ++s) this.testNode(e.getNode(a, s), t);
if (this._open.length <= 0) {
console.log("no path");
return !1;
}
t = this._open.extract();
}
this.buildPath();
return !0;
};
t.prototype.buildPath = function() {
this._path = [];
var t = this._endNode;
this._path.push(t);
for (;t != this._startNode; ) {
t = t.parent;
this._path.unshift(t);
}
};
t.prototype.testNode = function(t, e) {
if (t && (this._ignoreUnwalkables || t.walkable) && t != e) {
var o = this._straightCost;
t.x != e.x && t.y != e.y && (o = this._diagCost);
var i = e.g + o * t.costMultiplier, n = this._heuristic(t), r = i + n;
if (t.round == this._round) {
if (r < t.f) {
t.f = r;
t.g = i;
t.h = n;
t.parent = e;
t.parent == e.parent && console.log("wtf");
}
} else {
t.f = r;
t.g = i;
t.h = n;
t.parent = e;
this._open.insert(t);
t.round = this._round;
t.parent == e.parent && console.log("wtf");
}
}
};
t.prototype.diagonal = function(t) {
var e = Math.abs(t.x - this._endNode.x), o = Math.abs(t.y - this._endNode.y);
return this._straightCost * (e + o) + (this._diagCost - 2 * this._straightCost) * Math.min(e, o);
};
t.prototype.manhattan = function(t) {
var e = Math.abs(t.x - this._endNode.x), o = Math.abs(t.y - this._endNode.y);
return this._straightCost * (e + o);
};
Object.defineProperty(t.prototype, "path", {
get: function() {
return this._path;
},
enumerable: !1,
configurable: !0
});
return t;
}();
o.AStar = n;
cc._RF.pop();
}, {
"../datastructs/BinaryHeap": "BinaryHeap"
} ],