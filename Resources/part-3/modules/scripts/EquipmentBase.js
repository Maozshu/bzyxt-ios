EquipmentBase: [ function(t, e) {
"use strict";
cc._RF.push(e, "a7f88VjrttB25DxRsK8oIEd", "EquipmentBase");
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
function t(t) {
this._id = t.id;
this._data = t;
}
var e = t.prototype;
e.arm = function() {};
e.disarm = function() {};
i(t, [ {
key: "id",
get: function() {
return this._id;
}
}, {
key: "data",
get: function() {
return this._data;
}
} ]);
return t;
}();
e.exports = n;
cc._RF.pop();
}, {} ],