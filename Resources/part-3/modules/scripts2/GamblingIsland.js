GamblingIsland: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "29e3dIgBpBERY3uyTaumXo3", "GamblingIsland");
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
o.GamblingIsland = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/Alert"), c = t("./GambingUI"), l = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/gameconfigs/CFMgr"), h = t("../../../scripts/models/HalloweenShopModel"), d = t("../../../scripts/mgrs/BundleMgr"), u = t("../../../scripts/mgrs/LayerMgr"), g = t("../../../scripts/utils/EvName"), f = t("../../../scripts/core/events/MessageCenter"), m = t("../../../scripts/models/vos/RoleBaseInfo"), v = t("../../../scripts/models/GamblingModel"), y = cc._decorator, I = y.ccclass, b = (y.property, 
function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.actionAy2 = [];
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
this.getPathByNode("spriteBG").active = !1;
this.getPathByNode("spriteBGDragon").active = !0;
this.getPathByNode("backNodes/monoyNode/bgspr2").active = !1;
for (var t = 0; t < 3; t++) {
var o = this.getPathByNode("gambing/tablebg/act_" + Math.ceil(t + 1));
o.active = !0;
this.actionAy2.push(o);
this.actionAy[t].active = !1;
}
};
o.prototype.start = function() {
var t = p.getConstByID(307), e = m.RoleBaseInfo.getItemNum(t);
this.potentNum.getComponent(cc.Label).string = e.toString();
};
o.prototype.showFourNpcAndTalk = function() {};
o.prototype.closeCB = function() {
this.talkNpcState || r.PopUpMgr.removePopUp(this.node);
};
o.prototype.btnTipCB = function() {
this.talkNpcState || a.default.show(l.getText("7812"));
};
o.prototype.btnBuyChipCB = function() {
this.talkNpcState || h.HalloweenShopModel.reqExchangeItemDatas(13753);
};
o.prototype.btnNPCCB = function() {};
o.prototype.update = function() {};
o.prototype.npcTalkUI = function() {};
o.prototype.onEnterGabing = function() {
this.talkNpcState || d.default.prefabs.load("duchang/duchang2", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
r.PopUpMgr.addPopUp(o, u.LayerMgr.popUpLayer);
o.addComponent("BettingUI").setType(2);
});
};
o.prototype.adventCallBack = function(t, e) {
var o = p.getConstByID(307), i = m.RoleBaseInfo.getItemNum(o);
this.curIndex = 0;
this.potentNum.getComponent(cc.Label).string = i.toString();
this.rollDiceResult = e;
this.talkNpcState = !0;
this.curIndexNum = 0;
this.showActionEffect(0, e.diceNumArr[0]);
this.showActionEffect(1, e.diceNumArr[1]);
this.showActionEffect(2, e.diceNumArr[2]);
};
o.prototype.showActionEffect = function(e, o) {
var i = this, s = this.actionAy2[e].getComponent(sp.Skeleton);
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
e.resultLabel.getComponent(cc.Label).string = t.showResultDice();
}), s = cc.tween(this.node).delay(3), n = cc.tween(this.node).call(function() {
e.onOpenResultEvent();
e.resultPane.active = !1;
e.maskLayer.active = !1;
e.maskLayer1.active = !1;
});
cc.tween(this.node).sequence(o, i, s, n).start();
};
o.prototype.showResultDice = function() {
var t = this.rollDiceResult.diceNumArr, e = [ 0, 229, 230, 231, 232, 233, 234, 235, 236, 237, 238 ], o = t[0] + t[1] + t[2], i = Math.floor(o % 10), s = "";
if (parseInt(t[0]) == parseInt(t[1]) && parseInt(t[1]) == parseInt(t[2])) s = (s = l.getText("777").replace(/\[1\]/, l.getText(e[t[0]]))).replace(/\[2\]/, l.getText(o > 10 ? "768" : "769")); else {
s = (s = (s = l.getText("771").replace(/\[1\]/, l.getText(e[t[0]]))).replace(/\[2\]/, l.getText(e[t[1]]))).replace(/\[3\]/, l.getText(e[t[2]]));
s = (s = o > 10 ? s.replace(/\[4\]/, l.getText(e[10]) + l.getText(e[i])) : s.replace(/\[4\]/, l.getText(e[o]))).replace(/\[5\]/, l.getText(o > 10 ? "768" : "769"));
}
return s;
};
o.prototype.onOpenResultEvent = function() {
var t = this.rollDiceResult, e = "", o = "", i = l.getText("631");
if (1 == t.eRet) {
e = l.getText("748");
i = l.getText("631");
if (0 == t.awardType) {
e = l.getText("747");
o = l.getText("749");
i = l.getText("751");
} else {
e = l.getText("748");
o = l.getText("750") + l.getText("816") + t.awardNum;
i = l.getText("631");
}
a.default.show(o, [ {
name: i,
flag: 0
} ], null, e);
}
var s = p.getConstByID(307), n = m.RoleBaseInfo.getItemNum(s);
this.potentNum.getComponent(cc.Label).string = n.toString();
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
o.prototype.adventSelectCallBack = function(t, e) {
var o = p.getConstByID(307), i = m.RoleBaseInfo.getItemNum(o) - parseInt(e.number);
this.potentNum.getComponent(cc.Label).string = i.toString();
v.GamblingModel.reqDragonBeginDice(e);
};
o.prototype.changeShopCallBack = function() {
var t = p.getConstByID(307), e = m.RoleBaseInfo.getItemNum(t);
this.potentNum.getComponent(cc.Label).string = e.toString();
};
o.prototype.addEventListeners = function() {
f.MessageCenter.on(g.EvName.ROLL_DICE_EVENT, this.adventCallBack, this);
f.MessageCenter.on(g.EvName.ADVENT_ROLL_DICE, this.adventSelectCallBack, this);
f.MessageCenter.on(g.EvName.EXCHANFE_JETTON, this.changeShopCallBack, this);
};
o.prototype.removeEventListeners = function() {
f.MessageCenter.off(g.EvName.ROLL_DICE_EVENT, this.adventCallBack, this);
f.MessageCenter.off(g.EvName.ADVENT_ROLL_DICE, this.adventSelectCallBack, this);
f.MessageCenter.off(g.EvName.EXCHANFE_JETTON, this.changeShopCallBack, this);
};
return n([ I ], o);
}(c.GambingUI));
o.GamblingIsland = b;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/SoundMgr": void 0,
"../../../scripts/models/GamblingModel": void 0,
"../../../scripts/models/HalloweenShopModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0,
"./GambingUI": "GambingUI"
} ],