CryptoMgr: [ function(t, e) {
"use strict";
cc._RF.push(e, "797ddsGiJJBU5RGD6aI9zIS", "CryptoMgr");
var o = t("../../splashscreen/crypto-js"), i = {
encrypt: function(t, e, i, n) {
void 0 === n && (n = !1);
var r = o.enc.Utf8.parse(e), a = o.enc.Utf8.parse(i), s = o.AES.encrypt(t, r, {
iv: a,
mode: o.mode.CBC,
padding: o.pad.Pkcs7
});
return n ? s.ciphertext.toString() : s;
},
decrypt: function(t, e, i, n) {
void 0 === n && (n = !1);
var r = o.enc.Utf8.parse(e), a = o.enc.Utf8.parse(i);
return o.AES.decrypt(n ? {
ciphertext: o.enc.Hex.parse(t)
} : t, r, {
iv: a,
mode: o.mode.CBC,
padding: o.pad.Pkcs7
}).toString(o.enc.Utf8);
},
md5: function(t) {
return o.MD5(t).toString();
},
toBase64: function(t) {
return o.enc.Base64.stringify(t);
},
fromBase64: function(t) {
return o.enc.Base64.parse(t).toString(o.enc.Utf8);
}
};
e.exports = i;
cc._RF.pop();
}, {
"../../splashscreen/crypto-js": void 0
} ],