QuadTree: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d61b8wAKdxHkpBHEwl+KT1M", "QuadTree");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.QuadTree = void 0;
var i = t("./QuadTreeNode"), n = function() {
function t(t) {
this._root = null;
this._bounds = null;
this._bounds = t;
this._root = new i.QuadTreeNode(this._bounds);
}
Object.defineProperty(t.prototype, "count", {
get: function() {
return this._root.count;
},
enumerable: !1,
configurable: !0
});
t.prototype.insert = function(t) {
this._root.insert(t);
};
t.prototype.query = function(t) {
return this._root.query(t);
};
return t;
}();
o.QuadTree = n;
cc._RF.pop();
}, {
"./QuadTreeNode": "QuadTreeNode"
} ],