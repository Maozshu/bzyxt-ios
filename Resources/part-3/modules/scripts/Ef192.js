Ef192: [ function(t, e) {
"use strict";
cc._RF.push(e, "705d5Od5etL9J7JmPUCZ13t", "Ef192");
function o(t, e) {
t.prototype = Object.create(e.prototype);
t.prototype.constructor = t;
i(t, e);
}
function i(t, e) {
return (i = Object.setPrototypeOf || function(t, e) {
t.__proto__ = e;
return t;
})(t, e);
}
var n = t("./SEBase"), r = t("../utils/ArrayUtils"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.add = !1;
this.target.beforeAtkEfs.push(this);
this.target.afterAtkEfs.push(this);
this.changsd = !1;
};
i.trigger = function(t, e) {
if (t.sd.remaining > 0) {
var o = this.dataN.length > 0 ? this.dataN : [ 0 ], i = this.dataM[0];
if (this.add) {
if (!this.changsd) {
this.changsd = !0;
for (var n = 0; n < o.length; n++) {
if (0 == o[n]) {
t.SDRemaining = 0;
t.sd.remaining = t.sd.remaining * (1 + .01 * i);
break;
}
if (o[n] == e) {
t.SDRemaining = 0;
t.sd.remaining = t.sd.remaining * (1 + .01 * i);
break;
}
}
}
} else {
this.add = !0;
for (var r = 0; r < o.length; r++) {
if (0 == o[r]) {
t.SDRemaining = t.sd.remaining;
t.sd.remaining = t.sd.remaining / (1 + .01 * i);
this.changsd = !1;
break;
}
if (o[r] == e) {
t.SDRemaining = t.sd.remaining;
t.sd.remaining = t.sd.remaining / (1 + .01 * i);
this.changsd = !1;
break;
}
}
}
} else this.add = !1;
};
i.dispose = function() {
var t = this.target.beforeAtkEfs.indexOf(this);
r.fastRemoveAt(t, this.target.beforeAtkEfs);
t = this.target.afterAtkEfs.indexOf(this);
r.fastRemoveAt(t, this.target.afterAtkEfs);
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],