55: [ function(e, t) {
(function(e) {
"use strict";
function i(e, t) {
n(e, t);
r(e);
}
function r(e) {
e._writableState && !e._writableState.emitClose || e._readableState && !e._readableState.emitClose || e.emit("close");
}
function n(e, t) {
e.emit("error", t);
}
t.exports = {
destroy: function(t, a) {
var s = this, o = this._readableState && this._readableState.destroyed, c = this._writableState && this._writableState.destroyed;
if (o || c) {
if (a) a(t); else if (t) if (this._writableState) {
if (!this._writableState.errorEmitted) {
this._writableState.errorEmitted = !0;
e.nextTick(n, this, t);
}
} else e.nextTick(n, this, t);
return this;
}
this._readableState && (this._readableState.destroyed = !0);
this._writableState && (this._writableState.destroyed = !0);
this._destroy(t || null, function(t) {
if (!a && t) if (s._writableState) if (s._writableState.errorEmitted) e.nextTick(r, s); else {
s._writableState.errorEmitted = !0;
e.nextTick(i, s, t);
} else e.nextTick(i, s, t); else if (a) {
e.nextTick(r, s);
a(t);
} else e.nextTick(r, s);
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
this._writableState.finalCalled = !1;
this._writableState.prefinished = !1;
this._writableState.finished = !1;
this._writableState.errorEmitted = !1;
}
},
errorOrDestroy: function(e, t) {
var i = e._readableState, r = e._writableState;
i && i.autoDestroy || r && r.autoDestroy ? e.destroy(t) : e.emit("error", t);
}
};
}).call(this, e("_process"));
}, {
_process: 156
} ],