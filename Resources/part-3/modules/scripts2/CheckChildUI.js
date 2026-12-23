CheckChildUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "224de2GaStBlaNcOuZEkH8h", "CheckChildUI");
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
o.CheckChildUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/models/ChildrenModel"), l = t("../../../scripts/gui/uicomponents/Alert"), p = t("../../../scripts/core/events/MessageCenter"), h = t("../../../scripts/gui/uicomponents/UIComponent"), d = t("../../../scripts/utils/EvName"), u = t("../../../scripts/models/MarryModel"), g = t("../../../scripts/mgrs/BundleMgr"), f = t("../../../scripts/core/ui/mgrs/PopUpMgr"), m = t("../../../scripts/mgrs/LayerMgr"), v = cc._decorator.ccclass, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "marrySystem/ChildAttributeUI";
e.labels = [];
e.isFirstUse = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = this.getPathByNode("bg/Sprite1");
this.addButtonListen(e, this, this.onTisp);
for (var o = 0; o < 6; o++) {
var i = this.getPathByNode("bg/Label" + (o + 1));
this.labels.push(i);
}
var s = this.getPathByNode("bg/button");
this.addButtonListen(s, this, this.onFinishCallBack);
this.getPathByNode("bg").on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(d.EvName.CHILD_WASH_SUCCESS_EVENT, this.updateChildData, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(d.EvName.CHILD_WASH_SUCCESS_EVENT, this.updateChildData, this);
};
e.prototype.start = function() {
this.labels[0].getComponent(cc.Label).string = c.ChildrenModel.getChildAttrubiteDes();
var t = r.getConstByID(82);
this.labels[5].getComponent(cc.Label).string = "(" + t + a.getText(506) + ")";
this.updateChildData(null, null);
};
e.prototype.updateChildData = function() {
for (var t = u.MarryModel.childData, e = t.baseArr, o = t.addArr, i = [], s = 1; s < t.playArr.length; s++) i.push(t.playArr[s]);
for (var n = u.MarryModel.cycleData[8], r = [ 41, 42, 44, 43 ], c = 0; c < e.length; c++) this.labels[c + 1].getComponent(cc.Label).string = a.getText(r[c]) + ":" + e[c] + " (+" + n[c] + ") +" + o[c] + " (+" + i[c] + ")";
};
e.prototype.onTisp = function() {
l.default.show(a.getText(2118) + "\n" + a.getText(2119));
};
e.prototype.onFinishCallBack = function() {
var t = this;
if (this.isFirstUse) this.reqWashProperty(); else {
this.isFirstUse = !0;
l.default.show(a.getText(3588), [ {
flag: 0,
name: a.getText(332)
}, {
flag: 1,
name: a.getText(333)
} ], function(e) {
0 == e && t.reqWashProperty();
});
}
};
e.prototype.reqWashProperty = function() {
var t = u.MarryModel.childData.addArr;
this.checkProperState(t) ? g.default.prefabs.load("comUI/PromptUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
f.PopUpMgr.addPopUp(o, m.LayerMgr.topLayer);
o.addComponent("PromptUI").setData(a.getText(7096), !0, null, function() {
c.ChildrenModel.reqChildWash();
});
}) : c.ChildrenModel.reqChildWash();
};
e.prototype.checkProperState = function(t) {
for (var e = !1, o = r.getExProperyData(u.MarryModel.wifeUpdateData.lv), i = 0; i < t.length; i++) if (t[i] >= o.max) {
e = !0;
break;
}
return e;
};
return n([ v ], e);
}(h.UIComponent);
o.CheckChildUI = y;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/ChildrenModel": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],