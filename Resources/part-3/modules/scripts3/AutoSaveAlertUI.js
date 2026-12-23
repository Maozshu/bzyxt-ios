AutoSaveAlertUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "46f18W/lLlNMo+EoCkLX2jz", "AutoSaveAlertUI");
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
o.AutoSaveAlertUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../model3/AutoSaveDecomposeModel"), p = cc._decorator, l = p.ccclass, h = (p.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/AutoSaveAlertUI";
e.btnSure = null;
e.at = [ 0, 0, 0, 0, 0 ];
return e;
}
e.prototype.setData = function(t) {
this.at = t;
};
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = 1; e < 5; e++) {
var o = this.getPathByNode("Bg/ItemNode" + e);
this.addButtonListen(o, this, this.onClick, e);
}
this.btnSure = this.getPathByNode("Bg/btnSure");
this.addButtonListen(this.btnSure, this, this.onClickSure);
};
e.prototype.start = function() {
for (var t = 1; t < this.at.length; t++) this.getPathByNode("Bg/ItemNode" + t + "/bg1").active = !!this.at[t];
};
e.prototype.onClickSure = function() {
c.AutoSaveDecomposeModel.reqSetPlayerAutoConfig(this.at);
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClick = function(t) {
var e = t.node.tag1;
this.getPathByNode("Bg/ItemNode" + e + "/bg1").active = !this.getPathByNode("Bg/ItemNode" + e + "/bg1").active;
this.at[e] ? this.at[e] = 0 : this.at[e] = 1;
};
return n([ l ], e);
}(r.UIComponent));
o.AutoSaveAlertUI = h;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../model3/AutoSaveDecomposeModel": "AutoSaveDecomposeModel"
} ],