SetChildWashUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d4a6dqynp9KqKwc2/Cee+yJ", "SetChildWashUI");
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
o.SetChildWashUI = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/models/ChildrenModel"), l = t("../../../scripts/gui/uicomponents/UIComponent"), p = cc._decorator, h = p.ccclass, d = (p.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.curIndex = 1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = this.getPathByNode("bg/confirmButton");
this.addButtonListen(e, this, this.onTapCallBack);
var o = this.getPathByNode("bg/cancelButton");
this.addButtonListen(o, this, this.onCancelCallBack);
for (var i = 1; i < 5; i++) {
var s = this.getPathByNode("bg/toggleContainer/toggle" + i);
this.addButtonListen(s, this, this.onCheckCallBack, i);
}
var n = [ 41, 42, 44, 43 ], r = this.data.split("|");
for (i = 1; i < 5; i++) {
var c = r[i - 1].split(",");
this.getPathByNode("bg/toggleContainer/toggle" + i + "/label" + i).getComponent(cc.Label).string = a.getText(n[i - 1]) + "+" + c[1];
}
};
e.prototype.start = function() {};
e.prototype.onCheckCallBack = function(t) {
this.curIndex != t.node.tag1 && (this.curIndex = t.node.tag1);
};
e.prototype.onTapCallBack = function() {
c.ChildrenModel.reqChildWash(this.curIndex);
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onCancelCallBack = function() {
r.PopUpMgr.removePopUp(this.node);
};
return n([ h ], e);
}(l.UIComponent));
o.SetChildWashUI = d;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/ChildrenModel": void 0
} ],