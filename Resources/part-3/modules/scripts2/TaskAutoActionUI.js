TaskAutoActionUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0dd68ctzKZGY7DvHUeF2nyT", "TaskAutoActionUI");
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
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/mgrs/GSceneMgr"), p = t("../../../scripts/mgrs/SoundMgr"), h = t("../../../scripts/utils/EvName"), d = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "uispineAct/TaskAutoActionUI";
e.isClose = !1;
e.isEnterMap = !0;
return e;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
l.GSceneMgr.hideScene();
var o = this.getPathByNode("spineNode").getComponent(sp.Skeleton);
o.setEventListener(function(t, e) {
var o = e.data.name, i = o.indexOf("_");
"sfx" == o.substring(0, i) && p.SoundMgr.playMusic("guoqing", !1, !1);
});
o.setCompleteListener(function() {
e.isClose = !0;
});
o.setAnimation(1, "guoqing", !1);
var i = this.getPathByNode("bg");
this.addButtonListen(i, this, this.onClick);
};
e.prototype.onClick = function() {
this.isClose && a.PopUpMgr.removePopUp(this.node);
};
e.prototype.setPlayFinishState = function(t) {
this.isEnterMap = t;
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
l.GSceneMgr.showScene();
this.isEnterMap ? l.GSceneMgr.go2Scene(40029, cc.v3(800, 1e3)) : r.MessageCenter.dispatch(h.EvName.CHANGE_BGM);
};
return n([ d ], e);
}(c.UIComponent);
o.default = u;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/SoundMgr": void 0,
"../../../scripts/utils/EvName": void 0
} ],