NewYear23: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ef379jRAE9E+Y38evPzm78X", "NewYear23");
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
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../scripts/mgrs/BundleMgr"), l = t("../../../../scripts/mgrs/LayerMgr"), h = t("../../../../scripts/models/ActiveModel"), u = t("../../../../scripts/net/HttpConst"), d = t("../../../../scripts/gameconfigs/CFMgr"), g = t("../../../../scripts/gameconfigs/LangMgr"), m = t("../../../../scripts/gameconfigs/AppData"), f = t("../../../../scripts/models/StoreModel"), y = t("../../../../scripts/utils/EvName"), v = t("../../../../scripts/mgrs/StoryDialogMgr"), _ = t("../../../model3/FireModel"), M = t("../../../../scripts/models/RumorModel"), C = t("../../../../scripts/mgrs/TimeMgr"), I = t("../../../../scripts/gui/uicomponents/Alert"), b = cc._decorator, N = b.ccclass, T = (b.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.items7 = [];
e.items4 = [];
e.countDowns = [];
e.more = null;
e.accBtn = null;
e.accTitle = null;
e.accLabel = null;
e.tip = 0;
e.sevenArr = [];
e.acc = 0;
e.accState = 0;
e.endT = 0;
e.prefabName = "activeUI/NewYear23";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = this.getPathByNode("TipBtn");
this.addButtonListen(e, this, this.onTipBtn);
this.init7DaysIcons();
this.initAccIcons();
this.accBtn = this.getPathByNode("scrollview/view/content/active_3/btn");
this.addButtonListen(this.accBtn, this, this.onClickAccBtn);
this.accTitle = this.getPathByNode("scrollview/view/content/active_3/btn/title").getComponent(cc.Label);
this.accLabel = this.getPathByNode("scrollview/view/content/active_3/title").getComponent(cc.Label);
var o = cc.view.getVisibleSize(), i = o.width / 720;
i > 1 && (i = 1);
var s = o.height / 1280;
s > 1 && (s = 1);
var n = this.getPathByNode("scrollview/view/content/active_1");
this.addButtonListen(n, this, this.onTouchBanner, 0);
n.setScale(i, s);
(n = this.getPathByNode("scrollview/view/content/active_2")).setScale(i, s);
var r = cc.assetManager.getBundle("active"), a = this.getPathByNode("scrollview/view/content/active_1/img"), c = this.getPathByNode("scrollview/view/content/active_2/img");
this.setSpriteFrame(a, "springfestival/bailian" + ("tw" == m.lang ? "_tw" : ""), !0, null, r);
this.setSpriteFrame(c, "springfestival/yanhuohesui" + ("tw" == m.lang ? "_tw" : ""), !0, null, r);
this.addButtonListen(n, this, this.onTouchBanner, 1);
this.countDowns.push(this.getPathByNode("scrollview/view/content/active_1/countDown").getComponent(cc.Label));
this.countDowns.push(this.getPathByNode("scrollview/view/content/active_3/countDown").getComponent(cc.Label));
this.more = this.getPathByNode("more");
this.getPathByNode("scrollview").on("scrolling", this.onScrollingEvent, this);
};
e.prototype.onScrollingEvent = function(t) {
var e = t.content;
this.more.active = e.y + e.parent.height < e.height;
};
e.prototype.setData = function(t) {
this.tip = t.tips;
};
e.prototype.init7DaysIcons = function() {
for (var t = this.getPathByNode("scrollview/view/content/active_0/frame/scrollview/view/content"), e = this.getPathByNode("Item"), o = [ 9228, 9229, 9230, 6000153, 6000154, 6000155, 6000156 ], i = 0; i < 7; i++) {
var s = cc.instantiate(e);
t.addChild(s);
s.active = !1;
this.items7.push(s);
this.addButtonListen(s, this, this.onClick7DayItem, i);
s.getChildByName("str_0").getComponent(cc.Label).string = g.getText(o[i]);
s.getChildByName("str_1").getComponent(cc.Label).string = "";
}
};
e.prototype.initAccIcons = function() {
for (var t = d.getItem(2, "constant_reward").reward.split("|"), e = 0; e < t.length; e++) {
var o = t[e].split(","), i = this.getPathByNode("scrollview/view/content/active_3/frame/Item_" + e);
this.addButtonListen(i, this, this.onClickAccItem, e);
i.active = !0;
var s = i.getChildByName("Icon"), n = cc.assetManager.getBundle("store");
this.setSpriteFrameName(s, "precious", "precious" + o[0], null, n);
i.getChildByName("Amount").getComponent(cc.Label).string = o[1];
this.items4.push(i);
}
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(u.HttpConst.GET_SPRING_SEVEN_DAY_DATA, this.onGetSpringData, this);
r.MessageCenter.on(u.HttpConst.SPRING_SEVEN_DAYS_AWARDS, this.onGetSevenDaysAwards, this);
r.MessageCenter.on(u.HttpConst.RECEIVE_SPRING_ACC_REWARD, this.onReceiveSpringAccReward, this);
r.MessageCenter.on(y.EvName.CLOSE_STORE, this.onCloseStore, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(u.HttpConst.GET_SPRING_SEVEN_DAY_DATA, this.onGetSpringData, this);
r.MessageCenter.off(u.HttpConst.SPRING_SEVEN_DAYS_AWARDS, this.onGetSevenDaysAwards, this);
r.MessageCenter.off(u.HttpConst.RECEIVE_SPRING_ACC_REWARD, this.onReceiveSpringAccReward, this);
r.MessageCenter.off(y.EvName.CLOSE_STORE, this.onCloseStore, this);
};
e.prototype.start = function() {
h.ActiveModel.reqGetSpringData();
};
e.prototype.update = function() {
var t = Math.max(this.endT - C.TimeMgr.getSTimestamp(), 0), e = g.getText(6000296), o = M.RumorModel.showSecond2DayTime(t / 1e3);
e = e.replace(/\[1\]/, o);
this.countDowns[0].string = e;
this.countDowns[1].string = e;
};
e.prototype.showItemDetails = function(t, e) {
var o = d.getItem(t, "item");
p.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(t, i) {
var s = cc.instantiate(i);
s.getComponent("CheckItem").showDetail(o, e);
a.PopUpMgr.addPopUp(s, l.LayerMgr.popUpLayer, 1, !0);
});
};
e.prototype.onGetSpringData = function(t, e) {
if (1 == e.eRet) {
this.sevenArr = e.sevendayArr;
for (var o = 0; o < this.items7.length; o++) this.set7DayState(o, this.sevenArr[o]);
var i = C.TimeMgr.getSTimestamp();
this.endT = e.endTime;
this.acc = e.accRecharge;
this.accState = e.accRechargeState;
var s = d.getConstByID(436);
this.accLabel.string = g.getText(6000492).replace(/\[1\]/g, s).replace(/\[2\]/, this.acc);
var n = g.getText(289);
1 == this.accState ? n = g.getText(593) : 2 == this.accState && (n = g.getText(791));
this.accTitle.string = n;
var r = !1;
1 == this.accState ? r = !0 : i < this.endT && 2 != this.accState && (r = !0);
this.accBtn.getComponent(cc.Button).interactable = r;
}
};
e.prototype.set7DayState = function(t, e) {
var o = this.items7[t], i = g.getText(593);
2 == e ? i = g.getText(791) : 1 != e && (i = g.getText(8814).replace(/\[1\]/, t + 1));
var s = o.getChildByName("str_1");
s.getComponent(cc.Label).string = i;
s.color = 2 == e ? cc.color(150, 150, 150, 255) : cc.color(0, 0, 0, 255);
var n = d.getItem(t + 1, "active_signup").reward1.split(","), r = o.getChildByName("Icon"), a = cc.assetManager.getBundle("store");
this.setSpriteFrameName(r, "precious", "precious" + n[0], null, a);
o.getChildByName("Amount").getComponent(cc.Label).string = n[1];
o.getChildByName("mark").active = 1 == e;
o.active = !0;
};
e.prototype.onGetSevenDaysAwards = function(t, e) {
if (1 == e.eRet) {
v.default.addShowRewardUI1(e.rewardArray, 0, {});
this.sevenArr = e.sevenDaysArr;
for (var o = 0; o < this.items7.length; o++) this.set7DayState(o, this.sevenArr[o]);
}
};
e.prototype.onReceiveSpringAccReward = function(t, e) {
if (1 == e.eRet) {
v.default.addShowRewardUI1(e.rewardArray, 0, {});
this.accState = 2;
this.accBtn.getComponent(cc.Button).interactable = !1;
var o = d.getConstByID(436);
this.accLabel.string = g.getText(6000492).replace(/\[1\]/g, o).replace(/\[2\]/, this.acc);
this.accTitle.string = g.getText(791);
}
};
e.prototype.onCloseStore = function() {
h.ActiveModel.reqGetSpringData();
};
e.prototype.onClick7DayItem = function(t) {
var e = t.node.tag1;
if (1 == this.sevenArr[e]) h.ActiveModel.reqSevenDaysAwards(e); else {
var o = d.getItem(e + 1, "active_signup").reward1.split(","), i = t.node.getChildByName("Icon").getComponent(cc.Sprite).spriteFrame;
this.showItemDetails(o[0], i);
}
};
e.prototype.onClickAccItem = function(t) {
var e = t.node.tag1, o = d.getItem(2, "constant_reward").reward.split("|")[e].split(","), i = t.node.getChildByName("Icon").getComponent(cc.Sprite).spriteFrame;
this.showItemDetails(o[0], i);
};
e.prototype.onTipBtn = function() {
this.tip > 0 && I.default.show(g.getText(this.tip));
};
e.prototype.onClickAccBtn = function() {
var t = C.TimeMgr.getSTimestamp();
if (1 == this.accState) h.ActiveModel.reqSpringAccReward(); else if (t > this.endT) {
I.default.show(g.getText(1014));
this.accBtn.getComponent(cc.Button).interactable = !1;
} else 0 == this.accState && f.StoreModel.reqStoreList({
type: 2,
back: 1
});
};
e.prototype.onTouchBanner = function(t) {
0 == t.node.tag1 ? C.TimeMgr.getSTimestamp() > this.endT ? I.default.show(g.getText(1093)) : h.ActiveModel.reqGetFurnaceData() : _.FireModel.getCelebrateData();
};
return n([ N ], e);
}(c.UIComponent));
o.default = T;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/AppData": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/ActiveModel": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/net/HttpConst": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/FireModel": "FireModel"
} ],