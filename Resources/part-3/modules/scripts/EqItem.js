EqItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "53b48aQYSFAKpiaOeUjVHfh", "EqItem");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.EqItem = void 0;
var i = t("../../utils/MadNumber"), n = function() {
function t() {
this.id = 0;
this.type = 0;
this.itemID = 0;
this.attrs = null;
this.numAttr = 0;
this.crystalIds = null;
this.weaponSkinId = 0;
this._num = new i("eqn");
}
Object.defineProperty(t.prototype, "num", {
get: function() {
return this._num.value;
},
set: function(t) {
t = parseInt(t);
this._num.value = t;
},
enumerable: !1,
configurable: !0
});
return t;
}();
o.EqItem = n;
cc._RF.pop();
}, {
"../../utils/MadNumber": "MadNumber"
} ],