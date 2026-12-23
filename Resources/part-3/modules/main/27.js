27: [ function(e, t, i) {
var r = e("buffer-xor");
i.encrypt = function(e, t) {
var i = r(t, e._prev);
e._prev = e._cipher.encryptBlock(i);
return e._prev;
};
i.decrypt = function(e, t) {
var i = e._prev;
e._prev = t;
var n = e._cipher.decryptBlock(t);
return r(n, i);
};
}, {
"buffer-xor": 64
} ],