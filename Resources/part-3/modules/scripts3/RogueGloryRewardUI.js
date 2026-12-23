RogueGloryRewardUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a3968IsNWlP0bV9Y/Eki60+", "RogueGloryRewardUI");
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
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../model3/RogueModel"), p = t("../../../../scripts/core/events/MessageCenter"), l = t("../../../../scripts/utils/EvName"), h = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), u = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/glory/RogueGloryRewardUI";
e.desLabel = null;
e.icon = null;
e._idx = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.desLabel = this.getPathByNode("layout/des");
this.icon = this.getPathByNode("layout/icon");
var e = this.getPathByNode("layout/btnBox/btn"), o = this.getPathByNode("close");
this.addButtonListen(e, this, this.onClickBtn);
this.addButtonListen(o, this, this.onCloseBtn);
};
e.prototype.start = function() {
this.initView();
};
e.prototype.initView = function() {
var t = this.data[this._idx];
this.desLabel.getComponent(cc.Label).string = a.getText(t.des);
this.setSpriteFrame(this.icon, "ui/rogue/" + t.pic);
};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(l.EvName.ROGUE_GOT_RANK_REWARD, this.onGotRankReward, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(l.EvName.ROGUE_GOT_RANK_REWARD, this.onGotRankReward, this);
};
e.prototype.onGotRankReward = function() {
this._idx++;
this._idx >= this.data.length ? h.PopUpMgr.removePopUp(this.node) : this.initView();
};
e.prototype.onClickBtn = function() {
var t = this.data[this._idx];
c.RogueModel.reqGetRankReward(t.season);
};
e.prototype.onCloseBtn = function() {
h.PopUpMgr.removePopUp(this.node);
};
return n([ u ], e);
}(r.UIComponent);
o.default = d;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/RogueModel": "RogueModel"
} ],