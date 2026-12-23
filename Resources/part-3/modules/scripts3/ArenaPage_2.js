ArenaPage_2: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b062ctJ4ehJ8JpNmo8K1rg0", "ArenaPage_2");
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
}, r = this && this.__generator || function(t, e) {
var o, i, s, n, r = {
label: 0,
sent: function() {
if (1 & s[0]) throw s[1];
return s[1];
},
trys: [],
ops: []
};
return n = {
next: a(0),
throw: a(1),
return: a(2)
}, "function" == typeof Symbol && (n[Symbol.iterator] = function() {
return this;
}), n;
function a(t) {
return function(e) {
return c([ t, e ]);
};
}
function c(n) {
if (o) throw new TypeError("Generator is already executing.");
for (;r; ) try {
if (o = 1, i && (s = 2 & n[0] ? i.return : n[0] ? i.throw || ((s = i.return) && s.call(i), 
0) : i.next) && !(s = s.call(i, n[1])).done) return s;
(i = 0, s) && (n = [ 2 & n[0], s.value ]);
switch (n[0]) {
case 0:
case 1:
s = n;
break;

case 4:
r.label++;
return {
value: n[1],
done: !1
};

case 5:
r.label++;
i = n[1];
n = [ 0 ];
continue;

case 7:
n = r.ops.pop();
r.trys.pop();
continue;

default:
if (!(s = r.trys, s = s.length > 0 && s[s.length - 1]) && (6 === n[0] || 2 === n[0])) {
r = 0;
continue;
}
if (3 === n[0] && (!s || n[1] > s[0] && n[1] < s[3])) {
r.label = n[1];
break;
}
if (6 === n[0] && r.label < s[1]) {
r.label = s[1];
s = n;
break;
}
if (s && r.label < s[2]) {
r.label = s[2];
r.ops.push(n);
break;
}
s[2] && r.ops.pop();
r.trys.pop();
continue;
}
n = e.call(t, r);
} catch (t) {
n = [ 6, t ];
i = 0;
} finally {
o = s = 0;
}
if (5 & n[0]) throw n[1];
return {
value: n[0] ? n[1] : void 0,
done: !0
};
}
};
Object.defineProperty(o, "__esModule", {
value: !0
});
var a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/mgrs/BundleMgr"), h = t("../../../scripts/mgrs/LayerMgr"), u = t("../../../scripts/utils/EvName"), d = t("../../model3/WuLinAssemblyModel"), g = t("../../../scripts/gameconfigs/LangMgr"), m = t("../../../scripts/models/CrossServiceModel"), f = t("../../../scripts/models/RumorModel"), y = t("../../../scripts/gui/uicomponents/Alert"), v = t("../../../scripts/models/RoleOtherInfo"), _ = t("../../mgrs3/WuLinAssemblyMgr"), M = cc._decorator, C = M.ccclass, I = (M.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.emptyBg = null;
e.itemTemplate = null;
e.content = null;
e.matchBtn = null;
e.titleBox = null;
e.sceneBtn = null;
e.moreTip = null;
e.timesLabel = null;
e.countDown = null;
e.scrollView = null;
e.curPage = 0;
e.list = [];
e.loading = !1;
e.haveMore = !1;
e.matchCounts = [ 0, 0 ];
e.showGray = !1;
e.tempLength = 120;
e.maxPage = 4;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.emptyBg = this.getPathByNode("emptySpr");
this.titleBox = this.getPathByNode("box");
this.countDown = this.getPathByNode("downNode/countdown").getComponent(cc.Label);
this.itemTemplate = this.getPathByNode("rankList/item");
this.scrollView = this.getPathByNode("rankList");
this.content = this.getPathByNode("rankList/view/content");
this.matchBtn = this.getPathByNode("downNode/startBattle");
this.addButtonListen(this.matchBtn, this, this.onClick, 0);
this.sceneBtn = this.getPathByNode("downNode/battleField");
this.addButtonListen(this.sceneBtn, this, this.onClick, 1);
this.moreTip = this.getPathByNode("rankList/view/content/more");
this.timesLabel = this.getPathByNode("downNode/times");
this.getPathByNode("timeTip1").getComponent(cc.Label).string = this.getShowString();
this.refreshSelfShow();
this.scrollView.on("bounce-bottom", this.onBounce, this);
};
e.prototype.getShowString = function() {
var t = _.WuLinAssemblyMgr.table, e = g.getText(8973), o = new Date(), i = "2", s = !1;
for (var n in t) if (2 == t[n].MatchType && t[n].season == _.WuLinAssemblyMgr.season) {
i = n;
e += (s ? "，" : "") + ((o = new Date(1e3 * parseInt(t[n].OpMatchttime))).getMonth() + 1) + g.getText(3610) + o.getDate() + g.getText(3611);
s = !0;
}
return (e += "\r\n" + g.getText(8974) + (o.getHours() < 10 ? "0" : "") + o.getHours() + ":" + (o.getMinutes() < 10 ? "0" : "") + o.getMinutes()) + "~" + ((o = new Date(1e3 * parseInt(t[i].EdMatchtime))).getHours() < 10 ? "0" : "") + o.getHours() + ":" + (o.getMinutes() < 10 ? "0" : "") + o.getMinutes();
};
e.prototype.refreshSelfShow = function(t) {
var e = d.WuLinAssemblyModel.applied, o = _.WuLinAssemblyMgr.getSignData().roleName, i = e ? t ? "" + t.self_score : "0" : "", s = "";
e && (s = t && parseInt(t.self_rank) > 0 ? "" + t.self_rank : g.getText(8979));
this.itemTemplate.getChildByName("name").getComponent(cc.Label).string = e ? v.RoleOtherInfo.changeInputWordStr(o) : g.getText(6011560);
this.itemTemplate.getChildByName("rank").getComponent(cc.Label).string = s;
this.itemTemplate.getChildByName("score").getComponent(cc.Label).string = i;
};
e.prototype.onBounce = function() {
this.content.y - (this.content.height * this.content.anchorY - this.content.parent.height) > this.tempLength && this.haveMore && this.reqRankList(this.curPage + 1);
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(u.EvName.GET_RANK_LIST_EVENT, this.onGetListData, this);
a.MessageCenter.on(u.EvName.JOIN_WULIN_PK_EVENT, this.onGetWulinPkData, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(u.EvName.GET_RANK_LIST_EVENT, this.onGetListData, this);
a.MessageCenter.off(u.EvName.JOIN_WULIN_PK_EVENT, this.onGetWulinPkData, this);
};
e.prototype.start = function() {
var t = this;
this.sceneBtn && (this.sceneBtn.active = !1);
this.matchBtn.getComponent(cc.Widget).enabled = !1;
this.matchBtn.x = 0;
this.matchBtn.getComponentInChildren(cc.Label).string = g.getText(m.CrossServiceModel.isEnterCrossServer(!1) ? 8982 : 8964);
this.timesLabel.active = m.CrossServiceModel.isEnterCrossServer(!1);
this.changButtonTag(this.matchBtn, m.CrossServiceModel.isEnterCrossServer(!1) ? 0 : 1);
this.scheduleOnce(function() {
t.reqRankList(t.curPage);
}, .3);
};
e.prototype.onStartMatch = function() {
a.MessageCenter.dispatch(u.EvName.CHANGE_PAGE, "close");
l.default.wulinBundle.load("arenaMatchUI/RankViewUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("RankViewUI");
c.PopUpMgr.addPopUp(o, h.LayerMgr.popUpLayer);
});
};
e.prototype.onGetWulinPkData = function() {
var t = _.WuLinAssemblyMgr.getSignData().roleName;
this.itemTemplate.getChildByName("name").getComponent(cc.Label).string = v.RoleOtherInfo.changeInputWordStr(t);
};
e.prototype.onGetListData = function(t, e) {
this.matchCounts = [ e.self_left_count, e.max_count ];
this.refreshMatchShow();
if (e.item_ranks && e.item_ranks.length > 0) for (var o = 0; o < e.item_ranks.length; o++) this.list.push(e.item_ranks[o]);
this.curPage = e.page;
this.haveMore = e.count > this.list.length && e.page < this.maxPage;
this.refreshSelfShow(e);
this.showList();
};
e.prototype.refreshMatchShow = function() {
if (1 == _.WuLinAssemblyMgr.getConnectType()) {
_.WuLinAssemblyMgr.getSTimestamp();
var t = !1;
if (2 == _.WuLinAssemblyMgr.getCurStateData().MatchType && d.WuLinAssemblyModel.applied) {
t = !0;
this.showGray = this.matchCounts[0] <= 0;
this.changeSpriteMaterial(this.matchBtn, this.showGray);
var e = this.matchCounts[0];
this.timesLabel.getComponent(cc.Label).string = g.getText(8980) + e + "/" + this.matchCounts[1];
}
this.matchBtn.active = t;
this.timesLabel.active = t;
}
};
e.prototype.onClick = function(t) {
var e = t.node.tag1;
if (0 == e) {
if (!_.WuLinAssemblyMgr.checkCurState(2)) {
y.default.show(g.getText(6000605));
return;
}
if (this.matchCounts[0] <= 0) {
y.default.show(g.getText(6000606));
return;
}
this.onStartMatch();
} else 1 == e ? _.WuLinAssemblyMgr.openAssemblyEnter() : this.reqRankList(this.curPage + 1);
};
e.prototype.update = function() {
var t = this.content.parent.height, e = Math.ceil(t / this.itemTemplate.height);
if (this.content.children.length > e) for (var o = t * (1 - this.content.anchorY) + this.content.y, i = Math.floor((o - (1 - this.content.parent.anchorY) * t) / (this.itemTemplate.height + this.itemTemplate.y)), s = i + e + 1, n = 0; n < this.content.children.length; n++) {
var r = this.content.children[n];
if (r) {
var a = n >= i && n <= s ? 255 : 0;
r.opacity != a && (r.opacity = a);
}
}
var c = _.WuLinAssemblyMgr.getSTimestamp(), p = _.WuLinAssemblyMgr.getCurStateData();
if (2 == p.MatchType && c < 1e3 * parseInt(p.OpMatchttime)) {
var l = f.RumorModel.showSecondTime((1e3 * parseInt(p.OpMatchttime) - c) / 1e3);
l != this.countDown.string && (this.countDown.string = g.getText(8975) + l);
} else {
this.countDown.node.active && (this.countDown.node.active = !1);
if (this.matchBtn.active && this.showGray) {
var h = c > 1e3 * p.OpMatchttime && this.matchCounts[0] > 0;
if (h) {
this.showGray = !1;
this.changeSpriteMaterial(this.matchBtn, !h);
this.timesLabel.getComponent(cc.Label).string = g.getText(8980) + this.matchCounts[0] + "/" + this.matchCounts[1];
}
}
}
};
e.prototype.showList = function() {
var t = !1;
this.moreTip.active = !1;
if (this.list.length <= 0) t = !0; else if (this.content.children.length <= 1) {
this.content.parent.getComponent(cc.Widget).updateAlignment();
for (var e = Math.min(this.list.length, Math.floor(this.content.parent.height / this.itemTemplate.height)), o = 0; o < e; o++) this.loadItem(this.list[o], o);
e < this.list.length && this.framesLoad(e);
} else this.framesLoad(this.content.children.length - 1);
this.titleBox.active = !t;
this.emptyBg.active = t;
};
e.prototype.framesLoad = function(t) {
var e = this;
return new Promise(function(o) {
if (t >= e.list.length) {
e.loading = !1;
o();
} else {
var i = e.loadItems(t, e.list), s = function() {
for (var t = Date.now(), n = i.next(); ;n = i.next()) {
if (null == n || n.done) {
o();
return;
}
if (Date.now() - t > 1) {
e.scheduleOnce(function() {
s();
});
return;
}
}
};
s();
}
}).then(function() {
e.loading = !1;
if (e.haveMore) ; else {
e.moreTip.active = !0;
e.moreTip.setSiblingIndex(e.content.children.length - 1);
}
});
};
e.prototype.loadItems = function(t, e) {
var o;
return r(this, function(i) {
switch (i.label) {
case 0:
o = t;
i.label = 1;

case 1:
return o < e.length ? [ 4, this.loadItem(e[o], o) ] : [ 3, 4 ];

case 2:
i.sent();
i.label = 3;

case 3:
o++;
return [ 3, 1 ];

case 4:
return [ 2 ];
}
});
};
e.prototype.loadItem = function(t) {
var e = cc.instantiate(this.itemTemplate);
this.content.addChild(e);
e.getChildByName("rank").getComponent(cc.Label).string = t.RoleRank;
e.getChildByName("name").getComponent(cc.Label).string = v.RoleOtherInfo.changeInputWordStr(t.RoleName);
e.getChildByName("score").getComponent(cc.Label).string = t.RoleScore;
};
e.prototype.reqRankList = function(t) {
d.WuLinAssemblyModel.reqRankList(t);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
l.default.wulinBundle.release("arenaMatchUI/ArenaPage_2", cc.Prefab);
};
return n([ C ], e);
}(p.UIComponent));
o.default = I;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/CrossServiceModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/RumorModel": void 0,
"../../../scripts/utils/EvName": void 0,
"../../mgrs3/WuLinAssemblyMgr": "WuLinAssemblyMgr",
"../../model3/WuLinAssemblyModel": "WuLinAssemblyModel"
} ],