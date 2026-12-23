chuochuoLuck: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e5b32yKYm5HI7BKRMaHFBQg", "chuochuoLuck");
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
o.chuochuoLuck = void 0;
var r = t("../../../scripts/models/ActiveModel"), a = t("../../../scripts/models/vos/RoleBaseInfo"), c = t("../../../scripts/gui/uicomponents/Alert"), l = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/gameconfigs/LangMgr"), h = t("../../../scripts/gameconfigs/CFMgr"), d = t("../../../scripts/core/events/MessageCenter"), u = t("../../../scripts/net/HttpConst"), g = t("../../../scripts/models/StoreModel"), f = t("../../../scripts/mgrs/SoundMgr"), m = t("../../../scripts/mgrs/BundleMgr"), v = t("../../../scripts/utils/EvName"), y = cc._decorator, I = y.ccclass, b = (y.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/chuochuoLuckUI";
e.topTips = null;
e.LuckText1 = null;
e.LuckText2 = null;
e.content = null;
e.activeNumText = null;
e.buyNumText = null;
e.timeText = null;
e.refreshBtn = null;
e.itemData = null;
e.stopTween = null;
e.gradsNode = [];
e.cardNodes = [];
e.cellDatas = [];
e.previewsMaps = {};
e.previews = [];
e.isFirstShow = !1;
e.isShowFlipBg = !0;
e.curCount = 0;
e.buyCount = 0;
e.refreshCount = 0;
e.tipsUI = null;
e.chuochuoTips = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.topTips = this.getPathByNode("frame/TipBtn");
this.addButtonListen(this.topTips, this, this.onclickTopTips);
this.refreshBtn = this.getPathByNode("frame/cardNode/refreshButton");
this.refreshBtn.active = !0;
this.addButtonListen(this.refreshBtn, this, this.onclickrefreshButton);
this.content = this.getPathByNode("frame/bg1/TopBg/TitleScrollView");
this.LuckText1 = this.getPathByNode("frame/bg1/ScrollView/view/content/luckText1");
this.LuckText1.getComponent(cc.Label).string = p.getText(7280) + ": ";
this.LuckText2 = this.getPathByNode("frame/bg1/ScrollView/view/content/luckText2");
this.LuckText2.getComponent(cc.Label).string = p.getText(7280) + ": ";
this.activeNumText = this.getPathByNode("frame/cardNode/activeNumText");
this.activeNumText.getComponent(cc.Label).string = p.getText(2103041) + ": ";
this.buyNumText = this.getPathByNode("frame/cardNode/buyNumText");
this.buyNumText.getComponent(cc.Label).string = p.getText(7843) + ": ";
this.timeText = this.getPathByNode("frame/cardNode/timeText");
this.timeText.getComponent(cc.Label).string = p.getText(7284) + ": ";
m.default.common.load("ui/chuochuoLuck/aboutmoney", cc.SpriteAtlas);
this.tipsUI = this.getPathByNode("tipsUI");
this.chuochuoTips = this.getPathByNode("tipsUI/chuochuoTips");
this.tipsUI.active = !1;
};
e.prototype.addEventListeners = function() {
d.MessageCenter.on(u.HttpConst.FLIP_CARD_CELL, this.flipCardCellDataEvent, this);
d.MessageCenter.on(u.HttpConst.REFRESH_FLIP_CARD, this.refreshFlipCardDataEvent, this);
d.MessageCenter.on(v.EvName.REMOVE_CHUOCHUO_TIPS, this.removeTips, this);
};
e.prototype.removeEventListeners = function() {
d.MessageCenter.off(u.HttpConst.FLIP_CARD_CELL, this.flipCardCellDataEvent, this);
d.MessageCenter.off(u.HttpConst.REFRESH_FLIP_CARD, this.refreshFlipCardDataEvent, this);
d.MessageCenter.off(v.EvName.REMOVE_CHUOCHUO_TIPS, this.removeTips, this);
};
e.prototype.start = function() {
this.previewsMaps = {};
r.ActiveModel.releaseShopres = !0;
this.curCount = 0;
this.curCount = a.RoleBaseInfo.getItemNum(7817);
this.gradsNode = [];
this.cardNodes = [];
this.itemData = this.data;
this.cellDatas = this.data.flipCard.cellDatas;
this.isFirstShow = this.data.flipCard.isFirstShow;
this.previews = this.data.flipCard.flipAwards;
this.buyCount = this.data.flipCard.cardCount;
this.refreshCount = this.data.flipCard.refreshCount;
for (var t = {}, e = 1; e < 17; e++) {
var o = this.getPathByNode("frame/cardNode/Item" + e);
this.addButtonListen(o, this, this.onClickFlipCard, e - 1);
var i = o.addComponent("FlipCard");
this.gradsNode.push(o);
this.cardNodes.push(o);
var s = this.cellDatas[e - 1];
if (s[1]) {
var n = s[0].split(",");
t.hasOwnProperty(n[0]) ? t[n[0]] = parseInt(t[n[0]]) + parseInt(n[1]) : t[n[0]] = n[1];
var l = h.getItem(parseInt(n[0]), "item");
i.openCard(l.Name);
}
}
var d = 0;
if (this.data.hasOwnProperty("rewardArray")) for (var u in this.data.rewardArray) d++;
for (var g = 0; g < this.previews.length; g++) {
var f = this.previews[g].split(",");
this.previewsMaps.hasOwnProperty(f[0]) ? this.previewsMaps[f[0]][1] = parseInt(this.previewsMaps[f[0]][1]) + parseInt(f[1]) : this.previewsMaps[f[0]] = [ 0, f[1] ];
}
this.setRewardPreview(t);
if (d) {
var m = h.getItem(7817, "item"), v = this;
c.default.popLayer(p.getText(m.Name) + " x " + d, function() {
if (v.isFirstShow) {
v.isFirstShow = 0;
for (var t = 0; t < v.cardNodes.length; t++) {
var e = v.previews[t].split(","), o = h.getItem(e[0], "item"), i = v.cardNodes[t].getComponent("FlipCard");
i || (i = v.cardNodes[t].addComponent("FlipCard"));
i.openCard(o.Name);
}
v.moveCard(2e3, v.data);
} else v.refreshBtn.active = !0;
}.bind(this), p.getText(123));
} else this.refreshBtn.active = !0;
0 == this.refreshCount ? this.timeText.getComponent(cc.Label).string = p.getText(7336) : this.refreshBtn.active = !0;
this.schedule(this.updateTime, 1);
this.buyNumText.getComponent(cc.Label).string = p.getText(7843) + ": " + this.data.flipCard.cardCount;
};
e.prototype.onclickTopTips = function() {
this.tipsUI.active = !0;
this.chuochuoTips.getComponent("ChuochuoTips") || this.chuochuoTips.addComponent("ChuochuoTips");
};
e.prototype.removeTips = function() {
this.tipsUI.active = !1;
};
e.prototype.onClickFlipCard = function(t) {
var e = parseInt(t.node.tag1), o = "";
if (this.curCount > 0) if (JSON.parse(cc.sys.localStorage.getItem(a.RoleBaseInfo.roleID + "skipTigerAnimFlip"))) r.ActiveModel.reqFlipCardCell(e); else if (1 == this.isShowFlipBg) {
o = p.getText(7285).replace(/\[1\]/g, p.getText(7281));
c.default.showToggle(o, [ {
name: p.getText(332),
flag: 0
}, {
name: p.getText(333),
flag: 1
} ], function(t) {
0 == t && r.ActiveModel.reqFlipCardCell(e);
}, 0);
} else r.ActiveModel.reqFlipCardCell(e); else r.ActiveModel.reqFlipCardCell(e);
};
e.prototype.setRewardPreview = function(t) {
var e = 0, o = 0, i = "", s = "";
for (var n in this.previewsMaps) o++;
for (var r in t) if (t.hasOwnProperty(r)) {
var a = this.previewsMaps[r];
a && (a[0] = parseInt(a[0]) + parseInt(t[r]));
}
for (var c in this.previewsMaps) {
var l = h.getItem(c, "item"), d = this.previewsMaps[c];
e < o / 2 ? i += p.getText(l.Name) + "    " + d[0] + "/" + d[1] + "\n" : s += p.getText(l.Name) + "    " + d[0] + "/" + d[1] + "\n";
e++;
}
if (cc.isValid(this.LuckText1, !0) && cc.isValid(this.LuckText2, !0)) {
this.LuckText1.getComponent(cc.Label).string = i;
this.LuckText2.getComponent(cc.Label).string = s;
var u = h.getItem(7817, "item");
this.activeNumText.getComponent(cc.Label).string = p.getText(u.Name) + ": " + this.curCount;
}
};
e.prototype.flipCardCellDataEvent = function(t, e) {
var o = this;
if (0 == e.eRet) {
r.ActiveModel.outTimeActive(31);
c.default.show(p.getText(1093));
this.refreshBtn.active = !0;
} else if (1 == e.eRet) {
f.SoundMgr.playEffect("hit3", !1);
this.curCount--;
this.curCount <= 0 && (this.curCount = 0);
this.cellDatas = e.flipCard.cellDatas;
this.setRewardPreview(e.rewardArray);
this.showRewardD(e.rewardArray);
this.buyNumText.getComponent(cc.Label).string = p.getText(7843) + ": " + e.flipCard.cardCount;
var i = this.cellDatas[e.flipCard.index][0].split(",")[0], s = h.getItem(i, "item"), n = this.cardNodes[e.flipCard.index].getComponent("FlipCard");
n || (n = this.cardNodes[e.flipCard.index].addComponent("FlipCard"));
n.openCard(s.Name, function() {
if (e.flipCard.isReset) {
o.previewsMaps = {};
o.previews = e.flipCard.flipAwards;
e.flipCard.hasOwnProperty("refreshCount") && (o.refreshCount = e.flipCard.refreshCount);
for (var t = 0; t < o.previews.length; t++) {
var i = o.previews[t].split(",");
o.previewsMaps.hasOwnProperty(i[0]) ? o.previewsMaps[i[0]][1] = parseInt(o.previewsMaps[i[0]][1]) + parseInt(i[1]) : o.previewsMaps[i[0]] = [ 0, i[1] ];
}
o.refreshBtn.active = !1;
o.moveCard(2e3, e);
} else o.refreshBtn.active = !0;
});
} else if (6 == e.eRet) {
c.default.show(p.getText(7289));
this.refreshBtn.active = !0;
} else if (7 == e.eRet) {
var a = p.getText(4420).replace(/\[1\]/g, p.getText(506));
c.default.show(a, [ {
name: p.getText(332),
flag: 0
}, {
name: p.getText(333),
flag: 1
} ], function(t) {
0 == t && g.StoreModel.reqStoreList();
});
this.refreshBtn.active = !0;
} else c.default.show(p.getText(7289));
};
e.prototype.updateTime = function() {
this.refreshCount > 0 && (this.timeText.getComponent(cc.Label).string = p.getText(7284) + ": " + r.ActiveModel.countdown());
};
e.prototype.refreshFlipCardDataEvent = function(t, e) {
if (0 == e.eRet) {
r.ActiveModel.outTimeActive(31);
c.default.show(p.getText(1093));
this.refreshBtn.active = !0;
} else if (1 == e.eRet) {
this.refreshCount = e.flipCard.refreshCount;
this.previews = e.flipCard.flipAwards;
this.refreshBtn.active = !1;
this.previewsMaps = {};
for (var o = 0; o < this.cardNodes.length; o++) {
var i = this.previews[o].split(","), s = h.getItem(i[0], "item"), n = this.cardNodes[o].getComponent("FlipCard");
n || (n = this.cardNodes[o].addComponent("FlipCard"));
n.openCard(s.Name);
}
this.previews = e.flipCard.flipAwards;
this.cellDatas = [ [ "", 0 ], [ "", 0 ], [ "", 0 ], [ "", 0 ], [ "", 0 ], [ "", 0 ], [ "", 0 ], [ "", 0 ], [ "", 0 ], [ "", 0 ], [ "", 0 ], [ "", 0 ], [ "", 0 ], [ "", 0 ], [ "", 0 ], [ "", 0 ] ];
for (var a = 0; a < this.previews.length; a++) {
i = this.previews[a].split(",");
this.previewsMaps.hasOwnProperty(i[0]) ? this.previewsMaps[i[0]][1] = parseInt(this.previewsMaps[i[0]][1]) + parseInt(i[1]) : this.previewsMaps[i[0]] = [ 0, i[1] ];
}
this.moveCard(2e3, e);
} else if (4 == e.eRet) {
c.default.show(p.getText(7335));
this.refreshBtn.active = !0;
} else {
var l = p.getText(4420).replace(/\[1\]/g, p.getText(506));
c.default.show(l, [ {
name: p.getText(332),
flag: 0
}, {
name: p.getText(333),
flag: 1
} ], function(t) {
0 == t && g.StoreModel.reqStoreList();
});
this.refreshBtn.active = !0;
}
};
e.prototype.onclickrefreshButton = function() {
var t = this;
if (0 == this.refreshCount) c.default.showToggle(p.getText("7336"), [ {
name: p.getText(332),
flag: 0
}, {
name: p.getText(333),
flag: 1
} ], function(t) {
0 == t && r.ActiveModel.reqRefreshFlipCard();
}, 1); else if (this.refreshCount > h.getConstByID("276")) {
c.default.show(p.getText(7335));
this.refreshBtn.active = !0;
} else {
var e = h.getConstByID("274");
this.refreshCount > 0 && (e += (this.refreshCount - 1) * h.getConstByID("275"));
var o = p.getText(7290).replace(/\[1\]/g, e);
c.default.showToggle(o, [ {
name: p.getText(332),
flag: 0
}, {
name: p.getText(333),
flag: 1
} ], function(e) {
if (0 == e) {
r.ActiveModel.reqRefreshFlipCard();
t.refreshBtn.active = !0;
}
}, 1);
}
};
e.prototype.moveCard = function(t, e) {
var o = this;
this.buyNumText.getComponent(cc.Label).string = p.getText(7843) + ": " + e.flipCard.cardCount;
if (JSON.parse(cc.sys.localStorage.getItem(a.RoleBaseInfo.roleID + "skipTigerAnimRefresh"))) {
this.curCount = a.RoleBaseInfo.getItemNum(7817);
this.setRewardPreview({});
for (var i = 0; i < this.cardNodes.length; i++) {
var s = this.cardNodes[i].getComponent("FlipCard");
s || (s = this.cardNodes[i].addComponent("FlipCard"));
s.changeFlip(!0);
s.closeCard();
}
this.refreshBtn.active = !0;
} else this.scheduleOnce(function() {
o.curCount = a.RoleBaseInfo.getItemNum(7817);
o.setRewardPreview({});
for (var t = 0; t < o.cardNodes.length; t++) {
var e = o.gradsNode[t].getPosition(), i = o.cardNodes[t].getComponent("FlipCard");
i || (i = o.cardNodes[t].addComponent("FlipCard"));
i.changeFlip(!1);
i.moveAction(e);
i.closeCard();
}
o.refreshBtn.active = !0;
}, t / 1e3);
};
e.prototype.showRewardD = function(t) {
var e = this, o = 0;
for (var i in t) {
var s = h.getItem(i, "item"), n = new cc.Node();
n.color = new cc.Color(0, 0, 0, 255);
this.node.addChild(n);
n.addComponent(cc.Label).string = p.getText(s.Name) + "*" + t[i] + "\n";
n.getComponent(cc.Label).fontSize = 30;
n.setPosition(0, -30 * o);
cc.tween(n).to(1.5 + .25 * o, {
position: cc.v3(0, 180, 0),
opacity: 0
}, {
easing: "quadOut"
}).call(function(t) {
e.node.removeChild(t);
}, n).start();
o += 1;
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.unschedule(this.updateTime);
};
return n([ I ], e);
}(l.UIComponent));
o.chuochuoLuck = b;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/SoundMgr": void 0,
"../../../scripts/models/ActiveModel": void 0,
"../../../scripts/models/StoreModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/net/HttpConst": void 0,
"../../../scripts/utils/EvName": void 0
} ],