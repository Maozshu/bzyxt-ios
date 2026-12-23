SetMoveStep: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "226b4ae2jBDT6/2GSR5u5eb", "SetMoveStep");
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
o.SetMoveStep = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../model3/MonopoModel"), p = t("./MonoplyStateMgr"), l = cc._decorator, h = l.ccclass, u = (l.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabMap = {
bd: "monolopBundle",
prefab: "monopoly/SetMoveStep"
};
e.diceTxt = null;
e.curDice = 1;
e.extraLabel = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.diceTxt = this.getPathByNode("bg/numText").getComponent(cc.Label);
var e = this.getPathByNode("bg/add"), o = this.getPathByNode("bg/sub"), i = this.getPathByNode("bg/Button0"), s = this.getPathByNode("bg/Button1");
this.extraLabel = this.getPathByNode("bg/extratxt");
this.addButtonListen(e, this, this.onAddCallBack);
this.addButtonListen(o, this, this.onSubCallBack);
this.addButtonListen(i, this, this.onSelectCallBack, 0);
this.addButtonListen(s, this, this.onSelectCallBack, 1);
};
e.prototype.start = function() {
var t = c.MonopoModel.getWeightData();
t[0] > t[1] && (this.extraLabel.active = !0);
this.diceTxt.string = "1";
};
e.prototype.onAddCallBack = function() {
this.curDice < 6 && (this.curDice += 1);
this.diceTxt.string = this.curDice.toString();
};
e.prototype.onSubCallBack = function() {
this.curDice > 1 && (this.curDice -= 1);
this.diceTxt.string = this.curDice.toString();
};
e.prototype.onSelectCallBack = function(t) {
0 == t.node.tag1 && p.MonoplyState.reqUseDiceCard(this.curDice);
r.PopUpMgr.removePopUp(this.node);
};
return n([ h ], e);
}(a.UIComponent));
o.SetMoveStep = u;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../model3/MonopoModel": "MonopoModel",
"./MonoplyStateMgr": "MonoplyStateMgr"
} ],