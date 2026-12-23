PassCardUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c29928741pCxLHlglZ3SQkG", "PassCardUI");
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
o.PassCardUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/models/HalloweenModel"), c = t("../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../scripts/utils/EvName"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/gameconfigs/LangMgr"), d = t("../../../scripts/mgrs/TimeMgr"), u = t("../../../scripts/models/InventoryDB"), g = t("../../../scripts/gui/uicomponents/Alert"), f = cc._decorator, m = f.ccclass, v = f.property, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.updateNode = null;
e.itemTemplate = null;
e.scrollView = null;
e.letterNum = null;
e.goldNum = null;
e.timeTxt = null;
e.updateText = null;
e.labelList = [];
e.content = null;
e.prefabName = "storeUI/PassCardUI";
e.dataArr = [];
e.data = null;
e.itemList = [];
e.endTime = null;
e.curRecruitValue = 0;
e.idx = 0;
e.doLoad = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.content = this.scrollView.content;
this.itemTemplate.removeFromParent(!1);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemTemplate.destroy();
};
e.prototype.start = function() {
this.endTime = this.data.etime;
this.curRecruitValue = a.HalloweenModel.cardState;
this.letterNum.string = this.data.passCard.n;
this.goldNum.string = String(c.RoleBaseInfo.gold);
this.showInviteActionUI(this.data.passObj);
a.HalloweenModel.cardState < a.HalloweenModel.goldAy.length ? cc.tween(this.updateNode).repeatForever(cc.tween().by(.5, {
y: 10
}).by(.5, {
y: -10
})).start() : this.updateNode.active = !1;
this.showRecruitUI(this.curRecruitValue);
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(l.EvName.PAY_GOLD_INVITE, this.onPayGoldEvent, this);
r.MessageCenter.on(l.EvName.UPDATE_SCORE_EVENT, this.onUpdateScoreData, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(l.EvName.PAY_GOLD_INVITE, this.onPayGoldEvent, this);
r.MessageCenter.off(l.EvName.UPDATE_SCORE_EVENT, this.onUpdateScoreData, this);
};
e.prototype.showRecruitUI = function(t) {
var e = [ "", h.getText("4107"), h.getText("4108"), h.getText("4109"), h.getText("4110"), "" ];
this.labelList[0].string = e[t - 1];
this.labelList[1].string = e[t];
this.labelList[2].string = e[t + 1];
this.setSelectBtnColors(t);
for (var o = 0; o < this.itemList.length; o++) this.itemList[o].setRewardTxtState(t);
};
e.prototype.setSelectBtnColors = function(t) {
var e = [ cc.color(12, 157, 75), cc.color(11, 108, 184), cc.color(100, 33, 136), cc.color(238, 125, 90) ];
if (1 == t) {
this.labelList[1].node.color = e[0];
this.labelList[2].node.color = e[1];
} else if (2 == t) {
this.labelList[0].node.color = e[0];
this.labelList[1].node.color = e[1];
this.labelList[2].node.color = e[2];
} else if (3 == t) {
this.labelList[0].node.color = e[1];
this.labelList[1].node.color = e[2];
this.labelList[2].node.color = e[3];
} else if (4 == t) {
this.labelList[0].node.color = e[2];
this.labelList[1].node.color = e[3];
}
var o = this.curRecruitValue;
this.curRecruitValue == a.HalloweenModel.cardState && (o = this.curRecruitValue + 1);
this.setUpdateTextColor(o);
};
e.prototype.setUpdateTextColor = function(t) {
var e = [ cc.color(12, 157, 75), cc.color(12, 157, 75), cc.color(11, 108, 184), cc.color(100, 33, 136), cc.color(238, 125, 90) ];
if (t <= 4 && this.updateText) {
this.updateText.string = h.getText(3781);
this.updateText.node.color = e[t];
}
};
e.prototype.showInviteActionUI = function(t) {
this.content.removeAllChildren();
this.dataArr = [];
for (var e in t) this.dataArr.push(t[e]);
this.idx = 0;
this.doLoad = !0;
};
e.prototype.onLoadFinish = function() {
for (var t = 0, e = a.HalloweenModel.paperNum, o = a.HalloweenModel.award, i = a.HalloweenModel.cardState, s = 0; s < this.dataArr.length && !(e < this.dataArr[s][1]); s++) {
t = s;
if (o.hasOwnProperty(this.dataArr[s][0])) {
if (o[this.dataArr[s][0]] < i) break;
} else if (e > this.dataArr[s][1]) break;
}
var n = this.content.children[t], r = n.getPosition();
this.content.y = -r.y - n.height * (1 - n.anchorY);
};
e.prototype.update = function() {
if (this.doLoad) {
var t = cc.instantiate(this.itemTemplate);
this.content.addChild(t);
var e = t.getComponent("InviteCellRender");
this.itemList.push(e);
e.setData(this.dataArr[this.idx], this.curRecruitValue, this.scrollView);
this.idx++;
this.doLoad = this.idx < this.dataArr.length;
this.doLoad || this.onLoadFinish();
}
var o = this.endTime;
if (0 != o) {
var i = d.TimeMgr.getSTimestamp();
o - i >= 1e3 && (this.timeTxt.string = h.getText(3783) + u.InventoryDB.getDayDurationTime(.001 * (o - i)));
}
};
e.prototype.onBtnSelectCallBack = function(t, e) {
if (0 == parseInt(e)) {
if (this.curRecruitValue <= a.HalloweenModel.cardState) return;
if (this.curRecruitValue > 1) {
this.curRecruitValue -= 1;
this.showRecruitUI(this.curRecruitValue);
}
} else if (1 == parseInt(e)) {
if (this.curRecruitValue >= 4) return;
this.curRecruitValue += 1;
this.showRecruitUI(this.curRecruitValue);
}
};
e.prototype.onPayGoldEvent = function() {
this.goldNum.string = String(c.RoleBaseInfo.gold);
this.curRecruitValue = a.HalloweenModel.cardState;
a.HalloweenModel.cardState >= a.HalloweenModel.goldAy.length && this.updateNode.active && (this.updateNode.active = !1);
this.showRecruitUI(this.curRecruitValue);
r.MessageCenter.dispatch(l.EvName.REFRESH_CHARGE_SHOP_GOLD);
};
e.prototype.onUpdateScoreData = function() {
this.letterNum.string = String(a.HalloweenModel.paperNum);
this.goldNum.string = String(c.RoleBaseInfo.gold);
for (var t = 0; t < this.itemList.length; t++) this.itemList[t].setRewardTxtState(this.curRecruitValue);
};
e.prototype.onBuyScoreCallBack = function() {
a.HalloweenModel.reqCanBuyScore();
};
e.prototype.onInviteEvent = function() {
var t = a.HalloweenModel.cardState;
if (t != a.HalloweenModel.goldAy.length) {
var e = this.curRecruitValue;
this.curRecruitValue == t && (e = this.curRecruitValue + 1);
var o = [ "", h.getText("4107"), h.getText("4108"), h.getText("4109"), h.getText("4110"), "" ], i = a.HalloweenModel.costGoldNum(e), s = h.getText(3793).replace(/\[1\]/, i);
s = s.replace(/\[2\]/, o[e]);
g.default.show(s, [ {
flag: 0,
name: h.getText("3794")
}, {
flag: 1,
name: h.getText("333")
} ], function(t) {
0 == t && a.HalloweenModel.reqUpGradeCard(e);
}, "", !1);
}
};
e.prototype.onTipBtn = function() {
g.default.show(h.getText(3797));
};
n([ v(cc.Node) ], e.prototype, "updateNode", void 0);
n([ v(cc.Node) ], e.prototype, "itemTemplate", void 0);
n([ v(cc.ScrollView) ], e.prototype, "scrollView", void 0);
n([ v(cc.Label) ], e.prototype, "letterNum", void 0);
n([ v(cc.Label) ], e.prototype, "goldNum", void 0);
n([ v(cc.Label) ], e.prototype, "timeTxt", void 0);
n([ v(cc.Label) ], e.prototype, "updateText", void 0);
n([ v([ cc.Label ]) ], e.prototype, "labelList", void 0);
return n([ m ], e);
}(p.UIComponent);
o.PassCardUI = y;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/HalloweenModel": void 0,
"../../../scripts/models/InventoryDB": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],