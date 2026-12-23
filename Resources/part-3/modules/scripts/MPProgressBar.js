MPProgressBar: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "10be8zpP5dAfYFySzUG8K1k", "MPProgressBar");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MPProgressBar = void 0;
var a = cc._decorator, s = a.ccclass, l = (a.property, function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._value = 0;
e._displayValue = 0;
e._isScrolling = !1;
e.scrSpeedV = 0;
e.initialWidth = 0;
return e;
}
e.prototype.onLoad = function() {
this.initialWidth = this.node.width;
};
e.prototype.setValue = function(t) {
this.progress = t;
this._displayValue = this._value = t;
};
e.prototype.scrollTo = function(t) {
if (t !== this._value) {
this._value = t;
this.scrSpeedV = (this._value - this._displayValue) / .3;
this._isScrolling = !0;
}
};
e.prototype.update = function(t) {
if (this._isScrolling) {
var e = this._displayValue;
this._displayValue += this.scrSpeedV * t;
if ((this._value - e) * (this._value - this._displayValue) <= 0) {
this._displayValue = this._value;
this._isScrolling = !1;
}
this.progress = this._displayValue;
}
};
e.prototype.getPosWidth = function() {
return this.initialWidth < this.node.width ? this.node.width : this.initialWidth;
};
Object.defineProperty(e.prototype, "progress", {
get: function() {
return this.node.width / this.initialWidth;
},
set: function(t) {
this.node.width = t * this.initialWidth;
},
enumerable: !1,
configurable: !0
});
return r([ s ], e);
}(cc.Component));
o.MPProgressBar = l;
cc._RF.pop();
}, {} ],