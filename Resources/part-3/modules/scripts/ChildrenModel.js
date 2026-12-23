ChildrenModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "09d1a+uDkNPDb18RKOSM2C5", "ChildrenModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ChildrenModel = void 0;
var i = t("../gameconfigs/LangMgr"), n = t("../gameconfigs/CFMgr"), r = t("../core/events/MessageCenter"), a = t("../gui/uicomponents/Alert"), s = t("../net/HttpConst"), l = t("../utils/EvName"), c = t("./MarryModel"), p = t("./StoreModel"), h = t("../mgrs/TimeMgr"), u = t("../net/NetMgr"), f = t("./UserModel"), d = t("./RoleOtherInfo"), g = t("./SkillTable"), m = t("../mgrs/BundleMgr"), y = t("../mgrs/LayerMgr"), v = t("../core/ui/mgrs/PopUpMgr"), _ = t("./FishingModel"), S = t("./vos/RoleBaseInfo"), M = t("../mgrs/StoryDialogMgr"), I = function() {
function t() {
this.playType = 0;
this.beginTime = 0;
this.processNum = 0;
this.chooseSexId = 0;
}
t.prototype.init = function() {
this.playType = 0;
this.beginTime = 0;
this.processNum = 0;
this.chooseSexId = 0;
r.MessageCenter.on(s.HttpConst.GIVE_CHILD_NAME, this.setChildNameCallBack, this);
r.MessageCenter.on(s.HttpConst.CHILD_WASH_EVENT, this.childWashCallBack, this);
r.MessageCenter.on(s.HttpConst.RESET_CHILD_FOSTER, this.resetChildCallBack, this);
r.MessageCenter.on(s.HttpConst.BEGIN_PLAY_GAME, this.beginPlayCallBack, this);
r.MessageCenter.on(s.HttpConst.END_PLAY_GAME, this.endPlayCallBack, this);
r.MessageCenter.on(s.HttpConst.CHOOSE_SEX, this.chooseSexCallBack, this);
r.MessageCenter.on(s.HttpConst.ADOPTCHILD, this.onAdoptChild, this);
};
t.prototype.setChildNameCallBack = function(t, e) {
if (1 == e.eRet) {
c.MarryModel.childData.childName = e.childName;
r.MessageCenter.dispatch(l.EvName.SET_CHILD_NAME_EVENT);
} else 99 == e.eRet ? a.default.show(i.getText("480")) : a.default.show(i.getText(427));
};
t.prototype.childWashCallBack = function(t, e) {
if (1 == e.eRet) {
c.MarryModel.setChildAttData(e.baseArr, e.attArr);
r.MessageCenter.dispatch(l.EvName.CHILD_WASH_SUCCESS_EVENT);
a.default.show(i.getText(2122));
} else 4 == e.eRet ? m.default.prefabs.load("marrySystem/ChildWashUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
i.addComponent("SetChildWashUI").setData(e.attrList);
v.PopUpMgr.addPopUp(i, y.LayerMgr.popUpLayer);
}) : p.StoreModel.openChargeList();
};
t.prototype.resetChildCallBack = function(t, e) {
if (1 == e.eRet) {
e.hasOwnProperty("foster_point") && (c.MarryModel.childData.foster_point = e.foster_point);
e.hasOwnProperty("playArr") && (c.MarryModel.childData.playArr = e.playArr);
m.default.prefabs.load("marrySystem/ChildPlayUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
v.PopUpMgr.addPopUp(o, y.LayerMgr.popUpLayer, 1, !0);
o.addComponent("ChildPlayMenu");
});
} else 3 == e.eRet ? a.default.show(i.getText(535), [ {
flag: 0,
name: i.getText(10839)
}, {
flag: 1,
name: i.getText(10840)
} ], function(t) {
0 == t && p.StoreModel.reqStoreList();
}, "", !1) : 4 == e.eRet && a.default.show(i.getText(4753));
};
t.prototype.beginPlayCallBack = function(t, e) {
if (1 == e.eRet) {
this.playType = e.choose;
this.processNum = e.progress;
h.TimeMgr.sserverT = e.serverTime;
h.TimeMgr.startTime = Date.now();
this.beginTime = e.beginTime;
var o = {
pathName: "comUI/ONHookUI",
scriptName: "ChildrenHangUpUI"
};
m.default.promiseLoad("comUI/ONhookBgUI", o, function(t) {
var e = cc.instantiate(t);
v.PopUpMgr.addPopUp(e, y.LayerMgr.popUpLayer);
var n = e.addComponent("ChildrenHangUpBgUI");
n.setData(o);
n.setLabelTitle(i.getText(263));
});
} else 3 == e.eRet ? a.default.show(i.getText(2123)) : 4 == e.eRet && a.default.show(i.getText(2110));
};
t.prototype.endPlayCallBack = function(t, e) {
if (1 == e.eRet) {
_.FishingModel.setAutoStartHung(e);
var o = e.flag;
0 != o && 1 != o || _.FishingModel.getAutoHungData();
if (0 == o) return;
100 == e.progree && c.MarryModel.setPlayAttData(this.playType, 1);
r.MessageCenter.dispatch(l.EvName.CHILD_PLAY_SUCCESS_EVENT);
a.default.show(i.getText(2121));
} else 4 == e.eRet && p.StoreModel.openChargeList();
};
t.prototype.chooseSexCallBack = function(t, e) {
if (1 == e.eRet) {
var o = i.getText(2132).replace(/\[1\]/, i.getText(this.chooseSexId > 0 ? 275 : 274));
a.default.show(o);
} else 3 == e.eRet && a.default.show(i.getText(2131));
};
t.prototype.onAdoptChild = function(t, e) {
if (1 == e.eRet) {
a.default.show(i.getText(5995));
c.MarryModel.childData = e.childObj;
} else p.StoreModel.openChargeList();
};
t.prototype.reqChooseSex = function(t) {
this.chooseSexId = t;
u.NetMgr.http.sendRequest(s.HttpConst.CHOOSE_SEX, {
sex: t
});
};
t.prototype.reqSetName = function(t) {
u.NetMgr.http.sendRequest(s.HttpConst.GIVE_CHILD_NAME, {
childName: t
});
};
t.prototype.reqChildWash = function(t) {
void 0 === t && (t = 0);
0 == t ? u.NetMgr.http.sendRequest(s.HttpConst.CHILD_WASH_EVENT) : u.NetMgr.http.sendRequest(s.HttpConst.CHILD_WASH_EVENT, {
attrID: t
});
};
t.prototype.reqChildPlayGame = function(t) {
var e = f.UserModel.entity, o = {
choose: t,
gTime: e.totalGameTime.gameTime,
hg: e.hunger.remaining,
hgtimes: e.numStuffed
};
u.NetMgr.http.sendRequest(s.HttpConst.BEGIN_PLAY_GAME, o);
};
t.prototype.reqChildEndPlayGame = function(t) {
var e = f.UserModel.entity, o = {
flag: t,
hglmt: e.hunger.limit,
speed: e.hungerConsumingSpeed.finalValue
};
u.NetMgr.http.sendRequest(s.HttpConst.END_PLAY_GAME, o);
};
t.prototype.getChildrenAgeDes = function() {
var t = f.UserModel.entity.totalGameTime.gameTime - c.MarryModel.fetationTime, e = parseInt(t), o = Math.floor(parseInt(e) / 60), n = Math.floor(parseInt(o) / 60);
return n < 24 ? i.getText(2084) : n >= 24 && n < 48 ? i.getText(2085) : i.getText(2086);
};
t.prototype.judgeBirthChildState = function() {
var t = f.UserModel.entity.totalGameTime.gameTime - c.MarryModel.fetationTime;
return Math.floor(parseInt(t) / 3600) >= 72;
};
t.prototype.getChildData = function() {
var t = n.getTable("age"), e = c.MarryModel.childData.age, o = f.UserModel.entity.totalGameTime.gameTime - e, i = Math.floor(o / 3600), r = Math.floor(i / 96), a = t[1];
for (var s in t) {
var l = t[s];
if (r >= l.age1 && r < l.age2) {
a = l;
break;
}
}
return a;
};
t.prototype.getChildAgeNum = function() {
var t = c.MarryModel.childData.age, e = f.UserModel.entity.totalGameTime.gameTime - t, o = Math.floor(e / 3600), i = Math.floor(o / 96);
return i >= 8 ? 8 : i;
};
t.prototype.getTalentData = function() {
var t = c.MarryModel.childData, e = n.getTable("talent"), o = t.fatherLv, i = {};
for (var r in e) if (o <= parseInt(r)) {
i = e[r];
break;
}
return i;
};
t.prototype.getChildAttrubiteDes = function() {
var t = c.MarryModel.childData, e = i.getText(2098).replace(/\[1\]/, d.RoleOtherInfo.changeInputWordStr(c.MarryModel.getChildName()));
e = (e = e.replace(/\[2\]/, this.getChildAgeNum())).replace(/\[3\]/, t.sex > 0 ? i.getText("275") : i.getText("274"));
var o = n.getTable("face"), r = c.MarryModel.getMarryNpcId(), a = n.getItem(r, "npc").face, s = f.UserModel.entity.getAppearance();
a > s && (s = a);
var l = o[s], p = 0 == parseInt(t.sex) ? l.Man : l.Women;
e = e.replace(/\[4\]/, i.getText(p));
var h = this.getTalentData();
e = e.replace(/\[5\]/, i.getText(h.name));
var u = n.getExProperyData(c.MarryModel.wifeUpdateData.lv), m = d.RoleOtherInfo.reBirthTime, y = parseInt(n.getConstByID(85)) * m + parseInt(n.getConstByID(92)), v = g.SkillTable.getMyRoleArtLv();
return m > 0 && parseInt(v) < y ? (e = e.replace(/\[7\]/, 0)).replace(/\[6\]/, 0) : (e = e.replace(/\[6\]/, u.max)).replace(/\[7\]/, h.property1);
};
t.prototype.reqGainChildData = function() {
if (2 == S.RoleBaseInfo.sexState && c.MarryModel.npcMarryState > 0 && !c.MarryModel.childData.hasOwnProperty("bornTime") && 2 != c.MarryModel.loveState) {
var t = this;
M.default.addSpecialDialog(370, 0, null, function() {
t.onSelectSexNum(1);
}, function() {
t.onSelectSexNum(0);
});
} else a.default.show(i.getText(5994));
};
t.prototype.onSelectSexNum = function(t) {
var e = n.getConstByID(249), o = i.getText(t > 0 ? 275 : 274), r = i.getText(6116).replace(/\[1\]/, e).replace(/\[2\]/, o);
a.default.show(r, [ {
flag: 0,
name: i.getText(332)
}, {
flag: 1,
name: i.getText(333)
} ], function(e) {
0 == e && u.NetMgr.http.sendRequest(s.HttpConst.ADOPTCHILD, {
adoptChildSex: t
});
}, "", !1);
};
t.prototype.destroy = function() {
this.beginTime = 0;
this.playType = 0;
this.processNum = 0;
};
return t;
}();
o.ChildrenModel = new I();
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
"../mgrs/TimeMgr": "TimeMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./FishingModel": "FishingModel",
"./MarryModel": "MarryModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./SkillTable": "SkillTable",
"./StoreModel": "StoreModel",
"./UserModel": "UserModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],