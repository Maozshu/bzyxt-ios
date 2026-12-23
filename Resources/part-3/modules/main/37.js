37: [ function(e, t, i) {
var r = e("browserify-des"), n = e("browserify-aes/browser"), a = e("browserify-aes/modes"), s = e("browserify-des/modes"), o = e("evp_bytestokey");
function c(e, t, i) {
e = e.toLowerCase();
if (a[e]) return n.createCipheriv(e, t, i);
if (s[e]) return new r({
key: t,
iv: i,
mode: e
});
throw new TypeError("invalid suite type");
}
function f(e, t, i) {
e = e.toLowerCase();
if (a[e]) return n.createDecipheriv(e, t, i);
if (s[e]) return new r({
key: t,
iv: i,
mode: e,
decrypt: !0
});
throw new TypeError("invalid suite type");
}
i.createCipher = i.Cipher = function(e, t) {
e = e.toLowerCase();
var i, r;
if (a[e]) {
i = a[e].key;
r = a[e].iv;
} else {
if (!s[e]) throw new TypeError("invalid suite type");
i = 8 * s[e].key;
r = s[e].iv;
}
var n = o(t, !1, i, r);
return c(e, n.key, n.iv);
};
i.createCipheriv = i.Cipheriv = c;
i.createDecipher = i.Decipher = function(e, t) {
e = e.toLowerCase();
var i, r;
if (a[e]) {
i = a[e].key;
r = a[e].iv;
} else {
if (!s[e]) throw new TypeError("invalid suite type");
i = 8 * s[e].key;
r = s[e].iv;
}
var n = o(t, !1, i, r);
return f(e, n.key, n.iv);
};
i.createDecipheriv = i.Decipheriv = f;
i.listCiphers = i.getCiphers = function() {
return Object.keys(s).concat(n.getCiphers());
};
}, {
"browserify-aes/browser": 22,
"browserify-aes/modes": 33,
"browserify-des": 38,
"browserify-des/modes": 39,
evp_bytestokey: 105
} ],