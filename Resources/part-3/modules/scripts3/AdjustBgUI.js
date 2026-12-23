AdjustBgUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "49cf4HQDxFDuI2aZ4LXJtf/", "AdjustBgUI");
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
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/gui/uicomponents/Alert"), p = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/mgrs/BundleMgr"), h = t("../../../scripts/utils/EvName"), u = t("../../model3/WuLinAssemblyModel"), d = t("./AdjustPage_1"), g = t("./AdjustPage_2"), m = t("../../../scripts/gameconfigs/CFMgr"), f = t("../../../scripts/gameconfigs/LangMgr"), y = t("../../mgrs3/WuLinAssemblyMgr"), v = cc._decorator, _ = v.ccclass, M = (v.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.midChild = null;
e.Midgard = null;
e.closed = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.Midgard = this.getPathByNode("Bg/Midgard");
this.addButtonListen(this.getPathByNode("Bg/constBottom/skillBtn"), this, this.onPageBtn, 0);
this.addButtonListen(this.getPathByNode("Bg/constBottom/equipBtn"), this, this.onPageBtn, 1);
this.addButtonListen(this.getPathByNode("Bg/constBottom/uploadBtn"), this, this.onUploadBtn);
this.addButtonListen(this.getPathByNode("Bg/constBottom/backBtn"), this, this.onBackBtn);
this.onLoadPage(0);
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(h.EvName.ASSEMBLY_ADJUST_SUCCESS, this.onUploadSuccess, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(h.EvName.ASSEMBLY_ADJUST_SUCCESS, this.onUploadSuccess, this);
};
e.prototype.onUploadSuccess = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onPageBtn = function(t) {
var e = t.node.tag1;
this.onLoadPage(e);
};
e.prototype.onLoadPage = function(t) {
var e = this, o = "arenaMatchUI/AdjustPage_1";
1 == t && (o = "arenaMatchUI/AdjustPage_2");
l.default.wulinBundle.load(o, cc.Prefab, function(o, i) {
if (o) c.default.show(o.stack); else if (cc.isValid(e.Midgard, !0)) {
var s = cc.instantiate(i);
(0 == t ? s.addComponent(d.AdjustPage_1) : s.addComponent(g.AdjustPage_2)).setData({
tag: t
});
e.Midgard.destroyAllChildren();
e.Midgard.addChild(s);
e.midChild = s;
}
});
};
e.prototype.update = function() {
if (!this.checkIsOpenState() && !this.closed) {
this.closed = !0;
c.default.show(f.getText(9130));
a.PopUpMgr.removePopUp(this.node);
}
};
e.prototype.onUploadBtn = function() {
this.checkIsOpenState() ? y.WuLinAssemblyMgr.reqUploadAdjust() : c.default.show(f.getText(9130));
};
e.prototype.checkIsOpenState = function() {
var t = y.WuLinAssemblyMgr.getCurStateData(), e = y.WuLinAssemblyMgr.getSTimestamp();
return 1 != y.WuLinAssemblyMgr.matchType || t.MatchType > 2 && e < 1e3 * t.OpMatchttime - 1e3 * m.getConstByID(379);
};
e.prototype.onBackBtn = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
l.default.wulinBundle.release("arenaMatchUI/AdjustBgUI", cc.Prefab);
u.WuLinAssemblyModel.reqCancleWulinType(2);
};
return n([ _ ], e);
}(p.UIComponent));
o.default = M;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/utils/EvName": void 0,
"../../mgrs3/WuLinAssemblyMgr": "WuLinAssemblyMgr",
"../../model3/WuLinAssemblyModel": "WuLinAssemblyModel",
"./AdjustPage_1": "AdjustPage_1",
"./AdjustPage_2": "AdjustPage_2"
} ],