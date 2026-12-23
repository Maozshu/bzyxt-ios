SkillItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "414b0uMRmpKJaabZjzS2KQ9", "SkillItem");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SkillItem = void 0;
var i = t("../../utils/MadNumber"), n = function() {
function t() {
this._lv = new i("lv");
this._brlv = new i("brlvlog");
this._pgr = new i("pgr");
}
Object.defineProperty(t.prototype, "brlv", {
get: function() {
return Number(this._brlv.value);
},
set: function(t) {
this._brlv.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "lv", {
get: function() {
return Number(this._lv.value);
},
set: function(t) {
this._lv.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "pgr", {
get: function() {
return Number(this._pgr.value);
},
set: function(t) {
this._pgr.value = t;
},
enumerable: !1,
configurable: !0
});
return t;
}();
o.SkillItem = n;
cc._RF.pop();
}, {
"../../utils/MadNumber": "MadNumber"
} ],