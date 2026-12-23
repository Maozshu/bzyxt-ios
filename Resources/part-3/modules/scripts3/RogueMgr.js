RogueMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1e531y6fmpIEon5uezP/sWr", "RogueMgr");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.RogueMgr = void 0;
var i = t("../../scripts/mgrs/GSceneMgr"), s = t("../../scripts/models/UserModel"), n = t("../../scripts/mgrs/LayerMgr"), r = t("../../scripts/gui/uicomponents/Alert"), a = t("../../scripts/core/events/MessageCenter"), c = t("../../scripts/utils/EvName"), p = t("../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../scripts/gameconfigs/LangMgr"), h = t("../model3/RogueModel"), u = t("../utils3/RogueUtil"), d = t("../../scripts/mgrs/StoryDialogMgr"), g = t("../../scripts/models/LoginModel"), m = t("../../scripts/mgrs/BundleMgr"), f = t("../../scripts/models/ColorVerModel"), y = t("../model3/vos/RogueRoleInfo"), v = t("../../scripts/gameconfigs/CFMgr"), _ = function() {
function t() {
this.enterMapId = 0;
this.enterPos = cc.v3();
this.prepareMap = 0;
this.showType = {
crossEnd: "crossEnd",
outfitting: "outfitting",
book: "book",
treasure: "treasure",
treasure2: "treasure2",
repeatTreasure: "repeatTreasure",
collect: "collect",
item: "item",
adventure: "adventure",
hidden: "hidden",
autoC: "autoCollect"
};
this.needShowTypes = [];
this.crossIndex = 0;
this.bookArr = [];
this.treasureMap = {};
this.treasureMap2 = {};
this.suitArr = [];
this.itemMap = {};
this.castId = 0;
this.investTreasureNum = 0;
this.investTreasureArr = [];
this.investSilver = 0;
this.exTypes = {
buy: 1,
sell: 2
};
this.exSellShowArr = [];
this.sellShowArr = [];
}
t.prototype.enter = function() {
var t = this;
f.ColorVerModel.changeColorBeforeEnter(function() {
i.GSceneMgr.modeMap.normal = i.GSceneMgr.mode;
i.GSceneMgr.mode = i.GSceneMgr.modeMap.rogue;
t.enterMapId = i.GSceneMgr.curSceneID;
t.enterPos = cc.v3(s.UserModel.getPlayerPos().x, s.UserModel.getPlayerPos().y);
t.enterMap();
}, 0);
};
t.prototype.enterMap = function() {
if (h.RogueModel.pointId > 0) {
i.GSceneMgr.go2Scene(h.RogueModel.nowTrunkData.mId);
if (!h.RogueModel.isHide && h.RogueModel.hId > 0 && !u.RogueUtil.isHidePastAll()) {
var t = v.getItem(h.RogueModel.hId, "rogue_hidden");
r.default.show(l.getText(t.text[0]));
}
} else {
var e = v.getItem(h.RogueModel.difficulty, "rogue_level");
this.prepareMap = e.prepare;
i.GSceneMgr.go2Scene(e.prepare);
}
};
t.prototype.leave = function() {
var t = this;
f.ColorVerModel.changeColorBeforeOut(function() {
var e, o = i.GSceneMgr.mode == i.GSceneMgr.modeMap.rogue && h.RogueModel.isIdle;
i.GSceneMgr.mode = i.GSceneMgr.modeMap.normal;
null === (e = i.GSceneMgr.go2Scene(t.enterMapId, t.enterPos)) || void 0 === e || e.then(function() {
o && g.loginModel.reqCheckOnHook();
});
});
};
t.prototype.getShowIndexs = function(t, e) {
for (var o = [], i = [], s = 0; s < e; s++) o.push(s);
for (s = 0; s < t && s < e; s++) {
var n = Math.floor(Math.random() * o.length);
if (n >= 0) {
i.push(o[n]);
o.splice(n, 1);
}
}
return i;
};
t.prototype.showGather = function() {
for (var t = h.RogueModel.nowTrunkData.gt, e = i.GSceneMgr.scene.rogueGathers, o = this.getShowIndexs(t, e.length), s = 0; s < e.length; s++) o.includes(s) && (e[s].active = !0);
};
t.prototype.setGatherInvisible = function(t) {
var e = i.GSceneMgr.scene.rogueGathers;
t < 0 ? e.forEach(function(t) {
t.active = !1;
}) : e[t].active = !1;
};
t.prototype.popBook = function(t) {
var e = this.bookArr[0];
this.bookArr.splice(0, 1);
this.bookArr.length <= 0 && this.removePop(this.showType.book);
u.RogueUtil.showGetBook(e, t);
};
t.prototype.popTreasure = function(t) {
var e = {};
Object.assign(e, this.treasureMap);
this.treasureMap = {};
this.removePop(this.showType.treasure);
u.RogueUtil.showRewardTreasure(e, t);
};
t.prototype.popTreasure2 = function(t) {
var e = {};
Object.assign(e, this.treasureMap2);
this.treasureMap = {};
this.removePop(this.showType.treasure2);
u.RogueUtil.showRewardTreasure2(e, t);
};
t.prototype.popRepeatTreasure = function(t) {
this.removePop(this.showType.repeatTreasure);
r.default.show(l.getText(6003590), null, null, "", !0, !1, t);
};
t.prototype.popCollect = function(t) {
var e = this.suitArr[0];
this.suitArr.splice(0, 1);
this.suitArr.length <= 0 && this.removePop(this.showType.collect);
u.RogueUtil.showCollect(e, t);
};
t.prototype.getNextCollectId = function() {
if (this.suitArr.length <= 0) return 0;
var t = this.suitArr[0];
this.suitArr.splice(0, 1);
this.suitArr.length <= 0 && this.removePop(this.showType.collect);
return t;
};
t.prototype.popItem = function(t) {
var e = {};
Object.assign(e, this.itemMap);
this.itemMap = {};
this.removePop(this.showType.item);
d.default.addShowRewardUI1(e, null, {}, {}, t);
};
t.prototype.popHidden = function(t) {
this.removePop(this.showType.hidden);
var e = v.getItem(h.RogueModel.hId, "rogue_hidden");
r.default.show(l.getText(e.text[0]), null, t);
};
t.prototype.popAutoCollect = function(t) {
this.removePop(this.showType.autoC);
for (var e = "", o = h.RogueModel.gtArr, i = 0; i < o.length; i++) {
var s = v.getItem(o[i][0], "item");
e += l.getText(s.Name) + "*" + o[i][1];
i != o.length - 1 && (e += "\n");
}
m.default.prefabs.load("EasyAlert", cc.Prefab, function(o, i) {
if (o) cc.log(o); else {
var s = cc.instantiate(i), r = s.addComponent("EasyAlert");
p.PopUpMgr.addPopUp(s, n.LayerMgr.topLayer, p.Modal.Transparent, !0, !1, function() {
t();
h.RogueModel.gtArr.length = 0;
a.MessageCenter.dispatch(c.EvName.CLOSE_ROGUE_AUTO_COLLECT);
});
r.setData(e, l.getText(6011455));
}
});
};
t.prototype.showPop = function(t) {
var e = this, o = function() {
e.showAllPop();
};
switch (t) {
case this.showType.crossEnd:
this.removePop(t);
u.RogueUtil.showCrossEnd(this.crossIndex, o);
break;

case this.showType.outfitting:
u.RogueUtil.showReward();
break;

case this.showType.book:
this.popBook(o);
break;

case this.showType.treasure:
this.popTreasure(o);
break;

case this.showType.treasure2:
this.popTreasure2(o);
break;

case this.showType.repeatTreasure:
this.popRepeatTreasure(o);
break;

case this.showType.collect:
this.popCollect(o);
break;

case this.showType.item:
this.popItem(o);
break;

case this.showType.adventure:
this.removePop(t);
a.MessageCenter.dispatch(c.EvName.SHOW_ROGUE_ADVNPC, o);
break;

case this.showType.hidden:
this.popHidden(o);
break;

case this.showType.autoC:
this.popAutoCollect(o);
}
};
t.prototype.showAllPop = function() {
for (var t = [ this.showType.crossEnd, this.showType.outfitting, this.showType.book, this.showType.treasure, this.showType.treasure2, this.showType.repeatTreasure, this.showType.collect, this.showType.item, this.showType.adventure, this.showType.hidden, this.showType.autoC ], e = 0; e < t.length; e++) {
var o = t[e];
if (this.needShowTypes.includes(o)) {
this.showPop(o);
return;
}
}
};
t.prototype.clearAllPop = function() {
this.needShowTypes = [];
this.crossIndex = 0;
this.bookArr = [];
this.treasureMap = {};
this.treasureMap2 = {};
this.suitArr = [];
this.itemMap = {};
};
t.prototype.addCrossEnd = function(t) {
this.crossIndex = t;
this.addPop(this.showType.crossEnd);
};
t.prototype.addOutfitting = function() {
this.addPop(this.showType.outfitting);
};
t.prototype.addBook = function(t) {
this.bookArr.includes(t) || this.bookArr.push(t);
this.addPop(this.showType.book);
};
t.prototype.addTreasure = function(t) {
for (var e in t) this.treasureMap[e] ? this.treasureMap[e] += t[e] : this.treasureMap[e] = t[e];
this.addPop(this.showType.treasure);
this.addCollectByReward(t);
};
t.prototype.addTreasure2 = function(t) {
var e = {};
for (var o in t) e[t[o]] = 1;
for (var o in e) this.treasureMap[o] ? this.treasureMap[o] += e[o] : this.treasureMap[o] = e[o];
this.treasureMap2 = t;
this.addPop(this.showType.treasure2);
this.addCollectByReward(e);
};
t.prototype.addRepeatTreasure = function() {
this.addPop(this.showType.repeatTreasure);
};
t.prototype.addCollect = function(t) {
this.suitArr = this.suitArr.concat(t);
this.addPop(this.showType.collect);
};
t.prototype.addCollectByReward = function(t) {
var e = u.RogueUtil.getCollectSuitArr(t);
e.length > 0 && o.RogueMgr.addCollect(e);
};
t.prototype.addItem = function(t) {
for (var e in t) this.itemMap[e] ? this.itemMap[e] += t[e] : this.itemMap[e] = t[e];
this.addPop(this.showType.item);
};
t.prototype.addAdventure = function() {
this.addPop(this.showType.adventure);
};
t.prototype.addHidden = function() {
this.addPop(this.showType.hidden);
};
t.prototype.addAutoCollect = function() {
this.addPop(this.showType.autoC);
};
t.prototype.addPop = function(t, e) {
void 0 === e && (e = {});
this.needShowTypes.includes(t) || this.needShowTypes.push(t);
};
t.prototype.removePop = function(t) {
this.needShowTypes.includes(t) && this.needShowTypes.splice(this.needShowTypes.indexOf(t), 1);
};
t.prototype.isHaveType = function(t) {
return this.needShowTypes.includes(t);
};
t.prototype.addAllReward = function(t) {
t.rewardArray && Object.keys(t.rewardArray).length > 0 && this.addItem(t.rewardArray);
t.rewardTreasure && this.addTreasure(t.rewardTreasure);
t.rewardTreasure2 && this.addTreasure2(t.rewardTreasure2);
t.isRepeatTr && this.addRepeatTreasure();
if (t.booksObj) for (var e in t.booksObj) {
var o = u.RogueUtil.isBookHaveGrasp(parseInt(e));
(o && t.booksObj[e] <= 2 || !o && t.booksObj[e] <= 1) && this.addBook(parseInt(e));
}
};
t.prototype.setAndShowReward = function(t) {
t.booksObj && h.RogueModel.setBookData(t.booksObj);
this.addAllReward(t);
this.showAllPop();
};
t.prototype.instantShowAllReward = function(t) {
t.rewardArray && Object.keys(t.rewardArray).length > 0 && d.default.addShowRewardUI1(t.rewardArray, t.taskID, t.equipObj);
t.rewardTreasure && u.RogueUtil.showRewardTreasure(t.rewardTreasure);
t.isRepeatTr && r.default.show(l.getText(6003590));
if (t.booksObj) for (var e in t.booksObj) {
var o = u.RogueUtil.isBookHaveGrasp(parseInt(e));
(o && t.booksObj[e] <= 2 || !o && t.booksObj[e] <= 1) && u.RogueUtil.showGetBook(parseInt(e));
}
};
t.prototype.instantSetAndShowAllReward = function(t) {
t.booksObj && h.RogueModel.setBookData(t.booksObj);
this.instantShowAllReward(t);
};
t.prototype.onClickBack = function() {
var t = this.isTeachDifficulty() ? l.getText(6003816) : l.getText(6002404);
r.default.show(t, [ {
flag: 0,
name: l.getText("6002405")
}, {
flag: 1,
name: l.getText("916")
} ], function(t) {
0 == t ? r.default.show(l.getText(6003769), [ {
flag: 0,
name: l.getText("332")
}, {
flag: 1,
name: l.getText("333")
} ], function(t) {
0 == t && h.RogueModel.leaveNet();
}) : h.RogueModel.temporarilyLeave();
});
};
t.prototype.initCastData = function() {
this.castId = 0;
this.investTreasureArr = [];
this.investTreasureNum = 0;
this.investSilver = 0;
};
t.prototype.getCastNum = function() {
return this.investTreasureNum + this.investSilver;
};
t.prototype.getMaxCastNum = function() {
return h.RogueModel.castData[this.castId.toString()];
};
t.prototype.alert = function(t, e, o, i) {
void 0 === i && (i = !0);
m.default.prefabs.load("rogue/RogueAlertUI", cc.Prefab, function(s, r) {
var a = cc.instantiate(r), c = a.addComponent("RogueAlertUI");
p.PopUpMgr.addPopUp(a, n.LayerMgr.popUpLayer, p.Modal.Translucent, i);
c.setContent(t);
c.setBtns(e, o);
});
};
t.prototype.isBuyType = function(t) {
return t == this.exTypes.buy;
};
t.prototype.getExData = function(t) {
return o.RogueMgr.isBuyType(t) ? h.RogueModel.exBuyData : o.RogueMgr.exSellShowArr;
};
t.prototype.setExSellShowArr = function() {
this.exSellShowArr = this.getSellsShowArr(h.RogueModel.exSellItemArr, h.RogueModel.exSellTreasureArr);
};
t.prototype.setSellShowArr = function() {
this.sellShowArr = this.getSellsShowArr(h.RogueModel.sellItemArr, h.RogueModel.sellTreasureArr);
};
t.prototype.getSellsShowArr = function(t, e) {
var o = [];
t.forEach(function(t) {
y.RogueRoleInfo.getItemNum(t.itemId) > 0 && o.push(t);
});
for (var i in y.RogueRoleInfo.precious) {
var s = parseInt(i);
if (0 == v.getItem(s, "rogue_item").invisible) {
for (var n = !1, r = 0; r < e.length; r++) {
var a = e[r];
if (a.treasureId == s) {
n = !0;
a.isCanSell = !0;
o.push(a);
break;
}
}
n || o.push({
treasureId: s,
isCanSell: !1
});
}
}
return o;
};
t.prototype.isTeachDifficulty = function() {
return 1 == h.RogueModel.difficulty;
};
return t;
}();
o.RogueMgr = new _();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/BundleMgr": void 0,
"../../scripts/mgrs/GSceneMgr": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/models/ColorVerModel": void 0,
"../../scripts/models/LoginModel": void 0,
"../../scripts/models/UserModel": void 0,
"../../scripts/utils/EvName": void 0,
"../model3/RogueModel": "RogueModel",
"../model3/vos/RogueRoleInfo": "RogueRoleInfo",
"../utils3/RogueUtil": "RogueUtil"
} ],