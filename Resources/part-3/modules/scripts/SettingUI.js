SettingUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ca687XxD4FE456EWjWa9kiK", "SettingUI");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
}, a = this && this.__read || function(t, e) {
var o = "function" == typeof Symbol && t[Symbol.iterator];
if (!o) return t;
var i, n, r = o.call(t), a = [];
try {
for (;(void 0 === e || e-- > 0) && !(i = r.next()).done; ) a.push(i.value);
} catch (t) {
n = {
error: t
};
} finally {
try {
i && !i.done && (o = r.return) && o.call(r);
} finally {
if (n) throw n.error;
}
}
return a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SettingUI = void 0;
var s = t("../../uicomponents/UIComponent"), l = t("../../../mgrs/GameSettings"), c = t("../../../mgrs/BundleMgr"), p = t("../../../core/ui/mgrs/PopUpMgr"), h = t("../../../gameconfigs/AppData"), u = t("../../../gameconfigs/LangMgr"), f = t("../../uicomponents/Alert"), d = t("../../../models/NoticeModel"), g = t("../../../models/vos/RoleBaseInfo"), m = t("../../../models/ColorVerModel"), y = t("../../../mgrs/GSceneMgr"), v = t("../../../models/UserModel"), _ = t("../../../mgrs/LocalStorageMgr"), S = t("../../../models/RoleOtherInfo"), M = t("../../../mgrs/SoundMgr"), I = t("../../../core/events/MessageCenter"), E = t("../../../utils/EvName"), T = t("../../../models/GameStates"), b = t("../../../models/CrossServiceModel"), C = t("../../../models/NewYearActiveModel"), A = t("../../../gameconfigs/CFMgr"), k = t("../../../mgrs/LayerMgr"), N = t("../../../models/AdModel"), R = t("../../../models/SchoolSquareModel"), D = t("../../../models/BytedanceModel"), P = t("../../../mgrs/LoginMgr"), O = t("../../../models/WeiXinQQModel"), B = t("../../../net/NetMgr"), w = t("../../../net/HttpConst"), L = t("../../uicomponents/Screenshot"), U = cc._decorator, x = U.ccclass, F = U.property, H = function(e) {
n(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.actionBtnLabel = null;
t.effectCtrl = null;
t.volumeCtrl = null;
t.emailTip = null;
t.specialTitle = null;
t.adBtn = null;
t.accountBtn = null;
t.btnPrivacy = null;
t.infoPrlNode = null;
t.unsubBtn = null;
t.transferBtn = null;
t.effectBar = null;
t.volumeBar = null;
t.rogue = !1;
t.prefabName = "network/SettingUI";
t.time_0 = -1;
t.time_1 = -1;
t.oldBd = null;
t.lastWatchTs = 0;
t.needTime = 0;
t._stopped = !1;
t.autoFightLabel = null;
return t;
}
o.prototype.onLoad = function() {
var t = this;
e.prototype.onLoad.call(this);
this.specialTitle = this.getPathByNode("Bg_2/Button_4/Background/Label").getComponent(cc.Label);
this.actionBtnLabel = this.getPathByNode("Bg_2/Button_1/Background/Label").getComponent(cc.Label);
var o = this.getPathByNode("Bg_2/Button_4");
this.addButtonListen(o, this, this.onClickServerBtn);
this.transferBtn = this.getPathByNode("Bg_2/layout/transferBtn");
this.transferBtn.active = S.RoleOtherInfo.transferCode.length > 0 || S.RoleOtherInfo.waitBind;
this.unsubBtn = this.getPathByNode("Bg_2/unsubBtn");
this.unsubBtn.active = S.RoleOtherInfo.getLogOffBtnState();
this.btnPrivacy.active = "tw" != h.lang && !P.LoginMgr.checkMiniGame();
this.addButtonListen(this.btnPrivacy, this, this.onClickPrivacy);
if (cc.sys.isNative && "zh" == h.lang && !P.LoginMgr.checkMiniGame()) {
8 == h.platformID ? this.infoPrlNode.active = !0 : P.LoginMgr.checkPlv("3.1.2") && (this.infoPrlNode.active = !0);
this.addButtonListen(this.infoPrlNode, this, this.onClickInfoPrivacy);
}
var i = l.default.actionMode;
this.actionBtnLabel.string = u.getText(1158) + u.getText([ 8054, 8055, 8056 ][i]);
this.emailTip.active = S.RoleOtherInfo.emailState > 0;
this.specialTitle.string = u.getText("tw" == h.lang ? 704 : 6238);
if (cc.sys.platform == cc.sys.BYTEDANCE_GAME) {
D.ByteDanceModel.initAd();
D.ByteDanceModel.createContactButton();
if (D.ByteDanceModel.isAddShortcut) {
(n = this.getPathByNode("Bg_2/Button_4/Background")).addComponent(cc.Button);
this.getPathByNode("Bg_2/Button_4/Background/Label").getComponent(cc.Label).string = "添加至桌面";
this.addButtonListen(n, this, this.onAddShortcutBack);
} else {
var n;
(n = this.getPathByNode("Bg_2/Button_4")).active = !1;
}
this.adBtn.active = !1;
this.setSpriteFrame(this.adBtn.getChildByName("Background"), "ui/other/AD", !0, function() {
t.adBtn.active = S.RoleOtherInfo.getAdBtnState();
});
} else if (cc.sys.platform == cc.sys.WECHAT_GAME) {
O.WeiXinQQModel.initAd();
this.adBtn.active = S.RoleOtherInfo.getAdBtnState();
O.WeiXinQQModel.createShareFriendBtn();
} else cc.sys.platform == cc.sys.VIVO_GAME && this.vivoAddShortcut();
this.accountBtn.active = !1;
if (2 == h.platformID && 28 == parseInt(h.platfStr)) this.accountBtn.active = !0; else if ("meple1009" == h.platfStr) {
this.accountBtn.active = !0;
this.accountBtn.getComponentInChildren(cc.Label).string = u.getText(479);
}
5 == h.platformID && "huaweih5" == h.platfStr && (this.getPathByNode("Bg_2/Button_9").active = !1);
this.autoFightLabel = this.getPathByNode("Bg_2/Button_10/Background/Label").getComponent(cc.Label);
this.autoFightLabel.string = 0 == S.RoleOtherInfo.autoFightState ? u.getText(6015728) : u.getText(6015729);
};
o.prototype.showRogue = function() {
this.rogue = !0;
for (var t = [], e = [ 1, 4, 6, 9 ], o = 0; o < 10; o++) {
var i = this.getPathByNode("Bg_2/Button_" + o);
t.push(i);
var n = e.indexOf(o) >= 0;
i.getComponent(cc.Button).interactable = n;
if (!n) {
var r = i.getChildByName("Background");
r.color = cc.color(200, 200, 200);
r.getChildByName("Label").opacity = 100;
}
}
t[6].getComponentInChildren(cc.Label).string = u.getText(6003679);
var a = t[6].getComponent(cc.Button);
a.clickEvents.length = 0;
var s = new cc.Button.EventHandler();
s.target = this.node;
s.component = "SettingUI";
s.handler = "onClickRogueSkill";
a.clickEvents.push(s);
this.getPathByNode("Bg_2/layout").active = !1;
this.btnPrivacy.active = !1;
this.unsubBtn.active = !1;
this.infoPrlNode.active = !1;
};
o.prototype.onClickRogueSkill = function() {
var e = new Promise(function(t) {
c.default.prefabs.load("network/settingUI/IllustrationUI", cc.Prefab, function(e, o) {
t(o);
});
}), o = Promise.resolve().then(function() {
return t("../../../../scripts3/model3/RogueModel");
}).then(function(t) {
return t.RogueModel;
});
Promise.all([ e, o ]).then(function(t) {
var e = a(t, 2), o = e[0], i = e[1], n = cc.instantiate(o);
n.getComponent("IllustrationUI").setData(i.season);
p.PopUpMgr.addPopUp(n, k.LayerMgr.popUpLayer, 1, !1);
});
};
o.prototype.onClickInfoPrivacy = function() {
if (8 == h.platformID) {
var t = "https://u8sdk.maple-game.com/server/privacy/list?userid=" + P.LoginMgr.sdkUserId + "&token=" + P.LoginMgr.token;
d.NoticeModel.openAgreementUI(t, "");
} else {
cc.log("-----------");
P.LoginMgr.openPersonInfo();
}
};
o.prototype.onClickPrivacy = function() {
if (P.LoginMgr.checkMiniGame()) c.default.prefabs.load("Login/SpecialAgreementUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("SpecialAgreementUI").setShowData(u.getText(7233), u.getText(8823));
p.PopUpMgr.addPopUp(o, k.LayerMgr.topLayer);
}); else {
var t = A.getItem("0", "userInfo").privacy;
if ("tw" == h.lang) t = A.getItem("tw", "userInfo").privacy; else {
var e = A.getItem(h.platfStr.toString(), "userInfo");
e && (t = e.privacy);
}
d.NoticeModel.openAgreementUI(t, u.getText(7233));
}
};
o.prototype.start = function() {
var t = this;
this._stopped = !1;
this.time_0 = -1;
this.time_1 = -1;
this.node.getComponent(cc.Widget).updateAlignment();
this.volumeCtrl.getComponent(cc.Widget).updateAlignment();
this.effectCtrl.getComponent(cc.Widget).updateAlignment();
this.effectBar = this.effectCtrl.node.getChildByName("Mask");
this.volumeBar = this.volumeCtrl.node.getChildByName("Mask");
this.volumeCtrl.progress = l.default.musicVolume;
this.effectCtrl.progress = l.default.effectVolume;
this.onCtrlVolume(this.effectCtrl, "1");
this.onCtrlVolume(this.volumeCtrl, "0");
this.adBtn.active = S.RoleOtherInfo.getAdBtnState();
this.lastWatchTs = N.AdModel.getLastWatchTs();
var e = Date.now() - this.lastWatchTs > 1e3 * this.needTime;
this.adBtn.getComponent(cc.Button).interactable = e;
this.effectCtrl.handle.node.on(cc.Node.EventType.TOUCH_CANCEL, function() {
t.onSlideOver(1);
});
this.volumeCtrl.handle.node.on(cc.Node.EventType.TOUCH_CANCEL, function() {
t.onSlideOver(0);
});
this.effectCtrl.handle.node.on(cc.Node.EventType.TOUCH_END, function() {
t.onSlideOver(1);
});
this.volumeCtrl.handle.node.on(cc.Node.EventType.TOUCH_END, function() {
t.onSlideOver(0);
});
this.changeSlider();
};
o.prototype.vivoAddShortcut = function() {
var t = this;
qg.hasShortcutInstalled({
success: function(e) {
if (e) {
console.log("vivo已创建桌面");
(o = t.getPathByNode("Bg_2/Button_4")).active = !1;
} else {
console.log("vivo未创建桌面");
var o;
(o = t.getPathByNode("Bg_2/Button_4/Background")).addComponent(cc.Button);
t.getPathByNode("Bg_2/Button_4/Background/Label").getComponent(cc.Label).string = "添加至桌面";
t.addButtonListen(o, t, t.onAddVivoShortcutBack);
}
}
});
};
o.prototype.onAddVivoShortcutBack = function() {
var t = this;
qg.hasShortcutInstalled({
success: function(e) {
if (e) {
t.getPathByNode("Bg_2/Button_4").active = !1;
f.default.show("已添加到桌面");
} else qg.installShortcut({
success: function() {
console.log("vivo桌面创建成功");
f.default.show("添加成功");
t.getPathByNode("Bg_2/Button_4").active = !1;
}
});
}
});
};
o.prototype.onAddShortcutBack = function() {
var t = this;
D.ByteDanceModel.addShortcut(function() {
f.default.show("添加成功");
t.getPathByNode("Bg_2/Button_4").active = !1;
});
};
o.prototype.onSlideOver = function(t) {
var e = 1 == t ? this.effectCtrl : this.volumeCtrl, o = 1 == t ? this.effectBar : this.volumeBar, i = e.progress, n = e.node.getContentSize();
o.setContentSize(n.width * i, n.height);
0 == t ? M.SoundMgr.changeMusicVolume(i) : M.SoundMgr.changeEffectVolume(i);
l.default.save();
cc.log("slider moved to " + i);
};
o.prototype.changeSlider = function() {
try {
var t = this.volumeCtrl.progress, e = this.effectCtrl.progress;
if (this.time_0 != t) {
this.time_0 = t;
M.SoundMgr.changeMusicVolume(t);
var o = this.volumeCtrl.node.getContentSize();
this.volumeBar.setContentSize(o.width * t, o.height);
}
if (this.time_1 != e) {
this.time_1 = e;
M.SoundMgr.changeEffectVolume(e);
o = this.effectCtrl.node.getContentSize();
this.effectBar.setContentSize(o.width * e, o.height);
}
} catch (t) {
this._stopped = !0;
f.default.show(t.stack);
}
};
o.prototype.update = function() {
this._stopped || this.changeSlider();
};
o.prototype.addEventListeners = function() {
I.MessageCenter.on(E.EvName.EMAIL_STATE_EVENT, this.onUpdateEmailEvent, this);
I.MessageCenter.on(w.HttpConst.ACCOUNT_LOG_OFF, this.onLogOffEvt, this);
};
o.prototype.removeEventListeners = function() {
I.MessageCenter.off(E.EvName.EMAIL_STATE_EVENT, this.onUpdateEmailEvent, this);
I.MessageCenter.off(w.HttpConst.ACCOUNT_LOG_OFF, this.onLogOffEvt, this);
};
o.prototype.onLogOffEvt = function(t, e) {
if (1 == e.eRet) {
I.MessageCenter.cleanup();
cc.game.restart();
M.SoundMgr.stopMusic();
M.SoundMgr.stopEffects();
}
};
o.prototype.onClickServerBtn = function() {
P.LoginMgr.openCustomerSystem(!0);
};
o.prototype.onClickBtn = function(e, o) {
var i = this, n = e.target.getComponent(cc.Button);
n.interactable = !1;
var r = parseInt(o), a = "";
switch (r) {
case 0:
a = "SetRandomNpcUI";
break;

case 1:
var s = (l.default.actionMode + 1) % 3;
l.default.actionMode = s;
l.default.save();
l.default.actionMode;
this.actionBtnLabel.string = u.getText(1158) + u.getText([ 8054, 8055, 8056 ][s]);
break;

case 2:
a = "OnlineRewardUI";
S.RoleOtherInfo.emailState = 0;
I.MessageCenter.dispatch(E.EvName.REFRESH_EMAIL_STATE_EVENT, {});
break;

case 3:
f.default.show(S.RoleOtherInfo.welfareCode, [ {
flag: 0,
name: u.getText(6001714)
} ], function(t) {
0 == t && L.Screenshot.copyToClipBoard(S.RoleOtherInfo.welfareCode);
}, u.getText(6001717));
break;

case 5:
n.interactable = !0;
if (R.SchoolSquareModel.intoSchool > 0) {
f.default.show(u.getText(7599));
return;
}
var d = A.getItem(y.GSceneMgr.getCurSceneID(), "map");
if (1 == y.GSceneMgr.mode || 2 == d.type1) {
f.default.show(u.getText("4105"));
return;
}
if (!C.NewYearActiveModel.judgeMapId(y.GSceneMgr.getCurSceneID())) {
f.default.show(u.getText(6153));
return;
}
var g = u.getText(4010);
0 == m.ColorVerModel.colorState && (g = u.getText(4009));
f.default.show(g, [ {
flag: 0,
name: u.getText(10839)
}, {
flag: 1,
name: u.getText(10840)
} ], function(t) {
if (0 == t) {
var e = m.ColorVerModel.colorState > 0 ? 0 : 1;
m.ColorVerModel.colorState = e;
y.GSceneMgr.removePlayer();
y.GSceneMgr.clearPlayer();
p.PopUpMgr.cleanup(!0);
var o = y.GSceneMgr.getCurSceneID(), i = cc.instantiate(c.default.prefabs.get("gamemap/sceneloading", cc.Prefab));
cc.find("Label", i).getComponent(cc.Label).string = "初次切换会有卡顿哦...";
p.PopUpMgr.addPopUp(i, k.LayerMgr.popUpLayer);
Promise.all([ c.default.loadBundle(m.ColorVerModel.colorState > 0 ? "blackRes" : "colorRes"), c.default.loadBundle(m.ColorVerModel.colorState > 0 ? "blackavatars" : "coloravatars") ]).then(function(t) {
p.PopUpMgr.removePopUp(i);
c.default.colorBd = t[0];
c.default.avatars = t[1];
I.MessageCenter.dispatch(E.EvName.SAVE_FOUR_OPENER_EVENT);
var e = y.GSceneMgr.go2Scene(o, cc.v3(v.UserModel.playerPos.x, v.UserModel.playerPos.y), !1, !0);
e instanceof Promise && e.then(function() {
I.MessageCenter.dispatch(E.EvName.SHOW_FOUTPEOPLE_EVENT);
});
});
}
});
break;

case 6:
a = "IllustrationUI";
break;

case 7:
a = "SignalCdkUI";
break;

case 8:
a = "RaidersGameUI";
break;

case 9:
var _ = 799;
switch (h.mode) {
case h.M_NATIVE:
0 != h.platformID && (_ = 1170);
"1750" == h.platfStr && (_ = 1170);
break;

case h.M_WEB:
_ = 1170;
}
c.default.prefabs.load("network/settingUI/AboutGame/AboutGameUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.getComponent("AboutGameUI").setString(u.getText(_));
p.PopUpMgr.addPopUp(o, k.LayerMgr.popUpLayer, p.Modal.Translucent, !0);
});
break;

case 10:
this.clearPlayerLoadcationData(n);
break;

case 11:
this.checkLangAdState() ? c.default.prefabs.load("ShareRewardUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
p.PopUpMgr.addPopUp(o, k.LayerMgr.topLayer, 1, !1);
o.addComponent("ShareAdReward").setRewardData(1, function() {
i.adBtn.getComponent(cc.Button).interactable = !1;
});
}) : f.default.show(u.getText(6001883));
break;

case 12:
"meple1009" == h.platfStr && cc.sys.os == cc.sys.OS_ANDROID ? f.default.show(u.getText(598), [ {
flag: 0,
name: u.getText("580")
}, {
flag: 1,
name: u.getText("579")
} ], function(t) {
1 == t && jsb.reflection.callStaticMethod("com/maple/madherogo/AppActivity", "login_out", "()V");
}) : 2 == h.platformID && 28 == parseInt(h.platfStr) && cc.assetManager.getBundle("accountTransferBundle").load("HuaweiPhonePanel", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
p.PopUpMgr.addPopUp(o, k.LayerMgr.popUpLayer);
o.addComponent("HuaweiPhonePanel");
});
break;

case 13:
c.default.prefabs.load("network/settingUI/PushUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
p.PopUpMgr.addPopUp(o, k.LayerMgr.topLayer, p.Modal.Transparent);
});
break;

case 14:
cc.assetManager.getBundle("accountTransferBundle").load("AccountTransferUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("AccountTransferUI");
p.PopUpMgr.addPopUp(o, k.LayerMgr.popUpLayer, 1, !0);
});
break;

case 15:
cc.assetManager.getBundle("accountTransferBundle"), g = u.getText(6001033);
f.default.show(g, [ {
name: u.getText(332),
flag: 0
}, {
name: u.getText(333),
flag: 1
} ], function(t) {
if (0 == t) {
var e = u.getText(6001034);
f.default.showPrompt(e, function() {
B.NetMgr.http.sendReqWithMask(w.HttpConst.ACCOUNT_LOG_OFF, {});
}, 5);
}
});
break;

case 16:
0 == S.RoleOtherInfo.autoFightState ? S.RoleOtherInfo.autoFightState = 1 : S.RoleOtherInfo.autoFightState = 0;
this.autoFightLabel.string = 0 == S.RoleOtherInfo.autoFightState ? u.getText(6015728) : u.getText(6015729);
Promise.resolve().then(function() {
return t("../../../../scripts3/model3/AutoFightNpcModel");
}).then(function(t) {
t.AutoFightNpcModel.reqSetState(S.RoleOtherInfo.autoFightState);
});
break;

default:
cc.log("SettingUI page dosen't have this button");
}
a.length < 1 ? n.interactable = !0 : c.default.prefabs.load("network/settingUI/" + a, cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
n.interactable = !0;
p.PopUpMgr.addPopUp(o, k.LayerMgr.popUpLayer, 1, "IllustrationUI" != a);
});
};
o.prototype.onCtrlVolume = function() {};
o.prototype.onUpdateEmailEvent = function() {
this.emailTip.active = S.RoleOtherInfo.emailState > 0;
};
o.prototype.clearPlayerLoadcationData = function() {
b.CrossServiceModel.isEnterCrossServer() || f.default.show(u.getText("4477"), [ {
flag: 0,
name: u.getText("332")
}, {
flag: 1,
name: u.getText("333")
} ], function(t) {
if (0 == t) {
_.LocalStorageMgr.removeItem(g.RoleBaseInfo.roleID + "$#&A");
_.LocalStorageMgr.removeItem(g.RoleBaseInfo.roleID + "$#&T");
_.LocalStorageMgr.clearData();
cc.sys.localStorage.removeItem("lang");
T.GameStates.destroy();
var e = (jsb.fileUtils ? jsb.fileUtils.getWritablePath() : "/") + "hotfix/";
jsb.fileUtils.removeDirectory(e);
f.default.show(u.getText("8950"), [ {
flag: 0,
name: u.getText("579")
} ], function() {
I.MessageCenter.cleanup();
cc.game.restart();
M.SoundMgr.stopMusic();
M.SoundMgr.stopEffects();
});
}
});
};
o.prototype.onClickLang = function() {
c.default.prefabs.load("language/languagelist", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("LanguageUI");
p.PopUpMgr.addPopUp(o, k.LayerMgr.popUpLayer, 1, !0);
});
};
o.prototype.checkPlv = function(t) {
for (var e = [ 3, 0, 1 ], o = t.split("."), i = 0; i < o.length; i++) {
var n = parseInt(o[i]);
if (n > e[i]) return !0;
if (n < e[i]) return !1;
}
return !1;
};
o.prototype.checkLangAdState = function() {
return 0 != h.platformID || "zh" != h.lang || this.checkPlv(h.pkgVersion);
};
o.prototype.onDestroy = function() {
e.prototype.onDestroy.call(this);
D.ByteDanceModel.deleteContactButton();
O.WeiXinQQModel.deleteFriendButton();
this._stopped = !0;
};
r([ F(cc.Label) ], o.prototype, "actionBtnLabel", void 0);
r([ F(cc.Slider) ], o.prototype, "effectCtrl", void 0);
r([ F(cc.Slider) ], o.prototype, "volumeCtrl", void 0);
r([ F(cc.Node) ], o.prototype, "emailTip", void 0);
r([ F(cc.Label) ], o.prototype, "specialTitle", void 0);
r([ F(cc.Node) ], o.prototype, "adBtn", void 0);
r([ F(cc.Node) ], o.prototype, "accountBtn", void 0);
r([ F(cc.Node) ], o.prototype, "btnPrivacy", void 0);
r([ F(cc.Node) ], o.prototype, "infoPrlNode", void 0);
return r([ x ], o);
}(s.UIComponent);
o.SettingUI = H;
cc._RF.pop();
}, {
"../../../../scripts3/model3/AutoFightNpcModel": void 0,
"../../../../scripts3/model3/RogueModel": void 0,
"../../../core/events/MessageCenter": "MessageCenter",
"../../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../../gameconfigs/AppData": "AppData",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../mgrs/BundleMgr": "BundleMgr",
"../../../mgrs/GSceneMgr": "GSceneMgr",
"../../../mgrs/GameSettings": "GameSettings",
"../../../mgrs/LayerMgr": "LayerMgr",
"../../../mgrs/LocalStorageMgr": "LocalStorageMgr",
"../../../mgrs/LoginMgr": "LoginMgr",
"../../../mgrs/SoundMgr": "SoundMgr",
"../../../models/AdModel": "AdModel",
"../../../models/BytedanceModel": "BytedanceModel",
"../../../models/ColorVerModel": "ColorVerModel",
"../../../models/CrossServiceModel": "CrossServiceModel",
"../../../models/GameStates": "GameStates",
"../../../models/NewYearActiveModel": "NewYearActiveModel",
"../../../models/NoticeModel": "NoticeModel",
"../../../models/RoleOtherInfo": "RoleOtherInfo",
"../../../models/SchoolSquareModel": "SchoolSquareModel",
"../../../models/UserModel": "UserModel",
"../../../models/WeiXinQQModel": "WeiXinQQModel",
"../../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../../net/HttpConst": "HttpConst",
"../../../net/NetMgr": "NetMgr",
"../../../utils/EvName": "EvName",
"../../uicomponents/Alert": "Alert",
"../../uicomponents/Screenshot": "Screenshot",
"../../uicomponents/UIComponent": "UIComponent"
} ],