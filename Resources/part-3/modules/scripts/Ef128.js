Ef128: [ function(t, e) {
"use strict";
cc._RF.push(e, "a6bdaODCkpBJpO9RLuPGMxw", "Ef128");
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
var i = e.prototype;
i.apply = function() {
var t = this.target.battleSystem;
if (this.target.defaultTarget) {
if (t.sqGroupA) for (var e = (t.sqGroupA.getPlayer(this.target.battleID) ? t.sqGroupA : t.sqGroupB).getAllFighters(), o = 0; o < e.length; ++o) {
var i = e[o];
i.hasEffectID(this.id) && i.battleID != this.target.battleID ? i.mblind++ : i.battleID == this.target.battleID && i.mblind++;
}
} else this.target.mblind++;
};
i.dispose = function() {
var t = this.target.battleSystem;
if (this.target.defaultTarget) {
if (t.sqGroupA) for (var e = (t.sqGroupA.getPlayer(this.target.battleID) ? t.sqGroupA : t.sqGroupB).getAllFighters(), o = 0; o < e.length; ++o) {
var i = e[o];
i.hasEffectID(this.id) && i.battleID != this.target.battleID ? i.mblind = 0 : i.battleID == this.target.battleID && (i.mblind = 0);
}
} else this.target.mblind--;
this.target.numHit = 0;
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],