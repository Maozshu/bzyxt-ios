FightBtn: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "283568CeelK0ITzo8z1hTdH", "FightBtn");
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
o.FightBtn = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/mgrs/LayerMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/models/SchoolSquareModel"), p = t("../../../scripts/models/MultiPlayerModel"), h = t("../../../scripts/core/events/MessageCenter"), d = t("../../../scripts/utils/EvName"), u = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btn = null;
e.bg = null;
return e;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
this.btn = this.getPathByNode("Bg/button");
this.addButtonListen(this.btn, this, this.onClick);
this.bg = this.getPathByNode("Bg");
this.node.setContentSize(cc.view.getVisibleSize());
this.node.on(cc.Node.EventType.TOUCH_START, function() {
r.PopUpMgr.removePopUp(e.node);
}, this);
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(d.EvName.SELECT_QUEUE_SKILL, this.onCloseFightBtn, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(d.EvName.SELECT_QUEUE_SKILL, this.onCloseFightBtn, this);
};
e.prototype.start = function() {};
e.prototype.onClick = function() {
p.MultiPlayerModel.reqChatBattlePk(l.SchoolSquareModel.studyRoleID);
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.getRoleControlPos = function(t) {
var e = t.convertToWorldSpaceAR(cc.v3(0, 150, 0)), o = this.node.convertToNodeSpaceAR(e);
o.x -= a.LayerMgr.camera.node.position.x;
o.y -= a.LayerMgr.camera.node.position.y;
this.bg.setPosition(o);
};
e.prototype.onCloseFightBtn = function() {
r.PopUpMgr.removePopUp(this.node);
};
return n([ u ], e);
}(c.UIComponent);
o.FightBtn = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/MultiPlayerModel": void 0,
"../../../scripts/models/SchoolSquareModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],