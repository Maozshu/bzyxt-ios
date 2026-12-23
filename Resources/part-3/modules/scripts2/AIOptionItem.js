AIOptionItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8fce7Skxe9IsLLaemxsPqSc", "AIOptionItem");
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
o.AIOptionItem = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/utils/EvName"), l = cc._decorator, p = l.ccclass, h = l.property, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._node = null;
e.label = null;
e.nextSprite = null;
e.curIndex = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
};
e.prototype.start = function() {};
e.prototype.setData = function(t, e) {
this._node = t;
this.curIndex = e;
this.label.string = t.text;
this.nextSprite.active = this._node.children.length > 0;
};
e.prototype.getData = function() {
return this._node;
};
e.prototype.selectItemFunc = function() {
a.MessageCenter.dispatch(c.EvName.AI_SET_OPTION, {
node: this._node,
idx: this.curIndex
});
};
n([ h(cc.Label) ], e.prototype, "label", void 0);
n([ h(cc.Node) ], e.prototype, "nextSprite", void 0);
return n([ p ], e);
}(r.UIComponent);
o.AIOptionItem = d;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/utils/EvName": void 0
} ],