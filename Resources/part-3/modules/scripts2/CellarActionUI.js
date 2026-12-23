CellarActionUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a24541sjqBNgrD7ypQVmEbU", "CellarActionUI");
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
o.CellarActionUI = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = cc._decorator, l = c.ccclass, p = c.property, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.spriteArray = [];
e.curIdx = 0;
e.callBack = null;
e.tempAsset = null;
return e;
}
e.prototype.onLoad = function() {};
e.prototype.start = function() {
if (this.tempAsset) {
this.spriteArray[0].getComponent(cc.Sprite).spriteFrame = this.tempAsset;
this.spriteArray[0].getComponent(cc.Widget).updateAlignment();
}
};
e.prototype.nextPageFunc = function(t, e) {
if (e < this.spriteArray.length) {
this.spriteArray[this.curIdx].active = !1;
this.curIdx += 1;
if (this.curIdx < this.spriteArray.length) this.spriteArray[this.curIdx].active = !0; else {
r.PopUpMgr.removePopUp(this.node);
this.callBack && this.callBack();
}
} else {
r.PopUpMgr.removePopUp(this.node);
this.callBack && this.callBack();
}
};
e.prototype.setCallBack = function(t) {
this.callBack = t;
};
e.prototype.setChangeAsset = function(t) {
this.tempAsset = t;
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.tempAsset && this.tempAsset.decRef();
};
n([ p(cc.Node) ], e.prototype, "spriteArray", void 0);
return n([ l ], e);
}(a.UIComponent);
o.CellarActionUI = h;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0
} ],