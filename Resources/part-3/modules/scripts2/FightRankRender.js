FightRankRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7e6b02C/exC2q8EoWkBWl+u", "FightRankRender");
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
o.FightRankRender = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/models/RankModel"), l = t("../../../scripts/models/RoleOtherInfo"), p = t("../../../scripts/models/vos/RoleBaseInfo"), h = cc._decorator, d = h.ccclass, u = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bg_label1 = null;
e.bg_label2 = null;
e.bg_label3 = null;
e.bg_label4 = null;
e.bg_label5 = null;
e.isCrossState = !1;
e.roleData = {};
return e;
}
e.prototype.onCheckRole = function() {
this.isCrossState || this.roleData.RoleID != p.RoleBaseInfo.roleID && c.RankModel.reqRankLook(this.roleData.RoleID, 1);
};
e.prototype.setDatas = function(t, e) {
this.roleData = t;
this.isCrossState = !1;
var o = JSON.parse(t.ExploitData);
this.bg_label1.string = e > 10 ? r.getText("3222") : e;
this.bg_label2.string = l.RoleOtherInfo.changeInputWordStr(t.RoleName);
this.bg_label3.string = o.TotalWinCount;
this.bg_label4.string = o.PersistWinCount;
var i = o.TotalWinCount / o.TotalCount;
this.bg_label5.string = Math.floor(100 * i).toString() + "%";
};
e.prototype.setCrossSvrRank = function(t) {
this.isCrossState = !0;
var e = JSON.parse(t.ExploitData), o = parseInt(t.OrderId) + 1, i = 0;
parseInt(e.TotalCount) > 0 && (i = e.TotalWinCount / e.TotalCount);
this.bg_label1.string = o > 1e3 ? r.getText("3222") : o.toString();
this.bg_label2.string = l.RoleOtherInfo.changeInputWordStr(t.RoleName);
this.bg_label3.string = t.RoleScore;
this.bg_label4.string = e.PersistWinCount;
this.bg_label5.string = Math.floor(100 * i).toString() + "%";
};
n([ u(cc.Label) ], e.prototype, "bg_label1", void 0);
n([ u(cc.Label) ], e.prototype, "bg_label2", void 0);
n([ u(cc.Label) ], e.prototype, "bg_label3", void 0);
n([ u(cc.Label) ], e.prototype, "bg_label4", void 0);
n([ u(cc.Label) ], e.prototype, "bg_label5", void 0);
return n([ d ], e);
}(a.UIComponent);
o.FightRankRender = g;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/RankModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],