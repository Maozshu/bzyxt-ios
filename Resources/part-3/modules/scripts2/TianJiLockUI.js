TianJiLockUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "38cd4F+un1H4KhNsBTMGk6q", "TianJiLockUI");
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
o.TianJiLockUI = void 0;
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/models/TianJiWuXingModel"), l = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../scripts/utils/EvName"), h = t("../../../../scripts/core/events/MessageCenter"), d = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../../../scripts/gui/uicomponents/Alert"), g = t("../../../../scripts/models/CopyFightModel"), f = cc._decorator, m = f.ccclass, v = f.property, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.lockFrames = [];
e.titleLabel = null;
e.numLabel = null;
e.leftIimes = 0;
e.lockId = 0;
e.gearId = 0;
e.lockType = 0;
e.lockBtns = [];
e.lockData = null;
e.answerData = [];
e.islock = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.titleLabel = this.getPathByNode("bg/label1");
this.numLabel = this.getPathByNode("bg/label2");
this.lockBtns = [];
this.answerData = [];
this.lockId = this.lockData.lockId;
this.gearId = this.lockData.gearId;
this.lockData.hasOwnProperty("leftTimes") ? this.leftIimes = this.lockData.leftTimes : this.leftIimes = 0;
var e = a.getItem(this.lockId, "Tianjilock");
this.titleLabel.getComponent(cc.Label).string = r.getText(e.multilangtable);
this.lockType = e.KeyholePic;
this.numLabel.getComponent(cc.Label).string = r.getText(7655).replace(/\[1\]/, this.leftIimes);
var o = 0;
for (o = 0; o < 9; o++) {
var i = this.getPathByNode("bg/locks/lock" + (o + 1));
i.getChildByName("Tianjilock1").getComponent(cc.Sprite).spriteFrame = this.lockFrames[this.lockType - 1];
this.addButtonListen(i, this, this.onSelectCallBack, o);
this.lockBtns.push(i);
this.answerData.push(0);
}
for (o = 0; o < this.lockData.openedRightKeyHole.length; o++) {
this.answerData[this.lockData.openedRightKeyHole[o] - 1] = 1;
this.lockBtns[this.lockData.openedRightKeyHole[o] - 1].getChildByName("Background").active = !1;
this.lockBtns[this.lockData.openedRightKeyHole[o] - 1].getChildByName("Tianjilockdead").active = !1;
this.lockBtns[this.lockData.openedRightKeyHole[o] - 1].getChildByName("Tianjilock1").active = !0;
}
for (o = 0; o < this.lockData.openedWrongKeyHole.length; o++) {
this.answerData[this.lockData.openedWrongKeyHole[o] - 1] = -1;
this.lockBtns[this.lockData.openedWrongKeyHole[o] - 1].getChildByName("Background").active = !1;
this.lockBtns[this.lockData.openedWrongKeyHole[o] - 1].getChildByName("Tianjilockdead").active = !0;
this.lockBtns[this.lockData.openedWrongKeyHole[o] - 1].getChildByName("Tianjilock1").active = !1;
}
};
e.prototype.start = function() {};
e.prototype.setLockData = function(t) {
this.lockData = t;
};
e.prototype.onSelectCallBack = function(t) {
var e = this;
if (!this.islock) {
this.islock = !0;
var o = t.node.tag1;
this.leftIimes > 0 && 0 == this.answerData[o] && c.TianJiWuXingModel.OpenTianJiKeyHoleReq(this.gearId, o + 1);
cc.tween(this.node).delay(1).call(function() {
e.islock = !1;
}).start();
}
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(p.EvName.UPDATE_TIANJI_LOCK, this.updateLock, this);
h.MessageCenter.on(p.EvName.ERROR_TIANJI_LOCK, this.errorLock, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(p.EvName.UPDATE_TIANJI_LOCK, this.updateLock, this);
h.MessageCenter.off(p.EvName.ERROR_TIANJI_LOCK, this.errorLock, this);
};
e.prototype.errorLock = function() {
d.PopUpMgr.removePopUp(this.node);
};
e.prototype.updateLock = function(t, e) {
var o = this;
this.lockData = e;
this.lockId = this.lockData.lockId;
this.gearId = this.lockData.gearId;
this.lockData.hasOwnProperty("leftTimes") ? this.leftIimes = this.lockData.leftTimes : this.leftIimes = 0;
this.numLabel.getComponent(cc.Label).string = r.getText(7655).replace(/\[1\]/, this.leftIimes);
for (var i = 0; i < this.lockData.openedRightKeyHole.length; i++) if (0 == this.answerData[this.lockData.openedRightKeyHole[i] - 1]) {
this.answerData[this.lockData.openedRightKeyHole[i] - 1] = 1;
this.playLock(this.lockData.openedRightKeyHole[i] - 1);
}
for (i = 0; i < this.lockData.openedWrongKeyHole.length; i++) if (0 == this.answerData[this.lockData.openedWrongKeyHole[i] - 1]) {
this.answerData[this.lockData.openedWrongKeyHole[i] - 1] = -1;
this.playLock(this.lockData.openedWrongKeyHole[i] - 1);
}
this.lockData.hasOwnProperty("status") && 0 != this.lockData.status && cc.tween(this.node).delay(1).call(function() {
d.PopUpMgr.removePopUp(o.node);
o.lockData.hasOwnProperty("triggerID") && o.lockData.triggerID > 0 ? u.default.popLayer(r.getText(o.lockData.triggerID), function() {
g.CopyFightModel.showOtherRewardItem();
}) : u.default.show(r.getText(1 == o.lockData.status ? 7667 : 7668));
}).start();
};
e.prototype.playLock = function(t) {
var e = this, o = this.lockBtns[t].getChildByName("Background");
o.stopAllActions();
cc.tween(o).to(.3, {
scaleX: 0
}).call(function() {
if (1 == e.answerData[t]) {
o.active = !1;
(i = e.lockBtns[t].getChildByName("Tianjilock1")).scaleX = 0;
i.active = !0;
cc.tween(i).to(.3, {
scaleX: 1
}).start();
} else {
o.active = !1;
var i;
(i = e.lockBtns[t].getChildByName("Tianjilockdead")).scaleX = 0;
i.active = !0;
cc.tween(i).to(.3, {
scaleX: 1
}).start();
}
}).start();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
c.TianJiWuXingModel.gearOpenId = 0;
};
n([ v({
type: cc.SpriteFrame,
displayName: "锁spriteframe"
}) ], e.prototype, "lockFrames", void 0);
return n([ m ], e);
}(l.UIComponent);
o.TianJiLockUI = y;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/CopyFightModel": void 0,
"../../../../scripts/models/TianJiWuXingModel": void 0,
"../../../../scripts/utils/EvName": void 0
} ],