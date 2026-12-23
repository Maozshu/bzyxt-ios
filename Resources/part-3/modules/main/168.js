168: [ function(e, t) {
"use strict";
t.exports = n;
var i = e("./_stream_transform"), r = Object.create(e("core-util-is"));
r.inherits = e("inherits");
r.inherits(n, i);
function n(e) {
if (!(this instanceof n)) return new n(e);
i.call(this, e);
}
n.prototype._transform = function(e, t, i) {
i(null, e);
};
}, {
"./_stream_transform": 170,
"core-util-is": 68,
inherits: 138
} ],