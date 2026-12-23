DependantBonus: [ function(t, e) {
"use strict";
cc._RF.push(e, "0d247LoDPBKnZIN/aWwJ2Hs", "DependantBonus");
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
function n(t, e) {
t.prototype = Object.create(e.prototype);
t.prototype.constructor = t;
r(t, e);
}
function r(t, e) {
return (r = Object.setPrototypeOf || function(t, e) {
t.__proto__ = e;
return t;
})(t, e);
}
var a = function(t) {
n(e, t);
function e() {
var e;
(e = t.call(this) || this)._dependantAttr = null;
e._param2 = null;
e._param1 = null;
return e;
}
i(e, [ {
key: "dependantAttr",
get: function() {
return this._dependantAttr;
},
set: function(t) {
this._dependantAttr = t;
}
}, {
key: "param2",
get: function() {
return this._param2;
},
set: function(t) {
this._param2 = t;
}
}, {
key: "param1",
get: function() {
return this._param1;
},
set: function(t) {
this._param1 = t;
}
} ]);
return e;
}(t("./FinalBonus"));
e.exports = a;
cc._RF.pop();
}, {
"./FinalBonus": "FinalBonus"
} ],