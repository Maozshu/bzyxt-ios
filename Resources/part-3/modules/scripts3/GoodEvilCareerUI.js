GoodEvilCareerUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "038b2ymiqhJX6ZhoqBBtyr3", "GoodEvilCareerUI");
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
o.GoodEvilCareerUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../../scripts/mgrs/StoryDialogMgr"), h = t("../../../../scripts/models/vos/RoleBaseInfo"), u = cc._decorator, d = u.ccclass, g = u.property, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "goodEvil/goodEvilCareer/GoodEvilCareerUI";
e.bg = null;
e.goodBack = null;
e.evilBack = null;
e.title = null;
e.layout = null;
e.labelItem = null;
e.label = null;
e.goodSign = null;
e.evilSign = null;
e.firstShowTime = .2;
e.interval = 2.5;
e.visibleTime = 1.2;
e.btnBack = null;
e.showAction = !1;
e.index = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.title = this.getPathByNode("safeArea/title").getComponent(cc.Label);
this.labelItem = this.getPathByNode("safeArea/scrollview/view/content/layout/labelItem");
this.label = this.getPathByNode("safeArea/scrollview/view/content/label").getComponent(cc.Label);
this.labelItem.removeFromParent(!1);
this.addButtonListen(this.goodBack, this, this.onClickBack);
this.addButtonListen(this.evilBack, this, this.onClickBack);
var e, o = "", i = 0;
if (p.getItem(this.ids[0], "retireCareer").camp == h.RoleBaseInfo.goodCamp) {
o = "jin";
this.btnBack = this.goodBack;
i = 9412;
e = this.goodSign;
} else {
o = "tang";
this.btnBack = this.evilBack;
i = 9413;
e = this.evilSign;
}
this.setSpriteFrame(this.bg, "ui/career/bg_" + o);
var s = p.getItem(i, "item");
this.title.string = a.getText(s.Name);
if (this.showAction) {
this.layout.active = !0;
this.schedule(this.addTextAction, this.interval, cc.macro.REPEAT_FOREVER, this.firstShowTime);
} else {
this.label.node.active = !0;
this.showAllText();
this.btnBack.active = !0;
}
e.active = !0;
};
e.prototype.showAllText = function() {
for (var t = ""; this.index < this.ids.length; this.index++) t += this.getItemStr() + "\n";
this.label.string = t;
};
e.prototype.setMyData = function(t, e, o) {
void 0 === o && (o = null);
this.showAction = t;
this.ids = e;
this.rewardArray = o;
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.labelItem.destroy();
};
e.prototype.getItemStr = function() {
var t = p.getItem(this.ids[this.index], "retireCareer"), e = "";
if (1 == t.type || 2 == t.type) e += a.getText(t.DescriptionID); else if (3 == t.type) {
var o = p.getItem(t.condition[1], "npc");
e += a.getText(o.NpcName) + "：" + a.getText(t.DescriptionID);
}
return e;
};
e.prototype.addTextAction = function() {
var t = this;
if (this.index >= this.ids.length) this.unschedule(this.addTextAction); else {
var e = cc.instantiate(this.labelItem);
e.getComponent(cc.Label).string = this.getItemStr();
this.layout.addChild(e);
var o = this.index;
cc.tween(e).to(this.visibleTime, {
opacity: 255
}).call(function() {
o >= t.ids.length - 1 && (t.btnBack.active = !0);
}).start();
this.index++;
}
};
e.prototype.onClickBack = function() {
this.rewardArray && l.default.addShowRewardUI1(this.rewardArray);
c.PopUpMgr.removePopUp(this.node);
};
n([ g(cc.Node) ], e.prototype, "bg", void 0);
n([ g(cc.Node) ], e.prototype, "goodBack", void 0);
n([ g(cc.Node) ], e.prototype, "evilBack", void 0);
n([ g(cc.Node) ], e.prototype, "layout", void 0);
n([ g(cc.Node) ], e.prototype, "goodSign", void 0);
n([ g(cc.Node) ], e.prototype, "evilSign", void 0);
return n([ d ], e);
}(r.UIComponent);
o.GoodEvilCareerUI = m;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0
} ],