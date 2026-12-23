AcupointBonus: [ function(t, e) {
"use strict";
cc._RF.push(e, "d69846T8EZPkrarZZrCBeYl", "AcupointBonus");
function o(t, e) {
for (var o = 0; o < e.length; o++) {
var i = e[o];
i.enumerable = i.enumerable || !1;
i.configurable = !0;
"value" in i && (i.writable = !0);
Object.defineProperty(t, i.key, i);
}
}
function i(t, e, i) {
e && o(t.prototype, e);
i && o(t, i);
Object.defineProperty(t, "prototype", {
writable: !1
});
return t;
}
function n(t, e) {
t.prototype = Object.create(e.prototype);
t.prototype.constructor = t;
r(t, e);
}
function r(t, e) {
return (r = Object.setPrototypeOf || function(t, e) {
t.__proto__ = e;
return t;
})(t, e);
}
var a = function(t) {
n(e, t);
function e(e, o) {
var i;
void 0 === e && (e = 0);
void 0 === o && (o = 0);
(i = t.call(this, e, o) || this).target = null;
i.acpid = 0;
i.acpidType = [ 1, 2 ];
return i;
}
i(e, [ {
key: "baseValue",
get: function() {
return this.target.jinmaiCh > 0 && this.acpidType.indexOf(Math.floor(this.acpid / 1e3)) >= 0 ? this._baseValue * (1 + .01 * this.target.jinmaiCh) : this._baseValue;
},
set: function(t) {
this._baseValue = t;
}
}, {
key: "baseMultiplier",
get: function() {
return this.target.jinmaiCh > 0 && this.acpidType.indexOf(Math.floor(this.acpid / 1e3)) >= 0 ? this._baseMultiplier * (1 + .01 * this.target.jinmaiCh) : this._baseMultiplier;
},
set: function(t) {
this._baseMultiplier = t;
}
} ]);
return e;
}(t("./RawBonus"));
e.exports = a;
cc._RF.pop();
}, {
"./RawBonus": "RawBonus"
} ],