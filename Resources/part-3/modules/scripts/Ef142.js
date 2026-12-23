Ef142: [ function(t, e) {
"use strict";
cc._RF.push(e, "263f2WNZMVJ3rcFyqTGo8yD", "Ef142");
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
var n = t("./SEBase"), r = t("../battleinfo/RecordTypes"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.apply = function() {
this.target.recoverCoins(this.dataN[0]);
var t = this.target.battleSystem;
t.dispatchRecord && t.dispatchRecord({
t: r.STATES,
d: [ this.target.battleID, this.id ]
});
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../battleinfo/RecordTypes": "RecordTypes",
"./SEBase": "SEBase"
} ],