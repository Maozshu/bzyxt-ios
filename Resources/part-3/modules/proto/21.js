21: [ function(e, r) {
r.exports = o;
var a = e(39);
function o(e) {
if (e) for (var r = Object.keys(e), a = 0; a < r.length; ++a) this[r[a]] = e[r[a]];
}
o.create = function(e) {
return this.$type.create(e);
};
o.encode = function(e, r) {
return this.$type.encode(e, r);
};
o.encodeDelimited = function(e, r) {
return this.$type.encodeDelimited(e, r);
};
o.decode = function(e) {
return this.$type.decode(e);
};
o.decodeDelimited = function(e) {
return this.$type.decodeDelimited(e);
};
o.verify = function(e) {
return this.$type.verify(e);
};
o.fromObject = function(e) {
return this.$type.fromObject(e);
};
o.toObject = function(e, r) {
return this.$type.toObject(e, r);
};
o.prototype.toJSON = function() {
return this.$type.toObject(this, a.toJSONOptions);
};
}, {
39: 39
} ],