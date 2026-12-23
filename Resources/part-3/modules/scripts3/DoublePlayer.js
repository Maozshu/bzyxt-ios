DoublePlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0efd3AA2bZMTo711kP1fsao", "DoublePlayer");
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
o.DoublePlayer = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/gamescenes/maputils/MapUtils"), l = t("../../../../scripts/gamescenes/objects/TouchableObj"), h = t("../../../../scripts/mgrs/GSceneMgr"), u = t("../../../../scripts/mgrs/StoryDialogMgr"), d = t("../../../../scripts/models/RoleOtherInfo"), g = t("../../../../scripts/models/SchoolModel"), m = t("../../../../scripts/utils/EvName"), f = t("../../../../scripts/utils/LayerMask"), y = t("../../../../scripts/utils/MadConst"), v = t("../../../../scripts/utils/MadUtilsTS"), _ = cc._decorator.ccclass, M = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.armatureNode = null;
e.armatureNode1 = null;
e.nonPic = null;
e.skeleton = null;
e.skeleton1 = null;
e.texiaoNode = null;
e.texiaoNode1 = null;
e.texiaoSk = null;
e.texiaoSk1 = null;
e.nameLabel = null;
e.titleLabel = null;
e.nameLabel1 = null;
e.titleLabel1 = null;
e.progressBar = null;
e.scene = null;
e.rewardArray = null;
e.actName = "";
e.scale = y.madConst.AVATAR_SCALE;
e.startActName2 = "school_l";
e.startActName4 = "school_l";
e.startActName3 = "school_t";
e.startActName1 = "school_t";
e.roleData = {};
e.count = 0;
e.tatol = 0;
return e;
}
e.prototype.onLoad = function() {
this.nonPic = this.node.getChildByName("non");
this.armatureNode = this.node.getChildByName("spine");
this.armatureNode1 = this.node.getChildByName("spine1");
this.skeleton = this.armatureNode.getComponent(sp.Skeleton);
this.skeleton1 = this.armatureNode1.getComponent(sp.Skeleton);
this.texiaoNode = this.armatureNode.getChildByName("texiao");
this.texiaoNode1 = this.armatureNode1.getChildByName("texiao1");
this.texiaoSk = this.texiaoNode.getComponent(sp.Skeleton);
this.texiaoSk1 = this.texiaoNode1.getComponent(sp.Skeleton);
this.nonPic.active = !1;
this.nameLabel = this.node.getChildByName("name");
this.titleLabel = this.node.getChildByName("title");
this.nameLabel.getComponent(cc.Label).string = "";
this.titleLabel.getComponent(cc.Label).string = "";
this.nameLabel1 = this.node.getChildByName("name1");
this.titleLabel1 = this.node.getChildByName("title1");
this.nameLabel1.getComponent(cc.Label).string = "";
this.titleLabel1.getComponent(cc.Label).string = "";
this.progressBar = this.node.getChildByName("ProgressBar");
this.progressBar.active = !1;
};
e.prototype.start = function() {
this.setPlayer();
};
e.prototype.setPlayer = function() {
var t = this, e = d.RoleOtherInfo.getRoleCoatBaseData();
this.armatureNode.setScale(cc.v3(this.scale, this.scale, 1));
this.armatureNode1.setScale(cc.v3(this.scale, this.scale, 1));
var o = this.getComponent("DoubleCostumes"), i = this.roleData.sex, s = this.roleData.face, n = this.roleData.fashi, c = this.roleData.coat, p = this.roleData.head, l = this.roleData.sexState, f = this.roleData.equip, y = this.roleData.weaponskinId, _ = a.getItem(this.roleData.school + 1, "schooluniform");
0 == n && (n = _.uniform1);
0 == c && (c = _.uniform2);
var M = v.MadUtilsTS.getAppearanceValueImage(i, this.roleData.age, s, this.roleData);
o.hash = "";
if (2 == g.SchoolModel.idType) {
o.refreshDisplay(e.sex, e.coat, e.fashi, e.equip, e.faceStr, e.head, e.sexState, e.weaponskinId, this.startActName2);
o.refreshDisplayOther(i, c, n, f, M, p, l, y, this.startActName3, function() {
t.scene.player.active = !1;
});
this.showRoleBaseUI(e, this.roleData);
} else {
o.refreshDisplayOther(e.sex, e.coat, e.fashi, e.equip, e.faceStr, e.head, e.sexState, e.weaponskinId, this.startActName3);
o.refreshDisplay(i, c, n, f, M, p, l, y, this.startActName2, function() {
t.scene.player.active = !1;
});
this.showRoleBaseUI(this.roleData, e);
}
this.count > 0 && this.schedule(this.showLabelAction, 5);
this.schedule(this.onProgress, 1);
this.skeleton.setEventListener(function(e, o) {
var i = o.data.name;
if ("school1" == i) {
t.texiaoNode.active = !0;
t.texiaoNode1.active = !0;
} else if ("school2" == i) {
t.texiaoNode.active = !1;
t.texiaoNode1.active = !1;
}
});
this.skeleton.setCompleteListener(function() {
g.SchoolModel.chuanGong = !1;
t.scene.removeFromScene(t.node);
h.GSceneMgr.enableSceneTouch();
r.MessageCenter.dispatch(m.EvName.MAIN_MENU_EVENT, 1);
t.count > 0 && t.rewardArray && u.default.addShowRewardUI1(t.rewardArray, 0, {});
t.scene.player.active = !0;
});
};
e.prototype.refreshLook = function(t, e, o, i) {
this.roleData = t;
this.count = Math.floor(e / 8);
this.scene = o;
this.rewardArray = i;
};
e.prototype.showRoleBaseUI = function(t, e) {
var o = t.userName, i = t.titleId, s = p.MapUtils.getSchoolTitleData(i, t.school);
if (this.nameLabel) {
this.nameLabel.active = !0;
this.nameLabel.getComponent(cc.Label).string = d.RoleOtherInfo.changeInputWordStr(o);
}
if (this.titleLabel) if (s.title.length) {
var n = "【" + s.title + "】";
s.color.length ? this.titleLabel.color = cc.color(s.color[0], s.color[1], s.color[2], 255) : this.titleLabel.color = cc.color(0, 0, 0, 255);
this.titleLabel.active = !0;
this.titleLabel.getComponent(cc.Label).string = n;
} else this.titleLabel.active = !1;
o = e.userName;
i = e.titleId;
s = p.MapUtils.getSchoolTitleData(i, e.school);
if (this.nameLabel1) {
this.nameLabel1.active = !0;
this.nameLabel1.getComponent(cc.Label).string = d.RoleOtherInfo.changeInputWordStr(o);
}
if (this.titleLabel1) if (s.title.length) {
n = "【" + s.title + "】";
s.color.length ? this.titleLabel1.color = cc.color(s.color[0], s.color[1], s.color[2], 255) : this.titleLabel1.color = cc.color(0, 0, 0, 255);
this.titleLabel1.active = !0;
this.titleLabel1.getComponent(cc.Label).string = n;
} else this.titleLabel1.active = !1;
};
e.prototype.showLabelAction = function() {
var t = this, e = new cc.Node("Labeltext"), o = e.addComponent(cc.Label);
e.groupIndex = f.LayerMask.map;
e.opacity = 10;
e.color = cc.color(0, 0, 0, 255);
o.fontSize = 25;
o.lineHeight = 30;
o.string = c.getText(37) + "+" + this.count;
e.setAnchorPoint(.5, .5);
e.setPosition(cc.v3(this.nameLabel1.x, -20, 1));
var i = e.addComponent(cc.LabelOutline);
i.color = cc.color(255, 255, 255, 255);
i.width = 1;
this.node.addChild(e);
cc.tween(e).to(2.5, {
position: cc.v3(this.nameLabel1.x, 260)
}).call(function() {
t.node.removeChild(e);
}).start();
cc.tween(e).to(2.5, {
opacity: 255
}, {
easing: "fade"
}).start();
};
e.prototype.onProgress = function() {
this.tatol++;
this.progressBar.active = !0;
this.progressBar.getComponent(cc.ProgressBar).progress = this.tatol / 40;
};
e.prototype.onDestroy = function() {
this.unschedule(this.showLabelAction);
this.unschedule(this.onProgress);
};
return n([ _ ], e);
}(l.TouchableObj);
o.DoublePlayer = M;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gamescenes/maputils/MapUtils": void 0,
"../../../../scripts/gamescenes/objects/TouchableObj": void 0,
"../../../../scripts/mgrs/GSceneMgr": void 0,
"../../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/SchoolModel": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../../scripts/utils/LayerMask": void 0,
"../../../../scripts/utils/MadConst": void 0,
"../../../../scripts/utils/MadUtilsTS": void 0
} ],