QuadTreeNode: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f329c3ve7FPlIZuwG1WPLQi", "QuadTreeNode");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.QuadTreeNode = void 0;
var i = t("../utils/RectUtils"), n = function() {
function t(t) {
this.mContents = [];
this.mBounds = null;
this.mNodes = [];
this.mBounds = t;
}
Object.defineProperty(t.prototype, "bounds", {
get: function() {
return this.mBounds;
},
enumerable: !1,
configurable: !0
});
t.prototype.query = function(t) {
var e = [];
for (var o in this.mContents) {
var n = this.mContents[o];
i.RectUtils.rectIntersectsRect(t, n.getBoundingBox()) && e.push(n);
}
for (var o in this.mNodes) {
var r = this.mNodes[o];
if (!r.isEmpty) {
if (i.RectUtils.rectContainsRect(r.bounds, t)) {
e = e.concat(r.query(t));
break;
}
i.RectUtils.rectContainsRect(t, r.bounds) ? e = e.concat(r.subtreeContents) : i.RectUtils.rectIntersectsRect(r.bounds, t) && (e = e.concat(r.query(t)));
}
}
return e;
};
t.prototype.insert = function(t) {
var e = t.getBoundingBox();
if (i.RectUtils.rectContainsRect(this.mBounds, e)) {
0 == this.mNodes.length && this.createSubNodes();
for (var o in this.mNodes) if (i.RectUtils.rectContainsRect(this.mNodes[o].bounds, e)) {
this.mNodes[o].insert(t);
return;
}
this.contents.push(t);
} else console.log("feature is out of the bounds of this quadtree node");
};
t.prototype.createSubNodes = function() {
if (!(this.mBounds.width * this.mBounds.height <= 10)) {
var e = .5 * this.mBounds.width, o = .5 * this.mBounds.height;
this.mNodes.push(new t(cc.rect(this.mBounds.x, this.mBounds.y, e, o)));
this.mNodes.push(new t(cc.rect(this.mBounds.x, this.mBounds.y + o, e, o)));
this.mNodes.push(new t(cc.rect(this.mBounds.x + e, this.mBounds.y, e, o)));
this.mNodes.push(new t(cc.rect(this.mBounds.x + e, this.mBounds.y + o, e, o)));
}
};
t.prototype.rectEmpty = function(t) {
return t && 0 === t.x && 0 === t.y && 0 === t.width && 0 === t.height;
};
Object.defineProperty(t.prototype, "isEmpty", {
get: function() {
return this.rectEmpty(this.mBounds) || this.mNodes.length <= 0;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "subtreeContents", {
get: function() {
var t = [];
for (var e in this.mNodes) t = t.concat(this.mNodes[e].contents);
return t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "count", {
get: function() {
var t = 0;
for (var e in this.mNodes) t += this.mNodes[e].contents.length;
return t + this.mContents.length;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "contents", {
get: function() {
return this.mContents;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "nodes", {
get: function() {
return this.mNodes;
},
enumerable: !1,
configurable: !0
});
return t;
}();
o.QuadTreeNode = n;
cc._RF.pop();
}, {
"../utils/RectUtils": "RectUtils"
} ],