IrregularShape: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2f1d6Lb3YhH6aeEVAj3ev6X", "IrregularShape");
var i, s = this && this.__extends || (i = function(t, e) {
return (i = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
})(t, e);
}, function(t, e) {
i(t, e);
function o() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (o.prototype = e.prototype, new o());
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
var r = cc._decorator, a = r.ccclass, c = r.property, p = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.graphics = null;
e.fillColor = cc.Color.BLUE;
e.strokeColor = cc.Color.BLACK;
e.lineWidth = 3;
e.points = [];
return e;
}
e.prototype.start = function() {
this.drawShape();
};
e.prototype.drawShape = function() {
if (this.graphics && 0 != this.points.length) {
this.graphics.clear();
this.graphics.fillColor = this.fillColor;
this.graphics.lineWidth = this.lineWidth;
this.graphics.strokeColor = this.strokeColor;
this.graphics.moveTo(this.points[0].x, this.points[0].y);
for (var t = 1; t < this.points.length; t++) this.graphics.lineTo(this.points[t].x, this.points[t].y);
this.graphics.close();
this.graphics.fill();
this.graphics.stroke();
}
};
e.prototype.addPoint = function(t, e) {
this.points.push(cc.v2(t, e));
this.drawShape();
};
e.prototype.addPointArray = function(t) {
this.points = t;
this.drawShape();
};
e.prototype.clearPoints = function() {
this.points = [];
this.graphics.clear();
};
e.prototype.generateRandomShape = function(t, e) {
void 0 === t && (t = 7);
void 0 === e && (e = 100);
this.points = [];
for (var o = 0; o < t; o++) {
var i = o / t * 2 * Math.PI, s = e * (.7 + .6 * Math.random()), n = Math.cos(i) * s, r = Math.sin(i) * s;
this.points.push(cc.v2(n, r));
}
this.drawShape();
};
n([ c(cc.Graphics) ], e.prototype, "graphics", void 0);
n([ c(cc.Color) ], e.prototype, "fillColor", void 0);
n([ c(cc.Color) ], e.prototype, "strokeColor", void 0);
n([ c ], e.prototype, "lineWidth", void 0);
return n([ a ], e);
}(cc.Component);
o.default = p;
cc._RF.pop();
}, {} ],