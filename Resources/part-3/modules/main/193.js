193: [ function(e, t, i) {
var r = e("buffer").Buffer, n = r.isEncoding || function(e) {
switch (e && e.toLowerCase()) {
case "hex":
case "utf8":
case "utf-8":
case "ascii":
case "binary":
case "base64":
case "ucs2":
case "ucs-2":
case "utf16le":
case "utf-16le":
case "raw":
return !0;

default:
return !1;
}
};
function a(e) {
if (e && !n(e)) throw new Error("Unknown encoding: " + e);
}
var s = i.StringDecoder = function(e) {
this.encoding = (e || "utf8").toLowerCase().replace(/[-_]/, "");
a(e);
switch (this.encoding) {
case "utf8":
this.surrogateSize = 3;
break;

case "ucs2":
case "utf16le":
this.surrogateSize = 2;
this.detectIncompleteChar = c;
break;

case "base64":
this.surrogateSize = 3;
this.detectIncompleteChar = f;
break;

default:
this.write = o;
return;
}
this.charBuffer = new r(6);
this.charReceived = 0;
this.charLength = 0;
};
s.prototype.write = function(e) {
for (var t = ""; this.charLength; ) {
var i = e.length >= this.charLength - this.charReceived ? this.charLength - this.charReceived : e.length;
e.copy(this.charBuffer, this.charReceived, 0, i);
this.charReceived += i;
if (this.charReceived < this.charLength) return "";
e = e.slice(i, e.length);
if (!((r = (t = this.charBuffer.slice(0, this.charLength).toString(this.encoding)).charCodeAt(t.length - 1)) >= 55296 && r <= 56319)) {
this.charReceived = this.charLength = 0;
if (0 === e.length) return t;
break;
}
this.charLength += this.surrogateSize;
t = "";
}
this.detectIncompleteChar(e);
var r, n = e.length;
if (this.charLength) {
e.copy(this.charBuffer, 0, e.length - this.charReceived, n);
n -= this.charReceived;
}
n = (t += e.toString(this.encoding, 0, n)).length - 1;
if ((r = t.charCodeAt(n)) >= 55296 && r <= 56319) {
var a = this.surrogateSize;
this.charLength += a;
this.charReceived += a;
this.charBuffer.copy(this.charBuffer, a, 0, a);
e.copy(this.charBuffer, 0, 0, a);
return t.substring(0, n);
}
return t;
};
s.prototype.detectIncompleteChar = function(e) {
for (var t = e.length >= 3 ? 3 : e.length; t > 0; t--) {
var i = e[e.length - t];
if (1 == t && i >> 5 == 6) {
this.charLength = 2;
break;
}
if (t <= 2 && i >> 4 == 14) {
this.charLength = 3;
break;
}
if (t <= 3 && i >> 3 == 30) {
this.charLength = 4;
break;
}
}
this.charReceived = t;
};
s.prototype.end = function(e) {
var t = "";
e && e.length && (t = this.write(e));
if (this.charReceived) {
var i = this.charReceived, r = this.charBuffer, n = this.encoding;
t += r.slice(0, i).toString(n);
}
return t;
};
function o(e) {
return e.toString(this.encoding);
}
function c(e) {
this.charReceived = e.length % 2;
this.charLength = this.charReceived ? 2 : 0;
}
function f(e) {
this.charReceived = e.length % 3;
this.charLength = this.charReceived ? 3 : 0;
}
}, {
buffer: 65
} ],