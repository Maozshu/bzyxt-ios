RecruitItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "15dbeK5O+pKWoOK4X5pNHoP", "RecruitItem");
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
o.RecruitItem = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/utils/EvName"), l = t("../../../scripts/mgrs/BundleMgr"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../scripts/mgrs/LayerMgr"), d = cc._decorator, u = d.ccclass, g = (d.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.taskName = null;
e.clickBtn = null;
e.tanhao = null;
e.index = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.taskName = this.getPathByNode("backNode/Label");
this.tanhao = this.getPathByNode("backNode/button/Background/tanhao");
this.clickBtn = this.getPathByNode("backNode/button");
this.addButtonListen(this.clickBtn, this, this.onClickBtn);
};
e.prototype.start = function() {
this.taskName.getComponent(cc.Label).string = this.data[1];
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(c.EvName.CLEAN_RECRUIT_TIPS, this.cleanTips, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(c.EvName.CLEAN_RECRUIT_TIPS, this.cleanTips, this);
};
e.prototype.setTanhao = function(t) {
for (var e in t[2]) {
if (1 == t[2][e]) {
this.tanhao.active = !0;
return;
}
this.tanhao.active = !1;
}
};
e.prototype.onClickBtn = function() {
var t = this;
l.default.prefabs.load("activeUI/RecruitList", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
p.PopUpMgr.addPopUp(i, h.LayerMgr.popUpLayer, 1, !0);
i.addComponent("RecruitList").setData(t.data);
});
};
e.prototype.cleanTips = function() {
this.tanhao.active = !1;
};
e.prototype.setData = function(t, e) {
this.data = t;
this.index = e + 1;
};
return n([ u ], e);
}(r.UIComponent));
o.RecruitItem = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/utils/EvName": void 0
} ],