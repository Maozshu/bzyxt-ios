GuestModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "90e6b1iD+JIeant27oHQY/y", "GuestModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.GuestModel = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../gameconfigs/AppData"), r = t("./vos/RoleBaseInfo"), a = t("./MarryModel"), s = t("../mgrs/StoryDialogMgr"), l = t("./TaskSystemMgr"), c = t("../gamescenes/sceneModel/CalendarMgr"), p = t("../core/ui/mgrs/PopUpMgr"), h = t("../mgrs/LayerMgr"), u = t("./TaskModel"), f = function() {
function e() {
this.guestAllObj = {};
this.curHour = 0;
this.weather = 0;
}
e.prototype.getGuestNpcInfo = function(t) {
var e = i.getTable("guests"), o = r.RoleBaseInfo.school, n = r.RoleBaseInfo.goodEvilCamp;
for (var a in e) {
if (o != t && t == e.menpai && l.default.judgeTaskCondition(e[a].requireid)) {
e = e[a];
break;
}
if (n > 0 && o != t && t == e.menpai && l.default.judgeTaskCondition(e[a].requireid)) {
e = e[a];
break;
}
}
return {};
};
e.prototype.getGuestMapNpc = function(t) {
var e = {}, o = i.getTable("guests");
for (var n in o) if (t == o[n].seatid && l.default.judgeTaskCondition(o[n].requireid)) {
e = o[n];
this.guestAllObj[t] = o[n];
break;
}
return e;
};
e.prototype.enterTalkNpc = function(e) {
if (!this.checkPartnerTask()) {
var o = r.RoleBaseInfo.getItemNum(4278), n = i.getItem(e, "npc"), l = a.MarryModel.loveState;
if (2 != l && !a.MarryModel.childData.hasOwnProperty("childName") && o > 0) s.default.addDialogEvent(n.Description, 0, null, this.divorceComicsFunc.bind(this)); else {
var p = 0, h = !1;
if (c.CalendarMgr.curHour < 7) p = a.MarryModel.getMarryWifeTalk(); else if (0 == l) {
p = 356;
h = !0;
} else p = a.MarryModel.getMarryWifeTalk();
if (0 == l && h) if (2 == r.RoleBaseInfo.sexState) {
var u = [ 1700134, 1700135, 1700136 ], f = Math.floor(Math.random() * u.length);
s.default.addDialogEvent(u[f], 0, function() {
a.MarryModel.reqMakeLove(2);
});
} else s.default.addDialogEvent(p, 0, null, function() {
a.MarryModel.reqMakeLove(1);
}.bind(this), function() {
a.MarryModel.reqMakeLove(2);
}.bind(this)); else {
if (2 == l && (r.RoleBaseInfo.getItemNum(4379) > 0 || r.RoleBaseInfo.getItemNum(4380) > 0)) {
s.default.addDialogEvent(361, 0, null, function() {
Promise.resolve().then(function() {
return t("./ChildrenModel");
}).then(function(t) {
t.ChildrenModel.reqChooseSex(0);
});
}, function() {
Promise.resolve().then(function() {
return t("./ChildrenModel");
}).then(function(t) {
t.ChildrenModel.reqChooseSex(1);
});
});
return;
}
s.default.addDialogEvent(p, 0);
}
}
}
};
e.prototype.divorceComicsFunc = function() {
var t = new cc.Node();
t.setContentSize(cc.view.getVisibleSize());
p.PopUpMgr.addPopUp(t, h.LayerMgr.popUpLayer);
var e = "ui/marry/lh1";
n.lang == n.L_EN && (e += "_en");
t.addComponent("MarryStoryComics").setData({
pnaAy: [ e ],
callBack: function() {
a.MarryModel.reqDivorceNpc();
}
});
};
e.prototype.makeComicsFunc = function() {
var t = new cc.Node();
t.setContentSize(cc.view.getVisibleSize());
p.PopUpMgr.addPopUp(t, h.LayerMgr.popUpLayer);
t.addComponent("MarryStoryComics").setData({
pnaAy: [ a.MarryModel.getDfPic() ],
callBack: null
});
};
e.prototype.destroy = function() {
this.guestAllObj = {};
};
e.prototype.checkPartnerTask = function() {
var t = a.MarryModel.getWifeNpcId(), e = !1;
if (t > 0) for (var o = a.MarryModel.getWifeAddTaskId(t), i = 0; i < o.length; i++) if (u.TaskModel.checkTaskStateUIFunc(o[i])) {
e = !0;
break;
}
return e;
};
return e;
}();
o.GuestModel = new f();
cc._RF.pop();
}, {
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/AppData": "AppData",
"../gameconfigs/CFMgr": "CFMgr",
"../gamescenes/sceneModel/CalendarMgr": "CalendarMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"./ChildrenModel": "ChildrenModel",
"./MarryModel": "MarryModel",
"./TaskModel": "TaskModel",
"./TaskSystemMgr": "TaskSystemMgr",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],