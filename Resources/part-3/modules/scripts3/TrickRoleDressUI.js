TrickRoleDressUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b541aljDbBHsp8uV3xgrTMD", "TrickRoleDressUI");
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
o.TrickRoleDressUI = void 0;
var r = t("../../../../scripts2/ui/homeSystem/RoleDressUI"), a = cc._decorator.ccclass, c = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.hairId = 0;
e.clothId = 0;
return e;
}
e.prototype.setTrickData = function(t, e) {
this.hairId = t;
this.clothId = e;
};
e.prototype.getRoleBaseValue = function() {
t.prototype.getRoleBaseValue.call(this);
this.roleWig = this.hairId;
this.roleFashion = this.clothId;
};
return n([ a ], e);
}(r.RoleDressUI);
o.TrickRoleDressUI = c;
cc._RF.pop();
}, {
"../../../../scripts2/ui/homeSystem/RoleDressUI": void 0
} ],