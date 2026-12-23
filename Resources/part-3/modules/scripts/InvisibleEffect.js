InvisibleEffect: [ function(t, e) {
"use strict";
cc._RF.push(e, "ff418wJOQtOB4xxiR7cc545", "InvisibleEffect");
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
this.target.invisible++;
this.target.opponent && (this.target.opponent.forbidden = !0);
};
i.dispose = function() {
this.target.invisible--;
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],