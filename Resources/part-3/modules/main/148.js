148: [ function(e, t) {
var i = e("./asn1"), r = e("./aesid.json"), n = e("./fixProc"), a = e("browserify-aes"), s = e("pbkdf2"), o = e("safe-buffer").Buffer;
t.exports = c;
function c(e) {
var t;
if ("object" == typeof e && !o.isBuffer(e)) {
t = e.passphrase;
e = e.key;
}
"string" == typeof e && (e = o.from(e));
var r, a, s = n(e, t), c = s.tag, h = s.data;
switch (c) {
case "CERTIFICATE":
a = i.certificate.decode(h, "der").tbsCertificate.subjectPublicKeyInfo;

case "PUBLIC KEY":
a || (a = i.PublicKey.decode(h, "der"));
switch (r = a.algorithm.algorithm.join(".")) {
case "1.2.840.113549.1.1.1":
return i.RSAPublicKey.decode(a.subjectPublicKey.data, "der");

case "1.2.840.10045.2.1":
a.subjectPrivateKey = a.subjectPublicKey;
return {
type: "ec",
data: a
};

case "1.2.840.10040.4.1":
a.algorithm.params.pub_key = i.DSAparam.decode(a.subjectPublicKey.data, "der");
return {
type: "dsa",
data: a.algorithm.params
};

default:
throw new Error("unknown key id " + r);
}

case "ENCRYPTED PRIVATE KEY":
h = f(h = i.EncryptedPrivateKey.decode(h, "der"), t);

case "PRIVATE KEY":
switch (r = (a = i.PrivateKey.decode(h, "der")).algorithm.algorithm.join(".")) {
case "1.2.840.113549.1.1.1":
return i.RSAPrivateKey.decode(a.subjectPrivateKey, "der");

case "1.2.840.10045.2.1":
return {
curve: a.algorithm.curve,
privateKey: i.ECPrivateKey.decode(a.subjectPrivateKey, "der").privateKey
};

case "1.2.840.10040.4.1":
a.algorithm.params.priv_key = i.DSAparam.decode(a.subjectPrivateKey, "der");
return {
type: "dsa",
params: a.algorithm.params
};

default:
throw new Error("unknown key id " + r);
}

case "RSA PUBLIC KEY":
return i.RSAPublicKey.decode(h, "der");

case "RSA PRIVATE KEY":
return i.RSAPrivateKey.decode(h, "der");

case "DSA PRIVATE KEY":
return {
type: "dsa",
params: i.DSAPrivateKey.decode(h, "der")
};

case "EC PRIVATE KEY":
return {
curve: (h = i.ECPrivateKey.decode(h, "der")).parameters.value,
privateKey: h.privateKey
};

default:
throw new Error("unknown key type " + c);
}
}
c.signature = i.signature;
function f(e, t) {
var i = e.algorithm.decrypt.kde.kdeparams.salt, n = parseInt(e.algorithm.decrypt.kde.kdeparams.iters.toString(), 10), c = r[e.algorithm.decrypt.cipher.algo.join(".")], f = e.algorithm.decrypt.cipher.iv, h = e.subjectPrivateKey, u = parseInt(c.split("-")[1], 10) / 8, d = s.pbkdf2Sync(t, i, n, u, "sha1"), l = a.createDecipheriv(c, d, f), p = [];
p.push(l.update(h));
p.push(l.final());
return o.concat(p);
}
}, {
"./aesid.json": 144,
"./asn1": 145,
"./fixProc": 147,
"browserify-aes": 22,
pbkdf2: 149,
"safe-buffer": 182
} ],