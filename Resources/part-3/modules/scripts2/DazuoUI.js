DazuoUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e4648WcRjBPapJpjqbkGPoM", "DazuoUI");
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
o.DazuoUI = void 0;
var r = t("../../../../scripts/gui/uiComSCript/ONHookUI"), a = t("../../../../scripts/core/events/MessageCenter"), c = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/mgrs/TimeMgr"), p = t("../../../../scripts/models/FishingModel"), h = t("../../../../scripts/models/NonBattleBuffModel"), d = t("../../../../scripts/models/RoleOtherInfo"), u = t("../../../../scripts/models/timebasedbuffs/TimeBasedBuffFactory"), g = t("../../../../scripts/models/TrainingMpModel"), f = t("../../../../scripts/models/WorldChatModel"), m = t("../../../../scripts/utils/EvName"), v = t("../../../../scripts/gui/uicomponents/Alert"), y = t("../../../../scripts/models/vos/PlayerInfo"), I = t("../../../../scripts/utils/SkillUtils"), b = t("../../../../scripts/utils/MadUtilsTS"), C = cc._decorator.ccclass, _ = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.hyTime2Use = 0;
t._isTrainingMp = !1;
t._time = 0;
t.n = 0;
t.curRMp = 0;
t.curMpLmt = 0;
t.curMpBonus = 0;
return t;
}
o.prototype.onLoad = function() {
var o = this;
e.prototype.onLoad.call(this);
this.hyTime2Use = 0;
this._isTrainingMp = !1;
this._time = 0;
this.n = 0;
this.curRMp = 0;
this.curMpLmt = 0;
this.curMpBonus = 0;
this.btns[1].active = !0;
b.MadUtilsTS.isShowRogue() && (this.btns[5].active = !0);
this.labelSkillName.active = !0;
this.labelDes.active = !0;
this.progressBar.active = !0;
this.labelTime.active = !0;
this.btns[1].getComponentInChildren(cc.Label).string = c.getText(33);
this.redPacket = this.btns[1].getChildByName("Background").getChildByName("redPacket");
Promise.resolve().then(function() {
return t("../../../../scripts3/model3/RedPacketModel");
}).then(function(t) {
t.RedPacketModel.setRedPacket(o.redPacket);
});
this.labelSkillName.getComponent(cc.Label).string = c.getText(249) + "...";
this.labelSkillName.setPosition(cc.v3(this.labelSkillName.position.x, this.labelSkillName.position.y - 80));
this.chatRed = this.btns[1].getChildByName("Background").getChildByName("taskCareful");
this.chatRed.active = d.RoleOtherInfo.isFriendChatRed;
};
o.prototype.addEventListeners = function() {
e.prototype.addEventListeners.call(this);
a.MessageCenter.on(m.EvName.START_NG_TRAINING, this.startTraining, this);
a.MessageCenter.on(m.EvName.END_NG_TRAINING, this.endTraining, this);
a.MessageCenter.on(m.EvName.DAZUO_CHANGE_NG_TRAINING, this.dazuChangeTraining, this);
a.MessageCenter.on(m.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
};
o.prototype.removeEventListeners = function() {
e.prototype.removeEventListeners.call(this);
a.MessageCenter.off(m.EvName.START_NG_TRAINING, this.startTraining, this);
a.MessageCenter.off(m.EvName.END_NG_TRAINING, this.endTraining, this);
a.MessageCenter.off(m.EvName.DAZUO_CHANGE_NG_TRAINING, this.dazuChangeTraining, this);
a.MessageCenter.off(m.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
};
o.prototype.start = function() {
this.hyTime2Use = g.TrainingMpModel.hyTime;
this._time = g.TrainingMpModel.startTimestamp;
this.data._isTrainingMp && this.startTraining();
this._isTrainingMp || g.TrainingMpModel.start();
var t = "dazuo_boy";
1 == y.playerInfo.entity.sex && (t = "dazuo_girl");
this.setSkeletonData(this.spineNode1, "ui/uiSpine/xiulian/" + t, "dazuo");
this.waterfall.active = !0;
this.setBufferState();
};
o.prototype.onClick = function(e) {
var o = e.node.tag1;
2 == o ? f.WorldChatModel.openChatUI() : 6 == o && Promise.resolve().then(function() {
return t("../../../../scripts3/model3/RogueModel");
}).then(function(t) {
return t.RogueModel.getRogueData(!0);
});
};
o.prototype.startTraining = function() {
this.hyTime2Use = g.TrainingMpModel.hyTime;
this._time = g.TrainingMpModel.startTimestamp;
this._isTrainingMp = !0;
this.curRMp = 0;
this.curMpLmt = y.playerInfo.entity.mp.limit - y.playerInfo.entity.addEqMp;
this.curMpBonus = y.playerInfo.entity.mpTrainedBonus.baseValue;
};
o.prototype.endTraining = function() {
a.MessageCenter.dispatch(m.EvName.ON_HOOK_BG_CLOSE);
p.FishingModel.getAutoHungData();
};
o.prototype.dazuChangeTraining = function(t, e) {
this.curMpBonus = e;
};
o.prototype.onHookBgUICallBack = function() {
g.TrainingMpModel.end();
this._isTrainingMp = !1;
};
o.prototype.updateMpView = function(t, e) {
t = Math.floor(t);
e = Math.floor(e);
cc.isValid(this.labelTime, !0) && (this.labelTime.getComponent(cc.Label).string = c.getText(3) + "  [" + t + "/" + e + "]");
if (cc.isValid(this.progressBar, !0)) {
var o = this.progressBar.width;
this.progress.width = t / e * o;
}
};
o.prototype.update = function() {
var t = this, e = l.TimeMgr.getSTimestamp(), o = .001 * (e - this._time);
o < 0 && (o = 0);
this._time = e;
if (this._isTrainingMp) {
if (d.RoleOtherInfo.gengudanTime > 0) {
d.RoleOtherInfo.gengudanTime -= o;
d.RoleOtherInfo.gengudanTime < 0 && (d.RoleOtherInfo.gengudanTime = 0);
}
var i = 1e3 * o;
if (this.hyTime2Use > 0 && i > this.hyTime2Use) {
var s = 0, n = 0;
if (r = h.NonBattleBuffModel.getStatus(1043)) {
n = g.TrainingMpModel.getTrainingSpeed();
h.NonBattleBuffModel.removeStatus(r);
s = g.TrainingMpModel.getTrainingSpeed();
} else {
s = g.TrainingMpModel.getTrainingSpeed();
var r;
(r = u.default.getTimeBasedBuff(1043)).startTimestamp = 0;
r.duration = 0;
n = g.TrainingMpModel.getTrainingSpeed();
}
this.n += n * this.hyTime2Use * .001;
this.n += s * (i - this.hyTime2Use) * .001;
this.hyTime2Use = 0;
} else {
this.n += g.TrainingMpModel.getTrainingSpeed() * o;
this.hyTime2Use > 0 && (this.hyTime2Use -= 1e3 * o);
cc.log("玩家当前的打坐速度 == " + g.TrainingMpModel.getTrainingSpeed());
}
for (;this.n > 1; ) {
var a = Math.floor(this.n), p = this.curMpLmt - this.curRMp;
a = a < p ? a : p;
this.curRMp += a;
this.n -= a;
if (this.curRMp >= this.curMpLmt) {
this.curRMp = 0;
this.curMpBonus += 1;
this.curMpLmt += 1;
if (this.curMpBonus >= I.SkillUtils.getMaxNGBonus()) {
this.curMpBonus = I.SkillUtils.getMaxNGBonus();
this._isTrainingMp = !1;
v.default.show(c.getText(1));
this.node.on(cc.Node.EventType.TOUCH_END, function(e) {
e.stopPropagation();
t._isTrainingMp = !1;
g.TrainingMpModel.end();
}, this);
break;
}
}
}
this.updateMpView(this.curRMp, this.curMpLmt);
}
};
o.prototype.onDestroy = function() {
this._isTrainingMp = !1;
e.prototype.onDestroy.call(this);
};
return n([ C ], o);
}(r.ONHookUI);
o.DazuoUI = _;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uiComSCript/ONHookUI": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/FishingModel": void 0,
"../../../../scripts/models/NonBattleBuffModel": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/TrainingMpModel": void 0,
"../../../../scripts/models/WorldChatModel": void 0,
"../../../../scripts/models/timebasedbuffs/TimeBasedBuffFactory": void 0,
"../../../../scripts/models/vos/PlayerInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../../scripts/utils/MadUtilsTS": void 0,
"../../../../scripts/utils/SkillUtils": void 0,
"../../../../scripts3/model3/RedPacketModel": void 0,
"../../../../scripts3/model3/RogueModel": void 0
} ],