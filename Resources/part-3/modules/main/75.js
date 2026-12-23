75: [ function(e, t, i) {
"use strict";
i.randomBytes = i.rng = i.pseudoRandomBytes = i.prng = e("randombytes");
i.createHash = i.Hash = e("create-hash");
i.createHmac = i.Hmac = e("create-hmac");
var r = e("browserify-sign/algos"), n = Object.keys(r), a = [ "sha1", "sha224", "sha256", "sha384", "sha512", "md5", "rmd160" ].concat(n);
i.getHashes = function() {
return a;
};
var s = e("pbkdf2");
i.pbkdf2 = s.pbkdf2;
i.pbkdf2Sync = s.pbkdf2Sync;
var o = e("browserify-cipher");
i.Cipher = o.Cipher;
i.createCipher = o.createCipher;
i.Cipheriv = o.Cipheriv;
i.createCipheriv = o.createCipheriv;
i.Decipher = o.Decipher;
i.createDecipher = o.createDecipher;
i.Decipheriv = o.Decipheriv;
i.createDecipheriv = o.createDecipheriv;
i.getCiphers = o.getCiphers;
i.listCiphers = o.listCiphers;
var c = e("diffie-hellman");
i.DiffieHellmanGroup = c.DiffieHellmanGroup;
i.createDiffieHellmanGroup = c.createDiffieHellmanGroup;
i.getDiffieHellman = c.getDiffieHellman;
i.createDiffieHellman = c.createDiffieHellman;
i.DiffieHellman = c.DiffieHellman;
var f = e("browserify-sign");
i.createSign = f.createSign;
i.Sign = f.Sign;
i.createVerify = f.createVerify;
i.Verify = f.Verify;
i.createECDH = e("create-ecdh");
var h = e("public-encrypt");
i.publicEncrypt = h.publicEncrypt;
i.privateEncrypt = h.privateEncrypt;
i.publicDecrypt = h.publicDecrypt;
i.privateDecrypt = h.privateDecrypt;
var u = e("randomfill");
i.randomFill = u.randomFill;
i.randomFillSync = u.randomFillSync;
i.createCredentials = function() {
throw new Error([ "sorry, createCredentials is not implemented yet", "we accept pull requests", "https://github.com/crypto-browserify/crypto-browserify" ].join("\n"));
};
i.constants = {
DH_CHECK_P_NOT_SAFE_PRIME: 2,
DH_CHECK_P_NOT_PRIME: 1,
DH_UNABLE_TO_CHECK_GENERATOR: 4,
DH_NOT_SUITABLE_GENERATOR: 8,
NPN_ENABLED: 1,
ALPN_ENABLED: 1,
RSA_PKCS1_PADDING: 1,
RSA_SSLV23_PADDING: 2,
RSA_NO_PADDING: 3,
RSA_PKCS1_OAEP_PADDING: 4,
RSA_X931_PADDING: 5,
RSA_PKCS1_PSS_PADDING: 6,
POINT_CONVERSION_COMPRESSED: 2,
POINT_CONVERSION_UNCOMPRESSED: 4,
POINT_CONVERSION_HYBRID: 6
};
}, {
"browserify-cipher": 37,
"browserify-sign": 44,
"browserify-sign/algos": 41,
"create-ecdh": 69,
"create-hash": 71,
"create-hmac": 73,
"diffie-hellman": 82,
pbkdf2: 149,
"public-encrypt": 157,
randombytes: 164,
randomfill: 165
} ],