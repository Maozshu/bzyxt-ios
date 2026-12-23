ArenaPage_3: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "efa08NHaHpAu6cI/hAGwqMb", "ArenaPage_3");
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
var a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/mgrs/BundleMgr"), u = t("../../../scripts/mgrs/LayerMgr"), d = t("../../../scripts/models/CrossServiceModel"), g = t("../../../scripts/models/RumorModel"), m = t("../../../scripts/utils/EvName"), f = t("../../model3/WuLinAssemblyModel"), y = t("../../../scripts/gameconfigs/CFMgr"), v = t("../../mgrs3/WuLinAssemblyMgr"), _ = cc._decorator, M = _.ccclass, C = (_.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.eliminatePage = null;
e.finalPage = null;
e.itemTemplate = null;
e.timeLabel_0 = null;
e.timeLabel_1 = null;
e.toggles = [];
e.content = null;
e.titleLabel = null;
e.timeTip = null;
e.enterTip = null;
e.role_0 = null;
e.name_0 = null;
e.role_1 = null;
e.name_1 = null;
e.winner = null;
e.nameWin = null;
e.finalWatch = null;
e.emptyBg = null;
e.titleBox = null;
e.sprs = [];
e.curIdx = 0;
e.curData = [];
e.curStateData = null;
e.showFinalVideo = !1;
e.readyT = 0;
e.loading = !1;
e.needRemake = !1;
e.reType = 0;
e.strs = [ "battle_id", "look_face_a", "look_face_b", "rank_a", "rank_b", "role_id_name_a", "role_id_name_b", "room_id", "round_count", "status", "unique_role_id_a", "unique_role_id_b", "winner_unique_role_id", "is_ai_a", "is_ai_b" ];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.readyT = y.getConstByID(386);
this.reType = f.WuLinAssemblyModel.rematch;
this.eliminatePage = this.getPathByNode("elimination");
this.emptyBg = this.getPathByNode("elimination/emptySpr");
this.titleBox = this.getPathByNode("elimination/topContainer");
this.finalPage = this.getPathByNode("finalMatch");
this.role_0 = this.getPathByNode("finalMatch/left");
this.name_0 = this.getPathByNode("finalMatch/left/name").getComponent(cc.Label);
this.role_1 = this.getPathByNode("finalMatch/right");
this.name_1 = this.getPathByNode("finalMatch/right/name").getComponent(cc.Label);
this.winner = this.getPathByNode("finalMatch/winner");
this.nameWin = this.getPathByNode("finalMatch/winner/name").getComponent(cc.Label);
this.content = this.getPathByNode("elimination/scrollView/view/content");
this.itemTemplate = this.getPathByNode("item");
this.titleLabel = this.getPathByNode("title").getComponent(cc.Label);
this.timeTip = this.getPathByNode("timeTip").getComponent(cc.Label);
this.enterTip = this.getPathByNode("enterTip").getComponent(cc.Label);
this.timeLabel_0 = this.getPathByNode("timeLabel").getComponent(cc.Label);
this.timeLabel_1 = this.getPathByNode("button/timeLabel").getComponent(cc.Label);
this.finalWatch = this.getPathByNode("button");
this.addButtonListen(this.finalWatch, this, this.onEnterBtn);
for (var e = this.getPathByNode("bottomContainer"), o = 0; o < e.children.length; o++) {
var i = e.children[o];
this.toggles.push(i);
this.addButtonListen(i, this, this.onChangePageBtn, o, 500);
}
this.titleBox.active = !1;
};
e.prototype.start = function() {
var t = v.WuLinAssemblyMgr.getSTimestamp(), e = v.WuLinAssemblyMgr.getCurStateData(void 0, this.reType).MatchType;
if (e < 8) for (var o = 0; o < this.toggles.length; o++) if (e >= o + 3) {
var i = v.WuLinAssemblyMgr.getCurStateData(o + 3), s = this.toggles[o].getChildByName("state");
this.setSpriteFrame(s, "wulin/" + (t < 1e3 * i.EdMatchtime ? "ongoing" : "end"), !0, void 0, h.default.wulinBundle);
}
this.curIdx = e <= 7 ? e - 3 : 0;
this.curIdx < 0 && (this.curIdx = 0);
this.changePage(this.curIdx, !0);
};
e.prototype.update = function() {
var t = "", e = "", o = v.WuLinAssemblyMgr.getSTimestamp();
if (this.curStateData) {
var i = 1e3 * this.curStateData[this.needRemake ? "ReOpMatchtime" : "OpMatchttime"], s = 1e3 * this.curStateData[this.needRemake ? "ReEdMatchtime" : "EdMatchtime"];
if (o < i - this.readyT) t = this.needRemake ? p.getText("重赛时间：") + g.RumorModel.showSecondTime((i - o) / 1e3) : d.CrossServiceModel.isEnterCrossServer(!1) ? p.getText(8975) + g.RumorModel.showSecondTime((i - o) / 1e3) : p.getText(6013302) + g.RumorModel.showSecondTime((i - o - this.readyT) / 1e3); else if (o > s) t = p.getText(9006); else if (d.CrossServiceModel.isEnterCrossServer(!1)) t = o < i ? p.getText(8975) + g.RumorModel.showSecondTime((i - o) / 1e3) : p.getText(9137); else {
if (!this.finalWatch.active) {
this.finalWatch.active = !0;
this.finalWatch.getComponentInChildren(cc.Label).string = p.getText(8964);
}
e = o < i ? o < i - this.readyT ? p.getText(6013302) + g.RumorModel.showSecondTime((i - o - this.readyT) / 1e3) : p.getText(8975) + g.RumorModel.showSecondTime((i - o) / 1e3) : p.getText(9137);
}
}
this.timeLabel_0.string = t;
this.timeLabel_1.string = e;
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(m.EvName.GET_ELIMINATION_INFO_EVENT, this.onGetPageData, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(m.EvName.GET_ELIMINATION_INFO_EVENT, this.onGetPageData, this);
};
e.prototype.onGetPageData = function(t, e) {
this.curData = [];
this.content.destroyAllChildren();
this.showFinalVideo = !1;
var o = !1, i = p.getText(8964);
if (e.Queue) {
this.finalPage.opacity = 4 == this.curIdx ? 255 : 0;
this.eliminatePage.active = 4 != this.curIdx;
this.emptyBg.active = !1;
this.titleBox.active = !0;
if (4 == this.curIdx) {
var s = e.Queue[0];
this.curData.push(s);
var n = !1;
if (s) if (s[this.strs[9]] < 2 || 7 == s[this.strs[9]]) {
n = !1;
this.updateDoubleShow(s);
r = v.WuLinAssemblyMgr.getSTimestamp();
if (d.CrossServiceModel.isEnterCrossServer(!1)) {
i = p.getText(9126);
if (1 == s[this.strs[9]]) {
this.changButtonTag(this.finalWatch, s[this.strs[7]]);
o = r > 1e3 * this.curStateData[this.needRemake ? "ReOpMatchtime" : "OpMatchttime"] && r < 1e3 * this.curStateData[this.needRemake ? "ReEdMatchtime" : "EdMatchtime"];
i = p.getText(9003);
}
} else o = r > 1e3 * this.curStateData[this.needRemake ? "ReOpMatchtime" : "OpMatchttime"] - this.readyT && r < 1e3 * this.curStateData[this.needRemake ? "ReEdMatchtime" : "EdMatchtime"];
} else {
n = !0;
this.updateWinnerShow(s || {});
if (s[this.strs[0]] && s[this.strs[0]] > 0) {
this.showFinalVideo = !0;
o = !1;
i = p.getText(9126);
this.changButtonTag(this.finalWatch, s[this.strs[0]]);
}
} else {
this.updateDoubleShow({});
var r = v.WuLinAssemblyMgr.getSTimestamp();
d.CrossServiceModel.isEnterCrossServer(!1) || (o = r > 1e3 * this.curStateData.OpMatchttime - this.readyT && r < 1e3 * this.curStateData.EdMatchtime);
}
this.role_0.opacity = n ? 0 : 255;
this.role_1.opacity = n ? 0 : 255;
this.winner.opacity = n ? 255 : 0;
} else {
r = v.WuLinAssemblyMgr.getSTimestamp();
o = !d.CrossServiceModel.isEnterCrossServer(!1) && r > 1e3 * this.curStateData[this.needRemake ? "ReOpMatchtime" : "OpMatchttime"] - this.readyT && r < 1e3 * this.curStateData[this.needRemake ? "ReEdMatchtime" : "EdMatchtime"];
for (var a = e.Queue, c = 0; c < a.length; c++) this.curData.push(a[c]);
this.framesLoad(this.curData);
}
this.updateTipTime(this.curIdx);
this.finalWatch.active = this.showFinalVideo || o;
this.finalWatch.getComponentInChildren(cc.Label).string = i;
} else {
this.emptyBg.active = !0;
this.titleBox.active = !1;
this.finalPage.opacity = 0;
this.eliminatePage.active = !0;
}
};
e.prototype.updateDoubleShow = function(t) {
this.refreshPlayerFace(this.role_0, t[this.strs[1]]);
this.refreshPlayerFace(this.role_1, t[this.strs[2]]);
this.name_0.string = t[this.strs[5]] ? t[this.strs[5]] : "";
this.name_1.string = t[this.strs[6]] ? t[this.strs[6]] : "";
this.needRemake = 7 == t[this.strs[9]];
this.finalPage.getChildByName("re").active = 7 == t[this.strs[9]];
};
e.prototype.updateWinnerShow = function(t) {
var e = "", o = "";
if (5 == t[this.strs[9]]) o = p.getText(6013310); else if (t[this.strs[10]] == t[this.strs[12]]) {
e += t[this.strs[1]];
o += t[this.strs[5]];
} else if (t[this.strs[11]] == t[this.strs[12]]) {
e += t[this.strs[2]];
o += t[this.strs[6]];
}
this.refreshPlayerFace(this.winner, e);
this.nameWin.string = o.length > 0 ? o : p.getText(6000363);
};
e.prototype.refreshPlayerFace = function(t, e) {
var o = t.getChildByName("RoleDressUI"), i = t.getChildByName("emptySpr"), s = !0;
if (e && e.length > 0) {
var n = JSON.parse(e), r = o.getComponent("CheckOtherDressUI");
r || (r = o.addComponent("CheckOtherDressUI"));
r.setDressData(n);
s = !1;
}
i.active = s;
o.active = !s;
};
e.prototype.onShowPlayer = function(t, e) {
1 == e.eRet && h.default.prefabs.load("comUI/RoleInfoUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
c.PopUpMgr.addPopUp(i, u.LayerMgr.popUpLayer, 1, !0);
i.addComponent("ShowSearchInfo").setBtns(e);
});
};
e.prototype.framesLoad = function(t) {
var e = this;
return new Promise(function(o) {
var i = e.loadItems(t);
e.loading = !0;
var s = function() {
for (var t = Date.now(), n = i.next(); ;n = i.next()) {
if (null == n || n.done) {
o();
return;
}
if (Date.now() - t > 20) {
e.scheduleOnce(function() {
s();
});
return;
}
}
};
s();
}).then(function() {
e.loading = !1;
});
};
e.prototype.loadItems = function(t) {
var e, o, i, s, n, a, c, l, u, g, m, f, y, _, M, C, I, b, N, T, R, P;
return r(this, function(r) {
switch (r.label) {
case 0:
e = v.WuLinAssemblyMgr.getSTimestamp();
o = this.curStateData._idx;
i = v.WuLinAssemblyMgr.table[o - 1];
s = e > 1e3 * i.EdMatchtime;
n = e > 1e3 * this.curStateData.EdMatchtime;
a = 0;
r.label = 1;

case 1:
if (!(a < t.length)) return [ 3, 4 ];
c = cc.instantiate(this.itemTemplate);
l = c.getChildByName("p_0");
u = c.getChildByName("p_1");
g = c.getChildByName("p_2");
m = c.getChildByName("middle");
f = c.getChildByName("title");
y = c.getChildByName("re");
_ = 0;
M = !1;
C = !1;
I = "";
b = "";
N = "";
switch ((T = null === t[a] || cc.js.isEmptyObject(t[a])) ? 0 : t[a][this.strs[9]]) {
case 1:
R = d.CrossServiceModel.isEnterCrossServer(!1) && e / 1e3 < this.curStateData.EdMatchtime;
f.active = R && (!t[a][this.strs[13]] || !t[a][this.strs[14]]);
this.addButtonListen(f, this, this.onWatchBtn, t[a][this.strs[7]]);
f.getComponent(cc.Label).string = p.getText(9003);
break;

case 2:
M = !0;
_ = 1;
I = t[a][this.strs[5]];
break;

case 3:
C = !0;
_ = 2;
I = t[a][this.strs[6]];
break;

case 4:
break;

case 5:
f.active = t[a][this.strs[0]] > 0;
if (t[a][this.strs[0]] > 0) {
f.getComponent(cc.Label).string = p.getText(9136);
this.addButtonListen(f, this, this.onVideoBtn, a);
}
break;

case 6:
f.active = !0;
f.getComponent(cc.Label).string = p.getText(9136);
M = t[a][this.strs[10]] == t[a][this.strs[12]];
C = !M;
_ = M ? 1 : 2;
I = M ? t[a][this.strs[5]] : t[a][this.strs[6]];
t[a][this.strs[0]] > 0 && this.addButtonListen(f, this, this.onVideoBtn, a);
break;

case 7:
this.needRemake = !0;
y.active = !0;
}
if (T) s || (b = N = I = "？？？"); else {
b = t[a][this.strs[5]];
N = t[a][this.strs[6]];
if (!s) {
b = b || "？？？";
N = N || "？？？";
}
n || (I = I || "？？？");
}
this.setTitle(l, b, M, T ? 0 : t[a][this.strs[3]], T ? 0 : t[a][this.strs[10]]);
this.setTitle(u, N, C, T ? 0 : t[a][this.strs[4]], T ? 0 : t[a][this.strs[11]]);
this.setTitle(g, I, M || C, 0, T ? 0 : t[a][this.strs[12]]);
m.getComponent(cc.Sprite).spriteFrame = this.sprs[_];
P = [ "wulin/fi", "wulin/fi_1", "wulin/fi_2" ];
this.setSpriteFrame(m, P[_], !0, void 0, h.default.wulinBundle);
c.active = !0;
return [ 4, this.content.addChild(c) ];

case 2:
r.sent();
r.label = 3;

case 3:
a++;
return [ 3, 1 ];

case 4:
return [ 2 ];
}
});
};
e.prototype.setTitle = function(t, e, o, i, s) {
void 0 === i && (i = 0);
"" == e && (e = p.getText(6013310));
var n = t.getChildByName("title");
n.color = s == v.WuLinAssemblyMgr.roleUniqueId ? cc.color().fromHEX("#42a605") : cc.color(0, 0, 0);
n.getComponent(cc.Label).string = e;
this.setSpriteFrame(t, [ "wulin/nameframe_1", "wulin/nameframe_2" ][o ? 0 : 1], !0, void 0, h.default.wulinBundle);
i > 0 && (t.getChildByName("rank").getComponent(cc.Label).string = String(i));
};
e.prototype.onChangePageBtn = function(t) {
var e = t.node.tag1;
this.loading || e != this.curIdx && this.changePage(e);
};
e.prototype.changePage = function(t, e) {
var o = this;
void 0 === e && (e = !1);
this.needRemake = !1;
this.finalWatch.active = !1;
this.toggles[this.curIdx].getChildByName("checkmark").active = !1;
this.toggles[t].getChildByName("checkmark").active = !0;
this.curIdx = t;
this.curStateData = v.WuLinAssemblyMgr.getCurStateData(t + 3, this.reType);
this.updateTipTime(t);
this.showFinalVideo = !1;
e ? this.scheduleOnce(function() {
o.reqEliminateData(t + 3);
}, .3) : this.reqEliminateData(t + 3);
};
e.prototype.reqEliminateData = function(t) {
f.WuLinAssemblyModel.reqEliminate(t);
};
e.prototype.updateTipTime = function(t) {
var e = new Date(1e3 * this.curStateData[this.needRemake ? "ReOpMatchtime" : "OpMatchttime"]);
this.titleLabel.string = p.getText([ 8985, 8986, 8987, 8988, 8989 ][t]);
var o = e.getMonth() + 1 + p.getText(3610) + e.getDate() + p.getText(3611) + "  " + (e.getHours() < 10 ? "0" : "") + e.getHours() + ":" + (e.getMinutes() < 10 ? "0" : "") + e.getMinutes();
o += "~" + ((e = new Date(1e3 * this.curStateData[this.needRemake ? "ReEdMatchtime" : "EdMatchtime"])).getHours() < 10 ? "0" : "") + e.getHours() + ":" + (e.getMinutes() < 10 ? "0" : "") + e.getMinutes();
this.timeTip.string = p.getText(8974) + o;
var i = (e = new Date(1e3 * this.curStateData.OpMatchttime - this.readyT)).getMonth() + 1 + p.getText(3610) + e.getDate() + p.getText(3611) + "  " + (e.getHours() < 10 ? "0" : "") + e.getHours() + ":" + (e.getMinutes() < 10 ? "0" : "") + e.getMinutes();
this.enterTip.string = p.getText(6013303) + i;
};
e.prototype.onWatchBtn = function(t) {
var e = t.node.tag1;
d.CrossServiceModel.isEnterCrossServer(!1) && v.WuLinAssemblyMgr.reqStartWatch(e);
};
e.prototype.onVideoBtn = function(t) {
var e = t.node.tag1, o = this.curData[e], i = o[this.strs[8]];
f.WuLinAssemblyModel.reqSeeVideo(o[this.strs[0]], i || 0);
};
e.prototype.onEnterBtn = function(t) {
var e = t.node.tag1;
if (this.showFinalVideo) {
var o = (i = this.curData[0])[this.strs[8]];
f.WuLinAssemblyModel.reqSeeVideo(i[this.strs[0]], o || 0);
} else if (d.CrossServiceModel.isEnterCrossServer(!1)) {
if (4 == this.curIdx && e > 0) {
var i = this.curData[0];
v.WuLinAssemblyMgr.reqStartWatch(i[this.strs[7]]);
}
} else v.WuLinAssemblyMgr.openAssemblyEnter();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
h.default.wulinBundle.release("arenaMatchUI/ArenaPage_3", cc.Prefab);
};
return n([ M ], e);
}(l.UIComponent));
o.default = C;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/CrossServiceModel": void 0,
"../../../scripts/models/RumorModel": void 0,
"../../../scripts/utils/EvName": void 0,
"../../mgrs3/WuLinAssemblyMgr": "WuLinAssemblyMgr",
"../../model3/WuLinAssemblyModel": "WuLinAssemblyModel"
} ],