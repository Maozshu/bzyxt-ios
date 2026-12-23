22: [ function(e, r) {
r.exports = t;
var a = e(24);
((t.prototype = Object.create(a.prototype)).constructor = t).className = "Method";
var o = e(37);
function t(e, r, t, n, s, c, i, l) {
if (o.isObject(s)) {
i = s;
s = c = undefined;
} else if (o.isObject(c)) {
i = c;
c = undefined;
}
if (r !== undefined && !o.isString(r)) throw TypeError("type must be a string");
if (!o.isString(t)) throw TypeError("requestType must be a string");
if (!o.isString(n)) throw TypeError("responseType must be a string");
a.call(this, e, i);
this.type = r || "rpc";
this.requestType = t;
this.requestStream = !!s || undefined;
this.responseType = n;
this.responseStream = !!c || undefined;
this.resolvedRequestType = null;
this.resolvedResponseType = null;
this.comment = l;
}
t.fromJSON = function(e, r) {
return new t(e, r.type, r.requestType, r.responseType, r.requestStream, r.responseStream, r.options, r.comment);
};
t.prototype.toJSON = function(e) {
var r = !!e && Boolean(e.keepComments);
return o.toObject([ "type", "rpc" !== this.type && this.type || undefined, "requestType", this.requestType, "requestStream", this.requestStream, "responseType", this.responseType, "responseStream", this.responseStream, "options", this.options, "comment", r ? this.comment : undefined ]);
};
t.prototype.resolve = function() {
if (this.resolved) return this;
this.resolvedRequestType = this.parent.lookupType(this.requestType);
this.resolvedResponseType = this.parent.lookupType(this.responseType);
return a.prototype.resolve.call(this);
};
}, {
24: 24,
37: 37
} ],