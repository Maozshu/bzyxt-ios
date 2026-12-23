SvrSelectView: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "126e8/I2Y1DErsb2AZIpSzJ", "SvrSelectView");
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
o.SvrSelectView = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/AppData"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/utils/EvName"), p = t("../../../scripts/models/ServerListModel"), h = t("../../../scripts/net/NetMgr"), d = t("../../../scripts/mgrs/BundleMgr"), u = t("../../../scripts/core/ui/mgrs/PopUpMgr"), g = t("../../../scripts/models/LoginModel"), f = t("../../../scripts/gui/uicomponents/UIComponent"), m = t("../../../scripts/models/SServerFightModel"), v = t("../../../scripts/models/RoleOtherInfo"), y = t("../../../scripts/models/NoticeModel"), I = t("../../../scripts/models/CrossServiceModel"), b = t("../../../scripts/mgrs/SoundMgr"), C = t("../../../scripts/mgrs/LayerMgr"), _ = t("../../../scripts/gui/uicomponents/Alert"), M = t("../../../scripts/mgrs/LoginMgr"), B = t("../../../scripts/mgrs/GSceneMgr"), N = t("../../../scripts/models/BytedanceModel"), S = t("../../../scripts/models/WeiXinQQModel"), T = t("../../../scripts/models/vos/RoleBaseInfo"), L = t("../../../scripts/gameconfigs/CFMgr"), P = t("../../../scripts/gameconfigs/Platform"), U = cc._decorator, k = U.ccclass, E = U.property, R = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bg = null;
e.selectedSvrBtnLabel = null;
e.popLayer = null;
e.serverID = null;
e.togBtn = null;
e.label1 = null;
e.labBtn2 = null;
e.labBtn3 = null;
e.prolLabel = null;
e.ageTip = null;
e.isClickState = !0;
e.serverBtn = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
cc.game.on(cc.game.EVENT_SHOW, function() {
b.SoundMgr.pauseMusic();
});
cc.game.on(cc.game.EVENT_SHOW, function() {
b.SoundMgr.resumeMusic();
});
if ("zh" != a.lang && "tw" != a.lang) {
this.label1.active = !1;
cc.sys.localStorage.setItem("license", 1);
this.togBtn.node.active = !1;
this.labBtn2.node.active = !1;
this.labBtn3.node.active = !1;
} else {
var e = cc.sys.localStorage.getItem("license");
this.togBtn.isChecked = e && 1 == parseInt(e);
}
if (cc.sys.platform != cc.sys.VIVO_GAME && M.LoginMgr.checkMiniGame()) {
this.getPathByNode("bg/Sprite").active = !1;
cc.sys.localStorage.setItem("license", 1);
}
this.serverBtn = this.getPathByNode("bg/serverBtn");
this.addButtonListen(this.serverBtn, this, this.onClickServerBtn);
if (cc.sys.platform == cc.sys.BYTEDANCE_GAME) {
this.serverBtn.active = !1;
N.ByteDanceModel.createContactButton();
}
("1750" == a.platfStr || 0 == a.platformID && cc.sys.isNative && "zh" == a.lang || cc.sys.os == cc.sys.OS_IOS && "zh" == a.lang) && this.setSpriteFrame(this.getPathByNode("Age"), "ui/login/ageTip_dy1");
"zh" != a.lang || M.LoginMgr.checkMiniGame() || a.platfStr == P.HUAREN || this.prolLabel && (this.prolLabel.active = !0);
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(l.EvName.ON_GET_SERVER_LIST, this.onGetSvrList, this);
c.MessageCenter.on(l.EvName.ON_SERVER_SELECT, this.onSelectSvr, this);
c.MessageCenter.on(l.EvName.START_CREATE_ROLE, this.onStartCreateRole, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(l.EvName.ON_GET_SERVER_LIST, this.onGetSvrList, this);
c.MessageCenter.off(l.EvName.ON_SERVER_SELECT, this.onSelectSvr, this);
c.MessageCenter.off(l.EvName.START_CREATE_ROLE, this.onStartCreateRole, this);
};
e.prototype.onClickServerBtn = function() {
M.LoginMgr.openCustomerSystem();
};
e.prototype.onEnable = function() {
b.SoundMgr.playBgMusic("login");
};
e.prototype.onStartCreateRole = function() {
this.bg.active = !1;
};
e.prototype.showStart = function() {
this.bg.active = !0;
};
e.prototype.onSelectSvr = function(t, e) {
this.setServer(e);
};
e.prototype.onGetSvrList = function() {
var t = p.sListModel.autoSelect();
this.setServer(t);
var e = this;
M.LoginMgr.isMiniIos(2) || d.default.loadFrom(d.default.prefabs, "notice/SmallNoticeUI", cc.Prefab).then(function(t) {
var o = cc.instantiate(t);
u.PopUpMgr.addPopUp(o, C.LayerMgr.topLayer, 1, !0);
e.showUpdateApk();
});
};
e.prototype.showUpdateApk = function() {
var t = p.sListModel.tapVersion;
"zh" == a.lang && 0 == a.platformID && cc.sys.isNative && cc.sys.os == cc.sys.OS_ANDROID && "meple100221" == a.platfStr && M.LoginMgr.checkPlv("3.1.1") && this.checkPlv(t) && _.default.show("亲爱的玩家，游戏已有最新版本，快来更新体验吧！", [ {
flag: 0,
name: "取消"
}, {
flag: 1,
name: "更新"
} ], function(t) {
1 == t && M.LoginMgr.openTapUpdateApk();
}, "", !1);
};
e.prototype.setServer = function(t) {
this.serverID = t[0];
m.SServerFightModel.curSeverID = t[0];
var e = {
index: 0
};
e.svrList = [ t[1] ];
p.sListModel.svrCfg && (e.svrList = p.sListModel.svrCfg[this.serverID]);
h.NetMgr.http.setUrlAndPort(e, t[3], t[0]);
h.NetMgr.loginHttp.setUrlAndPort(e, t[2], t[0]);
T.RoleBaseInfo.serverId = t[0];
T.RoleBaseInfo.serverName = t[5];
this.selectedSvrBtnLabel.string = t[5];
v.RoleOtherInfo.serverName = t[5];
I.CrossServiceModel.saveServerUrl(t);
p.sListModel.svrUrl = e;
};
e.prototype.checkPlv = function(t) {
for (var e = t.split("."), o = a.pkgVersion.split("."), i = 0; i < o.length; i++) {
var s = parseInt(o[i]), n = parseInt(e[i]);
if (s < n) return !0;
if (s > n) return !1;
}
return !1;
};
e.prototype.start = function() {
cc.sys.platform == cc.sys.BYTEDANCE_GAME ? p.sListModel.reqDouYinSvList() : cc.sys.platform == cc.sys.WECHAT_GAME ? S.WeiXinQQModel.isWeiXinSdk() && p.sListModel.reqWeiXinWSvList() : p.sListModel.reqSvList();
this.serverID = 0;
};
e.prototype.onEnterGame = function() {
B.GSceneMgr.clearPlayer();
B.GSceneMgr.destroy();
cc.sys.platform == cc.sys.BYTEDANCE_GAME ? N.ByteDanceModel.login(this.checkLicense.bind(this)) : cc.sys.platform == cc.sys.WECHAT_GAME ? S.WeiXinQQModel.login(this.checkLicense.bind(this)) : this.checkLicense();
};
e.prototype.checkLicense = function() {
var t = this, e = cc.sys.localStorage.getItem("license");
if (e && 1 == parseInt(e)) {
if (0 == this.serverID) {
_.default.show(r.getText(1084));
return;
}
if (this.isClickState) {
this.isClickState = !1;
g.loginModel.login(M.LoginMgr.getLoginParam());
this.serverID && p.sListModel.reqLogSvSelection(this.serverID);
this.delay(1).then(function() {
t.isClickState = !0;
});
}
} else _.default.show(r.getText(7235));
};
e.prototype.onToggle = function() {
var t = cc.sys.localStorage.getItem("license");
cc.sys.localStorage.setItem("license", t && 1 == parseInt(t) ? 0 : 1);
};
e.prototype.onPrivacy = function() {
if (M.LoginMgr.checkMiniGame()) d.default.prefabs.load("Login/SpecialAgreementUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("SpecialAgreementUI").setShowData(r.getText(7233), r.getText(8823));
u.PopUpMgr.addPopUp(o, C.LayerMgr.topLayer);
}); else {
var t = L.getItem("0", "userInfo").privacy;
if ("tw" == a.lang) t = L.getItem("tw", "userInfo").privacy; else {
var e = L.getItem(a.platfStr.toString(), "userInfo");
e && (t = e.privacy);
}
y.NoticeModel.openAgreementUI(t, r.getText(7233));
}
};
e.prototype.onLicense = function() {
if (M.LoginMgr.checkMiniGame()) d.default.prefabs.load("Login/SpecialAgreementUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("SpecialAgreementUI").setShowData(r.getText(7234), r.getText(8824));
u.PopUpMgr.addPopUp(o, C.LayerMgr.topLayer);
}); else {
var t = L.getItem("0", "userInfo").user;
if ("tw" == a.lang) t = L.getItem("tw", "userInfo").user; else {
var e = L.getItem(a.platfStr.toString(), "userInfo");
e && (t = e.user);
}
y.NoticeModel.openAgreementUI(t, r.getText(7234));
}
};
e.prototype.onAgeLimit = function() {
"1750" == a.platfStr || 0 == a.platformID && cc.sys.isNative && "zh" == a.lang || cc.sys.os == cc.sys.OS_IOS && "zh" == a.lang ? _.default.show(r.getText("8101_dy1")) : _.default.show(r.getText(8101));
};
e.prototype.onSelectSvrClick = function() {
d.default.prefabs.load("SvrListView", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
u.PopUpMgr.addPopUp(o, C.LayerMgr.topLayer, 1);
});
};
e.prototype.onNoticeClick = function() {
if (!M.LoginMgr.isMiniIos(2)) {
C.LayerMgr.bulletTitleLayer = C.LayerMgr.topLayer;
y.NoticeModel.showLoginUI();
}
};
e.prototype.onPrlLicense = function() {
cc.sys.openURL("https://beian.miit.gov.cn");
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
N.ByteDanceModel.deleteContactButton();
};
n([ E(cc.Node) ], e.prototype, "bg", void 0);
n([ E(cc.Label) ], e.prototype, "selectedSvrBtnLabel", void 0);
n([ E(cc.Node) ], e.prototype, "popLayer", void 0);
n([ E(cc.Toggle) ], e.prototype, "togBtn", void 0);
n([ E(cc.Node) ], e.prototype, "label1", void 0);
n([ E(cc.Button) ], e.prototype, "labBtn2", void 0);
n([ E(cc.Button) ], e.prototype, "labBtn3", void 0);
n([ E(cc.Node) ], e.prototype, "prolLabel", void 0);
return n([ k ], e);
}(f.UIComponent);
o.SvrSelectView = R;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gameconfigs/Platform": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/LoginMgr": void 0,
"../../../scripts/mgrs/SoundMgr": void 0,
"../../../scripts/models/BytedanceModel": void 0,
"../../../scripts/models/CrossServiceModel": void 0,
"../../../scripts/models/LoginModel": void 0,
"../../../scripts/models/NoticeModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SServerFightModel": void 0,
"../../../scripts/models/ServerListModel": void 0,
"../../../scripts/models/WeiXinQQModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/net/NetMgr": void 0,
"../../../scripts/utils/EvName": void 0
} ],