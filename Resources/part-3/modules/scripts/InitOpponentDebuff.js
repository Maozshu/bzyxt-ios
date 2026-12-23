InitOpponentDebuff: [ function(t, e) {
"use strict";
cc._RF.push(e, "e8303d8I3BBmbYUwFi6Rmdk", "InitOpponentDebuff");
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
var n = t("../utils/ArrayUtils"), r = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this._data = {
id: this.dataM[0],
ch: this.dataN[0],
skillID: this.pSkillID
};
this.target.initOpponentDebuffs.push(this._data);
};
i.dispose = function() {
var t = this.target.initOpponentDebuffs.indexOf(this._data);
n.fastRemoveAt(t, this.target.initOpponentDebuffs);
};
return e;
}(t("./SEBase"));
e.exports = r;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],