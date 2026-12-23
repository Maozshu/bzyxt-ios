MadNumber: [ function(t, e) {
"use strict";
cc._RF.push(e, "b50e89VoklGH4fpWyY6kGYd", "MadNumber");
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
var n = function() {
function t(t) {
void 0 === t && (t = "");
this.offset = Math.floor(1e4 * Math.random() + 1e4);
this.xo = 0;
this.chsm = null;
this._actIntv = null;
this._value = null;
this.tag = t;
this.value = 0;
}
i(t, [ {
key: "value",
get: function() {
if (!this._value) return 0;
if (isNaN(this._value[0])) return 0;
this.chsm[0], this.xo;
var t = this._value[0] - this.offset;
Math.floor(t);
return t;
},
set: function(e) {
var o = Math.floor(e);
this._actIntv = [ o ];
this.xo = t.getXo();
this.chsm = [ o ^ this.xo ];
var i = e + this.offset;
this._value = [ i ];
}
} ]);
return t;
}();
n.xos = [ 0xa2ccf8af79339000, 0x85d7aff3d100e800, 0x1302ee04d5c32900, 0x4412dea6b5b8f400 ];
n.n = 0;
n.getXo = function() {
4 == n.n && (this.n = 0);
return n.xos[this.n++];
};
e.exports = n;
cc._RF.pop();
}, {} ],