NPC83: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "206eeQxS+tIP4LFVm7XT2TZ", "NPC83");
var i, s = this && this.__extends || (i = function(t, e) {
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
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.NPC83 = void 0;
var r = t("../../../scripts/gamescenes/objects/NormalNpc"), a = t("../../model3/NewYearBombModel"), c = cc._decorator, p = c.ccclass, l = (c.property, 
function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.reaction = function() {
a.NewYearBombModel.reqGetActiveData();
};
return n([ p ], e);
}(r.NormalNpc));
o.NPC83 = l;
cc._RF.pop();
}, {
"../../../scripts/gamescenes/objects/NormalNpc": void 0,
"../../model3/NewYearBombModel": "NewYearBombModel"
} ],