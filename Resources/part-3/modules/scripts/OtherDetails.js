OtherDetails: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "93d96TAX55PuYse9qn8BYLb", "OtherDetails");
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.OtherDetails = void 0;
var a = t("../../../../gameconfigs/CFMgr"), s = t("../../../../gameconfigs/LangMgr"), l = t("../../../uicomponents/UIComponent"), c = cc._decorator, p = c.ccclass, h = c.property, u = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.titleLabel = null;
e.desLabel = null;
e.conditionLabel = null;
e.prefabName = "network/settingUI/Access";
return e;
}
e.prototype.setText = function(t, e) {
var o = a.getItem(t.toString(), "skill"), i = s.getText(o.Description);
i += "\n" + s.getText(8053) + "\n" + s.getText(e);
this.titleLabel.string = s.getText(o.Name);
this.desLabel.string = i;
};
e.prototype.setText1 = function(t, e, o) {
var i = a.getItem(t.toString(), "skill"), n = o;
n += "\n" + s.getText(8053) + "\n" + (e > 0 ? s.getText(e) : "");
this.titleLabel.string = s.getText(i.Name);
this.desLabel.string = n;
};
e.prototype.showTip = function(t, e) {
var o = "【获取方式】";
o += s.getText(t);
if (e.length) {
o += "【学习条件】";
for (var i = 0; i < e.length; i++) {
var n = a.getItem(e[i][1], "skill");
o += "\n";
var r = s.getText(411).replace(/\[1\]/g, s.getText(n.Name));
o += r = r.replace(/\[2\]/g, e[i][2]);
}
}
this.conditionLabel.string = o;
};
r([ h(cc.Label) ], e.prototype, "titleLabel", void 0);
r([ h(cc.Label) ], e.prototype, "desLabel", void 0);
r([ h(cc.Label) ], e.prototype, "conditionLabel", void 0);
return r([ p ], e);
}(l.UIComponent);
o.OtherDetails = u;
cc._RF.pop();
}, {
"../../../../gameconfigs/CFMgr": "CFMgr",
"../../../../gameconfigs/LangMgr": "LangMgr",
"../../../uicomponents/UIComponent": "UIComponent"
} ],