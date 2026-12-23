EnterReward: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d27b4nGnaBBWaxdNWu9u2zc", "EnterReward");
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
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/models/BytedanceModel"), p = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/models/RoleOtherInfo"), h = t("../../../scripts/core/events/MessageCenter"), u = t("../../../scripts/utils/EvName"), d = cc._decorator, g = d.ccclass, m = (d.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "home/EnterReward";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = this.getPathByNode("button"), o = this.getPathByNode("close");
this.addButtonListen(e, this, this.onCLickBtn);
this.addButtonListen(o, this, this.onClickClose);
var i, s = this.getPathByNode("btnTitle").getComponent(cc.Label);
i = 2 == l.RoleOtherInfo.byRewardState ? 791 : c.ByteDanceModel.checkReward() ? 6003084 : 6003074;
s.string = p.getText(i);
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(u.EvName.BYTEDANCE_GOT_ENTER_REWARD, this.onGotBYEnterReward, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(u.EvName.BYTEDANCE_GOT_ENTER_REWARD, this.onGotBYEnterReward, this);
};
e.prototype.onGotBYEnterReward = function() {
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onCLickBtn = function() {
2 != l.RoleOtherInfo.byRewardState && (c.ByteDanceModel.checkReward() ? c.ByteDanceModel.reqGetAward() : c.ByteDanceModel.toSideBar());
};
e.prototype.onClickClose = function() {
r.PopUpMgr.removePopUp(this.node);
};
return n([ g ], e);
}(a.UIComponent));
o.default = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/BytedanceModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],