ChangeBirthModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bf95do9BYdKILRJNMSuxbyf", "ChangeBirthModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ChangeBirthModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../gui/uicomponents/Alert"), r = t("../net/HttpConst"), a = t("../gameconfigs/LangMgr"), s = t("../mgrs/BundleMgr"), l = t("../core/ui/mgrs/PopUpMgr"), c = t("../mgrs/LayerMgr"), p = t("../net/NetMgr"), h = t("./vos/RoleBaseInfo"), u = t("../utils/EvName"), f = t("../gameconfigs/CFMgr"), d = t("../mgrs/StoryDialogMgr"), g = function() {
function t() {
this.birthIdId = 0;
this.appearId = 0;
this.talentId = 0;
this.nBirthIdId = 0;
this.nAppearId = 0;
this.nTalentId = 0;
this.roleAttr = [];
this.sexId = -1;
}
t.prototype.init = function() {
this.birthIdId = 0;
this.appearId = 0;
this.talentId = 0;
this.nBirthIdId = 0;
this.nAppearId = 0;
this.nTalentId = 0;
this.roleAttr = [];
var t = this;
i.MessageCenter.on(r.HttpConst.GET_CREATE_ROLE_ACT, function(e, o) {
if (0 == o.eRet) n.default.show(a.getText(1093)); else if (1 == o.eRet) {
if (1 == h.RoleBaseInfo.sexState) {
t.birthIdId = o.birthId < 283 ? parseInt(o.birthId) + 4 : parseInt(o.birthId);
t.appearId = o.faceId < 302 ? parseInt(o.faceId) + 10 : parseInt(o.faceId);
} else {
t.birthIdId = o.birthId < 283 ? parseInt(o.birthId) : parseInt(o.birthId) - 4;
t.appearId = o.faceId < 302 ? parseInt(o.faceId) : parseInt(o.faceId) - 10;
}
t.talentId = o.talnetId;
s.default.prefabs.load("Login/ChangeIdUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
i.getComponent("ChangeIdUI").setData(o.createTime);
l.PopUpMgr.addPopUp(i, c.LayerMgr.popUpLayer);
});
} else 2 != o.eRet && 4 != o.eRet && 6 != o.eRet && 8 != o.eRet || n.default.show(a.getText(7231));
}, this);
i.MessageCenter.on(r.HttpConst.RESET_ROLE, function(e, o) {
if (0 == o.eRet) {
n.default.show(a.getText(1093));
i.MessageCenter.dispatch(u.EvName.RESET_ROLE);
} else if (1 == o.eRet) {
h.RoleBaseInfo.birthIdId = o.birthId;
h.RoleBaseInfo.appearId = o.faceId;
h.RoleBaseInfo.talentId = o.talnetId;
o.hasOwnProperty("rewardArray") && d.default.addShowRewardUI1(o.rewardArray, 0, {});
i.MessageCenter.dispatch(u.EvName.UPDATE_PLAYER_EVENT);
i.MessageCenter.dispatch(u.EvName.RESET_ROLE);
} else if (2 == o.eRet || 3 == o.eRet) {
n.default.show(a.getText(7231));
i.MessageCenter.dispatch(u.EvName.RESET_ROLE);
}
t.destroy();
}, this);
i.MessageCenter.on(r.HttpConst.GET_CREATE_INFO, function(e, o) {
if (2 == o.eRet) i.MessageCenter.dispatch(u.EvName.RECEIVE_CREATE_INFO); else if (1 == o.eRet) {
o.hasOwnProperty("birthId") && (t.birthIdId = o.birthId);
o.hasOwnProperty("faceId") && (t.appearId = o.faceId);
o.hasOwnProperty("talnetId") && (t.talentId = o.talnetId);
i.MessageCenter.dispatch(u.EvName.RECEIVE_CREATE_INFO);
} else cc.log("-----创角获取活动数据失败-----");
}, this);
};
t.prototype.getCreateInfo = function() {
p.NetMgr.http.sendRequest(r.HttpConst.GET_CREATE_INFO, {
roleID: h.RoleBaseInfo.roleID
});
};
t.prototype.getCreateRoleAct = function() {
p.NetMgr.http.sendRequest(r.HttpConst.GET_CREATE_ROLE_ACT, {
roleID: h.RoleBaseInfo.roleID
});
};
t.prototype.resetRole = function() {
this.roleAttr = [ h.RoleBaseInfo.armStrong, h.RoleBaseInfo.shenFa, h.RoleBaseInfo.bone, h.RoleBaseInfo.understanding ];
switch (h.RoleBaseInfo.talentId) {
case 314:
this.roleAttr[0] -= 10;
break;

case 315:
this.roleAttr[1] -= 10;
break;

case 316:
this.roleAttr[2] -= 10;
break;

case 317:
this.roleAttr[3] -= 10;
}
0 == this.nTalentId && (this.nTalentId = this.talentId);
0 == this.nBirthIdId && (this.nBirthIdId = this.birthIdId);
0 == this.nAppearId && (this.nAppearId = this.appearId);
var t = f.getItem(this.nTalentId, "creat_role"), e = this.roleAttr.slice();
if (t) {
var o = t.Award;
3 == o[0] && (e[o[1] - 1] += o[2]);
}
p.NetMgr.http.sendRequest(r.HttpConst.RESET_ROLE, {
roleID: h.RoleBaseInfo.roleID,
birthId: this.nBirthIdId,
faceId: this.nAppearId,
talenId: this.nTalentId,
roleAttr: e
});
};
t.prototype.checkPreBirthIdId = function(t) {
var e = 1, o = this.birthIdId, i = this.appearId;
o <= 282 ? e = 0 : i <= 301 && (e = 0);
this.sexId = e;
this.birthIdId > 0 ? h.RoleBaseInfo.birthIdId = t == e ? o : 0 == e ? o + 4 : o - 4 : h.RoleBaseInfo.birthIdId = 1 == t ? 286 : 282;
};
t.prototype.checkPreAppearId = function(t) {
var e = 1, o = this.appearId;
this.birthIdId;
o <= 301 && (e = 0);
this.sexId = e;
if (this.birthIdId > 0) {
var i = [ 279, 282 ], n = -4;
if (1 == t) {
i = [ 283, 286 ];
n = 4;
}
this.birthIdId <= i[1] && this.birthIdId >= i[0] ? h.RoleBaseInfo.birthIdId = this.birthIdId : h.RoleBaseInfo.birthIdId = this.birthIdId + n;
} else h.RoleBaseInfo.birthIdId = 1 == t ? 286 : 282;
};
t.prototype.checkJumpTo = function(t, e) {
var o = 0;
for (o = t; o >= 0 && o <= 3; o += e) {
var i = !0;
switch (o) {
case 0:
279 != this.birthIdId && 283 != this.birthIdId || (i = !1);
break;

case 1:
302 != this.appearId && 292 != this.appearId || (i = !1);
break;

case 2:
318 != this.talentId && (i = !1);
}
if (i) break;
}
var n = "";
switch (o) {
case 0:
n += "SelectIdUI";
break;

case 1:
n += "SelectAppearanceUI";
break;

case 2:
n += "SelectTalentUI";
break;

case 3:
n += "BetterIdConfirmUI";
}
return n;
};
t.prototype.checkSame = function() {
return !(0 != this.nBirthIdId && this.nBirthIdId != this.birthIdId || 0 != this.nAppearId && this.appearId != this.nAppearId || 0 != this.nTalentId && this.nTalentId != this.talentId);
};
t.prototype.destroy = function() {
this.appearId = 0;
this.birthIdId = 0;
this.talentId = 0;
this.nAppearId = 0;
this.nBirthIdId = 0;
this.nTalentId = 0;
};
return t;
}();
o.ChangeBirthModel = new g();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],