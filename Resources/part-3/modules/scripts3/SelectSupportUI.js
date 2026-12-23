SelectSupportUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "81d85y2YNpGbJ4FpaRXTDLZ", "SelectSupportUI");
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
o.SelectSupportUI = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../scripts/utils/EvName"), l = t("../../../../scripts/models/RoleOtherInfo"), h = t("../../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../../scripts/mgrs/BundleMgr"), d = t("../../../../scripts/mgrs/LayerMgr"), g = t("../../../../scripts/gameconfigs/AppData"), m = t("../../../../scripts/models/HomeActiveModel"), f = cc._decorator.ccclass, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.boards = [];
e.btns = [];
e._idx = -1;
e.changeable = !0;
e.isBack = !1;
e.prefabName = "activeUI/warmUp/SelectSupportUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = 0; e < 2; e++) {
var o = this.getPathByNode("board_" + e);
o.opacity = 150;
this.boards.push(o);
var i = o.getChildByName("btn");
i.active = !1;
this.btns.push(i);
this.addButtonListen(i, this, this.onJoinBtn, 10 + e);
var s = this.getPathByNode("mask/box_" + e);
this.addButtonListen(s, this, this.onSelect, e);
}
var n = this.getPathByNode("safeArea/backBtn");
this.addButtonListen(n, this, this.onBackBtn);
if ("zh" != g.lang) {
var r = this.getPathByNode("name_0"), a = this.getPathByNode("name_1"), c = this.getPathByNode("name_0_" + g.lang), p = this.getPathByNode("name_1_" + g.lang);
if (c && p) {
r.active = !1;
a.active = !1;
c.active = !0;
p.active = !0;
}
}
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(p.EvName.JOIN_PRECAMP_SUCCESS, this.onJoinEvt, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(p.EvName.JOIN_PRECAMP_SUCCESS, this.onJoinEvt, this);
};
e.prototype.onJoinEvt = function(t, e) {
a.PopUpMgr.removePopUp(this.node);
this.isBack || (1 == e ? m.HomeActiveModel.reqGetAllActivity(1023) : 2 == e && m.HomeActiveModel.reqGetAllActivity(1025));
};
e.prototype.start = function() {
var t = l.RoleOtherInfo.getActivityData(62);
if (t >= 0) {
if (10 == h.RoleBaseInfo.goodEvilCamp || 10 == t) {
this.selectIdx = 0;
this.changeable = !1;
} else if (11 == h.RoleBaseInfo.goodEvilCamp || 11 == t) {
this.selectIdx = 1;
this.changeable = !1;
}
} else if (10 == (t = l.RoleOtherInfo.getActivityData(68))) {
this.selectIdx = 0;
this.changeable = !1;
} else if (11 == t) {
this.selectIdx = 1;
this.changeable = !1;
}
};
e.prototype.onBackBtn = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onSelect = function(t) {
var e = t.node.tag1;
this.selectIdx = e;
};
e.prototype.onJoinBtn = function(t) {
var e = t.node.tag1;
u.default.prefabs.load("activeUI/warmUp/ConfirmSSUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
a.PopUpMgr.addPopUp(i, d.LayerMgr.popUpLayer, 1, !0);
i.addComponent("ConfirmSSUI").setData(e);
});
};
e.prototype.setBackState = function() {
this.isBack = !0;
};
Object.defineProperty(e.prototype, "selectIdx", {
set: function(t) {
if (this.changeable) if (t == this._idx) {
this._idx = -1;
this.boards[t].opacity = 150;
this.btns[t].active = !1;
} else {
this._idx = t;
var e = 1 == t ? 0 : 1;
this.boards[t].opacity = 255;
this.boards[e].opacity = 150;
this.btns[t].active = !0;
this.btns[e].active = !1;
}
},
enumerable: !1,
configurable: !0
});
return n([ f ], e);
}(c.UIComponent);
o.SelectSupportUI = y;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/AppData": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/models/HomeActiveModel": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0
} ],