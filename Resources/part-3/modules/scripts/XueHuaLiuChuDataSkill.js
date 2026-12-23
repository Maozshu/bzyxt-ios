XueHuaLiuChuDataSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "bff39vT9s5Is6uFkEixkdd9", "XueHuaLiuChuDataSkill");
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
e.prototype.getFDmgMult = function(e) {
var o = t.prototype.getFDmgMult.call(this, e), i = this.owner.getStateByEffectID(1095), n = this.owner.getStateByEffectID(1374), r = i ? i.numOverlap : 0, a = n ? n.numOverlap : 0, s = Math.max(r, a);
s && (o += .15 * s);
i && i.setMarkForDeletion();
n && n.setMarkForDeletion();
return o;
};
return e;
}(t("./DataSkill"));
e.exports = n;
cc._RF.pop();
}, {
"./DataSkill": "DataSkill"
} ],