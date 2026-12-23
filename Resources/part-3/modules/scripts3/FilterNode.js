FilterNode: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1b34eThhhdKpLam+nhCbLAE", "FilterNode");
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
o.FitlerNode = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/utils/EvName"), p = t("../../../scripts/gameconfigs/LangMgr"), l = cc._decorator, h = l.ccclass, u = (l.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.toggleBtn = null;
e.cropLabel = null;
e.checkmark = null;
e.toggleState = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.toggleBtn = this.getPathByNode("toggleBtn");
this.addButtonListen(this.toggleBtn, this, this.onToggleBtn);
this.cropLabel = this.getPathByNode("label");
this.checkmark = this.getPathByNode("checkmark");
this.checkmark.active = !1;
};
e.prototype.start = function() {
var t = this.setLabel();
this.checkmark.active = this.toggleState;
this.cropLabel.getComponent(cc.Label).string = p.getText(t);
};
e.prototype.setData = function(t, e) {
this.data = t;
this.toggleState = e;
};
e.prototype.onToggleBtn = function() {
this.checkmark.active = !this.toggleState;
this.toggleState = !this.toggleState;
r.MessageCenter.dispatch(c.EvName.CHANGE_SEED_CROP, {
id: this.data,
state: this.toggleState
});
};
e.prototype.setLabel = function() {
var t = this.data;
return 4 == t ? "3153" : 5 == t ? "3154" : 6 == t ? "3155" : "3156";
};
return n([ h ], e);
}(a.UIComponent));
o.FitlerNode = u;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/utils/EvName": void 0
} ],