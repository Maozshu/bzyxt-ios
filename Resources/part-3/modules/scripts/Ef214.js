Ef214: [ function(t, e) {
"use strict";
cc._RF.push(e, "3096dPN2XtJSLPA+XogpHUE", "Ef214");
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
this.target.skillID2MModelID[this.dataN[0]] = this.dataM[0];
this.target.skillID2MModelIDRemove.hasOwnProperty(this.dataN[0]) || (this.target.skillID2MModelIDRemove[this.dataN[0]] = 0);
this.target.skillID2MModelIDRemove[this.dataN[0]]++;
};
i.dispose = function() {
this.target.skillID2MModelIDRemove[this.dataN[0]]--;
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],