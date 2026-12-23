SchoolSelectKungfuUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "764fcFBZM1EmqfiSzRoHvl+", "SchoolSelectKungfuUI");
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
o.SchoolSelectKungfuUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/models/SchoolModel"), l = t("../../../scripts/models/vos/RoleBaseInfo"), p = t("../../../scripts/core/events/MessageCenter"), h = t("../../../scripts/gui/uicomponents/UIComponent"), d = t("../../../scripts/utils/EvName"), u = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.titleLabel = null;
e.timeLabel = null;
e.progressBar = null;
e.progress = null;
e.content = null;
e.btn = null;
e.item = null;
e.skillData = [];
e.timeNum = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.titleLabel = this.getPathByNode("Bg/challenged");
this.timeLabel = this.getPathByNode("Bg/countdown");
this.progressBar = this.getPathByNode("Bg/ProgressBar");
this.progress = this.getPathByNode("Bg/ProgressBar/Bar");
this.content = this.getPathByNode("Bg/ScrollView/view/content");
this.btn = this.getPathByNode("Bg/Button");
this.item = this.getPathByNode("Item");
this.item.removeFromParent(!1);
this.titleLabel.getComponent(cc.Label).string = "";
this.timeLabel.getComponent(cc.Label).string = "";
var e = this.progressBar.width;
this.progress.width = e;
this.node.on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
};
e.prototype.start = function() {
this.skillData = this.data.skills;
if (this.data && this.data.hasOwnProperty("data") && this.data.data && this.data.data.hasOwnProperty("CampaignRolePair")) {
var t = this.getMyData(this.data.data.CampaignRolePair);
this.timeNum = this.data.timeNum;
var e = a.getText(t.RoleId == c.SchoolModel.arenaRoleId ? 6168 : 6167);
e = e.replace(/\[1\]/, a.getSchool(c.SchoolModel.othenSchool));
var o = r.getItem(t.RoleLevel < 1 ? 1 : t.RoleLevel, "level");
e = (e = e.replace(/\[2\]/, a.getText(o.SkillEvaluate))).replace(/\[3\]/, a.getText(t.RoleName));
this.titleLabel.getComponent(cc.Label).string = e;
e = (e = a.getText(6169)).replace(/\[1\]/, this.timeNum);
this.timeLabel.getComponent(cc.Label).string = e;
var i = this.timeNum / 90, s = this.progressBar.width;
this.progress.width = i * s;
this.schedule(this.updateTime, 1);
} else this.progressBar.active = !1;
this.addItem();
};
e.prototype.getMyData = function(t) {
for (var e = null, o = 0; o < t.length; o++) t[o].RoleId != l.RoleBaseInfo.roleID && (e = t[o]);
return e;
};
e.prototype.addItem = function() {
this.content.removeAllChildren();
for (var t = 0; t < this.skillData.length; t++) {
var e = cc.instantiate(this.item);
e.active = !0;
this.content.addChild(e);
this.getKungFuInfo(e, this.skillData[t]);
this.addButtonListen(e, this, this.onClick, t);
}
};
e.prototype.getKungFuInfo = function(t, e) {
var o = r.getItem(e.id, "skill"), i = t.getChildByName("Label1"), s = 0;
o.Type >= 4 && o.Type <= 9 ? s = 5955 : 3 == o.Type ? s = 19 : 2 == o.Type && (s = 18);
i.getComponent(cc.Label).string = a.getText(s);
t.getChildByName("Label2").getComponent(cc.Label).string = a.getText(o.Name);
t.getChildByName("Label3").getComponent(cc.Label).string = a.getText(471) + e.lv + (e.plus ? "+" + e.plus : "");
var n = r.getItem(e.lv, "level");
t.getChildByName("Label4").getComponent(cc.Label).string = a.getText(n.SkillEvaluate);
};
e.prototype.onClick = function(t) {
var e = t.node.tag1;
p.MessageCenter.dispatch(d.EvName.SELECT_KUNGFU_ITEM, e);
};
e.prototype.updateTime = function() {
if (this.timeNum > 1) this.timeNum -= 1; else {
this.timeNum = 0;
this.unschedule(this.updateTime);
}
c.SchoolModel.timeNum = this.timeNum;
var t = a.getText(6169);
t = t.replace(/\[1\]/, this.timeNum);
this.timeLabel.getComponent(cc.Label).string = t;
var e = this.timeNum / 90, o = this.progressBar.width;
this.progress.width = e * o;
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
this.unschedule(this.updateTime);
};
return n([ u ], e);
}(h.UIComponent);
o.SchoolSelectKungfuUI = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/SchoolModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],