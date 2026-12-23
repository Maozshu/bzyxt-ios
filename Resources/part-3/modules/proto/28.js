28: [ function(e, r) {
r.exports = t;
var a = e(27);
(t.prototype = Object.create(a.prototype)).constructor = t;
var o = e(39);
function t(e) {
a.call(this, e);
}
t._configure = function() {
o.Buffer && (t.prototype._slice = o.Buffer.prototype.slice);
};
t.prototype.string = function() {
var e = this.uint32();
return this.buf.utf8Slice ? this.buf.utf8Slice(this.pos, this.pos = Math.min(this.pos + e, this.len)) : this.buf.toString("utf-8", this.pos, this.pos = Math.min(this.pos + e, this.len));
};
t._configure();
}, {
27: 27,
39: 39
} ],