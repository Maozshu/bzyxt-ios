MovAction: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "13811Pen6BNTKwPQ83DRQx2", "MovAction");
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
o.MovAction = void 0;
var r = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.takeActions = function() {
for (var t = this.item[4], e = [], o = 0; o < t.length; ++o) {
var i = t[o], n = this.actorDic[i[0]];
e.push(this.performBlink(n, i));
}
return Promise.all(e);
};
e.prototype.performBlink = function(t, e) {
return t.blink2SvrGrid(cc.v2(e[1], e[2])).then(function() {
t.setGrid(e[1], e[2]);
});
};
return e;
}(t("./ActionBase").ActionBase);
o.MovAction = r;
cc._RF.pop();
}, {
"./ActionBase": "ActionBase"
} ],