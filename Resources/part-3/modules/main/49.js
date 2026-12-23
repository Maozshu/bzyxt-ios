49: [ function(e, t) {
"use strict";
t.exports = r;
var i = e("./_stream_transform");
e("inherits")(r, i);
function r(e) {
if (!(this instanceof r)) return new r(e);
i.call(this, e);
}
r.prototype._transform = function(e, t, i) {
i(null, e);
};
}, {
"./_stream_transform": 51,
inherits: 138
} ],