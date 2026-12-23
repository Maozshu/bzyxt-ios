PrgInfo: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a4082qUL8FLJJC90jfcA7Uj", "PrgInfo");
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
o.PrgInfo = void 0;
var a = cc._decorator, s = a.ccclass, l = a.property, c = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.pBar1 = null;
e.pBar2 = null;
e.pBar3 = null;
e.label = null;
e.showPercentage = !1;
e._max = 0;
e._value = -1;
e._displayValue = 0;
e._limit = 0;
e._displayLimit = 0;
e.n2ch = !1;
e.isScrollingV = !1;
e.isScrollingLmt = !1;
e.scrSpeedV = 0;
e.scrSpeedL = 0;
e._valueSD = -1;
e._displayValueSD = 0;
e.isScrollingVSD = !1;
e.scrSpeedVSD = 0;
e.tmpMax = 0;
e.tmpLimit = 0;
return e;
}
e.prototype.onLoad = function() {
var t = cc.view.getVisibleSize(), e = cc.view.getDesignResolutionSize(), o = t.width / e.width, i = this.node.getScale(cc.v2());
i.x *= o;
this.node.setScale(i);
};
e.prototype.setMax = function(t) {
if (t !== this._max) {
this._max = t;
this.n2ch = !0;
}
};
e.prototype.getMax = function() {
return this._max;
};
e.prototype.setLimit = function(t) {
if (t !== this._limit) {
this._displayLimit = this._limit = t;
this.n2ch = !0;
}
};
e.prototype.getLimit = function() {
return this._limit;
};
e.prototype.setValue = function(t) {
isNaN(t) && console.log("Not a number, plz check");
if (t !== this._value) {
this._displayValue = this._value = t;
this.n2ch = !0;
}
};
e.prototype.getValue = function() {
return this._value;
};
e.prototype.setValueSD = function(t) {
isNaN(t) && console.log("Not a number, plz check");
if (t !== this._valueSD) {
this._displayValueSD = this._valueSD = t;
this.n2ch = !0;
}
};
e.prototype.getValueSD = function() {
return this._valueSD;
};
e.prototype.update = function(t) {
if (this.isScrollingV) {
var e = this._displayValue;
this._displayValue += this.scrSpeedV * t;
if ((this._value - e) * (this._value - this._displayValue) <= 0) {
this._displayValue = this._value;
this.isScrollingV = !1;
}
this.n2ch = !0;
}
if (this.isScrollingLmt) {
e = this._displayLimit;
this._displayLimit += this.scrSpeedL * t;
if ((this._limit - e) * (this._limit - this._displayLimit) <= 0) {
this._displayLimit = this._limit;
this.isScrollingLmt = !1;
}
this.n2ch = !0;
}
if (this.n2ch) {
this.n2ch = !1;
this.pBar1.progress = this._displayValue / this._max;
this.pBar1.getComponentInChildren(cc.Mask) && (this.pBar1.getComponentInChildren(cc.Mask).node.width = this.pBar1.barSprite.node.width);
this.pBar2 && (this.pBar2.progress = this._displayLimit / this._max);
this.pBar3 && (this.pBar3.progress = this._displayValueSD / this._max);
this.label.string = this.showPercentage ? "[" + Math.floor(this._displayValue / this._max * 100) + "%]" : Math.floor(this._displayValue) + "/" + Math.floor(this._displayLimit);
}
};
e.prototype.scrollVTo = function(t) {
isNaN(t) && cc.log("Not a number, plz check");
if (t !== this._value) {
this._value = t;
this.scrSpeedV = (this._value - this._displayValue) / .3;
this.isScrollingV = !0;
}
};
e.prototype.scrollLmtTo = function(t) {
if (t !== this._limit) {
this._limit = t;
this.scrSpeedL = (this._limit - this._displayLimit) / .3;
this.isScrollingLmt = !0;
}
};
r([ l(cc.ProgressBar) ], e.prototype, "pBar1", void 0);
r([ l(cc.ProgressBar) ], e.prototype, "pBar2", void 0);
r([ l(cc.ProgressBar) ], e.prototype, "pBar3", void 0);
r([ l(cc.Label) ], e.prototype, "label", void 0);
r([ l(cc.Boolean) ], e.prototype, "showPercentage", void 0);
return r([ s ], e);
}(cc.Component);
o.PrgInfo = c;
cc._RF.pop();
}, {} ],