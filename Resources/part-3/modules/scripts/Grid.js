Grid: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "cf657Z4ioxFSI3lYX4wEBjK", "Grid");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.Grid = void 0;
var i = t("./ANode"), n = function() {
function t(t, e) {
this._numCols = 0;
this._numRows = 0;
this._nodes = [];
this._startNode = null;
this._endNode = null;
this._numCols = t;
this._numRows = e;
for (var o = 0; o < t; ++o) {
this._nodes[o] = [];
for (var n = 0; n < e; ++n) {
var r = new i.ANode();
r.x = o;
r.y = n;
this._nodes[o][n] = r;
}
}
}
t.prototype.setStartNode = function(t, e) {
this._startNode = this.getNode(t, e);
};
t.prototype.setEndNode = function(t, e) {
this._endNode = this.getNode(t, e);
};
t.prototype.getNode = function(t, e) {
return t < 0 || t >= this._numCols || e < 0 || e >= this._numRows ? null : this._nodes[t][e];
};
Object.defineProperty(t.prototype, "startNode", {
get: function() {
return this._startNode;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "endNode", {
get: function() {
return this._endNode;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "numCols", {
get: function() {
return this._numCols;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "numRows", {
get: function() {
return this._numRows;
},
enumerable: !1,
configurable: !0
});
t.prototype.toString = function() {
for (var t = "", e = 0; e < this._numRows; ++e) for (var o = 0; o < this._numCols; ++o) {
0 != o && (o % this._numCols == 0 ? t += "\n" : t += " ");
this.getNode(o, e).walkable ? t += "0" : t += "1";
}
return t;
};
return t;
}();
o.Grid = n;
cc._RF.pop();
}, {
"./ANode": "ANode"
} ],