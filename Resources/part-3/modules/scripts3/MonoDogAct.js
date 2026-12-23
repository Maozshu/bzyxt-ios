MonoDogAct: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "85442nqyuFG36Ql9yCLo58C", "MonoDogAct");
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
o.MonoDogAct = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("./MonoplyStateMgr"), c = cc._decorator.ccclass, p = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.atcNode = null;
e.dogCurNumTxt = null;
e.actName = "Standby";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
};
e.prototype.start = function() {
this.atcNode = new cc.Node();
this.atcNode.addComponent(sp.Skeleton);
this.setSkeletonData(this.atcNode, "11194_dogaction/11194_dogaction", "Standby", 1, 0, null, !0, !0, cc.assetManager.getBundle("plants"));
this.node.addChild(this.atcNode);
this.dogCurNumTxt = new cc.Node();
var t = this.dogCurNumTxt.addComponent(cc.Label);
this.dogCurNumTxt.color = new cc.Color(0, 0, 0, 255);
t.fontSize = 30;
t.string = a.MonoplyState.getDogCurSteps().toString();
var e = this.dogCurNumTxt.addComponent(cc.LabelOutline);
e.color = new cc.Color(255, 255, 255, 255);
e.width = 2;
this.dogCurNumTxt.y = 160;
this.node.addChild(this.dogCurNumTxt);
};
e.prototype.refreshDogNum = function() {
this.dogCurNumTxt.getComponent(cc.Label).string = a.MonoplyState.getDogCurSteps().toString();
};
e.prototype.playActionName = function(t) {
if (this.actName != t) {
this.atcNode.getComponent(sp.Skeleton).setAnimation(0, t, !0);
this.actName = t;
}
};
e.prototype.setActionDir = function(t) {
cc.log("-----侠客狗移动-------");
3 == t ? this.atcNode.setScale(-1, 1) : this.atcNode.setScale(1, 1);
this.playActionName("walk");
};
return n([ c ], e);
}(r.UIComponent);
o.MonoDogAct = p;
cc._RF.pop();
}, {
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"./MonoplyStateMgr": "MonoplyStateMgr"
} ],