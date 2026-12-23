delegateDialogueUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a00e8cXlw1IRIpFnHxtTbAa", "delegateDialogueUI");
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
o.delegateDialogueUI = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/mgrs/LayerMgr"), l = t("../../model3/DelegateModel"), h = t("../../../scripts/mgrs/TimeMgr"), u = t("../../../scripts/gui/uicomponents/Alert"), d = t("../../../scripts/core/events/MessageCenter"), g = t("../../../scripts/utils/EvName"), m = t("../../../scripts/gameconfigs/CFMgr"), f = t("../../../scripts/mgrs/StoryDialogMgr"), y = cc._decorator, v = y.ccclass, _ = (y.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.backBtn = null;
e.buttonArr = [];
e.btnState = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = cc.assetManager.getBundle("delegateBundle");
if (e) {
var o = e.get("prefabs/delegateDialogueUI");
o && o.addRef();
}
this.backBtn = this.getPathByNode("sprite/backBtn");
this.addButtonListen(this.backBtn, this, this.onClickBackBtn);
for (var i = 0; i < 5; i++) {
var s = this.getPathByNode("sprite/button_" + (i + 1));
this.buttonArr.push(s);
}
};
e.prototype.start = function() {
var t, e = h.TimeMgr.getSTimestamp(), o = l.DelegateModel.dueTime;
this.btnState = !1;
if (o) {
this.btnState = !0;
this.buttonArr[3].active = e <= o ? this.btnState : !this.btnState;
this.addButtonListen(this.buttonArr[1], this, this.onClickCheck);
if (e <= o) this.addButtonListen(this.buttonArr[1], this, this.onClickCheck); else {
this.btnState = !1;
this.buttonArr[3].active = this.btnState;
this.addButtonListen(this.buttonArr[1], this, this.onClickHire);
}
} else {
this.buttonArr[3].active = this.btnState;
this.addButtonListen(this.buttonArr[1], this, this.onClickHire);
}
t = this.btnState ? c.getText("6000348") : c.getText("6000341");
this.buttonArr[1].getChildByName("Label").getComponent(cc.Label).string = t;
this.addButtonListen(this.buttonArr[0], this, this.onClickDelegate);
this.addButtonListen(this.buttonArr[2], this, this.onClickChangeButler);
this.addButtonListen(this.buttonArr[3], this, this.onClickAutoDelegateBtn);
var i = m.getItem(l.DelegateModel.helperId, "helper");
this.buttonArr[4].active = i.task > 0 && !l.DelegateModel.checkReceived();
i.task > 0 && this.addButtonListen(this.buttonArr[4], this, this.onClickTalkBtn, i.task);
};
e.prototype.addEventListeners = function() {
d.MessageCenter.on(g.EvName.DELEGATE_AUTO_CLEAN_UI, this.delegateCleanNode, this);
};
e.prototype.removeEventListeners = function() {
d.MessageCenter.off(g.EvName.DELEGATE_AUTO_CLEAN_UI, this.delegateCleanNode, this);
};
e.prototype.delegateCleanNode = function() {
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickDelegate = function() {
l.DelegateModel.reqGetHouseKeeper(1);
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickHire = function() {
var t = l.DelegateModel.dueTime, e = h.TimeMgr.getSTimestamp();
if (this.btnState && t && e > t) {
l.DelegateModel.dueTime = null;
u.default.show(c.getText("6000449"));
r.PopUpMgr.removePopUp(this.node);
} else {
cc.assetManager.getBundle("delegateBundle").load("prefabs/delegateButlerUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
r.PopUpMgr.addPopUp(o, p.LayerMgr.popUpLayer, 2, !0);
o.addComponent("delegateButlerUI");
});
r.PopUpMgr.removePopUp(this.node);
}
};
e.prototype.onClickCheck = function() {
if (h.TimeMgr.getSTimestamp() <= l.DelegateModel.dueTime) l.DelegateModel.reqGetEvaluate(1); else {
l.DelegateModel.dueTime = null;
u.default.show(c.getText("6000449"));
}
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickChangeButler = function() {
l.DelegateModel.reqGetEvaluate(2);
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickAutoDelegateBtn = function() {
l.DelegateModel.reqGetHouseKeeper(2);
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickTalkBtn = function(t) {
var e = t.node.tag1;
r.PopUpMgr.removePopUp(this.node);
e > 0 && f.default.addSpecialDialog2(e, 0, function() {
l.DelegateModel.reqReceiveHelperReward();
});
};
e.prototype.onClickBackBtn = function() {
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
var e = cc.assetManager.getBundle("delegateBundle");
if (e) {
var o = e.get("prefabs/delegateDialogueUI");
o && o.decRef();
}
};
return n([ v ], e);
}(a.UIComponent));
o.delegateDialogueUI = _;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/utils/EvName": void 0,
"../../model3/DelegateModel": "DelegateModel"
} ],