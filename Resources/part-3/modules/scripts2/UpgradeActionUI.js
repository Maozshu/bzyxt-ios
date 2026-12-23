UpgradeActionUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "cb409Y6hO9GX6wzaqPUl1IS", "UpgradeActionUI");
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
o.UpgradeActionUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/utils/EvName"), l = t("../../../scripts/gui/uicomponents/Alert"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../scripts/gui/uicomponents/UIComponent"), d = cc._decorator, u = d.ccclass, g = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "uispineAct/UpgradeActionUI";
e.sp = null;
e.playTime = 0;
e.type = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
};
e.prototype.start = function() {
a.MessageCenter.dispatch(c.EvName.UPDATE_PLAYER_EVENT, {
type: 0
});
this.sp.setCompleteListener(this.onCompleteCallback.bind(this));
};
e.prototype.setData = function(t) {
this.type = t;
};
e.prototype.onCompleteCallback = function() {
this.playTime++;
if (3 == this.playTime) {
p.PopUpMgr.removePopUp(this.node);
0 == this.type ? l.default.show(r.getText(909)) : l.default.show(r.getText(1083));
}
};
n([ g(sp.Skeleton) ], e.prototype, "sp", void 0);
return n([ u ], e);
}(h.UIComponent);
o.UpgradeActionUI = f;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/utils/EvName": void 0
} ],