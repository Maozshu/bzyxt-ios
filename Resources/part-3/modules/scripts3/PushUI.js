PushUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "de316+Awl5ESqlOhwsMjSNC", "PushUI");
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
o.PushUI = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uicomponents/Alert"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../model3/MPushModel"), l = t("../../../../scripts/gameconfigs/LangMgr"), h = cc._decorator, u = h.ccclass, d = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btnClose = null;
e.item = null;
e.content = null;
e.btnSet = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent();
this.btnSet.active = cc.sys.isNative && cc.sys.os == cc.sys.OS_ANDROID;
this.addButtonListen(this.btnClose, this, this.onClickClose);
this.addButtonListen(this.btnSet, this, this.onClickSet);
var e = p.MPushModel.pushIsOpen;
for (var o in e) {
var i = cc.instantiate(this.item);
i.getComponent("PushItem").setData(o);
this.content.addChild(i, parseInt(o));
}
};
e.prototype.onClickSet = function() {
a.default.show(l.getText(6000251), [ {
name: l.getText(6000252)
} ], function() {
p.MPushModel.jump();
});
};
e.prototype.onClickClose = function() {
this.reqSetData();
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.reqSetData = function() {
for (var t = p.MPushModel.pushIsOpen, e = {}, o = !1, i = 0; i < this.content.children.length; i++) {
var s = this.content.children[i], n = s.getComponent("PushItem").data, r = t[n], a = s.getChildByName("toggleContainer").getChildByName("toggle1").getComponent(cc.Toggle).isChecked ? 1 : 0;
if (a != r) {
e[n] = a;
o = !0;
}
}
o && p.MPushModel.reqPushSwtch(e);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
n([ d(cc.Node) ], e.prototype, "btnClose", void 0);
n([ d(cc.Node) ], e.prototype, "item", void 0);
n([ d(cc.Node) ], e.prototype, "content", void 0);
n([ d(cc.Node) ], e.prototype, "btnSet", void 0);
return n([ u ], e);
}(c.UIComponent);
o.PushUI = g;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../model3/MPushModel": "MPushModel"
} ],