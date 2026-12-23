SchoolKungfuUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "42b87RyHrtCFaKlFQ2F7V+Y", "SchoolKungfuUI");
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
o.SchoolKungfuUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/models/SchoolModel"), l = t("../../../scripts/models/vos/RoleBaseInfo"), p = t("../../../scripts/core/events/MessageCenter"), h = t("../../../scripts/gui/uicomponents/UIComponent"), d = t("../../../scripts/utils/EvName"), u = t("../../../scripts/core/ui/mgrs/PopUpMgr"), g = t("../../../scripts/mgrs/BundleMgr"), f = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "menpai/ChooseSkill";
e.titleLabel = null;
e.timeLabel = null;
e.progressBar = null;
e.progress = null;
e.waigongBtn = null;
e.neigongBtn = null;
e.qinggongBtn = null;
e.startBtn = null;
e.labels = [];
e.benMnegLabel = null;
e.childLayer = null;
e.selectIndex = 0;
e.skillIds = [ 0, 0, 0 ];
e.skills1 = [];
e.skills2 = [];
e.type2 = 0;
e.type3 = 0;
e.timeNum = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.titleLabel = this.getPathByNode("Bg/challenged");
this.timeLabel = this.getPathByNode("Bg/countdown");
this.progressBar = this.getPathByNode("Bg/ProgressBar");
this.progress = this.getPathByNode("Bg/ProgressBar/Bar");
for (var e = 1; e < 4; e++) {
var o = this.getPathByNode("Bg/Label" + e);
this.labels.push(o);
}
this.benMnegLabel = this.getPathByNode("Bg/Sprite1/Label");
this.benMnegLabel.getComponent(cc.Label).string = a.getText(7082);
9 == l.RoleBaseInfo.school && (this.benMnegLabel.getComponent(cc.Label).string = a.getText(7468));
this.waigongBtn = this.getPathByNode("Bg/waigong");
this.addButtonListen(this.waigongBtn, this, this.onClick, 0);
this.neigongBtn = this.getPathByNode("Bg/neigong");
this.addButtonListen(this.neigongBtn, this, this.onClick, 1);
this.qinggongBtn = this.getPathByNode("Bg/qinggong");
this.addButtonListen(this.qinggongBtn, this, this.onClick, 2);
this.startBtn = this.getPathByNode("Bg/Button");
this.addButtonListen(this.startBtn, this, this.onStartClick);
this.timeLabel.getComponent(cc.Label).string = "";
var i = this.progressBar.width;
this.progress.width = i;
};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(d.EvName.SELECT_KUNGFU_ITEM, this.onSelectKungfuItem, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(d.EvName.SELECT_KUNGFU_ITEM, this.onSelectKungfuItem, this);
};
e.prototype.start = function() {
cc.log("==========SchoolKungfuUI============", this.data);
if (this.data && this.data.hasOwnProperty("data") && this.data.data && this.data.data.hasOwnProperty("CampaignRolePair")) {
var t = this.getMyData(this.data.data.CampaignRolePair);
e = (e = a.getText(t.RoleId == c.SchoolModel.arenaRoleId ? 6168 : 6167)).replace(/\[1\]/, a.getSchool(c.SchoolModel.othenSchool));
var e, o = r.getItem(t.RoleLevel < 1 ? 1 : t.RoleLevel, "level");
e = (e = e.replace(/\[2\]/, a.getText(o.SkillEvaluate))).replace(/\[3\]/, a.getText(t.RoleName));
this.titleLabel.getComponent(cc.Label).string = e;
this.timeNum = this.data.timeNum;
e = (e = a.getText(6169)).replace(/\[1\]/, this.timeNum);
this.timeLabel.getComponent(cc.Label).string = e;
var i = this.timeNum / 90, s = this.progressBar.width;
this.progress.width = i * s;
} else {
this.timeNum = 0;
this.timeLabel.active = !1;
this.progressBar.active = !1;
this.titleLabel.getComponent(cc.Label).string = a.getText(7396);
}
var n = this.data.id, p = cc.sys.localStorage.getItem(l.RoleBaseInfo.roleID + "skillIdList"), h = null;
p && (h = JSON.parse(p));
if (h && 3 == h.length) {
cc.log("=======skillIdList========", h);
this.skillIds = h;
}
var d = r.getItem(n, "skill"), u = 0, g = 0, f = 0;
this.type2 = 0;
this.type3 = 0;
if (d.Type >= 4 && d.Type <= 9) {
u = 5955;
g = 19;
f = 18;
this.skillIds.splice(0, 1, n);
this.type2 = 2;
this.type3 = 3;
} else if (3 == d.Type) {
u = 19;
g = 5955;
f = 18;
this.skillIds.splice(1, 1, n);
this.type2 = 1;
this.type3 = 3;
} else if (2 == d.Type) {
u = 18;
g = 5955;
f = 19;
this.type2 = 1;
this.type3 = 2;
this.skillIds.splice(2, 1, n);
}
this.labels[0].getComponent(cc.Label).string = a.getText(u);
this.waigongBtn.getComponentInChildren(cc.Label).string = a.getText(d.Name);
this.labels[1].getComponent(cc.Label).string = a.getText(g);
this.labels[2].getComponent(cc.Label).string = a.getText(f);
this.skills1 = c.SchoolModel.getSelecOtherSchoolSkillData(this.type2 - 1);
this.skills2 = c.SchoolModel.getSelecOtherSchoolSkillData(this.type3 - 1);
if (h && 3 == h.length) {
d = r.getItem(this.skillIds[this.type2 - 1], "skill");
this.neigongBtn.getComponentInChildren(cc.Label).string = a.getText(d.Name);
d = r.getItem(this.skillIds[this.type3 - 1], "skill");
this.qinggongBtn.getComponentInChildren(cc.Label).string = a.getText(d.Name);
} else {
this.skillIds.splice(this.type2 - 1, 1, this.skills1[0].id);
this.skillIds.splice(this.type3 - 1, 1, this.skills2[0].id);
d = r.getItem(this.skills1[0].id, "skill");
this.neigongBtn.getComponentInChildren(cc.Label).string = a.getText(d.Name);
d = r.getItem(this.skills2[0].id, "skill");
this.qinggongBtn.getComponentInChildren(cc.Label).string = a.getText(d.Name);
}
this.data && this.data.hasOwnProperty("data") && this.data.data && this.data.data.hasOwnProperty("CampaignRolePair") && this.schedule(this.updateTime, 1);
};
e.prototype.onClick = function(t) {
var e = this, o = t.node.tag1;
this.childLayer && this.childLayer.removeFromParent();
this.childLayer = null;
this.selectIndex = o;
if (0 == o) {
cc.sys.localStorage.removeItem(l.RoleBaseInfo.roleID + "skillIdList");
if (this.data && this.data.hasOwnProperty("statusNotifyData") && this.data.statusNotifyData) {
this.data.statusNotifyData.countdown = this.timeNum;
p.MessageCenter.dispatch(d.EvName.OPEN_SELECT_FIRST_KUNGFU, this.data.statusNotifyData);
} else p.MessageCenter.dispatch(d.EvName.OPEN_SELECT_FIRST_KUNGFU);
} else 1 == o ? g.default.prefabs.load("menpai/SkillList", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
e.node.addChild(i);
i.addComponent("SchoolSelectKungfuUI").setData({
data: e.data.data,
skills: e.skills1,
timeNum: e.timeNum
});
e.childLayer = i;
}) : g.default.prefabs.load("menpai/SkillList", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
e.node.addChild(i);
i.addComponent("SchoolSelectKungfuUI").setData({
data: e.data.data,
skills: e.skills2,
timeNum: e.timeNum
});
e.childLayer = i;
});
};
e.prototype.getMyData = function(t) {
for (var e = null, o = 0; o < t.length; o++) t[o].RoleId != l.RoleBaseInfo.roleID && (e = t[o]);
return e;
};
e.prototype.onSelectKungfuItem = function(t, e) {
var o = 0;
this.childLayer && this.childLayer.removeFromParent();
this.childLayer = null;
if (1 == this.selectIndex) {
o = this.skills1[e].id;
var i = r.getItem(o, "skill");
this.neigongBtn.getComponentInChildren(cc.Label).string = a.getText(i.Name);
this.skillIds.splice(this.type2 - 1, 1, o);
} else if (2 == this.selectIndex) {
o = this.skills2[e].id;
i = r.getItem(o, "skill");
this.qinggongBtn.getComponentInChildren(cc.Label).string = a.getText(i.Name);
this.skillIds.splice(this.type3 - 1, 1, o);
}
};
e.prototype.onStartClick = function() {
this.waigongBtn.getComponent(cc.Button).interactable = !1;
this.neigongBtn.getComponent(cc.Button).interactable = !1;
this.qinggongBtn.getComponent(cc.Button).interactable = !1;
this.childLayer && this.childLayer.removeFromParent();
this.childLayer = null;
var t = {
skillIdList: this.skillIds
};
cc.log("=======skillIdList======1=====>", t);
cc.sys.localStorage.setItem(l.RoleBaseInfo.roleID + "skillIdList", JSON.stringify(this.skillIds));
this.startBtn.active = !1;
if (this.data && this.data.hasOwnProperty("data") && this.data.data) {
cc.log("=======skillIdList===========>", t);
c.SchoolModel.reqChoiceSkillReq(t);
} else if (c.SchoolModel.isCampaign) {
c.SchoolModel.isCampaign = !1;
c.SchoolModel.reqSchoolCampaign(c.SchoolModel.signData);
} else u.PopUpMgr.removePopUp(this.node);
};
e.prototype.getTimeNum = function() {
return this.timeNum;
};
e.prototype.updateTime = function() {
if (this.timeNum > 0) this.timeNum -= 1; else {
this.timeNum = 0;
this.unschedule(this.updateTime);
this.onStartClick(null);
}
c.SchoolModel.timeNum = this.timeNum;
var t = this.timeNum / 90, e = this.progressBar.width;
this.progress.width = t * e;
var o = a.getText(6169);
o = o.replace(/\[1\]/, this.timeNum);
this.timeLabel.getComponent(cc.Label).string = o;
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.unschedule(this.updateTime);
};
return n([ f ], e);
}(h.UIComponent);
o.SchoolKungfuUI = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/SchoolModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],