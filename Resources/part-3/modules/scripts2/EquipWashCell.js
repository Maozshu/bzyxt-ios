EquipWashCell: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "805faEf4apE0rzX4JopyaKr", "EquipWashCell");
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
o.EquipWashCell = void 0;
var r = t("../../../scripts/models/PackageModel"), a = t("../../../scripts/utils/EqUtils"), c = cc._decorator, l = c.ccclass, p = c.property, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameTxt = null;
e.numTxt = null;
e.obj = null;
return e;
}
e.prototype.setData = function(t, e) {
this.node.active = !0;
this.obj = t;
var o = a.EqUtils.equipChangeNormalEq(this.obj.ID, e[this.obj.ID]);
this.nameTxt.string = r.PackageModel.getEquipOrItemName(o);
this.nameTxt.node.color = cc.color(r.PackageModel.getItemLabelColor(o));
this.numTxt.string = this.obj.att[0];
};
e.prototype.setTimeNum = function(t) {
this.obj.att[0] = t;
this.numTxt.string = t;
};
n([ p(cc.Label) ], e.prototype, "nameTxt", void 0);
n([ p(cc.Label) ], e.prototype, "numTxt", void 0);
return n([ l ], e);
}(cc.Component);
o.EquipWashCell = h;
cc._RF.pop();
}, {
"../../../scripts/models/PackageModel": void 0,
"../../../scripts/utils/EqUtils": void 0
} ],