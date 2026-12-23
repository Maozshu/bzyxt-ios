4: [ function(e, r) {
r.exports = a;
function a() {
this._listeners = {};
}
a.prototype.on = function(e, r, a) {
(this._listeners[e] || (this._listeners[e] = [])).push({
fn: r,
ctx: a || this
});
return this;
};
a.prototype.off = function(e, r) {
if (e === undefined) this._listeners = {}; else if (r === undefined) this._listeners[e] = []; else for (var a = this._listeners[e], o = 0; o < a.length; ) a[o].fn === r ? a.splice(o, 1) : ++o;
return this;
};
a.prototype.emit = function(e) {
var r = this._listeners[e];
if (r) {
for (var a = [], o = 1; o < arguments.length; ) a.push(arguments[o++]);
for (o = 0; o < r.length; ) r[o].fn.apply(r[o++].ctx, a);
}
return this;
};
}, {} ],