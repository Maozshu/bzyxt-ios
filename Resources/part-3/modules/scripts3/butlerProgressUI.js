butlerProgressUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e22215pT65NzoaBbd1j2/50", "butlerProgressUI");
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
o.butlerProgressUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/mgrs/TimeMgr"), c = t("../../mgrs3/DelegateMgr"), p = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/gameconfigs/CFMgr"), h = t("../../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../model3/DelegateModel"), d = t("../../../scripts/models/ColorVerModel"), g = t("../../../scripts/models/InventoryDB"), m = cc._decorator, f = m.ccclass, y = (m.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabMap = {
bd: "delegateBundle",
prefab: "prefabs/butlerProgressUI"
};
e.butlerSpine = null;
e.butlerTask = null;
e.butlerTime = null;
e.butlerItem = null;
e.content = null;
e.taskIndex = 0;
e.closeBtn = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.butlerSpine = this.getPathByNode("bg/butlerIcon");
this.butlerTask = this.getPathByNode("bg/butlerTask");
this.butlerTime = this.getPathByNode("bg/butlerTime");
this.content = this.getPathByNode("bg/taskBg/scrollowView/view/content");
this.butlerItem = this.getPathByNode("bg/taskBg/scrollowView/view/item");
this.closeBtn = this.getPathByNode("bg/button3");
this.addButtonListen(this.closeBtn, this, this.onClickClocseBtn);
};
e.prototype.start = function() {
this.data = u.DelegateModel.taskArr;
this.taskIndex = c.DelegateMgr.curTaskIndex;
var t = a.TimeMgr.getSTimestamp();
t >= u.DelegateModel.dispatchEndTime && (this.taskIndex = this.data.length);
var e = (u.DelegateModel.dispatchEndTime - t) / 1e3;
e < 0 && (e = 0);
var o, i = c.DelegateMgr.getCurScene(), s = l.getItem(i, "map");
if (s) {
o = p.getText(s.Name);
this.butlerTask.getComponent(cc.Label).string = p.getText(o);
var n = p.getText("6000296").replace(/\[1\]/, g.InventoryDB.getDayDurationTime(e));
this.butlerTime.getComponent(cc.Label).string = n;
} else {
var r = c.DelegateMgr.getButlerBirthPos();
s = l.getItem(r[0], "map");
o = p.getText(s.Name);
this.butlerTask.getComponent(cc.Label).string = p.getText(o);
this.butlerTime.getComponent(cc.Label).string = p.getText("6000368");
}
var h, m = u.DelegateModel.helperId;
h = d.ColorVerModel.colorState ? "uiSpine/blackRes/helper_" + m : "uiSpine/colorRes/helper_" + m;
var f = l.getItem(m, "helper"), y = cc.assetManager.getBundle("delegateBundle");
this.setSkeletonData(this.butlerSpine, "resource/" + h, "move", .7 * f.size_scene * c.DelegateMgr.uiScaleParam, 0, null, !0, !0, y);
this.showTaskArr();
};
e.prototype.setData = function(t) {
this.data = t;
};
e.prototype.onClickClocseBtn = function() {
h.PopUpMgr.removePopUp(this.node);
};
e.prototype.showTaskArr = function() {
this.butlerItem.removeFromParent(!1);
for (var t = 0, e = u.DelegateModel.noticeNum, o = 0; o < this.data.length; o++) {
var i = cc.instantiate(this.butlerItem);
this.content.addChild(i);
var s = this.checkText(this.data[o][0]);
i.getChildByName("taskName").getComponent(cc.Label).string = p.getText(s);
var n = this.checkState(o);
i.getChildByName("taskState").getComponent(cc.Label).string = p.getText(n);
t = 5 == this.data[o][0] ? 1 : 4 == this.data[o][0] ? e : 10;
i.getChildByName("taskNum").getComponent(cc.Label).string = (this.data[o][1] * t).toString();
}
};
e.prototype.checkText = function(t) {
return 1 == t ? "6000326" : 2 == t ? "6000328" : 3 == t ? "6000327" : 4 == t ? "6000325" : 5 == t ? "6016248" : void 0;
};
e.prototype.checkState = function(t) {
return t > this.taskIndex ? "1435" : t == this.taskIndex ? "6000369" : "6034";
};
return n([ f ], e);
}(r.UIComponent));
o.butlerProgressUI = y;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/ColorVerModel": void 0,
"../../../scripts/models/InventoryDB": void 0,
"../../mgrs3/DelegateMgr": "DelegateMgr",
"../../model3/DelegateModel": "DelegateModel"
} ],