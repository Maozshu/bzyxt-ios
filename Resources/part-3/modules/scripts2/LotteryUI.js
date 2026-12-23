LotteryUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f756dmF5NNGVrYG6Btl7qQL", "LotteryUI");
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
o.LotteryUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gui/uicomponents/Alert"), l = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../scripts/models/ActiveModel"), d = t("../../../scripts/core/events/MessageCenter"), u = t("../../../scripts/utils/EvName"), g = t("../../../scripts/net/HttpConst"), f = t("../../../scripts/mgrs/TimeMgr"), m = t("../../../scripts/mgrs/StoryDialogMgr"), v = t("../../../scripts/mgrs/SoundMgr"), y = t("../../../scripts/models/RoleOtherInfo"), I = t("../../../scripts/models/StoreModel"), b = t("../../../scripts/models/InventoryModel"), C = cc._decorator.ccclass, _ = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/DailyGiftUI";
e.numLabel = null;
e.label1 = null;
e.label2 = null;
e.btns = [];
e.gardNodes = {};
e.celllock = 0;
e.cells = [];
e.curCount = 0;
e.isOpenGard = [];
e.gardNode = null;
e.activebegintime = 0;
e.activeendtime = 0;
e.numComplete = 0;
e.rid = "";
e.refresh = 0;
e.rewardArray = {};
e.dayGift = null;
return e;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
var o = this.getPathByNode("tipButton");
this.addButtonListen(o, this, this.onTipClick);
o.active = !0;
this.numLabel = this.getPathByNode("keySprite/keyNumLabel");
this.label1 = this.getPathByNode("label1");
this.label2 = this.getPathByNode("topNode/label2");
for (var i = 0; i < 2; i++) {
var s = this.getPathByNode("Button" + (i + 1));
this.addButtonListen(s, this, this.onClick, i);
this.btns.push(s);
}
var n = a.getTable("lottery");
cc.assetManager.getBundle("store").load("storeUI", cc.SpriteAtlas, function(t, o) {
if (t) cc.log(t); else {
o.addRef();
if (cc.isValid(e.node, !0)) {
e.paths[e.node.uuid] && e.paths[e.node.uuid].decRef();
e.paths[e.node.uuid] = o;
for (var i = 1; i <= 26; i++) {
var s = e.getPathByNode("gifts/Node" + i);
e.addButtonListen(s, e, e.onClickInfo, i);
var r = {};
r.itemId = n[i].award[0];
r.type = n[i].type;
r.num = n[i].award[1];
r.id = n[i].id;
r.bottomSprite1 = s.getChildByName("bottomSprite1");
r.bottomSprite2 = s.getChildByName("bottomSprite2");
r.bottomSprite3 = s.getChildByName("bottomSprite3");
r.bottomSprite4 = s.getChildByName("bottomSprite4");
r.itemSprite = s.getChildByName("itemSprite");
var c = a.getItem(r.itemId, "item");
if (c) {
var l = r.itemSprite.getComponent(cc.Sprite);
l && (l.spriteFrame = o.getSpriteFrame("shop" + c.Name));
}
r.getSprite = s.getChildByName("getSprite");
r.lockSprite = s.getChildByName("lockSprite");
e.gardNodes[i] = r;
}
e.showGard();
} else o.decRef();
}
});
this.curCount = p.RoleBaseInfo.getItemNum(7818);
this.celllock = this.data.cellLock;
this.cells = this.data.cells;
this.activebegintime = this.data.specialTime[0];
this.activeendtime = this.data.specialTime[1];
this.label1.getComponent(cc.Label).string = "";
this.dayGift = this.getPathByNode("topNode/Button3");
this.addButtonListen(this.dayGift, this, this.onClickDayGiftBtn);
};
e.prototype.addEventListeners = function() {
d.MessageCenter.on(g.HttpConst.DAILY_PAY_ACTIVITY_AWARD, this.onDailyPayActivityAward, this);
d.MessageCenter.on(u.EvName.UPDATE_DAILY_GIFT_QUAN, this.onUpdateDailyGiftQuan, this);
};
e.prototype.removeEventListeners = function() {
d.MessageCenter.off(g.HttpConst.DAILY_PAY_ACTIVITY_AWARD, this.onDailyPayActivityAward, this);
d.MessageCenter.off(u.EvName.UPDATE_DAILY_GIFT_QUAN, this.onUpdateDailyGiftQuan, this);
};
e.prototype.start = function() {};
e.prototype.onUpdateDailyGiftQuan = function() {
this.curCount = p.RoleBaseInfo.getItemNum(7818);
this.numLabel.getComponent(cc.Label).string = "x " + this.curCount.toString();
};
e.prototype.showGard = function() {
this.isOpenGard = [];
for (var t in this.gardNodes) {
var e = this.gardNodes[t];
e.bottomSprite1.active = !1;
e.bottomSprite2.active = !1;
e.bottomSprite3.active = !1;
e.bottomSprite4.active = !1;
e.itemSprite.active = !1;
e.getSprite.active = !1;
e.lockSprite.active = !1;
if (this.celllock > 0) if (e.type > 0) {
e.bottomSprite4.active = !0;
e.lockSprite.active = !0;
} else {
e.bottomSprite1.active = !0;
e.itemSprite.active = !0;
for (var o = 0; o < this.cells.length; o++) if (e.id == this.cells[o]) {
e.bottomSprite1.active = !1;
e.bottomSprite3.active = !0;
e.getSprite.active = !0;
}
} else {
e.bottomSprite1.active = !0;
e.itemSprite.active = !0;
for (o = 0; o < this.cells.length; o++) if (e.id == this.cells[o]) {
e.bottomSprite1.active = !1;
e.bottomSprite3.active = !0;
e.getSprite.active = !0;
}
}
e.getSprite.active || e.lockSprite.active || this.isOpenGard.push([ t, e.itemId, e.id ]);
}
this.curCount < 0 && (this.curCount = 0);
this.numLabel.getComponent(cc.Label).string = "x " + this.curCount.toString();
var i = r.getText(7293).replace(/\[1\]/g, a.getConstByID("276"));
this.label2.getComponent(cc.Label).string = i;
};
e.prototype.unLockGard = function() {
for (var t in this.gardNodes) {
var e = this.gardNodes[t];
if (e.type > 0) {
e.bottomSprite1.active = !0;
e.bottomSprite4.active = !1;
e.lockSprite.active = !1;
e.itemSprite.active = !0;
}
}
};
e.prototype.lockGard = function() {
for (var t in this.gardNodes) if ((o = this.gardNodes[t]).type > 0) {
o.bottomSprite1.active = !1;
o.bottomSprite4.active = !0;
o.lockSprite.active = !0;
o.itemSprite.active = !1;
}
if (26 == this.isOpenGard.length) for (var e = 0; e < this.isOpenGard.length; e++) {
var o, i = this.isOpenGard[e][0];
1 == (o = this.gardNodes[i]).type && this.isOpenGard.splice(e, 1);
}
};
e.prototype.onDailyPayActivityAward = function(t, e) {
if (1 == e.eRet) {
this.curCount--;
this.rid = e.rid;
this.refresh = e.refresh;
this.celllock = e.cellLock;
this.celllock > 0 ? this.lockGard() : this.unLockGard();
this.rewardArray = e.rewardArray;
this.schedule(this.openGard, .3, this.isOpenGard.length > 0 ? this.isOpenGard.length - 1 : 0);
this.curCount < 0 && (this.curCount = 0);
this.numLabel.getComponent(cc.Label).string = "x " + this.curCount.toString();
} else if (2 == e.eRet) {
c.default.show(r.getText(1093));
h.ActiveModel.outTimeActive(32);
d.MessageCenter.dispatch(u.EvName.ON_COMUI_BG_BACK_BUTTON_STATE, !0);
d.MessageCenter.dispatch(u.EvName.ACTIVE_TOGGLE_STATE, !0);
this.btns[0].getComponent(cc.Button).interactable = !0;
this.btns[1].getComponent(cc.Button).interactable = !0;
this.dayGift.getComponent(cc.Button).interactable = !0;
} else if (3 == e.eRet) {
c.default.show(r.getText(1455));
d.MessageCenter.dispatch(u.EvName.ON_COMUI_BG_BACK_BUTTON_STATE, !0);
d.MessageCenter.dispatch(u.EvName.ACTIVE_TOGGLE_STATE, !0);
this.btns[0].getComponent(cc.Button).interactable = !0;
this.btns[1].getComponent(cc.Button).interactable = !0;
this.dayGift.getComponent(cc.Button).interactable = !0;
} else {
d.MessageCenter.dispatch(u.EvName.ON_COMUI_BG_BACK_BUTTON_STATE, !0);
d.MessageCenter.dispatch(u.EvName.ACTIVE_TOGGLE_STATE, !0);
this.btns[0].getComponent(cc.Button).interactable = !0;
this.btns[1].getComponent(cc.Button).interactable = !0;
this.dayGift.getComponent(cc.Button).interactable = !0;
}
};
e.prototype.openGard = function() {
var t = this, e = Math.floor(Math.random() * this.isOpenGard.length), o = this.isOpenGard[e][0];
this.gardNode && (this.gardNode.bottomSprite2.active = !1);
if (this.gardNodes[o]) {
this.gardNode = this.gardNodes[o];
this.gardNode.bottomSprite2.active = !0;
v.SoundMgr.playEffect("gunqiaodi");
}
++this.numComplete;
if (this.numComplete == this.isOpenGard.length) {
this.unschedule(this.openGard);
for (var i = 0; i < this.isOpenGard.length; i++) if (this.rid == this.isOpenGard[i][0]) {
this.gardNode && (this.gardNode.bottomSprite2.active = !1);
var s = this.gardNodes[this.isOpenGard[i][0]];
s.bottomSprite1.active = !1;
s.bottomSprite2.active = !1;
s.bottomSprite4.active = !1;
s.bottomSprite3.active = !0;
s.itemSprite.active = !0;
s.getSprite.active = !0;
this.celllock > 0 && (s.lockSprite.active = !1);
this.numComplete = 0;
this.isOpenGard.splice(i, 1);
m.default.addShowRewardUI1(this.rewardArray, 0, {}, {}, function() {
if (t.refresh) {
t.cells = [];
t.showGard();
t.refresh = 0;
d.MessageCenter.dispatch(u.EvName.ON_COMUI_BG_BACK_BUTTON_STATE, !0);
d.MessageCenter.dispatch(u.EvName.ACTIVE_TOGGLE_STATE, !0);
t.btns[0].getComponent(cc.Button).interactable = !0;
t.btns[1].getComponent(cc.Button).interactable = !0;
t.dayGift.getComponent(cc.Button).interactable = !0;
} else {
d.MessageCenter.dispatch(u.EvName.ON_COMUI_BG_BACK_BUTTON_STATE, !0);
d.MessageCenter.dispatch(u.EvName.ACTIVE_TOGGLE_STATE, !0);
t.btns[0].getComponent(cc.Button).interactable = !0;
t.btns[1].getComponent(cc.Button).interactable = !0;
t.dayGift.getComponent(cc.Button).interactable = !0;
}
});
break;
}
}
};
e.prototype.onClickInfo = function(t) {
var e = t.node.tag1, o = this.gardNodes[e];
if (o && !o.lockSprite.active) {
var i = a.getItem(o.itemId, "item");
c.default.show(r.getText(i.Description) + b.InventoryModel.getCycleNotRemainDes(i), null, null, r.getText(i.Name) + " x " + o.num);
}
};
e.prototype.onClickDayGiftBtn = function() {
I.StoreModel.openDayGiftShop();
};
e.prototype.onTipClick = function() {
c.default.show(r.getText(9133));
};
e.prototype.onClick = function(t) {
if (0 == t.node.tag1) {
d.MessageCenter.dispatch(u.EvName.ON_COMUI_BG_BACK_BUTTON_STATE, !1);
d.MessageCenter.dispatch(u.EvName.ACTIVE_TOGGLE_STATE, !1);
this.btns[0].getComponent(cc.Button).interactable = !1;
this.btns[1].getComponent(cc.Button).interactable = !1;
this.dayGift.getComponent(cc.Button).interactable = !1;
this.numComplete = 0;
this.gardNode = null;
h.ActiveModel.reqDailyPayActivityAward();
} else d.MessageCenter.dispatch(u.EvName.START_EXAMINATION);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.unschedule(this.openGard);
this.curCount > 0 && y.RoleOtherInfo.canGetActiveIds.indexOf(32) < 0 ? y.RoleOtherInfo.canGetActiveIds.push(32) : 0 == this.curCount && y.RoleOtherInfo.canGetActiveIds.indexOf(32) >= 0 && y.RoleOtherInfo.deleteActiveId(32);
d.MessageCenter.dispatch(u.EvName.UPDATA_MAIN_TITLE);
};
e.prototype.update = function() {
var t = f.TimeMgr.getSTimestamp(), e = .001 * Math.floor(this.activeendtime - t);
if (e > 0) {
var o = Math.floor(e / 86400), i = Math.floor(e % 86400 / 3600), s = Math.floor(e % 86400 % 3600 / 60), n = Math.floor(e % 86400 % 3600 % 60), a = i > 9 ? i : "0" + i;
a += "小时";
var c = s > 9 ? s : "0" + s;
c += "分钟";
var l = n > 9 ? n : "0" + n;
l += "秒";
var p = "";
o > 0 && (p += o + "天");
this.label1.getComponent(cc.Label).string = r.getText(7292) + p + a + c + l;
} else this.label1.getComponent(cc.Label).string = "";
};
return n([ C ], e);
}(l.UIComponent);
o.LotteryUI = _;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/SoundMgr": void 0,
"../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/ActiveModel": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/StoreModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/net/HttpConst": void 0,
"../../../scripts/utils/EvName": void 0
} ],