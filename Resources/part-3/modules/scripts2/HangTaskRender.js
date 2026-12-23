HangTaskRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "eb700BTdPxEcpc+qrSCuDaA", "HangTaskRender");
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
o.HangTaskRender = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/EntrustModel"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/mgrs/TimeMgr"), h = t("../../../scripts/gameconfigs/LangMgr"), d = t("../../../scripts/utils/EvName"), u = t("../../../scripts/gui/uicomponents/Alert"), g = cc._decorator, f = g.ccclass, m = (g.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/EntrustOptionUI";
e.beginTimeNum = 0;
e.dataObj = {};
e.startAy = [];
e.sprite_sprite1 = null;
e.sprite_sprite2 = null;
e.sprite_sprite3 = null;
e.selectImage = null;
e.titleTxt = null;
e.needTimeTxt = null;
e.itemTxt = null;
e.checkBoxBtn = null;
e.rewardBtn = null;
e.rewardBtnLabel = null;
e.sprite_button = null;
e.sprite = null;
e.sprite_button4 = null;
e.sprite_button5 = null;
e.sprite_button6 = null;
e.sprite_button7 = null;
e.sprite_button8 = null;
e.tMinute = 0;
e.otherTime = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.beginTimeNum = 0;
this.dataObj = {};
this.startAy = [];
this.sprite_sprite1 = this.getPathByNode("sprite/sprite1");
this.sprite_sprite2 = this.getPathByNode("sprite/sprite2");
this.selectImage = this.getPathByNode("sprite/sprite3");
this.titleTxt = this.getPathByNode("sprite/label0");
this.needTimeTxt = this.getPathByNode("sprite/label3");
this.itemTxt = this.getPathByNode("sprite/label4");
this.checkBoxBtn = this.getPathByNode("sprite/checkBtn");
this.rewardBtn = this.getPathByNode("sprite/button");
this.rewardBtnLabel = this.getPathByNode("sprite/button/Background/Label5");
this.sprite = this.getPathByNode("sprite");
this.sprite_button4 = this.getPathByNode("sprite/button4");
this.sprite_button5 = this.getPathByNode("sprite/button5");
this.sprite_button6 = this.getPathByNode("sprite/button6");
this.sprite_button7 = this.getPathByNode("sprite/button7");
this.sprite_button8 = this.getPathByNode("sprite/button8");
this.sprite_sprite1.active = !1;
this.sprite_sprite2.active = !1;
this.selectImage.active = !1;
this.checkBoxBtn.active = !1;
this.addButtonListen(this.rewardBtn, this, this.onTapReward);
this.checkBoxBtn.on("toggle", this.onCheckBoxCallBack, this);
this.addButtonListen(this.sprite, this, this.onSelectTap);
this.checkBoxBtn.getComponent(cc.Toggle).isChecked = !1;
this.startAy.push(this.sprite_button4.getComponent(cc.Button));
this.startAy.push(this.sprite_button5.getComponent(cc.Button));
this.startAy.push(this.sprite_button6.getComponent(cc.Button));
this.startAy.push(this.sprite_button7.getComponent(cc.Button));
this.startAy.push(this.sprite_button8.getComponent(cc.Button));
};
e.prototype.start = function() {};
e.prototype.update = function() {
if (!this.dataObj.hasOwnProperty("state") || 3 == this.dataObj.state) {
var t = this.beginTimeNum;
if (0 != t) {
var e = p.TimeMgr.getSTimestamp(), o = 1e3 * Math.ceil(this.tMinute), i = e - t;
if (o > i) this.otherTime = o - i; else {
this.rewardBtnLabel.getComponent(cc.Label).string = h.getText(593);
this.dataObj.state = 4;
}
}
}
};
e.prototype.setSelectState = function(t) {
this.selectImage.active = t;
};
e.prototype.showTitleText = function(t) {
var e = "", o = l.getItem(t.type, "entrust_task");
if (1 == o.type) e = h.getText(o.name); else if (2 == o.type || 3 == o.type) {
var i = l.getItem(t.param[0], "npc");
e = h.getText(o.name) + h.getText(i.NpcName);
} else {
var s = l.getItem(t.param[0], "map");
e = h.getText(o.name) + h.getText(s.Name);
}
this.titleTxt.getComponent(cc.Label).string = e;
var n = "";
t.award[0] > 0 && (n = n + h.getText(37) + t.award[0]);
t.award[1] > 0 && (n = n + "   " + h.getText(1 == o.type ? 35 : 36) + t.award[1]);
1 == t.caidan ? n = n + "   " + h.getText(506) + "10" : 2 == t.caidan ? n = n + "(" + h.getText(1594) + ")" : 3 == t.caidan && (n = n + "(" + h.getText(1595) + ")");
this.itemTxt.getComponent(cc.Label).string = n;
var r = 0;
if (1 == t.type) {
var a = l.getItem(1, "entrust_detailed");
r = parseInt(a.time);
} else {
var c = l.getItem(t.lv, "entrust_level");
r = parseInt(c.time);
}
this.tMinute = r;
this.needTimeTxt.getComponent(cc.Label).string = Math.ceil(r / 3600) + h.getText(1574);
};
e.prototype.onSelectTap = function() {
c.MessageCenter.dispatch(d.EvName.SELECT_CHECK_TASK_EVENT, {
data: this.dataObj,
target: this
});
};
e.prototype.onCheckBoxCallBack = function(t) {
var e = {
selectState: t.isChecked ? 1 : 2,
id: this.dataObj.id
};
c.MessageCenter.dispatch(d.EvName.SELECT_CHANGE_EVENT, e);
};
e.prototype.onTapReward = function() {
if (1 == this.dataObj.state) u.default.show(h.getText(1608)); else if (2 == this.dataObj.state) a.EntrustModel.reqDelegateTask(this.dataObj, this); else if (3 == this.dataObj.state) {
var t = Math.ceil(this.otherTime / 6e4);
if (this.otherTime > 0) {
var e = l.getTable("entrust_detailed")[1], o = h.getText(1581).replace(/\[1\]/, Math.ceil(e.price * t)), i = this;
u.default.show(o, [ {
flag: 0,
name: h.getText("332")
}, {
flag: 1,
name: h.getText("333")
} ], function(t) {
0 == t && a.EntrustModel.reqQuickFinishTask(i.dataObj.id, i);
});
}
} else 4 == this.dataObj.state && a.EntrustModel.reqGetDelegateReward(this.dataObj.id, this);
};
e.prototype.successReward = function() {
this.dataObj.state = 5;
this.rewardBtnLabel.getComponent(cc.Label).string = h.getText(791);
this.sprite_sprite1.active = !0;
};
e.prototype.startEntrustEvent = function(t) {
this.dataObj.state = 3;
this.beginTimeNum = t;
this.checkBoxBtn.active = !1;
this.rewardBtnLabel.getComponent(cc.Label).string = h.getText(1580);
};
e.prototype.addSpeedEvent = function(t) {
this.dataObj.state = 4;
this.rewardBtnLabel.getComponent(cc.Label).string = h.getText(593);
var e = this.itemTxt.getComponent(cc.Label).string;
1 == t ? e = e + "   " + h.getText(506) + "10" : 2 == t ? e = e + "(" + h.getText(1594) + ")" : 3 == t && (e = e + "(" + h.getText(1595) + ")");
this.itemTxt.getComponent(cc.Label).string = e;
};
e.prototype.getItemId = function() {
return this.dataObj.id;
};
e.prototype.setNewBaseData = function(t) {
this.dataObj = t;
t.hasOwnProperty("sTime") && (this.beginTimeNum = t.sTime);
this.tMinute = 0;
this.otherTime = 0;
this.showBaseInfo(this.dataObj);
};
e.prototype.showBaseInfo = function(t) {
this.rewardBtnLabel.getComponent(cc.Label).string = h.getText([ 0, 1576, 1582, 1580, 593, 791 ][t.state]);
if (5 == t.state) {
this.rewardBtn.getComponent(cc.Button).interactable = !1;
this.sprite_sprite1.active = !0;
}
for (var e = t.lv, o = 0; o < 5; o++) o < e && (this.startAy[o].interactable = !1);
this.needTimeTxt.active = !0;
this.showTitleText(t);
1 == t.state || 2 == t.state ? this.checkBoxBtn.active = !0 : this.checkBoxBtn.active = !1;
1 == t.type && (this.checkBoxBtn.active = !1);
};
e.prototype.getCurState = function() {
return this.dataObj.state;
};
e.prototype.getBeginTime = function() {
return this.beginTimeNum;
};
e.prototype.getNeedTime = function() {
return 1e3 * this.tMinute;
};
return n([ f ], e);
}(r.UIComponent));
o.HangTaskRender = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/EntrustModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],