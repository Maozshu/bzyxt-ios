delegateCompleteUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "32dc9xMTrdLsq5Q7ssNP4Cp", "delegateCompleteUI");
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
o.delegateCompleteUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/utils/EvName"), p = t("../../mgrs3/DelegateMgr"), l = t("../../model3/DelegateModel"), h = t("../../../scripts/gameconfigs/LangMgr"), u = t("../../../scripts/models/InventoryDB"), d = t("../../../scripts/core/ui/mgrs/PopUpMgr"), g = t("../../../scripts/models/ColorVerModel"), m = t("../../../scripts/gameconfigs/CFMgr"), f = cc._decorator, y = f.ccclass, v = (f.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabMap = {
bd: "delegateBundle",
prefab: "prefabs/delegateCompleteUI"
};
e.butlerSpine = null;
e.awardBtn = null;
e.praiseTime = null;
e.content = null;
e.butlerItem = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.butlerSpine = this.getPathByNode("bg/icon");
this.praiseTime = this.getPathByNode("bg/praiseLabel");
this.awardBtn = this.getPathByNode("bg/button3");
this.addButtonListen(this.awardBtn, this, this.onAwardBtn);
this.content = this.getPathByNode("bg/scrollowView/view/content");
this.butlerItem = this.getPathByNode("bg/scrollowView/view/item");
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(c.EvName.UPDATE_DELEGATE_DATA, this.updateData, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(c.EvName.UPDATE_DELEGATE_DATA, this.updateData, this);
};
e.prototype.start = function() {
this.data = l.DelegateModel.taskArr;
var t, e = l.DelegateModel.helperId, o = g.ColorVerModel.colorState, i = m.getItem(e, "helper");
t = o ? "uiSpine/blackRes/helper_" + e : "uiSpine/colorRes/helper_" + e;
var s = cc.assetManager.getBundle("delegateBundle");
this.setSkeletonData(this.butlerSpine, "resource/" + t, "finish", .7 * i.size_scene * p.DelegateMgr.uiScaleParam, 0, null, !0, !0, s);
this.showTaskArr();
var n = Math.round((l.DelegateModel.dispatchEndTime - l.DelegateModel.dispatchTime) / 1e3), r = h.getText("6000359").replace(/\[1\]/, u.InventoryDB.getDayDurationTime(n));
this.praiseTime.getComponent(cc.Label).string = r;
};
e.prototype.updateData = function() {
p.DelegateMgr.isAward = !0;
p.DelegateMgr.backHomeSetState();
p.DelegateMgr.butlerState = p.ButlerState.IDLE;
p.DelegateMgr.targetNpc = null;
p.DelegateMgr.endDelegate(!0);
r.MessageCenter.dispatch(c.EvName.REFRESH_DISPATCH_BUTTON, !1);
r.MessageCenter.dispatch(c.EvName.ADD_BUTLER_NPC_TO_SCENE);
d.PopUpMgr.removePopUp(this.node);
};
e.prototype.onAwardBtn = function() {
l.DelegateModel.reqButlerAward();
};
e.prototype.showTaskArr = function() {
this.butlerItem.removeFromParent(!1);
for (var t = 0, e = l.DelegateModel.noticeNum, o = 0; o < this.data.length; o++) {
var i = cc.instantiate(this.butlerItem);
this.content.addChild(i);
var s = this.checkText(this.data[o][0]);
i.getChildByName("taskName").getComponent(cc.Label).string = h.getText(s);
t = 5 == this.data[o][0] ? 1 : 4 == this.data[o][0] ? e : 10;
i.getChildByName("taskNum").getComponent(cc.Label).string = (this.data[o][1] * t).toString();
}
};
e.prototype.checkText = function(t) {
return 1 == t ? "6000326" : 2 == t ? "6000328" : 3 == t ? "6000327" : 4 == t ? "6000325" : 5 == t ? "6016248" : void 0;
};
return n([ y ], e);
}(a.UIComponent));
o.delegateCompleteUI = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/ColorVerModel": void 0,
"../../../scripts/models/InventoryDB": void 0,
"../../../scripts/utils/EvName": void 0,
"../../mgrs3/DelegateMgr": "DelegateMgr",
"../../model3/DelegateModel": "DelegateModel"
} ],