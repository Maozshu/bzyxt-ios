AFrontUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "14396ZKaR9MG7pRCHXYPTlc", "AFrontUI");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/RoleOtherInfo"), c = t("../../../scripts/models/UserModel"), p = t("../../../scripts/utils/LayerMask"), l = t("../../../scripts/utils/MadUtilsTS"), h = t("../../model3/AchievementModel"), u = t("../../../scripts/gameconfigs/CFMgr"), d = t("../../../scripts/gameconfigs/LangMgr"), g = t("../../../scripts/gameconfigs/AppData"), m = t("../../../scripts/mgrs/BundleMgr"), f = t("../../../scripts/core/ui/mgrs/PopUpMgr"), y = t("../../../scripts/core/events/MessageCenter"), v = t("../../../scripts/utils/EvName"), _ = t("../../../scripts/mgrs/GSceneMgr"), M = cc._decorator.ccclass, C = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.content = null;
e.itemTemplate = null;
e.title = null;
e._nodes = [];
e._gId = 0;
e._groupIdArr = [];
e.prefabName = "network/achievement/AFrontUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
_.GSceneMgr.hideScene();
this.content = this.getPathByNode("UINode/scrollview/view/content");
this.itemTemplate = this.getPathByNode("box/item");
this.title = this.getPathByNode("UINode/title").getComponent(cc.Label);
var e = this.getPathByNode("UINode/back");
this.addButtonListen(e, this, this.onClickBack);
this.getPathByNode("box").active = !1;
this.initPerson();
var o = this.getPathByNode("bg"), i = this.getPathByNode("UINode"), s = cc.sys.getSafeAreaRect(), n = o.getComponent(cc.Sprite).spriteFrame.getOriginalSize(), r = s.width > n.width ? n.width : s.width, a = s.height > n.height ? n.height : s.height;
i.setContentSize(r, a);
};
e.prototype.start = function() {
this.showBigList();
this.updateTips();
};
e.prototype.addEventListeners = function() {
y.MessageCenter.on(v.EvName.ACHV_TIP_UPDATE, this.onTipChange, this);
};
e.prototype.removeEventListeners = function() {
y.MessageCenter.off(v.EvName.ACHV_TIP_UPDATE, this.onTipChange, this);
};
e.prototype.onTipChange = function() {
this.updateTips();
this.updatePrg();
};
e.prototype.updateTips = function() {
var t = this, e = h.AchievementModel.awardIds;
if (this._gId > 0) {
var o = h.AchievementModel.getGroupIdArray(1);
this._nodes.forEach(function(t, i) {
var s = !0, n = u.getTable("achieve_list");
for (var r in n) {
var a = n[r].group;
if (o[i] == a) {
var c = parseInt(r);
if (e.includes(c)) {
s = !1;
break;
}
}
}
t.getChildByName("tip").active = !s;
});
} else this._nodes.forEach(function(o, i) {
var s = !0;
if (13 == t._groupIdArr[i]) {
var n = h.AchievementModel.suitIds, r = h.AchievementModel.getGroupIdArray(t._groupIdArr[i]), a = u.getTable("achieve_suit");
for (var c in a) {
var p = a[c];
if (r.includes(p.group)) {
for (var l = p.reward.split("&"), d = n[c], g = 0, m = 0; m < p.achieve.length; m++) h.AchievementModel.checkAchieved(p.achieve[m]) && g++;
for (m = 0; m < l.length; m++) {
var f = parseInt(l[m].split("|")[0]);
if (g >= f && (!d || !d.includes(f))) {
s = !1;
break;
}
}
if (!s) break;
}
}
} else {
var y = u.getTable("achieve_list");
d = 16 == t._groupIdArr[i] ? [ 16 ] : h.AchievementModel.getGroupIdArray(t._groupIdArr[i]);
for (var c in y) {
var v = y[c].group;
if (d.includes(v)) {
var _ = parseInt(c);
if (e.includes(_)) {
s = !1;
break;
}
}
}
if (s) {
var M = h.AchievementModel.rateIds, C = u.getTable("achieve_rate");
for (var c in C) {
v = C[c].group;
if (d.includes(v) && "0" != C[c].item && !(h.AchievementModel.getPoints(v) < C[c].points)) {
_ = parseInt(c);
if (!M.includes(_)) {
s = !1;
break;
}
}
}
}
}
o.getChildByName("tip").active = !s;
});
};
e.prototype.updatePrg = function() {
var t = {}, e = h.AchievementModel.receivedIds, o = u.getTable("achieve_list");
if (this._gId > 0) for (var i in o) {
var s = o[i].group;
if (this._groupIdArr.includes(s)) {
if (!(f = t[s])) {
f = {
cur: 0,
max: 0
};
t[s] = f;
}
f.max++;
e.includes(parseInt(i)) && f.cur++;
}
} else {
for (var i in o) {
s = o[i].group;
var n = u.getItem(s, "achieve_group").type1;
if (!(n <= 0)) {
if (!(f = t[n])) {
f = {
cur: 0,
max: 0
};
t[n] = f;
}
f.max++;
e.includes(parseInt(i)) && f.cur++;
}
}
var r = {
cur: 0,
max: 0
}, a = [];
t[13] = r;
var c = u.getTable("achieve_suit");
for (var i in c) for (var p = c[i].achieve, l = 0; l < p.length; l++) if (!a.includes(p[l])) {
a.push(p[l]);
h.AchievementModel.checkAchieved(p[l]) && r.cur++;
r.max++;
}
}
for (l = 0; l < this._groupIdArr.length; l++) {
s = this._groupIdArr[l];
var g = this._nodes[l], m = d.getText(6380), f = t[s];
m += Math.floor(f.cur / f.max * 100) + "%";
g.getChildByName("prg").getComponent(cc.Label).string = m;
}
};
e.prototype.showBigList = function() {
this._gId = 0;
this.title.string = d.getText(6004175);
this._nodes.length = 0;
this.content.destroyAllChildren();
h.AchievementModel.getGroupIdArray(0, this._groupIdArr);
for (var t = 0; t < this._groupIdArr.length; t++) {
var e = this._groupIdArr[t], o = cc.instantiate(this.itemTemplate);
this.content.addChild(o);
this._nodes.push(o);
var i = u.getItem(e, "achieve_group");
this.setSpriteFrameName(o, "ui/achievements/achievements" + ("en" == g.lang ? "_en" : ""), "group_" + e);
o.getChildByName("title").getComponent(cc.Label).string = d.getText(i.title);
this.addButtonListen(o, this, this.onClickItem, e);
}
this.updatePrg();
this.content.getComponent(cc.Layout).updateLayout();
this.content.height < this.content.parent.height && (this.content.y = this.content.height / 2 - this.content.parent.height / 2);
};
e.prototype.showFirstList = function() {
this._gId = 1;
var t = u.getTable("achieve_list"), e = new Map();
h.AchievementModel.getGroupIdArray(1, this._groupIdArr);
var o = h.AchievementModel.receivedIds;
for (var i in t) {
var s = t[i].group;
if (this._groupIdArr.includes(s)) {
if (!(r = e.get(s))) {
r = {
cur: 0,
max: 0
};
e.set(s, r);
}
r.max++;
o.includes(parseInt(i)) && r.cur++;
}
}
this.title.string = d.getText(u.getItem(1, "achieve_group").title);
this._nodes.length = 0;
this.content.destroyAllChildren();
for (var n = 0; n < this._groupIdArr.length; n++) {
s = this._groupIdArr[n];
var r = e.get(s), a = cc.instantiate(this.itemTemplate);
this.content.addChild(a);
this._nodes.push(a);
var c = u.getItem(s, "achieve_group");
this.setSpriteFrameName(a, "ui/achievements/achievements" + ("en" == g.lang ? "_en" : ""), "group_" + s);
a.getChildByName("title").getComponent(cc.Label).string = d.getText(c.title);
a.getChildByName("prg").getComponent(cc.Label).string = d.getText(6380) + Math.floor(r.cur / r.max * 100) + "%";
this.addButtonListen(a, this, this.onClickFirstItem, s);
}
};
e.prototype.initGroupNode = function() {};
e.prototype.initPerson = function() {
var t = a.RoleOtherInfo.getRoleCoatBaseData(), e = this.getPathByNode("UINode/p"), o = c.UserModel.getPlayerAvatar();
l.MadUtilsTS.changeLayerFor(o, p.LayerMask.default);
e.addChild(o);
o.getComponent("PlayerAvatar").refreshLook(t, !0, "stand_B");
};
e.prototype.onClickFirstItem = function(t) {
var e = t.node.tag1;
m.default.prefabs.load("network/achievement/AGroupUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o), s = i.addComponent("AGroupUI");
f.PopUpMgr.addPopUp(i);
s.setData(e, 1);
});
};
e.prototype.onClickItem = function(t) {
var e = t.node.tag1;
1 == e ? m.default.prefabs.load("network/achievement/ACGroupUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o), s = i.addComponent("ACGroupUI");
f.PopUpMgr.addPopUp(i);
s.setData(e);
}) : 2 == e ? m.default.prefabs.load("network/achievement/AGroupUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o), s = i.addComponent("AGroupUI");
f.PopUpMgr.addPopUp(i);
s.setData(e, 0);
}) : 13 == e ? m.default.prefabs.load("network/achievement/APGroupUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("APGroupUI");
f.PopUpMgr.addPopUp(o);
}) : 16 == e && m.default.prefabs.load("network/achievement/AGGroupUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("AGGroupUI");
f.PopUpMgr.addPopUp(o);
});
};
e.prototype.onClickBack = function() {
this._gId > 0 ? this.showBigList() : f.PopUpMgr.removePopUp(this.node);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
_.GSceneMgr.showScene();
};
return n([ M ], e);
}(r.UIComponent);
o.default = C;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/LayerMask": void 0,
"../../../scripts/utils/MadUtilsTS": void 0,
"../../model3/AchievementModel": "AchievementModel"
} ],