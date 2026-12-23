SpellUtils: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "86daemXBBtEhb4ek8ZGCv0O", "SpellUtils");
var i = t("../../ConfigMgr"), n = function() {
function t() {}
t.prototype.getMax = function(t, e, o) {
return t.attack.finalValue * o * (e.hp.remaining / e.hp.finalValue) * i.getConst(419);
};
return t;
}();
o.spellUtils = new n();
cc._RF.pop();
}, {
"../../ConfigMgr": "ConfigMgr"
} ],