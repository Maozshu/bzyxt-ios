Ef170: [ function(t, e) {
"use strict";
cc._RF.push(e, "f4303R8vvhNNq+yD2qV1atR", "Ef170");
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
this.dataN.length > 0 ? this.target.emotion.remaining = this.dataN[0] : this.target.emotion.remaining = 0;
this.target.emotionLocked = !0;
};
i.dispose = function() {
this.target.emotionLocked = !1;
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],