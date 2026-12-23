JigsawCountUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6c2be+eNOxIUbzkzINaMIAA", "JigsawCountUI");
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
o.JigsawCountUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../model3/JigsawModel"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../../scripts/gameconfigs/CFMgr"), h = cc._decorator, u = h.ccclass, d = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/jigsaw/JigsawCountUI";
e.haveNumLabel = null;
e.numLabel = null;
e.btnMinus10 = null;
e.btnMinus1 = null;
e.btnPlus1 = null;
e.btnPlus10 = null;
e.btnMax = null;
e.btnLight = null;
e.num = 1;
e.haveNum = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.haveNumLabel = this.getPathByNode("bg/layout/haveNum").getComponent(cc.Label);
this.numLabel = this.getPathByNode("bg/num").getComponent(cc.Label);
this.addButtonListen(this.btnMinus10, this, this.onClickChange, 0);
this.addButtonListen(this.btnMinus1, this, this.onClickChange, 1);
this.addButtonListen(this.btnPlus1, this, this.onClickChange, 2);
this.addButtonListen(this.btnPlus10, this, this.onClickChange, 3);
this.addButtonListen(this.btnMax, this, this.onClickChange, 4);
this.addButtonListen(this.btnLight, this, this.onClickLight);
this.haveNum = p.RoleBaseInfo.getItemNum(l.getConstByID(555));
this.haveNumLabel.string = this.haveNum.toString();
this.refresh();
};
e.prototype.refresh = function() {
this.numLabel.string = this.num.toString();
};
e.prototype.onClickChange = function(t) {
switch (t.node.tag1) {
case 0:
this.num = Math.max(this.num - 10, 1);
break;

case 1:
this.num = Math.max(this.num - 1, 1);
break;

case 2:
this.num++;
break;

case 3:
this.num += 10;
break;

case 4:
this.num = this.haveNum;
}
this.num > this.haveNum && (this.num = this.haveNum);
this.refresh();
};
e.prototype.onClickLight = function() {
c.JigsawModel.randomLightCell(this.num);
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
n([ d(cc.Node) ], e.prototype, "btnMinus10", void 0);
n([ d(cc.Node) ], e.prototype, "btnMinus1", void 0);
n([ d(cc.Node) ], e.prototype, "btnPlus1", void 0);
n([ d(cc.Node) ], e.prototype, "btnPlus10", void 0);
n([ d(cc.Node) ], e.prototype, "btnMax", void 0);
n([ d(cc.Node) ], e.prototype, "btnLight", void 0);
return n([ u ], e);
}(r.UIComponent);
o.JigsawCountUI = g;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../model3/JigsawModel": "JigsawModel"
} ],