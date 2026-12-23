AlchemyReward: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d0338uh2tNBvLykUlMjSHkV", "AlchemyReward");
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
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/utils/EvName"), h = cc._decorator, u = h.ccclass, d = (h.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.desLabel = null;
e.numLabel = null;
e.num = 0;
e.curType = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.desLabel = this.getPathByNode("Bg/TextLabel").getComponent(cc.Label);
this.numLabel = this.getPathByNode("Bg/numLabel").getComponent(cc.Label);
var e = this.getPathByNode("Bg/BackBtn");
this.addButtonListen(e, this, this.onCloseCallBack);
};
e.prototype.start = function() {
this.desLabel.string = c.getText("6001788");
this.numLabel.string = this.num.toString();
};
e.prototype.setData = function(t) {
this.num = t.gold;
this.curType = t.type;
};
e.prototype.onCloseCallBack = function() {
r.PopUpMgr.removePopUp(this.node);
p.MessageCenter.dispatch(l.EvName.ALCHEMY_CLEAR_SEVENT_EVENT, this.curType);
};
return n([ u ], e);
}(a.UIComponent));
o.default = d;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/utils/EvName": void 0
} ],