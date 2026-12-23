RoleControlUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f6a53hqhoxBzobttQI4K7ZU", "RoleControlUI");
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
o.RoleControlUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/battlesystem/SkillTypes"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/mgrs/TimeMgr"), h = t("../../../scripts/models/DriverModel"), d = t("../../../scripts/models/NonBattleBuffModel"), u = t("../../../scripts/models/SkillTable"), g = t("../../../scripts/models/TrainingMpModel"), f = t("../../../scripts/models/UserModel"), m = t("../../../scripts/gui/uicomponents/UIComponent"), v = t("../../../scripts/utils/EvName"), y = t("../../../scripts/gui/uicomponents/Alert"), I = t("../../../scripts/models/SkillModel"), b = t("../../../scripts/models/RoleOtherInfo"), C = t("../../../scripts/mgrs/LayerMgr"), _ = t("../../../scripts/models/MarryModel"), M = cc._decorator.ccclass, B = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.prefabName = "home/RoleControlUI";
t.bg = null;
t.cure = null;
t.label = null;
t.bar = null;
t.hpCure = null;
t.hpLabel = null;
t.hpLimitProBar = null;
t.hpProBar = null;
t.btn = null;
t.btn1 = null;
t.btn2 = null;
t.btn3 = null;
t.btn4 = null;
t.btn5 = null;
t.progressBar = null;
t.curTag = 0;
t.curmp = 0;
t._time = 0;
t.n = 0;
t.isStartHeal = !1;
t.hyTime2Use = 0;
t.isBool = !1;
t.curHp = 0;
t.curHpLimit = 0;
t.endHp = 0;
t.endHpLimit = 0;
t.addHp = 0;
t.addHpLimit = 0;
t.maxHpLimit = 0;
t.hpProInterval = .015;
t.hpProTime = 2.5;
return t;
}
o.prototype.onLoad = function() {
var t = this;
e.prototype.onLoad.call(this);
this.bg = this.getPathByNode("Bg");
this.cure = this.getPathByNode("Bg/cure");
this.label = this.getPathByNode("Bg/cure/Label");
this.progressBar = this.getPathByNode("Bg/cure/ProgressBar");
this.bar = this.getPathByNode("Bg/cure/ProgressBar/bar");
this.hpCure = this.getPathByNode("Bg/hpCure");
this.hpLabel = this.getPathByNode("Bg/hpCure/Label").getComponent(cc.Label);
this.hpLimitProBar = this.getPathByNode("Bg/hpCure/proBarHpLimit").getComponent(cc.ProgressBar);
this.hpProBar = this.getPathByNode("Bg/hpCure/proBarHp").getComponent(cc.ProgressBar);
this.btn = this.getPathByNode("Bg/button");
this.btn1 = this.getPathByNode("Bg/button1");
this.addButtonListen(this.btn1, this, this.selectCallBack, 1);
this.btn2 = this.getPathByNode("Bg/button2");
this.addButtonListen(this.btn2, this, this.selectCallBack, 2);
this.btn3 = this.getPathByNode("Bg/button3");
this.addButtonListen(this.btn3, this, this.selectCallBack, 3);
this.btn4 = this.getPathByNode("Bg/button4");
this.addButtonListen(this.btn4, this, this.onClick, 1);
this.btn5 = this.getPathByNode("Bg/button5");
this.addButtonListen(this.btn5, this, this.onClick, 2);
this.node.setContentSize(cc.view.getVisibleSize());
this.getRoleControlPos();
this.node.on(cc.Node.EventType.TOUCH_END, function(e) {
e.stopPropagation();
t.isBool || t.closeLayerUI();
}, this);
};
o.prototype.addEventListeners = function() {
c.MessageCenter.on(v.EvName.ON_MP_RECOVER_STARTED, this.onMpRecoverStarted, this);
c.MessageCenter.on(v.EvName.END_DAZUO_EVENT, this.endStartEvent, this);
c.MessageCenter.on(v.EvName.CLOSE_HURT_HUNG_EVENT, this.closeCallBackEvent, this);
c.MessageCenter.on(v.EvName.CLOSE_ROLE_HANG_EVENT, this.closeEvent, this);
};
o.prototype.removeEventListeners = function() {
c.MessageCenter.off(v.EvName.ON_MP_RECOVER_STARTED, this.onMpRecoverStarted, this);
c.MessageCenter.off(v.EvName.END_DAZUO_EVENT, this.endStartEvent, this);
c.MessageCenter.off(v.EvName.CLOSE_ROLE_HANG_EVENT, this.closeEvent, this);
};
o.prototype.start = function() {
this.cure.active = !1;
this.hpCure.active = !1;
this.btn4.active = !1;
this.btn.active = !1;
if (h.DriverModel.isCanUseMount()) {
this.btn.active = !0;
this.addButtonListen(this.btn, this, this.onClick, 0);
this.btn.getComponentInChildren(cc.Label).string = r.getText(h.DriverModel.getLocationMountState() ? 1545 : 1544);
}
var e = f.UserModel.entity;
Math.floor(e.mp.remaining) < Math.floor(e.mp.limit) ? this.btn1.active = !0 : this.btn1.active = !1;
Math.floor(e.hp.remaining) < Math.floor(e.hp.limit) ? this.btn2.active = !0 : this.btn2.active = !1;
Math.floor(e.hp.limit) < Math.floor(e.hp.finalValue) ? this.btn3.active = !0 : this.btn3.active = !1;
var o = _.MarryModel.houseMap;
o && !cc.js.isEmptyObject(o) ? this.btn5.active = !0 : this.btn5.active = !1;
Promise.resolve().then(function() {
return t("../../../scripts3/model3/DelegateModel");
}).then(function() {});
};
o.prototype.onClick = function(e) {
var o = parseInt(e.node.tag1);
if (0 == o) {
h.DriverModel.setLocationMountState();
this.closeLayerUI();
c.MessageCenter.dispatch(v.EvName.CHANGE_PLAYER_EVENT);
} else if (2 == o) {
Promise.resolve().then(function() {
return t("../../../scripts3/model3/DelegateModel");
}).then(function(t) {
t.DelegateModel.reqGetHelperCallList();
});
this.closeLayerUI();
} else this.closeCallBackFunc();
};
o.prototype.startHurtEvent = function() {
this.btn.active = !1;
this.btn1.active = !1;
this.btn2.active = !1;
this.btn3.active = !1;
this.btn5.active = !1;
};
o.prototype.onMpRecoverStarted = function() {
h.DriverModel.unloadMountState(!0);
c.MessageCenter.dispatch(v.EvName.PLAYER_STUDY_EVENT, {
state: !0,
tag: 1
});
this.curmp = f.UserModel.entity.mp.remaining;
this._time = p.TimeMgr.getSTimestamp();
this.isStartHeal = !0;
this.hyTime2Use = g.TrainingMpModel.hyTime;
this.cure.active = !0;
this.startHurtEvent();
this.btn4.active = !0;
};
o.prototype.endStartEvent = function() {
h.DriverModel.unloadMountState(!1);
this.closeLayerUI();
c.MessageCenter.dispatch(v.EvName.PLAYER_STUDY_EVENT, {
state: !1,
tag: 0
});
};
o.prototype.closeCallBackEvent = function() {
1 == this.curTag && this.closeCallBackFunc();
};
o.prototype.closeLayerUI = function() {
l.PopUpMgr.removePopUp(this.node);
b.RoleOtherInfo.isRoleTouch = !0;
};
o.prototype.closeEvent = function() {
this.closeLayerUI();
};
o.prototype.updateMpView = function(t, e) {
t = Math.floor(t);
e = Math.floor(e);
this.label.active = !0;
this.progressBar.active = !0;
this.label.getComponent(cc.Label).string = "[" + t + "/" + e + "]";
this.bar.getComponent(cc.Sprite).fillRange = t / e;
};
o.prototype.selectCallBack = function(t) {
var e = t.node.tag1;
this.curTag = e;
if (1 == e || 2 == e || 3 == e) {
var o = f.UserModel.entity, i = "";
switch (e) {
case 1:
o.hunger.remaining <= 0 ? i = r.getText(386) : u.SkillTable.getSkillsByType(a.NEIGONG).length <= 1 && (i = r.getText(437));
break;

case 2:
o.mp.remaining <= 0 ? i = r.getText(82) : o.hunger.remaining <= 0 ? i = r.getText(386) : u.SkillTable.getSkillsByType(a.NEIGONG).length <= 1 && (i = r.getText(437));
break;

case 3:
o.hunger.remaining <= 0 ? i = r.getText(386) : o.mp.remaining <= 0 ? i = r.getText(82) : u.SkillTable.getSkillsByType(a.NEIGONG).length <= 1 && (i = r.getText(437));
}
if (i.length > 0) y.default.show(i); else {
this.isBool = !0;
if (1 == e) g.TrainingMpModel.startRecoverMp(); else if (2 == e) {
h.DriverModel.unloadMountState(!0);
this.startHurtEvent();
this.startRecoverHp();
I.SkillModel.reqUploadHeal();
c.MessageCenter.dispatch(v.EvName.PLAYER_STUDY_EVENT, {
state: !0,
tag: e
});
} else {
h.DriverModel.unloadMountState(!0);
this.startHurtEvent();
this.startRecoverHpLimit();
I.SkillModel.reqUploadHeal();
c.MessageCenter.dispatch(v.EvName.PLAYER_STUDY_EVENT, {
state: !0,
tag: e
});
}
}
}
};
o.prototype.resetHpProValues = function() {
this.curHp = 0;
this.curHpLimit = 0;
this.endHp = 0;
this.endHpLimit = 0;
this.addHp = 0;
this.addHpLimit = 0;
this.maxHpLimit = 0;
};
o.prototype.updateHpLimitPro = function() {
this.curHp += this.addHp;
this.curHpLimit += this.addHpLimit;
this.curHp = Math.min(this.curHp, this.endHp);
this.curHpLimit = Math.min(this.curHpLimit, this.endHpLimit);
if (this.curHp >= this.endHp && this.curHpLimit >= this.endHpLimit) {
this.unschedule(this.updateHpLimitPro);
this.resetHpProValues();
this.endStartEvent(null, null);
} else {
this.hpLabel.string = Math.floor(this.curHpLimit) + "/" + this.maxHpLimit + "(" + Math.floor(this.curHpLimit / this.maxHpLimit * 100) + "%)";
this.hpProBar.progress = this.curHp / this.maxHpLimit;
this.hpLimitProBar.progress = this.curHpLimit / this.maxHpLimit;
}
};
o.prototype.startRecoverHpLimit = function() {
var t = f.UserModel.entity.hp.remaining, e = f.UserModel.entity.hp.limit;
f.UserModel.entity.regenerate();
this.endHp = f.UserModel.entity.hp.remaining;
this.endHpLimit = f.UserModel.entity.hp.limit;
this.maxHpLimit = f.UserModel.entity.hp.finalValue;
this.addHp = this.hpProInterval / this.hpProTime * (this.endHp - t);
this.addHpLimit = this.hpProInterval / this.hpProTime * (this.endHpLimit - e);
this.curHp = t;
this.curHpLimit = e;
this.hpLabel.string = e.toString() + "/" + this.maxHpLimit.toString();
this.hpLimitProBar.progress = this.curHpLimit / this.maxHpLimit;
this.hpProBar.progress = this.curHp / this.maxHpLimit;
this.hpCure.active = !0;
this.schedule(this.updateHpLimitPro, this.hpProInterval);
};
o.prototype.startRecoverHp = function() {
var t = f.UserModel.entity.hp.remaining;
f.UserModel.entity.degreeLv = b.RoleOtherInfo.getDegreeLv();
f.UserModel.entity.breathe();
this.endHp = f.UserModel.entity.hp.remaining;
this.curHpLimit = f.UserModel.entity.hp.limit;
this.maxHpLimit = f.UserModel.entity.hp.finalValue;
this.addHp = this.hpProInterval / this.hpProTime * (this.endHp - t);
this.curHp = t;
this.hpLimitProBar.progress = this.curHpLimit / this.maxHpLimit;
this.hpProBar.progress = this.curHp / this.maxHpLimit;
this.hpLabel.string = t.toString() + "/" + this.curHpLimit.toString();
this.hpCure.active = !0;
this.schedule(this.updateHpProgress, this.hpProInterval);
};
o.prototype.updateHpProgress = function() {
this.curHp += this.addHp;
if (this.curHp >= this.endHp) {
this.unschedule(this.updateHpProgress);
this.endStartEvent(null, null);
this.resetHpProValues();
} else {
this.hpLabel.string = Math.floor(this.curHp) + "/" + this.curHpLimit + "(" + Math.floor(this.curHp / this.curHpLimit * 100) + "%)";
this.hpProBar.progress = this.curHp / this.maxHpLimit;
}
};
o.prototype.closeCallBackFunc = function() {
this.isStartHeal = !1;
g.TrainingMpModel.endRecoverMp();
h.DriverModel.unloadMountState(!1);
this.closeLayerUI();
c.MessageCenter.dispatch(v.EvName.PLAYER_STUDY_EVENT, {
state: !1,
tag: 0
});
};
o.prototype.getRoleControlPos = function() {
var t = f.UserModel.player.convertToWorldSpaceAR(cc.v3(0, 100, 0)), e = this.node.convertToNodeSpaceAR(t);
e.x -= C.LayerMgr.camera.node.position.x;
e.y -= C.LayerMgr.camera.node.position.y;
this.bg.setPosition(e);
};
o.prototype.update = function() {
var t = this;
if (this.isStartHeal) {
var e = p.TimeMgr.getSTimestamp(), o = .001 * (e - this._time);
this._time = e;
o < 0 && (o = 0);
var i = f.UserModel.entity;
if (this.curmp < i.mp.limit) {
if (this.hyTime2Use > 0) {
this.hyTime2Use -= 1e3 * o;
if (this.hyTime2Use < 0) {
var s = d.NonBattleBuffModel.getStatus(1043);
s && d.NonBattleBuffModel.removeStatus(s);
this.hyTime2Use = 0;
}
}
this.n += g.TrainingMpModel.getTrainingSpeed() * o;
cc.log("回气速度值 " + g.TrainingMpModel.getTrainingSpeed());
for (;this.n > 1; ) {
var n = Math.floor(this.n), a = i.mp.limit - this.curmp;
n = n < a ? n : a;
this.curmp += n;
this.n -= n;
if (this.curmp >= i.mp.limit) {
this.isStartHeal = !1;
y.default.show(r.getText(918), [ {
flag: 0,
name: r.getText(634)
} ], function() {
t.closeCallBackFunc();
}, "", !1);
break;
}
}
this.updateMpView(this.curmp, i.mp.limit);
}
}
};
o.prototype.onDestroy = function() {
this.isStartHeal = !1;
e.prototype.onDestroy.call(this);
this.node.targetOff(this);
h.DriverModel.unloadMountState(!1);
b.RoleOtherInfo.isRoleTouch = !0;
};
return n([ M ], o);
}(m.UIComponent);
o.RoleControlUI = B;
cc._RF.pop();
}, {
"../../../scripts/battlesystem/SkillTypes": void 0,
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/DriverModel": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/NonBattleBuffModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SkillModel": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../../scripts/models/TrainingMpModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts3/model3/DelegateModel": void 0
} ],