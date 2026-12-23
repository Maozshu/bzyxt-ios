TowerRankRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a80bbxVjLpP1rwzwhg6c3CV", "TowerRankRender");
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
o.TowerRankRender = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../scripts/utils/EvName"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bg = null;
e.labels = [];
e.curRankId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.curRankId = 0;
this.bg = this.getPathByNode("bg");
this.bg.active = !1;
for (var e = 1; e < 5; e++) {
var o = this.getPathByNode("label" + e);
this.labels.push(o);
}
this.addButtonListen(this.node, this, this.onClick);
};
e.prototype.start = function() {
this.labels[0].getComponent(cc.Label).string = this.curRankId >= 1e3 ? r.getText(1424) : this.curRankId;
this.labels[1].getComponent(cc.Label).string = this.data[1];
this.labels[2].getComponent(cc.Label).string = r.getSchool(this.data[2]);
this.labels[3].getComponent(cc.Label).string = this.data[3];
c.RoleBaseInfo.roleID == this.data[0] && (this.bg.active = !0);
};
e.prototype.setData = function(t, e) {
this.data = t;
this.curRankId = parseInt(e) + 1;
};
e.prototype.onClick = function() {
a.MessageCenter.dispatch(l.EvName.TOWER_RANK_SELECT_ITEM_EVENT, {
rankId: this.curRankId
});
};
e.prototype.selectItem = function(t) {
this.bg.active = t;
};
return n([ h ], e);
}(p.UIComponent);
o.TowerRankRender = d;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],