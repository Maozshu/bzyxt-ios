FishingIngUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e2b46/r+cpKbJPbH5NBWagI", "FishingIngUI");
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
o.FishingIngUI = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/core/events/MessageCenter"), l = t("../../../../scripts/models/FishingModel"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../../scripts/models/WorldChatModel"), d = t("../../../../scripts/utils/EvName"), u = t("../../../../scripts/gui/uicomponents/Alert"), g = t("../../../../scripts/mgrs/TimeMgr"), f = t("../../../../scripts/mgrs/BundleMgr"), m = t("../../../../scripts/mgrs/SoundMgr"), v = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), y = t("../../../../scripts/gui/uicomponents/UIComponent"), I = t("../../../../scripts/models/InnManageModel"), b = t("../../../../scripts/models/RoleOtherInfo"), C = cc._decorator.ccclass, _ = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.prefabName = "comUI/FishingIngUI";
t.backBtn = null;
t.sitSp = null;
t.spineNode = null;
t.spineNode1 = null;
t.labelSingleDes = null;
t.labelDes = null;
t.labelInfo = null;
t.labelSuss = null;
t.labelLevel = null;
t.labelSkillName = null;
t.labelTime = null;
t.progressBar = null;
t.progress = null;
t.quitBtn = null;
t.tipsBtn = null;
t.btns = [];
t.redPacket = null;
t.LOCATION = null;
t.upButton = null;
t.waterfall = null;
t.labelTitle = null;
t.label1 = null;
t.label2 = null;
t.label3 = null;
t.label4 = null;
t.label5 = null;
t.innBtn = null;
t.fishPosArr = [];
t.npcid = 0;
t.employment = 0;
t.isFishing = !0;
t.timeElapsed = 0;
t.timestamp = 0;
t.chatRed = null;
return t;
}
o.prototype.onLoad = function() {
var o = this;
e.prototype.onLoad.call(this);
m.SoundMgr.playMusic("fishing");
this.node.flag = 1;
this.backBtn = this.getPathByNode("UINode/CButton");
this.addButtonListen(this.backBtn, this, this.onBack);
this.labelTitle = this.getPathByNode("Bg/TopBg/Label-title");
this.labelTitle.active = !1;
this.sitSp = this.getPathByNode("sit_woman");
this.sitSp.active = !1;
this.spineNode = this.getPathByNode("sit_woman/spineNode");
this.spineNode1 = this.getPathByNode("spineNode");
this.labelSingleDes = this.getPathByNode("midleNode/Label-singleDes");
this.labelSingleDes.getComponent(cc.Label).string = "";
this.labelSingleDes.active = !1;
this.LOCATION = this.getPathByNode("LOCATION");
this.labelInfo = this.getPathByNode("Label-info");
this.labelInfo.active = !1;
this.labelInfo.getComponent(cc.Label).string = "";
this.labelDes = this.getPathByNode("DownNode/Label-des");
this.labelDes.getComponent(cc.Label).string = "";
this.labelDes.active = !1;
this.labelSuss = this.getPathByNode("DownNode/Label-success");
this.labelSuss.getComponent(cc.Label).string = "";
this.labelSuss.active = !1;
this.labelLevel = this.getPathByNode("DownNode/Label-level");
this.labelLevel.getComponent(cc.Label).string = "";
this.labelLevel.active = !1;
this.labelSkillName = this.getPathByNode("DownNode/Label-SkillName");
this.labelSkillName.getComponent(cc.Label).string = "";
this.labelSkillName.active = !1;
this.labelTime = this.getPathByNode("DownNode/Label-time");
this.labelTime.getComponent(cc.Label).string = "";
this.labelTime.active = !1;
this.progressBar = this.getPathByNode("DownNode/progressBar");
this.progressBar.active = !1;
this.progress = this.getPathByNode("DownNode/progressBar/bar");
this.quitBtn = this.getPathByNode("DownNode/QuitButton");
this.quitBtn.active = !1;
this.addButtonListen(this.quitBtn, this, this.onClickQuit);
this.tipsBtn = this.getPathByNode("TipsButton");
this.tipsBtn.active = !1;
this.addButtonListen(this.tipsBtn, this, this.onClickTisp);
for (var i = 1; i < 6; i++) {
var s = this.getPathByNode("ButtonNode/Button" + i);
this.addButtonListen(s, this, this.onClick, i);
s.active = !1;
this.btns.push(s);
}
this.upButton = this.getPathByNode("DownNode/UpButton");
this.upButton.active = !1;
this.addButtonListen(this.upButton, this, this.onUpLv);
this.waterfall = this.getPathByNode("waterfall");
this.waterfall.active = !1;
this.fishPosArr = [ [ -52.5, 82.5 ], [ -100, 82.5 ], [ 174, 80.5 ], [ -100, 67.5 ], [ -52.5, 82.5 ], [ -52.5, 82.5 ], [ -52.5, 82.5 ], [ -100, 82.5 ], [ 174, 80.5 ], [ -100, 67.5 ], [ -52.5, 82.5 ], [ -52.5, 82.5 ], [ -52.5, 82.5 ], [ -100, 82.5 ], [ 174, 80.5 ], [ -100, 67.5 ], [ -52.5, 82.5 ], [ -52.5, 82.5 ] ];
this.npcid = 0;
this.employment = 0;
this.isFishing = !0;
this.timeElapsed = 0;
this.timestamp = 0;
this.btns[0].active = !0;
p.RoleBaseInfo.finishTaskObj && p.RoleBaseInfo.finishTaskObj.hasOwnProperty(r.getConstByID(504)) && (this.btns[1].active = !0);
this.btns[2].active = !0;
this.tipsBtn.active = !0;
this.labelSingleDes.active = !0;
this.labelSkillName.active = !0;
this.labelSuss.active = !0;
this.progressBar.active = !0;
this.quitBtn.active = !0;
this.btns[1].getComponentInChildren(cc.Label).string = a.getText(6001909);
this.sitSp.getComponent(cc.Widget).updateAlignment();
this.redPacket = this.btns[2].getChildByName("Background").getChildByName("redPacket");
Promise.resolve().then(function() {
return t("../../../../scripts3/model3/RedPacketModel");
}).then(function(t) {
t.RedPacketModel.setRedPacket(o.redPacket);
});
var n = this, l = cc.assetManager.getBundle("popLimitGift");
f.default.loadFrom(l, "prefabs/popIngUI", cc.Prefab).then(function(t) {
var e = cc.instantiate(t);
n.node.addChild(e);
n.node.addComponent("popIngUI");
c.MessageCenter.dispatch(d.EvName.GET_GIFT_ING_STATE);
});
this.innBtn = this.getPathByNode("Bg/midleNode/SimBtn");
this.addButtonListen(this.innBtn, this, this.onShowInn);
this.innBtn.active = I.InnManageModel.checkInnOpen();
this.chatRed = this.btns[2].getChildByName("Background").getChildByName("taskCareful");
this.chatRed.active = b.RoleOtherInfo.isFriendChatRed;
};
o.prototype.addEventListeners = function() {
c.MessageCenter.on(d.EvName.ON_HIRE_SUCCESS, this.changeEmploymentState, this);
c.MessageCenter.on(d.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
c.MessageCenter.on(d.EvName.ON_HOOK_BG_BACK_BUTTON, this.setBackButtonState, this);
c.MessageCenter.on(d.EvName.ON_HOOK_BG_CLOSE, this.onClose, this);
c.MessageCenter.on(d.EvName.SHOW_SWORN_UI, this.showSwornUI, this);
c.MessageCenter.on(d.EvName.SET_RED_PACKET, this.onSetRedPacket, this);
c.MessageCenter.on(d.EvName.SET_FRIEND_CHAT_RED, this.onSetFriendChatRed, this);
};
o.prototype.removeEventListeners = function() {
c.MessageCenter.off(d.EvName.ON_HIRE_SUCCESS, this.changeEmploymentState, this);
c.MessageCenter.off(d.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
c.MessageCenter.off(d.EvName.ON_HOOK_BG_BACK_BUTTON, this.setBackButtonState, this);
c.MessageCenter.off(d.EvName.ON_HOOK_BG_CLOSE, this.onClose, this);
c.MessageCenter.off(d.EvName.SHOW_SWORN_UI, this.showSwornUI, this);
c.MessageCenter.off(d.EvName.SET_RED_PACKET, this.onSetRedPacket, this);
c.MessageCenter.off(d.EvName.SET_FRIEND_CHAT_RED, this.onSetFriendChatRed, this);
};
o.prototype.onSetFriendChatRed = function() {
this.chatRed.active = b.RoleOtherInfo.isFriendChatRed;
};
o.prototype.onSetRedPacket = function() {
var e = this;
Promise.resolve().then(function() {
return t("../../../../scripts3/model3/RedPacketModel");
}).then(function(t) {
t.RedPacketModel.setRedPacket(e.redPacket);
});
};
o.prototype.onBack = function() {
c.MessageCenter.dispatch(d.EvName.ON_HOOK_BG_UI_CALL_BACK, 1);
};
o.prototype.onClose = function() {
v.PopUpMgr.removePopUp(this.node);
};
o.prototype.setHideBackBtn = function(t) {
this.backBtn.active = t;
};
o.prototype.setBackButtonState = function(t, e) {
this.backBtn.getComponent(cc.Button).interactable = e.interactable;
this.backBtn.active = e.active;
};
o.prototype.setLabelTitle = function(t) {
if (t && this.labelTitle) {
this.labelTitle.active = !0;
this.labelTitle.getComponent(cc.Label).string = t;
}
};
o.prototype.showSwornUI = function() {};
o.prototype.start = function() {
var t = this;
this.npcid = this.data.id;
this.employment = this.data.hasOwnProperty("employment") ? this.data.employment : 0;
var e = r.getItem(this.data.id, "fishpond");
this.timestamp = g.TimeMgr.getSTimestamp();
this.timeElapsed = l.FishingModel.timeElapsed;
this.btns[0].getComponentInChildren(cc.Label).string = a.getText(1265);
this.quitBtn.getComponentInChildren(cc.Label).string = a.getText(659);
this.LOCATION.getComponent(cc.Label).string = a.getText(e.Name);
this.labelSkillName.getComponent(cc.Label).string = a.getText(633) + a.getText(p.RoleBaseInfo.isvip ? 662 : 661);
"" != e.Picture && this.onChangeSitSp("ui/onhook/pool_" + e.Picture);
5 == e.Picture && f.default.common.load("ui/onhook/snow", cc.ParticleAsset, function(e, o) {
if (t.sitSp && cc.isValid(t.sitSp, !0)) {
var i = new cc.Node();
i.addComponent(cc.ParticleSystem).file = o;
i.y = 240;
t.sitSp.addChild(i);
}
});
this.addSpNode("ui/onhook/fishingpole", cc.v3(this.sitSp.position.x, this.sitSp.position.y - 50, 1));
this.onChangeSpineNode("ui/uiSpine/dayu/dayu", 1, "yuchumo1", !0, function() {
t.schedule(t.startNextFishAnim, 10);
}, !1);
1 == this.employment && this.changeEmploymentState(null, null);
};
o.prototype.addSpNode = function(t, e) {
var o = new cc.Node("fishingpole");
o.setAnchorPoint(.5, .5);
o.addComponent(cc.Sprite);
o.setPosition(e);
this.node.addChild(o);
this.setSpriteFrame(o, t);
var i = new cc.Node();
i.setAnchorPoint(.5, .5);
i.addComponent(sp.Skeleton).premultipliedAlpha = !1;
this.setSkeletonData(i, "ui/uiSpine/dayu/fishing", "waitting_1", 1);
i.setPosition(cc.v3(-88.5, o.height / 3 * 2 + 10, 0));
o.addChild(i);
};
o.prototype.startNextFishAnim = function() {
var t = this.spineNode.getComponent(sp.Skeleton), e = Math.floor(Math.random() * this.fishPosArr.length), o = this.fishPosArr[e];
this.spineNode.setPosition(cc.v3(o[0], o[1]));
t.setAnimation(0, "yuchumo1", !1);
};
o.prototype.onClick = function(e) {
switch (e.node.tag1) {
case 1:
1 == this.employment ? c.MessageCenter.dispatch(d.EvName.ON_HOOK_BG_CLOSE) : l.FishingModel.judgeCostItemHire(this.npcid);
break;

case 2:
Promise.resolve().then(function() {
return t("../../../../scripts3/model3/RogueModel");
}).then(function(t) {
return t.RogueModel.getRogueData(!0);
});
break;

case 3:
h.WorldChatModel.openChatUI();
}
};
o.prototype.onClickTisp = function() {
p.RoleBaseInfo.isvip ? u.default.show(a.getText(632)) : u.default.show(a.getText(632), [ {
flag: 0,
name: a.getText("930")
} ], function() {
u.default.show(a.getText(1609));
});
};
o.prototype.onClickQuit = function() {
l.FishingModel.reqCheckRwds(this.npcid);
};
o.prototype.onHookBgUICallBack = function() {
var t = this;
0 == this.employment ? this.reqFinish() : u.default.show(a.getText("1269"), [ {
flag: 0,
name: a.getText("332")
}, {
flag: 1,
name: a.getText("333")
} ], function(e) {
0 == e && t.reqFinish();
});
};
o.prototype.changeEmploymentState = function() {
this.employment = 1;
this.btns[0].getComponentInChildren(cc.Label).string = a.getText(1268);
};
o.prototype.reqFinish = function() {
l.FishingModel.reqFinish(this.npcid);
};
o.prototype.updateView = function() {
var t = this.timeElapsed / l.FishingModel.getTotalTime(), e = this.progressBar.width;
this.progress.width = t * e;
this.updateClock();
};
o.prototype.updateClock = function() {
var t = Math.floor(this.timeElapsed / 3600), e = Math.floor((this.timeElapsed - 3600 * t) / 60), o = Math.floor(this.timeElapsed % 60), i = e >= 10 ? e.toString() : "0" + e, s = o >= 10 ? o.toString() : "0" + o, n = t >= 10 ? t.toString() : "0" + t;
this.labelSuss.getComponent(cc.Label).string = a.getText(658) + n + ":" + i + ":" + s;
};
o.prototype.onUpLv = function() {};
o.prototype.onChangeSitSp = function(t) {
this.setSpriteFrame(this.sitSp, t);
};
o.prototype.onChangeSpineNode = function(t, e, o, i, s, n) {
void 0 === e && (e = 1);
void 0 === i && (i = !0);
void 0 === s && (s = null);
void 0 === n && (n = !0);
this.sitSp.active = !0;
this.setSkeletonData(this.spineNode, t, o, e, 0, s, i, n);
};
o.prototype.playerSpineAction = function(t) {
this.spineNode.getComponent(sp.Skeleton).setAnimation(0, t, !0);
};
o.prototype.update = function() {
if (this.isFishing) {
var t = g.TimeMgr.getSTimestamp(), e = .001 * (t - this.timestamp);
this.timestamp = t;
this.timeElapsed += e;
if (this.timeElapsed >= l.FishingModel.getTotalTime()) {
this.timeElapsed = l.FishingModel.getTotalTime();
this.isFishing = !1;
this.reqFinish();
}
this.updateView();
}
};
o.prototype.onDestroy = function() {
this.unschedule(this.startNextFishAnim);
e.prototype.onDestroy.call(this);
};
o.prototype.onShowInn = function() {
I.InnManageModel.openInn(!0);
};
return n([ C ], o);
}(y.UIComponent);
o.FishingIngUI = _;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/SoundMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/FishingModel": void 0,
"../../../../scripts/models/InnManageModel": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/WorldChatModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../../scripts3/model3/RedPacketModel": void 0,
"../../../../scripts3/model3/RogueModel": void 0
} ],