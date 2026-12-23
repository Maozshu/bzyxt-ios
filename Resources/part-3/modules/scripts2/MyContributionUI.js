MyContributionUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1a842Z9ThRAgI2SgWrFF2f9", "MyContributionUI");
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
o.MyContributionUI = void 0;
var r = t("../../../scripts/models/SchoolModel"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = cc._decorator.ccclass, l = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "menpai/MyGongxian";
e.conLabels = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = 0; e < 8; e++) {
var o = this.getPathByNode("Node" + (e + 1) + "/label1");
this.conLabels.push(o);
}
};
e.prototype.start = function() {
for (var t = 0; t < 8; t++) if (r.SchoolModel.schoolTaskData.schoolContribution.hasOwnProperty(t + 1)) {
var e = r.SchoolModel.schoolTaskData.schoolContribution[t + 1];
this.conLabels[t].getComponent(cc.Label).string = e[0];
} else this.conLabels[t].getComponent(cc.Label).string = "0";
};
return n([ c ], e);
}(a.UIComponent);
o.MyContributionUI = l;
cc._RF.pop();
}, {
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/SchoolModel": void 0
} ],