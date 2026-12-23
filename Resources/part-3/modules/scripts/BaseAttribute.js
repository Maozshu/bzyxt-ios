BaseAttribute: [ function(t, e) {
"use strict";
cc._RF.push(e, "5c4477cKc1FBJ2/bcFqeqnj", "BaseAttribute");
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
var n = function() {
function t(t, e) {
void 0 === e && (e = 0);
this._baseValue = t;
this._baseMultiplier = e;
}
i(t, [ {
key: "baseValue",
get: function() {
return this._baseValue;
},
set: function(t) {
this._baseValue = t;
}
}, {
key: "baseMultiplier",
get: function() {
return this._baseMultiplier;
},
set: function(t) {
this._baseMultiplier = t;
}
} ]);
return t;
}();
e.exports = n;
cc._RF.pop();
}, {} ],