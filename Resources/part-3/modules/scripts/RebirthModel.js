RebirthModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "34a2a8orzJDyakmCoHk7aFC", "RebirthModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.RebirthModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../gui/uicomponents/Alert"), r = t("../net/HttpConst"), a = t("../gameconfigs/LangMgr"), s = t("../gameconfigs/CFMgr"), l = t("../utils/EvName"), c = t("./UserModel"), p = t("../net/NetMgr"), h = t("./SkillTable"), u = t("../mgrs/BundleMgr"), f = t("../core/ui/mgrs/PopUpMgr"), d = t("../mgrs/LayerMgr"), g = t("../gui/uiComSCript/PlayCartoonUI"), m = t("../mgrs/SaveDataMgr"), y = t("./LoginModel"), v = t("./MarryModel"), _ = t("./vos/RoleBaseInfo"), S = function() {
function e() {
this.skillAy = [];
this.skillBaseId = 0;
this.birthID = 0;
this.newBirthStoryState = !1;
this.special = !1;
this.birthID = 0;
this.skillAy = [];
this.skillBaseId = 1;
this.newBirthStoryState = !1;
}
e.prototype.init = function() {
var e = this;
this.skillAy = [];
this.skillBaseId = 1;
this.birthID = 0;
i.MessageCenter.on(r.HttpConst.IS_CYCLE_LIFE, this.onIsCycleLife, this);
i.MessageCenter.on(r.HttpConst.CYCLE_LIFE, function(o, r) {
if (1 == r.eRet) {
var c = s.getItem(e.birthID, "Origin");
1 == e.birthID ? u.default.prefabs.load("taskUI/StartActionUI_" + v.MarryModel.childData.sex, cc.Prefab, function(e, o) {
Promise.resolve().then(function() {
return t("../../scripts2/ui/login/creatRoleUI/StartActionUI");
}).then(function(t) {
var e = t.StartActionUI, n = cc.instantiate(o);
f.PopUpMgr.addPopUp(n, d.LayerMgr.popUpLayer);
n.getComponent(e).setData(0, function() {
i.MessageCenter.dispatch(l.EvName.HIDE_ROLE_EVENT, !0);
m.SaveDataMgr.killRoleClear();
y.loginModel.reqLoadGameServer();
}, v.MarryModel.getChildName());
});
}) : u.default.prefabs.load("comUI/PlayCartoonUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
f.PopUpMgr.addPopUp(o, d.LayerMgr.popUpLayer);
o.addComponent(g.PlayCartoonUI).setData(c.start_ani, function() {
m.SaveDataMgr.killRoleClear();
y.loginModel.reqLoadGameServer();
});
});
i.MessageCenter.dispatch(l.EvName.CYCLE_END);
} else if (6 == r.eRet) {
i.MessageCenter.dispatch(l.EvName.HIDE_ROLE_EVENT, !0);
n.default.show(a.getText("6372"));
} else 7 == r.eRet ? n.default.show(a.getText("6000320")) : 9 == r.eRet && n.default.show(a.getText("6003686"));
}, this);
i.MessageCenter.on(r.HttpConst.STORY_EXPERIENCE, function(t, e) {
if (1 == e.eRet) {
_.RoleBaseInfo.storyId = e.branchId;
i.MessageCenter.dispatch(l.EvName.CYCLE_END);
}
}, this);
};
e.prototype.isCycleLife = function() {
p.NetMgr.http.sendRequest(r.HttpConst.IS_CYCLE_LIFE);
};
e.prototype.onIsCycleLife = function(e, i) {
1 == i.eRet ? o.RebirthModel.newBirthStoryState ? Promise.resolve().then(function() {
return t("../../scripts2/ui/reincarnationSys/ReincarnatMgr");
}).then(function(t) {
t.ReincarnatMgr.checkStoryEnding();
}) : u.default.prefabs.load("marrySystem/rollUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
f.PopUpMgr.addPopUp(o, d.LayerMgr.popUpLayer);
}) : 2 == i.eRet ? n.default.show(a.getText("6003686")) : 3 == i.eRet && n.default.show(a.getText(6013312));
};
e.prototype.reqStartCycle = function(t, e) {
this.starEnterCircleStory(t, e);
};
e.prototype.starEnterCircleStory = function(e, o) {
this.skillAy = [];
this.skillAy = e;
this.skillBaseId = o;
i.MessageCenter.dispatch(l.EvName.REBIRTH_STOP_MAP);
u.default.prefabs.load("comUI/PlayCartoonUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
f.PopUpMgr.addPopUp(i, d.LayerMgr.popUpLayer);
i.addComponent(g.PlayCartoonUI).setData([ "1900000" ], function() {
Promise.resolve().then(function() {
return t("../../scripts2/ui/reincarnationSys/ReincarnatMgr");
}).then(function(t) {
t.ReincarnatMgr.enterRebirthDialog();
});
});
});
};
e.prototype.reqEndCycle = function(t, e, o) {
void 0 === t && (t = 1);
void 0 === e && (e = 1);
void 0 === o && (o = 0);
this.birthID = t;
this.special && p.NetMgr.http.sendRequest(r.HttpConst.SPECIAL_CYCLE_LIFE, {
originId: t
});
var i = parseInt(c.UserModel.entity.hp.limit), n = parseInt(c.UserModel.entity.mp.limit);
p.NetMgr.http.sendRequest(r.HttpConst.CYCLE_LIFE, {
isReserved: o,
branchId: e,
originId: t,
skillArr: this.skillAy,
skillID: this.skillBaseId,
attArr: [ i, n ]
});
};
e.prototype.reqChooseExperience = function(t) {
p.NetMgr.http.sendRequest(r.HttpConst.STORY_EXPERIENCE, {
branchId: t
});
};
e.prototype.calutePowerLevelNum = function(t) {
var e = h.SkillTable.getSkillLevel(t), o = h.SkillTable.getSkillLevel(h.SkillTable.getBaseSkillID(t)), i = parseInt(o + c.UserModel.entity.perception.baseValue / 10 + h.SkillTable.dic[9].lv / 100);
return Math.min(e, i);
};
e.prototype.calutePowerState = function(t) {
var e = h.SkillTable.getSkillLevel(t), o = h.SkillTable.getSkillLevel(h.SkillTable.getBaseSkillID(t));
return e > parseInt(o + c.UserModel.entity.perception.baseValue / 10 + h.SkillTable.dic[9].lv / 100);
};
e.prototype.judgePowerValue = function(t) {
return this.calutePowerState(t);
};
e.prototype.calculatePowerValue = function(t, e) {
var o = s.getItem(t, "skill"), i = h.SkillTable.getSkillLevel(h.SkillTable.getBaseSkillID(t)) + Math.floor(c.UserModel.entity.perception.finalValue / 10) + Math.floor(h.SkillTable.dic[9].lv / 100), n = Math.min(e, i), r = s.getItem(n, "level"), a = h.SkillTable.getQualitySkillCoefficient(o, t);
return parseInt(r.zhenyuan) * a;
};
e.prototype.destroy = function() {
this.birthID = 0;
this.skillAy = [];
this.skillBaseId = 1;
};
return e;
}();
o.RebirthModel = new S();
cc._RF.pop();
}, {
"../../scripts2/ui/login/creatRoleUI/StartActionUI": void 0,
"../../scripts2/ui/reincarnationSys/ReincarnatMgr": void 0,
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uiComSCript/PlayCartoonUI": "PlayCartoonUI",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/SaveDataMgr": "SaveDataMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./LoginModel": "LoginModel",
"./MarryModel": "MarryModel",
"./SkillTable": "SkillTable",
"./UserModel": "UserModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],