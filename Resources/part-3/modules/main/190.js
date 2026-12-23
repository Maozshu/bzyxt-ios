190: [ function(e, t) {
var i = e("inherits"), r = e("./sha512"), n = e("./hash"), a = e("safe-buffer").Buffer, s = new Array(160);
function o() {
this.init();
this._w = s;
n.call(this, 128, 112);
}
i(o, r);
o.prototype.init = function() {
this._ah = 3418070365;
this._bh = 1654270250;
this._ch = 2438529370;
this._dh = 355462360;
this._eh = 1731405415;
this._fh = 2394180231;
this._gh = 3675008525;
this._hh = 1203062813;
this._al = 3238371032;
this._bl = 914150663;
this._cl = 812702999;
this._dl = 4144912697;
this._el = 4290775857;
this._fl = 1750603025;
this._gl = 1694076839;
this._hl = 3204075428;
return this;
};
o.prototype._hash = function() {
var e = a.allocUnsafe(48);
function t(t, i, r) {
e.writeInt32BE(t, r);
e.writeInt32BE(i, r + 4);
}
t(this._ah, this._al, 0);
t(this._bh, this._bl, 8);
t(this._ch, this._cl, 16);
t(this._dh, this._dl, 24);
t(this._eh, this._el, 32);
t(this._fh, this._fl, 40);
return e;
};
t.exports = o;
}, {
"./hash": 184,
"./sha512": 191,
inherits: 138,
"safe-buffer": 182
} ],