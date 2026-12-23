TaskSelectBtnUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4e0791376BMIJmd6NEW4l3V", "TaskSelectBtnUI");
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
o.TaskSelectBtnUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = cc._decorator.ccclass, l = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btnList = [];
e.btnList2 = [];
e.btnList3 = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.btnList.push(this.getPathByNode("Node2"));
this.btnList.push(this.getPathByNode("Node3"));
this.btnList2.push(this.getPathByNode("Node2/Button2_1/Label"));
this.btnList2.push(this.getPathByNode("Node2/Button2_2/Label"));
this.btnList3.push(this.getPathByNode("Node3/Button3_1/Label"));
this.btnList3.push(this.getPathByNode("Node3/Button3_2/Label"));
this.btnList3.push(this.getPathByNode("Node3/Button3_3/Label"));
};
e.prototype.setDataInfo = function(t) {
if (2 == t.length) {
this.btnList[0].active = !0;
for (var e = 0; e < t.length; e++) this.btnList2[e].getComponent(cc.Label).string = a.getText(t[e]);
} else {
this.btnList[0].active = !1;
this.btnList[1].active = !0;
for (var o = 0; o < t.length; o++) this.btnList3[o].getComponent(cc.Label).string = a.getText(t[o]);
}
};
return n([ c ], e);
}(r.UIComponent);
o.TaskSelectBtnUI = l;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0
} ],