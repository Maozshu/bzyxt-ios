CycleStoryUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a3b07Sd5KBLPKuQzzrhAK7y", "CycleStoryUI");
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
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("./ReincarnatMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = cc._decorator, d = h.ccclass, u = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.title = null;
e.pic = null;
e.desLabel = null;
e.dataInfo = {};
e.ending = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.dataInfo = {};
};
e.prototype.start = function() {
this.ending = a.ReincarnatMgr.storyEndingID;
if (this.ending > 0) this.dataInfo = c.getCfItem(this.ending, "StoryEnding"); else {
var t = a.ReincarnatMgr.secondCheckTaskID();
this.ending = t;
this.dataInfo = c.getCfItem(t, "StoryEnding");
}
this.title.string = l.getText(this.dataInfo.ending_title);
var e = "ui/Lunhui/" + this.dataInfo.ending_pic;
this.setSpriteFrame(this.pic.node, e);
this.desLabel.string = l.getText(this.dataInfo.ending_des);
};
e.prototype.onTapCallBack = function(t, e) {
switch (Number(e)) {
case 0:
break;

case 1:
r.PopUpMgr.removePopUp(this.node);
a.ReincarnatMgr.enterSelectBirthPlace(this.ending);
}
};
n([ u(cc.Label) ], e.prototype, "title", void 0);
n([ u(cc.Sprite) ], e.prototype, "pic", void 0);
n([ u(cc.Label) ], e.prototype, "desLabel", void 0);
return n([ d ], e);
}(p.UIComponent);
o.default = g;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"./ReincarnatMgr": "ReincarnatMgr"
} ],