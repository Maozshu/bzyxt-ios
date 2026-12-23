RogueConvstn: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "23ef5JqgmNBRKISwfQaKeM7", "RogueConvstn");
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
o.RogueConvstn = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/utils/EvName"), c = t("../../../scripts2/ui/conversations/ConvstnBoard"), p = t("../../model3/RogueModel"), l = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.start = function() {
t.prototype.start.call(this);
p.RogueModel.reqGetHonorRed();
};
e.prototype.addEventListeners = function() {
t.prototype.addEventListeners.call(this);
r.MessageCenter.on(a.EvName.ROGUE_GOT_HONOR_RED, this.onGotHonorRed, this);
r.MessageCenter.on(a.EvName.ROGUE_SHOW_TALENT_TIP, this.onHideTalentUpTip, this);
};
e.prototype.removeEventListeners = function() {
t.prototype.removeEventListeners.call(this);
r.MessageCenter.off(a.EvName.ROGUE_GOT_HONOR_RED, this.onGotHonorRed, this);
r.MessageCenter.off(a.EvName.ROGUE_SHOW_TALENT_TIP, this.onHideTalentUpTip, this);
};
e.prototype.onHideTalentUpTip = function(t, e) {
this.getCheckBtn(6003678).showRedTip(e);
};
e.prototype.onGotHonorRed = function(t, e) {
var o = this.getCheckBtn(6002720), i = this.getCheckBtn(6003456), s = this.getCheckBtn(6003678);
o.showRedTip(e.isRed > 0);
i.showRedTip(e.isRankRed > 0);
s.showRedTip(e.isTalentUpLv > 0);
};
return n([ l ], e);
}(c.ConvstnBoard);
o.RogueConvstn = h;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts2/ui/conversations/ConvstnBoard": void 0,
"../../model3/RogueModel": "RogueModel"
} ],