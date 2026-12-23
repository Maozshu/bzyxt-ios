ConfigItemVO: [ function(t, e) {
"use strict";
cc._RF.push(e, "561c0Qq3EJP4IjzyKiVkHLm", "ConfigItemVO");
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
this._Price = new n("cfprice");
this._BuyPrice = new n("cfbprice");
this._data1 = new n("cidata1");
this._data2 = new n("cidata2");
this._data3 = new n("cidata3");
this._data4 = new n("cidata4");
this._data5 = new n("cidata5");
this._eqlv = new n("ciel");
}
i(t, [ {
key: "equiplevel",
get: function() {
return this._eqlv.value;
},
set: function(t) {
this._eqlv.value = t;
}
}, {
key: "Price",
get: function() {
return this._Price.value;
},
set: function(t) {
this._Price.value = t;
}
}, {
key: "BuyPrice",
get: function() {
return this._BuyPrice.value;
},
set: function(t) {
this._BuyPrice.value = t;
}
}, {
key: "Data1",
get: function() {
return this._data1.value;
},
set: function(t) {
this._data1.value = t;
}
}, {
key: "Data2",
get: function() {
return this._data2.value;
},
set: function(t) {
this._data2.value = t;
}
}, {
key: "Data3",
get: function() {
return this._data3.value;
},
set: function(t) {
this._data3.value = t;
}
}, {
key: "Data4",
get: function() {
return this._data4.value;
},
set: function(t) {
this._data4.value = t;
}
}, {
key: "Data5",
get: function() {
return this._data5.value;
},
set: function(t) {
this._data5.value = t;
}
} ]);
return t;
}();
e.exports = r;
cc._RF.pop();
}, {
"../../utils/MadNumber": "MadNumber"
} ],