RandomWashingUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9f1692QgfBGWrlzMrqMgA3P", "RandomWashingUI");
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
o.RandomWashingUI = void 0;
var r = t("../../../scripts/gui/uicomponents/Alert"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/models/MarryModel"), h = t("../../../scripts/models/WashModel"), d = t("../../../scripts/core/events/MessageCenter"), u = t("../../../scripts/utils/EvName"), g = t("../../../scripts/core/ui/mgrs/PopUpMgr"), f = t("../../../scripts/mgrs/LayerMgr"), m = t("../../../scripts/mgrs/BundleMgr"), v = cc._decorator, y = v.ccclass, I = (v.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/RandomWashingUI";
e.xiSuiBtn = null;
e.tips = null;
e.titleLabel = null;
e.labelArr = [];
e.isFirstUse = !1;
e.addtionNum = 0;
e.wifeLvMax = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.xiSuiBtn = this.getPathByNode("Bg/button");
this.addButtonListen(this.xiSuiBtn, this, this.onXiSuiBtn);
this.tips = this.getPathByNode("Bg/tips");
this.addButtonListen(this.tips, this, this.onTipsBtn);
this.titleLabel = this.getPathByNode("Bg/title");
for (var e = 0; e < 4; e++) {
var o = this.getPathByNode("Bg/sprite" + e + "/label2");
o.getComponent(cc.Label).string = p.MarryModel.cycleData[4][e];
this.addtionNum += p.MarryModel.cycleData[4][e];
this.labelArr.push(o);
}
var i = p.MarryModel.cycleData[1].length - 2;
if (Array.isArray(p.MarryModel.cycleData[1][i])) {
var s = p.MarryModel.cycleData[1][i][0];
s > this.wifeLvMax && (this.wifeLvMax = s);
}
if (this.wifeLvMax > 0) {
var n = l.getExProperyData(this.wifeLvMax);
this.addtionNum = n.max;
} else switch (this.addtionNum) {
case 0:
case 1:
case 2:
case 3:
case 4:
this.addtionNum = 5;
break;

case 6:
this.addtionNum = 7;
break;

case 9:
this.addtionNum = 10;
}
};
e.prototype.start = function() {
var t = c.getText(8121);
t = t.replace(/\[1\]/, this.addtionNum);
this.titleLabel.getComponent(cc.Label).string = t;
};
e.prototype.addEventListeners = function() {
d.MessageCenter.on(u.EvName.CHANGE_ADDTION_SUCCESS, this.updateLabel, this);
};
e.prototype.removeEventListeners = function() {
d.MessageCenter.off(u.EvName.CHANGE_ADDTION_SUCCESS, this.updateLabel, this);
};
e.prototype.onXiSuiBtn = function() {
var t = this;
if (this.isFirstUse) this.reqWashProperty(); else {
this.isFirstUse = !0;
var e = c.getText(8122);
e = e.replace(/\[1\]/, 50);
r.default.show(e, [ {
flag: 0,
name: c.getText(332)
}, {
flag: 1,
name: c.getText(333)
} ], function(e) {
0 == e && t.reqWashProperty();
});
}
};
e.prototype.updateLabel = function(t, e) {
for (var o = 0; o < 4; o++) {
this.labelArr[o].getComponent(cc.Label).string = e.attArr[o];
p.MarryModel.cycleData[4][o] = e.attArr[o];
}
};
e.prototype.onTipsBtn = function() {
r.default.show(c.getText(911));
};
e.prototype.reqWashProperty = function() {
for (var t = [], e = 0; e < 4; e++) t.push(p.MarryModel.cycleData[4][e]);
this.checkProperState(t) ? m.default.prefabs.load("comUI/PromptUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
g.PopUpMgr.addPopUp(o, f.LayerMgr.topLayer);
o.addComponent("PromptUI").setData(c.getText(7096), !0, null, function() {
h.WashModel.reqWishAddtion();
});
}) : h.WashModel.reqWishAddtion();
};
e.prototype.checkProperState = function(t) {
var e = !1;
if (0 != this.wifeLvMax) {
for (var o = l.getExProperyData(this.wifeLvMax), i = 0; i < t.length; i++) if (t[i] >= o.max) {
e = !0;
break;
}
} else for (i = 0; i < t.length; i++) if (t[i] >= this.addtionNum) {
e = !0;
break;
}
return e;
};
return n([ y ], e);
}(a.UIComponent));
o.RandomWashingUI = I;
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
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/WashModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],