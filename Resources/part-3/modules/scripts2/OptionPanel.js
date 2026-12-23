OptionPanel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b66d4Xm9X1NA4KB0364lGBi", "OptionPanel");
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
o.OptionPanel = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/utils/EvName"), l = cc._decorator, p = l.ccclass, h = l.property, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.listView = null;
e.item = null;
e._curNode = null;
e.tree = null;
e.callback = null;
e.selections = [];
e.indexCount = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
e.prototype.start = function() {};
e.prototype.setData = function(t, e) {
this.tree = t;
this.callback = e;
this.selections = [];
this.setCurNode(t);
};
e.prototype.setCurNode = function(t) {
this._curNode = t;
this.showListUI();
};
e.prototype.showListUI = function() {
this.listView.removeAllChildren(!1);
for (var t = this._curNode.children, e = 0; e < t.length; ++e) {
var o = cc.instantiate(this.item);
o.getComponent("AIOptionItem").setData(t[e], e);
this.listView.addChild(o);
}
};
e.prototype.backCallBack = function() {
if (this._curNode && null != this._curNode.parent) {
--this.indexCount;
this.setCurNode(this._curNode.parent);
} else a.MessageCenter.dispatch(c.EvName.CLICK_AI_SET_DATA, {
tag: 0
});
};
e.prototype.onSeletcAICallBack = function(t, e) {
var o = e.node;
this.selections.length == this.indexCount && this.selections.push(0);
this.selections[this.indexCount++] = o.id;
if (o.children.length > 0) this.setCurNode(o); else {
this.callback(this.selections);
a.MessageCenter.dispatch(c.EvName.AI_SET_COMPLETE);
a.MessageCenter.dispatch(c.EvName.CLICK_AI_SET_DATA, {
tag: 0
});
this.indexCount = 0;
}
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(c.EvName.AI_SET_OPTION, this.onSeletcAICallBack, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(c.EvName.AI_SET_OPTION, this.onSeletcAICallBack, this);
};
n([ h(cc.Node) ], e.prototype, "listView", void 0);
n([ h(cc.Node) ], e.prototype, "item", void 0);
return n([ p ], e);
}(r.UIComponent);
o.OptionPanel = d;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/utils/EvName": void 0
} ],