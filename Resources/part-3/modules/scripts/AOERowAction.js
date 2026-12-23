AOERowAction: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "37254anHqFI/IsWAeVuBS2O", "AOERowAction");
var i, n = this && this.__extends || (i = function(t, e) {
return (i = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
})(t, e);
}, function(t, e) {
i(t, e);
function o() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (o.prototype = e.prototype, new o());
});
Object.defineProperty(o, "__esModule", {
value: !0
});
o.AOERowAction = void 0;
var r = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.getTargetGrid = function() {
var t = this.actorDic[this.targets[0][0]];
return t.gridY > 5 ? cc.v2(1.5, 4 == this.featData.Move ? t.gridY : t.gridY - .5) : cc.v2(3.5, 4 == this.featData.Move ? t.gridY : t.gridY + .5);
};
return e;
}(t("./AOEActionBase").AOEActionBase);
o.AOERowAction = r;
cc._RF.pop();
}, {
"./AOEActionBase": "AOEActionBase"
} ],