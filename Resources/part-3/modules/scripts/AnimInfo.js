AnimInfo: [ function(t, e) {
"use strict";
cc._RF.push(e, "e05e96dyvBA3o9N99g/5TOO", "AnimInfo");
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
(e = t.call(this) || this).actionInfo = null;
e.dotInfos = [];
e.deadDic = {};
return e;
}
return e;
}(t("./ActionInfo"));
e.exports = n;
cc._RF.pop();
}, {
"./ActionInfo": "ActionInfo"
} ],