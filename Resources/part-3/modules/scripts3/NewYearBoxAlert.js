NewYearBoxAlert: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8ed80hB9zJAfpa0MIj3iqbE", "NewYearBoxAlert");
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
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), p = cc._decorator.ccclass, l = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/yearBeastUI/NewYearBoxAlert";
e.labels = [];
e.frames = [];
e.itemTemplate = null;
e.content = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemTemplate = this.getPathByNode("item");
this.content = this.getPathByNode("content");
for (var e = 1; e < 3; e++) this.frames.push(this.getPathByNode("f_" + e));
for (e = 0; e < 2; e++) this.labels.push(this.getPathByNode("label_" + e).getComponent(cc.Label));
};
e.prototype.setTexts = function(t, e, o, i) {
void 0 === e && (e = "");
void 0 === i && (i = 1);
this.labels[0].string = t;
this.labels[1].string = e;
this.frames.forEach(function(t, e) {
t.active = e == i - 1;
});
var s = r.getConstByID(564);
for (var n in o) if (parseInt(n) != s) {
var c = r.getItem(n, "item"), p = cc.instantiate(this.itemTemplate);
this.content.addChild(p);
p.getChildByName("name").getComponent(cc.Label).string = a.getText(c.Name);
p.getChildByName("num").getComponent(cc.Label).string = o[n];
}
};
return n([ p ], e);
}(c.UIComponent);
o.default = l;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0
} ],