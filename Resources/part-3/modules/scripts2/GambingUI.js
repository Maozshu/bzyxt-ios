GambingUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "56f56zZ6QVOy7m/8OvL1XdP", "GambingUI");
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
o.GambingUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/models/vos/RoleBaseInfo"), p = t("../../../scripts/mgrs/LogOutMgr"), h = t("../../../scripts/models/InventoryDB"), d = t("../../../scripts/gui/uicomponents/Alert"), u = t("../../../scripts/core/ui/mgrs/PopUpMgr"), g = t("../../../scripts/gameconfigs/LangMgr"), f = t("../../../scripts/mgrs/BundleMgr"), m = t("../../../scripts/mgrs/StoryDialogMgr"), v = t("../../../scripts/utils/EvName"), y = t("../../../scripts/models/SpecialAdventureModel"), I = t("../../../scripts/models/StoreModel"), b = t("../../../scripts/net/HttpConst"), C = t("../../../scripts/models/UserModel"), _ = t("../../../scripts/mgrs/LayerMgr"), M = t("../../../scripts/utils/MadUtilsTS"), B = t("../../../scripts/mgrs/GSceneMgr"), N = t("../../../scripts/gameconfigs/AppData"), S = t("../../../scripts/models/RumorModel"), T = cc._decorator, L = T.ccclass, P = (T.property, 
function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.prefabName = "duchang/duchang1";
t.curType = 0;
t.visitType = -1;
t.resStrArr = [];
t.randomTalkArr = [];
t.randombgArr = [];
t.randomTalkArr1 = [];
t.randombgArr1 = [];
t.diceState = 0;
t.talkNpc1 = {};
t.talkNpc2 = {};
t.talkNpc3 = {};
t.talkNpc4 = {};
t.talkNpcState = !1;
t.moneyOneself = 1e5;
t.moneyOther = 1e5;
t.countTime = 0;
t.randomAy = [ 1, 2, 3, 4 ];
t.rollDiceResult = {};
t.curIndex = 0;
t.btnNPC1 = null;
t.btnNPC2 = null;
t.btnNPC3 = null;
t.btnNPC4 = null;
t.coinNum = null;
t.potentNum = null;
t.gambing_choumashop = null;
t.btnTip = null;
t.CButton = null;
t.gambing_startGamling = null;
t.actionAy = [];
t.actionAy1 = [];
t.curIndexNum = 0;
t.resultPane = null;
t.resultLabel = null;
t.maskLayer = null;
t.maskLayer1 = null;
t.maskLayer2 = null;
t.tableBgNode0 = null;
t.tableBgNode1 = null;
t.newSprite = null;
t.oneSelfcoinNum = null;
t.otherpotentNum = null;
t.otherNode = null;
t.normalNode = null;
return t;
}
o.prototype.onLoad = function() {
var o;
e.prototype.onLoad.call(this);
this.btnNPC1 = this.getPathByNode("gambing/NPC1");
this.btnNPC2 = this.getPathByNode("gambing/NPC2");
this.btnNPC3 = this.getPathByNode("gambing/NPC3");
this.btnNPC4 = this.getPathByNode("gambing/NPC4");
this.coinNum = this.getPathByNode("backNodes/monoyNode/bgspr2/glodLabel");
this.potentNum = this.getPathByNode("backNodes/monoyNode/bgspr1/chipLabel");
this.gambing_choumashop = this.getPathByNode("gambing/choumashop");
this.btnTip = this.getPathByNode("backNodes/btnTip");
this.CButton = this.getPathByNode("backNodes/CButton");
this.gambing_startGamling = this.getPathByNode("gambing/startGamling");
this.addButtonListen(this.gambing_choumashop, this, this.btnBuyChipCB);
this.addButtonListen(this.btnTip, this, this.btnTipCB);
this.addButtonListen(this.CButton, this, this.closeCB);
this.addButtonListen(this.gambing_startGamling, this, this.onEnterGabing);
this.addButtonListen(this.btnNPC1, this, this.btnNPCCB, 1);
this.addButtonListen(this.btnNPC2, this, this.btnNPCCB, 2);
this.addButtonListen(this.btnNPC3, this, this.btnNPCCB, 3);
this.addButtonListen(this.btnNPC4, this, this.btnNPCCB, 4);
this.showFourNpcAndTalk();
for (var i = 0; i < 4; i++) {
var s = this.getPathByNode("gambing/tablebg/buble" + Math.ceil(i + 1)), n = this.getPathByNode("gambing/tablebg/buble" + Math.ceil(i + 1) + "/lbl" + Math.ceil(i + 1));
this.randombgArr.push(s);
this.randomTalkArr.push(n);
var r = this.getPathByNode("gambing/tablebg1/buble" + Math.ceil(i + 1)), a = this.getPathByNode("gambing/tablebg1/buble" + Math.ceil(i + 1) + "/lbl" + Math.ceil(i + 1));
this.randombgArr1.push(r);
this.randomTalkArr1.push(a);
}
this.resultPane = this.getPathByNode("buble5");
this.resultLabel = this.getPathByNode("buble5/lbl5");
for (var c = 0; c < 3; c++) {
var l = this.getPathByNode("gambing/tablebg/act" + Math.ceil(c + 1));
this.actionAy.push(l);
var p = this.getPathByNode("gambing/tablebg1/act" + Math.ceil(c + 1));
this.actionAy1.push(p);
}
var h = this;
null === (o = cc.find("backNodes/monoyNode/bgspr2/addbtn", this.node)) || void 0 === o || o.on("click", function() {
h.talkNpcState || I.StoreModel.reqStoreList({
type: 2,
back: 1
});
});
this.getPathByNode("gambing/tablebg/roleNode").addChild(C.UserModel.getPlayerRole());
this.getPathByNode("gambing/tablebg1/roleNode").addChild(C.UserModel.getPlayerRole());
this.maskLayer = this.getPathByNode("gambing/maskSprite");
this.maskLayer1 = this.getPathByNode("gambing/tablebg/maskSprite1");
this.maskLayer2 = this.getPathByNode("gambing/tablebg1/maskSprite1");
this.tableBgNode0 = this.getPathByNode("gambing/tablebg");
this.tableBgNode1 = this.getPathByNode("gambing/tablebg1");
this.newSprite = this.getPathByNode("gambing/newSpr");
this.oneSelfcoinNum = this.getPathByNode("monoyNode1/glodLabel");
this.otherpotentNum = this.getPathByNode("monoyNode1/chipLabel");
this.otherNode = this.getPathByNode("monoyNode1");
this.normalNode = this.getPathByNode("backNodes/monoyNode");
B.GSceneMgr.hideScene();
Promise.resolve().then(function() {
return t("../../../scripts/mgrs/SoundMgr");
}).then(function(t) {
t.SoundMgr.playBgMusic("gamble");
});
};
o.prototype.onDestroy = function() {
e.prototype.onDestroy.call(this);
B.GSceneMgr.showScene();
};
o.prototype.setDatas = function(t) {
void 0 === t && (t = 0);
this.curType = t;
this.coinNum.getComponent(cc.Label).string = (this.curType > 0 ? this.moneyOneself : l.RoleBaseInfo.gold).toString();
this.potentNum.getComponent(cc.Label).string = (this.curType > 0 ? this.moneyOther : l.RoleBaseInfo.chipNum).toString();
this.tableBgNode0.active = 0 == t;
this.tableBgNode1.active = 0 != t;
this.newSprite.active = 0 != t;
if (this.curType > 0) {
this.gambing_choumashop.active = !1;
this.otherNode.active = !0;
this.normalNode.active = !1;
this.moneyOneself = 1e5;
this.moneyOther = 1e5;
this.oneSelfcoinNum.getComponent(cc.Label).string = g.getText("1409") + ":" + this.moneyOneself.toString();
this.otherpotentNum.getComponent(cc.Label).string = g.getText("1408") + ":" + this.moneyOther.toString();
}
};
o.prototype.setVisitType = function(t) {
this.visitType = t;
};
o.prototype.showFourNpcAndTalk = function() {
for (var t = 1; t <= 4; t++) {
var e = c.getItem(t, "gambler"), o = Math.floor(Math.random() * e.npcmold.length), i = e.big.split("|"), s = e.small.split("|"), n = e.Urge.split("|");
if (1 == t) {
this.talkNpc1.big = i[o];
this.talkNpc1.small = s[o];
this.talkNpc1.Urge = n[o];
} else if (2 == t) {
this.talkNpc2.big = i[o];
this.talkNpc2.small = s[o];
this.talkNpc2.Urge = n[o];
} else if (3 == t) {
this.talkNpc3.big = i[o];
this.talkNpc3.small = s[o];
this.talkNpc3.Urge = n[o];
} else if (4 == t) {
this.talkNpc4.big = i[o];
this.talkNpc4.small = s[o];
this.talkNpc4.Urge = n[o];
}
this.resStrArr.push(e.npcmold[o]);
}
var r = this;
f.default.colorBd.load("npcs/" + this.resStrArr[0], cc.SpriteFrame, function(t, e) {
r.btnNPC1.getComponent(cc.Sprite).spriteFrame = e;
});
f.default.colorBd.load("npcs/" + this.resStrArr[1], cc.SpriteFrame, function(t, e) {
r.btnNPC2.getComponent(cc.Sprite).spriteFrame = e;
});
f.default.colorBd.load("npcs/" + this.resStrArr[2], cc.SpriteFrame, function(t, e) {
r.btnNPC3.getComponent(cc.Sprite).spriteFrame = e;
});
f.default.colorBd.load("npcs/" + this.resStrArr[3], cc.SpriteFrame, function(t, e) {
r.btnNPC4.getComponent(cc.Sprite).spriteFrame = e;
});
};
o.prototype.showTaleBubble = function() {};
o.prototype.closeCB = function() {
if (!this.talkNpcState) {
u.PopUpMgr.removePopUp(this.node);
0 == this.curType && y.SpecialAdventureModel.reqSpecialAdventure(1, null);
}
};
o.prototype.btnTipCB = function() {
this.talkNpcState || d.default.show(g.getText(1 == this.curType ? "1420" : "739"));
};
o.prototype.btnBuyChipCB = function() {
this.talkNpcState || m.default.addBuyItemUI({
itemId: 1,
price: 10
}, 3);
};
o.prototype.btnNPCCB = function(t) {
if (!(this.curType > 0)) {
var e = t.node.tag1;
if (!this.talkNpcState) {
var o = this;
f.default.prefabs.load("comUI/PromptUI", cc.Prefab, function(t, i) {
var s = cc.instantiate(i);
u.PopUpMgr.addPopUp(s, _.LayerMgr.popUpLayer);
s.addComponent("PromptUI").setData(g.getText("820"), !1, null, function() {
o.onEnterShopEvent(e);
});
});
}
}
};
o.prototype.onEnterShopEvent = function(t) {
var e = 4001, o = 5;
if (1 == t || 3 == t) {
e = 4003;
o = 4;
}
m.default.addBuyItemUI({
itemId: e,
price: 1e4
}, o);
};
o.prototype.showCurrentDialogWord = function(t) {
var e = 0, o = [];
if (0 == this.diceState) {
1 == t ? o = this.talkNpc1.Urge.split(",") : 2 == t ? o = this.talkNpc2.Urge.split(",") : 3 == t ? o = this.talkNpc3.Urge.split(",") : 4 == t && (o = this.talkNpc4.Urge.split(","));
e = o[Math.floor(Math.random() * o.length)];
} else if (1 == this.diceState) {
1 == t ? o = this.talkNpc1.big.split(",") : 2 == t ? o = this.talkNpc2.big.split(",") : 3 == t ? o = this.talkNpc3.big.split(",") : 4 == t && (o = this.talkNpc4.big.split(","));
e = o[Math.floor(Math.random() * o.length)];
} else if (2 == this.diceState) {
1 == t ? o = this.talkNpc1.small.split(",") : 2 == t ? o = this.talkNpc2.small.split(",") : 3 == t ? o = this.talkNpc3.small.split(",") : 4 == t && (o = this.talkNpc4.small.split(","));
e = o[Math.floor(Math.random() * o.length)];
}
return e;
};
o.prototype.update = function(t) {
this.countTime += t;
if (this.countTime >= 3) {
0 == this.randomAy.length && (this.randomAy = [ 1, 2, 3, 4 ]);
var e = this.randomAy.length, o = Math.floor(Math.random() * e);
this.npcTalkUI(this.randomAy[o]);
this.randomAy.splice(o, 1);
this.countTime = 0;
}
};
o.prototype.npcTalkUI = function(t) {
var e = this.randombgArr, o = this.randomTalkArr;
if (1 == this.curType) {
e = this.randombgArr1;
o = this.randomTalkArr1;
}
for (var i = 1; i <= 4; i++) {
e[i - 1].active = i == t;
i == t && (o[i - 1].getComponent(cc.Label).string = g.getText(this.showCurrentDialogWord(t)));
}
};
o.prototype.onEnterGabing = function() {
if (!this.talkNpcState) {
var t = this;
"tw" == N.lang || 11 == S.RumorModel.getCurrentTypeId() || 1 == this.curType ? f.default.prefabs.load("duchang/duchang2", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
u.PopUpMgr.addPopUp(i, _.LayerMgr.popUpLayer);
var s = i.addComponent("BettingUI");
1 == t.curType ? s.setType(t.curType, t.moneyOneself, t.moneyOther) : s.setType(t.curType);
}) : d.default.show(g.getText(1630));
}
};
o.prototype.openStoreUI = function() {
p.default.log("dakaishangdian");
};
o.prototype.adventCallBack = function(t, e) {
this.curIndex = 0;
this.potentNum.getComponent(cc.Label).string = l.RoleBaseInfo.chipNum.toString();
this.rollDiceResult = e;
this.talkNpcState = !0;
this.curIndexNum = 0;
this.showAdventureActionEffect(0, e.diceNumArr[0]);
this.showAdventureActionEffect(1, e.diceNumArr[1]);
this.showAdventureActionEffect(2, e.diceNumArr[2]);
};
o.prototype.adventSelectCallBack = function(t, e) {
this.moneyOneself -= Math.floor(e.number);
this.oneSelfcoinNum.getComponent(cc.Label).string = g.getText("1409") + this.moneyOneself.toString();
y.SpecialAdventureModel.reqRollDice(e);
};
o.prototype.showAdventureActionEffect = function(t, e) {
var o = this, i = this.actionAy1[t].getComponent(sp.Skeleton);
i.setAnimation(0, "group_" + e.toString(), !1);
i.setEndListener(function() {
o.curIndexNum += 1;
3 == o.curIndexNum && o.resultActUI();
});
};
o.prototype.diceCallBackEvent = function(t, e) {
this.curIndex = 0;
this.potentNum.getComponent(cc.Label).string = l.RoleBaseInfo.chipNum.toString();
this.rollDiceResult = e;
this.talkNpcState = !0;
this.curIndexNum = 0;
this.showActionEffect(0, e.diceNumArr[0]);
this.showActionEffect(1, e.diceNumArr[1]);
this.showActionEffect(2, e.diceNumArr[2]);
};
o.prototype.showActionEffect = function(e, o) {
var i = this, s = this.actionAy[e].getComponent(sp.Skeleton);
s.setAnimation(0, "group_" + o.toString(), !1);
s.setEndListener(function() {
i.curIndexNum += 1;
3 == i.curIndexNum && i.resultActUI();
});
s.setEventListener(function(e, o) {
var i = o.data.name;
if (i.indexOf("sfx_") >= 0) {
var s = i.substring(4);
Promise.resolve().then(function() {
return t("../../../scripts/mgrs/SoundMgr");
}).then(function(t) {
t.SoundMgr.playEffect(s);
});
}
});
};
o.prototype.resultActUI = function() {
var t = this, e = this, o = cc.tween(this.node).delay(4.5), i = cc.tween(this.node).call(function() {
e.resultPane.active = !0;
e.maskLayer.active = !0;
e.maskLayer1.active = !0;
e.maskLayer2.active = !0;
e.resultLabel.getComponent(cc.Label).string = t.showResultDice();
}), s = cc.tween(this.node).delay(3), n = cc.tween(this.node).call(function() {
e.onOpenResultEvent();
e.resultPane.active = !1;
e.maskLayer.active = !1;
e.maskLayer1.active = !1;
e.maskLayer2.active = !1;
});
cc.tween(this.node).sequence(o, i, s, n).start();
};
o.prototype.showResultDice = function() {
var t = this.rollDiceResult.diceNumArr, e = [ 0, 229, 230, 231, 232, 233, 234, 235, 236, 237, 238 ], o = t[0] + t[1] + t[2], i = Math.floor(o % 10), s = "";
if (parseInt(t[0]) == parseInt(t[1]) && parseInt(t[1]) == parseInt(t[2])) s = (s = g.getText("777").replace(/\[1\]/, g.getText(e[t[0]]))).replace(/\[2\]/, g.getText(o > 10 ? "768" : "769")); else {
s = (s = (s = g.getText("771").replace(/\[1\]/, g.getText(e[t[0]]))).replace(/\[2\]/, g.getText(e[t[1]]))).replace(/\[3\]/, g.getText(e[t[2]]));
s = (s = o > 10 ? s.replace(/\[4\]/, g.getText(e[10]) + g.getText(e[i])) : s.replace(/\[4\]/, g.getText(e[o]))).replace(/\[5\]/, g.getText(o > 10 ? "768" : "769"));
}
return s;
};
o.prototype.onOpenResultEvent = function() {
var t = this.rollDiceResult, e = "", o = "", i = g.getText("631");
if (1 == t.eRet) {
e = g.getText("748");
i = g.getText("631");
if (1 == this.curType) if (0 == t.wType) {
e = g.getText("747");
o = g.getText("749");
i = g.getText("751");
} else {
e = g.getText("748");
i = g.getText("631");
} else if (0 == t.awardType) {
e = g.getText("747");
o = g.getText("749");
i = g.getText("751");
} else {
e = g.getText("748");
o = g.getText("750") + g.getText("816") + t.awardNum;
i = g.getText("631");
}
d.default.show(o, [ {
name: i,
flag: 0
} ], null, e);
} else if (1 == this.curType) {
if (0 == t.wType) {
e = g.getText("747");
o = g.getText("749");
i = g.getText("751");
} else {
e = g.getText("748");
i = g.getText("631");
}
var s = this;
d.default.show(o, [ {
name: i,
flag: 0
} ], function() {
s.adventRewardDialog(t);
}.bind(this), e);
}
if (t.awardNum > 0) {
h.InventoryDB.setChips(t.curJetton);
this.potentNum.getComponent(cc.Label).string = t.curJetton;
}
if (t.hasOwnProperty("chip") && t.chip.length) {
this.moneyOther = t.chip[0];
this.moneyOneself = t.chip[1];
this.oneSelfcoinNum.getComponent(cc.Label).string = g.getText("1409") + ":" + this.moneyOneself.toString();
this.otherpotentNum.getComponent(cc.Label).string = g.getText("1408") + ":" + this.moneyOther.toString();
}
this.setDiceStateData();
};
o.prototype.setDiceStateData = function() {
var t = this;
this.scheduleOnce(function() {
t.talkNpcState = !1;
}, .1);
this.scheduleOnce(function() {
t.diceState = 0;
}, 10);
};
o.prototype.adventRewardDialog = function(t) {
var e = y.SpecialAdventureModel.adventureData, o = this;
2 == t.eRet ? m.default.addDialogEvent(e.losedialog, 0, function() {
u.PopUpMgr.removePopUp(o.node);
(t.hasOwnProperty("rewardArray") && !M.MadUtilsTS.isNullObj(t.rewardArray) || t.hasOwnProperty("equipObj") && !M.MadUtilsTS.isNullObj(t.equipObj)) && m.default.addShowRewardUI1(t.rewardArray, 0, t.equipObj);
}.bind(this)) : 3 == t.eRet && m.default.addDialogEvent(e.windialog, 0, function() {
u.PopUpMgr.removePopUp(o.node);
(t.hasOwnProperty("rewardArray") && !M.MadUtilsTS.isNullObj(t.rewardArray) || t.hasOwnProperty("equipObj") && !M.MadUtilsTS.isNullObj(t.equipObj)) && m.default.addShowRewardUI1(t.rewardArray, 0, t.equipObj);
}.bind(this));
};
o.prototype.updateJetton = function() {
this.setDatas(this.curType);
};
o.prototype.addEventListeners = function() {
a.MessageCenter.on(v.EvName.BEGIN_ROLLDICE_EVENT, this.diceCallBackEvent, this);
a.MessageCenter.on(v.EvName.ROLL_DICE_EVENT, this.adventCallBack, this);
a.MessageCenter.on(v.EvName.ADVENT_ROLL_DICE, this.adventSelectCallBack, this);
a.MessageCenter.on(b.HttpConst.EXCHANFE_JETTON, this.updateJetton, this);
};
o.prototype.removeEventListeners = function() {
a.MessageCenter.off(v.EvName.BEGIN_ROLLDICE_EVENT, this.diceCallBackEvent, this);
a.MessageCenter.off(v.EvName.ROLL_DICE_EVENT, this.adventCallBack, this);
a.MessageCenter.off(v.EvName.ADVENT_ROLL_DICE, this.adventSelectCallBack, this);
a.MessageCenter.off(b.HttpConst.EXCHANFE_JETTON, this.updateJetton, this);
};
return n([ L ], o);
}(r.UIComponent));
o.GambingUI = P;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/LogOutMgr": void 0,
"../../../scripts/mgrs/SoundMgr": void 0,
"../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../scripts/models/InventoryDB": void 0,
"../../../scripts/models/RumorModel": void 0,
"../../../scripts/models/SpecialAdventureModel": void 0,
"../../../scripts/models/StoreModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/net/HttpConst": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/MadUtilsTS": void 0
} ],