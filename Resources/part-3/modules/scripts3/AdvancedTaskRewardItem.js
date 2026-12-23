AdvancedTaskRewardItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "dd573FfvYZHDLireXPyzU1X", "AdvancedTaskRewardItem");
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
o.AdvancedTaskRewardItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../model3/AdvancedTaskModel"), c = t("../../../../scripts/gui/uicomponents/Alert"), p = t("../../../../scripts/core/events/MessageCenter"), l = t("../../../../scripts/utils/EvName"), h = cc._decorator, u = h.ccclass, d = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btn = null;
e.btnBg = null;
e.num = null;
e.tipIcon = null;
e.status = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.num = this.getPathByNode("num").getComponent(cc.Label);
this.addButtonListen(this.btn, this, this.onClick);
this.rewardData = a.AdvancedTaskModel.rewardData[this.data];
this.num.string = this.rewardData.tier.toString();
this.refresh();
};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(l.EvName.RECEIVE_ADVANCED_TASK_REWARD, this.onReceiveReward, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(l.EvName.RECEIVE_ADVANCED_TASK_REWARD, this.onReceiveReward, this);
};
e.prototype.onReceiveReward = function() {
this.refresh();
};
e.prototype.refresh = function() {
this.setStatus();
this.btn.getComponent(cc.Button).interactable = 0 == this.status || 1 == this.status;
this.setSpriteFrame(this.btnBg, "ui/Return/box_" + this.getPicName());
this.tipIcon.active = 1 == this.status;
};
e.prototype.setStatus = function() {
0 == this.rewardData.state ? a.AdvancedTaskModel.completNum >= this.rewardData.tier ? this.status = 1 : this.status = 0 : 1 == this.rewardData.state && (this.status = 2);
};
e.prototype.getPicName = function() {
return this.data == a.AdvancedTaskModel.rewardData.length - 1 ? [ "a", "b", "c" ][this.status] : [ "1", "2", "3" ][this.status];
};
e.prototype.onClick = function() {
0 == this.status ? c.default.showReward(this.rewardData.reward, 0, {}, {}, null, null, "6001723") : 1 == this.status && a.AdvancedTaskModel.receiveReward(this.rewardData.boxId);
};
n([ d(cc.Node) ], e.prototype, "btn", void 0);
n([ d(cc.Node) ], e.prototype, "btnBg", void 0);
n([ d(cc.Node) ], e.prototype, "tipIcon", void 0);
return n([ u ], e);
}(r.UIComponent);
o.AdvancedTaskRewardItem = g;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/AdvancedTaskModel": "AdvancedTaskModel"
} ],