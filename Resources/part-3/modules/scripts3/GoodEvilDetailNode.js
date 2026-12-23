GoodEvilDetailNode: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b3306L3JDpKpqEB+onqBEO8", "GoodEvilDetailNode");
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
o.GoodEvilDetailNode = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/utils/EvName"), p = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../model3/GoodEvilModel"), u = t("../../../gamescenes3/maputils3/GoodEvilUtil"), d = t("../../../../scripts/gameconfigs/CFMgr"), g = t("../../../../scripts/models/vos/RoleBaseInfo"), m = t("../../../../scripts/gui/uicomponents/Alert"), f = t("../../../../scripts/mgrs/SoundMgr"), y = t("../../../../scripts/mgrs/BundleMgr"), v = t("../../../../scripts/mgrs/LayerMgr"), _ = t("../../../../scripts/gameconfigs/AppData"), M = t("../../../mgrs3/GoodEvilMgr"), C = t("../../../utils3/EvName3"), I = cc._decorator, b = I.ccclass, N = I.property, T = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.paperSke = null;
e.bgNode = null;
e.btnReturn2 = null;
e.nameLabel = null;
e.secretPics = Array();
e.skill1 = null;
e.skill2 = null;
e.skill3 = null;
e.skills = [];
e.layout = null;
e.star = null;
e.playerPic = null;
e.npcPic = null;
e.enemyIcon = null;
e.des = null;
e.num1 = null;
e.num2 = null;
e.btnGet = null;
e.getLabel = null;
e.btnReturn = null;
e.times = null;
e.btnAdd = null;
e.itemNum = null;
e.handSke = null;
e.mask = null;
e.type = 0;
e.id = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.star.removeFromParent(!1);
this.nameLabel = this.getPathByNode("bgNode/name").getComponent(cc.Label);
this.skill1 = this.getPathByNode("bgNode/skillLayout1/skill1").getComponent(cc.Label);
this.skill2 = this.getPathByNode("bgNode/skillLayout2/skill2").getComponent(cc.Label);
this.skill3 = this.getPathByNode("bgNode/skillLayout3/skill3").getComponent(cc.Label);
this.skills = [ this.skill1, this.skill2, this.skill3 ];
this.des = this.getPathByNode("bgNode/scrollview/view/content/des").getComponent(cc.Label);
this.num1 = this.getPathByNode("bgNode/num1").getComponent(cc.Label);
this.num2 = this.getPathByNode("bgNode/num2").getComponent(cc.Label);
this.getLabel = this.getPathByNode("bgNode/layout/btnGet/Background/getLabel").getComponent(cc.Label);
this.times = this.getPathByNode("bgNode/times").getComponent(cc.Label);
this.itemNum = this.getPathByNode("bgNode/itemNum").getComponent(cc.Label);
this.addButtonListen(this.btnGet, this, this.onClickGet);
this.addButtonListen(this.btnReturn, this, this.onClickReturn);
this.addButtonListen(this.btnAdd, this, this.onClickAdd);
this.addButtonListen(this.btnReturn2, this, this.onClickReturn);
this.paperSke.setSkin(this.getSkinName());
};
e.prototype.getSkinName = function() {
var t = g.RoleBaseInfo.goodEvilCamp == g.RoleBaseInfo.goodCamp ? "LanSe" : "HuangSe";
_.lang == _.L_EN && (t += "_en");
return t;
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(c.EvName.GOOD_EVIL_BUY_TASK_NUM, this.onBuyTaskNum, this);
r.MessageCenter.on(C.EvName3.RECEIVE_TARGET_INFO, this.onReceiveInfo, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(c.EvName.GOOD_EVIL_BUY_TASK_NUM, this.onBuyTaskNum, this);
r.MessageCenter.off(C.EvName3.RECEIVE_TARGET_INFO, this.onReceiveInfo, this);
};
e.prototype.refreshToken = function() {
this.btnAdd.active = h.GoodEvilModel.buyTokenRemainTime > 0;
this.itemNum.string = this.getTokenNum().toString();
};
e.prototype.onReceiveInfo = function() {
this.showAni();
};
e.prototype.onBuyTaskNum = function() {
this.refreshToken();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.star.destroy();
};
e.prototype.refresh = function(t) {
this.type = t.type;
this.id = t.id;
1 == this.type || 3 == this.type ? this.refreshPlayer() : 2 == this.type && this.refreshNpc();
};
e.prototype.getTokenNum = function() {
return g.RoleBaseInfo.getItemNum(d.getConstByID(467));
};
e.prototype.getRemainNum = function() {
var t = 0;
1 == this.type || 3 == this.type ? t = h.GoodEvilModel.playerRemainTime : 2 == this.type && (t = h.GoodEvilModel.npcRemainTime);
return t;
};
e.prototype.setGetLabel = function() {
this.getLabel.string = h.GoodEvilModel.isSeekingHelp ? p.getText(6001036) : p.getText(6000537);
};
e.prototype.setTimeUI = function() {
this.times.string = p.getText(6000542) + this.getRemainNum().toString();
this.refreshToken();
};
e.prototype.getSeeSkillLv = function(t) {
var e = 0;
switch (t) {
case 0:
e = 2;
break;

case 1:
e = 3;
break;

case 2:
e = 5;
}
return e;
};
e.prototype.getNpcSkillContents = function() {
return [ p.getText(6000821), p.getText(6000822), p.getText(6000823) ];
};
e.prototype.setSkills = function(t) {
for (var e = u.GoodEvilUtil.getMyPrestigeLv(), o = 0; o < this.secretPics.length && o < this.skills.length; o++) {
var i = e >= this.getSeeSkillLv(o);
this.secretPics[o].active = !i;
this.skills[o].node.active = i;
i && (this.skills[o].string = t[o]);
}
};
e.prototype.refreshNpc = function() {
var t = h.GoodEvilModel.npcTargets[this.id];
this.layout.removeAllChildren();
u.GoodEvilUtil.setLvStars(t.level, this.layout, this.star, this);
var e = d.getItem(t.npcId, "npc");
this.nameLabel.string = p.getText(e.NpcName);
this.setSkills(this.getNpcSkillContents());
this.playerPic.active = !1;
this.npcPic.active = !0;
u.GoodEvilUtil.setNpcFace(this, this.npcPic, t);
this.enemyIcon.active = !1;
this.des.string = p.getText(6000533) + p.getText(t.deedsId);
this.num1.string = p.getText(6000534) + t.prestige.toString();
this.num2.string = p.getText(6000535) + t.contribution.toString();
this.setGetLabel();
this.setTimeUI();
};
e.prototype.refreshPlayer = function() {
var t = (1 == this.type ? h.GoodEvilModel.playerTargets : h.GoodEvilModel.hateTargets)[this.id];
this.layout.removeAllChildren();
u.GoodEvilUtil.setLvStars(t.level, this.layout, this.star, this);
var e = t.ohterInfo;
this.nameLabel.string = p.getText(6000530) + e.name;
this.setSkills(u.GoodEvilUtil.getPlayerSkills(t));
this.playerPic.active = !0;
this.playerPic.removeAllChildren();
u.GoodEvilUtil.setPlayerFace(this.playerPic, t);
this.npcPic.active = !1;
this.enemyIcon.active = t.isRevenge;
this.des.string = p.getText(6000533) + p.getText(t.deedsId);
this.num1.string = p.getText(6000534) + t.prestige.toString();
this.num2.string = p.getText(6000535) + t.contribution.toString();
this.setGetLabel();
this.setTimeUI();
};
e.prototype.onClickReturn = function() {
r.MessageCenter.dispatch(c.EvName.GOOD_EVIL_SHOW_MAIN);
};
e.prototype.showAni = function() {
var t = this;
M.GoodEvilMgr.isShowingAni = !0;
this.mask.active = !0;
this.paperSke.setAnimation(0, 0 == g.RoleBaseInfo.sexId ? "pull_list_man" : "pull_list_woman", !1);
this.paperSke.setEventListener(function(e, o) {
var i = o.data.name;
"hit" == i ? t.bgNode.active = !1 : "ge_tear" == i && f.SoundMgr.playEffect("ge_tear");
});
this.paperSke.setCompleteListener(function() {
M.GoodEvilMgr.startFight();
M.GoodEvilMgr.isShowingAni = !1;
h.GoodEvilModel.isSeekingHelp && h.GoodEvilModel.onSeekHelpFinish();
l.PopUpMgr.removePopUp(t.node.parent.parent);
});
this.handSke.node.active = !0;
this.handSke.setAnimation(0, 0 == g.RoleBaseInfo.sexId ? "pull_list_man_hand" : "pull_list_woman_hand", !1);
};
e.prototype.receiveTask = function() {
if (1 == this.type || 3 == this.type) {
var t = (1 == this.type ? h.GoodEvilModel.playerTargets : h.GoodEvilModel.hateTargets)[this.id].ohterInfo;
h.GoodEvilModel.isSeekingHelp ? h.GoodEvilModel.seekTaskHelp(1, t.id) : h.GoodEvilModel.receivePlayerTask(t.id);
} else 2 == this.type && (h.GoodEvilModel.isSeekingHelp ? h.GoodEvilModel.seekTaskHelp(2, this.id) : h.GoodEvilModel.receiveNPCTask(this.id));
};
e.prototype.checkReceiveTask = function() {
var t = this;
this.getRemainNum() <= 0 ? this.getTokenNum() <= 0 ? m.default.show(p.getText(6000816), [ {
flag: 0,
name: p.getText("332")
}, {
flag: 1,
name: p.getText("333")
} ], function(t) {
0 == t && h.GoodEvilModel.buyTargetTaskNum();
}) : m.default.show(p.getText(6000818), [ {
flag: 0,
name: p.getText("332")
}, {
flag: 1,
name: p.getText("333")
} ], function(e) {
0 == e && t.receiveTask();
}) : this.receiveTask();
};
e.prototype.startCheckTask = function() {
var t = this;
h.GoodEvilModel.isSeekingHelp ? y.default.prefabs.load("goodEvil/goodEvilChief/GoodEvilHelpUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.getComponent("GoodEvilHelpUI").setConfirmCall(function() {
t.checkReceiveTask();
});
l.PopUpMgr.addPopUp(i, v.LayerMgr.popUpLayer, l.Modal.Translucent, !0);
}) : this.checkReceiveTask();
};
e.prototype.onClickGet = function() {
var t = this;
if (1 == this.type || 3 == this.type) {
var e = 1 == this.type ? h.GoodEvilModel.playerTargets : h.GoodEvilModel.hateTargets, o = 1 == this.type ? 1 : 2, i = e[this.id];
h.GoodEvilModel.checkTarget(2, function() {
t.startCheckTask();
}, i.ohterInfo.id, o);
} else 2 == this.type && this.startCheckTask();
};
e.prototype.onClickAdd = function() {
m.default.show(p.getText(6000817), [ {
flag: 0,
name: p.getText("332")
}, {
flag: 1,
name: p.getText("333")
} ], function(t) {
0 == t && h.GoodEvilModel.buyTargetTaskNum();
});
};
n([ N(sp.Skeleton) ], e.prototype, "paperSke", void 0);
n([ N(cc.Node) ], e.prototype, "bgNode", void 0);
n([ N(cc.Node) ], e.prototype, "btnReturn2", void 0);
n([ N([ cc.Node ]) ], e.prototype, "secretPics", void 0);
n([ N(cc.Node) ], e.prototype, "layout", void 0);
n([ N(cc.Node) ], e.prototype, "star", void 0);
n([ N(cc.Node) ], e.prototype, "playerPic", void 0);
n([ N(cc.Node) ], e.prototype, "npcPic", void 0);
n([ N(cc.Node) ], e.prototype, "enemyIcon", void 0);
n([ N(cc.Node) ], e.prototype, "btnGet", void 0);
n([ N(cc.Node) ], e.prototype, "btnReturn", void 0);
n([ N(cc.Node) ], e.prototype, "btnAdd", void 0);
n([ N(sp.Skeleton) ], e.prototype, "handSke", void 0);
n([ N(cc.Node) ], e.prototype, "mask", void 0);
return n([ b ], e);
}(a.UIComponent);
o.GoodEvilDetailNode = T;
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
"../../../../scripts/mgrs/SoundMgr": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../gamescenes3/maputils3/GoodEvilUtil": "GoodEvilUtil",
"../../../mgrs3/GoodEvilMgr": "GoodEvilMgr",
"../../../model3/GoodEvilModel": "GoodEvilModel",
"../../../utils3/EvName3": "EvName3"
} ],