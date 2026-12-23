CircleTaskVO: [ function(t, e) {
"use strict";
cc._RF.push(e, "aa593y8MxtJMqp1nedcnKpu", "CircleTaskVO");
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
var n = t("../../utils/MadNumber"), r = function() {
function t() {
this._Money = new n("cfMon");
this._Exp = new n("cfExp");
this._Potential = new n("cdPtt");
}
i(t, [ {
key: "Money",
get: function() {
return this._Money.value;
},
set: function(t) {
this._Money.value = t;
}
}, {
key: "Exp",
get: function() {
return this._Exp.value;
},
set: function(t) {
this._Exp.value = t;
}
}, {
key: "Potential",
get: function() {
return this._Potential.value;
},
set: function(t) {
this._Potential.value = t;
}
} ]);
return t;
}();
e.exports = r;
cc._RF.pop();
}, {
"../../utils/MadNumber": "MadNumber"
} ],