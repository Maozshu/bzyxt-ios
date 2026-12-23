173: [ function(e, t) {
"use strict";
var i = e("process-nextick-args");
function r(e, t) {
e.emit("error", t);
}
t.exports = {
destroy: function(e, t) {
var n = this, a = this._readableState && this._readableState.destroyed, s = this._writableState && this._writableState.destroyed;
if (a || s) {
t ? t(e) : !e || this._writableState && this._writableState.errorEmitted || i.nextTick(r, this, e);
return this;
}
this._readableState && (this._readableState.destroyed = !0);
this._writableState && (this._writableState.destroyed = !0);
this._destroy(e || null, function(e) {
if (!t && e) {
i.nextTick(r, n, e);
n._writableState && (n._writableState.errorEmitted = !0);
} else t && t(e);
});
return this;
},
undestroy: function() {
if (this._readableState) {
this._readableState.destroyed = !1;
this._readableState.reading = !1;
this._readableState.ended = !1;
this._readableState.endEmitted = !1;
}
if (this._writableState) {
this._writableState.destroyed = !1;
this._writableState.ended = !1;
this._writableState.ending = !1;
this._writableState.finished = !1;
this._writableState.errorEmitted = !1;
}
}
};
}, {
"process-nextick-args": 155
} ],