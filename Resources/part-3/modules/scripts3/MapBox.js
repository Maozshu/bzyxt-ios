MapBox: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d751emLAY5E26fB1yUGB3kE", "MapBox");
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
o.MapBox = void 0;
var r = t("../../../scripts/mgrs/GSceneMgr"), a = t("../../../scripts/mgrs/LayerMgr"), c = t("../../../scripts/models/InventoryModel"), p = t("../../../scripts/models/UserModel"), l = t("../../../scripts/utils/EqUtils"), h = t("../../../scripts/gameconfigs/CFMgr"), u = t("../../../scripts/gamescenes/objects/TouchableObj"), d = t("../../../scripts/core/events/MessageCenter"), g = t("../../../scripts/utils/EvName"), m = t("../../../scripts/utils/MadConst"), f = t("../../../scripts/models/ColorVerModel"), y = t("../../../scripts/gameconfigs/LangMgr"), v = t("../../../scripts/models/TaskSystemMgr"), _ = t("../../model3/MapBoxModel"), M = t("../../../scripts/mgrs/StoryDialogMgr"), C = t("../../../scripts/models/DriverModel"), I = cc._decorator, b = I.ccclass, N = I.property, T = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.box = null;
e.btnItem = null;
e.bag = null;
e.btn = null;
e.riding = !1;
return e;
}
e.prototype.onLoad = function() {
this.btn = cc.instantiate(this.btnItem);
this.scene = r.GSceneMgr.scene;
this.scene.specialButtonLayer.addChild(this.btn);
this.addEventListeners();
var t = f.ColorVerModel.colorState > 0 ? "black" : "color";
this.addSpineAction(this.box, "ui/uiSpine/mapExplore/" + t + "/" + this.boxData.pic, m.madConst.NPC_SCALE, "stand");
};
e.prototype.setMyData = function(t) {
this.boxData = h.getItem(t, "randombox");
};
e.prototype.onDestroy = function() {
this.removeEventListeners();
};
e.prototype.addEventListeners = function() {
d.MessageCenter.on(g.EvName.CLOSE_SPECIAL_BTN, this.closeBtn, this);
d.MessageCenter.on(g.EvName.OPEN_MAP_BOX, this.onOpen, this);
};
e.prototype.removeEventListeners = function() {
d.MessageCenter.off(g.EvName.CLOSE_SPECIAL_BTN, this.closeBtn, this);
d.MessageCenter.off(g.EvName.OPEN_MAP_BOX, this.onOpen, this);
};
e.prototype.changeRideState = function() {
C.DriverModel.setLocationMountState();
d.MessageCenter.dispatch(g.EvName.CHANGE_PLAYER_EVENT);
};
e.prototype.showAni = function() {
var t = this, e = "box/explore_" + [ "jian", "dao", "gun", "bian", "anqi", "zhang" ][this.getWeaponType() - 1] + this.psc.getDirAniName();
this.psc.skeleton.setAnimation(0, e, !1);
this.psc.skeleton.setEventListener(function(e, o) {
if ("break" == o.data.name) {
var i = t.box.getComponent(sp.Skeleton);
i.setAnimation(0, "broken", !1);
t.scene.floatLabel(y.getText(t.boxData.desS));
i.setCompleteListener(function() {
1 == t.boxData.result[0] ? t.moveBag() : 2 == t.boxData.result[0] && t.scene.addExploreActive(function() {
if (_.MapBoxModel.taskId > 0) {
var t = {
npcState: 2,
reqTaskObj: {},
taskObj: h.getItem(_.MapBoxModel.taskId, "tasknew")
};
v.default.operationalTasks(0, t);
}
});
t.box.active = !1;
});
}
});
this.psc.skeleton.setCompleteListener(function() {
t.riding ? t.changeRideState() : t.psc.skeleton.setAnimation(0, "stand" + t.psc.getDirAniName(), !0);
});
};
e.prototype.onOpen = function(t, e) {
var o = this;
if (e == this.boxData.id) {
1 == this.boxData.result[0] && this.scene.addMaskLayer();
this.btn.active = !1;
this.psc = this.scene.player.getComponent("Player");
this.riding = !1;
if (!this.psc) {
this.riding = !0;
this.changeRideState();
this.psc = this.scene.player.getComponent("Player");
}
this.riding ? this.scheduleOnce(function() {
o.showAni();
}, .1) : this.showAni();
}
};
e.prototype.closeBtn = function() {
this.btn.active = !1;
};
e.prototype.testMethod = function(t) {
var e = this.box.convertToNodeSpaceAR(t, this.out), o = this.box.getBoundingBox();
this.outV2.x = e.x;
this.outV2.y = e.y;
return o.contains(this.outV2);
};
e.prototype.moveBag = function() {
var t = this;
this.bag.active = !0;
cc.tween(this.bag).by(1, {
position: cc.v3(0, 150, 0)
}).call(function() {
t.bag.active = !1;
_.MapBoxModel.reward && M.default.addShowRewardUI1(_.MapBoxModel.reward);
t.scene.removeMaskLayer();
}).start();
};
e.prototype.onClickBtn = function() {
v.default.judgeTaskCondition(this.boxData.opentype) ? _.MapBoxModel.open(this.boxData.id) : this.scene.floatLabel(y.getText(this.boxData.desF));
};
e.prototype.reaction = function() {
this.setSpriteFrame(this.btn, "ui/mapExplore/openbox_" + this.getWeaponType().toString());
this.btn.active = !0;
this.btn.position = a.LayerMgr.camera.getWorldToScreenPoint(cc.v3(this.node.x + this.btnItem.x, this.node.y + this.btnItem.y));
};
e.prototype.getWeaponType = function() {
var t = p.UserModel.entity.getEquipment(1);
if (t) {
t = l.EqUtils.equipChangeNormalEq(t.id, c.InventoryModel.equipmentDic[t.id]);
var e = h.getItem(t.itemId, "item");
if (e) return e.WeaponType;
}
return 6;
};
n([ N(cc.Node) ], e.prototype, "box", void 0);
n([ N(cc.Node) ], e.prototype, "btnItem", void 0);
n([ N(cc.Node) ], e.prototype, "bag", void 0);
return n([ b ], e);
}(u.TouchableObj);
o.MapBox = T;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gamescenes/objects/TouchableObj": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../scripts/models/ColorVerModel": void 0,
"../../../scripts/models/DriverModel": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/TaskSystemMgr": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/utils/EqUtils": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/MadConst": void 0,
"../../model3/MapBoxModel": "MapBoxModel"
} ],