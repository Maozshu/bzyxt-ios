ConfirmSSUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a140bJIdJ1Fa5B7rbcFvk9T", "ConfirmSSUI");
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
o.ConfirmSSUI = void 0;
var r = t("../../../model3/WarmUpModel"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../../scripts/core/events/MessageCenter"), h = t("../../../../scripts/utils/EvName"), u = t("../../../../scripts/models/RoleOtherInfo"), d = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.preSpr = null;
e.des_0 = null;
e.des_1 = null;
e.prefabName = "activeUI/warmUp/ConfirmSSUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.preSpr = this.getPathByNode("layout/pre");
var e = this.getPathByNode("layout/l_1/btn_0");
this.addButtonListen(e, this, this.onClick, 0);
e = this.getPathByNode("layout/l_1/btn_1");
this.addButtonListen(e, this, this.onClick, 1);
this.des_0 = this.getPathByNode("layout/l_0/des_0").getComponent(cc.Label);
this.des_1 = this.getPathByNode("layout/l_2/des_1").getComponent(cc.Label);
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(h.EvName.JOIN_PRECAMP_SUCCESS, this.onJoinEvt, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(h.EvName.JOIN_PRECAMP_SUCCESS, this.onJoinEvt, this);
};
e.prototype.onJoinEvt = function() {
p.PopUpMgr.removePopUp(this.node);
};
e.prototype.setData = function(t) {
this.data = t;
};
e.prototype.start = function() {
var t = this.getSupportName();
this.des_0.string = c.getText(6001235).replace(/\[1\]/, t);
this.des_1.string = c.getText(6001259).replace(/\[1\]/, t);
this.setSpriteFrame(this.preSpr, "ui/warmUp/preview" + this.data);
this.des_0._forceUpdateRenderData();
var e = this.getPathByNode("layout/l_0");
this.des_0.node.height > e.height && (e.height = this.des_0.node.height);
};
e.prototype.getSupportName = function() {
var t = "";
u.RoleOtherInfo.activityList.includes(62) ? t = c.getSchool(this.data) : u.RoleOtherInfo.activityList.includes(68) && (t = c.getText(10 == this.data ? 6001875 : 6001876));
return t;
};
e.prototype.onClick = function(t) {
0 == t.node.tag1 ? r.WarmUpModel.reqJoinPreCamp(this.data) : p.PopUpMgr.removePopUp(this.node);
};
return n([ d ], e);
}(a.UIComponent);
o.ConfirmSSUI = g;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/WarmUpModel": "WarmUpModel"
} ],