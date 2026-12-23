AchievementFrame: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7d529KvzrJJSZdO4WcBB34N", "AchievementFrame");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/mgrs/BundleMgr"), l = t("../../model3/AchievementModel"), h = t("../../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../../scripts/mgrs/LayerMgr"), d = t("../../../scripts/models/vos/RoleBaseInfo"), g = t("../../model3/SkinModel"), m = cc._decorator.ccclass, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.receiveBtn = null;
e.finishTag = null;
e.bgSp = null;
e.spr = null;
e.bookName = null;
e.iconBox = null;
e.rewardIcons = [];
e.achId = 0;
e._scale = 1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("title").getComponent(cc.Label);
this.receiveBtn = this.getPathByNode("accBtn");
this.bgSp = this.getPathByNode("bg");
this.spr = this.getPathByNode("spr");
this.bookName = this.getPathByNode("spr/label").getComponent(cc.Label);
this.finishTag = this.getPathByNode("finish");
this.iconBox = this.getPathByNode("layout");
this.addButtonListen(this.receiveBtn, this, this.onClickReceive);
this.addButtonListen(this.node, this, this.onClick2Check);
};
e.prototype.updateShow = function(t) {
this.achId = t;
this.refreshView(!0);
};
e.prototype.initView = function(t) {
this.achId = t;
this.refreshView();
};
e.prototype.newInitView = function(t) {
this.achId = t;
this.refreshView();
};
e.prototype.refreshView = function(t) {
void 0 === t && (t = !1);
var e = a.getItem(this.achId, "achieve_list"), o = l.AchievementModel.awardIds.includes(this.achId), i = l.AchievementModel.receivedIds.includes(this.achId), s = o || i, n = cc.color().fromHEX(s ? "#00740C" : "#000000");
this.receiveBtn.active = o;
this.finishTag.active = i;
this.nameLabel.node.color = n;
this.nameLabel.string = c.getText(e.title);
this.iconBox.destroyAllChildren();
this.changeSpriteMaterial(this.bgSp, !s);
this.changeSpriteMaterial(this.spr, !s);
this.setIconSprite(t);
};
e.prototype.setIconSprite = function(t) {
var e = this;
this._scale = 1;
var o = a.getItem(this.achId, "achieve_list"), i = o.require.split("|")[1].split(",")[0], s = "", n = "", r = "", l = p.default.common;
switch (parseInt(o.type1.split(",")[0])) {
case 1:
this._scale = .6;
var h = g.SkinModel.getIllustrateCf(i), u = a.getItem(i, "skill");
s = "book" + h.rare;
l = cc.assetManager.getBundle("illustrate");
r = c.getText(u.protoN ? u.protoN : u.Name);
break;

case 2:
this._scale = .8;
var m = a.getItem(i, "item"), f = a.getItem(i, "fashionall");
s = 9 == m.EquipType ? "coatIcon/icon_yifu" : "coatIcon/icon_toushi";
n = f.icon + "_" + d.RoleBaseInfo.sexId;
l = cc.assetManager.getBundle("fashion");
break;

case 3:
this._scale = .8;
s = "coatIcon/icon_mont";
n = "mo" + i;
l = cc.assetManager.getBundle("fashion");
break;

case 4:
this._scale = 1;
s = "resource/helper_" + i;
l = cc.assetManager.getBundle("delegateBundle");
break;

case 5:
this._scale = .43;
var y = a.getItem(i, "skillskin");
if (y) {
s = g.SkinModel.getIllPicPath(y.skill);
cc.sys.platform == cc.sys.BYTEDANCE_GAME && (l = cc.assetManager.getBundle("common_s")).getAssetInfo("illustrate/" + s) ? s = "illustrate/" + s : l = cc.assetManager.getBundle("illustrate");
} else cc.log("skillskin doesn't contain " + i + ". Please check config.");
break;

case 11:
this._scale = .8;
var v = a.getItem(i, "skill_Trick"), _ = a.getItem(v.Trick_des_group, "trick_group");
l = cc.assetManager.getBundle("skillGrasp");
s = "resources/GraspUI/GraspUI_icon/" + _.icon + "_0" + v.Trick_quality + "_B";
break;

case 13:
this._scale = .6;
s = "ui/rogue/item" + a.getItem(i, "rogue_item").rare;
}
this.bookName.string = r;
if (s) {
t && this.setPageTouchable(!1);
n ? this.setSpriteFrameName(this.spr, s, n, function() {
t ? e.showAnim() : e.spr.setScale(e._scale);
}, l) : this.setSpriteFrame(this.spr, s, !0, function() {
t ? e.showAnim() : e.spr.setScale(e._scale);
}, l);
}
};
e.prototype.showAnim = function() {
var t = this;
this.receiveBtn.active = !1;
this.spr.opacity = 100;
this.spr.setScale(.3 * this._scale);
cc.tween(this.spr).parallel(cc.tween().to(.4, {
opacity: 255
}), cc.tween().to(.4, {
scale: this._scale
})).start();
this.scheduleOnce(function() {
t.receiveBtn.active = l.AchievementModel.awardIds.includes(t.achId);
t.setPageTouchable(!0);
}, .4);
};
e.prototype.onClickItemIcon = function(t) {
var e = this;
if (!(this.achId <= 0)) {
var o = t.node.tag1, i = a.getItem(this.achId, "achieve_list").reward.split("|")[o].split(",")[0], s = a.getItem(i, "item");
p.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(t, i) {
var n = cc.instantiate(i);
n.getComponent("CheckItem").showDetail(s, e.rewardIcons[o].spriteFrame);
h.PopUpMgr.addPopUp(n, u.LayerMgr.topLayer, 1, !0);
});
}
};
e.prototype.onClickReceive = function() {
l.AchievementModel.reqReceiveAchieveReward(this.achId);
};
e.prototype.onClick2Check = function() {
var t = this;
p.default.prefabs.load("network/achievement/CheckAchievementUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o), s = i.addComponent("CheckAchievementUI");
h.PopUpMgr.addPopUp(i, u.LayerMgr.popUpLayer, 1, !0);
s.setData(t.achId);
});
};
return n([ m ], e);
}(r.UIComponent);
o.default = f;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../model3/AchievementModel": "AchievementModel",
"../../model3/SkinModel": "SkinModel"
} ],