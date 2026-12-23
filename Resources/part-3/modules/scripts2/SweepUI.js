SweepUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "53cc5xqXxNLxbf1TRp7zH+7", "SweepUI");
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
o.SweepUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/mgrs/GSceneMgr"), h = t("../../../scripts/mgrs/StoryDialogMgr"), d = t("../../../scripts/models/InventoryModel"), u = t("../../../scripts/models/StoreModel"), g = t("../../../scripts/models/TowerModel"), f = t("../../../scripts/models/vos/RoleBaseInfo"), m = t("../../../scripts/gui/uicomponents/Alert"), v = t("../../../scripts/gui/uicomponents/UIComponent"), y = t("../../../scripts/utils/EvName"), I = t("../../../scripts/mgrs/BundleMgr"), b = t("../../../scripts/mgrs/LayerMgr"), C = t("../../../scripts/mgrs/SoundMgr"), _ = t("../../../scripts/utils/MadUtilsTS"), M = t("../../../scripts/mgrs/LoginMgr"), B = t("../../../scripts/models/AdModel"), N = t("../../../scripts/mgrs/UIMgr"), S = t("../../../scripts/models/InventoryDB"), T = cc._decorator.ccclass, L = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "towerUI/SweepUI";
e.bgs = [];
e.label1 = null;
e.startLabel = null;
e.lhNode = null;
e.playerNode = null;
e.box = null;
e.sview = null;
e.content = null;
e.otherNodePrefab = null;
e.eventButton = null;
e.boxPrefab = null;
e.luckNodePrefab = null;
e.boxToggleBtn = null;
e.boxOnesBtn = null;
e.player = null;
e.boxList = {};
e.moveIndex = 0;
e.otherNodes = [];
e.luckNodes = [];
e.isStart = !1;
e.isClick = !0;
e.speed = 32;
e.eventBtnList = {};
e.poss = [];
e.sprite1s = [];
e.sprite2s = [];
e.labels = [];
e.egsBtns = {};
e.bgsPos = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.node.flag = 1;
cc.director.getCollisionManager().enabled = !0;
this.playerNode = this.getPathByNode("player");
this.playerNode.index = 0;
this.playerNode.active = !1;
for (var e = 1; e < 4; e++) {
var o = this.getPathByNode("Bg" + e);
this.bgsPos.push(o.getPosition());
this.bgs.push(o);
for (var i = [], s = [], n = [], r = [], a = 1; a < 5; a++) {
var c = o.getChildByName("pos" + a);
r.push(c);
var l = c.getChildByName("Sprite1");
l.addComponent("OtherNode").setData(a - 1, e - 1);
l.active = !0;
s.push(l);
var p = c.getChildByName("Sprite2");
n.push(p);
var h = p.getChildByName("Label");
i.push(h);
}
this.poss.push(r);
this.sprite1s.push(s);
this.sprite2s.push(n);
this.labels.push(i);
}
this.label1 = this.getPathByNode("UInode/label1");
for (var d = 0; d < 5; d++) {
var u = this.getPathByNode("UInode/button" + (d + 1));
2 == d && (u.active = !f.RoleBaseInfo.isvip);
this.addButtonListen(u, this, this.onClick, d);
4 == d && (this.startLabel = u.getChildByName("label"));
}
this.lhNode = this.getPathByNode("UInode/LhNode");
this.box = this.getPathByNode("UInode/boxBtn");
this.boxToggleBtn = this.getPathByNode("UInode/boxBtn/toggle");
this.addButtonListen(this.boxToggleBtn, this, this.onToggle);
this.boxOnesBtn = this.getPathByNode("UInode/boxBtn/OneButton");
this.addButtonListen(this.boxOnesBtn, this, this.onOnesClick);
this.sview = this.getPathByNode("scrollView");
this.content = this.getPathByNode("scrollView/view/content");
this.otherNodePrefab = this.getPathByNode("OtherNode");
this.luckNodePrefab = this.getPathByNode("luckNode");
this.eventButton = this.getPathByNode("eventButton");
this.boxPrefab = this.getPathByNode("Box");
for (var g = 0; g < 4; g++) {
var m = cc.instantiate(this.otherNodePrefab);
this.node.addChild(m);
this.setSpriteFrame(m, "ui/langhuan/" + this.getRandMonsterPic(), !1);
this.otherNodes.push(m);
}
this.player = this.getPathByNode("player/Player");
this.player.addComponent("TowerPlayer");
M.LoginMgr.isMiniIos(1) && (this.getPathByNode("UInode/button3").active = !1);
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(y.EvName.AD_LOOK_FINISH_EVENT, this.onAdAutoSweepEvent, this);
c.MessageCenter.on(y.EvName.CLOSE_SWEEP_UI_EVENT, this.onCloseEvent, this);
c.MessageCenter.on(y.EvName.FINISH_SWEEP_EVENT, this.onSweepFinishEvent, this);
c.MessageCenter.on(y.EvName.CHEAK_SWEEP_EVENT_EVENT, this.onSweepEventFinishEvent, this);
c.MessageCenter.on(y.EvName.TOWER_SWEEP_UI_SHOW_OTHER_NODE_EVENT, this.towerSweepUIOtherNodeEvent, this);
c.MessageCenter.on(y.EvName.OPEN_SWEEP_BOX_EVENT, this.openBoxEvent, this);
c.MessageCenter.on(y.EvName.BOX_SWEEP_TOGGLE_BTN_EVENT, this.boxToggleBtnEvent, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(y.EvName.AD_LOOK_FINISH_EVENT, this.onAdAutoSweepEvent, this);
c.MessageCenter.off(y.EvName.CLOSE_SWEEP_UI_EVENT, this.onCloseEvent, this);
c.MessageCenter.off(y.EvName.FINISH_SWEEP_EVENT, this.onSweepFinishEvent, this);
c.MessageCenter.off(y.EvName.CHEAK_SWEEP_EVENT_EVENT, this.onSweepEventFinishEvent, this);
c.MessageCenter.off(y.EvName.TOWER_SWEEP_UI_SHOW_OTHER_NODE_EVENT, this.towerSweepUIOtherNodeEvent, this);
c.MessageCenter.off(y.EvName.OPEN_SWEEP_BOX_EVENT, this.openBoxEvent, this);
c.MessageCenter.off(y.EvName.BOX_SWEEP_TOGGLE_BTN_EVENT, this.boxToggleBtnEvent, this);
};
e.prototype.start = function() {
for (var t = cc.view.getVisibleSize(), e = 0; e < 3; e++) this.bgs[e].y = 1280 * e + Math.floor(1280 - t.height) / 2;
this.label1.getComponent(cc.Label).string = a.getText("4581").replace(/\[1\]/, g.TowerModel.maxFloor);
this.scrollScreen();
this.setPosCurFloorNum();
this.showEventDataUI(this.data);
};
e.prototype.setPosCurFloorNum = function() {
var t = g.TowerModel.curFloorNum;
this.bgs[0].getChildByName("ghat").active = t < 2;
var e = this.playerNode.index;
e = 1 == t ? 1 : 2;
for (var o = 0; o < 4; o++) {
this.sprite2s[0][o].active = !1;
this.sprite2s[1][o].active = !1;
this.sprite2s[2][o].active = !1;
}
this.sprite2s[0][e].active = !0;
this.labels[0][e].getComponent(cc.Label).string = g.TowerModel.curFloorNum;
};
e.prototype.showRollRewardUI = function(t) {
for (var e in this.egsBtns) this.egsBtns[e].active = !1;
if (t.hasOwnProperty("qiyus") && t.qiyus.length) this.egsBtns.qiyus ? this.egsBtns.qiyus.active = !0 : this.addEventBtn("lh_8", 1, 0, this.eventButton, "qiyus"); else if (this.egsBtns.qiyus) {
this.egsBtns.qiyus.removeFromParent();
delete this.egsBtns.qiyus;
}
if (t.hasOwnProperty("pandas") && t.pandas.length) if (this.egsBtns.pandas) {
if (this.egsBtns.pandas) {
var o = "";
t.pandas.length > 1 && (o = "x " + t.pandas.length);
this.egsBtns.pandas.getChildByName("Label").getComponent(cc.Label).string = o;
this.egsBtns.pandas.active = !0;
}
} else this.addEventBtn("lh_3", 2, t.pandas.length, this.eventButton, "pandas"); else if (this.egsBtns.pandas) {
this.egsBtns.pandas.removeFromParent();
delete this.egsBtns.pandas;
}
if (t.hasOwnProperty("shopids") && !_.MadUtilsTS.isNullObj(t.shopids)) this.egsBtns.shopids ? this.egsBtns.shopids.active = !0 : this.addEventBtn("lh_1", 3, 0, this.eventButton, "shopids"); else if (this.egsBtns.shopids) {
this.egsBtns.shopids.removeFromParent();
delete this.egsBtns.shopids;
}
if (t.hasOwnProperty("shopidsBook") && t.shopidsBook.length) if (this.egsBtns.shopidsBook) {
if (this.egsBtns.shopidsBook) {
o = "";
t.shopidsBook.length > 1 && (o = "x " + t.shopidsBook.length);
this.egsBtns.shopidsBook.getChildByName("Label").getComponent(cc.Label).string = o;
this.egsBtns.shopidsBook.active = !0;
}
} else this.addEventBtn("lh_2", 4, t.shopidsBook.length, this.eventButton, "shopidsBook"); else if (this.egsBtns.shopidsBook) {
this.egsBtns.shopidsBook.removeFromParent();
delete this.egsBtns.shopidsBook;
}
for (var i = 0; i < t.eggs.length; i++) {
var s = t.eggs[i].eventID, n = r.getItem(s, "lh_event");
if (this.egsBtns[s]) {
this.egsBtns[s].active = !0;
this.changButtonTag(this.egsBtns[s], 5 + i);
} else this.addEventBtn(n.icon, 5 + i, 0, this.eventButton, s);
}
for (var e in this.egsBtns) {
var a = this.egsBtns[e];
if (!a.active) {
a.removeFromParent();
delete this.egsBtns[e];
}
}
this.setEventBtnPos();
};
e.prototype.addEventBtn = function(t, e, o, i, s) {
var n = cc.instantiate(i);
n.active = !0;
this.lhNode.addChild(n);
this.addButtonListen(n, this, this.onOpenEggsCallBack, e);
var r = n.getChildByName("Background");
this.setSpriteFrameName(r, "ui/langhuan/lh", t);
o > 1 && (n.getChildByName("Label").getComponent(cc.Label).string = "x " + o);
this.egsBtns[s] = n;
};
e.prototype.setEventBtnPos = function() {
var t = 0;
for (var e in this.egsBtns) {
this.egsBtns[e].setPosition(cc.v3(50, 60 * -t - 35 * (t - 1)));
t++;
}
};
e.prototype.onAdAutoSweepEvent = function() {
g.TowerModel.reqNewSweepTower(!0, !1);
};
e.prototype.onCloseEvent = function(t, e) {
if (e) ; else {
p.GSceneMgr.mode = 0;
c.MessageCenter.dispatch(y.EvName.UPDATA_MAIN_TITLE);
}
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.onSweepFinishEvent = function(t, e) {
for (var o = 0; o < this.luckNodes.length; o++) this.luckNodes[o].removeFromParent();
this.luckNodes = [];
this.data = e;
this.boxToggleBtn.getChildByName("checkmark").active = !0;
this.boxToggleBtn.getChildByName("Background").active = !1;
this.startLabel.getComponent(cc.Label).string = a.getText(4579);
cc.tween(this.player).sequence(cc.tween().call(this.action1.bind(this)), cc.tween().delay(.5), cc.tween().call(this.action2.bind(this))).start();
};
e.prototype.action1 = function() {
this.isClick = !1;
this.player.getComponent("TowerPlayer").setAnimation("ready_F", !1);
};
e.prototype.action2 = function() {
this.player.getComponent("TowerPlayer").setAnimation("fry_F", !0);
for (var t = 0; t < 4; t++) {
this.sprite2s[0][t].active = !1;
this.sprite2s[1][t].active = !1;
this.sprite2s[2][t].active = !1;
}
this.bgs[0].getChildByName("ghat").active = !1;
this.checkMonster();
};
e.prototype.action14 = function() {
var t = this;
this.isStart = !1;
this.player.getComponent("TowerPlayer").setAnimation("fall_F", !1);
this.startLabel.getComponent(cc.Label).string = a.getText("4578");
this.showRollRewardUI(this.data);
this.delay(.5).then(function() {
_.MadUtilsTS.isNullObj(g.TowerModel.rewardSweepList) || h.default.addShowRewardUI1(g.TowerModel.rewardSweepList, 0, {});
});
this.moveIndex = 0;
this.delay(1).then(function() {
t.boxToggleBtn.getChildByName("checkmark").active = !1;
t.boxToggleBtn.getChildByName("Background").active = !0;
t.clearAllNodes();
t.isClick = !0;
t.boxToggleBtn.getComponent(cc.Button).interactable = !0;
});
};
e.prototype.onSweepEventFinishEvent = function(t, e) {
this.data = e;
this.showRollRewardUI(e);
};
e.prototype.towerSweepUIOtherNodeEvent = function(t, e) {
var o = e.index, i = e.tag;
this.moveIndex += 1;
var s = Math.floor(4 * Math.random()), n = this.otherNodes[s];
n.setPosition(cc.v3(e.x, e.y, 0));
n.active = !0;
var r = this.getRandomX(), a = this.getRandomY();
cc.tween(n).to(.5, {
position: cc.v3(r, a, 0)
}).call(function() {
n.active = !1;
}).start();
this.randomPlayerReward(e);
if (this.moveIndex == g.TowerModel.sweepTotalLv) {
this.action14();
for (var c = 0; c < 4; c++) {
this.sprite2s[0][c].active = !1;
this.sprite2s[1][c].active = !1;
this.sprite2s[2][c].active = !1;
}
this.sprite2s[o][i].active = !0;
this.labels[o][i].getComponent(cc.Label).string = g.TowerModel.curFloorNum;
}
};
e.prototype.openBoxEvent = function(t, e) {
var o = g.TowerModel.getTowerItemNum(e);
if (0 == o) this.opBoxUI(); else for (var i in this.boxList) if (this.boxList.hasOwnProperty(i)) {
var s = this.boxList[i];
if (i == e) {
s.getChildByName("label").getComponent(cc.Label).string = "x" + o;
break;
}
}
};
e.prototype.boxToggleBtnEvent = function(t, e) {
this.boxToggleBtn.getComponent(cc.Button).interactable = e;
};
e.prototype.onClick = function(t) {
var e = this, o = t.node.tag1;
if (0 == o) m.default.show(a.getText(4582)); else if (1 == o) {
if (!this.isClick) return;
m.default.show(a.getText(4589), [ {
name: a.getText("4585"),
flag: 0
}, {
name: a.getText("4635"),
flag: 1
}, {
name: a.getText("4590"),
flag: 2
} ], function(t) {
if (0 == t) g.TowerModel.reqLeaveTower(1); else if (1 == t) g.TowerModel.reqLeaveTower(0); else if (2 == t) {
l.PopUpMgr.removePopUp(e.node);
g.TowerModel.startChanllengeTower();
}
});
} else if (2 == o) m.default.show(a.getText("4584"), [ {
name: a.getText("579"),
flag: 0
}, {
name: a.getText("580"),
flag: 1
} ], function(t) {
0 == t && u.StoreModel.reqStoreList();
}); else if (3 == o) I.default.prefabs.load("home/MainMenuUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("MainMenuUI").setData({
tag: 1,
tag1: 0
});
l.PopUpMgr.addPopUp(o, b.LayerMgr.popUpLayer);
}); else if (4 == o) {
if (!this.isClick) return;
if (g.TowerModel.checkSweepMaxFloor()) {
m.default.show(a.getText(4714));
return;
}
g.TowerModel.isSweepEvent ? m.default.show(a.getText(4674), [ {
name: a.getText("579"),
flag: 0
}, {
name: a.getText("580"),
flag: 1
} ], function(t) {
0 == t && e.startTowerMsg();
}) : this.startTowerMsg();
}
};
e.prototype.onToggle = function() {
if (this.boxToggleBtn.getChildByName("Background").active) {
this.boxToggleBtn.getChildByName("checkmark").active = !0;
this.boxToggleBtn.getChildByName("Background").active = !1;
this.opBoxUI();
} else {
this.boxToggleBtn.getChildByName("checkmark").active = !1;
this.boxToggleBtn.getChildByName("Background").active = !0;
this.clearAllNodes();
}
};
e.prototype.onOnesClick = function() {
var t = g.TowerModel.getSweepBoxList();
S.InventoryDB.langhuanUseUseMulItem(t);
};
e.prototype.onOpenEggsCallBack = function(t) {
var e = t.node.tag1;
switch (e) {
case 0:
break;

case 1:
l.PopUpMgr.removePopUp(this.node);
g.TowerModel.enterQiyuMap();
break;

case 2:
g.TowerModel.enterPanda();
break;

case 3:
g.TowerModel.openSweepShop();
break;

case 4:
g.TowerModel.openSweepBookShop();
break;

default:
g.TowerModel.enterColorEgg(e - 5);
}
};
e.prototype.onOpenCallBack = function(t) {
var e = t.node.tag1, o = r.getItem(e, "item");
d.InventoryModel.useItemFunc(e, o.Effect, 1);
};
e.prototype.opBoxUI = function() {
this.clearAllNodes();
this.boxOnesBtn.active = !0;
for (var t = g.TowerModel.getSweepBoxList(), e = this.box.position.x, o = this.box.position.y, i = 0; i < t.length; i++) {
var s = Math.floor(i / 4), n = i % 4, a = cc.instantiate(this.boxPrefab);
a.active = !0;
var c = e - 100 * (n + 1) - 20, l = o + 90 * s;
a.setPosition(cc.v3(c, l, 0));
a.setSiblingIndex(2);
this.node.addChild(a);
this.addButtonListen(a, this, this.onOpenCallBack, t[i].itemId);
var p = r.getItem(t[i].itemId, "lh_temporary");
this.setSpriteFrameName(a, "ui/langhuan/lhsd", p.icon);
var h = a.getChildByName("label");
t[i].numbers > 1 && (h.getComponent(cc.Label).string = "x" + t[i].numbers);
this.boxList[t[i].itemId] = a;
}
if (!t || 0 == t.length) {
this.boxToggleBtn.getChildByName("checkmark").active = !1;
this.boxToggleBtn.getChildByName("Background").active = !0;
this.boxOnesBtn.active = !1;
}
};
e.prototype.clearAllNodes = function() {
for (var t in this.boxList) this.boxList[t].removeFromParent(!1);
this.boxList = {};
this.boxOnesBtn.active = !1;
};
e.prototype.startTowerMsg = function() {
var t = this;
if (f.RoleBaseInfo.isvip) {
this.boxToggleBtn.getComponent(cc.Button).interactable = !1;
this.clearAllNodes();
g.TowerModel.reqNewSweepTower(!1, !1);
} else B.AdModel.openLhAd ? I.default.prefabs.load("towerUI/MopUpUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
l.PopUpMgr.addPopUp(i, b.LayerMgr.popUpLayer, 1, !0);
i.addComponent("MopUpUI").setData(t);
}) : this.goldMopUp();
};
e.prototype.goldMopUp = function() {
var t = this, e = "", o = g.TowerModel.maxFloor - g.TowerModel.curFloorNum;
if (o >= 10) {
o = 10;
e = a.getText(4586).replace(/\[1\]/, o);
} else e = a.getText(4723).replace(/\[1\]/, g.TowerModel.maxFloor);
m.default.show(e, [ {
name: a.getText("579"),
flag: 0
}, {
name: a.getText("580"),
flag: 1
} ], function(e) {
if (0 == e) {
var o = r.getConstByID(208);
if (f.RoleBaseInfo.gold >= o) {
t.boxToggleBtn.getComponent(cc.Button).interactable = !1;
t.clearAllNodes();
g.TowerModel.reqNewSweepTower(!1, !0);
} else m.default.show(a.getText(3633));
}
});
};
e.prototype.adMopUp = function() {
g.TowerModel.isAD = !0;
if (B.AdModel.showAd(1003)) {
N.uiMgr.showNetworkUI();
this.scheduleOnce(function() {
N.uiMgr.hideNetworkUI();
}, 1);
}
};
e.prototype.scrollScreen = function() {
for (var t = 0; t < 3; t++) for (var e = this.sprite1s[t], o = 0; o < 4; o++) {
var i = e[o];
0 == t && 0 == o && (i.active = !1);
}
this.checkMonsterVisible();
};
e.prototype.getRandMonsterPic = function() {
return "lh00" + Math.floor(1 + 8 * Math.random());
};
e.prototype.checkMonsterVisible = function() {
for (var t = g.TowerModel.curFloorNum, e = 0; e < 4; e++) this.sprite1s[0][e].active = !(1 == t && 0 == e || 2 == t && e <= 1 || t > 2 && e <= 2);
this.playerNode.active = !0;
};
e.prototype.showEventDataUI = function(t) {
this.showRollRewardUI(t);
var e, o = g.TowerModel.curFloorNum;
e = 1 == o ? 0 : 2 == o ? 1 : 2;
var i = cc.view.getVisibleSize();
this.playerNode.setPosition(cc.v3(this.playerNode.position.x, this.poss[0][e].position.y + this.playerNode.height / 2 + (1280 - i.height) / 2));
this.playerNode.index = e;
};
e.prototype.moveBg = function() {
for (var t = cc.view.getVisibleSize(), e = 0; e < 3; e++) if (this.bgs[e].y <= Math.floor(1280 - t.height) / 2 - 1280) {
this.bgs[e].y = 2560 + Math.floor(1280 - t.height) / 2;
this.bgs[e].y -= this.speed;
for (var o = 0; o < 4; o++) {
this.sprite1s[e][o].active = !0;
this.sprite2s[e][o].active = !1;
}
} else this.bgs[e].y -= this.speed;
};
e.prototype.checkMonster = function() {
var t = this;
if (1 == g.TowerModel.beginFloor) {
this.playerNode.index = 2;
var e = cc.view.getVisibleSize();
cc.tween(this.playerNode).to(.5, {
position: cc.v3(this.playerNode.position.x, this.poss[0][this.playerNode.index].position.y + this.playerNode.height / 2 + (1280 - e.height) / 2)
}).call(function() {
t.isStart = !0;
t.isClick = !1;
}).start();
} else {
this.isStart = !0;
this.isClick = !1;
}
};
e.prototype.getRandomX = function() {
var t = [ -200, 800 ];
return t[Math.floor(Math.random() * t.length)];
};
e.prototype.getRandomY = function() {
var t = [ -200, 1320 ];
return t[Math.floor(Math.random() * t.length)];
};
e.prototype.randomPlayerReward = function(t) {
var e = Math.floor(3 * Math.random());
if (0 == e) this.playerAciton3(t); else if (1 == e) {
this.playerAciton(t);
this.playerAciton1(t);
} else if (2 == e) {
this.playerAciton(t);
this.playerAciton1(t);
this.playerAciton2(t);
}
var o = Math.floor(3 * Math.random());
C.SoundMgr.playEffect([ "quan01", "quan02", "quan03" ][o]);
};
e.prototype.playerAciton = function() {
var t = cc.instantiate(this.luckNodePrefab);
t.active = !0;
this.node.addChild(t);
this.setSpriteFrame(t, "ui/langhuan/" + this.randRewardPic(), !0);
t.setSiblingIndex(2);
this.luckNodes.push(t);
t.setScale(cc.v3(1, 1, 1));
t.setPosition(cc.v3(this.playerNode.position.x, this.playerNode.position.y, 0));
var e = cc.tween().bezierTo(.5, cc.v2(this.playerNode.position.x, this.playerNode.position.y), cc.v2(300, 400), cc.v2(this.box.position.x, this.box.position.y)), o = cc.tween().to(.5, {
scale: 1.05
}).by(.5, {
scale: 1
}), i = cc.tween().parallel(e, o), s = cc.tween().call(function() {
t.active = !1;
});
cc.tween(t).sequence(i, s).start();
};
e.prototype.bezierNAction = function(t, e, o) {
for (var i = 0; i < o.length; i++) {
var s = cc.tween(t).to(.2, {
position: o[i]
});
e.push(s);
}
};
e.prototype.playerAciton1 = function() {
var t = cc.instantiate(this.luckNodePrefab);
t.active = !0;
this.node.addChild(t);
this.setSpriteFrame(t, "ui/langhuan/" + this.randRewardPic(), !0);
t.setSiblingIndex(2);
this.luckNodes.push(t);
t.setScale(cc.v3(1, 1, 1));
t.setPosition(cc.v3(this.playerNode.position.x, this.playerNode.position.y, 0));
cc.tween(t).to(.5, {
scale: 1.05,
position: cc.v3(this.box.position.x, this.box.position.y, 1)
}).by(.5, {
scale: 1
}).call(function() {
t.active = !1;
}).start();
};
e.prototype.playerAciton2 = function() {
var t = cc.instantiate(this.luckNodePrefab);
t.active = !0;
this.node.addChild(t);
this.setSpriteFrame(t, "ui/langhuan/" + this.randRewardPic(), !0);
t.setSiblingIndex(2);
this.luckNodes.push(t);
t.setScale(cc.v3(1, 1, 1));
t.setPosition(cc.v3(this.playerNode.position.x, this.playerNode.position.y));
var e = cc.tween().bezierTo(.5, cc.v2(this.playerNode.position.x, this.playerNode.position.y), cc.v2(300, 300), cc.v2(this.box.position.x, this.box.position.y)), o = cc.tween().to(.5, {
scale: 1.05
}).by(.5, {
scale: 1
}), i = cc.tween().parallel(e, o), s = cc.tween().call(function() {
t.active = !1;
});
cc.tween(t).sequence(i, s).start();
};
e.prototype.playerAciton3 = function() {
var t = cc.instantiate(this.luckNodePrefab);
t.active = !0;
this.node.addChild(t);
this.setSpriteFrame(t, "ui/langhuan/" + this.randRewardPic(), !0);
t.setSiblingIndex(2);
this.luckNodes.push(t);
t.setScale(cc.v3(1, 1, 1));
t.setPosition(cc.v3(this.playerNode.position.x, this.playerNode.position.y, 0));
var e = cc.tween().bezierTo(.5, cc.v2(this.playerNode.position.x, this.playerNode.position.y), cc.v2(0, -550), cc.v2(this.box.position.x, this.box.position.y)), o = cc.tween().to(.5, {
scale: 1.05
}).by(.5, {
scale: 1
}), i = cc.tween().parallel(e, o), s = cc.tween().call(function() {
t.active = !1;
});
cc.tween(t).sequence(i, s).start();
};
e.prototype.randRewardPic = function() {
return "jl00" + Math.floor(1 + 3 * Math.random());
};
e.prototype.update = function() {
this.isStart && this.moveBg();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
return n([ T ], e);
}(v.UIComponent);
o.SweepUI = L;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/LoginMgr": void 0,
"../../../scripts/mgrs/SoundMgr": void 0,
"../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../scripts/mgrs/UIMgr": void 0,
"../../../scripts/models/AdModel": void 0,
"../../../scripts/models/InventoryDB": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/StoreModel": void 0,
"../../../scripts/models/TowerModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/MadUtilsTS": void 0
} ],