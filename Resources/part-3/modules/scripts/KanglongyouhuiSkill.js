KanglongyouhuiSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "6aed0mrtYBAubZ303PMXjyw", "KanglongyouhuiSkill");
function o(t, e) {
t.prototype = Object.create(e.prototype);
t.prototype.constructor = t;
i(t, e);
}
function i(t, e) {
return (i = Object.setPrototypeOf || function(t, e) {
t.__proto__ = e;
return t;
})(t, e);
}
var n = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.calHitCh = function(e, o, i) {
var n = t.prototype.calHitCh.call(this, e, o, i), r = e.battleSystem;
r && (n += 7 * r.turn);
return n;
};
return e;
}(t("./DataSkill"));
e.exports = n;
cc._RF.pop();
}, {
"./DataSkill": "DataSkill"
} ],