EquipShowRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8f516yvNvJF1LUGYKAvjj04", "EquipShowRender");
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
o.EquipShowRender = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/PackageModel"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/utils/EvName"), p = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._data = {};
e.index = 0;
e.titleName = null;
e.button_b_2 = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this._data = {};
this.index = 0;
this.titleName = this.getPathByNode("name");
this.button_b_2 = this.getPathByNode("button_b_2");
this.button_b_2.active = !1;
this.addButtonListen(this.node, this, this.onSelectEvent);
};
e.prototype.onSelectEvent = function() {
c.MessageCenter.dispatch(l.EvName.INHERTEQUIPSELECT_EVENT, this.index);
};
e.prototype.dataChanged = function(t, e) {
this._data = t;
this.index = e;
this.titleName.getComponent(cc.Label).string = a.PackageModel.getEquipOrItemName(t);
this.titleName.color = cc.color(a.PackageModel.getItemLabelColor(t));
};
e.prototype.selectItem = function(t) {
this.button_b_2.active = t;
};
return n([ p ], e);
}(r.UIComponent);
o.EquipShowRender = h;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/PackageModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],