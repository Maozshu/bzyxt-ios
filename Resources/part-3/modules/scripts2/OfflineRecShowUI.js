OfflineRecShowUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "cd3f1Dbb+1JGZtKPnZ7e0OM", "OfflineRecShowUI");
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
o.OfflineRecShowUI = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../../scripts/models/ChatVSFightModel"), p = t("../../../../scripts/utils/EvName"), h = t("../../../../scripts/utils/MadUtilsTS"), d = cc._decorator, u = d.ccclass, g = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.content = null;
e.itemTemplate = null;
e.recList = [];
return e;
}
e.prototype.start = function() {
l.ChatVSFightModel.reqOfflineMatchRec();
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(p.EvName.SHOW_OFFLINE_REC, this.getOfflineRec, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(p.EvName.SHOW_OFFLINE_REC, this.getOfflineRec, this);
};
e.prototype.getOfflineRec = function(t, e) {
this.content.removeAllChildren(!1);
if (!h.MadUtilsTS.isNullObj(e)) {
this.recList = e;
for (var o = 0; o < this.recList.length; o++) {
var i = cc.instantiate(this.itemTemplate);
i.getComponent("OfflineRecRender").setData(this.recList[o]);
i.active = !0;
this.content.addChild(i);
}
}
};
e.prototype.onBackBtn = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemTemplate.removeFromParent(!1);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemTemplate.destroy();
};
n([ g(cc.Node) ], e.prototype, "content", void 0);
n([ g(cc.Node) ], e.prototype, "itemTemplate", void 0);
return n([ u ], e);
}(c.UIComponent);
o.OfflineRecShowUI = f;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/ChatVSFightModel": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../../scripts/utils/MadUtilsTS": void 0
} ],