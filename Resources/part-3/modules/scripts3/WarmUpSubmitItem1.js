WarmUpSubmitItem1: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b2f748ozUVB9Y+UUON211uW", "WarmUpSubmitItem1");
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
o.WarmUpSubmitItem1 = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../model3/WarmUpModel"), c = t("../../../../scripts/core/events/MessageCenter"), p = t("../../../../scripts/utils/EvName"), l = t("../../../../scripts/models/PackageModel"), h = cc._decorator, u = h.ccclass, d = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.selected = null;
e.nameLabel = null;
e.toggle = null;
e.btn = null;
e.num = 0;
e.index = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.addButtonListen(this.node, this, this.onClick);
this.addButtonListen(this.btn, this, this.onClickBtn);
this.nameLabel.string = l.PackageModel.getEquipOrItemName(this.equipInfo);
};
e.prototype.onClickBtn = function() {
if (this.toggle.isChecked) {
this.toggle.isChecked = !1;
this.num = 0;
} else {
this.num = Math.min(1, a.WarmUpModel.getCanSubmitNum(this.index));
this.toggle.isChecked = 1 == this.num;
}
a.WarmUpModel.submitNums[this.index] = this.num;
c.MessageCenter.dispatch(p.EvName.WARM_UP_CHANGE_NUM);
};
e.prototype.onSelected = function(t, e) {
e != this.index && (this.selected.active = !1);
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(p.EvName.WARM_UP_SELECT_ITEM1, this.onSelected, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(p.EvName.WARM_UP_SELECT_ITEM1, this.onSelected, this);
};
e.prototype.onClick = function() {
this.selected.active = !0;
c.MessageCenter.dispatch(p.EvName.WARM_UP_SELECT_ITEM1, this.index);
};
e.prototype.setMyData = function(t, e) {
this.index = t;
this.equipInfo = e;
};
n([ d(cc.Node) ], e.prototype, "selected", void 0);
n([ d(cc.Toggle) ], e.prototype, "toggle", void 0);
n([ d(cc.Node) ], e.prototype, "btn", void 0);
return n([ u ], e);
}(r.UIComponent);
o.WarmUpSubmitItem1 = g;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/PackageModel": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/WarmUpModel": "WarmUpModel"
} ],