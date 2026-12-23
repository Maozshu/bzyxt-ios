AttrCopyEf: [ function(t, e) {
"use strict";
cc._RF.push(e, "436b9lZop5PnpGPQjNwOXv+", "AttrCopyEf");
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
var e;
(e = t.call(this) || this).copyV = 0;
return e;
}
var i = e.prototype;
i.apply = function() {
this.target.id2AttributeDic[this.dataN[0]].copyV = this.copyV;
};
i.dispose = function() {
this.target.id2AttributeDic[this.dataN[0]].copyV = 0;
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],