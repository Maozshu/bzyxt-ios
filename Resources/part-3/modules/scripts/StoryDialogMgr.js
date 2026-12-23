StoryDialogMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a6462VdugtK95G6M29nNXja", "StoryDialogMgr");
Object.defineProperty(o, "__esModule", {
value: !0
});
var i = t("../core/events/MessageCenter"), n = t("../core/ui/mgrs/PopUpMgr"), r = t("../gui/uicomponents/Alert"), a = t("../models/TaskModel"), s = t("../utils/EvName"), l = t("./BundleMgr"), c = t("./LayerMgr"), p = function() {
function t() {}
t.addDialogEvent = function(t, e, o, r, p, h, u) {
void 0 === o && (o = null);
void 0 === r && (r = null);
void 0 === p && (p = null);
void 0 === h && (h = null);
void 0 === u && (u = []);
a.TaskModel.showFrameWork = !0;
if (0 == u.length) this.addSpecialDialog(t, e, o, r, p, h); else {
i.MessageCenter.dispatch(s.EvName.CHANGE_PLAYER_MOVE_STATE, !1);
l.default.prefabs.load("taskUI/TaskFrameWork", cc.Prefab, function(i, a) {
if (!i) {
var s = cc.instantiate(a);
n.PopUpMgr.addPopUp(s, c.LayerMgr.popUpLayer);
s.addComponent("StoryDialogueShow").setData(t, e, o, r, p, h, u);
}
});
}
};
t.addDialogEvent1 = function(t, e, o, r, p, h, u) {
void 0 === o && (o = null);
void 0 === r && (r = null);
void 0 === p && (p = null);
void 0 === h && (h = null);
void 0 === u && (u = []);
a.TaskModel.showFrameWork = !0;
i.MessageCenter.dispatch(s.EvName.CHANGE_PLAYER_MOVE_STATE, !1);
l.default.prefabs.load("taskUI/TaskFrameWork", cc.Prefab, function(i, a) {
if (!i) {
var s = cc.instantiate(a);
n.PopUpMgr.addPopUp(s, c.LayerMgr.popUpLayer);
s.addComponent("StoryDialogueShow").setData1(t, e, o, r, p, h, u);
}
});
};
t.addSpecialDialog = function(t, e, o, r, p, h, u) {
void 0 === o && (o = null);
void 0 === r && (r = null);
void 0 === p && (p = null);
void 0 === h && (h = null);
void 0 === u && (u = "");
a.TaskModel.showFrameWork = !0;
i.MessageCenter.dispatch(s.EvName.CHANGE_PLAYER_MOVE_STATE, !1);
l.default.prefabs.load("taskUI/TaskFrameWork", cc.Prefab, function(i, a) {
if (!i) {
var s = cc.instantiate(a);
n.PopUpMgr.addPopUp(s, c.LayerMgr.popUpLayer);
s.addComponent("BrothelStoryUI").setData(t, e, o, r, p, h, u);
}
});
};
t.addSpecialDialog1 = function(t, e, o) {
void 0 === o && (o = null);
a.TaskModel.showFrameWork = !0;
i.MessageCenter.dispatch(s.EvName.CHANGE_PLAYER_MOVE_STATE, !1);
l.default.prefabs.load("taskUI/TaskFrameWork", cc.Prefab, function(i, r) {
if (!i) {
var a = cc.instantiate(r);
n.PopUpMgr.addPopUp(a, c.LayerMgr.popUpLayer);
a.addComponent("DialogActionUI").setData(t, e, o);
}
});
};
t.addSpecialDialog2 = function(t, e, o) {
void 0 === o && (o = null);
a.TaskModel.showFrameWork = !0;
i.MessageCenter.dispatch(s.EvName.CHANGE_PLAYER_MOVE_STATE, !1);
l.default.prefabs.load("taskUI/TaskFrameWork", cc.Prefab, function(i, r) {
if (!i) {
var a = cc.instantiate(r);
n.PopUpMgr.addPopUp(a, c.LayerMgr.popUpLayer);
var s = a.addComponent("BrothelStoryUI");
s.setData(t, e, o);
s.jumpBtnCtrl(!1);
}
});
};
t.addBuyItemUI = function(t, e) {
var o = "comUI/tanchuang/ChooseItemUI";
switch (e) {
case 0:
case 1:
case 2:
case 3:
case 4:
case 5:
case 6:
case 7:
case 8:
case 10:
case 11:
case 12:
case 13:
case 14:
case 15:
case 16:
case 17:
case 18:
break;

case 19:
case 20:
o = "comUI/tanchuang/StoreSelectBox";
break;

case 21:
l.default.loadFrom(l.default.monolopBundle, "monopoly/MonolopSelect", cc.Prefab).then(function(e) {
var o = cc.instantiate(e);
n.PopUpMgr.addPopUp(o, c.LayerMgr.popUpLayer, 1, !0);
o.addComponent("MonolopSelect").setData(t);
});
break;

case 26:
o = "comUI/tanchuang/StoreSelectBox";
break;

case 27:
case 28:
case 30:
case 31:
case 32:
o = "comUI/tanchuang/StoreSelectBox";
}
21 != e && l.default.prefabs.load(o, cc.Prefab, function(o, i) {
var r = cc.instantiate(i);
n.PopUpMgr.addPopUp(r, c.LayerMgr.popUpLayer, 1, !0);
r.addComponent("BuyItemUI" + e).setData(t);
});
};
t.addShowRewardUI1 = function(t, e, o, i, n, a, s) {
void 0 === t && (t = null);
void 0 === e && (e = null);
void 0 === o && (o = {});
void 0 === i && (i = {});
void 0 === n && (n = null);
void 0 === a && (a = null);
void 0 === o && (o = {});
void 0 === i && (i = {});
void 0 === a && (a = []);
r.default.showReward(t, e, o, i, n, a, void 0, void 0, s);
};
t.addShowRewardUI2 = function(t, e) {
r.default.showRewardFeel(t, e);
};
t.CartoonPlayerPic = function(t, e) {
l.default.prefabs.load("comUI/PlayCartoonUI", cc.Prefab, function(o, i) {
var r = cc.instantiate(i);
n.PopUpMgr.addPopUp(r, c.LayerMgr.popUpLayer);
r.addComponent("PlayCartoonUI").setData(t, function() {
e();
});
});
};
t.KillDialogUI = function(t) {
l.default.prefabs.load("comUI/KillDeadUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
n.PopUpMgr.addPopUp(i, c.LayerMgr.popUpLayer);
i.addComponent("KillDeadUI").setData(t);
});
};
return t;
}();
o.default = p;
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gui/uicomponents/Alert": "Alert",
"../models/TaskModel": "TaskModel",
"../utils/EvName": "EvName",
"./BundleMgr": "BundleMgr",
"./LayerMgr": "LayerMgr"
} ],