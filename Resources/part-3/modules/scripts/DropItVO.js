DropItVO: [ function(t, e) {
"use strict";
cc._RF.push(e, "62501cGW/ZIhr7rk5HwvPuC", "DropItVO");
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
this._quantity = new n("cfQu");
}
i(t, [ {
key: "quantity",
get: function() {
return this._quantity.value;
},
set: function(t) {
this._quantity.value = t;
}
} ]);
return t;
}();
e.exports = r;
cc._RF.pop();
}, {
"../../utils/MadNumber": "MadNumber"
} ],