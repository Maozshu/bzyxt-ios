192: [ function(e, t) {
t.exports = r;
var i = e("events").EventEmitter;
e("inherits")(r, i);
r.Readable = e("readable-stream/readable.js");
r.Writable = e("readable-stream/writable.js");
r.Duplex = e("readable-stream/duplex.js");
r.Transform = e("readable-stream/transform.js");
r.PassThrough = e("readable-stream/passthrough.js");
r.Stream = r;
function r() {
i.call(this);
}
r.prototype.pipe = function(e, t) {
var r = this;
function n(t) {
e.writable && !1 === e.write(t) && r.pause && r.pause();
}
r.on("data", n);
function a() {
r.readable && r.resume && r.resume();
}
e.on("drain", a);
if (!(e._isStdio || t && !1 === t.end)) {
r.on("end", o);
r.on("close", c);
}
var s = !1;
function o() {
if (!s) {
s = !0;
e.end();
}
}
function c() {
if (!s) {
s = !0;
"function" == typeof e.destroy && e.destroy();
}
}
function f(e) {
h();
if (0 === i.listenerCount(this, "error")) throw e;
}
r.on("error", f);
e.on("error", f);
function h() {
r.removeListener("data", n);
e.removeListener("drain", a);
r.removeListener("end", o);
r.removeListener("close", c);
r.removeListener("error", f);
e.removeListener("error", f);
r.removeListener("end", h);
r.removeListener("close", h);
e.removeListener("close", h);
}
r.on("end", h);
r.on("close", h);
e.on("close", h);
e.emit("pipe", r);
return e;
};
}, {
events: 104,
inherits: 138,
"readable-stream/duplex.js": 166,
"readable-stream/passthrough.js": 177,
"readable-stream/readable.js": 178,
"readable-stream/transform.js": 179,
"readable-stream/writable.js": 180
} ],