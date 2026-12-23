SectHandbookUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "44fd7diclZECbvRY4Trkdo7", "SectHandbookUI");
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
o.SectHandbookUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/mgrs/BundleMgr"), p = cc._decorator, l = p.ccclass, h = p.property, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "sectHandbook/SectHandbookUI";
e.btnBack = null;
e.sectTitles = [];
e.sectIcons = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.addButtonListen(this.btnBack, this, this.onClickBack);
for (var e = 0; e < this.sectIcons.length; e++) {
this.addButtonListen(this.sectTitles[e], this, this.onClickSect, e + 1);
this.addButtonListen(this.sectIcons[e], this, this.onClickSect, e + 1);
}
};
e.prototype.onClickSect = function(t) {
c.default.prefabs.load("sectHandbook/SectIntroductionUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.getComponent("SectIntroductionUI").setData(t.node.tag1);
a.PopUpMgr.addPopUp(i);
});
};
e.prototype.onClickBack = function() {
a.PopUpMgr.removePopUp(this.node);
};
n([ h(cc.Node) ], e.prototype, "btnBack", void 0);
n([ h([ cc.Node ]) ], e.prototype, "sectTitles", void 0);
n([ h([ cc.Node ]) ], e.prototype, "sectIcons", void 0);
return n([ l ], e);
}(r.UIComponent);
o.SectHandbookUI = u;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0
} ],