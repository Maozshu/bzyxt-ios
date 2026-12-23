ApplyListUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d6c62BEYOhHM6Lu5DfqM/1J", "ApplyListUI");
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
o.ApplyListUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/models/CopyTeamModel"), c = t("../../../scripts/utils/EvName"), l = t("../../../scripts/gui/uicomponents/UIComponent"), p = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "fuben/shenqing";
e.list = null;
e.itemRender = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.list = this.getPathByNode("frame1/scrollview1/view/content");
this.itemRender = this.getPathByNode("frame1/frame3_1");
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
e.prototype.start = function() {
this.showBaseUI();
};
e.prototype.showBaseUI = function() {
var t = a.CopyTeamModel.teamApplyList;
this.list.removeAllChildren();
for (var e = 0; e < t.length; e++) {
var o = cc.instantiate(this.itemRender);
o.active = !0;
this.list.addChild(o);
o.addComponent("ApplyRender").dataChanged(t[e]);
}
};
e.prototype.teamApplyListCallBack = function() {
this.showBaseUI();
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(c.EvName.TEAM_APPLYLIST_EVENT, this.teamApplyListCallBack, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(c.EvName.TEAM_APPLYLIST_EVENT, this.teamApplyListCallBack, this);
};
return n([ p ], e);
}(l.UIComponent);
o.ApplyListUI = h;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/CopyTeamModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],