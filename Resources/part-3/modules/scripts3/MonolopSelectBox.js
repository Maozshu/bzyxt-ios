MonolopSelectBox: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d55ba6KgyxIA7YUTUPVkj8D", "MonolopSelectBox");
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
o.MonolopSelectBox = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/gui/uicomponents/Alert"), l = t("../../../model3/MonopoModel"), h = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../../../scripts/mgrs/BundleMgr"), d = t("../../../../scripts/utils/EvName"), g = t("../../../../scripts/core/events/MessageCenter"), m = cc._decorator.ccclass, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabMap = {
bd: "monolopBundle",
prefab: "monopoly/MonolopSelectBox"
};
e.rewardicon = [];
e.itemNameAy = [];
e.btnTxt = [];
e.objData = {};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = this.getPathByNode("bg/closeBtn");
this.addButtonListen(e, this, this.onCloseEvent);
for (var o = 0; o < 3; o++) {
var i = this.getPathByNode("bg/itemnode" + o.toString() + "/icon" + o.toString()), s = this.getPathByNode("bg/itemnode" + o.toString() + "/Label" + o.toString()).getComponent(cc.Label), n = this.getPathByNode("bg/itemnode" + o.toString() + "/Button" + o.toString() + "/Background/Label").getComponent(cc.Label), r = this.getPathByNode("bg/itemnode" + o.toString() + "/Button" + o.toString());
this.addButtonListen(r, this, this.onSelectCallBack, o + 1);
this.rewardicon.push(i);
this.itemNameAy.push(s);
this.btnTxt.push(n);
}
};
e.prototype.start = function() {
for (var t = 0; t < 3; t++) {
var e = r.getItem(this.objData[t + 1].itemId, "item");
this.itemNameAy[t].string = c.getText(e.Name) + "x" + this.objData[t + 1].num;
this.setSpriteFrameName(this.rewardicon[t], "dafuweng/dice_ui", "dice_box" + this.objData[t + 1].id, null, u.default.monolopBundle);
}
this.setSelectBtnState();
};
e.prototype.setSelectBtnState = function() {
for (var t = 0; t < 3; t++) this.objData[t + 1].state ? this.btnTxt[t].string = c.getText(1021) : this.btnTxt[t].string = this.checkState() ? "20" + c.getText(506) : c.getText(4765);
};
e.prototype.checkState = function() {
for (var t in this.objData) if (this.objData[t].state) return !0;
return !1;
};
e.prototype.setData = function(t) {
this.objData = t;
};
e.prototype.addEventListeners = function() {
g.MessageCenter.on(d.EvName.BUY_RANDOM_ITEM_EVENT, this.onItemCallBack, this);
};
e.prototype.removeEventListeners = function() {
g.MessageCenter.off(d.EvName.BUY_RANDOM_ITEM_EVENT, this.onItemCallBack, this);
};
e.prototype.onItemCallBack = function(t, e) {
this.objData = e;
this.setSelectBtnState();
};
e.prototype.onCloseEvent = function() {
l.MonopoModel.isMoveState = !1;
g.MessageCenter.dispatch(d.EvName.CLOSE_SCROLL_MOVE, !1);
h.PopUpMgr.removePopUp(this.node);
l.MonopoModel.reqCandyData();
};
e.prototype.onSelectCallBack = function(t) {
var e = t.node.tag1, o = this.objData[e].itemId, i = this.objData[e].num.toString();
if (0 == this.objData[e].state) {
var s = r.getItem(o, "item"), n = c.getText(4768).replace(/\[1\]/, c.getText(s.Name) + "x" + i.toString());
this.checkState() ? p.default.show(n, [ {
flag: 0,
name: c.getText("332")
}, {
flag: 1,
name: c.getText("333")
} ], function(t) {
0 == t && l.MonopoModel.reqChooseBoxItem(e);
}) : l.MonopoModel.reqChooseBoxItem(e);
}
};
return n([ m ], e);
}(a.UIComponent);
o.MonolopSelectBox = f;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/MonopoModel": "MonopoModel"
} ],