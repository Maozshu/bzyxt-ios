SubmitGoldUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "def48WsoPVINro+qSw+pdqQ", "SubmitGoldUI");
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
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = cc._decorator.ccclass, p = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/warmUp/WarmUpGoldUI";
e.title = null;
e.goldNum = null;
e.needNum = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.title = this.getPathByNode("bg/title").getComponent(cc.Label);
this.goldNum = this.getPathByNode("bg/btnSubmit/Background/goldNum").getComponent(cc.Label);
var e = this.getPathByNode("bg/btnSubmit"), o = this.getPathByNode("bg/btnCancel");
this.addButtonListen(e, this, this.onClickBtn, 0);
this.addButtonListen(o, this, this.onClickBtn, 1);
};
e.prototype.setSubmitData = function(t, e, o) {
void 0 === e && (e = "");
this.goldNum.string = "" + t;
this.title.string = e;
this.callback = o;
};
e.prototype.onClickBtn = function(t) {
0 == t.node.tag1 && this.callback && this.callback && this.callback();
r.PopUpMgr.removePopUp(this.node);
};
return n([ c ], e);
}(a.UIComponent);
o.default = p;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0
} ],