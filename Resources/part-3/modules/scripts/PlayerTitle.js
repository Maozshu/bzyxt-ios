PlayerTitle: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bf765s2a/BIfbHorEbbDcjb", "PlayerTitle");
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
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.PlayerTitle = void 0;
var a = t("../../../models/RoleOtherInfo"), s = t("../../../core/events/MessageCenter"), l = t("../../../utils/EvName"), c = t("../../../mgrs/GSceneMgr"), p = t("../../maputils/MapUtils"), h = t("../../../models/TaskModel"), u = t("../../../mgrs/BundleMgr"), f = t("../../../gameconfigs/AppData"), d = cc._decorator.ccclass, g = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.armatureNode = null;
e.armatureNode1 = null;
e.nameLabel = null;
e.titleLabel = null;
e.titleImg = null;
e.RoleId = null;
e.isMount = !1;
e.nameState = !1;
e.roleDatasInfo = {};
e.addHeight = 0;
e.isFollower = !1;
e.titleSpr = null;
return e;
}
e.prototype.onLoad = function() {
this.armatureNode = this.node.getChildByName("spine");
this.armatureNode1 = this.node.getChildByName("spine1");
this.nameLabel = this.node.getChildByName("name");
this.titleLabel = this.node.getChildByName("title");
this.titleImg = this.node.getChildByName("img");
this.nameLabel.getComponent(cc.Label).string = "";
this.titleLabel.getComponent(cc.Label).string = "";
this.addEventListeners();
};
e.prototype.addEventListeners = function() {
s.MessageCenter.on(l.EvName.UPDATA_TITLE_NAME, this.onUpdatePlayerTitle, this);
};
e.prototype.removeEventListeners = function() {
s.MessageCenter.off(l.EvName.UPDATA_TITLE_NAME, this.onUpdatePlayerTitle, this);
};
e.prototype.start = function() {};
e.prototype.setDataName = function() {
this.nameState = !0;
};
e.prototype.onUpdatePlayerTitle = function(t, e) {
e = a.RoleOtherInfo.getRoleCoatBaseData();
if (this.RoleId == e.roleID) {
e.isShowName = !0;
this.showRoleBaseUI(e);
}
};
e.prototype.onResetPlayerTitle = function() {
var t = a.RoleOtherInfo.getRoleCoatBaseData();
if (this.RoleId == t.roleID) {
this.RoleId = t.roleID;
t.isShowName = !0;
this.showRoleBaseUI(t);
}
};
e.prototype.showRoleBaseUI = function(t) {
this.roleDatasInfo = t;
if (this.RoleId == t.roleID && 1121 != c.GSceneMgr.curSceneID && 1138 != c.GSceneMgr.curSceneID) {
var e = t.userName, o = t.titleId;
if (t.isShowName) {
var i = p.MapUtils.getSchoolTitleData(o, t.school);
if (this.nameLabel) {
this.nameLabel.active = !0;
this.nameLabel.getComponent(cc.Label).string = a.RoleOtherInfo.changeInputWordStr(e);
}
if (this.titleLabel) if (i.title.length && 3 != i.type) {
var n = "【" + i.title + "】";
i.color.length ? this.titleLabel.color = cc.color(i.color[0], i.color[1], i.color[2], 255) : this.titleLabel.color = cc.color(0, 0, 0, 255);
this.titleLabel.active = !0;
this.titleLabel.getComponent(cc.Label).string = n;
} else this.titleLabel.active = !1;
this.titleImg && (i.title.length && 3 == i.type ? this.changeTitleSprite(i.path) : this.titleImg.active = !1);
}
}
};
e.prototype.showFollowTitle = function(t) {
this.isFollower = !0;
this.addHeight = -20;
if (this.nameLabel) if (t) {
this.nameLabel.active = !0;
this.nameLabel.getComponent(cc.Label).string = t;
this.nameLabel.color = cc.color().fromHEX("#B55F09");
} else this.nameLabel.active = !1;
};
e.prototype.changeTitleSprite = function(t) {
var e = this, o = "tw" == f.lang ? "_tw" : "en" == f.lang ? "_en" : "";
u.default.common.load("ui/playerTitle/" + t + o, cc.SpriteFrame, function(t, o) {
if (t) cc.log(t); else {
o.addRef();
if (cc.isValid(e.titleImg, !0)) {
e.titleSpr && e.titleSpr.decRef();
e.titleSpr = o;
e.titleImg.getComponent(cc.Sprite).spriteFrame = o;
e.titleImg.active = !0;
} else o.decRef();
}
});
};
e.prototype.update = function() {
var t = 0, e = 260, o = 15, i = .36;
if (this.isMount) {
i = this.armatureNode1.scaleX;
t = this.armatureNode1.y;
} else {
i = this.armatureNode.scaleX;
t = this.armatureNode.y;
}
if (this.isMount) {
e = 560;
if (1e3 == c.GSceneMgr.curSceneID || 5e3 == c.GSceneMgr.curSceneID) {
i = .8;
e = 160;
}
} else o = 25;
if (40038 == c.GSceneMgr.curSceneID && 0 == this.nameState) {
e = 90;
o = 0;
}
if (h.TaskModel.birthdayTaskCheck()) {
t = 0;
e = 90;
}
if (this.isFollower) {
t = 0;
e = 120;
i = 1;
}
this.nameLabel.y = t + e * Math.abs(i) + o + 60 + this.addHeight;
this.titleLabel.y = t + e * Math.abs(i) + o + 20 + 60 + this.addHeight;
this.titleImg.y = this.titleLabel.y + 5;
};
e.prototype.onDestroy = function() {
this.titleSpr && this.titleSpr.decRef();
this.removeEventListeners();
};
return r([ d ], e);
}(cc.Component);
o.PlayerTitle = g;
cc._RF.pop();
}, {
"../../../core/events/MessageCenter": "MessageCenter",
"../../../gameconfigs/AppData": "AppData",
"../../../mgrs/BundleMgr": "BundleMgr",
"../../../mgrs/GSceneMgr": "GSceneMgr",
"../../../models/RoleOtherInfo": "RoleOtherInfo",
"../../../models/TaskModel": "TaskModel",
"../../../utils/EvName": "EvName",
"../../maputils/MapUtils": "MapUtils"
} ],