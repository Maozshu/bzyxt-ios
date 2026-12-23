FSCamera: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "88c97atNVRDgZVE0No+pvVW", "FSCamera");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.FSCamera = void 0;
var i = t("../FSSettings"), n = t("./BattleActor"), r = function() {
function t(t, e, o) {
this.scrollingBgs = null;
this._x = 0;
this._y = 0;
this.player1 = null;
this.player2 = null;
this._zoom = 1;
this.width = cc.view.getVisibleSize().width;
this.height = 546;
this.infinite = !1;
this.mapWidth = 0;
this.moveSpeed = 120;
this.zoomSpeed = .5;
this.pt = cc.v3();
this.halfW = 0;
this.sc1 = null;
this.sc2 = null;
this.collider = null;
this.isMoveCamera = 0;
this.scrollingBgs = t;
this.player1 = e;
this.player2 = o;
this.infinite = i.FSSettings.infinite;
this.mapWidth = i.FSSettings.mapWidth;
this.sc1 = this.player1.getComponent(n.BattleActor);
this.sc2 = this.player2.getComponent(n.BattleActor);
var r = this.sc1.phyObj.getComponent(cc.BoxCollider);
this.halfW = .5 * r.size.width;
this.collider = r;
}
t.prototype.switch1 = function(t) {
this.player1 = t;
this.sc1 = this.player1.getComponent(n.BattleActor);
};
t.prototype.switch2 = function(t) {
this.player2 = t;
this.sc2 = this.player2.getComponent(n.BattleActor);
};
t.prototype.step = function(t) {
if (0 == this.isMoveCamera) {
var e = this.sc1, o = this.sc2, i = this.collider, n = Math.abs(e.pos.x - o.pos.x) + i.size.width, r = Math.max(e.pos.y + i.size.height, o.pos.y + i.size.height), a = r > this.height ? this.height / r : 1, s = n > this.width ? this.width / n : 1, l = Math.min(s, a), c = e.pos.x - this.halfW, p = o.pos.x - this.halfW, h = Math.min(c, p), u = e.pos.x + this.halfW, f = o.pos.x + this.halfW, d = Math.max(u, f);
if (l < this.zoom) this.zoom = l; else if (l > this.zoom) {
var g = this.zoom;
(g += this.zoomSpeed * t) > l && (g = l);
this.zoom = g;
}
var m = .5 * (e.pos.x + o.pos.x), y = this.leftMostCx, v = this.rightMostCx;
this.infinite || (m < y ? m = y : m > v && (m = v));
var _ = this.width / this.zoom * .5, S = this.x - _, M = this.x + _;
if (h < S) this.x = Math.max(h + _, y); else if (d > M) this.x = Math.min(d - _, v); else {
var I = this.x;
if (this.x < m) {
(I += this.moveSpeed * t) > m && (I = m);
this.x = I;
} else if (I > m) {
(I -= this.moveSpeed * t) < m && (I = m);
this.x = I;
}
}
}
};
t.prototype.moveDistance = function(t, e) {
for (var o = 0; o < 10; o++) {
var i = this.collider, n = Math.abs(t.x - e.x) + i.size.width, r = Math.max(t.y + i.size.height, e.y + i.size.height), a = r > this.height ? this.height / r : 1, s = n > this.width ? this.width / n : 1, l = Math.min(s, a), c = t.x - this.halfW, p = e.x - this.halfW, h = Math.min(c, p), u = t.x + this.halfW, f = e.x + this.halfW, d = Math.max(u, f);
if (l < this.zoom) this.zoom = l; else if (l > this.zoom) {
var g = this.zoom;
(g += .016 * this.zoomSpeed) > l && (g = l);
this.zoom = g;
}
var m = .5 * (t.x + e.x), y = this.leftMostCx, v = this.rightMostCx;
this.infinite || (m < y ? m = y : m > v && (m = v));
var _ = this.width / this.zoom * .5, S = this.x - _, M = this.x + _;
if (h < S) this.x = Math.max(h + _, y); else if (d > M) this.x = Math.min(d - _, v); else {
var I = this.x;
if (this.x < m) {
(I += .016 * this.moveSpeed) > m && (I = m);
this.x = I;
} else if (I > m) {
(I -= .016 * this.moveSpeed) < m && (I = m);
this.x = I;
}
}
}
};
Object.defineProperty(t.prototype, "leftMostCx", {
get: function() {
return this.infinite ? -Infinity : .5 * -this.mapWidth + .5 * this.width / this.zoom;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "rightMostCx", {
get: function() {
return this.infinite ? Infinity : .5 * this.mapWidth - .5 * this.width / this.zoom;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "x", {
get: function() {
return this._x;
},
set: function(t) {
var e = this;
this._x = t;
this.scrollingBgs.forEach(function(t) {
t.updatePosX(e._x);
});
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "y", {
get: function() {
return this._y;
},
set: function(t) {
var e = this;
this._y = t;
this.scrollingBgs.forEach(function(t) {
t.updatePosY(e._y);
});
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "zoom", {
get: function() {
return this._zoom;
},
set: function(t) {
this._zoom = t;
this.scrollingBgs.forEach(function(e) {
e.setScale(t);
});
},
enumerable: !1,
configurable: !0
});
t.prototype.dispose = function() {
cc.Tween.stopAllByTarget(this);
};
return t;
}();
o.FSCamera = r;
cc._RF.pop();
}, {
"../FSSettings": "FSSettings",
"./BattleActor": "BattleActor"
} ],