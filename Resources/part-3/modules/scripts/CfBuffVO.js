CfBuffVO: [ function(t, e) {
"use strict";
cc._RF.push(e, "cb1aaUo4RFG2pmg2C0+DuEm", "CfBuffVO");
function o(t, e) {
for (var o = 0; o < e.length; o++) {
var i = e[o];
i.enumerable = i.enumerable || !1;
i.configurable = !0;
"value" in i && (i.writable = !0);
Object.defineProperty(t, i.key, i);
}
}
function i(t, e, i) {
e && o(t.prototype, e);
i && o(t, i);
Object.defineProperty(t, "prototype", {
writable: !1
});
return t;
}
var n = t("../../utils/MadNumber"), r = t("../../utils/CryptoMgr"), a = function() {
function t() {
this._dn = null;
this._dnmd5 = null;
this._dm = null;
this._dmmd5 = null;
this._rd = new n("cbfrd");
}
i(t, [ {
key: "DataN",
get: function() {
if (r.md5(this._dn) != this._dnmd5) {
cc.director.end();
return [];
}
return JSON.parse(this._dn);
},
set: function(t) {
var e = JSON.stringify(t);
this._dnmd5 = r.md5(e);
this._dn = e;
}
}, {
key: "DataM",
get: function() {
if (r.md5(this._dm) != this._dmmd5) {
cc.director.end();
return [];
}
return JSON.parse(this._dm);
},
set: function(t) {
var e = JSON.stringify(t);
this._dmmd5 = r.md5(e);
this._dm = e;
}
}, {
key: "round",
get: function() {
return this._rd.value;
},
set: function(t) {
this._rd.value = t;
}
} ]);
return t;
}();
e.exports = a;
cc._RF.pop();
}, {
"../../utils/CryptoMgr": "CryptoMgr",
"../../utils/MadNumber": "MadNumber"
} ],