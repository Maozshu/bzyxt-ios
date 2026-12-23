SwordsManUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ee326mZIqVMH6XiCGMWSS+V", "SwordsManUI");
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
o.SwordsManUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gui/uicomponents/Alert"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/core/events/MessageCenter"), l = t("../../../../scripts/utils/EvName"), h = t("../../../model3/SwordsManModel"), u = t("../../../../scripts/mgrs/TimeMgr"), d = t("../../../../scripts/models/RumorModel"), g = cc._decorator, m = g.ccclass, f = (g.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/SwordsManUI";
e.content = null;
e.itemTemplate = null;
e.timeLabel = null;
e.endTime = 0;
e.nodeMap = {};
e.itemTemplate1 = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.content = this.getPathByNode("scrollview/view/content");
this.itemTemplate = this.getPathByNode("itembg1");
this.itemTemplate1 = this.getPathByNode("itembg2");
var e = this.getPathByNode("TipBtn");
this.addButtonListen(e, this, this.onClickTip);
this.timeLabel = this.getPathByNode("timeLabel");
};
e.prototype.start = function() {
this.content.removeAllChildren();
h.SwordsManModel.reqGetBookData();
};
e.prototype.update = function() {
if (0 != this.endTime) {
var t = u.TimeMgr.getSTimestamp();
if (this.endTime > t) {
var e = this.endTime - t;
this.timeLabel.active = !0;
this.timeLabel.getComponent(cc.Label).string = c.getText("6002725").replace(/\[1\]/, d.RumorModel.showSecond2DayTime(e / 1e3));
} else {
this.timeLabel.active = !0;
this.timeLabel.getComponent(cc.Label).string = c.getText("6003145");
}
}
};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(l.EvName.SWORSMAN_SHOW_DATA, this.onSworsManShowCallBack, this);
p.MessageCenter.on(l.EvName.UPDATE_SWORS_DATA_EVENT, this.onUpdateShowCallBack, this);
p.MessageCenter.on(l.EvName.AWARD_SWORS_DATA_EVENT, this.onRewardCallBack, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(l.EvName.SWORSMAN_SHOW_DATA, this.onSworsManShowCallBack, this);
p.MessageCenter.off(l.EvName.UPDATE_SWORS_DATA_EVENT, this.onUpdateShowCallBack, this);
p.MessageCenter.off(l.EvName.AWARD_SWORS_DATA_EVENT, this.onRewardCallBack, this);
};
e.prototype.onSworsManShowCallBack = function(t, e) {
var o = e.giftData;
this.endTime = e.time;
for (var i in o) {
var s = null;
(s = this.checkRewadState(o[i]) ? cc.instantiate(this.itemTemplate) : cc.instantiate(this.itemTemplate1)).active = !0;
var n = s.addComponent("SwordsRender");
n.setData(o[i], Number(i));
this.content.addChild(s);
this.nodeMap[Number(i)] = n;
}
};
e.prototype.checkRewadState = function(t) {
void 0 === t && (t = []);
for (var e = !1, o = 7; o < 11; o++) if (t[o].length > 0) {
e = !0;
break;
}
return e;
};
e.prototype.onUpdateShowCallBack = function(t, e) {
var o = e.id;
this.nodeMap[o].buyStateFunc(e);
};
e.prototype.onRewardCallBack = function(t, e) {
var o = e.id;
this.nodeMap[o].updateBtnState(e);
};
e.prototype.onClickTip = function() {
a.default.show(c.getText("6002724"));
};
return n([ m ], e);
}(r.UIComponent));
o.SwordsManUI = f;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/SwordsManModel": "SwordsManModel"
} ],