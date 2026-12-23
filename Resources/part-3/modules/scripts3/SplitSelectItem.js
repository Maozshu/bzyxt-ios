SplitSelectItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "48f79IWccJLp4YhGQi6Sx18", "SplitSelectItem");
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
o.SplitSelectItem = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/models/PackageModel"), c = t("../../../../scripts/utils/EvName"), p = t("../../../../scripts/gui/uicomponents/UIComponent"), l = cc._decorator, h = l.ccclass, u = (l.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.selectBg = null;
e.selectLabel = null;
e.index = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.selectBg = this.getPathByNode("frame3");
this.selectLabel = this.getPathByNode("label");
this.addButtonListen(this.node, this, this.selectUseEvent);
};
e.prototype.start = function() {
this.selectLabel.getComponent(cc.Label).string = " ";
this.updateData();
};
e.prototype.selectUseEvent = function() {
r.MessageCenter.dispatch(c.EvName.SELECT_EQUIP_EVENT, {
index: this.index,
target: this
});
};
e.prototype.selectEvent = function(t) {
this.selectBg.active = t;
};
e.prototype.setData = function(t, e) {
this.data = t;
this.index = e;
};
e.prototype.updateData = function() {
var t = a.PackageModel.getEquipOrItemName(this.data);
this.selectLabel.getComponent(cc.Label).string = t;
this.selectLabel.color = cc.color(a.PackageModel.getItemLabelColor(this.data));
};
return n([ h ], e);
}(p.UIComponent));
o.SplitSelectItem = u;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/PackageModel": void 0,
"../../../../scripts/utils/EvName": void 0
} ],