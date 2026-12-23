AchievementTip: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3e6f9BCGWBEkqHsyB8LyVP4", "AchievementTip");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../model3/AchievementModel"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.tipNode = null;
e.desLabel = null;
e._anim = null;
e._show = !1;
e._idx = 0;
e.hoverT = 2;
e.moveT = .5;
e.prefabName = "network/achievement/AchievementTip";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = this.getPathByNode("tips/backBtn");
this.addButtonListen(e, this, this.onClickBack);
this.desLabel = this.getPathByNode("tips/des").getComponent(cc.Label);
this.tipNode = this.getPathByNode("tips");
};
e.prototype.start = function() {
this.showDes();
};
e.prototype.showDes = function() {
var t = p.AchievementModel.getTipId(this._idx), e = c.getItem(t, "achieve_list");
if (t > 0 && e) {
this._idx++;
var o = c.getItem(e.group, "achieve_group").type1;
this.desLabel.string = a.getText(1 == o ? 6011410 : 6004178).replace(/\[1\]/, a.getText(e.title));
this.doShowAnim();
} else {
p.AchievementModel.tipsEnd();
l.PopUpMgr.removePopUp(this.node);
}
};
e.prototype.doShowAnim = function() {
var t = this;
this.beforePlayAnim();
var e = -cc.view.getVisibleSize().width / 2 - this.tipNode.width * (1 - this.tipNode.anchorX), o = this.tipNode.y;
this.tipNode.setPosition(e, o);
this._anim = cc.tween(this.tipNode).to(this.moveT, {
x: 0
}).start();
this.scheduleOnce(function() {
t._show = !0;
t.doHideAnim();
}, this.hoverT + this.moveT);
};
e.prototype.doHideAnim = function() {
var t = this;
this.beforePlayAnim();
var e = -cc.view.getVisibleSize().width / 2 - this.tipNode.width * (1 - this.tipNode.anchorX), o = this.tipNode.y;
this.tipNode.setPosition(0, o);
this._anim = cc.tween(this.tipNode).to(this.moveT, {
x: e
}).start();
this.scheduleOnce(function() {
t._show = !1;
t.showDes();
}, this.moveT);
};
e.prototype.beforePlayAnim = function() {
this._anim && this._anim.stop();
};
e.prototype.onClickBack = function() {
p.AchievementModel.tipsEnd();
l.PopUpMgr.removePopUp(this.node);
};
return n([ h ], e);
}(r.UIComponent);
o.default = u;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../model3/AchievementModel": "AchievementModel"
} ],