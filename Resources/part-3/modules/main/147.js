147: [ function(e, t) {
var i = /Proc-Type: 4,ENCRYPTED[\n\r]+DEK-Info: AES-((?:128)|(?:192)|(?:256))-CBC,([0-9A-H]+)[\n\r]+([0-9A-z\n\r+/=]+)[\n\r]+/m, r = /^-----BEGIN ((?:.*? KEY)|CERTIFICATE)-----/m, n = /^-----BEGIN ((?:.*? KEY)|CERTIFICATE)-----([0-9A-z\n\r+/=]+)-----END \1-----$/m, a = e("evp_bytestokey"), s = e("browserify-aes"), o = e("safe-buffer").Buffer;
t.exports = function(e, t) {
var c, f = e.toString(), h = f.match(i);
if (h) {
var u = "aes" + h[1], d = o.from(h[2], "hex"), l = o.from(h[3].replace(/[\r\n]/g, ""), "base64"), p = a(t, d.slice(0, 8), parseInt(h[1], 10)).key, b = [], g = s.createDecipheriv(u, p, d);
b.push(g.update(l));
b.push(g.final());
c = o.concat(b);
} else {
var m = f.match(n);
c = o.from(m[2].replace(/[\r\n]/g, ""), "base64");
}
return {
tag: f.match(r)[1],
data: c
};
};
}, {
"browserify-aes": 22,
evp_bytestokey: 105,
"safe-buffer": 182
} ],