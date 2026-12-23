IvItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "439cfEwDHtI6Y8sdTGWkLgb", "IvItem");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.IvItem = void 0;
var i = t("../../utils/MadNumber"), n = function() {
function t(t, e, o) {
void 0 === t && (t = 0);
void 0 === e && (e = 0);
void 0 === o && (o = 0);
this._numbers = new i("itnlog");
this._itemId = 0;
this.quality = 0;
this.topup = -1;
this.itemId = t;
this.numbers = e;
this.quality = o;
}
Object.defineProperty(t.prototype, "itemId", {
get: function() {
return this._itemId;
},
set: function(t) {
this._itemId = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "numbers", {
get: function() {
return this._numbers.value;
},
set: function(t) {
this._numbers.value = t;
},
enumerable: !1,
configurable: !0
});
return t;
}();
o.IvItem = n;
cc._RF.pop();
}, {
"../../utils/MadNumber": "MadNumber"
} ],