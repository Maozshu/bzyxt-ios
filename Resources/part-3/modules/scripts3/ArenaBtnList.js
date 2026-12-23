ArenaBtnList: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ac3e54d039AXq7gVExKfWq/", "ArenaBtnList");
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
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/utils/EvName"), p = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../model3/WuLinAssemblyModel"), h = t("../../../scripts/mgrs/BundleMgr"), u = t("../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../scripts/mgrs/LayerMgr"), g = t("./WulinHelpAlert"), m = t("../../mgrs3/WuLinAssemblyMgr"), f = cc._decorator, y = f.ccclass, v = (f.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.toggles = [];
e.curPage = "";
e.sent = !1;
e.inited = !1;
e.sSprs = [];
e.sprs = [];
e._loading = !1;
e._destroyed = !1;
e._sOpT = 0;
return e;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
this.getPathByNode("Node1234").active = !1;
for (var o = 0; o < 3; o++) {
var i = this.getPathByNode("Node123/toggle_" + o);
this.toggles.push(i);
var s = i.getChildByName("state").getComponent(cc.Sprite);
this.sSprs.push(s);
this.addButtonListen(i, this, this.onSelectPage, "ArenaPage_" + (o + 1), 500);
}
this.addButtonListen(this.getPathByNode("tip"), this, this.onTipBtn);
this._loading = !0;
h.default.wulinBundle.load([ "wulin/ongoing", "wulin/end" ], cc.SpriteFrame, function(t, o) {
e._loading = !1;
if (!t) {
o.forEach(function(t) {
t.addRef();
});
e._destroyed ? o.forEach(function(t) {
t.decRef();
}) : e.sprs = o;
}
});
var n = m.WuLinAssemblyMgr.table;
if (n && n.length > 0) for (o = 0; o < n.length; o++) 2 == n[o].MatchType && (this._sOpT <= 0 || this._sOpT > n[o].OpMatchttime) && (this._sOpT = n[o].OpMatchttime);
};
e.prototype.start = function() {
this.showOrCheck();
};
e.prototype.showOrCheck = function() {
var t = m.WuLinAssemblyMgr.getCurStateData(), e = m.WuLinAssemblyMgr.getSTimestamp();
if (t.MatchType <= 2 && e < 1e3 * t.EdMatchtime && 1 == m.WuLinAssemblyMgr.getConnectType()) {
this.sent = !0;
this.inited = !0;
this.showPage();
} else this.sent = l.WuLinAssemblyModel.reqAssemblyInfo();
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(c.EvName.GET_ASSEMBLY_INFO_EVENT, this.onGetAssemblyInfo, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(c.EvName.GET_ASSEMBLY_INFO_EVENT, this.onGetAssemblyInfo, this);
};
e.prototype.onGetAssemblyInfo = function() {
if (!this.inited) {
this.inited = !0;
this.showPage();
}
};
e.prototype.showPage = function() {
var t = m.WuLinAssemblyMgr.getCurStateData(1), e = !!t, o = !!(t = m.WuLinAssemblyMgr.getCurStateData(2)), i = !1, s = (t = m.WuLinAssemblyMgr.getCurStateData()).MatchType, n = s > 2 ? 2 : s - 1;
if (s >= 2 && s < 8 && l.WuLinAssemblyModel.applied && l.WuLinAssemblyModel.matchStep < 2) {
n = 0;
i = !0;
this.changButtonTag(this.toggles[0], "ViewPage");
this.toggles[0].getComponentInChildren(cc.Label).string = p.getText(8972);
this.sSprs[0].node.active = !1;
m.WuLinAssemblyMgr.checkTip();
}
var a = this.toggles[n].tag1;
this.curPage = a;
this.toggles[n].getChildByName("checkmark").active = !0;
r.MessageCenter.dispatch(c.EvName.CHANGE_PAGE, a);
var h = 3;
if (!e && !i) {
this.toggles[0].active = !1;
h--;
}
if (!o) {
this.toggles[1].active = !1;
h--;
}
this.toggles[1].active = o;
if (2 == h) {
this.toggles[0].x = -100;
this.toggles[2].x = 100;
} else 1 == h && (this.toggles[2].x = 0);
this.getPathByNode("title").getComponent(cc.Label).string = p.getText(2 == t.type ? 6011570 : 8965);
};
e.prototype.update = function() {
if (!(this._loading || this.sprs.length <= 0)) {
var t = m.WuLinAssemblyMgr.getSTimestamp(), e = m.WuLinAssemblyMgr.getCurStateData(), o = e.MatchType, i = t > 1e3 * e.OpMatchttime;
o >= 1 && (this.sSprs[0].spriteFrame = 1 == o ? i ? this.sprs[0] : null : this.sprs[1]);
this._sOpT > 0 && o >= 2 && (this.sSprs[1].spriteFrame = 2 == o ? t > this._sOpT ? this.sprs[0] : null : this.sprs[1]);
if (o >= 3 && o < 8) {
var s = null;
o > 3 ? s = t > 1e3 * e.EdMatchtime ? this.sprs[1] : this.sprs[0] : i && (s = this.sprs[0]);
this.sSprs[2].spriteFrame = s;
}
}
};
e.prototype.onTipBtn = function() {
h.default.wulinBundle.load("arenaMatchUI/WulinHelpAlert", cc.Prefab, function(t, e) {
var o = cc.instantiate(e), i = o.addComponent(g.default), s = m.WuLinAssemblyMgr.getCurStateData();
i.setString(p.getText(2 == s.type ? 6013301 : 9143));
u.PopUpMgr.addPopUp(o, d.LayerMgr.topLayer, u.Modal.Translucent, !0);
});
};
e.prototype.onSelectPage = function(t) {
var e = t.node.tag1;
if (this.sent && this.judgeStateOpen(e) && e != this.curPage) {
this.curPage = e;
for (var o = 0; o < this.toggles.length; o++) {
var i = this.toggles[o].getChildByName("checkmark");
i.active && (i.active = !1);
}
t.node.getChildByName("checkmark").active = !0;
r.MessageCenter.dispatch(c.EvName.CHANGE_PAGE, e);
}
};
e.prototype.judgeStateOpen = function() {
return !0;
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this._destroyed = !0;
h.default.wulinBundle.release("arenaMatchUI/ArenaBtnList", cc.Prefab);
this.sprs.length && this.sprs.forEach(function(t) {
t.decRef();
});
};
return n([ y ], e);
}(a.UIComponent));
o.default = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/utils/EvName": void 0,
"../../mgrs3/WuLinAssemblyMgr": "WuLinAssemblyMgr",
"../../model3/WuLinAssemblyModel": "WuLinAssemblyModel",
"./WulinHelpAlert": "WulinHelpAlert"
} ],