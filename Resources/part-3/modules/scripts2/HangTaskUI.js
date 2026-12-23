HangTaskUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "817483uje1Ew4/Lj4qUibKw", "HangTaskUI");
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
o.HangTaskUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/models/EntrustModel"), l = t("../../../scripts/gui/uicomponents/Alert"), p = t("../../../scripts/gameconfigs/LangMgr"), h = t("../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../scripts/mgrs/BundleMgr"), u = t("../../../scripts/models/UserModel"), g = t("../../../scripts/core/events/MessageCenter"), f = t("../../../scripts/utils/EvName"), m = t("../../../scripts/mgrs/TimeMgr"), v = t("../../../scripts/models/InventoryDB"), y = cc._decorator.ccclass, I = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/EntrustUI";
e.selectChangeList = {};
e.itemList = [];
e.finishTaskNum = 0;
e.entrustTaskArray = [];
e.desTxt = null;
e.proprTxt = null;
e.needTipLabel = null;
e.listView = null;
e.sprite_button = null;
e.sprite_button2 = null;
e.sprite_spriteMessage = null;
e.sprite_sprite2_label2 = null;
e.timeLabel = null;
e.curItem = null;
e.showBox = null;
e.title = null;
e.toggle = null;
e.tageType = 0;
e.delegateAy = [];
e.isChecked = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.selectChangeList = {};
this.itemList = [];
this.finishTaskNum = 0;
this.entrustTaskArray = [];
this.desTxt = this.getPathByNode("sprite/sprite2/label2");
this.proprTxt = this.getPathByNode("sprite/label3");
this.needTipLabel = this.getPathByNode("sprite/label6");
this.listView = this.getPathByNode("sprite/scrollview/view/content");
this.sprite_button = this.getPathByNode("sprite/button");
this.sprite_button2 = this.getPathByNode("sprite/button2");
this.sprite_spriteMessage = this.getPathByNode("sprite/spriteMessage");
this.sprite_sprite2_label2 = this.getPathByNode("sprite/sprite2/label2");
this.timeLabel = this.getPathByNode("sprite/sprite2/timeLabel");
this.addButtonListen(this.sprite_button, this, this.changeFunc, 1);
this.addButtonListen(this.sprite_button2, this, this.changeFunc, 2);
this.addButtonListen(this.sprite_spriteMessage, this, this.onTapTip);
this.showBaseUI();
this.showBoxUI();
};
e.prototype.addEventListeners = function() {
g.MessageCenter.on(f.EvName.SELECT_CHANGE_EVENT, this.onSelectChangeCallBack, this);
g.MessageCenter.on(f.EvName.SELECT_CHECK_TASK_EVENT, this.onSelectCheckCallBack, this);
g.MessageCenter.on(f.EvName.START_ENTRUST_TASK_EVENT, this.onStartEntrustTaskCallBack, this);
g.MessageCenter.on(f.EvName.QUICK_FINISH_TASK_EVENT, this.onQuickFinishCallBack, this);
g.MessageCenter.on(f.EvName.CHANGE_ENTRUST_TASK_EVENT, this.onEntrustChangeCallBack, this);
g.MessageCenter.on(f.EvName.SUCCESS_TASK_EVENT, this.onRewardCallBack, this);
};
e.prototype.removeEventListeners = function() {
g.MessageCenter.off(f.EvName.SELECT_CHANGE_EVENT, this.onSelectChangeCallBack, this);
g.MessageCenter.off(f.EvName.SELECT_CHECK_TASK_EVENT, this.onSelectCheckCallBack, this);
g.MessageCenter.off(f.EvName.START_ENTRUST_TASK_EVENT, this.onStartEntrustTaskCallBack, this);
g.MessageCenter.off(f.EvName.QUICK_FINISH_TASK_EVENT, this.onQuickFinishCallBack, this);
g.MessageCenter.off(f.EvName.CHANGE_ENTRUST_TASK_EVENT, this.onEntrustChangeCallBack, this);
g.MessageCenter.off(f.EvName.SUCCESS_TASK_EVENT, this.onRewardCallBack, this);
};
e.prototype.changeFunc = function(t) {
var e = t.node.tag1;
this.delegateAy = [];
for (var o in this.selectChangeList) this.delegateAy.push(o);
if (this.delegateAy.length <= 0) l.default.show(p.getText("1570")); else {
this.tageType = e;
this.title.getComponent(cc.Label).string = 1 == e ? p.getText("1569").replace(/\[1\]/, this.needPayCoinNum(this.delegateAy.length)) : p.getText("1610").replace(/\[1\]/, this.delegateAy.length);
var i = cc.sys.localStorage.getItem(h.RoleBaseInfo.roleID + "hangTaskBoxTisp1"), s = cc.sys.localStorage.getItem(h.RoleBaseInfo.roleID + "hangTaskBoxTisp2");
if (1 != e || i && "false" != i) if (2 != e || s && "false" != s) {
this.showBox.active = !1;
this.enterSvr(e, this.delegateAy);
} else {
this.showBox.active = !0;
this.toggle.getComponent(cc.Toggle).isChecked = !1;
this.isChecked = !1;
} else {
this.showBox.active = !0;
this.toggle.getComponent(cc.Toggle).isChecked = !1;
this.isChecked = !1;
}
}
};
e.prototype.enterSvr = function(t, e) {
if (1 == t) h.RoleBaseInfo.coins < this.needPayCoinNum(e.length) ? l.default.show(p.getText(1573) + this.needPayCoinNum(e.length).toString() + p.getText(35)) : c.EntrustModel.reqChangeDelegateTask(e, 1); else if (h.RoleBaseInfo.getItemNum(4540) < e.length) {
var o = r.getItem(4540, "item");
l.default.show(p.getText(1573) + p.getText(o.Name) + " x" + e.length);
} else c.EntrustModel.reqChangeDelegateTask(e, 2);
};
e.prototype.setData = function(t) {
this.entrustTaskArray = t;
this.entrustTaskArray.sort(function(t, e) {
var o = {
4: 1,
3: 2,
2: 3,
1: 4,
5: 5
};
return o[t.state] - o[e.state];
});
this.entrustTaskArray.sort(function(t, e) {
var o = {
1: 1,
2: 2,
3: 2,
4: 2,
5: 2
};
return o[t.type] - o[e.type];
});
var e = this;
d.default.prefabs.load("shopUI/EntrustOptionUI", cc.Prefab, function(t, o) {
for (var i = 0; i < e.entrustTaskArray.length; i++) {
var s = cc.instantiate(o);
e.listView.addChild(s);
s.addComponent("HangTaskRender").setNewBaseData(e.entrustTaskArray[i]);
e.itemList.push(s);
5 == e.entrustTaskArray[i].state && e.finishTaskNum++;
}
e.setShowFinishNum();
});
};
e.prototype.showBaseUI = function() {
var t = r.getTable("entrust_open"), e = u.UserModel.entity.exp, o = 0;
for (var i in t) if (t[i].limit > e) {
o = t[i].limit;
break;
}
if (o > 0) {
this.needTipLabel.active = !0;
this.needTipLabel.getComponent(cc.Label).string = p.getText(1598).replace(/\[1\]/, o);
} else this.needTipLabel.active = !1;
};
e.prototype.onTapTip = function() {
l.default.show(p.getText(1566));
};
e.prototype.showTaskDes = function(t) {
var e = "", o = r.getItem(t.type, "entrust_task");
if (1 == t.type) e = p.getText(o.describe); else if (2 == t.type) {
var i = r.getItem(t.param[0], "npc");
e = p.getText(o.describe).replace(/\[1\]/, p.getText(i.NpcName));
var s = r.getItem(t.param[1], "item");
e = (e = e.replace(/\[2\]/, p.getText(s.Name))).replace(/\[3\]/, t.param[2]);
} else if (3 == t.type) {
var n = r.getItem(t.param[0], "npc");
e = p.getText(o.describe).replace(/\[1\]/, t.param[2]);
var a = r.getItem(t.param[1], "skill");
e = (e = e.replace(/\[2\]/, p.getText(a.Name))).replace(/\[3\]/, p.getText(n.NpcName));
} else {
var c = r.getItem(t.param[0], "map");
e = (e = p.getText(o.describe).replace(/\[1\]/, p.getText(c.Name))).replace(/\[2\]/, t.param[1]);
}
this.sprite_sprite2_label2.active = !0;
this.desTxt.getComponent(cc.Label).string = e;
};
e.prototype.needPayCoinNum = function(t) {
for (var e = 0, o = r.getItem(1, "entrust_detailed"), i = c.EntrustModel.entrustNum; i < parseInt(t + c.EntrustModel.entrustNum); i++) e += parseInt(o.frist) + Math.ceil(i * o.add);
return e;
};
e.prototype.onSelectChangeCallBack = function(t, e) {
var o = e.id;
1 == e.selectState ? this.selectChangeList[o] = !0 : this.selectChangeList.hasOwnProperty(o) && delete this.selectChangeList[o];
};
e.prototype.onSelectCheckCallBack = function(t, e) {
var o = e.data;
this.showTaskDes(o);
this.curItem && this.curItem.setSelectState(!1);
this.curItem = e.target;
this.curItem.setSelectState(!0);
};
e.prototype.onStartEntrustTaskCallBack = function(t, e) {
var o = e.target;
o.startEntrustEvent(e.time);
this.selectChangeList.hasOwnProperty(o.getItemId()) && delete this.selectChangeList[o.getItemId()];
};
e.prototype.onQuickFinishCallBack = function(t, e) {
var o = e.target, i = e.caidan;
o.addSpeedEvent(i);
};
e.prototype.onEntrustChangeCallBack = function(t, e) {
for (var o = 0; o < this.entrustTaskArray.length; o++) {
var i = this.entrustTaskArray[o];
e.hasOwnProperty(i.id) && (this.entrustTaskArray[o] = e[i.id]);
}
for (var s = 0; s < this.itemList.length; s++) {
var n = this.itemList[s].getComponent("HangTaskRender");
e.hasOwnProperty(n.getItemId()) && n.setNewBaseData(e[n.getItemId()]);
if (this.curItem && e.hasOwnProperty(this.curItem.getItemId())) {
this.curItem.setSelectState(!1);
this.sprite_sprite2_label2.active = !1;
this.curItem = null;
}
}
};
e.prototype.update = function() {
if (this.curItem && 3 == this.curItem.getCurState()) {
var t = this.curItem.getBeginTime(), e = m.TimeMgr.getSTimestamp(), o = this.curItem.getNeedTime();
this.timeLabel.active = !0;
this.timeLabel.getComponent(cc.Label).string = e > t && e - t < o ? p.getText(1583) + v.InventoryDB.getDurationTime(o - (e - t)) : p.getText(1583) + v.InventoryDB.getDurationTime(0);
} else this.timeLabel.active = !1;
};
e.prototype.onRewardCallBack = function(t, e) {
e.target.successReward();
this.finishTaskNum++;
this.setShowFinishNum();
};
e.prototype.setShowFinishNum = function() {
this.proprTxt.getComponent(cc.Label).string = p.getText(1584) + "(" + this.finishTaskNum + "/" + this.entrustTaskArray.length + ")";
};
e.prototype.showBoxUI = function() {
this.showBox = this.getPathByNode("showBoxUI");
this.showBox.active = !1;
this.title = this.getPathByNode("showBoxUI/bgNode/title");
this.toggle = this.getPathByNode("showBoxUI/bgNode/Toggle");
this.toggle.getComponent(cc.Toggle).isChecked = !1;
var t = this.getPathByNode("showBoxUI/bgNode/Button1"), e = this.getPathByNode("showBoxUI/bgNode/Button2");
this.addButtonListen(t, this, this.onClick, 0);
this.addButtonListen(e, this, this.onClick, 1);
this.addButtonListen(this.toggle, this, this.onClick, 2);
};
e.prototype.onClick = function(t) {
var e = t.node.tag1;
if (0 == e) {
this.enterSvr(this.tageType, this.delegateAy);
this.showBox.active = !1;
1 == this.tageType ? cc.sys.localStorage.setItem(h.RoleBaseInfo.roleID + "hangTaskBoxTisp1", JSON.stringify(this.isChecked)) : cc.sys.localStorage.setItem(h.RoleBaseInfo.roleID + "hangTaskBoxTisp2", JSON.stringify(this.isChecked));
} else 1 == e ? this.showBox.active = !1 : 2 == e && (this.isChecked = !this.isChecked);
};
return n([ y ], e);
}(a.UIComponent);
o.HangTaskUI = I;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/EntrustModel": void 0,
"../../../scripts/models/InventoryDB": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],